import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Button, Figure, Slider } from "../lib";
import { IsoFigure, Line, Solid, asksForStillness, useInView, useLoop, type SolidPaths } from "../lib/iso";
import {
  DIAL_TICKS,
  GLOBE,
  HEIGHT,
  MERIDIAN_ART,
  NORTH,
  PARALLELS,
  SOUTH,
  STAND,
  WIDTH,
  coastsAt,
  dialPointer,
  hoopArt,
  meridiansAt,
  pinAt,
  trackOf,
  type BandArt,
  type Slot,
} from "./_launch-window-geometry";
import { crossingsOf, nextOf, statusOf, type Status } from "./_launch-window-model";

/** The pin's longitude on the globe (Cape Canaveral). Only the latitude matters to the windows. */
const SITE_LON = -80.6;
/** Turning speeds, degrees of the Earth's turn per second of the figure: a day in about 15 s, slowing near a window. */
const FAST = 24;
const SLOW = 2.4;
const EASE_OVER = 28;
const HOLD = 1.8;
const SNAP = 3;
const LAG = 0.12;

const wrap = (deg: number) => ((deg % 360) + 360) % 360;
const smooth = (x: number) => {
  const u = Math.min(1, Math.max(0, x));
  return u * u * (3 - 2 * u);
};

/** A turn that puts the site some way before its north-easterly window (or on it), so the tour soon shows one. */
function startTurn(lat: number, inc: number, before: number) {
  const first = crossingsOf(lat, inc).at[0];
  return (first ? first.lam : 90) - before - SITE_LON;
}

function Band({ art, tone }: { art: BandArt; tone: "hi" | "mid" }) {
  if (!art.fill && !art.outline) return null;
  return (
    <g className="iso-solid">
      <path className="iso-fill" d={art.fill} />
      {art.shades.map((d, k) => (d ? <path key={k} className="iso-shade" data-shade={k} d={d} /> : null))}
      {art.top ? <path className="iso-top" d={art.top} /> : null}
      <Line d={art.crease} tone="faint" />
      <Line d={art.ticks.minor} tone="lo" />
      <Line d={art.ticks.major} tone="mid" />
      <Line d={art.ticks.zero} tone={tone === "hi" ? "mid" : "hi"} />
      <path className="iso-line iso-edge" data-tone={tone} d={art.outline} />
    </g>
  );
}

const S = ({ paths, tone = "mid", inner }: { paths: SolidPaths; tone?: "hi" | "mid" | "lo"; inner?: ReactNode }) => <Solid paths={paths} tone={tone} crease="faint" inner={inner} />;

const screws = (points: number[][]) => (
  <g className="iso-dots" data-tone="hi">
    {points.map(([x, y], k) => (
      <circle key={k} cx={Math.round(x * 10) / 10} cy={Math.round(y * 10) / 10} r={0.55} />
    ))}
  </g>
);

/** The pin's four possible places in the painter's order; only the one it is in draws anything. */
interface PinNodes {
  needle: SVGPathElement | null;
  flag: SVGPathElement | null;
  flagEdge: SVGPathElement | null;
  head: SVGGElement | null;
  headFill: SVGPathElement | null;
  headShades: (SVGPathElement | null)[];
  headEdge: SVGPathElement | null;
}
const emptyPin = (): PinNodes => ({ needle: null, flag: null, flagEdge: null, head: null, headFill: null, headShades: [null, null, null, null], headEdge: null });

function PinSlot({ nodes }: { nodes: PinNodes }) {
  return (
    <g>
      <path ref={(n) => void (nodes.needle = n)} className="iso-line" data-tone="hi" d="" style={{ strokeWidth: 1.1 }} />
      <g className="iso-solid">
        <path ref={(n) => void (nodes.flag = n)} className="iso-fill" d="" />
        <path ref={(n) => void (nodes.flagEdge = n)} className="iso-line iso-edge" data-tone="hi" d="" />
      </g>
      <g ref={(n) => void (nodes.head = n)} className="iso-solid" data-seamless="">
        <path ref={(n) => void (nodes.headFill = n)} className="iso-fill" d="" />
        {[0, 1, 2, 3].map((k) => (
          <path key={k} ref={(n) => void (nodes.headShades[k] = n)} className="iso-shade" data-shade={k} d="" />
        ))}
        <path ref={(n) => void (nodes.headEdge = n)} className="iso-line iso-edge" data-tone="hi" d="" />
      </g>
    </g>
  );
}

