import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { Button, Figure, M, Slider } from "../lib";
import { asksForStillness, axisVector, useInView, useLoop } from "../lib/iso";
import {
  BACK_SVG,
  BODY,
  CAVITY_SVG,
  CLIP_DEFS,
  HEIGHT,
  MIDDLE_SVG,
  P,
  WIDTH,
  at,
  bodyLayers,
  tachNeedle,
  wheelMarks,
} from "./_momentum-exchange-art";
import {
  DEG,
  H_MAX,
  I_BODY,
  PUSH,
  WARP,
  advance,
  atRest,
  command,
  phaseOf,
  push,
  restState,
  saturated,
  settle,
  startDump,
  totalOf,
  wheelRpm,
  type Phase,
  type State,
} from "./_momentum-exchange-model";

/**
 * A small satellite on a spherical air bearing, the laboratory rig on which attitude control is tested.
 * A reaction wheel inside it, seen through a cut-away in the top deck, turns the body by trading angular
 * momentum with it; when the wheel reaches its limit it saturates (the one inked part), and a pair of cold-gas
 * thrusters dumps its momentum. The numbers are the lesson's slew example (I = 40 kg·m², 0.02 N·m, 0.5 N·m·s).
 */

const LABEL =
  "An isometric drawing of a small satellite floating on a spherical air bearing on a pedestal, on a granite table ringed with angle marks. " +
  "A reaction wheel spins inside the satellite, seen through a round cut-away in its top deck; two solar panel stubs stick out at the sides, " +
  "a laser under one of them marks the body's angle on the ring, a star tracker, a circuit board, a battery and an antenna stand on the deck, " +
  "and two cold-gas thruster blocks sit at opposite corners. An air hose runs from a regulator to the pedestal, and a tachometer on the table shows the wheel's speed.";

const TOUR_START = 1.4;
const TOUR_PERIOD = 20;
const TOUR_BACK = 3600;
/** The idle tour: the lesson's 30° slew and back again. */
const tourTarget = (t: number) =>
  t < TOUR_START
    ? 0
    : (t - TOUR_START) % TOUR_PERIOD < TOUR_PERIOD / 2
      ? 30
      : 0;
/** The wheel is drawn turning at most 1.2 turns a second; the real one turns at up to 100. */
const SPIN_VISUAL = 1.2 * 2 * Math.PI;

const n2 = (v: number) =>
  (Math.abs(v) < 0.005 ? "0.00" : v.toFixed(2)).replace("-", "−");
const signed = (v: number, digits: number) =>
  (v < 0 ? "−" : v > 0 ? "+" : "") + Math.abs(v).toFixed(digits);
const wrapDeg = (d: number) => {
  const w = ((((d + 180) % 360) + 360) % 360) - 180;
  return Math.abs(w) < 0.05 ? 0 : w;
};

function readings(s: State) {
  const deg = wrapDeg(s.theta / DEG);
  const rate = s.omega / DEG;
  const rpm = wheelRpm(s.h);
  const pct = Math.round((100 * Math.abs(s.h)) / H_MAX);
  const phase = phaseOf(s);
  let slew: string;
  if (phase === "dumping")
    slew = `firing · ${(s.gas * 1000).toFixed(1)} g gas`;
  else if (phase === "drifting") slew = "none: wheel full";
  else if (!Number.isFinite(s.slewPredicted)) slew = "none: wheel full";
  else if (phase === "holding")
    slew =
      s.slewFrom === 0 && s.slewPredicted === 0
        ? "—"
        : `${s.slewPredicted.toFixed(1)} s`;
  else
    slew = `${Math.min(s.t - s.slewFrom, 999).toFixed(0)} of ${s.slewPredicted.toFixed(1)} s`;
  return {
    body: `${deg.toFixed(1).replace("-", "−")}° · ${signed(Math.abs(rate) < 0.005 ? 0 : rate, 2)}°/s`,
    wheel: `${Math.abs(rpm) < 5 ? "0" : signed(Math.round(rpm / 10) * 10, 0).replace(/\B(?=(\d{3})+(?!\d))/g, ",")} rpm · ${pct}%`,
    momentum: `${n2(s.h)} ${I_BODY * s.omega < -0.005 ? "−" : "+"} ${n2(Math.abs(I_BODY * s.omega))} = ${n2(totalOf(s))}`,
    slew,
  };
}

