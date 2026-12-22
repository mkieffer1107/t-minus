import { useEffect, useId, useMemo, useRef, useState } from "react";
import { Arrow, Button, C, Figure, Label, M, Plot, Readout, Segmented, Slider, Svg, Toggle, formatNumber, useAnimationFrame, useLab } from "../lib";
import { bestGuidance, flyGuidance, H1, preset, rolloutTS, START_PRESETS, type PresetId, type Start2D } from "./_landing-model";
import { createOptimiser, initialGuess, isConverged, type Optimiser, type OptSettings } from "./_landing-opt";
import { Booster, Overlay, PlotGrid, PlotTitle, Stage, useJaxStatus } from "./_landing-ui";

/**
 * Stage 4 of "Stick the Landing", the centrepiece: differentiable trajectory optimisation.
 * The thrust profile (throttle and tilt at 50 knots, plus the time of flight) is improved by
 * Adam, with gradients from jax-js `valueAndGrad` through the whole rollout, jit-compiled once.
 * Each animation frame runs as many iterations as fit in ~10 ms, so the trajectory bends
 * into a landing while you watch.
 */
const W = 640;
const H = 320;
const N = 50;
const MAX_ITER = 6000;
const POLISH = 1500;
/** Iterations a landing must stay converged before it counts (a passing touch is not a landing). */
const HOLD = 200;
const FUEL_WEIGHTS = [0, 10, 100, 1000] as const;

interface View {
  iter: number;
  u: number[];
  th: number[];
  tf: number;
  x: number[];
  z: number[];
  prop: number;
  xEnd: number;
  zEnd: number;
  vEnd: number;
  zMin: number;
  loss: number;
  losses: [number, number][];
  converged: boolean;
  /** Converged and has stayed converged for HOLD iterations. */
  stable: boolean;
}

function viewOf(s: OptSettings, u: ArrayLike<number>, th: ArrayLike<number>, tf: number, iter: number, losses: number[], converged: boolean, stable = false): View {
  const r = rolloutTS(H1, s.start, u, th, tf);
  const ls: [number, number][] = [];
  const stride = Math.max(1, Math.ceil(losses.length / 300));
  for (let i = 0; i < losses.length; i += stride) ls.push([i + 1, losses[i]!]);
  if (losses.length) ls.push([losses.length, losses[losses.length - 1]!]);
  return {
    iter,
    u: Array.from(u),
    th: Array.from(th),
    tf,
    x: r.x,
    z: r.z,
    prop: r.prop,
    xEnd: r.x[s.N]!,
    zEnd: r.z[s.N]!,
    vEnd: Math.hypot(r.vx[s.N]!, r.vz[s.N]!),
    zMin: Math.min(...r.z),
    loss: losses[losses.length - 1] ?? NaN,
    losses: ls,
    converged,
    stable,
  };
}

