/**
 * One-dimensional landing burn: constant throttle from ignition, mass depletion, no drag after ignition.
 * Altitude h and velocity v are positive upward.
 */
import { G0 } from "../lib";

export interface Lander {
  name: string;
  /** Mass at ignition, kg. */
  mIgn: number;
  /** Dry mass (nothing left to burn), kg. */
  mDry: number;
  /** Full thrust, N. */
  Fmax: number;
  /** Lowest throttle, fraction of full. */
  minThrottle: number;
  /** Exhaust velocity, m/s. */
  ve: number;
  /** Descent speed at ignition, m/s (falling at terminal velocity until then). */
  v0: number;
  /** Touchdown speed the legs can take, m/s. */
  vSafe: number;
}

export const FALCON: Lander = {
  name: "Falcon 9 booster",
  mIgn: 32_000,
  mDry: 25_600,
  Fmax: 845_000,
  minThrottle: 0.4,
  ve: 282 * G0,
  v0: 250,
  vSafe: 3,
};

export const HOPPER: Lander = {
  name: "Test rocket",
  mIgn: 1_500,
  mDry: 1_200,
  Fmax: 30_000,
  minThrottle: 0.4,
  ve: 250 * G0,
  v0: 40,
  vSafe: 2,
};

const G = G0;

export type Outcome = "soft" | "crash" | "stopped-high" | "hover-out" | "hover-down" | "out-of-propellant";

export interface Landing {
  /** [descent speed m/s, altitude m] samples */
  path: [number, number][];
  outcome: Outcome;
  /** Speed at ground contact, m/s (positive down). */
  vTouch: number;
  /** Altitude at which the stage came to a stop (if it did). */
  hStop: number;
  propUsed: number;
  burnTime: number;
}

/** Stopping distance at a constant throttle, including mass loss. Infinity if propellant runs out first. */
export function stoppingDistance(L: Lander, throttle: number): { d: number; t: number; prop: number } {
  const F = L.Fmax * throttle;
  const mdot = F / L.ve;
  let m = L.mIgn;
  let v = -L.v0;
  let h = 0;
  let t = 0;
  const dt = 0.01;
  for (let i = 0; i < 200_000; i++) {
    if (m <= L.mDry) return { d: Infinity, t, prop: L.mIgn - L.mDry };
    const a = (mm: number) => F / mm - G;
    // Midpoint step: mass changes linearly, so this is plenty accurate.
    const am = a(m - 0.5 * dt * mdot);
    const vNew = v + dt * am;
    if (vNew >= 0) {
      const f = -v / am;
      h += v * f + 0.5 * am * f * f;
      t += f;
      m -= mdot * f;
      return { d: -h, t, prop: L.mIgn - m };
    }
    h += dt * 0.5 * (v + vNew);
    v = vNew;
    m -= mdot * dt;
    t += dt;
  }
  return { d: Infinity, t, prop: 0 };
}

export function land(L: Lander, hIgn: number, throttle: number): Landing {
  const F = L.Fmax * throttle;
  const mdot = F / L.ve;
  let m = L.mIgn;
  let v = -L.v0;
  let h = hIgn;
  let t = 0;
  const dt = 0.01;
  const path: [number, number][] = [[L.v0, hIgn * 1.1 + 1], [L.v0, hIgn]];
  /** Engine off from altitude hf at descent speed vf: free fall, v² = vf² + 2g(hf − h). */
  const fall = (hf: number, vf: number) => {
    // Even steps of speed: even steps of height would leave a corner where the fall begins.
    const vEnd = Math.sqrt(vf * vf + 2 * G * hf);
    for (let k = 1; k < 24; k++) {
      const vk = vf + ((vEnd - vf) * k) / 24;
      path.push([vk, hf - (vk * vk - vf * vf) / (2 * G)]);
    }
  };
  const done = (outcome: Outcome, vTouch: number, hStop = 0): Landing => {
    path.push([vTouch, 0]);
    return { path, outcome, vTouch, hStop, propUsed: L.mIgn - m, burnTime: t };
  };
  for (let i = 0; i < 400_000; i++) {
    if (h <= 0) {
      const vt = -v;
      return done(vt <= L.vSafe ? "soft" : "crash", vt);
    }
    if (m <= L.mDry) {
      // Out of propellant: free fall to the ground.
      const vt = Math.sqrt(v * v + 2 * G * h);
      path.push([Math.max(0, -v), h]);
      fall(h, Math.max(0, -v));
      return done("out-of-propellant", vt, h);
    }
    if (v >= 0) {
      // Stopped above the ground.
      const hStop = h;
      if (hStop < 0.5) return done("soft", 0);
      const canHover = L.Fmax * L.minThrottle <= m * G;
      if (!canHover) {
        // Thrust at minimum throttle still exceeds weight: the engine must be shut down, and the stage falls.
        fall(hStop, 0);
        return done("stopped-high", Math.sqrt(2 * G * hStop), hStop);
      }
      // Descend gently at 2 m/s with thrust ≈ weight; does the propellant last?
      const tNeed = hStop / 2;
      const tHave = (L.ve / G) * Math.log(m / L.mDry);
      path.push([2, hStop - 0.01]);
      if (tHave >= tNeed) {
        m = m * Math.exp((-G * tNeed) / L.ve);
        t += tNeed;
        return done("hover-down", 2, hStop);
      }
      const hEmpty = hStop - 2 * tHave;
      m = L.mDry;
      t += tHave;
      path.push([2, hEmpty]);
      fall(hEmpty, 2);
      return done("hover-out", Math.sqrt(4 + 2 * G * hEmpty), hStop);
    }
    const am = F / (m - 0.5 * dt * mdot) - G;
    const vNew = v + dt * am;
    const hNew = h + dt * 0.5 * (v + vNew);
    if (hNew <= 0) {
      // Interpolate to the ground.
      const f = h / (h - hNew);
      v = v + f * (vNew - v);
      h = 0;
      t += f * dt;
      m -= f * dt * mdot;
      continue;
    }
    if (vNew >= 0) {
      const f = -v / am;
      h += v * f + 0.5 * am * f * f;
      v = 0;
      t += f;
      m -= mdot * f;
      if (i % 5 === 0) path.push([0, h]);
      continue;
    }
    h = hNew;
    v = vNew;
    m -= mdot * dt;
    t += dt;
    if (i % 5 === 0) path.push([-v, h]);
  }
  return done("crash", -v);
}
