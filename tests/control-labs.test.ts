/**
 * Physics and control checks for the two simulation labs: lab-pid-tuning (pid-lab) and
 * lab-tvc-hopper (hopper-lab).
 */
import { describe, expect, test } from "bun:test";
import {
  BROOM_DEFAULT_GAINS, G, HOVER_DEFAULT_OPTIONS, broomCharPoly, broomInit, broomStep, simulateHoverStep, stepMetrics,
} from "../src/widgets/labs/_pid-sim";
import {
  DEFAULT_CONFIG, DEFAULT_GAINS, DEG, H1, NS_BASE, P, S, TS, closedLoop, delaySteps, eigenvalues, hopperStep, initState,
  kAsCascade, lateralModel, lqrLateral, makeParams, muC, polyRoots, simulateHop,
} from "../src/widgets/labs/_hopper-sim";
import { batchedStep, mcFlights, mcSetup } from "../src/widgets/labs/_hopper-jax";

describe("PID lab — hover rig", () => {
  test("closed-loop PD on the double integrator reproduces ω_n and ζ from the gains", () => {
    for (const [wn, zeta] of [[1, 0.3], [1.5, 0.5], [0.8, 0.4]] as const) {
      const g = { kp: wn * wn, kd: 2 * zeta * wn, ki: 0 };
      // A 0.5 m step stays well inside the thrust limits, so the loop is linear.
      const r = simulateHoverStep(g, HOVER_DEFAULT_OPTIONS, 10, 10.5, 1, 30);
      const m = stepMetrics(r.t, r.z, 1, 10, 10.5);
      const os = m.overshoot / 100;
      const zetaFit = -Math.log(os) / Math.sqrt(Math.PI ** 2 + Math.log(os) ** 2);
      let tPeak = 0, peak = -Infinity;
      r.t.forEach((t, i) => { if (r.z[i]! > peak) { peak = r.z[i]!; tPeak = t - 1; } });
      const wnFit = Math.PI / (tPeak * Math.sqrt(1 - zetaFit ** 2));
      expect(r.saturated).toBe(0);
      expect(Math.abs(zetaFit - zeta) / zeta).toBeLessThan(0.06);
      expect(Math.abs(wnFit - wn) / wn).toBeLessThan(0.05);
    }
  });

  test("windup is worse without anti-windup", () => {
    const g = { kp: 1, ki: 0.3, kd: 1.6 };
    const run = (antiWindup: boolean) => {
      const r = simulateHoverStep(g, { ...HOVER_DEFAULT_OPTIONS, feedforward: false, antiWindup }, 10, 30, 1, 40);
      return { r, m: stepMetrics(r.t, r.z, 1, 10, 30) };
    };
    const without = run(false);
    const withAw = run(true);
    expect(without.r.saturated).toBeGreaterThan(1);
    expect(without.m.overshoot).toBeGreaterThan(withAw.m.overshoot + 15);
    expect(without.m.settling).toBeGreaterThan(withAw.m.settling);
    expect(withAw.m.overshoot).toBeLessThan(25);
  });

  test("P only with no feed-forward sags by g/K_p; integral action removes it", () => {
    const pOnly = simulateHoverStep({ kp: 2, ki: 0, kd: 2 }, { ...HOVER_DEFAULT_OPTIONS, feedforward: false }, 30, 30, 0, 30);
    expect(30 - pOnly.z.at(-1)!).toBeCloseTo(G / 2, 1);
    const pid = simulateHoverStep({ kp: 2, ki: 0.5, kd: 2 }, { ...HOVER_DEFAULT_OPTIONS, feedforward: false }, 30, 30, 0, 60);
    expect(Math.abs(30 - pid.z.at(-1)!)).toBeLessThan(0.05);
  });
});

describe("PID lab — broom rig", () => {
  test("the pendulum is unstable open-loop", () => {
    const s = broomInit(0.01);
    for (let i = 0; i < 200 && !s.fallen; i++) broomStep(s, { kp: 0, ki: 0, kd: 0 }, false, false);
    expect(s.fallen).toBe(true);
    const roots = polyRoots([1.2, 0, -G]); // L s² − g
    expect(Math.max(...roots.map((r) => r.re))).toBeCloseTo(Math.sqrt(G / 1.2), 6);
  });

  test("the default gains balance it after a poke, with and without hand lag", () => {
    for (const lag of [false, true]) {
      const s = broomInit(0);
      s.om = 0.8;
      for (let i = 0; i < 600; i++) broomStep(s, BROOM_DEFAULT_GAINS, lag);
      expect(s.fallen).toBe(false);
      expect(Math.abs(s.th)).toBeLessThan(0.01);
    }
    const roots = polyRoots(broomCharPoly(BROOM_DEFAULT_GAINS));
    expect(Math.max(...roots.map((r) => r.re))).toBeLessThan(0);
  });

  test("P alone does not balance it (with hand lag)", () => {
    const s = broomInit(0);
    s.om = 0.8;
    for (let i = 0; i < 1000; i++) broomStep(s, { kp: 20, ki: 0, kd: 0 }, true);
    expect(s.fallen).toBe(true);
  });
});

