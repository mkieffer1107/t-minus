/**
 * Planar point-mass ascent used by the gravity-turn figure.
 *
 * State y = [v, γ, h, φ, m]: speed, flight-path angle above the local horizontal,
 * altitude, downrange angle (rad), mass. Non-rotating spherical Earth, thrust along the
 * velocity (zero angle of attack), drag from the standard atmosphere.
 *
 *   v̇  = (F − D)/m − g sin γ
 *   v γ̇ = −(g − v²/r) cos γ
 *
 * The vehicle is a rounded two-stage Falcon-9-like launcher (public figures, approximate). Stage 1 is loaded with
 * 370 t, not 411 t, and keeps 10 t at cutoff, standing in for the propellant a recovered booster holds back, so
 * cutoff comes near the 2.3 km/s and 38° of a real flight.
 */
import { DEG, G0, MU_EARTH, R_EARTH, clamp, rk4 } from "../lib";
import { P0, stdAir } from "./_atmo";

const STAGE1 = { thrustSL: 7_607e3, ispSL: 282, ispVac: 311, usable: 360_000, dry: 25_600 + 1_000 };
const STAGE2 = { thrustVac: 981e3, isp: 348, prop: 107_500, dry: 4_000 };
const TAU_LEVEL = 60;
const AREA = Math.PI * 1.83 * 1.83;
export const T_KICK = 10;
/** Stage 1 throttles to this fraction between these times (the throttle bucket around Max-Q). */
const BUCKET = { t0: 35, t1: 75, level: 0.7 };

/** Drag coefficient against Mach number: rises through the transonic range, then eases. */
export function dragCoefficient(mach: number): number {
  if (mach < 0.8) return 0.3;
  if (mach < 1.1) return 0.3 + (0.35 * (mach - 0.8)) / 0.3;
  if (mach < 1.5) return 0.65 - (0.1 * (mach - 1.1)) / 0.4;
  if (mach < 3) return 0.55 - (0.25 * (mach - 1.5)) / 1.5;
  return 0.3;
}

export interface AscentPoint {
  t: number;
  x: number; // downrange distance along the surface, km
  h: number; // altitude, km
  v: number; // speed, m/s
  gamma: number; // flight-path angle, deg
  stage: 1 | 2;
}

export interface Ascent {
  path: AscentPoint[];
  meco: AscentPoint;
  end: AscentPoint;
  maxQ: { q: number; t: number };
  /** Perigee altitude (km) of the orbit implied by the final state; negative = suborbital. */
  perigee: number;
  /** Apogee altitude (km), or Infinity if unbound. */
  apogee: number;
  /** Stage-2 propellant left at cutoff (kg). */
  propLeft: number;
  reachedOrbit: boolean;
}

/** Perigee and apogee radii of the Kepler orbit through (r, v, γ). */
export function orbitFromState(r: number, v: number, gammaRad: number): { rp: number; ra: number } {
  const eps = (v * v) / 2 - MU_EARTH / r;
  const hh = r * v * Math.cos(gammaRad);
  if (eps >= 0) return { rp: (hh * hh) / (MU_EARTH * (1 + 1)), ra: Infinity };
  const a = -MU_EARTH / (2 * eps);
  const e = Math.sqrt(Math.max(0, 1 + (2 * eps * hh * hh) / (MU_EARTH * MU_EARTH)));
  return { rp: a * (1 - e), ra: a * (1 + e) };
}

