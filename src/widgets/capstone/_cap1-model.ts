/**
 * Two-stage ideal-Δv models for the capstone case studies (batch capstone-1).
 * Pure rocket equation per stage, masses in tonnes, Δv in m/s. No losses, no fairing,
 * no residuals: the lessons say so and calibrate against published figures instead.
 */
import { G0, clamp } from "../lib";

export interface TwoStage {
  /** Stage 1 propellant, dry mass, unburned recovery reserve (t), average Isp (s). */
  mp1: number;
  md1: number;
  mr1: number;
  isp1: number;
  /** Stage 2 propellant, dry mass, mass carried to orbit besides payload (e.g. landing propellant) (t), Isp (s). */
  mp2: number;
  md2: number;
  extra2: number;
  isp2: number;
}

export interface Split {
  dv1: number;
  dv2: number;
  total: number;
  /** stage-2 ignition and burnout masses, stage-1 ignition and burnout masses (t) */
  m20: number;
  m2f: number;
  m10: number;
  m1f: number;
}

export function split(v: TwoStage, payload: number): Split {
  const p = Math.max(payload, 0);
  const m2f = v.md2 + v.extra2 + p;
  const m20 = m2f + v.mp2;
  const m10 = v.mp1 + v.md1 + m20;
  const m1f = v.md1 + v.mr1 + m20;
  const dv2 = v.isp2 * G0 * Math.log(m20 / Math.max(m2f, 1e-6));
  const dv1 = v.isp1 * G0 * Math.log(m10 / Math.max(m1f, 1e-6));
  return { dv1, dv2, total: dv1 + dv2, m20, m2f, m10, m1f };
}

/**
 * Largest payload (t) for which the ideal Δv reaches `needed`. Total Δv falls monotonically
 * with payload, so bisection is safe. Returns a negative number when even zero payload falls
 * short (the amount by which the stage-2 burnout mass would have to shrink).
 */
export function payloadFor(v: TwoStage, needed: number, hi = 1000): number {
  const f = (p: number) => {
    const s = splitSigned(v, p);
    return s - needed;
  };
  let lo = -Math.max(v.md2 + v.extra2 - 0.5, 0);
  let up = hi;
  if (f(lo) < 0) return lo;
  if (f(up) > 0) return up;
  for (let i = 0; i < 80; i++) {
    const mid = 0.5 * (lo + up);
    if (f(mid) > 0) lo = mid;
    else up = mid;
  }
  return 0.5 * (lo + up);
}

/** Like split().total but allows a negative "payload" (a lighter stage 2), for root finding. */
function splitSigned(v: TwoStage, payload: number): number {
  const m2f = Math.max(v.md2 + v.extra2 + payload, 0.1);
  const m20 = m2f + v.mp2;
  const m10 = v.mp1 + v.md1 + m20;
  const m1f = v.md1 + v.mr1 + m20;
  return v.isp2 * G0 * Math.log(m20 / m2f) + v.isp1 * G0 * Math.log(m10 / m1f);
}

/** Falcon 9 Block 5 reference figures (AUTHORING.md §9), stage-1 Isp averaged. */
export const FALCON9: TwoStage = { mp1: 411, md1: 25.6, mr1: 0, isp1: 300, mp2: 107.5, md2: 4.0, extra2: 0, isp2: 348 };
/** Ideal Δv that the expendable 22.8 t payload implies with the reference figures (≈ 9,244 m/s). */
export const F9_NEEDED = split(FALCON9, 22.8).total;

/**
 * Course baseline for Starship (approximate public figures, still changing): booster 3,400 t
 * propellant, 250 t dry, ≈ 220 t kept for boostback and catch, average Isp 335 s; ship 1,200 t
 * propellant, 15 t landing propellant carried to orbit.
 */
export function starship(shipDry: number, shipIsp: number, boosterDry = 250): TwoStage {
  return {
    mp1: 3400,
    md1: clamp(boosterDry, 50, 600),
    mr1: 220,
    isp1: 335,
    mp2: 1200,
    md2: clamp(shipDry, 10, 600),
    extra2: 15,
    isp2: clamp(shipIsp, 250, 480),
  };
}
