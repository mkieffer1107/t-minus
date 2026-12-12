/**
 * Closed-form results for the standard second-order system
 *
 *     x″ + 2ζωₙ x′ + ωₙ² x = ωₙ² u(t)
 *
 * shared by the ODE figures (lessons 05–07 of the math part).
 */

export type Flavour = "unstable" | "undamped" | "underdamped" | "critical" | "overdamped";

const CRIT_TOL = 0.004;

export function flavour(zeta: number): Flavour {
  if (zeta < -1e-9) return "unstable";
  if (zeta < 1e-9) return "undamped";
  if (Math.abs(zeta - 1) < CRIT_TOL) return "critical";
  return zeta < 1 ? "underdamped" : "overdamped";
}

export const FLAVOUR_NAME: Record<Flavour, string> = {
  unstable: "growing (unstable)",
  undamped: "undamped",
  underdamped: "underdamped",
  critical: "critically damped",
  overdamped: "overdamped",
};

/** Damped natural frequency ω_d = ωₙ√(1 − ζ²) (0 when |ζ| ≥ 1). */
export const dampedFrequency = (zeta: number, wn: number) => (Math.abs(zeta) < 1 ? wn * Math.sqrt(1 - zeta * zeta) : 0);

export interface Roots {
  /** Real parts of the two characteristic roots. */
  re: [number, number];
  /** Imaginary part of the upper root (0 when the roots are real). */
  im: number;
}

/** Roots of s² + 2ζωₙ s + ωₙ² = 0. */
export function characteristicRoots(zeta: number, wn: number): Roots {
  if (Math.abs(zeta) < 1 && flavour(zeta) !== "critical") {
    return { re: [-zeta * wn, -zeta * wn], im: wn * Math.sqrt(1 - zeta * zeta) };
  }
  if (flavour(zeta) === "critical") return { re: [-wn, -wn], im: 0 };
  const root = wn * Math.sqrt(zeta * zeta - 1);
  // re[0] is the slow root (nearest the origin), re[1] the fast one.
  return { re: [-zeta * wn + Math.sign(zeta) * root, -zeta * wn - Math.sign(zeta) * root], im: 0 };
}

/** Free response x(t) for x(0) = x0, x′(0) = v0 with no forcing. */
export function freeResponse(zeta: number, wn: number, x0: number, v0: number, t: number): number {
  const f = flavour(zeta);
  if (f === "critical") return Math.exp(-wn * t) * (x0 + (v0 + wn * x0) * t);
  if (Math.abs(zeta) < 1) {
    const sigma = zeta * wn;
    const wd = wn * Math.sqrt(1 - zeta * zeta);
    return Math.exp(-sigma * t) * (x0 * Math.cos(wd * t) + ((v0 + sigma * x0) / wd) * Math.sin(wd * t));
  }
  const { re } = characteristicRoots(zeta, wn);
  const [s1, s2] = re;
  const c1 = (v0 - s2 * x0) / (s1 - s2);
  const c2 = (s1 * x0 - v0) / (s1 - s2);
  return c1 * Math.exp(s1 * t) + c2 * Math.exp(s2 * t);
}

/** Response to a unit step in u, starting from rest. */
export const stepResponse = (zeta: number, wn: number, t: number) => 1 - freeResponse(zeta, wn, 1, 0, t);

/** Fractional overshoot of the step response (0 for ζ ≥ 1). */
export const overshoot = (zeta: number) => (zeta > 0 && zeta < 1 ? Math.exp((-Math.PI * zeta) / Math.sqrt(1 - zeta * zeta)) : 0);

/** Steady-state amplitude ratio |X/U| at frequency ratio r = ω/ωₙ. */
export const gain = (zeta: number, r: number) => 1 / Math.hypot(1 - r * r, 2 * zeta * r);

/** Steady-state phase lag in radians (0 … π) at frequency ratio r. */
export const phaseLag = (zeta: number, r: number) => Math.atan2(2 * zeta * r, 1 - r * r);

/** Resonant peak: where it is and how tall. Null when ζ ≥ 1/√2 (no peak). */
export function resonantPeak(zeta: number): { r: number; gain: number } | null {
  if (!(zeta > 0) || zeta >= Math.SQRT1_2) return null;
  return { r: Math.sqrt(1 - 2 * zeta * zeta), gain: 1 / (2 * zeta * Math.sqrt(1 - zeta * zeta)) };
}

export interface StepSpecs {
  /** 10 % → 90 % rise time, s. */
  rise: number;
  t10: number;
  t90: number;
  /** Last time the response is outside ±2 % of the final value, s. */
  settle: number;
  /** Time and height of the first peak (null when there is no overshoot). */
  peak: { t: number; x: number } | null;
}

/** Measure the step-response specifications numerically from the closed form. */
export function stepSpecs(zeta: number, wn: number): StepSpecs {
  const z = Math.max(zeta, 0.02);
  // Long enough for the slowest part of the response to settle well inside 2 %.
  const slow = z < 1 ? z * wn : wn * (z - Math.sqrt(z * z - 1));
  const tMax = 8 / slow;
  const n = 6000;
  const dt = tMax / n;
  let t10 = NaN;
  let t90 = NaN;
  let settle = 0;
  let prev = 0;
  for (let i = 1; i <= n; i++) {
    const t = i * dt;
    const x = stepResponse(zeta, wn, t);
    if (Number.isNaN(t10) && x >= 0.1) t10 = t - (dt * (x - 0.1)) / (x - prev || 1);
    if (Number.isNaN(t90) && x >= 0.9) t90 = t - (dt * (x - 0.9)) / (x - prev || 1);
    if (Math.abs(x - 1) > 0.02) settle = t;
    prev = x;
  }
  const mp = overshoot(zeta);
  const wd = dampedFrequency(zeta, wn);
  return {
    rise: t90 - t10,
    t10,
    t90,
    settle,
    peak: mp > 0 && wd > 0 ? { t: Math.PI / wd, x: 1 + mp } : null,
  };
}
