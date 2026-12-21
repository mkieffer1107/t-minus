import { memo, useCallback, useEffect, useRef, useState, type KeyboardEvent, type MutableRefObject, type PointerEvent as ReactPointerEvent } from "react";
import { Button, Figure, Readout, Segmented, Slider, formatNumber } from "../lib";
import { G, follow, useInView, useLoop, useStillness, type Flat, type Point3 } from "../lib/iso";
import {
  ART,
  DISH_HUB,
  DISH_REST,
  FADE_DEG,
  GATE_CABLE,
  GATE_NEAR,
  LAMP,
  LEVERS,
  knobPointer,
  HEIGHT,
  P,
  K,
  SAT_FEED,
  SAT_LASER_L,
  SAT_LASER_R,
  SAT_USER,
  TERMINAL_AP,
  TH_A,
  TH_B,
  WIDTH,
  at,
  dishSvg,
  feedOf,
  gateX,
  polyLength,
  satPin,
  shiftOf,
  subPath,
  vertexOf,
} from "./_network-model-geometry";
import { GATEWAYS, HANDOVER, LAMBDA_C, PASS, RATE, SPACING, routeOf, servingOf, wrapPhase, type GatewayKey, type Route } from "./_network-model-truth";

/**
 * A satellite internet system as a tabletop model: a house with a flat user terminal, satellites hanging from an
 * arched rail (one orbital plane passing overhead), laser crosslinks between neighbors, and a gateway on a sled.
 * The satellites move along the rail; the terminal's beam hands over at the 25 deg mask; sliding the gateway out
 * of range forces the packet across crosslinks. Numbers come from `_network-model-truth.ts`.
 */

const SLOTS = 5;
/** The model runs this many times faster than the sky. */
const SPEED = 60;
/** Seconds of animation per millisecond of true one-way delay (the packet is slowed far more than the satellites). */
const PACKET_S_PER_MS = 0.17;
const SWITCH_MS = 0.4;
const DISH_MS = 2.2;
const CABLE_MS = 4.5;
const PAUSE_S = 0.45;
const TRAIL = 11;
const PACKET_STYLE = { strokeWidth: 2.2 };
const KNOB_STYLE = { strokeWidth: 1.1 };

const add = (a: Point3, b: Point3): Point3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const unit = (a: Point3): Point3 => G.unit3(a) as Point3;
const fade = (th: number) => {
  const s = (v: number) => Math.max(0, Math.min(1, v));
  const a = s((th - TH_A) / FADE_DEG);
  const b = s((TH_B - th) / FADE_DEG);
  const u = Math.min(a, b);
  return u * u * (3 - 2 * u);
};
const satPoint = (theta: number, local: Point3) => add(satPin(theta), local);
/** Fixed decimals with a real minus sign, and never "−0.0". */
const fmt = (v: number, digits = 1) => formatNumber(v, `.${digits}f`);
/** Fills a value out to a fixed number of characters with blanks, which are as wide as digits in the readouts' type. */
const pad = (text: string, length: number) => text.padEnd(length, "\u00a0");

interface Leg {
  points: Flat[];
  layer: 0 | 1 | 2 | -1;
  ms: number;
}

/** The packet's path, outbound, as screen polylines with the layer each is drawn in (0 under the satellites, 1 over them, 2 under the gateway, -1 hidden). */
function legsOf(route: Route, gateOffset: number, axis: Point3): Leg[] {
  const legs: Leg[] = [];
  legs.push({ points: [at(TERMINAL_AP), at(satPoint(route.serving, SAT_USER))], layer: 0, ms: route.upMs });
  const dir = Math.sign(route.hops);
  for (let k = 0; k < Math.abs(route.hops); k++) {
    const from = route.serving + k * dir * SPACING;
    const to = from + dir * SPACING;
    legs.push({ points: [], layer: -1, ms: SWITCH_MS });
    legs.push({ points: [at(satPoint(from, dir > 0 ? SAT_LASER_R : SAT_LASER_L)), at(satPoint(to, dir > 0 ? SAT_LASER_L : SAT_LASER_R))], layer: 1, ms: route.acrossMs / Math.abs(route.hops) });
  }
  legs.push({ points: [], layer: -1, ms: SWITCH_MS });
  const shift: Point3 = [gateOffset, 0, 0];
  // When the dish turns its back to us, the beam into it is drawn under the gateway, so the reflector hides its end.
  const open = G.dot3(axis, G.viewOf(P) as Point3) > 0;
  legs.push({ points: [at(satPoint(route.down, SAT_FEED)), at(add(feedOf(axis), shift))], layer: open ? 0 : 2, ms: route.downMs });
  legs.push({ points: open ? [at(add(feedOf(axis), shift)), at(add(vertexOf(axis), shift))] : [], layer: open ? 0 : -1, ms: DISH_MS * 0.4 });
  legs.push({ points: [], layer: -1, ms: SWITCH_MS });
  legs.push({ points: GATE_CABLE.map((p) => at(add(p, shift))), layer: 0, ms: CABLE_MS * 0.3 });
  return legs;
}

