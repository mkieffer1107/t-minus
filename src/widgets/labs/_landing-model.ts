/**
 * Plain-TypeScript physics for the "Stick the Landing" lab (stages 1–3) and the
 * reference integrator the jax-js optimiser is tested against (stage 4).
 *
 * Stages 1–2: a Falcon 9 first stage on its landing burn, 1-D, one Merlin 1D.
 * Stages 3–5: the course's Hopper H-1, 2-D (3-D for dispersion). It can throttle
 * below its own weight, so a divert has room to be shaped — a booster that cannot
 * hover has essentially one feasible time of flight and nothing to optimise.
 *
 * No aerodynamics anywhere except the wind drag in the dispersion stage. Flat
 * ground, uniform gravity.
 */

/** Local gravity, m/s². */
export const G = 9.81;
export const DEG = Math.PI / 180;

// ───────────────────────────── vehicles ─────────────────────────────

export interface Vehicle1D {
  /** Mass at the start of the scenario, kg. */
  m0: number;
  /** Dry mass, kg (propellant = m0 − dry). */
  dry: number;
  /** Full thrust, N. */
  fMax: number;
  /** Lowest throttle fraction. */
  minThrottle: number;
  /** Specific impulse, s. */
  isp: number;
}

/** Falcon 9 first stage on its landing burn: one Merlin 1D, sea level. */
export const F9: Vehicle1D = { m0: 30_000, dry: 25_600, fMax: 845e3, minThrottle: 0.4, isp: 282 };
/** Start of the 1-D scenario: altitude (m) and vertical velocity (m/s, up positive). */
export const START_1D = { z: 2500, v: -200 };
/** Touchdown speed that the legs survive, m/s. */
export const SOFT_1D = 4;

export interface Vehicle2D extends Vehicle1D {
  /** Largest tilt of the thrust from vertical, rad. */
  tiltMax: number;
}

/** Hopper H-1 at the start of its landing divert (2,000 kg wet, 1,200 kg dry, 30 kN, 40–100 %). */
export const H1: Vehicle2D = { m0: 1900, dry: 1200, fMax: 30e3, minThrottle: 0.4, isp: 250, tiltMax: 30 * DEG };

export const ve = (v: Vehicle1D) => v.isp * 9.80665;

// ───────────────────────────── 1-D: by hand and by rule ─────────────────────────────

export interface State1D {
  t: number;
  z: number;
  v: number;
  m: number;
}

export const start1D = (veh: Vehicle1D = F9): State1D => ({ t: 0, z: START_1D.z, v: START_1D.v, m: veh.m0 });

/**
 * Advance a 1-D state by dt with the engine at `throttle` (0 = off). Propellant is
 * always consumed; with `deplete` false the dynamics still use the starting mass
 * (the textbook constant-mass model). Exact for constant mass, second order otherwise.
 */
export function step1D(veh: Vehicle1D, s: State1D, throttle: number, dt: number, deplete = true, m0 = veh.m0): State1D {
  let thr = throttle;
  const prop = s.m - veh.dry;
  const mdot = (thr * veh.fMax) / ve(veh);
  if (thr > 0 && mdot * dt > prop) {
    // runs dry part-way through the step: burn the rest, then coast
    const tb = Math.max(0, prop / mdot);
    const a = burnStep(veh, s, thr, tb, deplete, m0);
    return step1D(veh, a, 0, dt - tb, deplete, m0);
  }
  if (thr <= 0) thr = 0;
  return burnStep(veh, s, thr, dt, deplete, m0);
}

function burnStep(veh: Vehicle1D, s: State1D, thr: number, dt: number, deplete: boolean, m0: number): State1D {
  const F = thr * veh.fMax;
  const mdot = F / ve(veh);
  const m1 = s.m - mdot * dt;
  const mm = deplete ? s.m - mdot * dt * 0.5 : m0; // midpoint mass
  const a0 = (deplete ? F / s.m : F / m0) - G;
  const am = F / mm - G;
  const a1 = (deplete ? F / m1 : F / m0) - G;
  // Simpson for v, and z from the velocity's quadratic interpolant
  const v1 = s.v + (dt / 6) * (a0 + 4 * am + a1);
  const z1 = s.z + s.v * dt + (dt * dt / 6) * (a0 + 2 * am);
  return { t: s.t + dt, z: z1, v: v1, m: m1 };
}

