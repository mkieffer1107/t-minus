/**
 * Earth → Mars mission planning in the simplest honest model: Earth and Mars on
 * circular, coplanar orbits about the Sun; the spacecraft leaves from Earth's
 * centre with a heliocentric velocity of Earth's velocity plus v∞ (prograde),
 * then coasts on a Sun-only Kepler orbit. Planet gravity is ignored (patched
 * conics: it only matters inside the spheres of influence).
 *
 * Departure frame: Earth at (A_E, 0) at τ = 0, everything counter-clockwise.
 */
import { AU, MU_MARS, MU_SUN, circularSpeed } from "../lib/math";
import { propagate, type State, type V2 } from "./_orbit-core";

export const DAY = 86400;
export const A_E = AU;
export const A_M = 1.523679 * AU;
export const N_E = Math.sqrt(MU_SUN / (A_E * A_E * A_E));
export const N_M = Math.sqrt(MU_SUN / (A_M * A_M * A_M));
export const V_E = circularSpeed(MU_SUN, A_E);
export const V_M = circularSpeed(MU_SUN, A_M);
/** Mars's sphere of influence, r = a (m/M)^(2/5) ≈ 577,000 km. */
export const MARS_SOI = A_M * Math.pow(MU_MARS / MU_SUN, 0.4);
/** Synodic period of Earth and Mars, s (≈ 780 days). */
export const SYNODIC = (2 * Math.PI) / (N_E - N_M);

export interface HohmannMars {
  /** Departure v∞ relative to Earth, m/s. */
  vinfDep: number;
  /** Arrival v∞ relative to Mars, m/s. */
  vinfArr: number;
  /** Time of flight, s. */
  tof: number;
  /** How far Mars must lead Earth at departure, rad. */
  phase: number;
}

/** The ideal Earth→Mars Hohmann transfer, from vis-viva. */
export function marsHohmann(): HohmannMars {
  const a = (A_E + A_M) / 2;
  const vp = Math.sqrt(MU_SUN * (2 / A_E - 1 / a));
  const va = Math.sqrt(MU_SUN * (2 / A_M - 1 / a));
  const tof = Math.PI * Math.sqrt((a * a * a) / MU_SUN);
  return { vinfDep: vp - V_E, vinfArr: V_M - va, tof, phase: Math.PI - N_M * tof };
}

/** Spacecraft state at departure (τ = 0), departure frame. */
export function departureState(vinf: number): State {
  return { r: [A_E, 0], v: [0, V_E + vinf] };
}

export function shipAt(vinf: number, tau: number): State {
  return propagate(MU_SUN, departureState(vinf), tau);
}

/** Mars in the departure frame, given its lead angle φ over Earth at departure. */
export function marsAt(phi: number, tau: number): State {
  const a = phi + N_M * tau;
  return { r: [A_M * Math.cos(a), A_M * Math.sin(a)], v: [-V_M * Math.sin(a), V_M * Math.cos(a)] };
}

export function earthAt(tau: number): State {
  const a = N_E * tau;
  return { r: [A_E * Math.cos(a), A_E * Math.sin(a)], v: [-V_E * Math.sin(a), V_E * Math.cos(a)] };
}

const dist = (a: V2, b: V2) => Math.hypot(a[0] - b[0], a[1] - b[1]);

export interface Approach {
  /** Closest distance to Mars's centre, m. */
  dist: number;
  /** Time of closest approach after departure, s. */
  tau: number;
  /** Speed relative to Mars there, m/s. */
  vinfArr: number;
  /** Largest heliocentric distance reached, m. */
  rMax: number;
}

/** Closest approach to Mars within `tauMax` of departure (coarse scan + golden-section refine). */
export function closestApproach(vinf: number, phi: number, tauMax = 600 * DAY): Approach {
  const s0 = departureState(vinf);
  const step = DAY / 2;
  const n = Math.ceil(tauMax / step);
  let best = Infinity;
  let bi = 0;
  let rMax = A_E;
  for (let i = 0; i <= n; i++) {
    const s = propagate(MU_SUN, s0, i * step);
    const d = dist(s.r, marsAt(phi, i * step).r);
    rMax = Math.max(rMax, Math.hypot(s.r[0], s.r[1]));
    if (d < best) {
      best = d;
      bi = i;
    }
  }
  let lo = Math.max(0, (bi - 1) * step);
  let hi = Math.min(tauMax, (bi + 1) * step);
  const f = (t: number) => dist(propagate(MU_SUN, s0, t).r, marsAt(phi, t).r);
  const g = (Math.sqrt(5) - 1) / 2;
  for (let k = 0; k < 60; k++) {
    const a = hi - g * (hi - lo);
    const b = lo + g * (hi - lo);
    if (f(a) < f(b)) hi = b;
    else lo = a;
  }
  const tau = (lo + hi) / 2;
  const s = propagate(MU_SUN, s0, tau);
  const m = marsAt(phi, tau);
  return { dist: f(tau), tau, vinfArr: Math.hypot(s.v[0] - m.v[0], s.v[1] - m.v[1]), rMax };
}

/** Mars's lead over Earth on departure day d, given its lead φ0 on day 0 (rad, wrapped to −π…π). */
export function phaseOnDay(phi0: number, day: number): number {
  const p = phi0 + (N_M - N_E) * day * DAY;
  return Math.atan2(Math.sin(p), Math.cos(p));
}

/**
 * For each departure day, the closest approach to Mars (m) at this v∞.
 * The transfer's shape depends only on v∞, so it is computed once and
 * compared against Mars at each day's phase — fast enough for a live strip chart.
 */
export function windowScan(vinf: number, phi0: number, days: readonly number[], tauMax = 600 * DAY): number[] {
  const s0 = departureState(vinf);
  const step = DAY / 2;
  const n = Math.ceil(tauMax / step);
  const xs = new Float64Array(n + 1);
  const ys = new Float64Array(n + 1);
  const ca = new Float64Array(n + 1);
  const sa = new Float64Array(n + 1);
  for (let i = 0; i <= n; i++) {
    const s = propagate(MU_SUN, s0, i * step);
    xs[i] = s.r[0];
    ys[i] = s.r[1];
    ca[i] = A_M * Math.cos(N_M * i * step);
    sa[i] = A_M * Math.sin(N_M * i * step);
  }
  return days.map((d) => {
    const phi = phaseOnDay(phi0, d);
    const cp = Math.cos(phi);
    const sp = Math.sin(phi);
    let best = Infinity;
    for (let i = 0; i <= n; i++) {
      const mx = cp * ca[i]! - sp * sa[i]!;
      const my = sp * ca[i]! + cp * sa[i]!;
      const dx = xs[i]! - mx;
      const dy = ys[i]! - my;
      const d2 = dx * dx + dy * dy;
      if (d2 < best) best = d2;
    }
    return Math.sqrt(best);
  });
}
