import { useEffect, useId, useMemo, useRef, useState, type ReactNode } from "react";
import { Arrow, Button, C, ControlRow, Figure, Label, M, Plot, Readout, Segmented, Slider, Svg, Toggle, formatNumber, loadJax, useAnimationFrame, useElementSize, useLab, type Jax } from "../lib";
import {
  DEFAULT_GAINS, DEFAULT_WEIGHTS, DEG, H1, LANDING_SPEC, NS_BASE, S, TS,
  cascadeAsK, closedLoop, delaySteps, eigenvalues, hopperStep, initState, judge, kAsCascade, lateralModel, lqrLateral, makeParams, muC,
  type Complex, type HopperConfig, type HopperGains, type StepInfo, type Touchdown,
} from "./_hopper-sim";
import { MC_SPREAD, gustShape, runMonteCarlo, type McResult } from "./_hopper-jax";
import { makeNormal } from "./_pid-sim";

type Stage = 1 | 2 | 3 | 4 | 5;
type Ctrl = "hand" | "lqr";

const STAGES: { value: Stage; label: string }[] = [
  { value: 1, label: "1 Attitude" },
  { value: 2, label: "2 Altitude" },
  { value: 3, label: "3 Position" },
  { value: 4, label: "4 LQR" },
  { value: 5, label: "5 Monte-Carlo" },
];

const PAD_X = 20;
const HOP_Z = 10;
const KICK = 0.4; // rad/s
/** The mass whose LQR gains the whole Monte-Carlo batch flies: the middle of its spread, kg. */
const MC_MASS = (MC_SPREAD.mass[0] + MC_SPREAD.mass[1]) / 2;
/** Fixed decimals with a real minus sign and no "−0.0". */
const fmt = (v: number, d = 1) => (Number.isFinite(v) ? formatNumber(v, `.${d}f`) : "—");
/** A whole number with thousands separators ("2,000"), as the lessons write it. */
const int = (v: number) => formatNumber(v, "int");
const poleText = (ps: Complex[]) =>
  ps
    .slice()
    .sort((a, b) => a.re - b.re || b.im - a.im)
    .filter((p) => p.im >= 0)
    .map((p) => (Math.abs(p.im) < 1e-6 ? fmt(p.re, 2) : `${fmt(p.re, 2)} ± ${fmt(p.im, 2)}j`))
    .join(",  ");

/** Why a touchdown failed the landing spec, in a few words (the first reason that applies). */
function landingVerdict(td: Touchdown, onPadStage: boolean): string {
  if (td.vz <= -LANDING_SPEC.vz) return `Crashed at ${fmt(-td.vz, 1)} m/s`;
  if (Math.abs(td.tilt) >= LANDING_SPEC.tilt) return `Landed tilted ${fmt(Math.abs(td.tilt) / DEG, 0)}° and tipped over`;
  // Upright at touchdown, but it swung past the in-flight limit on the way: say that, not a touchdown tilt.
  if (td.maxTilt >= LANDING_SPEC.maxTilt) return `Landed, but tilted past ${int(LANDING_SPEC.maxTilt / DEG)}° in flight`;
  if (!onPadStage) return "Landed";
  if (Math.abs(td.dx) >= LANDING_SPEC.dx) return `Missed the pad by ${fmt(Math.abs(td.dx), 1)} m`;
  if (Math.abs(td.vx) >= LANDING_SPEC.vx) return `Touched down sliding at ${fmt(Math.abs(td.vx), 1)} m/s`;
  return "Landed on the pad";
}

interface Hist {
  t: number;
  th: number;
  d: number;
  thCmd: number;
  x: number;
  z: number;
  thr: number;
}

interface Sim {
  s: number[];
  t: number;
  hist: Hist[];
  info: StepInfo;
  rand: () => number;
  gusts: { t0: number; amp: number }[];
  nextGust: number;
  gustSign: number;
  kickT: number;
  worstLate: number;
  holdT: number;
  bigGust: boolean;
  lost: boolean;
  /** Propellant exhausted (mass down to dry mass): the flight ends. */
  empty: boolean;
}

function scenario(stage: Stage, nd: number): number[] {
  if (stage === 1) {
    const s = initState({ z0: HOP_Z, theta0: 10 * DEG, nDelay: nd });
    return s;
  }
  return initState({ nDelay: nd });
}

function newSim(stage: Stage, nd: number): Sim {
  return {
    s: scenario(stage, nd), t: 0, hist: [], info: { dCmd: 0, thCmd: 0, Fcmd: 0 }, rand: makeNormal(11),
    gusts: [], nextGust: 6, gustSign: 1, kickT: stage === 1 ? 0 : -1, worstLate: 0, holdT: 0, bigGust: false, lost: false, empty: false,
  };
}

