import { useMemo, useState } from "react";
import { Button, C, Figure, M, Plot, Readout, Slider, clamp, pathFrom } from "../lib";
import { fx, gaussians } from "./_ctrlb-util";

/**
 * A one-dimensional Kalman filter tracking a hovering vehicle's altitude from a noisy barometer.
 * Truth: random walk  h_{k+1} = h_k + w_k,  w ~ N(0, Q_true).  Sensor: z_k = h_k + v_k,  v ~ N(0, R_true).
 * Filter (with the learner's assumed Q and R):
 *   predict  ĥ⁻ = ĥ,          P⁻ = P + Q
 *   update   K = P⁻/(P⁻ + R),  ĥ = ĥ⁻ + K (z − ĥ⁻),  P = (1 − K) P⁻
 * Shows truth, measurements, estimate with a ±2σ band from P, and the gain K over time.
 */

const N = 120;
const DT = 0.1;
const Q_TRUE = 0.09; // m² per step (σ = 0.3 m)
const R_TRUE = 4; // m² (σ = 2 m)
const H0 = 20;
const P0 = 1e4; // m² (σ = 100 m): the first reading decides the first estimate, whatever R the learner assumes
const SETTLE = 30; // ignore the first 3 s when scoring

export default function Kalman1dTracker({ q: q0 = Q_TRUE, r: r0 = R_TRUE }: { q?: number; r?: number }) {
  const [q, setQ] = useState(clamp(q0, 0.001, 10));
  const [r, setR] = useState(clamp(r0, 0.04, 400));
  const [seed, setSeed] = useState(7);

  const world = useMemo(() => {
    const g = gaussians(2 * N + 2, seed);
    const truth: number[] = [];
    const meas: number[] = [];
    let h = H0;
    for (let k = 0; k < N; k++) {
      if (k > 0) h += Math.sqrt(Q_TRUE) * g[2 * k]!;
      truth.push(h);
      meas.push(h + Math.sqrt(R_TRUE) * g[2 * k + 1]!);
    }
    return { truth, meas };
  }, [seed]);

  const f = useMemo(() => {
    let x = 0;
    let P = P0;
    const est: number[] = [];
    const sig: number[] = [];
    const gain: number[] = [];
    for (let k = 0; k < N; k++) {
      // predict (no prediction at k = 0: start from the prior)
      if (k > 0) P = P + q;
      const K = P / (P + r);
      x = x + K * (world.meas[k]! - x);
      P = (1 - K) * P;
      est.push(x);
      sig.push(Math.sqrt(P));
      gain.push(K);
    }
    let se = 0;
    let sm = 0;
    let n = 0;
    for (let k = SETTLE; k < N; k++) {
      se += (est[k]! - world.truth[k]!) ** 2;
      sm += (world.meas[k]! - world.truth[k]!) ** 2;
      n++;
    }
    return { est, sig, gain, rmsEst: Math.sqrt(se / n), rmsMeas: Math.sqrt(sm / n) };
  }, [q, r, world]);

  const t = (k: number) => k * DT;
  const truthPts: [number, number][] = world.truth.map((h, k) => [t(k), h]);
  const measPts: [number, number][] = world.meas.map((z, k) => [t(k), z]);
  const estPts: [number, number][] = f.est.map((x, k) => [t(k), x]);
  const gainPts: [number, number][] = f.gain.map((K, k) => [t(k), K]);

  let lo = Infinity;
  let hi = -Infinity;
  for (let k = 0; k < N; k++) {
    lo = Math.min(lo, world.truth[k]!, world.meas[k]!);
    hi = Math.max(hi, world.truth[k]!, world.meas[k]!);
  }
  const yDom: [number, number] = [Math.floor(lo - 3), Math.ceil(hi + 3)];

  const claimed = f.sig[N - 1]!;
  const ratio = f.rmsEst / claimed;
  const confTone = ratio > 1.6 ? "bad" : ratio < 0.6 ? "warn" : "good";
  const confText = ratio > 1.6 ? "overconfident" : ratio < 0.6 ? "underconfident" : "consistent";

  return (
    <Figure
      title="A one-dimensional Kalman filter"
      caption={
        <>
          A hovering vehicle drifts up and down (gray line); its barometer reads it with 2 m of noise (dots). The filter starts
          knowing nothing and its band is wide; watch the gain <M>{"K"}</M> fall as it learns. The true noise is{" "}
          <M>{"{Q = 0.09\\,\\text{m}^2}"}</M> per step and <M>{"{R = 4\\,\\text{m}^2}"}</M>. Tell the filter a much smaller{" "}
          <M>{"Q"}</M> and it becomes smooth, sluggish and overconfident; a much smaller <M>{"R"}</M> and it chases every dot.
        </>
      }
      readouts={
        <>
          <Readout label={<>Final gain <M>{"K"}</M></>} value={fx(f.gain[N - 1]!, 3)} />
          <Readout label="Filter's own σ" value={fx(claimed, 2)} unit="m" />
          <Readout label="Actual RMS error" value={fx(f.rmsEst, 2)} unit="m" tone={confTone} />
          <Readout label="Raw sensor RMS error" value={fx(f.rmsMeas, 2)} unit="m" />
          <Readout label="Filter is" value={confText} tone={confTone} />
        </>
      }
      controls={
        <>
          <Slider label={<>Assumed process <span style={{ whiteSpace: "nowrap" }}>noise <M>{"Q"}</M></span></>} value={q} onChange={setQ} min={0.001} max={10} log unit="m²" format={(v) => (v < 0.1 ? v.toFixed(3) : fx(v, 2))} />
          <Slider label={<>Assumed sensor <span style={{ whiteSpace: "nowrap" }}>noise <M>{"R"}</M></span></>} value={r} onChange={setR} min={0.04} max={400} log unit="m²" format={(v) => (v < 1 ? fx(v, 2) : fx(v, 1))} />
          <Button onClick={() => setSeed((s) => (s * 1103515245 + 12345) % 2147483647)}>New noise</Button>
        </>
      }
    >
      <Plot
        height={230}
        x={{ domain: [0, t(N - 1)] }}
        y={{ label: "altitude (m)", domain: yDom }}
        series={[
          { points: measPts, scatter: true, color: C.faint, width: 2.2, label: "barometer" },
          { points: truthPts, color: C.muted, width: 1.5, label: "truth" },
          { points: estPts, color: 1, width: 2.2, label: "estimate ± 2σ" },
        ]}
        overlay={({ sx, sy, plot }) => {
          const yc = (v: number) => clamp(sy(v), plot.y, plot.y + plot.h);
          const upper = f.est.map((x, k) => [sx(t(k)), yc(x + 2 * f.sig[k]!)] as [number, number]);
          const lower = f.est.map((x, k) => [sx(t(k)), yc(x - 2 * f.sig[k]!)] as [number, number]).reverse();
          return <path d={pathFrom([...upper, ...lower], true)} fill={C.accent} opacity={0.16} stroke="none" pointerEvents="none" />;
        }}
      />
      <Plot
        height={130}
        x={{ label: "time (s)", domain: [0, t(N - 1)] }}
        y={{ label: "gain K", domain: [0, 1] }}
        series={[{ points: gainPts, color: 2 }]}
        legend={false}
      />
    </Figure>
  );
}