describe("Hopper lab", () => {
  test("linearised pitch response matches μ_c = F l_cg / I", () => {
    const delta = 1 * DEG;
    const m = 1800;
    const F = m * G;
    let s = initState({ z0: 10, m0: m });
    s[S.d] = delta;
    s[S.F] = F;
    // Open loop: all gains zero, and a frozen actuator (α = 0) so the gimbal stays at δ.
    const p = makeParams({ ...DEFAULT_CONFIG, gains: { kpT: 0, kdT: 0, kpZ: 0, kdZ: 0, kiZ: 0, kpX: 0, kdX: 0 }, posLoop: false, hop: false, delay: 0 });
    p[P.aAct] = 0;
    const n = 25;
    for (let i = 0; i < n; i++) s = hopperStep(s, p, [0, 0, 0, i * TS]);
    const t = n * TS;
    const mu = muC(m);
    expect(mu).toBeCloseTo((F * H1.lcg) / H1.I, 10);
    // θ = ½ μ_c δ t² (semi-implicit Euler is within a percent or two of this over 25 steps).
    expect(s[S.th]! / (0.5 * mu * delta * t * t)).toBeGreaterThan(0.97);
    expect(s[S.th]! / (0.5 * mu * delta * t * t)).toBeLessThan(1.03);
    // H-1 at full thrust: μ_c = 30 kN × 3 m / 9000 kg·m² = 10 s⁻².
    expect(muC(2000, 30000)).toBeCloseTo(10, 10);
  });

  test("the default controller completes the hop", () => {
    const r = simulateHop(DEFAULT_CONFIG);
    expect(r.touchdown.landed).toBe(true);
    expect(r.touchdown.ok).toBe(true);
    expect(Math.abs(r.touchdown.dx)).toBeLessThan(0.5);
    expect(r.t.at(-1)!).toBeLessThan(60);
  });

  test("too little attitude gain loses the hop; too much with lag and delay diverges", () => {
    expect(simulateHop({ ...DEFAULT_CONFIG, gains: { ...DEFAULT_GAINS, kpT: 0.3, kdT: 0.05 } }).touchdown.ok).toBe(false);
    const hot = { ...DEFAULT_CONFIG, gains: { ...DEFAULT_GAINS, kpT: 4, kdT: 1.5 } };
    expect(simulateHop(hot).touchdown.ok).toBe(true);
    expect(simulateHop({ ...hot, delay: 0.14 }).touchdown.ok).toBe(false);
  });

  test("LQR closed-loop eigenvalues lie in the left half-plane, and the Riccati residual is tiny", () => {
    for (const m of [1200, 1600, 2000]) {
      const l = lqrLateral(m);
      expect(l.residual).toBeLessThan(1e-6);
      const eig = eigenvalues(closedLoop(l.A, l.B, l.K));
      expect(eig.length).toBe(4);
      for (const e of eig) expect(e.re).toBeLessThan(-1e-3);
    }
    // And the LQR controller flies the hop.
    const g = kAsCascade(lqrLateral(1800).K, DEFAULT_GAINS);
    expect(simulateHop({ ...DEFAULT_CONFIG, gains: g }).touchdown.ok).toBe(true);
    // Sanity: the model's open loop has all four poles at the origin.
    const { A } = lateralModel(1800);
    for (const e of eigenvalues(A)) expect(Math.hypot(e.re, e.im)).toBeLessThan(1e-3);
  });

  test("the jax batched step agrees with the TypeScript integrator", async () => {
    const jax = await import("@jax-js/jax");
    await jax.init("wasm");
    jax.defaultDevice("wasm");
    const np = jax.numpy;
    const cfg = { ...DEFAULT_CONFIG, delay: 0.04 };
    const n = 6;
    const flights = mcFlights(n, 3);
    const { nd, s0, params, ext } = mcSetup(cfg, flights);
    expect(nd).toBe(delaySteps(0.04));
    const K = 5;
    const step = batchedStep(jax, nd, K);
    let state = np.array(s0);
    const pArr = np.array(params);
    let ref = s0.map((s) => s.slice());
    const calls = 40; // 200 controller periods = 4 s, through the initial tilt and a gust-free start
    for (let c = 0; c < calls; c++) {
      const buf: number[][][] = [];
      for (let k = 0; k < n; k++) {
        const rows: number[][] = [];
        for (let j = 0; j < K; j++) {
          const e = ext(flights[k]!, (c * K + j) * TS);
          rows.push(e);
          ref[k] = hopperStep(ref[k]!, params[k]!, e);
        }
        buf.push(rows);
      }
      state = step(state, pArr.ref, np.array(buf));
    }
    const out = state.js() as number[][];
    pArr.dispose();
    for (let k = 0; k < n; k++) {
      expect(out[k]!.length).toBe(NS_BASE + nd);
      for (const i of [S.x, S.z, S.vx, S.vz, S.th, S.om, S.m, S.d, S.F]) {
        const a = out[k]![i]!, b = ref[k]![i]!;
        const scale = i === S.m ? 2000 : i === S.F ? 20000 : 1;
        expect(Math.abs(a - b) / scale).toBeLessThan(2e-3);
      }
    }
  });
});