const routeKey = (route: Route, handovers: number) => `${handovers}:${route.hops}`;

interface Shown {
  elevation: string;
  slant: string;
  /** "Up + across + down", with the number of laser links crossed when there are any. */
  parts: string;
  segments: string;
  total: string;
  handover: string;
  fiber: string;
  serving: number;
}

function shownOf(route: Route, gatewayKm: number): Shown {
  // The hops are counted in the label, not among the numbers, and every value has a fixed length. The readouts then
  // keep their widths while the satellites move, and never wrap onto another row and push the page down.
  const hops = route.hops ? ` (${Math.abs(route.hops)} hop${Math.abs(route.hops) > 1 ? "s" : ""})` : "";
  const sec = Math.max(0, Math.round(route.handoverIn));
  void gatewayKm;
  return {
    elevation: `${Math.round(route.elevation)}°`,
    slant: pad(`${Math.round(route.slant).toLocaleString("en-US")} km`, 8),
    parts: `Up + across${hops} + down`,
    segments: pad(`${fmt(route.upMs)} + ${fmt(route.acrossMs)} + ${fmt(route.downMs)} ms`, 19),
    total: `${fmt(route.totalMs)} ms`,
    handover: pad(sec >= 60 ? `${Math.floor(sec / 60)} min ${String(sec % 60).padStart(2, "0")} s` : `${sec} s`, 10),
    fiber: `${fmt(route.fiberMs)} ms`,
    serving: route.serving,
  };
}

interface Nodes {
  sats: (SVGGElement | null)[];
  links: (SVGPathElement | null)[];
  user: SVGPathElement | null;
  userOld: SVGPathElement | null;
  feeder: SVGPathElement | null;
  feederUnder: SVGPathElement | null;
  packet: (SVGPathElement | null)[];
  sled: SVGGElement | null;
  dish: SVGGElement | null;
  knob: SVGPathElement | null;
  lamp: SVGGElement | null;
  lever: SVGGElement | null;
}

/** The drawing: static art as prebuilt strings, and the groups and paths the loop moves. Never re-rendered. */
const Drawing = memo(function Drawing({ nodes }: { nodes: MutableRefObject<Nodes> }) {
  const n = nodes.current;
  const html = (s: string) => ({ __html: s });
  const sledShift = shiftOf([0, 0, 0]);
  return (
    <svg className="iso-svg" viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="img" aria-label="A model of a satellite internet system on a long board: a house with a flat terminal on its roof, satellites hanging from an arched rail with laser links between them, and a gateway dish and equipment rack on a sliding sled." focusable="false">
      <g dangerouslySetInnerHTML={html(ART.board)} />
      <path ref={(el) => void (n.knob = el)} className="iso-line" data-tone="hi" d={knobPointer(0.5)} style={KNOB_STYLE} />
      <g ref={(el) => void (n.lamp = el)} className="iso-dots" data-tone="hi">
        <circle cx={LAMP[0].toFixed(1)} cy={LAMP[1].toFixed(1)} r={0.9} />
      </g>
      <g ref={(el) => void (n.lever = el)} dangerouslySetInnerHTML={html(LEVERS.near)} />
      <g dangerouslySetInnerHTML={html(ART.posts)} />
      <g dangerouslySetInnerHTML={html(ART.rail)} />
      <g dangerouslySetInnerHTML={html(ART.clamps)} />
      <g dangerouslySetInnerHTML={html(ART.house)} />
      <path ref={(el) => void (n.feederUnder = el)} className="iso-line nm-beam" data-tone="hi" d="" />
      <path ref={(el) => void (n.packet[2] = el)} className="iso-line nm-packet" data-tone="lit" d="" style={PACKET_STYLE} />
      <g ref={(el) => void (n.sled = el)} transform={`translate(${sledShift[0]} ${sledShift[1]})`}>
        <g dangerouslySetInnerHTML={html(ART.sled)} />
        <g ref={(el) => void (n.dish = el)} dangerouslySetInnerHTML={html(DISH_REST)} />
      </g>
      <g dangerouslySetInnerHTML={html(ART.strip)} />
      <path ref={(el) => void (n.userOld = el)} className="iso-line nm-beam" data-tone="hi" d="" />
      <path ref={(el) => void (n.user = el)} className="iso-line nm-beam" data-tone="hi" d="" />
      <path ref={(el) => void (n.feeder = el)} className="iso-line nm-beam" data-tone="hi" d="" />
      <path ref={(el) => void (n.packet[0] = el)} className="iso-line nm-packet" data-tone="lit" d="" style={PACKET_STYLE} />
      {Array.from({ length: SLOTS }, (_, i) => (
        <g key={i} ref={(el) => void (n.sats[i] = el)} style={{ opacity: 0 }} dangerouslySetInnerHTML={html(ART.satellite)} />
      ))}
      {Array.from({ length: SLOTS - 1 }, (_, i) => (
        <path key={i} ref={(el) => void (n.links[i] = el)} className="iso-line nm-beam" data-tone="lo" d="" />
      ))}
      <path ref={(el) => void (n.packet[1] = el)} className="iso-line nm-packet" data-tone="lit" d="" style={PACKET_STYLE} />
    </svg>
  );
});