/** Formula ignition altitude for the scenario start: energy F/m₀·h = ½v₀² + g z₀. Null if it cannot stop. */
export function formulaIgnition(veh: Vehicle1D, throttle: number, start = START_1D): number | null {
  const fm = (throttle * veh.fMax) / veh.m0;
  if (fm <= G) return null;
  const h = (start.v * start.v + 2 * G * start.z) / (2 * fm);
  return h <= start.z ? h : null;
}

/** Speed (m/s, positive) after free fall from the start to altitude h. */
export function freeFallSpeed(h: number, start = START_1D): number {
  return Math.sqrt(Math.max(0, start.v * start.v + 2 * G * (start.z - h)));
}

/** The lesson's form: h = v² / (2 (F/m − g)). */
export const ignitionFromSpeed = (v: number, fOverM: number) => (v * v) / (2 * (fOverM - G));

export type Outcome1D = "soft" | "crash" | "stopped-high" | "dry";

export interface RuleRun {
  t: number[];
  z: number[];
  v: number[];
  /** Ignition time, s (NaN if never lit). */
  tIgn: number;
  outcome: Outcome1D;
  /** Touchdown speed, m/s (positive). */
  vTouch: number;
  /** Altitude where the velocity reached zero (engine cut), m, or 0. */
  zStop: number;
  /** Propellant burned, kg. */
  prop: number;
  /** Burn duration, s. */
  tBurn: number;
}

/**
 * Fall from the start, light at hIgn at constant throttle, cut the engine when the
 * vertical velocity reaches zero. Records the trajectory every ~0.1 s.
 */
export function flyRule(veh: Vehicle1D, hIgn: number, throttle: number, deplete: boolean, start = START_1D): RuleRun {
  const run: RuleRun = { t: [], z: [], v: [], tIgn: NaN, outcome: "crash", vTouch: 0, zStop: 0, prop: 0, tBurn: 0 };
  const rec = (s: State1D) => {
    run.t.push(s.t);
    run.z.push(s.z);
    run.v.push(s.v);
  };
  let s: State1D = { t: 0, z: start.z, v: start.v, m: veh.m0 };
  rec(s);
  // free fall to the ignition altitude, analytically
  const h = Math.min(Math.max(hIgn, 0), start.z);
  const vIgn = -freeFallSpeed(h, start);
  const tIgn = (start.v - vIgn) / G;
  for (let k = 1; k <= 20; k++) {
    const t = (tIgn * k) / 20;
    rec({ t, z: start.z + start.v * t - 0.5 * G * t * t, v: start.v - G * t, m: veh.m0 });
  }
  s = { t: tIgn, z: h, v: vIgn, m: veh.m0 };
  if (h <= 0) {
    run.vTouch = -vIgn;
    run.outcome = "crash";
    return run;
  }
  run.tIgn = tIgn;
  const dt = 0.01;
  let lit = true;
  for (let i = 0; i < 20_000; i++) {
    const thr = lit ? throttle : 0;
    const n = step1D(veh, s, thr, dt, deplete);
    if (lit && n.m <= veh.dry + 1e-9 && thr > 0) {
      lit = false;
      run.outcome = "dry";
    }
    if (lit && n.v >= 0) {
      // velocity crosses zero inside the step: cut there
      const f = (0 - s.v) / (n.v - s.v);
      const zc = s.z + f * (n.z - s.z);
      if (zc > 0 || s.z > 0) {
        run.zStop = Math.max(0, zc);
        run.tBurn = s.t + f * dt - tIgn;
        run.prop = veh.m0 - (s.m + f * (n.m - s.m));
        rec({ t: s.t + f * dt, z: run.zStop, v: 0, m: 0 });
        if (run.zStop <= 0.05) {
          run.vTouch = 0;
          run.outcome = "soft";
          return run;
        }
        // free fall from the stop height
        const tf = Math.sqrt((2 * run.zStop) / G);
        const t0 = s.t + f * dt;
        for (let k = 1; k <= 10; k++) {
          const tt = (tf * k) / 10;
          rec({ t: t0 + tt, z: run.zStop - 0.5 * G * tt * tt, v: -G * tt, m: 0 });
        }
        run.vTouch = G * tf;
        run.outcome = run.vTouch <= SOFT_1D ? "soft" : "stopped-high";
        return run;
      }
    }
    if (n.z <= 0) {
      const f = s.z / (s.z - n.z);
      const vt = s.v + f * (n.v - s.v);
      run.vTouch = -vt;
      if (lit) {
        run.tBurn = s.t + f * dt - tIgn;
        run.prop = veh.m0 - (s.m + f * (n.m - s.m));
      }
      rec({ t: s.t + f * dt, z: 0, v: vt, m: 0 });
      // tanks that empty in the last meter still make a landing, if the touchdown is slow enough (as in stage 1)
      if (run.vTouch <= SOFT_1D) run.outcome = "soft";
      else if (run.outcome !== "dry") run.outcome = "crash";
      return run;
    }
    if (!lit && run.tBurn === 0) {
      run.tBurn = n.t - tIgn;
      run.prop = veh.m0 - veh.dry;
    }
    s = n;
    if (i % 10 === 9) rec(s);
  }
  return run;
}

