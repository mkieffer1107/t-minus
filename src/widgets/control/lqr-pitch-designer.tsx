import { useMemo, useState } from "react";
import { C, Figure, M, Plot, Readout, Slider, clamp } from "../lib";
import { charPoly, lqr, simulateLinear, type Mat } from "./_ctrlb-lqr";
import { fx, polyRoots, type Complex } from "./_ctrlb-util";

/**
 * LQR on the linearised Hopper H-1 pitch model with a first-order gimbal actuator:
 *   state x = [θ, θ̇, δ],   θ̈ = μα(θ + α_w) + μc δ,   τ δ̇ = δ_cmd − δ,   δ_cmd = −K x.
 * Weights by Bryson's rule: Q = diag(1/θmax², 1/ωmax², 0), R = 1/δmax².
 * The gains come from the algebraic Riccati equation (solved numerically); the response is to a step
 * of wind-induced angle of attack. Simulated without the gimbal limit, which is drawn for reference.
 */

const DEG = Math.PI / 180;
const T_END = 3;
const T_GUST = 0.3;
const LIMIT = 8;

export default function LqrPitchDesigner({
  muA = 4,
  muC = 10,
  actuatorHz = 10,
  gustDeg = 5,
  thetaMax: th0 = 2,
  rateMax: om0 = 30,
  deltaMax: de0 = 8,
}: {
  muA?: number;
  muC?: number;
  actuatorHz?: number;
  gustDeg?: number;
  thetaMax?: number;
  rateMax?: number;
  deltaMax?: number;
}) {
  const [thMax, setThMax] = useState(clamp(th0, 0.3, 20));
  const [omMax, setOmMax] = useState(clamp(om0, 5, 300));
  const [deMax, setDeMax] = useState(clamp(de0, 1, 30));

  const tau = 1 / (2 * Math.PI * Math.max(0.5, actuatorHz));

  const design = useMemo(() => {
    const A: Mat = [
      [0, 1, 0],
      [muA, 0, muC],
      [0, 0, -1 / tau],
    ];
    const B = [0, 0, 1 / tau];
    const Q: Mat = [
      [1 / (thMax * DEG) ** 2, 0, 0],
      [0, 1 / (omMax * DEG) ** 2, 0],
      [0, 0, 0],
    ];
    const R = 1 / (deMax * DEG) ** 2;
    const { K, converged } = lqr(A, B, Q, R, tau / 5);
    const Acl = A.map((row, i) => row.map((v, j) => v - B[i]! * K[j]!));
    const poles = polyRoots(charPoly(Acl)).sort((a, b) => b.re - a.re);
    const gust = gustDeg * DEG;
    const run = simulateLinear(Acl, [0, 0, 0], T_END, 0.001, (t) => [0, t >= T_GUST ? muA * gust : 0, 0]);
    const theta: [number, number][] = run.t.map((t, i) => [t, run.x[i]![0]! / DEG]);
    const delta: [number, number][] = run.t.map((t, i) => [t, run.x[i]![2]! / DEG]);
    let peakDelta = 0;
    let peakTheta = 0;
    for (const p of delta) peakDelta = Math.max(peakDelta, Math.abs(p[1]));
    for (const p of theta) peakTheta = Math.max(peakTheta, Math.abs(p[1]));
    return { K, poles, theta, delta, peakDelta, peakTheta, converged };
  }, [muA, muC, tau, thMax, omMax, deMax, gustDeg]);

  // The slowest (rigid-body) pair: the two poles closest to the imaginary axis. If the second of them
  // is one of a complex pair, show that pair whole rather than half of it.
  const rigid: Complex[] = design.poles.slice(0, 2);
  // Their damping: that of the oscillating pair if there is one, and otherwise of the two real poles, (p + q)/(2√(pq)) ≥ 1.
  const swings = rigid.find((z) => Math.abs(z.im) > 1e-6);
  const [p, q] = swings ? [swings, swings] : [rigid[0], rigid[1]];
  const zeta = p && q ? -(p.re + q.re) / (2 * Math.sqrt(Math.hypot(p.re, p.im) * Math.hypot(q.re, q.im))) : NaN;

  const poleText = (z: Complex) => (Math.abs(z.im) > 1e-6 ? `${fx(z.re, 1)} ± ${fx(Math.abs(z.im), 1)}j` : fx(z.re, 1));
  const rigidText =
    rigid.length === 2 && Math.abs(rigid[0]!.im) > 1e-6 ? poleText(rigid[0]!) : rigid.map(poleText).join(", ");

  const yMax = Math.max(1, design.peakTheta * 1.2);
  // Widen the pole plot when the rigid-body poles (and their conjugates) leave the default window.
  const rigidSet = design.poles.filter((z) => rigid.some((r) => Math.abs(z.re - r.re) < 1e-6));
  const xLo = Math.min(-16, 1.15 * Math.min(...rigidSet.map((z) => z.re)));
  const yHi = Math.max(10, 1.2 * Math.max(...rigidSet.map((z) => Math.abs(z.im))));
  const poleDots: [number, number][] = design.poles.filter((z) => z.re > xLo).map((z) => [z.re, z.im]);
  const offLeft = design.poles.find((z) => z.re <= xLo);
  const openDots: [number, number][] = [
    [Math.sqrt(muA), 0],
    [-Math.sqrt(muA), 0],
  ];

  return (
    <Figure
      title="LQR on the test rocket's pitch axis"
      caption={
        <>
          Each slider says how big an excursion you are willing to tolerate (Bryson's rule). <strong>Shrink</strong>{" "}
          <M>{"\\theta_{\\max}"}</M> and the gains rise: each degree of error moves the gimbal further, and the rocket leans less in
          the gust. <strong>Shrink</strong> <M>{"\\delta_{\\max}"}</M> and they fall: the regulator is reluctant to gimbal and lets the
          rocket lean. (The peak gimbal then usually goes up, not down, because the air pushes harder on a rocket that leans further.)
          Whatever you choose, the closed loop is stable: the unstable pole at <M>{"+\\sqrt{\\mu_\\alpha}"}</M> (gray) always ends
          up in the left half-plane.
        </>
      }
      readouts={
        <>
          <Readout
            label={<>Gains <M>{"[K_\\theta,\\,K_\\omega,\\,K_\\delta]"}</M></>}
            value={`[${fx(design.K[0]!, 2)}, ${fx(design.K[1]!, 2)} s, ${fx(design.K[2]!, 3)}]`}
          />
          <Readout label="Rigid-body poles" value={rigidText} unit="1/s" tone="accent" />
          <Readout label={<>Damping <M>{"\\zeta"}</M></>} value={Number.isFinite(zeta) ? fx(zeta, 2) : "—"} />
          <Readout label="Peak gimbal" value={`${fx(design.peakDelta, 1)}°`} tone={design.peakDelta > LIMIT ? "bad" : "default"} />
        </>
      }
      controls={
        <>
          <Slider label={<>Tolerated pitch error <M>{"\\theta_{\\max}"}</M></>} value={thMax} onChange={setThMax} min={0.3} max={20} log unit="°" format={(v) => fx(v, v < 1 ? 2 : 1)} />
          <Slider label={<>Tolerated rate <M>{"\\omega_{\\max}"}</M></>} value={omMax} onChange={setOmMax} min={5} max={300} log unit="°/s" format={(v) => fx(v, 0)} />
          <Slider label={<>Tolerated gimbal <M>{"\\delta_{\\max}"}</M></>} value={deMax} onChange={setDeMax} min={1} max={30} log unit="°" format={(v) => fx(v, 1)} />
        </>
      }
    >
      <Plot
        height={170}
        x={{ domain: [0, T_END] }}
        y={{ label: "pitch θ (°)", domain: [-0.2 * yMax, yMax] }}
        series={[{ points: design.theta, color: 1 }]}
        lines={[
          { x: T_GUST, label: `${gustDeg}° gust`, color: C.faint },
          { y: 0, color: C.faint, dashed: false },
        ]}
      />
      <Plot
        height={150}
        x={{ label: "time (s)", domain: [0, T_END] }}
        y={{ label: "gimbal δ (°)", domain: [-Math.max(LIMIT + 1.5, design.peakDelta * 1.1), Math.max(2, design.peakDelta * 0.4)] }}
        series={[{ points: design.delta, color: 2 }]}
        lines={[
          { y: -LIMIT, label: "gimbal limit", color: C.bad },
          { y: 0, color: C.faint, dashed: false },
        ]}
      />
      <Plot
        height={170}
        x={{ label: "real part (1/s)", domain: [xLo, 4] }}
        y={{ label: "imaginary part (1/s)", domain: [-yHi, yHi] }}
        series={[
          { points: openDots, scatter: true, color: C.faint, width: 5, label: "open-loop poles" },
          { points: poleDots, scatter: true, color: 1, width: 5, label: offLeft ? `closed-loop poles (the third, the actuator's, is off to the left at ${fx(offLeft.re, 0)})` : "closed-loop poles (all three are in view, the actuator's among them)" },
        ]}
        lines={[
          { x: 0, color: C.faint, dashed: false },
          { y: 0, color: C.faint, dashed: false },
        ]}
        legend
      />
    </Figure>
  );
}
