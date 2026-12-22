/**
 * Physics and numerics behind the "Stick the Landing" lab (content/11-gnc/07-lab-landing.md).
 */
import { beforeAll, describe, expect, test } from "bun:test";
import * as jaxModule from "@jax-js/jax";
import type { Jax } from "../src/widgets/lib/jax";
import {
  bestGuidance, correctedIgnition, F9, flyGuidance, flyRule, formulaIgnition, freeFallSpeed, G, H1, ignitionFromSpeed,
  landed2D, rolloutRK4, rolloutTS, SOFT_1D, START_1D, START_2D,
} from "../src/widgets/labs/_landing-model";
import { createOptimiser, DEFAULT_OPT, initialGuess, isConverged, lossTS, makeLoss, makeRollout } from "../src/widgets/labs/_landing-opt";
import { DEFAULT_DISP, ellipse, runBatch } from "../src/widgets/labs/_landing-disp";

let jax: Jax;
beforeAll(async () => {
  await jaxModule.init("wasm");
  jaxModule.defaultDevice("wasm");
  jax = jaxModule as unknown as Jax;
});

describe("stage 2: ignition rule", () => {
  test("the energy form and the lesson's formula agree", () => {
    const h = formulaIgnition(F9, 1)!;
    const v = freeFallSpeed(h);
    expect(ignitionFromSpeed(v, F9.fMax / F9.m0)).toBeCloseTo(h, 6);
    // ½v₀² + g z₀ = (F/m) h
    expect((F9.fMax / F9.m0) * h).toBeCloseTo(0.5 * START_1D.v ** 2 + G * START_1D.z, 6);
  });

  test("constant thrust from the formula's altitude touches down at ≈ 0 m/s (constant mass)", () => {
    for (const thr of [1, 0.85]) {
      const h = formulaIgnition(F9, thr)!;
      const r = flyRule(F9, h, thr, false);
      expect(r.outcome).toBe("soft");
      expect(r.vTouch).toBeLessThan(0.5);
      expect(r.zStop).toBeLessThan(0.5);
    }
  });

  test("with mass depletion the formula's altitude stops high and crashes; the corrected altitude lands", () => {
    const h = formulaIgnition(F9, 1)!;
    const r = flyRule(F9, h, 1, true);
    expect(r.zStop).toBeGreaterThan(50);
    expect(r.outcome).toBe("stopped-high");
    const hc = correctedIgnition(F9, 1, true)!;
    expect(hc).toBeLessThan(h - 30);
    const c = flyRule(F9, hc, 1, true);
    expect(c.outcome).toBe("soft");
    expect(c.vTouch).toBeLessThan(1);
    expect(c.prop).toBeLessThan(F9.m0 - F9.dry);
  });

  test("tanks that empty just above the ground still make a landing, if the touchdown is slow enough", () => {
    // "Use formula" at 75%: dry 6 cm up, down at 1.6 m/s, under the 4 m/s that counts as a landing
    const slow = flyRule(F9, formulaIgnition(F9, 0.75)!, 0.75, false);
    expect(slow.prop).toBeCloseTo(F9.m0 - F9.dry, 6);
    expect(slow.vTouch).toBeLessThan(SOFT_1D);
    expect(slow.outcome).toBe("soft");
    const fast = flyRule(F9, formulaIgnition(F9, 0.7)!, 0.7, false);
    expect(fast.vTouch).toBeGreaterThan(SOFT_1D);
    expect(fast.outcome).toBe("dry");
  });
});

describe("stage 3: polynomial guidance", () => {
  test("meets the terminal conditions when unconstrained", () => {
    for (const T of [12, 20, 30]) {
      const r = flyGuidance(H1, START_2D, T, false, 0.005);
      expect(Math.hypot(r.xEnd, r.zEnd)).toBeLessThan(0.05);
      expect(Math.hypot(r.vxEnd, r.vzEnd)).toBeLessThan(0.3);
    }
  });

  test("short t_go saturates and fails; a sensible t_go lands with the limits on", () => {
    const short = flyGuidance(H1, START_2D, 13, true);
    expect(short.satFrac).toBeGreaterThan(0.3);
    expect(landed2D(short)).toBe(false);
    expect(landed2D(flyGuidance(H1, START_2D, 20, true))).toBe(true);
    const best = bestGuidance(H1, START_2D)!;
    expect(best.prop).toBeGreaterThan(100);
  });
});

