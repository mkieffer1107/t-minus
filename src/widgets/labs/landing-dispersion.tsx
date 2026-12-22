import { useEffect, useMemo, useRef, useState } from "react";
import { Button, C, Figure, Label, M, Readout, Segmented, Slider, Svg, formatNumber, useAnimationFrame, useLab, type Jax } from "../lib";
import { DEFAULT_DISP, DT_DISP, ellipse, makeStep, nominalSchedule, readTouchdown, sampleBatch, type Touchdown } from "./_landing-disp";
import { LAND_2D, START_2D } from "./_landing-model";
import { Overlay, Stage, useJaxStatus } from "./_landing-ui";

/**
 * Stage 5 of "Stick the Landing" (stretch): 300 landings at once. Each has its own start
 * error, wind, thrust error and navigation bias; all fly the stage-3 law (t_go = 20 s) in
 * 3-D. One batched step is `jit(vmap(step))`; a plain JS loop calls it up to 10 times per frame.
 * Closed loop recomputes the command from each vehicle's own state; open loop replays the
 * nominal thrust history blindly.
 */
const B = 300;
const T = 20;
const NSTEP = Math.ceil((T + 20) / DT_DISP);
const W = 520;
const H = 360;

type Arr = InstanceType<Jax["numpy"]["Array"]>;
type Step = ((s: Arr, p: Arr, c: Arr) => Arr) & { dispose(): void };

