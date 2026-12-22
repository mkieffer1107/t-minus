import { useMemo, useState } from "react";
import { C, Figure, M, Plot, Readout, Slider, Toggle, clamp } from "../lib";
import { charPoly, type Mat } from "./_ctrlb-lqr";
import { fx, polyRoots } from "./_ctrlb-util";

/**
 * The same PD pitch loop run continuously and on a computer that samples every T seconds.
 * Plant (Hopper H-1 in a fast dash):  θ̈ = μα(θ + α_w) + μc δ.  Controller: δ = −(Kp θ + Kd θ̇).
 * Sampled version: θ and θ̇ (rate gyro) are read at t = kT; the command is held constant (zero-order hold)
 * until the next update, optionally one whole sample late (computation delay).
 * Stability readout: exact ZOH discretisation of the loop, largest |z| of its closed-loop poles.
 */

const DEG = Math.PI / 180;
const T_END = 3;
const T_GUST = 0.2;
const DT = 0.0005;

function discretePoles(muA: number, muC: number, kp: number, kd: number, T: number, late: boolean): number {
  // Exact zero-order-hold discretisation of ẋ = [[0,1],[μα,0]]x + [0, μc]ᵀu.
  const p = Math.sqrt(Math.max(muA, 1e-9));
  const ch = Math.cosh(p * T);
  const sh = Math.sinh(p * T);
  const Phi = [
    [ch, sh / p],
    [p * sh, ch],
  ];
  const G = [(muC * (ch - 1)) / (p * p), (muC * sh) / p];
  let Mcl: Mat;
  if (!late) {
    Mcl = [
      [Phi[0]![0]! - G[0]! * kp, Phi[0]![1]! - G[0]! * kd],
      [Phi[1]![0]! - G[1]! * kp, Phi[1]![1]! - G[1]! * kd],
    ];
  } else {
    // State [θ_k, ω_k, u_k]: u_k (applied now) was computed from the previous sample.
    Mcl = [
      [Phi[0]![0]!, Phi[0]![1]!, G[0]!],
      [Phi[1]![0]!, Phi[1]![1]!, G[1]!],
      [-kp, -kd, 0],
    ];
  }
  return Math.max(...polyRoots(charPoly(Mcl)).map((z) => Math.hypot(z.re, z.im)));
}

function run(muA: number, muC: number, kp: number, kd: number, gust: number, T: number | null, late: boolean) {
  let th = 0;
  let om = 0;
  let u = 0;
  let pending = 0;
  let nextSample = 0;
  const theta: [number, number][] = [[0, 0]];
  const delta: [number, number][] = [[0, 0]];
  const n = Math.round(T_END / DT);
  const every = 4;
  for (let i = 0; i < n; i++) {
    const t = i * DT;
    if (T === null) {
      u = -(kp * th + kd * om);
    } else if (t >= nextSample - 1e-12) {
      const cmd = -(kp * th + kd * om);
      if (late) {
        u = pending;
        pending = cmd;
      } else u = cmd;
      nextSample += T;
      delta.push([t, u / DEG]);
    }
    const aw = t >= T_GUST ? gust : 0;
    const f = (a: number, b: number): [number, number] => [b, muA * (a + aw) + muC * u];
    const k1 = f(th, om);
    const k2 = f(th + 0.5 * DT * k1[0], om + 0.5 * DT * k1[1]);
    const k3 = f(th + 0.5 * DT * k2[0], om + 0.5 * DT * k2[1]);
    const k4 = f(th + DT * k3[0], om + DT * k3[1]);
    th += (DT / 6) * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]);
    om += (DT / 6) * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]);
    if ((i + 1) % every === 0) {
      theta.push([(i + 1) * DT, th / DEG]);
      delta.push([(i + 1) * DT, u / DEG]);
    }
    if (Math.abs(th) > 30 * DEG) break;
  }
  return { theta, delta };
}

