/**
 * Shared numerics for the gnc-2 landing figures.
 *
 * Polynomial (constant-jerk, "E-guidance") landing law: with time-to-go T, the
 * kinematic acceleration that reaches position r_t with velocity v_t is
 *   a = 6 (r_t − r)/T² − (4 v + 2 v_t)/T,
 * and the thrust acceleration is a − g (g the gravity vector, pointing down).
 *
 * Everything here is 2-D (x horizontal, z up) with point masses and flat ground.
 */
import { G0 } from "../lib";

export const GRAV = 9.81;

export interface Vehicle {
  /** Mass at the start of guidance (kg) */
  m0: number;
  /** Maximum thrust (N) */
  fMax: number;
  /** Minimum throttle as a fraction of fMax */
  minThrottle: number;
  /** Specific impulse (s) */
  isp: number;
}

/** A Falcon-9-like booster on one Merlin, near the end of its landing burn (illustrative). */
export const BOOSTER: Vehicle = { m0: 32_000, fMax: 845_000, minThrottle: 0.4, isp: 282 };
/** The course's test rocket with some propellant already used. */
export const HOPPER: Vehicle = { m0: 1_700, fMax: 30_000, minThrottle: 0.4, isp: 250 };

export interface GuidedRun {
  t: number[];
  x: number[];
  z: number[];
  vx: number[];
  vz: number[];
  /** Required throttle (fraction of fMax) */
  throttle: number[];
  /** Thrust tilt from vertical (deg) */
  tilt: number[];
  /** Mass (kg) */
  m: number[];
  /** Propellant used (kg) */
  prop: number;
  /** Final state */
  zEnd: number;
  vEnd: number;
  xEnd: number;
  /** Lowest altitude reached before the end (m) */
  zMin: number;
}

/**
 * Fly the polynomial law in closed loop from (x0, z0, vx0, vz0) to the origin at rest,
 * re-solving every step with t_go = T − t. For the last 0.4 s, where the gains blow up, the law is no
 * longer re-solved: the vehicle flies out the constant-jerk plan made at that moment, open loop.
 * With `saturate`, thrust magnitude is clamped to the vehicle's throttle range, so you see
 * what really happens; without it, you see what the law asks for.
 */
export function flyPolynomial(
  veh: Vehicle,
  s0: { x: number; z: number; vx: number; vz: number },
  T: number,
  saturate: boolean,
  dt = 0.02,
): GuidedRun {
  const ve = veh.isp * G0;
  let { x, z, vx, vz } = s0;
  let m = veh.m0;
  const out: GuidedRun = { t: [], x: [], z: [], vx: [], vz: [], throttle: [], tilt: [], m: [], prop: 0, zEnd: z, vEnd: 0, xEnd: x, zMin: z };
  const steps = Math.min(20_000, Math.ceil(T / dt));
  // The plan frozen for the last 0.4 s: acceleration a + j·(t − t0). It is solved with the true time-to-go of
  // the step that freezes it; solving it with 0.4 s when only 0.38 s were left asked for the wrong acceleration,
  // a jump of up to a fifth of full throttle in one step.
  let held: { ax: number; az: number; jx: number; jz: number; t0: number } | null = null;
  for (let i = 0; i <= steps; i++) {
    const t = i * dt;
    const tgo = T - t;
    let ax: number;
    let az: number;
    if (tgo > 0.4 || held === null) {
      const tg = tgo > 0.4 ? tgo : Math.max(tgo, 0.2);
      ax = (6 * (0 - x)) / (tg * tg) - (4 * vx) / tg;
      az = (6 * (0 - z)) / (tg * tg) - (4 * vz) / tg;
      // the jerk of the same cubic, which brings velocity and position to zero together at t + tg
      if (tgo <= 0.4) held = { ax, az, jx: (12 * x) / tg ** 3 + (6 * vx) / (tg * tg), jz: (12 * z) / tg ** 3 + (6 * vz) / (tg * tg), t0: t };
    } else {
      ax = held.ax + held.jx * (t - held.t0);
      az = held.az + held.jz * (t - held.t0);
    }
    // thrust acceleration = kinematic − gravity vector (gravity is −GRAV in z)
    let tx = ax;
    let tz = az + GRAV;
    const need = Math.hypot(tx, tz) * m;
    const thr = need / veh.fMax;
    const tilt = (Math.atan2(Math.abs(tx), tz) * 180) / Math.PI;
    let f = need;
    if (saturate) {
      // An engine cannot push the vehicle downward: at most it thrusts sideways.
      if (tz < 0) tz = 0;
      const want = Math.hypot(tx, tz) * m;
      f = Math.min(veh.fMax, Math.max(veh.minThrottle * veh.fMax, want));
      const s = want > 1e-9 ? f / want : 0;
      tx *= s;
      tz *= s;
      if (want <= 1e-9) tz = f / m;
    }
    out.t.push(t);
    out.x.push(x);
    out.z.push(z);
    out.vx.push(vx);
    out.vz.push(vz);
    out.throttle.push(thr);
    out.tilt.push(tilt);
    out.m.push(m);
    if (i === steps) break;
    // Exact for an acceleration held over the step. (Semi-implicit Euler, x += v_new·dt, overshoots by ½a·dt² every
    // step; the re-solved law keeps correcting that, and the correction bent the last second of the profile.)
    x += vx * dt + 0.5 * tx * dt * dt;
    z += vz * dt + 0.5 * (tz - GRAV) * dt * dt;
    vx += tx * dt;
    vz += (tz - GRAV) * dt;
    const dm = (f / ve) * dt;
    m -= dm;
    out.prop += dm;
    if (z < out.zMin) out.zMin = z;
    if (saturate && z <= 0) {
      out.t.push(t + dt);
      out.x.push(x);
      out.z.push(0);
      out.vx.push(vx);
      out.vz.push(vz);
      out.throttle.push(thr);
      out.tilt.push(out.tilt[out.tilt.length - 1]!);
      out.m.push(m);
      break;
    }
  }
  const n = out.t.length - 1;
  out.zEnd = out.z[n]!;
  out.xEnd = out.x[n]!;
  out.vEnd = Math.hypot(out.vx[n]!, out.vz[n]!);
  return out;
}