function ReadoutRow({ shown }: { shown: Shown }) {
  return (
    <>
      <Readout label="Elevation" value={shown.elevation} />
      <Readout label="Slant range" value={shown.slant} />
      <Readout label={shown.parts} value={shown.segments} />
      <Readout label="One way, total" value={shown.total} tone="accent" />
      <Readout label="Next handover" value={shown.handover} />
    </>
  );
}

export default function NetworkModel() {
  const still = useStillness();
  const [playing, setPlaying] = useState(true);
  const [gateway, setGateway] = useState<GatewayKey>("near");
  const [shown, setShown] = useState<Shown>(() => shownOf(routeOf(servingOf(-2), GATEWAYS.near), GATEWAYS.near));
  const [announce, setAnnounce] = useState("");
  const stage = useRef<HTMLDivElement>(null);
  const inView = useInView(stage);
  const nodes = useRef<Nodes>({ sats: [], links: [], user: null, userOld: null, feeder: null, feederUnder: null, packet: [null, null, null], sled: null, dish: null, knob: null, lamp: null, lever: null });
  const sim = useRef({
    phase: -2,
    gateKm: GATEWAYS.near as number,
    gateTarget: GATEWAYS.near as number,
    axis: [0, 0, 1] as Point3,
    builtAxis: [0, 0, 1] as Point3,
    lastServing: servingOf(-2),
    handovers: 0,
    oldBeam: 0,
    oldTheta: 0,
    packetT: 0,
    outbound: true,
    key: "",
    sinceShown: 1,
    playing: true,
    drag: null as null | { x: number; phase: number; id: number; moved: boolean },
    first: true,
    lastDown: 0,
    slewing: false,
  });
  sim.current.playing = playing && !still;

  const tick = useCallback(
    (dt: number, calm: boolean) => {
      const s = sim.current;
      const n = nodes.current;
      if (s.playing && !s.drag?.moved) s.phase += RATE * SPEED * dt;
      s.phase = wrapPhase(s.phase, -SPACING / 2);
      s.gateKm = follow(s.gateKm, s.gateTarget, dt, 0.45, calm);
      const serving = servingOf(s.phase);
      if (serving < s.lastServing - SPACING / 2) {
        s.handovers++;
        s.oldBeam = calm ? 0 : 1;
      }
      s.lastServing = serving;
      const route = routeOf(serving, s.gateKm);
      const gateOffset = gateX(s.gateKm) - GATE_NEAR;

      // Satellites: five slots spaced along the orbit, faded at the rail's ends.
      const base = wrapPhase(s.phase, TH_A - 4);
      const thetas: number[] = [];
      for (let i = 0; i < SLOTS; i++) {
        const th = base + i * SPACING;
        thetas.push(th);
        const el = n.sats[i];
        if (!el) continue;
        const o = fade(th);
        const [dx, dy] = shiftOf(satPin(th));
        el.setAttribute("transform", `translate(${dx.toFixed(2)} ${dy.toFixed(2)})`);
        el.style.opacity = o > 0.001 ? o.toFixed(3) : "0";
      }
      // Crosslinks between neighbors; the ones the packet uses are drawn stronger.
      const lo = Math.min(route.serving, route.down);
      const hi = Math.max(route.serving, route.down);
      for (let i = 0; i < SLOTS - 1; i++) {
        const el = n.links[i];
        if (!el) continue;
        const a = thetas[i]!;
        const b = thetas[i + 1]!;
        const o = Math.min(fade(a), fade(b));
        if (o < 0.01) {
          el.setAttribute("d", "");
          continue;
        }
        const p = [at(satPoint(a, SAT_LASER_R)), at(satPoint(b, SAT_LASER_L))];
        el.setAttribute("d", `M${p[0]![0].toFixed(1)} ${p[0]![1].toFixed(1)}L${p[1]![0].toFixed(1)} ${p[1]![1].toFixed(1)}`);
        const used = route.hops !== 0 && a >= lo - 0.01 && b <= hi + 0.01;
        el.dataset.tone = used ? "hi" : "lo";
        el.style.opacity = o.toFixed(3);
      }
      // User beam; at a handover the new one appears first and the old one fades (make before break).
      const line = (a: Point3, b: Point3) => {
        const p = at(a);
        const q = at(b);
        return `M${p[0].toFixed(1)} ${p[1].toFixed(1)}L${q[0].toFixed(1)} ${q[1].toFixed(1)}`;
      };
      n.user?.setAttribute("d", line(TERMINAL_AP, satPoint(serving, SAT_USER)));
      s.oldBeam = calm ? 0 : Math.max(0, s.oldBeam - dt / 0.6);
      if (n.userOld) {
        n.userOld.setAttribute("d", s.oldBeam > 0 ? line(TERMINAL_AP, satPoint(serving + SPACING, SAT_USER)) : "");
        n.userOld.style.opacity = s.oldBeam.toFixed(3);
      }
      if (n.user) n.user.style.opacity = s.oldBeam > 0 ? (1 - s.oldBeam * 0.6).toFixed(3) : "";
      // Gateway sled and its dish, which turns to follow the satellite that sends the packet down.
      const [sx, sy] = shiftOf([gateOffset, 0, 0]);
      n.sled?.setAttribute("transform", `translate(${sx.toFixed(2)} ${sy.toFixed(2)})`);
      const target = unit([satPoint(route.down, SAT_FEED)[0] - (DISH_HUB[0] + gateOffset), satPoint(route.down, SAT_FEED)[1] - DISH_HUB[1], satPoint(route.down, SAT_FEED)[2] - DISH_HUB[2]]);
      if (route.down !== s.lastDown && Math.abs(route.down - s.lastDown) > SPACING / 2) s.slewing = true;
      s.lastDown = route.down;
      if (s.slewing && G.dot3(s.axis, target) > 0.99995) s.slewing = false;
      const k = calm || !s.slewing ? 1 : 1 - Math.exp(-dt / 0.16);
      s.axis = unit([s.axis[0] + (target[0] - s.axis[0]) * k, s.axis[1] + (target[1] - s.axis[1]) * k, s.axis[2] + (target[2] - s.axis[2]) * k]);
      const moved = Math.acos(Math.min(1, G.dot3(s.axis, s.builtAxis)));
      if (n.dish && (moved > 0.01 || s.first)) {
        n.dish.innerHTML = dishSvg(s.axis);
        s.builtAxis = s.axis;
      }
      s.first = false;
      const aligned = G.dot3(s.axis, target);
      const dishOpen = G.dot3(s.axis, G.viewOf(P) as Point3) > 0;
      for (const [el, use] of [
        [n.feeder, dishOpen],
        [n.feederUnder, !dishOpen],
      ] as const) {
        if (!el) continue;
        el.setAttribute("d", use ? line(satPoint(route.down, SAT_FEED), add(feedOf(s.axis), [gateOffset, 0, 0])) : "");
        el.style.opacity = Math.max(0, Math.min(1, (aligned - 0.996) / 0.0035)).toFixed(3);
      }

      // The packet: out along the route to the rack, a pause, and back.
      const legs = legsOf(route, gateOffset, s.axis);
      const key = routeKey(route, s.handovers);
      if (key !== s.key) {
        s.key = key;
        s.packetT = 0;
        s.outbound = true;
      }
      const ordered = s.outbound ? legs : [...legs].reverse().map((leg) => ({ ...leg, points: [...leg.points].reverse() }));
      const total = ordered.reduce((sum, leg) => sum + leg.ms, 0) * PACKET_S_PER_MS;
      if (calm) {
        // Reduced motion: no packet in flight; the whole route is drawn once, lit.
        const d = [0, 1, 2].map((layer) =>
          ordered
            .filter((leg) => leg.layer === layer)
            .map((leg) => leg.points.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(""))
            .join(""),
        );
        n.packet.forEach((el, i) => el?.setAttribute("d", d[i]!));
        for (const el of n.packet) if (el) el.style.strokeWidth = "1.3";
      } else {
        for (const el of n.packet) if (el) el.style.strokeWidth = "2.2";
        s.packetT += dt;
        if (s.packetT > total + PAUSE_S) {
          s.packetT = 0;
          s.outbound = !s.outbound;
        }
        let tleft = Math.min(s.packetT, total) / PACKET_S_PER_MS;
        const d = ["", "", ""];
        for (const leg of ordered) {
          if (tleft > leg.ms) {
            tleft -= leg.ms;
            continue;
          }
          if (leg.layer >= 0 && leg.points.length > 1) {
            const len = polyLength(leg.points);
            const head = (tleft / Math.max(1e-6, leg.ms)) * len;
            const part = subPath(leg.points, Math.max(0, head - TRAIL), head);
            if (part.length > 1) d[leg.layer] = part.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join("");
          }
          break;
        }
        const resting = s.packetT > total;
        n.packet.forEach((el, i) => el?.setAttribute("d", resting ? "" : d[i]!));
      }

      // The console: the knob shows the satellites' position, the lamp whether they run, the lever where the gateway is.
      n.knob?.setAttribute("d", knobPointer((serving - (LAMBDA_C - SPACING)) / SPACING));
      if (n.lamp) n.lamp.dataset.tone = s.playing ? "hi" : "faint";
      const leverAt = s.gateTarget === GATEWAYS.far ? "far" : "near";
      if (n.lever && n.lever.dataset.at !== leverAt) {
        n.lever.innerHTML = LEVERS[leverAt];
        n.lever.dataset.at = leverAt;
      }

      // Read-outs, a few times a second.
      s.sinceShown += dt;
      if (s.sinceShown > 0.12 || calm) {
        s.sinceShown = 0;
        const next = shownOf(route, s.gateKm);
        setShown((prev) => (prev.elevation === next.elevation && prev.segments === next.segments && prev.total === next.total && prev.fiber === next.fiber && prev.handover === next.handover && prev.slant === next.slant && Math.abs(prev.serving - next.serving) < 0.05 ? prev : next));
      }
      const settled = s.gateKm === s.gateTarget && aligned > 0.99999 && s.oldBeam === 0;
      return calm ? !settled : true;
    },
    [],
  );

  const kick = useLoop(tick, inView);
  useEffect(() => {
    kick();
  }, [playing, gateway, still, kick]);

  const say = (text: string) => setAnnounce(text);
  const setPhase = (value: number) => {
    sim.current.phase = value;
    kick();
  };
  const describe = (serving: number) => {
    const r = routeOf(serving, sim.current.gateTarget);
    return `Serving satellite ${fmt(serving)} degrees past overhead, elevation ${Math.round(r.elevation)} degrees; ${r.hops ? `${Math.abs(r.hops)} crosslink${Math.abs(r.hops) > 1 ? "s" : ""} to the gateway` : "bent pipe to the gateway"}; ${fmt(r.totalMs)} ms one way`;
  };

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    sim.current.drag = { x: e.clientX, phase: sim.current.phase, id: e.pointerId, moved: false };
  };
  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const drag = sim.current.drag;
    if (!drag || drag.id !== e.pointerId) return;
    const svg = stage.current?.querySelector("svg");
    if (!svg) return;
    const units = WIDTH / svg.getBoundingClientRect().width;
    const dx = (e.clientX - drag.x) * units;
    if (!drag.moved) {
      if (Math.abs(dx) < 3) return;
      drag.moved = true;
      drag.x = e.clientX;
      drag.phase = sim.current.phase;
      stage.current?.setPointerCapture(e.pointerId);
      setPlaying(false);
      return;
    }
    const perDeg = shiftOf([K, 0, 0])[0];
    setPhase(drag.phase + dx / perDeg);
  };
  const onPointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (sim.current.drag?.id !== e.pointerId) return;
    const moved = sim.current.drag.moved;
    sim.current.drag = null;
    if (stage.current?.hasPointerCapture(e.pointerId)) stage.current.releasePointerCapture(e.pointerId);
    if (moved) say(describe(servingOf(sim.current.phase)));
  };
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 4 : 1;
    if (e.key === "ArrowRight" || e.key === "ArrowUp") setPhase(sim.current.phase + step);
    else if (e.key === "ArrowLeft" || e.key === "ArrowDown") setPhase(sim.current.phase - step);
    else if (e.key === " " || e.key === "Enter") setPlaying((p) => !p);
    else return;
    e.preventDefault();
    if (e.key.startsWith("Arrow")) {
      setPlaying(false);
      say(describe(servingOf(sim.current.phase)));
    }
  };

  const chooseGateway = (key: GatewayKey) => {
    setGateway(key);
    sim.current.gateTarget = GATEWAYS[key];
    const r = routeOf(servingOf(sim.current.phase), GATEWAYS[key]);
    say(key === "far" ? `Gateway moved to ${GATEWAYS.far.toLocaleString("en-US")} km, out of the serving satellite's view: ${Math.abs(r.hops)} crosslink${Math.abs(r.hops) > 1 ? "s" : ""}.` : `Gateway moved to ${GATEWAYS.near} km.`);
    kick();
  };

  return (
    <Figure
      title="A satellite network on a tabletop"
      readouts={<ReadoutRow shown={shown} />}
      controls={
        <>
          <Button variant="primary" onClick={() => setPlaying((p) => !p)} disabled={still}>
            {playing && !still ? "Pause" : "Play"}
          </Button>
          <Slider
            label="Satellite position"
            value={shown.serving}
            min={LAMBDA_C - SPACING}
            max={LAMBDA_C}
            step={0.1}
            unit="°"
            format={(v) => fmt(v)}
            onChange={(v) => {
              setPlaying(false);
              setPhase(v);
            }}
          />
          <Segmented
            label="Gateway"
            value={gateway}
            onChange={chooseGateway}
            options={[
              { value: "near", label: `${GATEWAYS.near} km` },
              { value: "far", label: `${GATEWAYS.far.toLocaleString("en-US")} km` },
            ]}
          />
        </>
      }
      caption={
        <>
          A museum model of one orbital plane passing straight over the terminal at 550 km (heights are not to scale, and the
          satellites run {SPEED} times faster than the sky). The two stops on the rail mark the 25° elevation mask. Each satellite
          stays above it for about {Math.round(PASS / 10) * 10} s, and the next one follows {Math.round(HANDOVER / 10) * 10} s
          behind, so it has already risen when the old one sets and the terminal hands over. Drag the satellites or step them
          with the arrow keys and follow the lit packet: with the gateway near, it usually goes up and straight down, and with the
          gateway at {GATEWAYS.far.toLocaleString("en-US")} km it must first cross one or two laser links. The same ground
          distance by fiber (a cable 1.3 times the straight line, light at 0.67c) would take {shown.fiber}.
        </>
      }
    >
      <div
        ref={stage}
        className="iso nm-stage"
        tabIndex={0}
        role="slider"
        aria-label="Satellite position along the orbit. Arrow keys move the satellites, Space plays or pauses."
        aria-valuemin={Math.round((LAMBDA_C - SPACING) * 10) / 10}
        aria-valuemax={Math.round(LAMBDA_C * 10) / 10}
        aria-valuenow={Math.round(shown.serving * 10) / 10}
        aria-valuetext={announce || undefined}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onKeyDown={onKeyDown}
        style={{ position: "relative", touchAction: "pan-y", cursor: "ew-resize", outlineOffset: 4 }}
      >
        <Drawing nodes={nodes} />
        <span className="nm-live" aria-live="polite" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)", whiteSpace: "nowrap" }}>
          {announce}
        </span>
      </div>
    </Figure>
  );
}