export default function LandingOptimiser() {
  const lab = useLab();
  const { jax, failed } = useJaxStatus();
  const [pid, setPid] = useState<PresetId>("divert");
  const [wFuel, setWFuel] = useState<number>(10);
  const [tf, setTf] = useState(18);
  const [free, setFree] = useState(true);
  const [running, setRunning] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [nonce, setNonce] = useState(0);
  const [done, setDone] = useState(false);
  const start: Start2D = preset(pid);
  const settings = useMemo<OptSettings>(() => ({ N, tf, start, wFuel, freeTime: free }), [tf, start, wFuel, free]);
  const [view, setView] = useState<View>(() => {
    const g = initialGuess(settings);
    return viewOf(settings, g.u, g.th, settings.tf, 0, [], false);
  });
  const optRef = useRef<Optimiser | null>(null);
  const convergedAt = useRef<number | null>(null);
  const autoStart = useRef(false);
  const clipId = useId();

  const best = useMemo(() => bestGuidance(H1, start), [start]);
  const guidance = useMemo(() => (best ? flyGuidance(H1, start, best.T, true) : null), [best, start]);

  // (re)build the optimiser whenever jax arrives or a setting changes; compile happens on the first call
  useEffect(() => {
    const g = initialGuess(settings);
    setView(viewOf(settings, g.u, g.th, settings.tf, 0, [], false));
    convergedAt.current = null;
    setRunning(false);
    setDone(false);
    if (!jax) return;
    let o: Optimiser;
    try {
      o = createOptimiser(jax, settings);
    } catch (e) {
      setError(String(e));
      return;
    }
    optRef.current = o;
    if (autoStart.current) {
      autoStart.current = false;
      setRunning(true);
    }
    return () => {
      if (optRef.current === o) optRef.current = null;
      o.dispose();
    };
  }, [jax, settings, nonce]);

  useAnimationFrame(() => {
    const o = optRef.current;
    if (!o) return;
    const t0 = performance.now();
    try {
      let n = 0;
      while (n < 80 && performance.now() - t0 < 10) {
        const before = o.iter;
        o.run(5);
        if (o.iter === before) throw new Error("the loss is not a finite number");
        n += 5;
      }
    } catch (e) {
      setError(String(e));
      setRunning(false);
      return;
    }
    const st = o.stats();
    const conv = isConverged(st);
    if (conv && convergedAt.current === null) convergedAt.current = o.iter;
    if (!conv) convergedAt.current = null;
    const stable = convergedAt.current !== null && o.iter - convergedAt.current >= HOLD;
    setView(viewOf(settings, o.u, o.th, o.tf(), o.iter, o.losses, conv, stable));
    if (o.iter >= MAX_ITER || (convergedAt.current !== null && o.iter - convergedAt.current >= POLISH)) {
      setRunning(false);
      setDone(true);
    }
  }, running && !!jax && !error);

  useEffect(() => {
    if (!view.stable) return;
    lab.report("optimiser-converged");
    if (best && view.prop < best.prop) lab.report("optimiser-beats-guidance");
  }, [view.stable, view.prop, best, lab]);

  const reset = () => setNonce((n) => n + 1);
  const runAgain = () => {
    autoStart.current = true;
    reset();
  };

  // ── drawing
  // a guess that flies on under the ground leaves the picture through the ground band, 20 m down
  const all = [...view.x.filter((_, i) => view.z[i]! > -20), ...(guidance?.x ?? []), start.x, 0];
  const xmin = Math.min(...all) - 40;
  const xmax = Math.max(...all) + 40;
  const zmax = Math.max(start.z, ...view.z) * 1.08 + 10;
  const sc = Math.min((W - 30) / (xmax - xmin), (H - 40) / (zmax + 20));
  const X = (x: number) => 15 + (x - xmin) * sc + ((W - 30) - (xmax - xmin) * sc) / 2;
  const Z = (z: number) => H - 24 - z * sc;
  const path = view.x.map((x, i) => `${i ? "L" : "M"}${X(x).toFixed(1)},${Z(view.z[i]!).toFixed(1)}`).join("");
  const gPath = guidance ? guidance.x.map((x, i) => `${i ? "L" : "M"}${X(x).toFixed(1)},${Z(guidance.z[i]!).toFixed(1)}`).join("") : "";
  const fs = 30 / H1.fMax;
  const arrows = [];
  for (let k = 0; k < N; k += 3) {
    const F = view.u[k]! * H1.fMax;
    const x0 = X(view.x[k]!);
    const z0 = Z(view.z[k]!);
    arrows.push(<Arrow key={k} x1={x0} y1={z0} x2={x0 + F * Math.sin(view.th[k]!) * fs} y2={z0 - F * Math.cos(view.th[k]!) * fs} color={C.accent} width={1.3} head={5} />);
  }
  const dt = view.tf / N;
  const stair = (vals: number[], scale: number): [number, number][] => vals.flatMap((v, k) => [[k * dt, v * scale], [(k + 1) * dt, v * scale]] as [number, number][]);
  const miss = Math.hypot(view.xEnd, view.zEnd);
  const status = failed
    ? "Numerical engine failed to load. Stages 1–3 do not need it."
    : error
      ? `Optimizer error: ${error}`
      : !jax
        ? "Loading numerical engine…"
        : null;

  return (
    <Figure
      title="Stage 4: land it by optimization"
      caption={
        <>
          Press <b>Run</b>. The orange track is the current guess at the thrust profile, rolled forward through the dynamics; jax-js
          differentiates the whole rollout and Adam nudges all {2 * N + 1} numbers downhill hundreds of times a second. Watch the
          trajectory bend onto the pad (it turns green once it lands), the loss fall, and the throttle settle into a low phase, then full
          thrust. The dashed track is the cheapest stage-3 landing from the same start. Try <b>Gentle</b>, where the throttle
          goes from 40% to 100%; fix <M>{"t_f"}</M> to see what the free time of flight was worth; set the fuel weight to 1,000 to watch it trade accuracy for
          propellant.
        </>
      }
      readouts={
        <>
          <Readout label="Iteration" value={view.iter} sig={5} />
          <Readout label="Touchdown miss / speed" value={`${formatNumber(miss, miss < 10 ? ".2f" : "int")} m · ${formatNumber(view.vEnd, view.vEnd < 10 ? ".2f" : "int")} m/s`} tone={view.converged ? "good" : "default"} />
          <Readout label="Propellant" value={view.prop} unit="kg" sig={4} tone="accent" />
          <Readout label={<>Best stage-3 guidance (<M>{"t_{go}"}</M>)</>} value={best ? `${formatNumber(best.prop, ".1f")} kg (${formatNumber(best.T)} s)` : "no landing"} />
          <Readout label={<M>{"t_f"}</M>} value={view.tf} unit="s" sig={3} />
          <Readout
            label="Status"
            value={
              running
                ? "running"
                : done
                  ? view.converged
                    ? "converged: landed"
                    : "stopped, not converged"
                  : view.iter > 0
                    ? "paused"
                    : "ready"
            }
            tone={done ? (view.converged ? "good" : "warn") : "default"}
          />
        </>
      }
      controls={
        <>
          <div className="w-play" style={{ alignItems: "center" }}>
            <Button variant="primary" onClick={done ? runAgain : () => setRunning((r) => !r)} disabled={!jax || !!error}>
              {running ? "❚❚ Pause" : done ? "↻ Run again" : view.iter > 0 ? "▶ Resume" : "▶ Run"}
            </Button>
            <Button variant="ghost" onClick={reset} disabled={view.iter === 0}>
              ↺ Reset
            </Button>
          </div>
          <Segmented label="Start" value={pid} onChange={(v) => setPid(v)} options={START_PRESETS.map((p) => ({ value: p.id, label: p.label }))} />
          <Segmented label={<>Fuel weight <M>{"w_{\\text{fuel}}"}</M></>} value={wFuel} onChange={setWFuel} options={FUEL_WEIGHTS.map((w) => ({ value: w, label: formatNumber(w, "int") }))} />
          <Slider label={free ? <>First guess for <M>{"t_f"}</M></> : <M>{"t_f"}</M>} value={tf} onChange={setTf} min={10} max={30} step={0.5} unit="s" />
          <Toggle label={<>Let the optimizer choose <M>{"t_f"}</M></>} checked={free} onChange={setFree} />
        </>
      }
    >
      <Stage>
        <Svg width={W} height={H} label="Side view: the optimizer's current trajectory with thrust arrows, and the guidance trajectory">
          <rect x={0} y={Z(0)} width={W} height={H - Z(0)} fill={C.surface2} />
          <line x1={0} y1={Z(0)} x2={W} y2={Z(0)} stroke={C.muted} />
          <rect x={X(0) - 10} y={Z(0) - 2} width={20} height={4} fill={C.accent2} />
          {gPath && <path d={gPath} fill="none" stroke={C.faint} strokeDasharray="5 4" strokeWidth={1.4} />}
          <clipPath id={clipId}>
            <rect x={0} y={0} width={W} height={H} />
          </clipPath>
          <g clipPath={`url(#${clipId})`}>
            <path d={path} fill="none" stroke={view.converged ? C.good : C.accent} strokeWidth={2.2} />
            {arrows}
          </g>
          <Booster x={X(view.x[0]!)} y={Z(view.z[0]!)} h={20} tilt={view.th[0]!} flame={view.u[0]! * 0.8} />
          <Label x={12} y={16} anchor="start" size={11}>
            {`Test rocket · ${N} knots · loss ${Number.isFinite(view.loss) ? formatNumber(view.loss, "3") : "—"}`}
          </Label>
        </Svg>
        {status && <Overlay tone={failed || error ? "bad" : "muted"}>{status}</Overlay>}
      </Stage>
      <PlotGrid min={200}>
        <div>
          <PlotTitle>Loss vs iteration</PlotTitle>
          <Plot height={170} series={[{ points: view.losses, color: 1 }]} x={{ label: "iteration", domain: view.losses.length ? undefined : [0, 1100] }} y={{ log: true, domain: view.losses.length ? undefined : [1, 1e6] }} hover={false} />
        </div>
        <div>
          <PlotTitle>Throttle (%) vs time (s)</PlotTitle>
          <Plot height={170} series={[{ points: stair(view.u, 100), color: 1 }]} x={{ domain: [0, view.tf] }} y={{ domain: [0, 120] }} bands={[{ y0: 40, y1: 100, color: 3 }]} hover={false} />
        </div>
        <div>
          <PlotTitle>Tilt (°) vs time (s)</PlotTitle>
          <Plot height={170} series={[{ points: stair(view.th, 180 / Math.PI), color: 2 }]} x={{ domain: [0, view.tf] }} y={{ domain: [-60, 60] }} bands={[{ y0: -30, y1: 30, color: 3 }]} hover={false} />
        </div>
      </PlotGrid>
    </Figure>
  );
}