export interface Profile1D {
  t: number[];
  h: number[];
  v: number[];
  throttle: number[];
  prop: number;
  ok: boolean;
}

/** Integrate a 1-D vertical descent under a throttle law throttle(t, h, v, m) until v ≥ 0 or h ≤ 0. */
function fly1D(veh: Vehicle, h0: number, v0: number, law: (t: number, h: number, v: number, m: number) => number, tMax: number, dt = 0.01): Profile1D {
  const ve = veh.isp * G0;
  let h = h0;
  let v = v0;
  let m = veh.m0;
  let prop = 0;
  const out: Profile1D = { t: [0], h: [h0], v: [v0], throttle: [], prop: 0, ok: false };
  const n = Math.min(100_000, Math.ceil(tMax / dt));
  for (let i = 0; i < n; i++) {
    const t = i * dt;
    const thr = law(t, h, v, m);
    if (i === 0) out.throttle.push(thr);
    const f = thr * veh.fMax;
    v += (f / m - GRAV) * dt;
    h += v * dt;
    const dm = (f / ve) * dt;
    m -= dm;
    prop += dm;
    out.t.push(t + dt);
    out.h.push(h);
    out.v.push(v);
    out.throttle.push(thr);
    if (h <= 0 || v >= 0) break;
  }
  out.prop = prop;
  return out;
}

/**
 * Fuel-optimal 1-D descent with the engine already lit and free final time: minimum
 * throttle, then maximum throttle (Pontryagin gives at most one switch in 1-D).
 * Finds the switch time by bisection so that v reaches 0 exactly as h reaches 0.
 */
export function optimal1D(veh: Vehicle, h0: number, v0: number): Profile1D & { tSwitch: number } {
  const lo0 = veh.minThrottle;
  const run = (ts: number) => fly1D(veh, h0, v0, (t) => (t < ts ? lo0 : 1), 400);
  // At ts = 0 (full thrust now) the vehicle must stop above the ground, or nothing works.
  const first = run(0);
  const stopsAbove = (p: Profile1D) => p.v[p.v.length - 1]! >= 0 && p.h[p.h.length - 1]! > 0;
  if (!stopsAbove(first)) return { ...first, ok: false, tSwitch: 0 };
  let a = 0;
  let b = 200;
  for (let k = 0; k < 50; k++) {
    const mid = (a + b) / 2;
    if (stopsAbove(run(mid))) a = mid;
    else b = mid;
  }
  const best = run(a);
  return { ...best, ok: true, tSwitch: a };
}

/**
 * 1-D polynomial guidance with fixed time-to-go T, unsaturated; throttle may leave [min, 1].
 * The throttle is signed: negative means the law asks the engine to push the vehicle down.
 */
export function polynomial1D(veh: Vehicle, h0: number, v0: number, T: number): Profile1D {
  const p = flyPolynomial(veh, { x: 0, z: h0, vx: 0, vz: v0 }, T, false, 0.01);
  const throttle = p.throttle.map((thr, i) => (p.tilt[i]! > 90 ? -thr : thr));
  return { t: p.t, h: p.z, v: p.vz, throttle, prop: p.prop, ok: true };
}