export function simulateAscent(kickDeg: number, payload: number): Ascent {
  const dt = 0.25;
  const mdot1 = STAGE1.thrustSL / (STAGE1.ispSL * G0);
  const mdot2 = STAGE2.thrustVac / (STAGE2.isp * G0);
  const m0 = STAGE1.dry + STAGE1.usable + STAGE2.prop + STAGE2.dry + payload + 10_000;
  const mStage2Start = STAGE2.prop + STAGE2.dry + payload;
  const mSep = mStage2Start; // mass after dropping stage 1
  const mStage1End = mSep + STAGE1.dry + 10_000;
  const mEnd = STAGE2.dry + payload;

  let y = [1, 90 * DEG, 0, 0, m0];
  let t = 0;
  let stage: 1 | 2 = 1;
  const path: AscentPoint[] = [];
  let meco: AscentPoint | null = null;
  let maxQ = { q: 0, t: 0 };

  const deriv = (_t: number, s: number[]): number[] => {
    const [v, g, h, , m] = s as [number, number, number, number, number];
    const r = R_EARTH + h;
    const air = stdAir(h);
    const grav = MU_EARTH / (r * r);
    let F: number;
    let md: number;
    if (stage === 1) {
      const thr = _t >= BUCKET.t0 && _t <= BUCKET.t1 ? BUCKET.level : 1;
      md = mdot1 * thr;
      F = md * G0 * (STAGE1.ispVac - ((STAGE1.ispVac - STAGE1.ispSL) * air.p) / P0);
    } else {
      md = mdot2;
      F = STAGE2.thrustVac;
    }
    const D = 0.5 * air.rho * v * v * dragCoefficient(v / air.a) * AREA;
    const vv = Math.max(v, 1);
    const aN = -(grav - (vv * vv) / r) * Math.cos(g);
    // Stage 1: thrust along the velocity (a pure gravity turn). Stage 2: closed-loop steering that
    // levels the flight path off (a crude stand-in for real upper-stage guidance).
    let eps = 0;
    if (stage === 2) {
      const want = ((-g / TAU_LEVEL) * vv - aN) / (F / m);
      eps = Math.asin(clamp(want, -0.8, 0.8));
    }
    return [(F * Math.cos(eps) - D) / m - grav * Math.sin(g), (aN + (F / m) * Math.sin(eps)) / vv, v * Math.sin(g), (v * Math.cos(g)) / r, -md];
  };

  const snap = (): AscentPoint => ({
    t,
    x: ((y[3] as number) * R_EARTH) / 1000,
    h: (y[2] as number) / 1000,
    v: y[0] as number,
    gamma: (y[1] as number) / DEG,
    stage,
  });

  for (let i = 0; i < 4000; i++) {
    if (i % 8 === 0) path.push(snap());
    if (stage === 1 && (y[4] as number) <= mStage1End) {
      meco = snap();
      stage = 2;
      y = [...y.slice(0, 4), mSep];
    }
    if (stage === 2) {
      const rr = R_EARTH + (y[2] as number);
      // Upper stage cuts off once the speed reaches circular speed at the current radius.
      if ((y[4] as number) <= mEnd || ((y[0] as number) >= Math.sqrt(MU_EARTH / rr) && t > 200)) break;
    }
    if ((y[2] as number) < 0 && t > 5) break;
    if (Math.abs(t - T_KICK) < dt / 2 && kickDeg > 0) y = [y[0] as number, (90 - kickDeg) * DEG, ...y.slice(2)];
    const q = 0.5 * stdAir(y[2] as number).rho * (y[0] as number) ** 2;
    if (q > maxQ.q) maxQ = { q, t };
    y = rk4(deriv, t, y, dt);
    y[1] = clamp(y[1] as number, -Math.PI, Math.PI / 2);
    t += dt;
  }
  const end = snap();
  path.push(end);
  const r = R_EARTH + end.h * 1000;
  const { rp, ra } = orbitFromState(r, end.v, end.gamma * DEG);
  return {
    path,
    meco: meco ?? end,
    end,
    maxQ,
    perigee: (rp - R_EARTH) / 1000,
    apogee: Number.isFinite(ra) ? (ra - R_EARTH) / 1000 : Infinity,
    propLeft: stage === 2 ? Math.max(0, (y[4] as number) - mEnd) : STAGE2.prop,
    reachedOrbit: rp > R_EARTH + 100_000,
  };
}