describe("stage 4: differentiable optimisation (jax-js)", () => {
  const small = { ...DEFAULT_OPT, N: 8, tf: 16 };
  const u = Array.from({ length: 8 }, (_, k) => 0.55 + 0.05 * Math.sin(k));
  const th = Array.from({ length: 8 }, (_, k) => 0.3 - 0.07 * k);

  test("with 50 knots the zero-order-hold integrator is close to fine RK4", () => {
    const u50 = Array.from({ length: 50 }, (_, k) => 0.55 + 0.05 * Math.sin(k / 6));
    const th50 = Array.from({ length: 50 }, (_, k) => 0.3 - 0.012 * k);
    const a = rolloutTS(H1, START_2D, u50, th50, 16);
    const b = rolloutRK4(H1, START_2D, u50, th50, 16);
    expect(Math.abs(a.x[50]! - b.x)).toBeLessThan(1);
    expect(Math.abs(a.z[50]! - b.z)).toBeLessThan(1);
    expect(Math.abs(a.vz[50]! - b.vz)).toBeLessThan(0.2);
  });

  test("the jax rollout matches the plain TypeScript step loop", () => {
    const np = jax.numpy;
    const ref = rolloutTS(H1, START_2D, u, th, 16);
    const out = makeRollout(jax, small)({ u: np.array(u), th: np.array(th), lt: np.array([0]) });
    const x = out.x.js() as number[];
    const z = out.z.js() as number[];
    const vx = out.vx.js() as number[];
    const vz = out.vz.js() as number[];
    for (let k = 0; k < 8; k++) {
      expect(Math.abs(x[k]! - ref.x[k + 1]!)).toBeLessThan(0.02);
      expect(Math.abs(z[k]! - ref.z[k + 1]!)).toBeLessThan(0.02);
      expect(Math.abs(vx[k]! - ref.vx[k + 1]!)).toBeLessThan(0.005);
      expect(Math.abs(vz[k]! - ref.vz[k + 1]!)).toBeLessThan(0.005);
    }
  });

  test("the jax gradient agrees with finite differences", () => {
    const np = jax.numpy;
    const s = { ...small, wFuel: 5 };
    const lt = 0.05;
    const [val, g] = jax.valueAndGrad(makeLoss(jax, s))({ u: np.array(u), th: np.array(th), lt: np.array([lt]) });
    const L = Number(val.dataSync()[0]);
    const gu = Array.from(g.u.dataSync());
    const gt = Array.from(g.th.dataSync());
    const gl = Number(g.lt.dataSync()[0]);
    const L64 = lossTS(s, u, th, lt);
    expect(Math.abs(L - L64) / L64).toBeLessThan(1e-3);
    const fd = (f: (e: number) => number, h: number) => (f(h) - f(-h)) / (2 * h);
    for (const k of [0, 3, 7]) {
      const du = fd((e) => lossTS(s, u.map((v, i) => (i === k ? v + e : v)), th, lt), 1e-5);
      const dt = fd((e) => lossTS(s, u, th.map((v, i) => (i === k ? v + e : v)), lt), 1e-5);
      expect(Math.abs(gu[k]! - du)).toBeLessThan(0.01 * Math.abs(du) + 0.5);
      expect(Math.abs(gt[k]! - dt)).toBeLessThan(0.01 * Math.abs(dt) + 0.5);
    }
    const dl = fd((e) => lossTS(s, u, th, lt + e), 1e-6);
    expect(Math.abs(gl - dl)).toBeLessThan(0.01 * Math.abs(dl) + 0.5);
  });

  test("the optimiser lands softly on target and beats the best polynomial-guidance landing", () => {
    const opt = createOptimiser(jax, DEFAULT_OPT);
    const g0 = initialGuess(DEFAULT_OPT);
    expect(g0.u[0]).toBeGreaterThan(0.4);
    let converged = -1;
    for (let i = 0; i < 60 && converged < 0; i++) {
      opt.run(50);
      if (isConverged(opt.stats())) converged = opt.iter;
    }
    // keep polishing a little, as the widget does
    opt.run(500);
    const st = opt.stats();
    opt.dispose();
    expect(converged).toBeGreaterThan(0);
    expect(converged).toBeLessThanOrEqual(3000);
    expect(isConverged(st)).toBe(true);
    expect(Math.hypot(st.xEnd, st.zEnd)).toBeLessThan(1);
    expect(Math.hypot(st.vxEnd, st.vzEnd)).toBeLessThan(0.5);
    const best = bestGuidance(H1, START_2D)!;
    expect(st.prop).toBeLessThan(best.prop);
  }, 30_000);
});

describe("stage 5: dispersion (vmap)", () => {
  test("closed-loop guidance shrinks the touchdown scatter far below open loop", () => {
    const closed = runBatch(jax, 64, START_2D, 20, DEFAULT_DISP, true);
    const open = runBatch(jax, 64, START_2D, 20, DEFAULT_DISP, false);
    expect(closed.airborne).toBe(0);
    const ec = ellipse(closed.x, closed.y);
    const eo = ellipse(open.x, open.y);
    expect(Number.isFinite(ec.a)).toBe(true);
    expect(ec.a).toBeLessThan(10);
    expect(eo.a).toBeGreaterThan(5 * ec.a);
  }, 30_000);
});
