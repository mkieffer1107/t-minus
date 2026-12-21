import { useEffect, useRef, useState, type ReactNode } from "react";
import { Arrow, Button, C, ControlRow, Figure, Label, M, Plot, Readout, Segmented, Slider, Svg, Toggle, formatNumber, useAnimationFrame, useLab } from "../lib";
import {
  BROOM_DEFAULT_GAINS, G, HOVER, HOVER_SPEC, PLACEMENT_SPEC, PLACEMENT_TARGET, TS,
  broomCharPoly, broomInit, broomStep, hoverInit, hoverStep, pdGainsFor, stepMetrics,
  type BroomState, type HoverOptions, type HoverState, type PidGains,
} from "./_pid-sim";
import { polyRoots } from "./_hopper-sim";

type Rig = "hover" | "broom";

/**
 * Lab: tune a PID. Two rigs in one figure — a hovering 1-D rocket (H-1 numbers) and a broom balanced
 * on a moving hand. Reports `hover-spec`, `hover-no-windup`, `pole-placement` and `pendulum-balanced`.
 */
export default function PidLab({ rig: rig0 = "hover" }: { rig?: Rig }) {
  const [rig, setRig] = useState<Rig>(rig0 === "broom" ? "broom" : "hover");
  const picker = <Segmented label="Rig" value={rig} onChange={setRig} options={[{ value: "hover", label: "Hover (altitude)" }, { value: "broom", label: "Broom (balance)" }]} />;
  return rig === "hover" ? <HoverRig picker={picker} /> : <BroomRig picker={picker} />;
}

// ───────────────────────────── shared bits ─────────────────────────────

/** Fixed decimals with a real minus sign and no "−0.0". */
const fmt = (v: number, d = 1) => (Number.isFinite(v) ? formatNumber(v, `.${d}f`) : "—");

function Targets({ items }: { items: { label: ReactNode; ok: boolean; done: boolean }[] }) {
  return (
    <div style={{ display: "grid", gap: 4, fontSize: 13, margin: "8px 0 2px" }}>
      {items.map((it, i) => (
        <div key={i} style={{ display: "flex", gap: 8, alignItems: "baseline" }}>
          <span aria-hidden="true" style={{ color: it.done ? "var(--good)" : it.ok ? "var(--warn)" : "var(--text-3)", fontWeight: 700, minWidth: 14 }}>
            {it.done ? "✓" : it.ok ? "•" : "○"}
          </span>
          <span style={{ color: it.done ? "var(--text)" : "var(--text-2)" }}>{it.label}</span>
        </div>
      ))}
    </div>
  );
}

/** Is the figure that holds `ref` on screen? True until it is known (and during SSR/tests). */
function useFigureOnScreen() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [onScreen, setOnScreen] = useState(true);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver((entries) => {
      const e = entries[entries.length - 1];
      if (e) setOnScreen(e.isIntersecting);
    });
    io.observe(el.closest(".w-figure") ?? el);
    return () => io.disconnect();
  }, []);
  return [ref, onScreen] as const;
}

/**
 * Steps the simulation in real time while `running`, and holds it while the figure is scrolled out of view
 * (a rig left running would otherwise redraw at 60 frames a second for as long as the page is open).
 * Returns the ref for an element inside the figure, and a function that redraws (after a reset while paused).
 */
function useRunner(step: (n: number) => void, running: boolean, speed = 1) {
  const acc = useRef(0);
  const [, setTick] = useState(0);
  const [ref, onScreen] = useFigureOnScreen();
  useAnimationFrame((dt) => {
    acc.current += dt * speed;
    const n = Math.min(40, Math.floor(acc.current / TS));
    acc.current -= n * TS;
    if (n > 0) {
      step(n);
      setTick((k) => (k + 1) % 1e6);
    }
  }, running && onScreen);
  const redraw = () => {
    acc.current = 0;
    setTick((k) => (k + 1) % 1e6);
  };
  return [ref, redraw] as const;
}

// ─────────────────────────────── Hover rig ───────────────────────────────

const BASE = 10;
const HIST = 20; // seconds shown
const GUST_FORCE = -6000;

interface StepRec {
  t0: number;
  from: number;
  to: number;
  sat: number;
  clean: boolean;
  ts: number[];
  zs: number[];
}