const PHASE_WORDS: Record<Phase, string> = {
  holding: "holding",
  slewing: "slewing",
  coasting: "coasting, wheel saturated",
  drifting: "drifting, wheel saturated",
  dumping: "thrusters firing",
};
function spoken(s: State) {
  const r = readings(s);
  return `${PHASE_WORDS[phaseOf(s)]}. Body at ${r.body.replace(" · ", ", turning ")}; wheel ${r.wheel.replace(" · ", ", ")} of its limit; momentum wheel plus body ${r.momentum} newton meter seconds.`;
}

const READOUTS = [
  { key: "body", label: <>Body angle · rate</> },
  { key: "wheel", label: <>Wheel speed</> },
  {
    key: "momentum",
    label: (
      <>
        <M>{"h_w + I\\omega"}</M> (N·m·s)
      </>
    ),
  },
  { key: "slew", label: <>Slew time</> },
] as const;
type ReadKey = (typeof READOUTS)[number]["key"];

const REST = bodyLayers(0);
const REST_READ = readings(restState());
const HTML = (s: string) => ({ __html: s });
const STATIC = {
  defs: HTML(CLIP_DEFS),
  back: HTML(BACK_SVG),
  middle: HTML(MIDDLE_SVG),
  cavity: HTML(CAVITY_SVG),
  far: HTML(REST.far),
  box: HTML(REST.box),
  deck: HTML(REST.deck),
  near: HTML(REST.near),
};
const NEEDLE_REST = tachNeedle(0);

// Screen vectors of one unit along x and y on the deck plane, to turn a pointer into an angle.
const JX = axisVector(P, [1, 0, 0]);
const JY = axisVector(P, [0, 1, 0]);
const DET = JX[0] * JY[1] - JX[1] * JY[0];
const DECK_ORIGIN = at([0, 0, BODY.z1]);

