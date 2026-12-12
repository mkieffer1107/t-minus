/**
 * Ballistic (zero-lift) atmospheric entry: full point-mass equations on a round Earth, standard atmosphere.
 *
 *   v̇   = −ρ v² / (2β) − g sin γ          (γ is the flight-path angle above the horizontal, negative on the way down)
 *   v γ̇ = −(g − v²/r) cos γ
 *
 * with β = m/(C_D A). Stagnation-point heat flux from the Sutton–Graves correlation q̇ = k √(ρ/r_n) v³.
 */
import { DEG, G0, MU_EARTH, R_EARTH, clamp, rk4 } from "../lib";
import { stdAir } from "./_atmo";

/** Sutton–Graves constant for air, SI (W/m² from kg/m³, m, m/s). */
export const SUTTON_GRAVES_K = 1.7415e-4;
export const ENTRY_ALT = 120_000;
/** Density scale height used for the analytic Allen–Eggers estimate (m). */
export const H_AE = 7000;

export interface EntryPoint {
  t: number;
  h: number; // km
  v: number; // m/s
  g: number; // drag deceleration, in g0
  q: number; // stagnation-point heat flux, W/cm²
}

export interface Entry {
  path: EntryPoint[];
  peakG: EntryPoint;
  peakQ: EntryPoint;
  /** Heat load per unit area at the stagnation point, MJ/m². */
  load: number;
  /** Allen–Eggers estimate of the peak deceleration, g0. */
  peakGAnalytic: number;
  skipped: boolean;
}

export function simulateEntry(beta: number, entryDeg: number, rn: number, v0 = 7800): Entry {
  const gammaE = entryDeg * DEG;
  const deriv = (_t: number, y: number[]): number[] => {
    const [v, g, h] = y as [number, number, number];
    const r = R_EARTH + h;
    const grav = MU_EARTH / (r * r);
    const rho = stdAir(h).rho;
    const vv = Math.max(v, 1);
    return [(-rho * v * v) / (2 * beta) - grav * Math.sin(g), (-(grav - (vv * vv) / r) * Math.cos(g)) / vv, v * Math.sin(g)];
  };
  // Start at 120 km with the speed that gives a circular-orbit-like energy plus the entry speed requested.
  let y = [v0, -gammaE, ENTRY_ALT];
  const path: EntryPoint[] = [];
  let t = 0;
  let load = 0;
  let peakG: EntryPoint | null = null;
  let peakQ: EntryPoint | null = null;
  const dt = 0.1;
  let skipped = false;
  for (let i = 0; i < 20000; i++) {
    const [v, , h] = y as [number, number, number];
    const rho = stdAir(h).rho;
    const gl = (rho * v * v) / (2 * beta) / G0;
    const qd = (SUTTON_GRAVES_K * Math.sqrt(rho / rn) * v ** 3) / 1e4;
    const p: EntryPoint = { t, h: h / 1000, v, g: gl, q: qd };
    if (i % 5 === 0) path.push(p);
    if (!peakG || gl > peakG.g) peakG = p;
    if (!peakQ || qd > peakQ.q) peakQ = p;
    load += (qd * 1e4 * dt) / 1e6;
    if (h <= 0 || v < 150) break;
    if (h > ENTRY_ALT + 1 && t > 5) {
      skipped = true;
      break;
    }
    y = rk4(deriv, t, y, dt);
    y[1] = clamp(y[1] as number, -Math.PI, Math.PI);
    t += dt;
  }
  const pk = peakG ?? path[0]!;
  return {
    path,
    peakG: pk,
    peakQ: peakQ ?? path[0]!,
    load,
    peakGAnalytic: (v0 * v0 * Math.sin(gammaE)) / (2 * Math.E * H_AE * G0),
    skipped,
  };
}
