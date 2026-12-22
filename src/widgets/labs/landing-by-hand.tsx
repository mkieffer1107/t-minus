import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Button, C, Figure, Label, Readout, Segmented, Slider, Svg, formatNumber, useAnimationFrame, useElementSize, useLab } from "../lib";
import { correctedIgnition, F9, SOFT_1D, start1D, START_1D, step1D, type State1D } from "./_landing-model";
import { Booster, Overlay, Stage } from "./_landing-ui";

/**
 * Stage 1 of "Stick the Landing": land a Falcon 9 first stage by hand. Hold the button
 * (or Space) to fire the single Merlin at the chosen throttle. T/W > 1 even at 40 %, so it
 * cannot hover: light too early and it stops in mid-air, too late and it hits hard.
 * The altitude scale is a square root, so the last hundred metres are big enough to fly.
 */
type Phase = "ready" | "flying" | "done";
type Kind = "soft" | "never" | "late" | "dry" | "coast";
type Result = {
  kind: Kind;
  v: number;
  rose: boolean;
  prop: number;
  /** Altitude of the first ignition, m (NaN if never lit). */
  zLight: number;
  /** Altitude where the tanks ran dry, m (NaN if they did not). */
  zDry: number;
  /** Altitude where the engine was last switched off, m (NaN if it was burning at touchdown). */
  zCut: number;
  /** The highest throttle burned at (the last burst is usually a gentle one, and says little about the braking). */
  throttle: number;
};

const H = 380;
const TOP = 2700;
const BASE = 350;
const SPAN = 290;
/** Square-root altitude scale: the last 100 m take a fifth of the height. */
const yOf = (z: number) => BASE - Math.sqrt(Math.max(0, z) / TOP) * SPAN + (z < 0 ? Math.min(20, -z) : 0);
const TICKS = [0, 25, 100, 250, 500, 1000, 1500, 2000, 2500];
/** A whole number with thousands separators and a real minus sign. */
const int = (v: number) => formatNumber(v, "int");

type Sim = {
  s: State1D;
  firing: boolean;
  rose: boolean;
  zLight: number;
  zDry: number;
  zCut: number;
  peak: number;
  lastRec: number;
  trace: [number, number][];
};
const freshSim = (): Sim => ({ s: start1D(), firing: false, rose: false, zLight: NaN, zDry: NaN, zCut: NaN, peak: 0, lastRec: 0, trace: [[0, START_1D.z]] });