/** Lab: fly the hopper. Reports attitude-held, hover-held, hop-complete, gust-survived and robust. */
export default function HopperLab({ stage: stageProp = 1 }: { stage?: number | string }) {
  const lab = useLab();
  const stage0 = Number(stageProp) || 1;
  const [stage, setStageRaw] = useState<Stage>(([1, 2, 3, 4, 5] as const).find((v) => v === stage0) ?? 1);
  // Gains: opened at stage 1, the attitude loop starts deliberately under-tuned; opened at a later
  // stage (a later lab step embeds the figure again), every loop starts at the hand-tuned defaults.
  const [gains, setGains] = useState<HopperGains>(stage0 > 1 ? DEFAULT_GAINS : { ...DEFAULT_GAINS, kpT: 0.3, kdT: 0.05 });
  const setG = (k: keyof HopperGains) => (v: number) => setGains((g) => ({ ...g, [k]: v }));
  const [massModel, setMassModel] = useState(true);
  const [ctrl, setCtrl] = useState<Ctrl>("hand");
  const [wx, setWx] = useState(DEFAULT_WEIGHTS.xMax);
  const [wth, setWth] = useState(DEFAULT_WEIGHTS.thMax / DEG);
  const [wd, setWd] = useState(DEFAULT_WEIGHTS.dMax / DEG);
  const [wind, setWind] = useState(0);
  const [gustAmp, setGustAmp] = useState(12);
  const [randomGusts, setRandomGusts] = useState(false);
  const [actBw, setActBw] = useState(10);
  const [delay, setDelay] = useState(0.02);
  const [noise, setNoise] = useState(false);
  const [running, setRunning] = useState(false);
  const [speed, setSpeed] = useState(1);
  const nd = delaySteps(delay);

  const [sceneRef, sceneBox] = useElementSize();
  const sim = useRef<Sim | null>(null);
  if (!sim.current) sim.current = newSim(stage, nd);
  const Sm = sim.current;
  // Keep the delay line the right length if the delay changes mid-flight.
  if (Sm.s.length !== NS_BASE + nd) {
    const old = Sm.s.slice(NS_BASE);
    Sm.s = [...Sm.s.slice(0, NS_BASE), ...Array.from({ length: nd }, (_, i) => old[i] ?? 0)];
  }
  const reset = (st: Stage = stage) => {
    sim.current = newSim(st, nd);
    acc.current = 0;
    setRunning(false);
    // Paused or after the flight is over, setRunning changes nothing: redraw so the reset shows.
    setTick((k) => (k + 1) % 1e6);
  };
  const setStage = (st: Stage) => {
    setStageRaw(st);
    reset(st);
  };

  // LQR gains at the current mass, recomputed as propellant burns (gain scheduling).
  const mass = Sm.s[S.m]!;
  const mKey = Math.round(mass / 10) * 10;
  const weights = { xMax: wx, thMax: wth * DEG, dMax: wd * DEG };
  const lqr = useMemo(() => lqrLateral(mKey, weights), [mKey, wx, wth, wd]); // eslint-disable-line react-hooks/exhaustive-deps
  const useLqr = stage >= 4 && ctrl === "lqr";
  const flyGains: HopperGains = useLqr ? kAsCascade(lqr.K, gains) : gains;
  const cfg: HopperConfig = {
    gains: flyGains, actBw, delay, massModel, posLoop: stage >= 3, hop: stage >= 3, padX: PAD_X, hopZ: HOP_Z, tTranslate: 6,
  };
  const params = makeParams(cfg);

  // ── the real-time loop ──
  const acc = useRef(0);
  const [, setTick] = useState(0);
  const reported = useRef(new Set<string>());
  const [flags, setFlags] = useState<string[]>([]);
  const report = (k: string) => {
    if (reported.current.has(k)) return;
    reported.current.add(k);
    lab.report(k);
    setFlags([...reported.current]);
  };
  const pending = useRef<string[]>([]);

  useAnimationFrame((dt) => {
    acc.current += dt * speed;
    const n = Math.min(60, Math.floor(acc.current / TS));
    acc.current -= n * TS;
    if (!n) return;
    const X = sim.current!;
    for (let i = 0; i < n; i++) {
      if (X.s[S.landed]! > 0.5 || X.lost || X.empty) break;
      const t = X.t;
      if (randomGusts && t >= X.nextGust) {
        X.gusts.push({ t0: t, amp: X.gustSign * gustAmp });
        X.gustSign = -X.gustSign;
        X.nextGust = t + 5 + 4 * Math.abs(X.rand()) / 2;
      }
      let w = wind;
      for (const g of X.gusts) w += gustShape(t, g.t0, g.amp);
      if (X.gusts.some((g) => t >= g.t0 && t <= g.t0 + 2 && Math.abs(g.amp) >= 8)) X.bigGust = true;
      const nT = noise ? MC_SPREAD.noiseT * DEG * X.rand() : 0;
      const nW = noise ? MC_SPREAD.noiseW * DEG * X.rand() : 0;
      X.s = hopperStep(X.s, params, [nT, nW, w, t], X.info);
      X.t = t + TS;
      const th = X.s[S.th]!;
      if (Math.abs(th) > 60 * DEG) X.lost = true;
      if (X.s[S.m]! <= H1.mDry + 0.5 && X.s[S.z]! > 0.05) X.empty = true;
      // Achievement bookkeeping.
      if (stage === 1 && X.kickT >= 0 && X.t - X.kickT >= 3) X.worstLate = Math.max(X.worstLate, Math.abs(th));
      if (stage === 2) {
        const ok = X.s[S.zref]! >= HOP_Z - 1e-6 && Math.abs(X.s[S.z]! - HOP_Z) < 0.25 && Math.abs(th) < 2 * DEG;
        X.holdT = ok ? X.holdT + TS : 0;
      }
      if (Math.round(X.t / TS) % 5 === 0)
        X.hist.push({ t: X.t, th: th / DEG, d: X.s[S.d]! / DEG, thCmd: X.info.thCmd / DEG, x: X.s[S.x]!, z: X.s[S.z]!, thr: (X.s[S.F]! / H1.fMax) * 100 });
    }
    while (X.hist.length > 900) X.hist.shift();
    const ev: string[] = [];
    if (stage === 1 && !X.lost && X.kickT >= 0 && X.t - X.kickT >= 8 && X.worstLate < 1 * DEG) ev.push("attitude-held");
    if (stage === 2 && X.holdT >= 10) ev.push("hover-held");
    if (stage >= 3 && X.s[S.landed]! > 0.5) {
      const td = judge(X.s, PAD_X);
      if (td.ok) {
        ev.push("hop-complete");
        if (X.bigGust) ev.push("gust-survived");
      }
    }
    pending.current.push(...ev);
    if (X.s[S.landed]! > 0.5 || X.lost || X.empty) setRunning(false);
    setTick((k) => (k + 1) % 1e6);
  }, running);
  useEffect(() => {
    while (pending.current.length) report(pending.current.shift()!);
  });

  // ── Monte-Carlo ──
  const [jax, setJax] = useState<Jax | null>(null);
  const [jaxState, setJaxState] = useState<"idle" | "loading" | "ready" | "failed">("idle");
  const [mc, setMc] = useState<{ running: boolean; progress: number; result: McResult | null; flown: string }>({ running: false, progress: 0, result: null, flown: "" });
  const alive = useRef(true);
  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);
  useEffect(() => {
    if (stage !== 5 || jaxState !== "idle") return;
    setJaxState("loading");
    const timer = setTimeout(() => alive.current && setJaxState((s) => (s === "loading" ? "failed" : s)), 30000);
    loadJax().then(
      (j) => {
        clearTimeout(timer);
        if (!alive.current) return;
        setJax(j);
        setJaxState("ready");
      },
      (e) => {
        clearTimeout(timer);
        console.error("jax-js failed to load", e);
        if (alive.current) setJaxState("failed");
      },
    );
  }, [stage, jaxState]);
  const lqrMc = useMemo(() => lqrLateral(MC_MASS, weights), [wx, wth, wd]); // eslint-disable-line react-hooks/exhaustive-deps
  const mcGains: HopperGains = useLqr ? kAsCascade(lqrMc.K, gains) : gains;
  const mcCfg: HopperConfig = { ...cfg, gains: mcGains };
  /** Everything of the reader's that the batch depends on: gains, delay, actuator, mass model. */
  const mcKey = JSON.stringify(mcCfg);
  const runMc = async () => {
    if (!jax || mc.running) return;
    setMc({ running: true, progress: 0, result: null, flown: "" });
    try {
      const res = await runMonteCarlo(jax, mcCfg, 256, 7, (f) => alive.current && setMc((m) => ({ ...m, progress: f })), () => !alive.current);
      if (!alive.current) return;
      setMc({ running: false, progress: 1, result: res, flown: mcKey });
      if (res && res.success >= 0.9) pending.current.push("robust");
      setTick((k) => (k + 1) % 1e6);
    } catch (e) {
      console.error("Monte-Carlo failed", e);
      if (alive.current) {
        setMc({ running: false, progress: 0, result: null, flown: "" });
        setJaxState("failed");
      }
    }
  };

  // ── derived numbers for display ──
  const s = Sm.s;
  const t = Sm.t;
  const th = s[S.th]!;
  const F = s[S.F]!;
  const muNow = muC(mass, Math.max(F, 1));
  const muHover = muC(mass);
  const wnAtt = Math.sqrt(Math.max(0, muHover * flyGains.kpT));
  const zetaAtt = wnAtt > 0 ? (muHover * flyGains.kdT) / (2 * wnAtt) : NaN;
  const wnPos = Math.sqrt(Math.max(0, flyGains.kpX));
  const zetaPos = wnPos > 0 ? flyGains.kdX / (2 * wnPos) : NaN;
  const landed = s[S.landed]! > 0.5;
  const td = judge(s, PAD_X);
  const over = landed || Sm.lost || Sm.empty;
  const status = Sm.lost
    ? "Lost control and tipped over"
    : Sm.empty
      ? "Out of propellant"
      : landed
        ? landingVerdict(td, stage >= 3)
        : t === 0 ? "Ready" : s[S.z]! <= 0 && t < 1 ? "On the pad" : s[S.desc]! > 0.5 ? "Descending" : "Flying";
  const statusTone = Sm.lost || Sm.empty || (landed && !td.ok) ? "bad" : landed ? "good" : "default";
  let windNow = wind;
  for (const g of Sm.gusts) windNow += gustShape(t, g.t0, g.amp);
  const gusting = Math.abs(windNow - wind) > 1;
  const engineOff = landed || F < 100;
  const done = (k: string) => lab.done(k) || flags.includes(k);

  // ── scene ── (a narrower window of the world on a phone, so the drawing is not shrunk to illegibility)
  const W = sceneBox.width < 520 ? 400 : 640, Hh = 300, ground = 282, px = 12.5;
  const clipId = useId();
  let left = W < 600 ? -5 : -15.6;
  const xv = s[S.x]!;
  if (xv < left + 5) left = xv - 5;
  if (xv > left + W / px - 5) left = xv - W / px + 5;
  // z is the height of the feet. The window rises with a rocket whose nose, 8.5 m above them, would leave it.
  const low = Math.max(0, s[S.z]! + 9 - ground / px);
  const feet = 3.5; // m below the center of mass: the legs hold the engine clear of the ground
  const sx = (x: number) => (x - left) * px;
  const sy = (h: number) => ground - (h - low) * px;
  const flick = 0.85 + 0.15 * Math.sin(t * 53) * Math.sin(t * 17 + 1);
  const plume = engineOff ? 0 : (0.6 + 3.2 * (F / H1.fMax)) * px * flick;
  const trail = Sm.hist.map((h) => `${sx(h.x).toFixed(1)},${sy(feet + h.z).toFixed(1)}`).join(" ");
  const gridXs = Array.from({ length: 12 }, (_, i) => Math.ceil(left / 5) * 5 + i * 5);
  const gridZs = Array.from({ length: 5 }, (_, i) => Math.floor(low / 5) * 5 + 5 + i * 5).filter((h) => sy(h) > 50);

  // ── plots ──
  const tw: [number, number] = [Math.max(0, t - 30), Math.max(30, t)];
  // Before the first step there is only the starting state: it gives the empty plots their scale.
  const hist: Hist[] = Sm.hist.length ? Sm.hist : [{ t: 0, th: th / DEG, d: 0, thCmd: 0, x: xv, z: s[S.z]!, thr: 0 }];
  const P = (f: (h: Hist) => number) => hist.map((h) => [h.t, f(h)] as [number, number]);

  const kHand = cascadeAsK(gains);
  const { A, B } = lateralModel(mKey);
  const polesHand = eigenvalues(closedLoop(A, B, kHand));
  const polesLqr = eigenvalues(closedLoop(A, B, lqr.K));

  const mcPoints = mc.result?.touchdowns.filter((d) => d.landed) ?? [];
  // Every descent is at about 1 m/s, so the informative plane is miss distance against sideways speed.
  // One that came down beyond the scale is drawn at the edge, just inside so that its dot is whole, and counted in the text.
  const mcPt = (d: Touchdown) => [Math.max(-4.85, Math.min(4.85, d.dx)), Math.max(-1.91, Math.min(1.91, d.vx))] as [number, number];
  const mcBeyond = mcPoints.filter((d) => Math.abs(d.dx) > 5 || Math.abs(d.vx) > 2).length;
  // A red dot inside the box met both plotted limits and broke one of the others.
  const mcInside = mcPoints.filter((d) => !d.ok && Math.abs(d.dx) < LANDING_SPEC.dx && Math.abs(d.vx) < LANDING_SPEC.vx).length;
  const mcOk = mcPoints.filter((d) => d.ok).map(mcPt);
  const mcBad = mcPoints.filter((d) => !d.ok).map(mcPt);
  const mcMissing = (mc.result?.flights ?? 0) - mcPoints.length;
  const mcStale = mc.result !== null && mc.flown !== mcKey;

  const gainTable: ReactNode = (
    <div style={{ overflowX: "auto", margin: "10px 0 4px" }}>
      <div style={{ fontSize: 13, color: "var(--text-2)", marginBottom: 4 }}>
        Both designs as one gain row, <M>{"\\delta = -K\\,[x - x_\\text{ref},\\ \\dot x,\\ \\theta,\\ \\omega]"}</M>, with the closed-loop poles of the linear model at {int(mKey)} kg:
      </div>
      <table style={{ borderCollapse: "collapse", fontSize: 13, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" }}>
        <thead>
          <tr style={{ color: "var(--text-3)", textAlign: "right" }}>
            <th style={{ textAlign: "left", padding: "2px 8px 2px 0", fontWeight: 500 }}>design</th>
            <th style={{ padding: "2px 6px", fontWeight: 500 }}>K₁ (rad/m)</th>
            <th style={{ padding: "2px 6px", fontWeight: 500 }}>K₂ (rad·s/m)</th>
            <th style={{ padding: "2px 6px", fontWeight: 500 }}>K₃</th>
            <th style={{ padding: "2px 6px", fontWeight: 500 }}>K₄ (s)</th>
            <th style={{ textAlign: "left", padding: "2px 0 2px 8px", fontWeight: 500 }}>poles (1/s)</th>
          </tr>
        </thead>
        <tbody>
          {[
            { name: "Hand-tuned", K: kHand, poles: polesHand, on: !useLqr },
            { name: "LQR", K: lqr.K, poles: polesLqr, on: useLqr },
          ].map((r) => (
            <tr key={r.name} style={{ color: r.on ? "var(--text)" : "var(--text-2)", textAlign: "right" }}>
              <td style={{ textAlign: "left", padding: "2px 8px 2px 0", fontWeight: r.on ? 650 : 400 }}>{r.on ? "▸ " : ""}{r.name}</td>
              {r.K.map((k, i) => <td key={i} style={{ padding: "2px 6px" }}>{fmt(k, 3)}</td>)}
              <td style={{ textAlign: "left", padding: "2px 0 2px 8px" }}>{poleText(r.poles)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  const stagePanel: ReactNode = (() => {
    const att = (
      <>
        <Slider label={<M>{"K_{p\\theta}"}</M>} value={gains.kpT} onChange={setG("kpT")} min={0} max={6} step={0.05} />
        <Slider label={<M>{"K_{d\\theta}"}</M>} value={gains.kdT} onChange={setG("kdT")} min={0} max={2} step={0.01} unit="s" />
      </>
    );
    if (stage === 1)
      return (
        <ControlRow>
          {att}
          <Button onClick={() => { sim.current!.s[S.om] = sim.current!.s[S.om]! + KICK; sim.current!.kickT = sim.current!.t; sim.current!.worstLate = 0; setRunning(true); }}>Kick ↻</Button>
        </ControlRow>
      );
    if (stage === 2)
      return (
        <ControlRow>
          <Slider label={<M>{"K_{pz}"}</M>} value={gains.kpZ} onChange={setG("kpZ")} min={0} max={4} step={0.05} unit="s⁻²" />
          <Slider label={<M>{"K_{dz}"}</M>} value={gains.kdZ} onChange={setG("kdZ")} min={0} max={4} step={0.05} unit="s⁻¹" />
          <Slider label={<M>{"K_{iz}"}</M>} value={gains.kiZ} onChange={setG("kiZ")} min={0} max={1} step={0.02} unit="s⁻³" />
          <Toggle label="Flight computer knows its mass" checked={massModel} onChange={setMassModel} />
        </ControlRow>
      );
    if (stage === 3)
      return (
        <>
          <ControlRow>
            <Slider label={<M>{"K_{px}"}</M>} value={gains.kpX} onChange={setG("kpX")} min={0} max={1.5} step={0.01} unit="s⁻²" />
            <Slider label={<M>{"K_{dx}"}</M>} value={gains.kdX} onChange={setG("kdX")} min={0} max={3} step={0.02} unit="s⁻¹" />
          </ControlRow>
          <ControlRow>{att}</ControlRow>
        </>
      );
    return (
      <>
        <ControlRow>
          <Segmented label="Lateral controller" value={ctrl} onChange={setCtrl} options={[{ value: "hand", label: "Hand-tuned cascade" }, { value: "lqr", label: "LQR" }]} />
        </ControlRow>
        <ControlRow>
          <Slider label="Tolerable position error" value={wx} onChange={setWx} min={0.3} max={8} step={0.1} unit="m" />
          <Slider label="Tolerable tilt" value={wth} onChange={setWth} min={1} max={15} step={0.5} unit="°" />
          <Slider label="Tolerable gimbal" value={wd} onChange={setWd} min={0.5} max={8} step={0.5} unit="°" />
        </ControlRow>
        {stage === 5 && (
          <ControlRow>
            <Slider label={<M>{"K_{p\\theta}"}</M>} value={gains.kpT} onChange={setG("kpT")} min={0} max={6} step={0.05} />
            <Slider label={<M>{"K_{d\\theta}"}</M>} value={gains.kdT} onChange={setG("kdT")} min={0} max={2} step={0.01} unit="s" />
            <Slider label={<M>{"K_{px}"}</M>} value={gains.kpX} onChange={setG("kpX")} min={0} max={1.5} step={0.01} unit="s⁻²" />
            <Slider label={<M>{"K_{dx}"}</M>} value={gains.kdX} onChange={setG("kdX")} min={0} max={3} step={0.02} unit="s⁻¹" />
          </ControlRow>
        )}
      </>
    );
  })();

  const stageReadouts: ReactNode =
    stage === 1 || stage === 3 ? (
      <>
        <Readout label={<>attitude <M>{"\\omega_n"}</M></>} value={fmt(wnAtt, 2)} unit="rad/s" />
        <Readout label={<>attitude <M>{"\\zeta"}</M></>} value={fmt(zetaAtt, 2)} tone={zetaAtt < 0.3 ? "warn" : "default"} />
        {stage === 3 && <Readout label={<>position <M>{"\\omega_n"}</M></>} value={fmt(wnPos, 2)} unit="rad/s" />}
        {stage === 3 && <Readout label="Time-scale ratio" value={wnPos > 0 ? fmt(wnAtt / wnPos, 1) : "—"} unit={wnPos > 0 ? "×" : undefined} tone={!(wnPos > 0) ? "default" : wnAtt / wnPos < 3 ? "warn" : "good"} />}
        {stage === 3 && <Readout label={<>position <M>{"\\zeta"}</M></>} value={fmt(zetaPos, 2)} />}
      </>
    ) : stage === 2 ? (
      <>
        <Readout label="Altitude error" value={fmt(HOP_Z - s[S.z]!, 2)} unit="m" />
        <Readout label="Held ±0.25 m for" value={fmt(Sm.holdT, 1)} unit="s" tone={Sm.holdT >= 10 ? "good" : "default"} />
      </>
    ) : null;

  const goals: { key: string; label: ReactNode; stage: Stage[] }[] = [
    { key: "attitude-held", label: <>Attitude held: after the start or a kick, within ±1° from 3 s to 8 s later</>, stage: [1] },
    { key: "hover-held", label: <>Hover held: 10 m ± 0.25 m, tilt under 2°, for 10 s</>, stage: [2] },
    { key: "hop-complete", label: <>Hop complete: land upright within {LANDING_SPEC.dx} m of the pad 20 m away, with a sink rate under {LANDING_SPEC.vz} m/s and a sideways speed under {LANDING_SPEC.vx} m/s</>, stage: [3, 4, 5] },
    { key: "gust-survived", label: <>Gust survived: complete the hop through a gust of 8 m/s or more</>, stage: [3, 4, 5] },
    { key: "robust", label: <>Robust: ≥ 90% of 256 randomized flights land on the pad</>, stage: [5] },
  ];

  return (
    <Figure
      kicker="Lab"
      title="Fly the test rocket"
      caption={
        <>
          The test rocket in two dimensions: 2,000 kg wet, 30 kN, gimbal ±8°, <M>{"\\mu_c = F\\,l_{cg}/I"}</M>. The mass falls as propellant burns, so{" "}
          <M>{"\\mu_c"}</M> at hover falls with it. Work through the stages in order; each keeps the loops you tuned before. The plume tilts with the gimbal.
          In the plots the gray dashed lines are the gimbal's ±8° limits and the lowest throttle, 40%.
        </>
      }
      readouts={
        <>
          <Readout label="t" value={fmt(t, 1)} unit="s" />
          <Readout label="Mass (burning)" value={int(mass)} unit="kg" />
          <Readout label={<><M>{"\\mu_c"}</M> now</>} value={engineOff ? "engine off" : fmt(muNow, 2)} unit={engineOff ? undefined : "s⁻²"} />
          <Readout label="Tilt θ" value={fmt(th / DEG, 1)} unit="°" tone={Math.abs(th) > 15 * DEG ? "bad" : "default"} />
          <Readout label="Gimbal δ" value={fmt(s[S.d]! / DEG, 1)} unit="°" tone={Math.abs(s[S.d]!) > 7.9 * DEG ? "warn" : "default"} />
          <Readout label="Status" value={status} tone={statusTone} />
          {stageReadouts}
        </>
      }
      controls={
        <>
          <ControlRow>
            <Segmented label="Stage" value={stage} onChange={setStage} options={STAGES} />
          </ControlRow>
          <ControlRow>
            <Button variant="primary" onClick={() => setRunning(!running)} disabled={over}>{running ? "❚❚ Pause" : over ? "Flight over" : t > 0 ? "▶ Resume" : "▶ Fly"}</Button>
            <Button variant="ghost" onClick={() => reset()}>↺ Reset</Button>
            <Segmented label="Speed" value={speed} onChange={setSpeed} options={[{ value: 0.5, label: "½×" }, { value: 1, label: "1×" }, { value: 2, label: "2×" }]} />
          </ControlRow>
          {stagePanel}
          <ControlRow>
            <Slider label="Steady wind" value={wind} onChange={setWind} min={-12} max={12} step={0.5} unit="m/s" />
            <Slider label="Gust size" value={gustAmp} onChange={setGustAmp} min={0} max={20} step={1} unit="m/s" />
            <Button onClick={() => { const X = sim.current!; X.gusts.push({ t0: X.t, amp: X.gustSign * gustAmp }); X.gustSign = -X.gustSign; }}>Gust</Button>
            <Toggle label="Random gusts" checked={randomGusts} onChange={setRandomGusts} />
          </ControlRow>
          <ControlRow>
            <Slider label="Actuator bandwidth" value={actBw} onChange={setActBw} min={1} max={20} step={0.5} unit="Hz" />
            <Slider label="Delay" value={delay * 1000} onChange={(v) => setDelay(v / 1000)} min={0} max={200} step={20} unit="ms" />
            <Toggle label="IMU noise" checked={noise} onChange={setNoise} />
          </ControlRow>
        </>
      }
    >
      <div ref={sceneRef}>
      <Svg width={W} height={Hh} label="The test rocket, its plume, the ground, the landing pad and the wind">
        <clipPath id={clipId}>
          <rect width={W} height={Hh} />
        </clipPath>
        <g clipPath={`url(#${clipId})`}>
        {gridXs.filter((gx) => sx(gx) > 12 && sx(gx) < W - 12).map((gx) => (
          <g key={gx}>
            <line x1={sx(gx)} x2={sx(gx)} y1={sy(0)} y2={sy(0) + 6} stroke={C.faint} />
            <Label x={sx(gx)} y={sy(0) + 12} size={9} color={C.faint}>{`${int(gx)} m`}</Label>
          </g>
        ))}
        {gridZs.map((h) => (
          <g key={h}>
            <line x1={0} x2={W} y1={sy(h)} y2={sy(h)} stroke={C.grid} />
            <Label x={W - 4} y={sy(h) - 7} anchor="end" size={9} color={C.faint}>{`z = ${int(h)} m`}</Label>
          </g>
        ))}
        <line x1={0} x2={W} y1={sy(0)} y2={sy(0)} stroke={C.muted} strokeWidth={2} />
        <rect x={sx(-2)} y={sy(0) - 3} width={4 * px} height={3} fill={C.faint} />
        {stage >= 3 && (
          <g>
            <rect x={sx(PAD_X - 2)} y={sy(0) - 4} width={4 * px} height={4} fill={C.good} />
            <Label x={sx(PAD_X - 2) - 6} y={sy(0) - 9} anchor="end" size={10} color={C.good} bold>PAD</Label>
          </g>
        )}
        {trail && <polyline points={trail} fill="none" stroke={C.accent2} strokeWidth={1.2} strokeDasharray="2 4" opacity={0.7} />}
        <g transform={`translate(${sx(xv).toFixed(2)}, ${sy(feet + s[S.z]!).toFixed(2)}) rotate(${(th / DEG).toFixed(2)})`}>
          <g transform={`translate(0, ${3 * px}) rotate(${(-s[S.d]! / DEG).toFixed(2)})`}>
            {plume > 0 && (
              <>
                <path d={`M -7 4 L 0 ${4 + plume} L 7 4 Z`} fill={C.accent} opacity={0.8} />
                <path d={`M -3.5 4 L 0 ${4 + plume * 0.6} L 3.5 4 Z`} fill={C.warn} opacity={0.9} />
              </>
            )}
            <path d="M -5 -2 L -7 5 L 7 5 L 5 -2 Z" fill={C.muted} />
          </g>
          <rect x={-0.6 * px} y={-5 * px + 14} width={1.2 * px} height={8 * px - 14} rx={2} fill={C.surface2} stroke={C.fg} strokeWidth={1.2} />
          <path d={`M ${-0.6 * px} ${-5 * px + 14} L 0 ${-5 * px} L ${0.6 * px} ${-5 * px + 14} Z`} fill={C.fg} />
          <path d={`M ${-0.6 * px} ${2.2 * px} L ${-1.7 * px} ${feet * px} M ${0.6 * px} ${2.2 * px} L ${1.7 * px} ${feet * px}`} stroke={C.fg} strokeWidth={1.5} />
          <circle cx={0} cy={0} r={3} fill={C.accent2} />
        </g>
        </g>
        {/* Above the rocket at 10 m; on a phone, on the side away from its climb. */}
        <g transform={`translate(${W < 600 ? W - 186 : 16}, 36)`}>
          <Label x={0} y={0} anchor="start" size={11} color={gusting ? C.bad : C.muted}>{`${gusting ? "gust" : "wind"} ${fmt(windNow, 1)} m/s`}</Label>
          {Math.abs(windNow) > 0.2 && (() => {
            const len = Math.min(80, 10 + 2.2 * Math.abs(windNow));
            const x0 = windNow > 0 ? 96 : 96 + len;
            return <Arrow x1={x0} y1={0} x2={windNow > 0 ? 96 + len : 96} y2={0} color={gusting ? C.bad : C.s2} />;
          })()}
        </g>
        <Label x={W / 2} y={16} size={12} color={statusTone === "bad" ? C.bad : statusTone === "good" ? C.good : C.faint}>
          {running ? "" : t === 0 ? "Press Fly" : over ? `${status}. Press Reset to fly again` : "Paused"}
        </Label>
      </Svg>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 8 }}>
        <Plot
          height={160}
          x={{ label: "t (s)", domain: tw }}
          y={{ label: "angle (°)" }}
          series={[
            { points: P((h) => h.thCmd), label: "θ commanded", color: 3, dashed: true },
            { points: P((h) => h.th), label: "θ", color: 1 },
            { points: P((h) => h.d), label: "δ", color: 2 },
          ]}
          lines={[{ y: 8, dashed: true, color: C.faint }, { y: -8, dashed: true, color: C.faint }]}
          legend
          hover={false}
        />
        <Plot
          height={160}
          x={{ label: "t (s)", domain: tw }}
          y={{ label: "position (m)" }}
          series={[
            { points: P((h) => h.x), label: "x", color: 5 },
            { points: P((h) => h.z), label: "z", color: 4 },
            // Drawn as series, so that the scale always takes them in.
            stage >= 3
              ? { points: tw.map((v) => [v, PAD_X] as [number, number]), label: "x of the pad", color: C.good, dashed: true, width: 1.4 }
              : { points: tw.map((v) => [v, HOP_Z] as [number, number]), label: "10 m", color: C.faint, dashed: true, width: 1.4 },
          ]}
          legend
          hover={false}
        />
        <Plot
          height={160}
          x={{ label: "t (s)", domain: tw }}
          y={{ label: "throttle (%)", domain: [0, 105] }}
          series={[{ points: P((h) => h.thr), label: "throttle", color: 6 }]}
          lines={[{ y: 40, dashed: true, color: C.faint }]}
          hover={false}
        />
      </div>
      {stage >= 4 && gainTable}
      {stage === 5 && (
        <div style={{ marginTop: 10 }}>
          {jaxState === "failed" ? (
            <p style={{ color: "var(--text-3)", fontSize: 13 }}>The numerical engine could not load in this browser, so the Monte-Carlo run is unavailable. Everything else still works.</p>
          ) : jaxState !== "ready" ? (
            <p style={{ color: "var(--text-3)", fontSize: 13 }}>Loading numerical engine…</p>
          ) : (
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "flex-start" }}>
              <div style={{ flex: "0 1 260px", fontSize: 13, color: "var(--text-2)", display: "grid", gap: 6 }}>
                <Button variant="primary" onClick={runMc} disabled={mc.running}>{mc.running ? `Running… ${Math.round(mc.progress * 100)}%` : "Run 256 flights"}</Button>
                <span>
                  Each flight starts hovering 10 m over the start point with its own tilt (σ {MC_SPREAD.tiltSigma}°) and tilt rate (σ {MC_SPREAD.rateSigma}°/s), mass ({int(MC_SPREAD.mass[0])}–{int(MC_SPREAD.mass[1])} kg), steady wind (±{MC_SPREAD.wind} m/s),
                  one gust (±{MC_SPREAD.gust} m/s), actuator bandwidth ({MC_SPREAD.bw[0]}–{MC_SPREAD.bw[1]} × yours) and IMU noise seed, then flies to the pad with your delay and {useLqr ? `the LQR gains for ${int(MC_MASS)} kg` : "your current gains"}.
                </span>
                {mc.result && (
                  <Readout label={mcStale ? "Success (older settings)" : "Success"} value={fmt(mc.result.success * 100, 1)} unit="%" tone={mc.result.success >= 0.9 ? "good" : "bad"} />
                )}
                {mc.result && mcMissing > 0 && <span>{mcMissing} flight(s) never landed in {MC_SPREAD.tEnd} s.</span>}
                {mc.result && mcBeyond > 0 && <span>{mcBeyond} flight(s) landed beyond the plot's scale and are drawn at its edge.</span>}
                {mc.result && mcInside > 0 && <span>{mcInside} flight(s) failed inside the box, on tilt or sink rate, which the plot doesn't show.</span>}
              </div>
              <div style={{ flex: "1 1 300px", minWidth: 0 }}>
                <Plot
                  height={220}
                  x={{ label: "touchdown: miss distance past the pad (m)", domain: [-5, 5] }}
                  y={{ label: "sideways speed (m/s)", domain: [-2, 2] }}
                  series={[
                    { points: mcOk, label: "landed in spec", color: C.s2, scatter: true },
                    { points: mcBad, label: "failed", color: C.bad, scatter: true },
                  ]}
                  bands={[{ x0: -LANDING_SPEC.dx, x1: LANDING_SPEC.dx, y0: -LANDING_SPEC.vx, y1: LANDING_SPEC.vx, color: C.s2 }]}
                  overlay={({ sx, sy }) => <text x={sx(-LANDING_SPEC.dx)} y={sy(LANDING_SPEC.vx) - 5} className="w-plot-note" fill={C.s2}>spec</text>}
                  legend
                  hover={false}
                />
              </div>
            </div>
          )}
        </div>
      )}
      <div style={{ display: "grid", gap: 4, fontSize: 13, marginTop: 8 }}>
        {goals.map((g) => (
          <div key={g.key} style={{ display: "flex", gap: 8, opacity: g.stage.includes(stage) || done(g.key) ? 1 : 0.55 }}>
            <span aria-hidden="true" style={{ color: done(g.key) ? "var(--good)" : "var(--text-3)", fontWeight: 700, minWidth: 14 }}>{done(g.key) ? "✓" : "○"}</span>
            <span style={{ color: done(g.key) ? "var(--text)" : "var(--text-2)" }}>{g.label}</span>
          </div>
        ))}
      </div>
    </Figure>
  );
}