function spoken(status: Status, inc: number) {
  if (status.kind === "never") return `Out of reach: from latitude ${status.lowest}° the lowest inclination is ${status.lowest}°, so an orbit at ${inc}° never passes over the site.`;
  if (status.kind === "always") return "The site is on the equator and the orbit is equatorial: the site is in the plane all day.";
  const az = status.azimuth === null ? "" : `, launch azimuth ${status.azimuth.toFixed(1)}°`;
  if (status.now) return `Launch window now: ${status.heading}${az}.`;
  return `Next window in ${status.wait}: ${status.heading}${az}.`;
}

export default function LaunchWindowGlobe({ latitude = 28.5, inclination = 51.64 }: { latitude?: number; inclination?: number }) {
  const [lat, setLat] = useState(latitude);
  const [inc, setInc] = useState(inclination);
  const [playing, setPlaying] = useState(true);

  const stage = useRef<HTMLDivElement>(null);
  const visible = useInView(stage);
  const turn = useRef(startTurn(latitude, inclination, 50));
  const target = useRef(turn.current);
  const hold = useRef(0);
  const live = useRef({ lat, inc, playing });
  live.current = { lat, inc, playing };
  const drag = useRef<{ x: number; from: number; width: number; id: number } | null>(null);

  const meridians = useRef<SVGPathElement>(null);
  const coasts = useRef<SVGPathElement>(null);
  const pins = useRef<Record<Slot, PinNodes>>({ xd: emptyPin(), Xd: emptyPin(), xD: emptyPin(), XD: emptyPin() });
  const shownSlot = useRef<Slot | null>(null);
  const out = useRef<{ wait: HTMLSpanElement | null; azimuth: HTMLSpanElement | null; heading: HTMLSpanElement | null; windowBox: HTMLDivElement | null }>({
    wait: null,
    azimuth: null,
    heading: null,
    windowBox: null,
  });
  const told = useRef<HTMLDivElement>(null);
  const wasNow = useRef<boolean | null>(null);

  const hoop = useMemo(() => hoopArt(inc), [inc]);
  const pointer = useMemo(() => dialPointer(inc), [inc]);
  const track = useMemo(() => trackOf(lat), [lat]);
  const first = useMemo(() => {
    const lam = SITE_LON + turn.current;
    return { status: statusOf(lam, latitude, inclination), meridians: meridiansAt(turn.current), coasts: coastsAt(turn.current), pin: pinAt(latitude, lam) };
    // The first render only; later frames are written through refs.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /** Writes everything that depends on the turn of the globe. */
  const paint = useCallback(() => {
    const { lat: f, inc: i } = live.current;
    const lam = SITE_LON + turn.current;
    meridians.current?.setAttribute("d", meridiansAt(turn.current));
    coasts.current?.setAttribute("d", coastsAt(turn.current));
    const status = statusOf(lam, f, i);
    const pin = pinAt(f, lam);
    const lit = status.now;
    if (shownSlot.current && shownSlot.current !== pin.slot) {
      const old = pins.current[shownSlot.current];
      for (const node of [old.needle, old.flag, old.flagEdge, old.headFill, old.headEdge, ...old.headShades]) node?.setAttribute("d", "");
    }
    shownSlot.current = pin.slot;
    const nodes = pins.current[pin.slot];
    nodes.needle?.setAttribute("d", pin.needle);
    nodes.needle?.setAttribute("data-tone", lit ? "lit" : "hi");
    nodes.flag?.setAttribute("d", pin.flag);
    if (nodes.flag) nodes.flag.style.fill = lit ? "var(--anatomy-lit)" : "";
    nodes.flagEdge?.setAttribute("d", pin.flag);
    nodes.flagEdge?.setAttribute("data-tone", lit ? "lit" : "hi");
    nodes.headFill?.setAttribute("d", pin.head.fill);
    pin.head.shades.forEach((d, k) => nodes.headShades[k]?.setAttribute("d", d));
    nodes.headEdge?.setAttribute("d", pin.head.outline);
    if (nodes.head) {
      if (lit) nodes.head.setAttribute("data-lit", "");
      else nodes.head.removeAttribute("data-lit");
    }
    const o = out.current;
    const az = status.bearing;
    if (o.wait && o.wait.textContent !== status.wait) o.wait.textContent = status.wait;
    if (o.azimuth && o.azimuth.textContent !== az) o.azimuth.textContent = az;
    if (o.heading && o.heading.textContent !== status.heading) o.heading.textContent = status.heading;
    o.windowBox?.setAttribute("data-tone", lit ? "accent" : status.kind === "never" ? "warn" : "default");
    if (wasNow.current !== lit) {
      if (wasNow.current !== null && lit && told.current) told.current.textContent = spoken(status, i);
      wasNow.current = lit;
      stage.current?.setAttribute("aria-valuetext", spoken(status, i));
    }
  }, []);

  const describe = useCallback(() => {
    const { lat: f, inc: i } = live.current;
    stage.current?.setAttribute("aria-valuetext", spoken(statusOf(SITE_LON + turn.current, f, i), i));
  }, []);

  const tick = useCallback(
    (dt: number, calm: boolean) => {
      const { lat: f, inc: i, playing: on } = live.current;
      if (on) {
        if (hold.current > 0) hold.current -= dt;
        else {
          const lam = SITE_LON + turn.current;
          const next = nextOf(lam, f, i, true);
          if (!next) turn.current += FAST * dt;
          else {
            const near = Math.min(next.ahead, next.behind);
            const speed = calm ? FAST : SLOW + (FAST - SLOW) * smooth(near / EASE_OVER);
            const step = speed * dt;
            if (step >= next.ahead) {
              turn.current += next.ahead;
              hold.current = HOLD;
            } else turn.current += step;
          }
        }
        target.current = turn.current;
      } else {
        const gap = target.current - turn.current;
        turn.current = calm || Math.abs(gap) < 1e-3 ? target.current : turn.current + gap * (1 - Math.exp(-dt / LAG));
      }
      paint();
      return on || turn.current !== target.current;
    },
    [paint],
  );

  const kick = useLoop(tick, visible);

  // Sliders and buttons: repaint at once, and keep the loop going while playing.
  useEffect(() => {
    paint();
    describe();
    if (crossingsOf(lat, inc).kind === "never" && told.current) told.current.textContent = spoken(statusOf(SITE_LON + turn.current, lat, inc), inc);
  }, [lat, inc, paint, describe]);
  useEffect(() => {
    if (playing && visible) kick();
  }, [playing, visible, kick]);

  // Reduced motion: no tour; rest in the north-easterly window.
  useEffect(() => {
    if (!asksForStillness()) return;
    setPlaying(false);
    turn.current = target.current = startTurn(live.current.lat, live.current.inc, 0);
    paint();
  }, [paint]);

  const takeOver = () => {
    hold.current = 0;
    if (live.current.playing) setPlaying(false);
  };

  const toNextWindow = () => {
    takeOver();
    const { lat: f, inc: i } = live.current;
    const next = nextOf(SITE_LON + target.current, f, i, true);
    if (!next) return;
    target.current += next.ahead;
    kick();
    describeSoon();
  };

  const settleTimer = useRef(0);
  const describeSoon = () => {
    window.clearTimeout(settleTimer.current);
    settleTimer.current = window.setTimeout(describe, 700);
  };
  useEffect(() => () => window.clearTimeout(settleTimer.current), []);

  const snap = () => {
    const { lat: f, inc: i } = live.current;
    const lam = SITE_LON + target.current;
    const next = nextOf(lam, f, i);
    if (!next) return;
    if (next.ahead < SNAP) target.current += next.ahead;
    else if (next.behind < SNAP) target.current -= next.behind;
  };

  const turnBy = (deg: number) => {
    takeOver();
    target.current += deg;
    kick();
    describeSoon();
  };

  const s = first.status;
  const label =
    "A desk globe on a turned stand, its axis tilted in a brass meridian ring, turning inside a second brass hoop pivoted on a fork; the hoop is the plane of the orbit and a pin with a flag marks the launch site.";

  return (
    <Figure
      title="Launch windows on a turning Earth"
      readouts={
        <>
          <div className="w-readout" data-tone={s.now ? "accent" : "default"} ref={(n) => void (out.current.windowBox = n)}>
            <span className="w-readout-label">Next window</span>
            <span className="w-readout-value" ref={(n) => void (out.current.wait = n)}>
              {s.wait}
            </span>
          </div>
          <div className="w-readout">
            <span className="w-readout-label">Launch azimuth</span>
            <span className="w-readout-value" ref={(n) => void (out.current.azimuth = n)}>
              {s.bearing}
            </span>
          </div>
          <div className="w-readout">
            <span className="w-readout-label">Heading</span>
            <span className="w-readout-value" ref={(n) => void (out.current.heading = n)}>
              {s.heading}
            </span>
          </div>
          <div className="w-readout">
            <span className="w-readout-label">Lowest inclination</span>
            <span className="w-readout-value">{`${lat.toFixed(1)}°`}</span>
          </div>
        </>
      }
      controls={
        <>
          <Button
            variant="primary"
            onClick={() => {
              hold.current = 0;
              setPlaying((p) => !p);
            }}
          >
            {playing ? "Pause" : "Play"}
          </Button>
          <Button onClick={toNextWindow} disabled={crossingsOf(lat, inc).at.length === 0}>
            Next window
          </Button>
          <Slider label="Latitude of site" value={lat} onChange={setLat} min={0} max={70} step={0.1} unit="°" format={(v) => v.toFixed(1)} />
          <Slider label="Inclination of orbit" value={inc} onChange={setInc} min={0} max={100} step={0.1} unit="°" format={(v) => v.toFixed(1)} />
        </>
      }
      caption={
        <>
          The globe turns once a sidereal day inside the hoop on two posts, which holds the plane of the orbit fixed among the stars. The pin marks the launch site and
          the dotted line is its daily path. Let it turn, drag the globe or use the arrow keys, and watch the pin pass under the hoop: twice a day, once
          northbound and once southbound, as long as the inclination is above the latitude. Then set it below, and the pin&apos;s path no longer meets the hoop.
        </>
      }
    >
      <div
        ref={stage}
        className="iso"
        role="slider"
        tabIndex={0}
        aria-label="Globe and orbit hoop. Left and right arrows turn the globe (Shift for an hour), N goes to the next window, Space plays or pauses."
        aria-valuemin={0}
        aria-valuemax={360}
        aria-valuenow={Math.round(wrap(turn.current))}
        aria-valuetext={spoken(s, inclination)}
        style={{ touchAction: "pan-y", cursor: "grab", outlineOffset: 6 }}
        onPointerDown={(e) => {
          if (e.button !== 0) return;
          const box = e.currentTarget.getBoundingClientRect();
          drag.current = { x: e.clientX, from: target.current, width: box.width || 1, id: e.pointerId };
          takeOver();
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (!d || d.id !== e.pointerId) return;
          const dx = e.clientX - d.x;
          if (Math.abs(dx) > 3 && !e.currentTarget.hasPointerCapture(e.pointerId)) {
            try {
              e.currentTarget.setPointerCapture(e.pointerId);
            } catch {
              /* the pointer may already be gone */
            }
          }
          // Dragging across the figure turns the globe about three quarters of a turn.
          target.current = d.from + (dx / d.width) * 270;
          kick();
        }}
        onPointerUp={(e) => {
          if (!drag.current) return;
          drag.current = null;
          if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
          snap();
          kick();
          describeSoon();
        }}
        onPointerCancel={() => {
          drag.current = null;
        }}
        onKeyDown={(e) => {
          const big = e.shiftKey ? 15 : 1;
          if (e.key === "ArrowRight" || e.key === "ArrowUp") turnBy(big);
          else if (e.key === "ArrowLeft" || e.key === "ArrowDown") turnBy(-big);
          else if (e.key === "PageUp") turnBy(15);
          else if (e.key === "PageDown") turnBy(-15);
          else if (e.key === "n" || e.key === "N" || e.key === "Enter") toNextWindow();
          else if (e.key === " ") {
            hold.current = 0;
            setPlaying((p) => !p);
          } else return;
          e.preventDefault();
        }}
      >
        <IsoFigure width={WIDTH} height={HEIGHT} label={label}>
          <path className="iso-halo" d={STAND.halo} />
          <S paths={STAND.felt} tone="lo" />
          <S
            paths={STAND.base}
            tone="mid"
            inner={
              <>
                <Line d={STAND.baseBead} tone="faint" />
                <Line d={STAND.baseGrooves} tone="faint" />
              </>
            }
          />
          <S
            paths={STAND.plate}
            inner={
              <>
                <Line d={STAND.plateLines.groove} tone="faint" />
                <Line d={STAND.plateLines.rules} tone="lo" free />
              </>
            }
          />
          {screws(STAND.plateScrews)}
          <S paths={STAND.collar} tone="mid" />
          {screws(STAND.collarScrews)}
          <S paths={STAND.columnLow} tone="mid" />

          {/* far side, behind the plane of the stand */}
          <Band art={hoop.xd} tone="hi" />
          <S paths={SOUTH.nut} />
          <Band art={MERIDIAN_ART.xd} tone="mid" />
          <S paths={SOUTH.stub} />
          <PinSlot nodes={pins.current.xd} />

          {/* the stand and the far tine of the fork */}
          <S paths={STAND.barFar} />
          <S paths={STAND.tineFar} />
          <S paths={STAND.washerFar} />
          <S paths={STAND.pinFar} />
          <S paths={STAND.block} />
          {screws(STAND.blockScrews)}
          {screws([STAND.tineScrews[0]])}
          <S paths={STAND.barNear} />
          <S paths={STAND.columnHigh} />
          <S paths={STAND.socket} inner={<Line d={STAND.socketSeam} tone="faint" />} />
          {screws([STAND.socketScrew])}

          {/* far side, in front of the stand */}
          <Band art={hoop.Xd} tone="hi" />
          <Band art={MERIDIAN_ART.Xd} tone="mid" />
          <PinSlot nodes={pins.current.Xd} />

          <Solid
            paths={GLOBE}
            tone="hi"
            inner={
              <>
                <Line d={PARALLELS.lines} tone="faint" />
                <path ref={meridians} className="iso-line" data-tone="faint" d={first.meridians} />
                <Line d={PARALLELS.equator} tone="lo" />
                <path ref={coasts} className="iso-line" data-tone="lo" d={first.coasts} />
                <Line d={track} tone="mid" dotted />
              </>
            }
          />
          <S paths={NORTH.cap} />
          <S paths={NORTH.stub} />

          {/* near side */}
          <PinSlot nodes={pins.current.xD} />
          <Band art={MERIDIAN_ART.xD} tone="mid" />
          <Band art={hoop.xD} tone="hi" />

          <S paths={STAND.pinNear} />
          <S paths={STAND.washerNear} />
          <S paths={STAND.tineNear} />
          {screws([STAND.tineScrews[1]])}
          <S
            paths={STAND.dial}
            inner={
              <>
                <Line d={DIAL_TICKS.minor} tone="lo" />
                <Line d={DIAL_TICKS.major} tone="mid" />
                <Line d={DIAL_TICKS.zero} tone="hi" />
              </>
            }
          />
          <path className="iso-line" data-tone="hi" data-free="end" d={pointer} style={{ strokeWidth: 1 }} />
          <S paths={STAND.hub} />
          <S
            paths={STAND.knob}
            inner={STAND.knurl.map((rib, k) => (
              <path key={k} className="iso-line" data-tone="lo" d={rib.d} opacity={Math.round(rib.alpha * 20) / 20} />
            ))}
          />

          <PinSlot nodes={pins.current.XD} />
          <Band art={MERIDIAN_ART.XD} tone="mid" />
          <S paths={NORTH.nut} />
          <Band art={hoop.XD} tone="hi" />
        </IsoFigure>
        <div ref={told} aria-live="polite" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)", whiteSpace: "nowrap" }} />
      </div>
    </Figure>
  );
}