export default function SampledPitchLoop({
  muA = 4,
  muC = 10,
  kp = 4,
  kd = 0.84,
  gustDeg = 5,
  rateHz: f0 = 20,
}: {
  muA?: number;
  muC?: number;
  kp?: number;
  kd?: number;
  gustDeg?: number;
  rateHz?: number;
}) {
  const [fs, setFs] = useState(clamp(f0, 3, 200));
  const [late, setLate] = useState(false);
  const T = 1 / fs;
  const gust = gustDeg * DEG;

  const cont = useMemo(() => run(muA, muC, kp, kd, gust, null, false), [muA, muC, kp, kd, gust]);
  const samp = useMemo(() => run(muA, muC, kp, kd, gust, T, late), [muA, muC, kp, kd, gust, T, late]);
  const zmax = useMemo(() => discretePoles(muA, muC, kp, kd, T, late), [muA, muC, kp, kd, T, late]);

  // Crossover of the continuous design: |μc (Kp + jωKd)| = ω² + μα.
  const wc = useMemo(() => {
    let a = 0.01;
    let b = 1000;
    for (let k = 0; k < 80; k++) {
      const w = Math.sqrt(a * b);
      if (muC * Math.hypot(kp, w * kd) > w * w + muA) a = w;
      else b = w;
    }
    return Math.sqrt(a * b);
  }, [muA, muC, kp, kd]);
  const fc = wc / (2 * Math.PI);
  const lagDeg = (wc * (T / 2 + (late ? T : 0)) * 180) / Math.PI;
  const stable = zmax < 1;

  let lo = 0;
  let hi = 0.5;
  for (const p of [...cont.theta, ...samp.theta]) {
    lo = Math.min(lo, p[1]);
    hi = Math.max(hi, p[1]);
  }
  const yTh: [number, number] = [Math.max(-8, lo * 1.15 - 0.05), Math.min(8, hi * 1.15)];
  // The gimbal axis grows with the staircase too: with fixed ends, a loop falling over showed only the edges of its steps.
  let uLo = -8;
  let uHi = 3;
  for (const p of samp.delta) {
    uLo = Math.min(uLo, p[1] * 1.15);
    uHi = Math.max(uHi, p[1] * 1.15);
  }
  const yDe: [number, number] = [Math.max(-30, uLo), Math.min(30, uHi)];

  return (
    <Figure
      title="Continuous versus sampled control"
      caption={
        <>
          The same PD gains, run continuously (dashed) and on a computer that updates the gimbal {fx(fs, fs < 10 ? 1 : 0)} times a second (solid).
          Slide the rate down and watch the staircase coarsen, the overshoot grow and, below a few times the crossover frequency{" "}
          <M>{"f_c"}</M>, the loop fall over. Then make the computer late by one sample: the safe rate roughly triples. The
          gimbal's stops at ±8° are left out.
        </>
      }
      readouts={
        <>
          <Readout label={<>Rate ratio <M>{"f_s / f_c"}</M></>} value={fx(fs / fc, 1)} tone={fs / fc >= 10 ? "good" : fs / fc >= 5 ? "warn" : "bad"} />
          <Readout label="Phase lost at crossover" value={`${fx(lagDeg, 1)}°`} tone={lagDeg < 10 ? "good" : lagDeg < 25 ? "warn" : "bad"} />
          <Readout label={<>Largest <M>{"|z|"}</M></>} value={fx(zmax, 3)} tone={stable ? "default" : "bad"} />
          <Readout
            label={<>Decay time <M>{"-T/\\ln|z|"}</M></>}
            value={stable ? fx(-T / Math.log(zmax), 2) : "grows"}
            unit={stable ? "s" : undefined}
            tone={stable ? "default" : "bad"}
          />
          <Readout label="Sampled loop" value={stable ? "stable" : "unstable"} tone={stable ? "good" : "bad"} />
        </>
      }
      controls={
        <>
          <Slider label={<>Loop rate <M>{"f_s"}</M></>} value={fs} onChange={setFs} min={3} max={200} log unit="Hz" format={(v) => fx(v, v < 10 ? 1 : 0)} />
          <Toggle label="Computation takes a full sample" checked={late} onChange={setLate} />
        </>
      }
    >
      <Plot
        height={190}
        x={{ domain: [0, T_END] }}
        y={{ label: "pitch θ (°)", domain: yTh }}
        series={[
          { points: cont.theta, color: C.faint, dashed: true, label: "continuous" },
          { points: samp.theta, color: 1, label: `sampled at ${fx(fs, fs < 10 ? 1 : 0)} Hz` },
        ]}
        lines={[
          { x: T_GUST, label: `${gustDeg}° gust`, color: C.faint },
          { y: 0, color: C.faint, dashed: false },
        ]}
      />
      <Plot
        height={160}
        x={{ label: "time (s)", domain: [0, T_END] }}
        y={{ label: "gimbal δ (°)", domain: yDe }}
        series={[
          { points: cont.delta, color: C.faint, dashed: true },
          { points: samp.delta, color: 2 },
        ]}
        lines={[{ y: 0, color: C.faint, dashed: false }]}
        legend={false}
      />
    </Figure>
  );
}