function HoverRig({ picker }: { picker: ReactNode }) {
  const lab = useLab();
  const [kp, setKp] = useState(0.5);
  const [ki, setKi] = useState(0);
  const [kd, setKd] = useState(0);
  const [ff, setFf] = useState(true);
  const [aw, setAw] = useState(false);
  const [lag, setLag] = useState(false);
  const [noise, setNoise] = useState(false);
  const [dFilter, setDFilter] = useState(false);
  const [size, setSize] = useState(5);
  const [running, setRunning] = useState(false);
  const opts: HoverOptions = { feedforward: ff, antiWindup: aw, engineLag: lag ? 0.25 : 0, noise: noise ? 0.3 : 0, dFilter };
  const gains: PidGains = { kp, ki, kd };

  const fresh = () => {
    const s = hoverInit(BASE);
    if (!ff && ki > 0) s.integ = G;
    return s;
  };
  const sim = useRef<{ s: HoverState; r: number; gustUntil: number; hist: [number, number, number, number][]; step: StepRec | null } | null>(null);
  if (!sim.current) sim.current = { s: fresh(), r: BASE, gustUntil: -1, hist: [[0, BASE, BASE, (HOVER.m * G) / HOVER.fMax]], step: null };
  const S = sim.current;
  const cfgKey = JSON.stringify([gains, opts]);
  const lastKey = useRef(cfgKey);
  if (lastKey.current !== cfgKey) {
    lastKey.current = cfgKey;
    if (S.step) S.step.clean = false;
  }
  const reported = useRef(new Set<string>());
  const report = (k: string) => {
    if (!reported.current.has(k)) {
      reported.current.add(k);
      lab.report(k);
    }
  };

  const [runnerRef, redraw] = useRunner((n) => {
    for (let i = 0; i < n; i++) {
      const gust = S.s.t < S.gustUntil;
      hoverStep(S.s, gains, opts, S.r, gust ? GUST_FORCE : 0);
      if (S.step) {
        S.step.ts.push(S.s.t);
        S.step.zs.push(S.s.z);
        if (S.s.saturated) S.step.sat += TS;
        if (gust) S.step.clean = false;
      }
      if (Math.round(S.s.t / TS) % 2 === 0) S.hist.push([S.s.t, S.s.z, S.r, S.s.Fcmd / HOVER.fMax]);
    }
    while (S.hist.length && S.hist[0]![0] < S.s.t - HIST) S.hist.shift();
  }, running);

  // Live metrics for the current step.
  const st = S.step;
  const met = st ? stepMetrics(st.ts, st.zs, st.t0, st.from, st.to) : null;
  const span = st ? Math.abs(st.to - st.from) : 0;
  const complete = !!(met && Number.isFinite(met.settling) && S.s.t - st!.t0 - met.settling >= 3);
  const specOk = complete && st!.clean && span >= HOVER_SPEC.minStep && met!.overshoot <= HOVER_SPEC.overshoot && met!.settling <= HOVER_SPEC.settling;
  const aim = pdGainsFor(PLACEMENT_TARGET.wn, PLACEMENT_TARGET.zeta);
  const gainsMatch = ki === 0 && ff && Math.abs(kp - aim.kp) <= PLACEMENT_SPEC.tol * aim.kp && Math.abs(kd - aim.kd) <= PLACEMENT_SPEC.tol * aim.kd;
  const placeOk = specOk && gainsMatch && met!.overshoot <= PLACEMENT_SPEC.overshoot && met!.settling <= PLACEMENT_SPEC.settling;
  const windupOk = complete && st!.clean && aw && ki >= 0.1 && span >= 20 && st!.sat >= 1 && met!.overshoot <= 25;
  useEffect(() => {
    if (specOk) report("hover-spec");
    if (placeOk) report("pole-placement");
    if (windupOk) report("hover-no-windup");
  });

  const doStep = () => {
    const up = Math.abs(S.r - BASE) < 1e-6;
    const to = up ? BASE + size : BASE;
    S.step = { t0: S.s.t, from: S.s.z, to, sat: 0, clean: true, ts: [S.s.t], zs: [S.s.z] };
    S.r = to;
    setRunning(true);
  };
  const reset = () => {
    sim.current = { s: fresh(), r: BASE, gustUntil: -1, hist: [[0, BASE, BASE, (HOVER.m * G) / HOVER.fMax]], step: null };
    setRunning(false);
    // Already paused, setRunning changes nothing: redraw so the reset shows.
    redraw();
  };

  const t = S.s.t;
  const zSeries = S.hist.map((h) => [h[0], h[1]] as [number, number]);
  const rSeries = S.hist.map((h) => [h[0], h[2]] as [number, number]);
  const thSeries = S.hist.map((h) => [h[0], h[3] * 100] as [number, number]);
  const xDom: [number, number] = [Math.max(0, t - HIST), Math.max(HIST, t)];
  const zMax = Math.max(35, ...S.hist.map((h) => h[1] + 3));
  const done = (k: string) => lab.done(k) || reported.current.has(k);
  const throttle = S.s.Fcmd / HOVER.fMax;
  const recent = S.hist.filter((h) => h[0] >= t - 2);
  const recentErr = recent.length ? recent.reduce((acc, h) => acc + Math.abs(h[2] - h[1]), 0) / recent.length : 0;
  const gusting = t < S.gustUntil;

  // Drawing. The rocket is 56 units tall and stands on its altitude, so the top of the scale leaves room for it.
  const W = 170, Hh = 330, ground = 305;
  const sy = (z: number) => ground - (z / zMax) * (ground - 60);
  const zr = sy(S.s.z);
  const mark = zMax > 250 ? 100 : zMax > 100 ? 50 : 10;
  const marks = Array.from({ length: Math.floor(zMax / mark) + 1 }, (_, i) => i * mark);
  const gustY = Math.max(20, zr - 70);
  const flick = 0.85 + 0.15 * Math.sin(t * 47) * Math.sin(t * 13);
  const plume = (8 + 46 * Math.max(0, (throttle - 0.35) / 0.65)) * flick;
  return (
    <Figure
      kicker="Lab"
      title="Tune a PID: hover"
      caption={
        <>
          The test rocket in one dimension: <span style={{ whiteSpace: "nowrap" }}><M>{"\\ddot z = F/m - g"}</M>,</span> thrust 40–100% of 30 kN, controller at 50 Hz with the D term on the measured
          altitude. Press <b>Run</b>, then <b>Step setpoint</b>, and watch overshoot and settling. Change one thing at a time.
        </>
      }
      readouts={
        <>
          <Readout label="Altitude" value={fmt(S.s.z)} unit="m" />
          <Readout label="Throttle" value={fmt(throttle * 100, 0)} unit="%" tone={S.s.saturated ? "warn" : "default"} />
          <Readout label="Overshoot" value={met ? fmt(met.overshoot) : "—"} unit="%" tone={met && met.overshoot > HOVER_SPEC.overshoot ? "bad" : "default"} />
          <Readout label="Settling (2%)" value={met && Number.isFinite(met.settling) ? fmt(met.settling) : "—"} unit="s" />
          <Readout label="Error (mean of last 2 s)" value={fmt(recentErr, 2)} unit="m" />
        </>
      }
      controls={
        <>
          <ControlRow>{picker}</ControlRow>
          <ControlRow>
            <Button variant="primary" onClick={() => setRunning(!running)}>{running ? "❚❚ Pause" : "▶ Run"}</Button>
            <Button onClick={doStep}>Step setpoint {Math.abs(S.r - BASE) < 1e-6 ? `↑ ${size} m` : "↓ back"}</Button>
            <Button onClick={() => { S.gustUntil = S.s.t + 1.5; setRunning(true); }}>Gust ↓</Button>
            <Button variant="ghost" onClick={reset}>↺ Reset</Button>
            <Segmented label="Step size" value={size} onChange={setSize} options={[{ value: 2, label: "2 m" }, { value: 5, label: "5 m" }, { value: 20, label: "20 m" }]} />
          </ControlRow>
          <ControlRow>
            <Slider label={<M>{"K_p"}</M>} value={kp} onChange={setKp} min={0} max={4} step={0.02} unit="s⁻²" />
            <Slider label={<M>{"K_i"}</M>} value={ki} onChange={setKi} min={0} max={1.5} step={0.02} unit="s⁻³" />
            <Slider label={<M>{"K_d"}</M>} value={kd} onChange={setKd} min={0} max={4} step={0.02} unit="s⁻¹" />
          </ControlRow>
          <ControlRow>
            <Toggle label="Gravity feed-forward" checked={ff} onChange={setFf} />
            <Toggle label="Anti-windup" checked={aw} onChange={setAw} />
            <Toggle label="Engine lag 0.25 s" checked={lag} onChange={setLag} />
            <Toggle label="Altimeter noise" checked={noise} onChange={setNoise} />
            <Toggle label="Derivative filter" checked={dFilter} onChange={setDFilter} />
          </ControlRow>
        </>
      }
    >
      <div ref={runnerRef} style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "stretch" }}>
        <div style={{ flex: "0 0 150px", minWidth: 130 }}>
          <Svg width={W} height={Hh} label="The hovering rocket, its altitude and the setpoint">
            <line x1={0} x2={W} y1={ground} y2={ground} stroke={C.muted} strokeWidth={2} />
            {marks.map((z) => (
              <g key={z}>
                <line x1={0} x2={8} y1={sy(z)} y2={sy(z)} stroke={C.faint} />
                <Label x={12} y={z === 0 ? ground + 11 : sy(z)} anchor="start" size={10} color={C.faint}>{`${z}`}</Label>
              </g>
            ))}
            <line x1={30} x2={W} y1={sy(S.r)} y2={sy(S.r)} stroke={C.accent2} strokeDasharray="5 4" />
            <Label x={W - 4} y={sy(S.r) - 9} anchor="end" size={10} color={C.accent2}>setpoint</Label>
            <g transform={`translate(${W / 2 + 10}, ${zr})`}>
              <path d={`M -5 0 L 0 ${plume} L 5 0 Z`} fill={C.accent} opacity={0.85} />
              <path d={`M -2.5 0 L 0 ${plume * 0.6} L 2.5 0 Z`} fill={C.warn} opacity={0.9} />
              <rect x={-6} y={-46} width={12} height={44} rx={2} fill={C.surface2} stroke={C.fg} strokeWidth={1.2} />
              <path d="M -6 -46 L 0 -56 L 6 -46 Z" fill={C.fg} />
              <path d="M -6 -6 L -11 0 M 6 -6 L 11 0" stroke={C.fg} strokeWidth={1.2} />
            </g>
            {gusting && <path d={`M ${W / 2 - 30} ${gustY} l 0 30 m -5 -8 l 5 8 l 5 -8`} stroke={C.bad} strokeWidth={2} fill="none" />}
            {gusting && <Label x={W / 2 - 30} y={gustY - 8} size={10} color={C.bad}>gust</Label>}
          </Svg>
        </div>
        <div style={{ flex: "1 1 320px", minWidth: 0 }}>
          <Plot
            height={170}
            x={{ label: "t (s)", domain: xDom }}
            y={{ label: "altitude (m)", domain: [0, zMax] }}
            series={[
              { points: rSeries, label: "setpoint", color: 2, dashed: true },
              { points: zSeries, label: "altitude", color: 1 },
            ]}
            legend
            hover={false}
          />
          <Plot
            height={130}
            x={{ label: "t (s)", domain: xDom }}
            y={{ label: "throttle (%)", domain: [0, 125] }}
            series={[{ points: thSeries, label: "throttle", color: 4 }]}
            lines={[{ y: 40, dashed: true, color: C.faint }, { y: 100, label: "max", dashed: true, color: C.faint }]}
            // Named below its line: the trace fills the band between the limits and would cross a label there.
            overlay={({ sy: py, plot }) => (
              <text x={plot.x + plot.w - 6} y={py(40) + 14} textAnchor="end" className="w-plot-note" fill={C.faint}>min 40%</text>
            )}
            hover={false}
          />
          <Targets
            items={[
              { label: <>Hover spec: a step of ≥ {HOVER_SPEC.minStep} m with overshoot ≤ {HOVER_SPEC.overshoot}% and settling ≤ {HOVER_SPEC.settling} s</>, ok: specOk, done: done("hover-spec") },
              { label: <>No windup: anti-windup on, <M>{"K_i \\ge 0.1"}</M>, a 20 m step that saturates for ≥ 1 s, overshoot ≤ 25%</>, ok: windupOk, done: done("hover-no-windup") },
              { label: <>Pole placement: gains from the formula for <M>{`\\omega_n = ${PLACEMENT_TARGET.wn},\\ \\zeta = ${PLACEMENT_TARGET.zeta}`}</M> (within 4%, <M>{"K_i = 0"}</M>, feed-forward on), then overshoot ≤ {PLACEMENT_SPEC.overshoot}% and settling ≤ {PLACEMENT_SPEC.settling} s</>, ok: placeOk, done: done("pole-placement") },
            ]}
          />
        </div>
      </div>
    </Figure>
  );
}