export default function MomentumExchange() {
  const [target, setTarget] = useState(0);
  const sim = useRef<State>(restState());
  const view = useRef({
    psi: Number.NaN,
    firing: 0,
    puff: 0,
    spin: 0,
    lit: false,
    phase: "holding" as Phase,
    cost: 0,
    skip: false,
  });
  const touring = useRef(true);
  const clock = useRef(0);
  const quiet = useRef(0);
  const stage = useRef<HTMLDivElement>(null);
  const far = useRef<SVGGElement>(null);
  const box = useRef<SVGGElement>(null);
  const deck = useRef<SVGGElement>(null);
  const near = useRef<SVGGElement>(null);
  const cavity = useRef<SVGGElement>(null);
  const needle = useRef<SVGPathElement>(null);
  const values = useRef<Partial<Record<ReadKey, HTMLSpanElement | null>>>({});
  const said = useRef<Record<string, string>>({});
  const live = useRef<HTMLSpanElement>(null);
  const drag = useRef<number | null>(null);
  const visible = useInView(stage);

  const draw = useCallback((force = false) => {
    const s = sim.current;
    const v = view.current;
    const firing = s.dumping ? Math.sign(s.thrust) : 0;
    const changed = Math.abs(s.theta - v.psi) > 2e-5 || firing !== v.firing || firing !== 0;
    // Rebuilding the body is the costly part of a frame: on a slow device, do it on every other frame.
    v.skip = !v.skip;
    if (force || (changed && !(v.cost > 9 && v.skip))) {
      const start = performance.now();
      v.psi = s.theta;
      v.firing = firing;
      const layers = bodyLayers(s.theta, firing, v.puff);
      if (far.current) far.current.innerHTML = layers.far;
      if (box.current) box.current.innerHTML = layers.box;
      if (deck.current) deck.current.innerHTML = layers.deck;
      if (near.current) near.current.innerHTML = layers.near;
      v.cost = 0.8 * v.cost + 0.2 * (performance.now() - start);
    }
    const g = cavity.current;
    if (g) {
      const marks = wheelMarks(s.theta + v.spin);
      const holes = g.querySelector("[data-holes]");
      const index = g.querySelector("[data-index]");
      const hub = g.querySelector("[data-hubdots]");
      if (holes) holes.innerHTML = marks.holes;
      index?.setAttribute("d", marks.index);
      if (hub) hub.innerHTML = marks.hub;
      const lit = saturated(s);
      if (lit !== v.lit || force) {
        v.lit = lit;
        const rim = g.querySelector("#me-rim");
        if (lit) rim?.setAttribute("data-lit", "");
        else rim?.removeAttribute("data-lit");
      }
    }
    needle.current?.setAttribute("d", tachNeedle(s.h / H_MAX));
    const r = readings(s);
    for (const { key } of READOUTS) {
      const node = values.current[key];
      if (node && said.current[key] !== r[key]) {
        said.current[key] = r[key];
        node.textContent = r[key];
      }
      if (key === "wheel" && node)
        node.parentElement?.setAttribute(
          "data-tone",
          saturated(s) ? "accent" : "default",
        );
    }
    const phase = phaseOf(s);
    if (phase !== v.phase) {
      v.phase = phase;
      if (
        live.current &&
        document.activeElement &&
        stage.current?.closest(".w-figure")?.contains(document.activeElement)
      ) {
        live.current.textContent =
          PHASE_WORDS[phase] +
          (phase === "holding"
            ? ` at ${readings(s).body.split(" · ")[0]}`
            : "");
      }
    }
  }, []);

  const tick = useCallback(
    (dt: number, calm: boolean) => {
      const s = sim.current;
      const v = view.current;
      if (touring.current && !calm) {
        clock.current += dt;
        const want = tourTarget(clock.current);
        if (Math.abs(want * DEG - s.target) > 1e-9) {
          command(s, want * DEG);
          setTarget(want);
        }
      }
      if (calm) settle(s);
      else advance(s, dt * WARP);
      if (!calm) {
        v.spin += (s.h / H_MAX) * SPIN_VISUAL * dt;
        if (s.dumping) v.puff = (v.puff + dt * 1.6) % 1;
      }
      draw();
      // Keep running while anything moves: the body, the thrusters, or a wheel that holds momentum.
      return (
        (touring.current && !calm) ||
        !atRest(s) ||
        (!calm && Math.abs(s.h) > 1e-4) ||
        Math.abs(s.theta - v.psi) > 2e-5
      );
    },
    [draw],
  );
  const kick = useLoop(tick, visible);

  const takeOver = useCallback(() => {
    touring.current = false;
    window.clearTimeout(quiet.current);
    const resume = () => {
      if (drag.current !== null) return;
      // The tour only resumes from a quiet rig: nothing stored in the wheel and no dump running.
      if (Math.abs(totalOf(sim.current)) > 1e-3 || sim.current.dumping) {
        quiet.current = window.setTimeout(resume, 1000);
        return;
      }
      clock.current = 0;
      touring.current = !asksForStillness();
      kick();
    };
    quiet.current = window.setTimeout(resume, TOUR_BACK);
  }, [kick]);

  const aim = useCallback(
    (deg: number) => {
      const d = Math.max(-180, Math.min(180, Math.round(deg)));
      command(sim.current, d * DEG);
      setTarget(d);
      takeOver();
      kick();
    },
    [kick, takeOver],
  );
  const nudge = useCallback(
    (sign: 1 | -1) => {
      push(sim.current, sign * PUSH);
      takeOver();
      kick();
      if (live.current)
        live.current.textContent = `pushed ${sign > 0 ? "counterclockwise" : "clockwise"}; wheel at ${readings(sim.current).wheel}`;
    },
    [kick, takeOver],
  );
  const dump = useCallback(() => {
    startDump(sim.current);
    takeOver();
    kick();
  }, [kick, takeOver]);

  useEffect(() => {
    if (asksForStillness()) touring.current = false;
    draw(true);
    return () => window.clearTimeout(quiet.current);
  }, [draw]);

  const angleAt = (event: React.PointerEvent) => {
    const svg = stage.current?.querySelector("svg");
    const rect = svg?.getBoundingClientRect();
    if (!rect || !rect.width) return null;
    const sx =
      ((event.clientX - rect.left) / rect.width) * WIDTH - DECK_ORIGIN[0];
    const sy =
      ((event.clientY - rect.top) / rect.height) * HEIGHT - DECK_ORIGIN[1];
    const wx = (sx * JY[1] - sy * JY[0]) / DET;
    const wy = (JX[0] * sy - JX[1] * sx) / DET;
    if (Math.hypot(wx, wy) < 8) return null;
    return Math.atan2(wy, wx) / DEG;
  };
  const onDown = (event: React.PointerEvent) => {
    if (event.button !== 0) return;
    const a = angleAt(event);
    if (a === null) return;
    drag.current = event.pointerId;
    (event.currentTarget as HTMLElement).setPointerCapture?.(event.pointerId);
    aim(a);
  };
  const onMove = (event: React.PointerEvent) => {
    if (drag.current !== event.pointerId) return;
    const a = angleAt(event);
    if (a !== null) aim(a);
  };
  const onUp = (event: React.PointerEvent) => {
    if (drag.current !== event.pointerId) return;
    drag.current = null;
    takeOver();
  };
  const onKey = (event: React.KeyboardEvent) => {
    const step = event.shiftKey ? 30 : 5;
    const from = Math.round(sim.current.target / DEG);
    if (event.key === "ArrowRight" || event.key === "ArrowUp") aim(from + step);
    else if (event.key === "ArrowLeft" || event.key === "ArrowDown")
      aim(from - step);
    else if (event.key === "Home") aim(0);
    else return;
    event.preventDefault();
  };

  const readouts = (
    <>
      {READOUTS.map(({ key, label }) => (
        <div className="w-readout" data-tone="default" key={key}>
          <span className="w-readout-label">{label}</span>
          <span
            className="w-readout-value"
            ref={(node) => {
              values.current[key] = node;
            }}
          >
            {REST_READ[key]}
          </span>
        </div>
      ))}
    </>
  );

  const controls = (
    <>
      <Slider
        label="Target angle"
        value={target}
        onChange={aim}
        min={-180}
        max={180}
        step={5}
        unit="°"
        format={(v) => v.toFixed(0).replace("-", "−")}
      />
      <div style={BUTTONS}>
        <Button
          onClick={() => nudge(1)}
          title="Push the body counterclockwise by hand: 0.15 N·m·s"
        >
          Push ↺
        </Button>
        <Button
          onClick={() => nudge(-1)}
          title="Push the body clockwise by hand: 0.15 N·m·s"
        >
          Push ↻
        </Button>
        <Button
          variant="primary"
          onClick={dump}
          title="Fire the cold-gas thrusters to take the momentum out of the wheel"
        >
          Fire thrusters
        </Button>
      </div>
    </>
  );

  return (
    <Figure
      title="A reaction wheel on an air bearing"
      readouts={readouts}
      controls={controls}
      caption={
        <>
          The body floats on a film of air, so nothing outside it can twist it.
          Set a target (or drag on the drawing): the wheel spins up one way and
          the body turns the other, and the two momenta stay equal and opposite.
          A 30° turn fills the wheel to its 0.5 N·m·s, so the body coasts before
          braking, and the slew takes 67 s instead of 65. Push the body by hand
          (0.15 N·m·s a push): the wheel soaks up each push and creeps toward its
          limit, turns get slower in one direction, and once it saturates the
          body drifts. Fire the thrusters to dump the momentum; emptying a full
          wheel costs about 1.5 g of nitrogen. The figure runs ten times
          faster than real time, and the wheel is drawn turning far slower than
          its 6,000 rpm.
        </>
      }
    >
      <div
        ref={stage}
        className="iso me-stage"
        tabIndex={0}
        role="slider"
        aria-label="Satellite on an air bearing. Left and right arrows change the target angle by 5 degrees, Shift by 30; Home returns to zero."
        aria-valuemin={-180}
        aria-valuemax={180}
        aria-valuenow={target}
        aria-valuetext={`target ${target} degrees`}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onKeyDown={onKey}
        onFocus={() => {
          if (live.current && !live.current.textContent)
            live.current.textContent = spoken(sim.current);
        }}
        style={STAGE_STYLE}
      >
        <svg
          className="iso-svg"
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          role="img"
          aria-label={LABEL}
          focusable="false"
        >
          <defs dangerouslySetInnerHTML={STATIC.defs} />
          <g dangerouslySetInnerHTML={STATIC.back} />
          <path
            ref={needle}
            className="iso-line"
            data-tone="hi"
            d={NEEDLE_REST}
            data-free=""
          />
          <g ref={far} dangerouslySetInnerHTML={STATIC.far} />
          <g dangerouslySetInnerHTML={STATIC.middle} />
          <g ref={box} dangerouslySetInnerHTML={STATIC.box} />
          <g ref={cavity} dangerouslySetInnerHTML={STATIC.cavity} />
          <g ref={deck} dangerouslySetInnerHTML={STATIC.deck} />
          <g ref={near} dangerouslySetInnerHTML={STATIC.near} />
        </svg>
        <span ref={live} aria-live="polite" style={HIDDEN} />
      </div>
    </Figure>
  );
}

const STAGE_STYLE: CSSProperties = {
  touchAction: "pan-y",
  cursor: "grab",
  outlineOffset: 6,
  maxWidth: 600,
  margin: "0 auto",
  position: "relative",
};
const BUTTONS: CSSProperties = {
  display: "flex",
  gap: 8,
  flexWrap: "wrap",
  alignItems: "center",
};
const HIDDEN: CSSProperties = {
  position: "absolute",
  width: 1,
  height: 1,
  overflow: "hidden",
  clip: "inset(50%)",
  whiteSpace: "nowrap",
};