/** Signed miss of a rule landing: + stop height (m) if it stopped high, − touchdown speed (m/s) if it hit. */
function ruleMiss(veh: Vehicle1D, h: number, throttle: number, deplete: boolean): number {
  const r = flyRule(veh, h, throttle, deplete);
  if (r.zStop > 0) return r.zStop;
  return -r.vTouch;
}

/** Ignition altitude that brings the vehicle to rest exactly at the ground, by bisection on the simulation. */
export function correctedIgnition(veh: Vehicle1D, throttle: number, deplete = true): number | null {
  let lo = 0;
  let hi = START_1D.z;
  if (ruleMiss(veh, hi, throttle, deplete) < 0) return null; // cannot stop even lighting at the start
  for (let i = 0; i < 60; i++) {
    const mid = 0.5 * (lo + hi);
    if (ruleMiss(veh, mid, throttle, deplete) > 0) hi = mid;
    else lo = mid;
  }
  return 0.5 * (lo + hi);
}

// ───────────────────────────── 2-D: polynomial guidance ─────────────────────────────

export interface Start2D {
  x: number;
  z: number;
  vx: number;
  vz: number;
}

/** Default divert: 200 m off the pad, 400 m up, drifting away at 15 m/s, descending at 25 m/s. */
export const START_2D: Start2D = { x: -200, z: 400, vx: -15, vz: -25 };

export const START_PRESETS = [
  { id: "gentle", label: "Gentle", s: { x: -80, z: 300, vx: 0, vz: -15 } },
  { id: "divert", label: "Divert", s: START_2D },
  { id: "late", label: "Late divert", s: { x: -150, z: 250, vx: -25, vz: -30 } },
] as const satisfies readonly { id: string; label: string; s: Start2D }[];
export type PresetId = (typeof START_PRESETS)[number]["id"];
export const preset = (id: string): Start2D => START_PRESETS.find((p) => p.id === id)?.s ?? START_2D;

/**
 * Constant-jerk (E-guidance) acceleration command toward r_t = 0, v_t = 0:
 * a = 6 (r_t − r)/t_go² − (4 v + 2 v_t)/t_go − g. Returns the commanded thrust acceleration.
 */
/** Floor on t_go in the law's gains, s. */
export const TGO_MIN = 0.3;

export function polyCommand(x: number, z: number, vx: number, vz: number, tgo: number): [number, number] {
  const ax = (-6 * x) / (tgo * tgo) - (4 * vx) / tgo;
  const az = (-6 * z) / (tgo * tgo) - (4 * vz) / tgo + G;
  return [ax, az];
}

/**
 * Clip a thrust-acceleration command to what the engine can do: magnitude within the
 * throttle range, direction within the tilt cone about vertical. Returns the achieved
 * thrust acceleration and flags.
 */
export function clipThrust(veh: Vehicle2D, m: number, ax: number, az: number) {
  const want = Math.hypot(ax, az);
  const tilt = Math.atan2(Math.abs(ax), az); // 0 = straight up, > 90° = pointing down
  let th = Math.min(tilt, veh.tiltMax);
  const tiltSat = tilt > veh.tiltMax + 1e-9;
  const fWant = want * m;
  const f = Math.min(veh.fMax, Math.max(veh.minThrottle * veh.fMax, fWant));
  const hi = fWant > veh.fMax * (1 + 1e-9);
  const lo = fWant < veh.minThrottle * veh.fMax * (1 - 1e-9);
  if (want < 1e-12) th = 0;
  const sx = Math.sign(ax) || 0;
  return { ax: ((f * Math.sin(th)) / m) * sx, az: (f * Math.cos(th)) / m, f, tilt, hi, lo, tiltSat, throttleCmd: fWant / veh.fMax };
}

