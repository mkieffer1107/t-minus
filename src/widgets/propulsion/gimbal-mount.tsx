import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { Button, Figure, M, Slider, formatNumber } from "../lib";
import { asksForStillness, axisVector, follow, useInView, useLoop } from "../lib/iso";
import { BACK, EXIT_REACH, FRONT, HEIGHT, MIDDLE, MOUNTS, P, WIDTH, at, movingItems, type Item } from "./_gimbal-mount-art";
import { LEVER, LIMIT, MM_PER_UNIT, THRUST, anglesForOffset, clampAngles, forcesOf, rotate, strokeOf } from "./_gimbal-mount-model";

/**
 * The engine of the test rocket on its two-axis gimbal, hanging from a thrust ring on a stand. Two actuators
 * swing it; the thrust line (the one inked part) tilts with it, and the read-outs give the side force, the
 * torque about the center of mass and the small loss of axial thrust. Drag the nozzle or use the sliders.
 */

const LABEL =
  "An isometric drawing of a rocket engine hanging from a two-axis gimbal under a thrust ring on a test stand. " +
  "Two actuators, one for pitch and one for yaw, run from the struts to lugs on the combustion chamber; two feed lines reach the engine through flexible bellows; " +
  "a plumb bob hangs against a small protractor on the gimbal's pitch axis; a thin line along the thrust axis runs from the nozzle down to the blast plate.";

const FOLLOW = 0.16; // s: how quickly the engine follows a command (the actuators answer in tens of milliseconds; this is for the eye)
const TOUR_START = 1.4;
const TOUR_BACK = 3600;
const TOUR_PERIOD = 12;

/** The idle tour: a few seconds at rest, then the engine traces a slow cone at 5°. */
function tourAt(t: number): [number, number] {
  // Two laps of the cone, back to center, a rest, and again.
  const cycle = TOUR_START + 2 * TOUR_PERIOD + 4;
  const u = (t % cycle) - TOUR_START;
  if (u <= 0 || u >= 2 * TOUR_PERIOD) return [0, 0];
  const edge = Math.min(u, 2 * TOUR_PERIOD - u);
  const grow = Math.min(1, edge / 2.5);
  const amp = 5 * grow * grow * (3 - 2 * grow);
  const w = (2 * Math.PI * u) / TOUR_PERIOD;
  return [amp * Math.sin(w), amp * Math.cos(w)];
}

const wrap = (item: Item) => `<g data-id="${item.id}">${item.svg}</g>`;
const ordered = (items: Item[]) => [...items].sort((a, b) => a.key - b.key);
const BACK_SVG = { __html: ordered(BACK).map((item) => item.svg).join("") };
const FRONT_SVG = { __html: ordered(FRONT).map((item) => item.svg).join("") };
const REST_MIDDLE = { __html: ordered([...MIDDLE, ...movingItems(0, 0)]).map(wrap).join("") };

const n0 = (value: number) => Math.round(value).toLocaleString("en-US");
function readings(pitch: number, yaw: number) {
  const f = forcesOf(pitch, yaw);
  const pct = (100 * f.loss) / THRUST;
  return {
    delta: `${f.delta.toFixed(1)}°`,
    side: `${n0(f.side)} N`,
    torque: `${n0(f.torque)} N·m`,
    loss: `${n0(f.loss)} N · ${pct < 0.1 && pct > 0 ? pct.toFixed(2) : pct.toFixed(1)}%`,
  };
}
function spoken(pitch: number, yaw: number) {
  const f = forcesOf(pitch, yaw);
  const strokes = MOUNTS.map((m) => `${m.name} actuator ${strokeOf(m.mount, pitch, yaw) * MM_PER_UNIT >= 0 ? "extended" : "retracted"} ${Math.abs(strokeOf(m.mount, pitch, yaw) * MM_PER_UNIT).toFixed(0)} mm`).join(", ");
  return `Gimbal angle ${f.delta.toFixed(1)} degrees (pitch ${formatNumber(pitch, ".1f")}, yaw ${formatNumber(yaw, ".1f")}): side force ${n0(f.side)} newtons, torque ${n0(f.torque)} newton meters, axial loss ${n0(f.loss)} newtons; ${strokes}.`;
}