// ─────────────────────────────── Broom rig ───────────────────────────────

const POKE = 0.8;

function BroomRig({ picker }: { picker: ReactNode }) {
  const lab = useLab();
  const [kp, setKp] = useState(BROOM_DEFAULT_GAINS.kp);
  const [ki, setKi] = useState(BROOM_DEFAULT_GAINS.ki);
  const [kd, setKd] = useState(BROOM_DEFAULT_GAINS.kd);
  const [lag, setLag] = useState(true);
  const [running, setRunning] = useState(false);
  const gains: PidGains = { kp, ki, kd };
  const sim = useRef<{ s: BroomState; hist: [number, number][]; poke: number; worstLate: number } | null>(null);
  if (!sim.current) sim.current = { s: broomInit(0), hist: [[0, 0]], poke: -1, worstLate: 0 };
  const S = sim.current;
  const reported = useRef(false);

  const [runnerRef, redraw] = useRunner((n) => {
    for (let i = 0; i < n; i++) {
      broomStep(S.s, gains, lag);
      if (Math.round(S.s.t / TS) % 2 === 0) S.hist.push([S.s.t, (S.s.th * 180) / Math.PI]);
      if (S.poke >= 0 && S.s.t - S.poke >= 5) S.worstLate = Math.max(S.worstLate, Math.abs(S.s.th));
    }
    while (S.hist.length && S.hist[0]![0] < S.s.t - 15) S.hist.shift();
    if (S.s.fallen) setRunning(false);
  }, running);

  const since = S.poke >= 0 ? S.s.t - S.poke : 0;
  const balanced = S.poke >= 0 && !S.s.fallen && since >= 10 && S.worstLate < (5 * Math.PI) / 180;
  useEffect(() => {
    if (balanced && !reported.current) {
      reported.current = true;
      lab.report("pendulum-balanced");
    }
  });
  const poke = (dir: number) => {
    if (S.s.fallen) return;
    S.s.om += dir * POKE;
    S.poke = S.s.t;
    S.worstLate = 0;
    setRunning(true);
  };
  const reset = () => {
    sim.current = { s: broomInit(0), hist: [[0, 0]], poke: -1, worstLate: 0 };
    setRunning(false);
    // After a fall the rig is already stopped, so setRunning changes nothing: redraw so the reset shows.
    redraw();
  };

  const roots = polyRoots(broomCharPoly(gains));
  const maxRe = Math.max(...roots.map((r) => r.re));
  const stableLin = maxRe < -1e-6;
  const marginal = Math.abs(maxRe) <= 1e-6;
  const t = S.s.t;
  const W = 480, Hh = 260, ground = 225, px = 110;
  const bx = W / 2;
  const len = 1.5 * px;
  const tipX = bx + Math.sin(S.s.th) * len;
  const tipY = ground - 18 - Math.cos(S.s.th) * len;
  const offset = (((S.s.x * px) % 55) + 55) % 55;
  const ticks = Array.from({ length: 11 }, (_, i) => i * 55 - offset).filter((x) => x >= 0 && x <= W);
  const headAng = (S.s.th * 180) / Math.PI;
  const done = lab.done("pendulum-balanced") || reported.current;
  return (
    <Figure
      kicker="Lab"
      title="Tune a PID: balance the broom"
      caption={
        <>
          A broom on your palm: <M>{"\\ddot\\theta = (g\\sin\\theta - a\\cos\\theta)/L"}</M> with <M>{"L = 1.2\\,\\text{m}"}</M>, and the hand's acceleration{" "}
          <M>{"a = K_p\\theta + K_i\\!\\int\\!\\theta + K_d\\dot\\theta"}</M> (limited to ±2 g), drawn as a blue arrow. Click either side of the broom, or use the buttons, to poke it.
          The view follows the hand.
        </>
      }
      readouts={
        <>
          <Readout label="Tilt" value={fmt((S.s.th * 180) / Math.PI)} unit="°" tone={S.s.fallen ? "bad" : "default"} />
          <Readout label="Hand speed" value={fmt(S.s.v, 2)} unit="m/s" />
          <Readout label="Upright since poke" value={S.poke >= 0 && !S.s.fallen ? fmt(since) : "—"} unit="s" tone={balanced ? "good" : "default"} />
          <Readout label="Linear model" value={stableLin ? "stable" : marginal ? "marginal" : "unstable"} tone={stableLin ? "good" : "bad"} />
        </>
      }
      controls={
        <>
          <ControlRow>{picker}</ControlRow>
          <ControlRow>
            <Button variant="primary" onClick={() => setRunning(!running)} disabled={S.s.fallen}>{running ? "❚❚ Pause" : "▶ Run"}</Button>
            <Button onClick={() => poke(-1)} disabled={S.s.fallen}>← Poke</Button>
            <Button onClick={() => poke(1)} disabled={S.s.fallen}>Poke →</Button>
            <Button variant="ghost" onClick={reset}>↺ Reset</Button>
            <Toggle label="Hand lag 50 ms" checked={lag} onChange={setLag} />
          </ControlRow>
          <ControlRow>
            <Slider label={<M>{"K_p"}</M>} value={kp} onChange={setKp} min={0} max={60} step={0.5} unit="m/s² per rad" />
            <Slider label={<M>{"K_i"}</M>} value={ki} onChange={setKi} min={0} max={40} step={0.5} unit="m/s³ per rad" />
            <Slider label={<M>{"K_d"}</M>} value={kd} onChange={setKd} min={0} max={12} step={0.1} unit="m/s² per rad/s" />
          </ControlRow>
        </>
      }
    >
      <div ref={runnerRef} style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        <div style={{ flex: "1 1 300px", minWidth: 0 }}>
          <Svg
            width={W}
            height={Hh}
            label="The broom balanced on a moving hand"
            svgProps={{
              onClick: (e) => {
                const r = (e.currentTarget as SVGSVGElement).getBoundingClientRect();
                const xLocal = ((e.clientX - r.left) / Math.max(1, r.width)) * W;
                poke(xLocal < tipX ? 1 : -1);
              },
              style: { cursor: "pointer" },
            }}
          >
            <line x1={0} x2={W} y1={ground} y2={ground} stroke={C.muted} strokeWidth={2} />
            {ticks.map((x, i) => <line key={i} x1={x} x2={x} y1={ground} y2={ground + 8} stroke={C.faint} />)}
            <rect x={bx - 26} y={ground - 18} width={52} height={18} rx={4} fill={C.surface2} stroke={C.fg} />
            {!S.s.fallen && Math.abs(S.s.aCmd) > 0.5 && (
              <Arrow x1={bx} y1={ground - 9} x2={bx + Math.sign(S.s.aCmd) * Math.min(70, 8 + Math.abs(S.s.aCmd) * 3)} y2={ground - 9} color={2} width={2.5} />
            )}
            <line x1={bx} y1={ground - 18} x2={tipX} y2={tipY} stroke={C.warn} strokeWidth={5} strokeLinecap="round" />
            <g transform={`translate(${tipX}, ${tipY}) rotate(${headAng})`}>
              <rect x={-22} y={-24} width={44} height={20} rx={3} fill={S.s.fallen ? C.bad : C.accent} />
            </g>
            <Label x={14} y={18} anchor="start" size={S.s.fallen ? 14 : 12} color={S.s.fallen ? C.bad : C.muted} bold={S.s.fallen}>
              {S.s.fallen ? "The broom fell. Press Reset" : running ? `t = ${fmt(t)} s` : t > 0 ? "Paused" : "Press Run, then poke the broom"}
            </Label>
          </Svg>
        </div>
        <div style={{ flex: "1 1 260px", minWidth: 0 }}>
          <Plot
            height={190}
            x={{ label: "t (s)", domain: [Math.max(0, t - 15), Math.max(15, t)] }}
            y={{ label: "tilt θ (°)", domain: [-40, 40] }}
            series={[{ points: S.hist, label: "θ", color: 1 }]}
            lines={[{ y: 5, dashed: true, color: C.faint }, { y: -5, dashed: true, color: C.faint }]}
            hover={false}
          />
          <Targets
            items={[
              { label: <>Balanced: still upright 10 s after a poke, within ±5° for the last 5 s</>, ok: balanced, done },
              { label: <>Linear model needs <M>{"K_p > g"}</M>, <M>{"K_d > 0"}</M> and <M>{`K_i < K_d(K_p - g)/L`}</M></>, ok: stableLin, done: false },
            ]}
          />
        </div>
      </div>
    </Figure>
  );
}