export interface GuidanceRun {
  t: number[];
  x: number[];
  z: number[];
  vx: number[];
  vz: number[];
  /** Achieved throttle fraction. */
  throttle: number[];
  /** What the law asked for (may be < 40 % or > 100 %). */
  throttleCmd: number[];
  /** Achieved tilt, degrees (signed: + toward +x). */
  tilt: number[];
  /** Commanded tilt, degrees from vertical (signed like `tilt`; > 90° means the law wants thrust pointing down). */
  tiltCmd: number[];
  /** Any limit active at this sample. */
  sat: boolean[];
  /** Thrust x/z components (N), for drawing arrows. */
  fx: number[];
  fz: number[];
  prop: number;
  /** Fraction of the flight time spent saturated. */
  satFrac: number;
  touched: boolean;
  /** Touchdown or final state. */
  xEnd: number;
  zEnd: number;
  vxEnd: number;
  vzEnd: number;
  tiltEnd: number;
  tEnd: number;
}

/**
 * Fly the polynomial law with t_go = T − t. With `clip` the engine limits apply and
 * the command is recomputed from the actual state every step (closed loop).
 * In the last TGO_MIN seconds the gains stop growing (t_go is floored), and at t = T
 * the engine shuts down: the plan said the vehicle would be on the ground by then.
 */
export function flyGuidance(veh: Vehicle2D, s0: Start2D, T: number, clip = true, dt = 0.02): GuidanceRun {
  const run: GuidanceRun = {
    t: [], x: [], z: [], vx: [], vz: [], throttle: [], throttleCmd: [], tilt: [], tiltCmd: [], sat: [], fx: [], fz: [],
    prop: 0, satFrac: 0, touched: false, xEnd: s0.x, zEnd: s0.z, vxEnd: s0.vx, vzEnd: s0.vz, tiltEnd: 0, tEnd: 0,
  };
  const vex = ve(veh);
  let { x, z, vx, vz } = s0;
  let m = veh.m0;
  let satT = 0;
  const tEndMax = T + 30;
  const nMax = Math.ceil(tEndMax / dt);
  let t = 0;
  for (let i = 0; i <= nMax; i++) {
    t = i * dt;
    const tgo = T - t;
    const cmd = polyCommand(x, z, vx, vz, Math.max(tgo, clip ? TGO_MIN : dt));
    let ax = cmd[0];
    let az = cmd[1];
    let f = Math.hypot(ax, az) * m;
    let sat = false;
    const c = clipThrust(veh, m, ax, az);
    if (clip) {
      ax = c.ax;
      az = c.az;
      f = c.f;
      sat = c.hi || c.lo || c.tiltSat;
    }
    if (m <= veh.dry || tgo <= 1e-9) {
      // out of propellant, or the plan's time is up: the engine shuts down
      ax = 0;
      az = 0;
      f = 0;
    }
    if (i % 5 === 0 || i === nMax) {
      run.t.push(t);
      run.x.push(x);
      run.z.push(z);
      run.vx.push(vx);
      run.vz.push(vz);
      run.throttle.push(f / veh.fMax);
      run.throttleCmd.push(c.throttleCmd);
      run.tilt.push((Math.atan2(ax, az) * 180) / Math.PI);
      run.tiltCmd.push(((Math.sign(cmd[0]) || 1) * c.tilt * 180) / Math.PI);
      run.sat.push(sat);
      run.fx.push(ax * m);
      run.fz.push(az * m);
    }
    if (!clip && tgo <= 1e-9) break;
    if (sat && tgo > 0) satT += dt;
    // constant thrust acceleration over the step (mass change within a step is negligible)
    const azn = az - G;
    const xn = x + vx * dt + 0.5 * ax * dt * dt;
    const zn = z + vz * dt + 0.5 * azn * dt * dt;
    const vxn = vx + ax * dt;
    const vzn = vz + azn * dt;
    const dm = (f / vex) * dt;
    if (clip && zn <= 0) {
      const fr = z / (z - zn);
      x += fr * (xn - x);
      vx += fr * (vxn - vx);
      vz += fr * (vzn - vz);
      z = 0;
      m -= fr * dm;
      run.prop += fr * dm;
      t += fr * dt;
      run.touched = true;
      run.t.push(t);
      run.x.push(x);
      run.z.push(0);
      run.vx.push(vx);
      run.vz.push(vz);
      run.throttle.push(f / veh.fMax);
      run.throttleCmd.push(c.throttleCmd);
      run.tilt.push((Math.atan2(ax, az) * 180) / Math.PI);
      run.tiltCmd.push(((Math.sign(cmd[0]) || 1) * c.tilt * 180) / Math.PI);
      run.sat.push(sat);
      run.fx.push(ax * m);
      run.fz.push(az * m);
      if (f > 0) run.tiltEnd = Math.abs(Math.atan2(ax, az) * 180) / Math.PI;
      break;
    }
    x = xn;
    z = zn;
    vx = vxn;
    vz = vzn;
    m -= dm;
    run.prop += dm;
    if (f > 0) run.tiltEnd = Math.abs(Math.atan2(ax, az) * 180) / Math.PI;
  }
  if (!clip) run.touched = true;
  run.xEnd = x;
  run.zEnd = z;
  run.vxEnd = vx;
  run.vzEnd = vz;
  run.tEnd = t;
  run.satFrac = t > 0 ? satT / t : 0;
  return run;
}