const READOUTS = [
  { key: "delta", label: <>Gimbal angle <M>{"\\delta"}</M></> },
  { key: "side", label: <>Side force <M>{"F\\sin\\delta"}</M></> },
  { key: "torque", label: <>Torque <M>{"F\\,l\\sin\\delta"}</M></> },
  { key: "loss", label: <>Axial loss <M>{"F(1-\\cos\\delta)"}</M></> },
] as const;
type ReadKey = (typeof READOUTS)[number]["key"];

// Screen vectors of one unit of horizontal motion of the nozzle exit, to turn a drag into angles.
const JX = axisVector(P, [1, 0, 0]);
const JY = axisVector(P, [0, 1, 0]);
const DET = JX[0] * JY[1] - JX[1] * JY[0];
const exitOf = (pitch: number, yaw: number) => at(rotate([0, 0, -EXIT_REACH], pitch, yaw));

export default function GimbalMount() {
  const [cmd, setCmd] = useState<[number, number]>([0, 0]);
  const pose = useRef({ pitch: 0, yaw: 0, tp: 0, ty: 0 });
  const touring = useRef(true);
  const clock = useRef(0);
  const quiet = useRef(0);
  const lastSync = useRef(0);
  const stage = useRef<HTMLDivElement>(null);
  const mid = useRef<SVGGElement>(null);
  const nodes = useRef<Map<string, SVGGElement> | null>(null);
  const order = useRef<string>("");
  const said = useRef<Record<string, string>>({});
  const values = useRef<Partial<Record<ReadKey, HTMLSpanElement | null>>>({});
  const live = useRef<HTMLSpanElement>(null);
  const announceTimer = useRef(0);
  const drag = useRef<{ id: number; dx: number; dy: number; ox: number; oy: number } | null>(null);
  const visible = useInView(stage);
  // On a phone the sliders can be on screen while the drawing is not: a command still settles the drawing (and its
  // read-outs), but the endless tour runs only while the drawing can be seen.
  const shown = useRef(visible);
  shown.current = visible;
  const cost = useRef(0);
  const skip = useRef(false);
  const drawn = useRef<[number, number]>([0, 0]);
  const rest = useMemo(() => readings(0, 0), []);

  const draw = useCallback((pitch: number, yaw: number) => {
    const g = mid.current;
    if (!g) return;
    if (!nodes.current) {
      nodes.current = new Map();
      for (const child of Array.from(g.children)) nodes.current.set((child as SVGGElement).dataset.id ?? "", child as SVGGElement);
    }
    const map = nodes.current;
    const moving = movingItems(pitch, yaw);
    const seen = new Set<string>();
    for (const item of moving) {
      seen.add(item.id);
      let node = map.get(item.id);
      if (!node) {
        node = document.createElementNS("http://www.w3.org/2000/svg", "g");
        node.dataset.id = item.id;
        map.set(item.id, node);
        g.appendChild(node);
      }
      if (node.dataset.svg !== String(item.svg.length) + item.svg.slice(-40)) {
        node.dataset.svg = String(item.svg.length) + item.svg.slice(-40);
        node.innerHTML = item.svg;
      }
    }
    // Drop chunks of a tube that no longer exist (a bellows can be cut into a different number of pieces).
    for (const [id, node] of map) {
      if (!seen.has(id) && !MIDDLE.some((item) => item.id === id)) {
        node.remove();
        map.delete(id);
      }
    }
    const sorted = ordered([...MIDDLE, ...moving]).map((item) => item.id);
    const key = sorted.join("|");
    if (key !== order.current) {
      order.current = key;
      const fragment = document.createDocumentFragment();
      for (const id of sorted) {
        const node = map.get(id);
        if (node) fragment.appendChild(node);
      }
      g.appendChild(fragment);
    }
    const r = readings(pitch, yaw);
    for (const { key: k } of READOUTS) {
      const node = values.current[k];
      if (node && said.current[k] !== r[k]) {
        said.current[k] = r[k];
        node.textContent = r[k];
      }
    }
  }, []);

  const announce = useCallback(() => {
    window.clearTimeout(announceTimer.current);
    announceTimer.current = window.setTimeout(() => {
      if (live.current) live.current.textContent = spoken(pose.current.tp, pose.current.ty);
    }, 700);
  }, []);

  const tick = useCallback(
    (dt: number, calm: boolean) => {
      const s = pose.current;
      if (touring.current && !calm) {
        clock.current += dt;
        [s.tp, s.ty] = tourAt(clock.current);
      }
      const p = follow(s.pitch, s.tp, dt, FOLLOW, calm);
      const y = follow(s.yaw, s.ty, dt, FOLLOW, calm);
      const changed = p !== drawn.current[0] || y !== drawn.current[1];
      s.pitch = p;
      s.yaw = y;
      // A dense pose costs several milliseconds; above budget, draw every other frame (motion stays time-based).
      skip.current = !skip.current;
      if (changed && (cost.current < 9 || !skip.current || (p === s.tp && y === s.ty))) {
        const t0 = performance.now();
        draw(p, y);
        drawn.current = [p, y];
        cost.current = cost.current * 0.8 + (performance.now() - t0) * 0.2;
      }
      if (touring.current) {
        lastSync.current += dt;
        if (lastSync.current > 0.2) {
          lastSync.current = 0;
          setCmd([Math.round(s.tp * 2) / 2, Math.round(s.ty * 2) / 2]);
        }
      }
      return (touring.current && !calm && shown.current) || s.pitch !== s.tp || s.yaw !== s.ty || drawn.current[0] !== s.pitch || drawn.current[1] !== s.yaw;
    },
    [draw],
  );
  const kick = useLoop(tick, visible);

  // Taking over from the tour: stop it, and start it again after a quiet spell.
  const takeOver = useCallback(() => {
    touring.current = false;
    window.clearTimeout(quiet.current);
    quiet.current = window.setTimeout(() => {
      if (drag.current) return;
      clock.current = 0;
      touring.current = !asksForStillness();
      // The tour never comes to rest: start it only where it can be seen (useLoop starts it when the drawing comes into view).
      if (shown.current) kick();
    }, TOUR_BACK);
  }, [kick]);

  const command = useCallback(
    (pitch: number, yaw: number) => {
      const [p, y] = clampAngles(pitch, yaw);
      pose.current.tp = p;
      pose.current.ty = y;
      setCmd([p, y]);
      takeOver();
      announce();
      kick();
    },
    [announce, kick, takeOver],
  );

  useEffect(() => () => {
    window.clearTimeout(quiet.current);
    window.clearTimeout(announceTimer.current);
  }, []);
  useEffect(() => {
    if (asksForStillness()) touring.current = false;
  }, []);

  const toSvg = (event: React.PointerEvent) => {
    const svg = stage.current?.querySelector("svg");
    const box = svg?.getBoundingClientRect();
    if (!box || !box.width) return [0, 0] as [number, number];
    return [((event.clientX - box.left) / box.width) * WIDTH, ((event.clientY - box.top) / box.height) * HEIGHT] as [number, number];
  };
  const onDown = (event: React.PointerEvent) => {
    if (event.button !== 0) return;
    const [px, py] = toSvg(event);
    const s = pose.current;
    const [ex, ey] = exitOf(s.tp, s.ty);
    const [rx, ry] = exitOf(0, 0);
    drag.current = { id: event.pointerId, dx: ex - px, dy: ey - py, ox: rx, oy: ry };
    (event.currentTarget as HTMLElement).setPointerCapture?.(event.pointerId);
    takeOver();
  };
  const onMove = (event: React.PointerEvent) => {
    const d = drag.current;
    if (!d || d.id !== event.pointerId) return;
    const [px, py] = toSvg(event);
    const sx = px + d.dx - d.ox;
    const sy = py + d.dy - d.oy;
    // Solve sx = JX·wx + JY·wy for the exit's horizontal offset (wx, wy) in world units.
    const wx = (sx * JY[1] - sy * JY[0]) / DET;
    const wy = (JX[0] * sy - JX[1] * sx) / DET;
    const [p, y] = anglesForOffset(wx, wy, EXIT_REACH);
    command(p, y);
  };
  const onUp = (event: React.PointerEvent) => {
    if (drag.current?.id !== event.pointerId) return;
    drag.current = null;
    takeOver();
  };
  const onKey = (event: React.KeyboardEvent) => {
    const step = event.shiftKey ? 2 : 0.5;
    const s = pose.current;
    const from: [number, number] = touring.current ? [Math.round(s.pitch * 2) / 2, Math.round(s.yaw * 2) / 2] : [s.tp, s.ty];
    let next: [number, number] | null = null;
    if (event.key === "ArrowUp") next = [from[0] + step, from[1]];
    else if (event.key === "ArrowDown") next = [from[0] - step, from[1]];
    else if (event.key === "ArrowRight") next = [from[0], from[1] + step];
    else if (event.key === "ArrowLeft") next = [from[0], from[1] - step];
    else if (event.key === "Home" || event.key === "Escape") next = [0, 0];
    if (!next) return;
    event.preventDefault();
    command(next[0], next[1]);
  };

  const readouts = (
    <>
      {READOUTS.map(({ key, label }) => (
        <div className="w-readout" data-tone={key === "torque" ? "accent" : "default"} key={key}>
          <span className="w-readout-label">{label}</span>
          <span
            className="w-readout-value"
            ref={(node) => {
              values.current[key] = node;
            }}
          >
            {rest[key]}
          </span>
        </div>
      ))}
    </>
  );

  const controls = (
    <>
      <Slider label="Pitch" value={cmd[0]} onChange={(v) => command(v, pose.current.ty)} min={-LIMIT} max={LIMIT} step={0.5} unit="°" format={(v) => formatNumber(v, ".1f")} />
      <Slider label="Yaw" value={cmd[1]} onChange={(v) => command(pose.current.tp, v)} min={-LIMIT} max={LIMIT} step={0.5} unit="°" format={(v) => formatNumber(v, ".1f")} />
      <Button onClick={() => command(0, 0)}>Center</Button>
    </>
  );

  return (
    <Figure
      title="An engine on its gimbal"
      readouts={readouts}
      controls={controls}
      caption={
        <>
          The test rocket's 30 kN engine hangs from a cross with two pairs of bearings, so it tilts about two axes. Drag the nozzle, or use the sliders or arrow keys, and watch the actuator rods (a ring per 20 mm) and the plumb bob, which reads pitch on the protractor. The thrust line lands on the target on the blast plate, whose two rings mark 4° and 8°. At the full 8°, with the gimbal {LEVER.toFixed(1)} m behind the center of mass, the side force is about 4,200 N and the torque 12,500 N·m, while the thrust along the axis falls by only 1%.
        </>
      }
    >
      <div
        ref={stage}
        className="iso gm-stage"
        tabIndex={0}
        role="group"
        aria-label="Engine gimbal. Arrow keys swing the engine: up and down for pitch, left and right for yaw; Shift for larger steps; Home centers it."
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onKeyDown={onKey}
        onFocus={() => {
          if (live.current && !live.current.textContent) live.current.textContent = spoken(pose.current.tp, pose.current.ty);
        }}
        style={STAGE_STYLE}
      >
        <svg className="iso-svg" viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="img" aria-label={LABEL} focusable="false">
          <g dangerouslySetInnerHTML={BACK_SVG} />
          <g ref={mid} dangerouslySetInnerHTML={REST_MIDDLE} />
          <g dangerouslySetInnerHTML={FRONT_SVG} />
        </svg>
        <span ref={live} aria-live="polite" style={HIDDEN} />
      </div>
    </Figure>
  );
}

const STAGE_STYLE: CSSProperties = { touchAction: "pan-y", cursor: "grab", outlineOffset: 6, outlineColor: "var(--anatomy-muted)", outlineWidth: 1, maxWidth: Math.round((740 * WIDTH) / HEIGHT), margin: "0 auto", position: "relative" };
const HIDDEN: CSSProperties = { position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "inset(50%)", whiteSpace: "nowrap" };