export default function LandingByHand() {
  const lab = useLab();
  const [throttle, setThrottle] = useState(1);
  const [speed, setSpeed] = useState<0.5 | 1>(1);
  const [phase, setPhase] = useState<Phase>("ready");
  const [snap, setSnap] = useState<State1D>(() => start1D());
  const [firing, setFiring] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const [trace, setTrace] = useState<[number, number][]>([[0, START_1D.z]]);
  const sim = useRef<Sim>(freshSim());
  const thrRef = useRef(throttle);
  thrRef.current = throttle;

  const setFire = useCallback((on: boolean) => {
    const r = sim.current;
    if (on && !r.firing && Number.isNaN(r.zLight)) r.zLight = r.s.z;
    if (!on && r.firing) r.zCut = r.s.z;
    r.firing = on;
    setFiring(on);
  }, []);

  const reset = useCallback(() => {
    sim.current = freshSim();
    setSnap(sim.current.s);
    setTrace(sim.current.trace);
    setFiring(false);
    setResult(null);
    setPhase("ready");
  }, []);

  const start = useCallback(() => {
    reset();
    setPhase("flying");
  }, [reset]);

  useAnimationFrame((dt) => {
    const r = sim.current;
    let s = r.s;
    const steps = Math.max(1, Math.round((dt * speed) / 0.005));
    const h = (dt * speed) / steps;
    let end: Result | null = null;
    for (let i = 0; i < steps; i++) {
      const hadProp = s.m > F9.dry;
      const lit = r.firing && hadProp;
      if (lit) r.peak = Math.max(r.peak, throttle);
      const n = step1D(F9, s, lit ? throttle : 0, h, true);
      if (n.v > 0) r.rose = true;
      if (lit && n.m <= F9.dry + 1e-6 && Number.isNaN(r.zDry)) r.zDry = Math.max(0, n.z);
      if (n.z <= 0) {
        const f = s.z / (s.z - n.z);
        const v = -(s.v + f * (n.v - s.v));
        s = { t: s.t + f * h, z: 0, v: -v, m: s.m + f * (n.m - s.m) };
        const base = { v, rose: r.rose, prop: F9.m0 - s.m, zLight: r.zLight, zDry: r.zDry, zCut: lit ? NaN : r.zCut, throttle: r.peak || throttle };
        const kind: Kind =
          v <= SOFT_1D ? "soft" : Number.isNaN(r.zLight) ? "never" : !Number.isNaN(r.zDry) ? "dry" : lit ? "late" : "coast";
        end = { kind, ...base };
        break;
      }
      s = n;
    }
    r.s = s;
    if (s.t - r.lastRec >= 0.1 || end) {
      r.trace = [...r.trace, [s.t, s.z]];
      r.lastRec = s.t;
      setTrace(r.trace);
    }
    setSnap(s);
    if (end) {
      r.firing = false;
      setFiring(false);
      setResult(end);
      setPhase("done");
      if (end.kind === "soft") lab.report("landed-by-hand");
    }
  }, phase === "flying");

  // Space fires while flying; ↑/↓ change the throttle. Neither scrolls the page. A press that began in flight is kept
  // from the page until it is let go, even after touchdown: letting go would press the focused button, now "Try again",
  // and start the next fall before the verdict could be read.
  const held = useRef(false);
  useEffect(() => {
    const flying = phase === "flying";
    const typing = (e: KeyboardEvent) => e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement;
    const slider = (e: KeyboardEvent) => e.target instanceof HTMLInputElement && e.target.type === "range";
    const down = (e: KeyboardEvent) => {
      if (e.code === "Space") {
        if (!e.repeat) held.current = flying && (!typing(e) || slider(e));
        if (!held.current) return;
        e.preventDefault();
        if (!e.repeat) setFire(true);
      } else if (flying && (e.code === "ArrowUp" || e.code === "ArrowDown") && !typing(e)) {
        e.preventDefault();
        const d = e.code === "ArrowUp" ? 0.05 : -0.05;
        setThrottle(Math.min(1, Math.max(F9.minThrottle, Math.round((thrRef.current + d) * 20) / 20)));
      }
    };
    const up = (e: KeyboardEvent) => {
      if (e.code !== "Space" || !held.current) return;
      held.current = false;
      e.preventDefault();
      setFire(false);
    };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
    };
  }, [phase, setFire]);

  const prop = Math.max(0, snap.m - F9.dry);
  const lit = firing && prop > 0 && phase === "flying";
  const fOverW = (throttle * F9.fMax) / (snap.m * 9.81);
  // the latest a single full burn at this throttle can start, from the start state (for hints)
  const latest = useMemo(() => correctedIgnition(F9, result?.throttle ?? 1, true), [result?.throttle]);

  const verdict = (() => {
    if (!result) {
      if (phase === "flying") return { text: lit ? "Burning" : "Falling", tone: lit ? ("accent" as const) : ("default" as const) };
      return { text: "Ready", tone: "default" as const };
    }
    const v = formatNumber(result.v, result.v < 10 ? ".1f" : ".0f");
    const km = (z: number) => `${int(z)}\u00a0m`;
    switch (result.kind) {
      case "soft":
        return { text: `Landed at ${v}\u00a0m/s`, tone: "good" as const };
      case "never":
        return { text: `Never lit: hit at ${v}\u00a0m/s`, tone: "bad" as const };
      case "late":
        return { text: `Too late: still braking, hit at ${v}\u00a0m/s`, tone: "bad" as const };
      case "dry":
        return {
          text: result.rose ? `Too early: climbed, ran dry ${km(result.zDry)} up, hit at ${v}\u00a0m/s` : `Ran dry ${km(result.zDry)} up: hit at ${v}\u00a0m/s`,
          tone: "bad" as const,
        };
      case "coast":
        return { text: `Engine off ${km(result.zCut)} up: fell, hit at ${v}\u00a0m/s`, tone: "bad" as const };
    }
  })();

  const hint = (() => {
    if (!result) return null;
    const pct = Math.round(result.throttle * 100);
    switch (result.kind) {
      case "soft":
        return `${formatNumber(result.prop / 1000, ".2f")}\u00a0t of propellant used.`;
      case "never":
        return "Hold Fire or Space to light the engine.";
      case "late":
        return Number.isNaN(result.zLight)
          ? null
          : latest
            ? result.zLight < latest
              ? `First lit at ${int(result.zLight)}\u00a0m. A single burn at ${pct}% must start by about ${int(Math.round(latest / 50) * 50)}\u00a0m.`
              : `First lit at ${int(result.zLight)}\u00a0m, soon enough at ${pct}%. Keep braking until the speed is nearly gone, then use short bursts.`
            : `At ${pct}% the engine cannot stop the booster in time from this start: use more throttle.`;
      case "dry":
        return result.rose
          ? "It stopped in midair and climbed. Let go as the speed nears zero, then use short bursts."
          : "Long gentle burns spend propellant fighting gravity. Brake hard, then feather.";
      case "coast":
        return `From ${int(result.zCut)}\u00a0m a free fall ends at ${int(Math.sqrt(2 * 9.81 * Math.max(0, result.zCut)))}\u00a0m/s or more. Relight before it builds up.`;
    }
  })();

  const tMax = Math.max(30, Math.ceil((trace[trace.length - 1]?.[0] ?? 0) / 10) * 10);
  // a narrower drawing on phones, so the labels stay readable
  const [boxRef, box] = useElementSize<HTMLDivElement>({ width: 680, height: 380 });
  const narrow = box.width < 520;
  const W = narrow ? 400 : 640;
  const padX = narrow ? 135 : 240;
  const panelX = narrow ? 200 : 340;
  const panelW = narrow ? 190 : 280;
  const tx = (t: number) => (t / tMax) * panelW;

  return (
    <Figure
      title="Stage 1: land it by hand"
      caption={
        <>
          Press <b>Drop</b>, then hold <b>Fire</b>, the space bar or the drawing itself to light the engine; ↑ and ↓ change the throttle in flight. You start{" "}
          {int(START_1D.z)}&nbsp;m up, falling at {int(-START_1D.v)}&nbsp;m/s, with 4.4&nbsp;t of propellant. Under {SOFT_1D}&nbsp;m/s at
          touchdown counts as a landing. Thrust-to-weight never drops below 1, so the booster cannot hover: brake hard, then feather the last
          few meters with short bursts. The altitude scale is stretched near the ground so you can see them.
        </>
      }
      readouts={
        <>
          <Readout label="Altitude" value={formatNumber(Math.max(0, snap.z), snap.z > 0 && snap.z < 100 ? ".1f" : "int")} unit="m" />
          <Readout label="Vertical speed" value={snap.v} unit="m/s" sig={3} tone={snap.v < -SOFT_1D && snap.z < 300 ? "warn" : "default"} />
          <Readout label="Propellant" value={prop / 1000} unit="t" sig={3} tone={prop < 500 ? "warn" : "default"} />
          <Readout label="Thrust / weight" value={prop > 0 ? fOverW : "tanks dry"} sig={3} tone={prop > 0 ? "default" : "bad"} />
          <Readout label="Outcome" value={verdict.text} tone={verdict.tone} />
        </>
      }
      controls={
        <>
          <Slider label="Throttle" value={throttle * 100} onChange={(v) => setThrottle(v / 100)} min={40} max={100} step={5} unit="%" />
          <Segmented label="Speed" value={speed} onChange={setSpeed} options={[{ value: 0.5, label: "½×" }, { value: 1, label: "1×" }]} />
          <div className="w-play">
            <Button variant={phase === "flying" ? "ghost" : "primary"} onClick={phase === "flying" ? reset : start}>
              {phase === "flying" ? "↺ Abort" : phase === "done" ? "↻ Try again" : "▼ Drop"}
            </Button>
            <button
              type="button"
              className="w-button"
              data-variant={lit ? "primary" : "default"}
              disabled={phase !== "flying"}
              onPointerDown={(e) => {
                e.preventDefault();
                setFire(true);
              }}
              onPointerUp={() => setFire(false)}
              onPointerLeave={() => setFire(false)}
              onPointerCancel={() => setFire(false)}
              onContextMenu={(e) => e.preventDefault()}
              aria-pressed={lit}
              style={{ touchAction: "none", userSelect: "none", WebkitUserSelect: "none", minWidth: 140 }}
            >
              Fire (hold)
            </button>
          </div>
        </>
      }
    >
      <Stage>
        <div
          ref={boxRef}
          // touching and holding the drawing fires too (on a phone the button is far below)
          onPointerDown={(e) => {
            if (phase !== "flying") return;
            e.preventDefault();
            setFire(true);
          }}
          onPointerUp={() => setFire(false)}
          onPointerLeave={() => setFire(false)}
          onPointerCancel={() => setFire(false)}
          onContextMenu={(e) => phase === "flying" && e.preventDefault()}
          style={{ userSelect: "none", WebkitUserSelect: "none" }}
        >
        <Svg interactive width={W} height={H} label="A booster descending toward a landing pad, with its altitude scale">
          <rect x={padX - 40} y={BASE - 4} width={80} height={4} fill={C.accent2} />
          <Booster x={padX} y={yOf(snap.z)} h={46} flame={lit ? 0.5 + 0.5 * throttle : 0} />
          {/* the ground comes after the booster, so that it hides the end of a flame that reaches it */}
          <rect x={0} y={BASE} width={W} height={H - BASE} fill={C.surface2} />
          <line x1={0} y1={BASE} x2={W} y2={BASE} stroke={C.muted} />
          {TICKS.map((z) => (
            <g key={z}>
              <line x1={52} y1={yOf(z)} x2={60} y2={yOf(z)} stroke={C.faint} />
              <Label x={48} y={z === 0 ? BASE - 7 : yOf(z)} anchor="end" size={11} mono>
                {z >= 1000 ? `${z / 1000} km` : `${z} m`}
              </Label>
            </g>
          ))}
          <line x1={60} y1={yOf(TOP)} x2={60} y2={BASE} stroke={C.faint} />
          <Label x={4} y={yOf(TOP) - 12} anchor="start" size={10}>
            altitude (√ scale)
          </Label>
          <g transform={`translate(${panelX}, 0)`}>
            <Label x={panelW / 2} y={yOf(TOP) - 10} size={12}>
              altitude vs time
            </Label>
            <rect x={0} y={yOf(TOP)} width={panelW} height={BASE - yOf(TOP)} fill="none" stroke={C.grid} />
            {TICKS.slice(1).map((z) => (
              <line key={z} x1={0} y1={yOf(z)} x2={panelW} y2={yOf(z)} stroke={C.grid} strokeDasharray="2 4" />
            ))}
            {Array.from({ length: tMax / 10 + 1 }, (_, i) => i * 10).map((t) => (
              <Label key={t} x={t === tMax ? tx(t) + 4 : tx(t)} y={BASE + 14} size={10} mono anchor={t === tMax ? "end" : "middle"}>
                {t === tMax ? `${t} s` : `${t}`}
              </Label>
            ))}
            <path
              d={trace.map(([t, z], i) => `${i ? "L" : "M"}${tx(t).toFixed(1)},${yOf(z).toFixed(1)}`).join("")}
              fill="none"
              stroke={C.accent}
              strokeWidth={1.8}
            />
          </g>
        </Svg>
        </div>
        {phase === "ready" && <Overlay>Press ▼ Drop to start the fall</Overlay>}
        {phase === "done" && result && (
          // beside the booster, or under the drawing on a phone: in the middle it would cover the trace it explains
          <div
            role="status"
            style={{
              ...(narrow ? { margin: "8px 0 4px" } : { position: "absolute", left: "11.5%", width: "39%", top: "15.8%", pointerEvents: "none" }),
              background: C.surface,
              border: `1px solid ${C.grid}`,
              borderRadius: 6,
              padding: "6px 12px",
              fontSize: 14,
              textAlign: "center",
            }}
          >
            <b style={{ color: result.kind === "soft" ? C.good : C.bad }}>{verdict.text}</b>
            {hint && (
              <>
                <br />
                <span style={{ color: C.muted, fontSize: 13 }}>{hint}</span>
              </>
            )}
          </div>
        )}
      </Stage>
    </Figure>
  );
}