export default function LandingDispersion() {
  const lab = useLab();
  const { jax, failed } = useJaxStatus();
  const [wind, setWind] = useState(DEFAULT_DISP.wind);
  const [mode, setMode] = useState<"closed" | "open">("closed");
  const [running, setRunning] = useState(false);
  const [pts, setPts] = useState<{ x: Float64Array; y: Float64Array; z: Float64Array } | null>(null);
  /** The last batch: its touchdowns, and the guidance and wind it was flown with (the controls may have moved since). */
  const [td, setTd] = useState<(Touchdown & { closed: boolean; wind: number }) | null>(null);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const sim = useRef<{ S: Arr; P: Arr; i: number; sched: Float32Array; closed: boolean; wind: number } | null>(null);
  const stepRef = useRef<Step | null>(null);
  /** Which guidance modes have completed a batch (the lab step wants both). */
  const flown = useRef(new Set<"closed" | "open">());

  // one compiled batched step per page
  useEffect(() => {
    if (!jax) return;
    const step: Step = jax.jit(jax.vmap(makeStep(jax), [0, 0, null]));
    stepRef.current = step;
    return () => {
      stepRef.current = null;
      if (sim.current) {
        sim.current.S.dispose();
        sim.current.P.dispose();
        sim.current = null;
      }
      step.dispose();
    };
  }, [jax]);

  const launch = () => {
    if (!jax || !stepRef.current) return;
    const np = jax.numpy;
    if (sim.current) {
      sim.current.S.dispose();
      sim.current.P.dispose();
    }
    const { st, pr } = sampleBatch(B, START_2D, { ...DEFAULT_DISP, wind }, 1 + Math.floor(Math.random() * 1e6));
    sim.current = {
      S: np.array(st).reshape([B, 7]),
      P: np.array(pr).reshape([B, 5]),
      i: 0,
      sched: nominalSchedule(START_2D, T),
      closed: mode === "closed",
      wind,
    };
    setTd(null);
    setProgress(0);
    setRunning(true);
  };

  useAnimationFrame(() => {
    const r = sim.current;
    const step = stepRef.current;
    if (!r || !step || !jax) return;
    const np = jax.numpy;
    try {
      const t0 = performance.now();
      let k = 0;
      // half a second of flight a frame: any faster, and the cloud is on the ground before it can be seen
      while (r.i < NSTEP && k < 10 && performance.now() - t0 < 12) {
        const c = np.array([T - r.i * DT_DISP, r.closed ? 0 : r.sched[2 * r.i] ?? 0, r.closed ? 0 : r.sched[2 * r.i + 1] ?? 0, r.closed ? 1 : 0]);
        r.S = step(r.S, r.P.ref, c);
        r.i++;
        k++;
      }
      // read positions back (dataSync consumes the extra reference taken by .ref)
      const flat = r.S.ref.dataSync();
      const x = new Float64Array(B);
      const y = new Float64Array(B);
      const z = new Float64Array(B);
      for (let j = 0; j < B; j++) {
        x[j] = flat[j * 7]!;
        y[j] = flat[j * 7 + 1]!;
        z[j] = flat[j * 7 + 2]!;
      }
      setPts({ x, y, z });
      setProgress(r.i / NSTEP);
      if (r.i >= NSTEP) {
        const out = readTouchdown(Array.from(flat), B);
        setTd({ ...out, closed: r.closed, wind: r.wind });
        setRunning(false);
        flown.current.add(r.closed ? "closed" : "open");
        if (flown.current.has("closed") && flown.current.has("open")) lab.report("dispersion-run");
      }
    } catch (e) {
      setError(String(e));
      setRunning(false);
    }
  }, running && !!jax && !error);

  const stats = useMemo(() => {
    if (!td) return null;
    const e = ellipse(td.x, td.y);
    let soft = 0;
    for (let i = 0; i < B; i++) if (td.speed[i]! <= LAND_2D.speed && Math.hypot(td.x[i]!, td.y[i]!) <= LAND_2D.miss) soft++;
    return { e, soft: soft / B };
  }, [td]);

  // top view, auto-scaled to the cloud (never closer than a 5 m radius)
  const view = useMemo(() => {
    let r = 4;
    const xs = td ? td.x : pts?.x;
    const ys = td ? td.y : pts?.y;
    if (xs && ys) {
      const d = Array.from(xs, (v, i) => Math.hypot(v, ys[i]!)).sort((a, b) => a - b);
      r = Math.max(4, d[Math.floor(d.length * 0.98)] ?? 4);
    }
    if (stats) r = Math.max(r, 3.3 * stats.e.a + Math.hypot(stats.e.mx, stats.e.my));
    const nice = [5, 10, 20, 30, 50, 100, 200, 300, 400, 500, 1000].find((v) => v >= r * 1.05) ?? 1000;
    return nice;
  }, [pts, td, stats]);
  // the few that came down farther out than the view reaches: drawn on its rim, in their own direction
  const beyond = td ? td.x.reduce((n, x, i) => n + (Math.hypot(x, td.y[i]!) > view ? 1 : 0), 0) : 0;
  const dots = td ?? pts;
  const cx = W / 2;
  const cy = H / 2;
  const sc = (H / 2 - 24) / view;
  const ell = (k: number) => {
    if (!stats) return null;
    const { mx, my, a, b, ang } = stats.e;
    return (
      <ellipse
        cx={cx + mx * sc}
        cy={cy - my * sc}
        rx={Math.max(0.5, k * a * sc)}
        ry={Math.max(0.5, k * b * sc)}
        transform={`rotate(${((-ang * 180) / Math.PI).toFixed(2)} ${(cx + mx * sc).toFixed(2)} ${(cy - my * sc).toFixed(2)})`}
        fill="none"
        stroke={C.s2}
        strokeWidth={1.6}
        strokeDasharray={k === 1 ? undefined : "5 4"}
      />
    );
  };

  // 300 landings fix a σ to about 4%, so two or three figures say all there is
  const semi = (v: number) => formatNumber(v, v < 10 ? ".2f" : "int");

  const status = failed ? "Numerical engine failed to load. Stages 1–3 do not need it." : error ? `Error: ${error}` : !jax ? "Loading numerical engine…" : !pts ? "Press ▶ Fly 300 landings" : null;

  return (
    <Figure
      title="Stage 5: three hundred landings"
      caption={
        <>
          Every vehicle starts a little off the nominal divert (σ&nbsp;{DEFAULT_DISP.pos}&nbsp;m across, {formatNumber(DEFAULT_DISP.pos / 2)}&nbsp;m in height and{" "}
          {DEFAULT_DISP.vel}&nbsp;m/s), has its own wind (σ set above), thrust error (σ&nbsp;{DEFAULT_DISP.thrust * 100}%) and navigation bias
          (σ&nbsp;{DEFAULT_DISP.nav}&nbsp;m), and flies the stage‑3 law with <M>{`t_{go} = ${T}\\,\\text{s}`}</M>. The cloud is the top view of where they are;
          the blue disk reaches {LAND_2D.miss}&nbsp;m from the center of the pad. At the end each dot is a touchdown (green: under {LAND_2D.speed}&nbsp;m/s and
          within {LAND_2D.miss}&nbsp;m) with the 1‑σ (solid) and 3‑σ (dashed) ellipses. Fly a batch closed loop, then one open loop, which replays the
          nominal thrust history without looking, and compare.
        </>
      }
      readouts={
        <>
          <Readout label="Progress" value={`${Math.round(progress * 100)}%`} />
          <Readout label="1-σ ellipse" value={stats ? `${semi(stats.e.a)} × ${semi(stats.e.b)} m` : "—"} tone="accent" />
          <Readout label="3-σ semi-major" value={stats ? 3 * stats.e.a : "—"} unit={stats ? "m" : undefined} sig={3} />
          <Readout label="Landed (≤ 3 m, ≤ 2 m/s)" value={stats ? `${Math.round(stats.soft * 100)}%` : "—"} tone={stats ? (stats.soft > 0.9 ? "good" : "warn") : "default"} />
        </>
      }
      controls={
        <>
          <Button variant="primary" onClick={launch} disabled={!jax || running || !!error}>
            ▶ Fly {B} landings
          </Button>
          <Segmented label="Guidance" value={mode} onChange={setMode} options={[{ value: "closed", label: "Closed loop" }, { value: "open", label: "Open loop" }]} />
          <Slider label="Wind σ" value={wind} onChange={setWind} min={0} max={15} step={1} unit="m/s" />
        </>
      }
    >
      <Stage>
        <Svg width={W} height={H} label="Top view of the landing zone with touchdown points and dispersion ellipses">
          <line x1={cx - (H / 2 - 24)} y1={cy} x2={cx + (H / 2 - 24)} y2={cy} stroke={C.grid} />
          <line x1={cx} y1={24} x2={cx} y2={H - 24} stroke={C.grid} />
          <circle cx={cx} cy={cy} r={Math.max(1.5, LAND_2D.miss * sc)} fill={C.accent2} opacity={0.25} />
          <circle cx={cx} cy={cy} r={H / 2 - 24} fill="none" stroke={C.grid} />
          <Label x={cx + H / 2 - 20} y={cy - 38} anchor="start" size={11} mono>
            {`r = ${formatNumber(view, "int")} m`}
          </Label>
          {dots &&
            Array.from(dots.x, (x, i) => {
              const y = dots.y[i]!;
              const color = td ? (td.speed[i]! <= LAND_2D.speed && Math.hypot(x, y) <= LAND_2D.miss ? C.good : C.bad) : C.muted;
              const k = sc / Math.max(1, Math.hypot(x, y) / view);
              return <circle key={i} cx={cx + x * k} cy={cy - y * k} r={2.2} fill={color} opacity={0.75} />;
            })}
          {ell(1)}
          {ell(3)}
          <Label x={14} y={18} anchor="start" size={11}>
            {td ? `touchdowns · ${td.closed ? "closed" : "open"} loop` : pts ? "in flight (top view)" : "landing zone, top view"}
          </Label>
          {td && (
            <Label x={14} y={33} anchor="start" size={11}>
              {`wind σ ${td.wind} m/s`}
            </Label>
          )}
          <Label x={14} y={H - 12} anchor="start" size={11}>
            {"nominal approach from −x →"}
          </Label>
          {beyond > 0 && (
            <Label x={W - 14} y={H - 12} anchor="end" size={11}>
              {`${beyond} farther out, drawn on the rim`}
            </Label>
          )}
        </Svg>
        {status && <Overlay tone={failed || error ? "bad" : "muted"}>{status}</Overlay>}
      </Stage>
    </Figure>
  );
}