/** Landing criteria for the 2-D stages: within 3 m of the pad at under 2 m/s. */
export const LAND_2D = { miss: 3, speed: 2 };

export function landed2D(r: { touched: boolean; xEnd: number; vxEnd: number; vzEnd: number }): boolean {
  return r.touched && Math.abs(r.xEnd) <= LAND_2D.miss && Math.hypot(r.vxEnd, r.vzEnd) <= LAND_2D.speed;
}

/** The cheapest successful polynomial-guidance landing from a start, scanning t_go in 0.5 s steps. */
export function bestGuidance(veh: Vehicle2D, s0: Start2D, lo = 6, hi = 45): { T: number; prop: number } | null {
  let best: { T: number; prop: number } | null = null;
  for (let T = lo; T <= hi + 1e-9; T += 0.5) {
    const r = flyGuidance(veh, s0, T, true, 0.04);
    if (landed2D(r) && (!best || r.prop < best.prop)) best = { T, prop: r.prop };
  }
  return best;
}

// ───────────────────────────── stage 4 reference rollout ─────────────────────────────

/**
 * The optimiser's dynamics, in plain TypeScript (float64) as a step loop. Thrust is held
 * constant over each of the N intervals of length dt = tf/N (zero-order hold): throttle u[k]
 * ∈ [0.4, 1] and tilt θ[k] from vertical. Within an interval the acceleration is taken
 * at the interval's starting mass, so position and velocity update exactly for that
 * constant acceleration. Returns the knot states (N+1 of each) and the mass.
 */
export function rolloutTS(veh: Vehicle2D, s0: Start2D, u: ArrayLike<number>, th: ArrayLike<number>, tf: number) {
  const N = u.length;
  const dt = tf / N;
  const vex = ve(veh);
  const xs = [s0.x];
  const zs = [s0.z];
  const vxs = [s0.vx];
  const vzs = [s0.vz];
  const ms = [veh.m0];
  let { x, z, vx, vz } = s0;
  let m = veh.m0;
  for (let k = 0; k < N; k++) {
    const F = u[k]! * veh.fMax;
    const ax = (F * Math.sin(th[k]!)) / m;
    const az = (F * Math.cos(th[k]!)) / m - G;
    x += vx * dt + 0.5 * ax * dt * dt;
    z += vz * dt + 0.5 * az * dt * dt;
    vx += ax * dt;
    vz += az * dt;
    m -= (F / vex) * dt;
    xs.push(x);
    zs.push(z);
    vxs.push(vx);
    vzs.push(vz);
    ms.push(m);
  }
  return { x: xs, z: zs, vx: vxs, vz: vzs, m: ms, prop: veh.m0 - m, dt };
}

/** Fine-step RK4 of the same zero-order-hold profile with continuous mass loss, to bound the discretisation error. */
export function rolloutRK4(veh: Vehicle2D, s0: Start2D, u: ArrayLike<number>, th: ArrayLike<number>, tf: number, sub = 20) {
  const N = u.length;
  const dt = tf / N / sub;
  const vex = ve(veh);
  let y = [s0.x, s0.z, s0.vx, s0.vz, veh.m0];
  for (let k = 0; k < N; k++) {
    const F = u[k]! * veh.fMax;
    const s = Math.sin(th[k]!);
    const c = Math.cos(th[k]!);
    const f = (q: number[]) => [q[2]!, q[3]!, (F * s) / q[4]!, (F * c) / q[4]! - G, -F / vex];
    for (let j = 0; j < sub; j++) {
      const k1 = f(y);
      const k2 = f(y.map((v, i) => v + 0.5 * dt * k1[i]!));
      const k3 = f(y.map((v, i) => v + 0.5 * dt * k2[i]!));
      const k4 = f(y.map((v, i) => v + dt * k3[i]!));
      y = y.map((v, i) => v + (dt / 6) * (k1[i]! + 2 * k2[i]! + 2 * k3[i]! + k4[i]!));
    }
  }
  return { x: y[0]!, z: y[1]!, vx: y[2]!, vz: y[3]!, m: y[4]! };
}
