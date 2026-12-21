/**
 * The desktop TVC rig's simulation (src/widgets/electronics/_e6-gimbal-sim.ts):
 * stable with sensible gains, unstable with too much gain, latency or too slow a loop.
 */
import { describe, expect, test } from "bun:test";
import { crossover, pdGains, phaseMargin, simulateRig } from "../src/widgets/electronics/_e6-gimbal-sim";

describe("servo gimbal rig", () => {
  test("PD gains from ωn and ζ match the PID lesson (ωn = 3, ζ = 0.7 → Kp = 0.9, Kd = 0.42 s)", () => {
    const g = pdGains(3, 0.7, 10);
    expect(g.kp).toBeCloseTo(0.9, 10);
    expect(g.kd).toBeCloseTo(0.42, 10);
    // crossover of μc(Kp + jωKd)/(jω)²: |·| = 1
    const wc = crossover(g.kp, g.kd, 10);
    expect(10 * Math.hypot(g.kp, wc * g.kd)).toBeCloseTo(wc * wc, 6);
  });

  test("a well-damped design at 50 Hz settles with little overshoot", () => {
    const r = simulateRig({ kp: 3.6, kd: 0.84, rateHz: 50, latency: 0 });
    expect(r.status).toBe("settled");
    expect(r.overshootPct).toBeLessThan(10);
    expect(r.settlingTime).not.toBeNull();
    expect(r.settlingTime!).toBeLessThan(0.8);
    // it ends at the command
    expect(Math.abs(r.theta[r.theta.length - 1]![1] - 5)).toBeLessThan(0.1);
    expect(r.theta.every(([t, y]) => Number.isFinite(t) && Number.isFinite(y))).toBe(true);
  });

  test("the overshoot of a gentle design is close to the ideal second-order value", () => {
    // ζ = 0.7 → ideal overshoot exp(−πζ/√(1−ζ²)) = 4.6 %; servo lag adds a little
    const r = simulateRig({ kp: 0.9, kd: 0.42, rateHz: 100, latency: 0 });
    expect(r.overshootPct).toBeGreaterThan(3);
    expect(r.overshootPct).toBeLessThan(8);
  });

  test("proportional control alone is unstable once the servo lags", () => {
    const r = simulateRig({ kp: 0.9, kd: 0, rateHz: 50, latency: 0 });
    expect(r.status).toBe("unstable");
    expect(phaseMargin({ kp: 0.9, kd: 0, rateHz: 50, latency: 0 })).toBeLessThan(0);
  });

  test("excessive gain is unstable", () => {
    expect(simulateRig({ kp: 20, kd: 1, rateHz: 50, latency: 0 }).status).toBe("unstable");
  });

  test("excessive delay is unstable", () => {
    const p = { kp: 3.6, kd: 0.84, rateHz: 50, latency: 0.1 };
    expect(simulateRig(p).status).toBe("unstable");
    expect(phaseMargin(p)).toBeLessThan(0);
  });

  test("a slow loop breaks the brisk design, and lower gains recover it", () => {
    expect(simulateRig({ kp: 3.6, kd: 0.84, rateHz: 3, latency: 0 }).status).toBe("unstable");
    expect(simulateRig({ kp: 3.6, kd: 0.84, rateHz: 5, latency: 0 }).status).not.toBe("settled");
    const retuned = simulateRig({ kp: 0.9, kd: 0.42, rateHz: 5, latency: 0 });
    expect(retuned.status).toBe("settled");
    expect(retuned.overshootPct).toBeLessThan(15);
  });

  test("a bump is rejected", () => {
    const r = simulateRig({ kp: 3.6, kd: 0.84, rateHz: 50, latency: 0, test: "bump" });
    expect(r.status).toBe("settled");
    expect(r.peakErrorDeg).toBeGreaterThan(1);
    expect(r.peakErrorDeg).toBeLessThan(6);
  });

  test("a slow approach, a slow swing and a growing swing each get their own verdict", () => {
    const status = (kp: number, kd: number) => simulateRig({ kp, kd, rateHz: 50, latency: 0 }).status;
    // Much Kd, little Kp: the tilt creeps to 5° without a swing (this used to be called ringing, or unstable).
    expect(status(0.9, 2)).toBe("creeping");
    expect(status(0.1, 2)).toBe("creeping");
    // Swings of 5°, 2.2°, 1.0°, 0.4° are dying out (this used to be called unstable).
    expect(status(0.3, 0.1)).toBe("ringing");
    // P alone at the lowest gain: one swing fills the run on show, and the later ones are larger (this used to be ringing).
    expect(status(0.1, 0)).toBe("unstable");
  });

  test("bad inputs stay finite", () => {
    const r = simulateRig({ kp: Number.NaN, kd: 0, rateHz: 0, latency: -1 });
    expect(r.theta.every(([, y]) => Number.isFinite(y))).toBe(true);
  });
});
