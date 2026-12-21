/**
 * Planar point-mass ascent of a two-stage, Falcon-9-like rocket over a round,
 * non-rotating Earth. Pure TypeScript; used by the ascent lab and its tests.
 *
 * Frame: Earth's centre at the origin, launch site at (0, R). Downrange is the
 * direction of the local "east" unit vector ê = (r̂_y, −r̂_x), so the vehicle
 * moves clockwise in the drawing plane.
 *
 * The state carries five extra accumulators, the Δv ledger. Along the path
 *   dv/dt = (F/m)·cos α − D/m − g·sin γ
 * and F = throttle·F_vac − p·A_e, so
 *   Δv_ideal = ∫ throttle·F_vac/m dt = v_e,vac · ln(m₀/m_f)   (rocket equation)
 *   final speed = ideal − back-pressure − steering − drag − gravity.
 */
import { atmosphere, DEG, G0, MU_EARTH, R_EARTH } from "../lib/math";

// ───────────────────────────── vehicle ─────────────────────────────

export const VEHICLE = {
  s1: {
    prop: 411_000,
    dry: 25_600,
    /** Vacuum thrust, N (9 × 914 kN). */
    fVac: 9 * 914e3,
    /** Sea-level thrust, N. */
    fSl: 7_607e3,
    ispVac: 311,
    ispSl: 282,
  },
  s2: { prop: 107_500, dry: 4_000, fVac: 981e3, ispVac: 348 },
  /** Reference area for drag, m² (3.66 m diameter). */
  area: Math.PI * 1.83 * 1.83,
  /** Unpowered gap between MECO and second-stage ignition, s. */
  coast: 3,
} as const;

export const VE1 = VEHICLE.s1.ispVac * G0;
export const VE2 = VEHICLE.s2.ispVac * G0;
export const MDOT1 = VEHICLE.s1.fVac / VE1;
export const MDOT2 = VEHICLE.s2.fVac / VE2;
/** Effective nozzle exit area of stage 1: F_sl = F_vac − p₀·A_e. */
export const AE1 = (VEHICLE.s1.fVac - VEHICLE.s1.fSl) / 101_325;
/** Duration of the pitch-kick ramp, s. */
export const KICK_RAMP = 4;
/** Lowest throttle setting of the first stage (Merlin ≈ 40 %; we stop at 60 %). */
export const MIN_THROTTLE = 0.6;
/** Dynamic pressure the Max-Q throttle-down aims to stay under, Pa. */
export const Q_LIMIT = 28_000;
/** Second-stage cut-off: when the orbit's semi-major axis reaches R + this. */
export const TARGET_ALT = 400e3;
export const TARGET_A = R_EARTH + TARGET_ALT;
export const TARGET_ENERGY = -MU_EARTH / (2 * TARGET_A);
/** Perigee needed to call it an orbit, m. */
export const ORBIT_PERIGEE = 150e3;
/** "Reached space": this height, the Kármán line, m. */
export const SPACE_APOGEE = 100e3;
/** Total losses (gravity + drag + steering + back-pressure) for the low-losses goal, m/s. */
export const LOW_LOSS_TARGET = 1_600;
/** Payload needed for the low-losses goal to count, kg. */
export const LOW_LOSS_MIN_PAYLOAD = 15_000;

// ───────────────────────────── air and drag ─────────────────────────────

/** Knots of the tabulated standard atmosphere (built once from lib `atmosphere`). */
export const ATM_STEP = 8000;
export const ATM_KNOTS = Array.from({ length: 12 }, (_, i) => i * ATM_STEP); // 0 … 88 km
const atmAt = ATM_KNOTS.map((h) => atmosphere(h));
/** ln ρ, ln p and speed of sound at the knots; interpolated linearly (ln → exponential between knots). */
export const ATM_LNRHO = atmAt.map((a) => Math.log(a.rho));
export const ATM_LNP = atmAt.map((a) => Math.log(a.p));
export const ATM_A = atmAt.map((a) => a.a);

/** Piecewise-linear interpolation on the knots, extrapolated with the last slope above (and clamped below). */
export function interpKnots(knots: readonly number[], vals: readonly number[], x: number): number {
  const n = knots.length;
  if (x <= knots[0]!) return vals[0]!;
  let i = Math.min(n - 2, Math.floor((x - knots[0]!) / (knots[1]! - knots[0]!)));
  if (i < 0) i = 0;
  const x0 = knots[i]!;
  const x1 = knots[i + 1]!;
  const f = (x - x0) / (x1 - x0);
  return vals[i]! + f * (vals[i + 1]! - vals[i]!);
}

export function air(h: number): { rho: number; p: number; a: number } {
  const a = Math.max(180, interpKnots(ATM_KNOTS, ATM_A, Math.min(h, 88_000)));
  return { rho: Math.exp(interpKnots(ATM_KNOTS, ATM_LNRHO, h)), p: Math.exp(interpKnots(ATM_KNOTS, ATM_LNP, h)), a };
}

/** Drag coefficient against Mach number: flat subsonic, a transonic hump, a slow supersonic decline. */
export const CD_MACH = [0, 0.6, 0.9, 1.1, 1.3, 2, 3, 5, 10] as const;
export const CD_VALS = [0.3, 0.3, 0.42, 0.55, 0.52, 0.4, 0.32, 0.25, 0.22] as const;

export function dragCoefficient(mach: number): number {
  const M = Math.min(Math.max(mach, 0), 10);
  for (let i = 0; i < CD_MACH.length - 1; i++) {
    if (M <= CD_MACH[i + 1]!) {
      const f = (M - CD_MACH[i]!) / (CD_MACH[i + 1]! - CD_MACH[i]!);
      return CD_VALS[i]! + f * (CD_VALS[i + 1]! - CD_VALS[i]!);
    }
  }
  return CD_VALS[CD_VALS.length - 1]!;
}

// ───────────────────────────── controls ─────────────────────────────

export interface AscentParams {
  /** Vertical-rise time before the pitch kick, s. */
  tVertical: number;
  /** Pitch-kick angle from vertical, degrees. */
  kick: number;
  /** Upper-stage pitch above the horizon at ignition, degrees (linear-tangent law). */
  pitch2: number;
  /** Time after upper-stage ignition at which the commanded pitch reaches the horizon, s. */
  levelTime: number;
  /** Payload mass, kg. */
  payload: number;
  /** Throttle stage 1 down to keep dynamic pressure near Q_LIMIT. */
  throttleQ: boolean;
}

export const DEFAULT_PARAMS: AscentParams = {
  tVertical: 10,
  kick: 2,
  pitch2: 28,
  levelTime: 300,
  payload: 15_000,
  throttleQ: false,
};

/** Physics switches, for tests of limiting cases. */
export interface PhysicsOptions {
  gravity?: boolean;
  drag?: boolean;
  /** Use vacuum thrust everywhere (no back-pressure loss). */
  backPressure?: boolean;
  dt?: number;
  /** Fly straight up the whole way (no kick, no steering). */
  vertical?: boolean;
  /** Stop after stage 1 (no stage 2). */
  firstStageOnly?: boolean;
  /** Uniform gravity g₀ (pointing to the centre) instead of μ/r². */
  flatGravity?: boolean;
  /** Cut stage 2 off at the target orbital energy (default true); false burns to depletion. */
  cutoff?: boolean;
}

// ───────────────────────────── dynamics ─────────────────────────────

/** State layout. */
export const IX = { x: 0, y: 1, vx: 2, vy: 3, p1: 4, p2: 5, cs: 6, tau: 7, ideal: 8, press: 9, grav: 10, drag: 11, steer: 12 } as const;
export const NSTATE = 13;

export interface Lock {
  phase: 1 | 2 | 3;
  burn2: boolean;
}

export interface Forces {
  deriv: number[];
  h: number;
  v: number;
  /** Flight-path angle above the local horizontal, rad. */
  gamma: number;
  /** Commanded thrust direction above the local horizontal, rad. */
  pitch: number;
  q: number;
  mach: number;
  /** Sensed acceleration in g (thrust + drag only). */
  gload: number;
  mass: number;
  throttle: number;
  thrust: number;
  phase: 1 | 2 | 3; // stage 1 · coast · stage 2
  burn2: boolean;
}

export function vehicleMass(s: readonly number[], payload: number, stage1Attached = s[IX.p1]! > 0): number {
  const attached = stage1Attached ? VEHICLE.s1.dry + s[IX.p1]! : 0;
  return payload + VEHICLE.s2.dry + Math.max(0, s[IX.p2]!) + attached;
}

/**
 * Forces and state derivative. `lock` fixes the flight phase for all the
 * Runge–Kutta stages of one step (steps are cut to end exactly on events), so
 * the last stage of the MECO step still sees the first stage burning.
 */
export function forces(t: number, s: readonly number[], P: AscentParams, opt: PhysicsOptions = {}, lock?: Lock): Forces {
  const x = s[IX.x]!;
  const y = s[IX.y]!;
  const vx = s[IX.vx]!;
  const vy = s[IX.vy]!;
  const r = Math.hypot(x, y);
  const rx = x / r;
  const ry = y / r;
  const ex = ry;
  const ey = -rx;
  const v = Math.hypot(vx, vy);
  const vr = vx * rx + vy * ry; // radial (up) component
  const ve = vx * ex + vy * ey; // downrange component
  const ux = v > 1e-6 ? vx / v : rx;
  const uy = v > 1e-6 ? vy / v : ry;
  const h = r - R_EARTH;
  const gamma = v > 1e-6 ? Math.atan2(vr, ve) : Math.PI / 2;

  const phase: 1 | 2 | 3 = lock?.phase ?? (s[IX.p1]! > 0 ? 1 : s[IX.cs]! < VEHICLE.coast ? 2 : 3);
  const burn2 = lock ? lock.burn2 : phase === 3 && s[IX.p2]! > 0 && !opt.firstStageOnly;

  const atm = air(h);
  const rho = opt.drag === false ? 0 : atm.rho;
  const p = opt.backPressure === false ? 0 : atm.p;
  const q = 0.5 * rho * v * v;
  const mach = v / atm.a;
  const D = q * VEHICLE.area * dragCoefficient(mach);
  const m = vehicleMass(s, P.payload, phase === 1);

  // Steering: angle ψ of the thrust from the local vertical.
  let psi: number;
  if (phase === 3) {
    const tau = s[IX.tau]!;
    const t0 = Math.tan(P.pitch2 * DEG);
    const th = Math.atan(t0 * (1 - tau / Math.max(1, P.levelTime)));
    psi = Math.PI / 2 - Math.max(-30 * DEG, th);
  } else if (opt.vertical || t < P.tVertical) {
    psi = 0;
  } else {
    const ramp = P.kick * DEG * Math.min(1, (t - P.tVertical) / KICK_RAMP);
    const psiV = v > 1e-6 ? Math.atan2(ve, vr) : 0;
    psi = Math.max(ramp, psiV);
  }
  if (opt.vertical && phase === 3) psi = 0;
  const dx = Math.cos(psi) * rx + Math.sin(psi) * ex;
  const dy = Math.cos(psi) * ry + Math.sin(psi) * ey;

  let throttle = 0;
  let F = 0;
  let fIdeal = 0;
  let mdot1 = 0;
  let mdot2 = 0;
  if (phase === 1) {
    throttle = P.throttleQ ? Math.min(1, Math.max(MIN_THROTTLE, Q_LIMIT / Math.max(q, 1))) : 1;
    fIdeal = throttle * VEHICLE.s1.fVac;
    F = fIdeal - p * AE1;
    mdot1 = throttle * MDOT1;
  } else if (burn2) {
    throttle = 1;
    fIdeal = VEHICLE.s2.fVac;
    F = fIdeal;
    mdot2 = MDOT2;
  }
  const g = opt.gravity === false ? 0 : opt.flatGravity ? G0 : MU_EARTH / (r * r);
  const ax = (F * dx - D * ux) / m - g * rx;
  const ay = (F * dy - D * uy) / m - g * ry;
  const cosA = dx * ux + dy * uy;
  const sinG = rx * ux + ry * uy;

  const deriv = new Array<number>(NSTATE).fill(0);
  deriv[IX.x] = vx;
  deriv[IX.y] = vy;
  deriv[IX.vx] = ax;
  deriv[IX.vy] = ay;
  deriv[IX.p1] = -mdot1;
  deriv[IX.p2] = -mdot2;
  deriv[IX.cs] = phase === 1 ? 0 : 1;
  deriv[IX.tau] = phase === 3 ? 1 : 0;
  deriv[IX.ideal] = fIdeal / m;
  deriv[IX.press] = (fIdeal - F) / m;
  deriv[IX.grav] = g * sinG;
  deriv[IX.drag] = D / m;
  deriv[IX.steer] = (F / m) * (1 - cosA);

  const sx = F * dx - D * ux;
  const sy = F * dy - D * uy;
  return {
    deriv,
    h,
    v,
    gamma,
    pitch: Math.PI / 2 - psi,
    q,
    mach,
    gload: Math.hypot(sx, sy) / m / G0,
    mass: m,
    throttle,
    thrust: F,
    phase,
    burn2,
  };
}

function rk4Step(t: number, s: number[], dt: number, P: AscentParams, opt: PhysicsOptions, lock: Lock): number[] {
  const f = (tt: number, yy: number[]) => forces(tt, yy, P, opt, lock).deriv;
  const n = s.length;
  const k1 = f(t, s);
  const y2 = s.map((v, i) => v + 0.5 * dt * k1[i]!);
  const k2 = f(t + 0.5 * dt, y2);
  const y3 = s.map((v, i) => v + 0.5 * dt * k2[i]!);
  const k3 = f(t + 0.5 * dt, y3);
  const y4 = s.map((v, i) => v + dt * k3[i]!);
  const k4 = f(t + dt, y4);
  const out = new Array<number>(n);
  for (let i = 0; i < n; i++) out[i] = s[i]! + (dt / 6) * (k1[i]! + 2 * k2[i]! + 2 * k3[i]! + k4[i]!);
  return out;
}

// ───────────────────────────── orbit ─────────────────────────────

export interface OrbitInfo {
  /** Specific energy, J/kg. */
  energy: number;
  a: number;
  e: number;
  /** Perigee / apogee radius, m (apogee Infinity if unbound). */
  rp: number;
  ra: number;
  /** Argument of perigee in the drawing frame, rad. */
  argp: number;
}

export function orbitOf(x: number, y: number, vx: number, vy: number): OrbitInfo {
  const r = Math.hypot(x, y);
  const v2 = vx * vx + vy * vy;
  const energy = v2 / 2 - MU_EARTH / r;
  const hAng = x * vy - y * vx;
  const a = -MU_EARTH / (2 * energy);
  const e = Math.sqrt(Math.max(0, 1 + (2 * energy * hAng * hAng) / (MU_EARTH * MU_EARTH)));
  // eccentricity vector
  const rv = x * vx + y * vy;
  const exv = ((v2 - MU_EARTH / r) * x - rv * vx) / MU_EARTH;
  const eyv = ((v2 - MU_EARTH / r) * y - rv * vy) / MU_EARTH;
  const argp = Math.atan2(eyv, exv);
  const rp = (hAng * hAng) / MU_EARTH / (1 + e);
  const ra = energy < 0 && e < 1 ? a * (1 + e) : Infinity;
  return { energy, a, e, rp, ra, argp };
}

// ───────────────────────────── flight ─────────────────────────────

export interface Sample {
  t: number;
  x: number;
  y: number;
  h: number;
  /** Downrange distance along the surface, m. */
  range: number;
  v: number;
  gamma: number;
  pitch: number;
  q: number;
  gload: number;
  mass: number;
  phase: 1 | 2 | 3;
}

export interface FlightEvent {
  key: "maxq" | "meco" | "ignition" | "seco" | "burnout" | "crash";
  label: string;
  t: number;
}

export interface Ledger {
  ideal: number;
  press: number;
  grav: number;
  drag: number;
  steer: number;
  /** Speed change over the phase (= ideal − losses). */
  gain: number;
}

export interface Flight {
  samples: Sample[];
  events: FlightEvent[];
  /** Per stage (stage-2 column includes the coast before ignition) and total. */
  ledger: { s1: Ledger; s2: Ledger; total: Ledger };
  orbit: OrbitInfo;
  /** Perigee / apogee altitude, m (apogee Infinity if escaping). */
  perigee: number;
  apogee: number;
  finalSpeed: number;
  /** How the flight ended. */
  end: "seco" | "burnout" | "crash" | "timeout";
  /** Second-stage propellant left at cut-off, kg. */
  propLeft: number;
  /** Δv that leftover propellant could still give, m/s. */
  marginDv: number;
  maxQ: number;
  maxG: number;
  tEnd: number;
  /** The flight passes 100 km: before it ends, or on the coast that follows. */
  reachedSpace: boolean;
  inOrbit: boolean;
  totalLoss: number;
}

const ledgerFrom = (a: readonly number[], b: readonly number[], v0: number, v1: number): Ledger => ({
  ideal: b[IX.ideal]! - a[IX.ideal]!,
  press: b[IX.press]! - a[IX.press]!,
  grav: b[IX.grav]! - a[IX.grav]!,
  drag: b[IX.drag]! - a[IX.drag]!,
  steer: b[IX.steer]! - a[IX.steer]!,
  gain: v1 - v0,
});

export function initialState(P: AscentParams, opt: PhysicsOptions = {}): number[] {
  const s = new Array<number>(NSTATE).fill(0);
  s[IX.y] = R_EARTH;
  s[IX.p1] = VEHICLE.s1.prop;
  s[IX.p2] = opt.firstStageOnly ? 0 : VEHICLE.s2.prop;
  return s;
}

const energyOf = (s: readonly number[]) => (s[IX.vx]! ** 2 + s[IX.vy]! ** 2) / 2 - MU_EARTH / Math.hypot(s[IX.x]!, s[IX.y]!);

/** Fly one ascent from the pad to cut-off. */
export function simulate(P: AscentParams, opt: PhysicsOptions = {}): Flight {
  const dt = opt.dt ?? 0.5;
  let s = initialState(P, opt);
  let t = 0;
  const samples: Sample[] = [];
  const events: FlightEvent[] = [];
  let sMeco: number[] | null = null;
  let maxQ = 0;
  let tMaxQ = 0;
  let maxG = 0;
  let end: Flight["end"] = "timeout";

  const record = () => {
    const f = forces(t, s, P, opt);
    const ang = Math.atan2(s[IX.x]!, s[IX.y]!);
    samples.push({ t, x: s[IX.x]!, y: s[IX.y]!, h: f.h, range: ang * R_EARTH, v: f.v, gamma: f.gamma, pitch: f.pitch, q: f.q, gload: f.gload, mass: f.mass, phase: f.phase });
    if (f.q > maxQ) {
      maxQ = f.q;
      tMaxQ = t;
    }
    if (f.gload > maxG) maxG = f.gload;
    return f;
  };
  record();

  for (let iter = 0; iter < 20_000; iter++) {
    const f0 = forces(t, s, P, opt);
    let h = dt;
    // Land exactly on the time-based switches.
    if (f0.phase === 1 && !opt.vertical) {
      for (const tb of [P.tVertical, P.tVertical + KICK_RAMP]) if (t < tb - 1e-9 && t + h > tb) h = tb - t;
    }
    // ... and on the propellant / coast events.
    if (f0.phase === 1) {
      const rate = -f0.deriv[IX.p1]!;
      if (s[IX.p1]! - rate * h <= 0) h = s[IX.p1]! / rate;
    } else if (f0.phase === 2) {
      h = Math.min(h, VEHICLE.coast - s[IX.cs]!);
    } else if (f0.phase === 3 && s[IX.p2]! > 0) {
      if (s[IX.p2]! - MDOT2 * h <= 0) h = s[IX.p2]! / MDOT2;
    }
    h = Math.max(h, 1e-6);
    let next = rk4Step(t, s, h, P, opt, f0);

    // Second-stage cut-off on orbital energy: secant search for the crossing.
    if (f0.phase === 3 && opt.cutoff !== false && energyOf(next) >= TARGET_ENERGY) {
      let lo = 0;
      let hi = h;
      let eLo = energyOf(s);
      let eHi = energyOf(next);
      for (let k = 0; k < 6; k++) {
        const tryH = lo + ((TARGET_ENERGY - eLo) / (eHi - eLo)) * (hi - lo);
        const trial = rk4Step(t, s, tryH, P, opt, f0);
        const e = energyOf(trial);
        next = trial;
        h = tryH;
        if (Math.abs(e - TARGET_ENERGY) < 1) break;
        if (e < TARGET_ENERGY) {
          lo = tryH;
          eLo = e;
        } else {
          hi = tryH;
          eHi = e;
        }
      }
      s = next;
      t += h;
      record();
      end = "seco";
      events.push({ key: "seco", label: "SECO", t });
      break;
    }

    s = next;
    t += h;
    if (f0.phase === 1 && s[IX.p1]! < 1e-3) {
      s[IX.p1] = 0;
      sMeco = s.slice();
      events.push({ key: "meco", label: "MECO", t });
    }
    if (f0.phase === 2 && s[IX.cs]! >= VEHICLE.coast - 1e-9) {
      s[IX.cs] = VEHICLE.coast;
      if (!opt.firstStageOnly) events.push({ key: "ignition", label: "Stage 2", t });
    }
    if (f0.phase === 3 && s[IX.p2]! < 1e-3) s[IX.p2] = 0;
    const f = record();
    if (f.h < -1 && t > 1) {
      end = "crash";
      events.push({ key: "crash", label: "Impact", t });
      break;
    }
    const out = (f.phase === 3 && s[IX.p2]! <= 0) || (opt.firstStageOnly && f.phase !== 1);
    if (out) {
      end = "burnout";
      events.push({ key: "burnout", label: opt.firstStageOnly ? "Burnout" : "Stage 2 burnout", t });
      break;
    }
    if (t > 1500) break;
  }
  if (maxQ > 0) events.unshift({ key: "maxq", label: "Max-Q", t: tMaxQ });

  const s0 = initialState(P, opt);
  const vEnd = Math.hypot(s[IX.vx]!, s[IX.vy]!);
  const mid = sMeco ?? s;
  const vMid = Math.hypot(mid[IX.vx]!, mid[IX.vy]!);
  const ledger = { s1: ledgerFrom(s0, mid, 0, vMid), s2: ledgerFrom(mid, s, vMid, vEnd), total: ledgerFrom(s0, s, 0, vEnd) };
  const orbit = orbitOf(s[IX.x]!, s[IX.y]!, s[IX.vx]!, s[IX.vy]!);
  const perigee = orbit.rp - R_EARTH;
  const apogee = orbit.ra - R_EARTH;
  const propLeft = Math.max(0, s[IX.p2]!);
  // The upper stage burns alone, so what it has left is worth its own mass ratio, even if the flight ended on stage 1.
  const mEnd = vehicleMass(s, P.payload, false);
  // Highest point flown, and whether the coast after the last burn still leads up to the apogee.
  const top = samples.reduce((m, p) => Math.max(m, p.h), 0);
  const coasts = end !== "crash" && (samples[samples.length - 1]!.gamma > 0 || perigee > 0);
  const totalLoss = ledger.total.press + ledger.total.grav + ledger.total.drag + ledger.total.steer;
  return {
    samples,
    events,
    ledger,
    orbit,
    perigee,
    apogee,
    finalSpeed: vEnd,
    end,
    propLeft,
    marginDv: VE2 * Math.log(mEnd / (mEnd - propLeft)),
    maxQ,
    maxG,
    tEnd: t,
    reachedSpace: top >= SPACE_APOGEE || (coasts && apogee > SPACE_APOGEE),
    inOrbit: end !== "crash" && perigee >= ORBIT_PERIGEE,
    totalLoss,
  };
}

/** Does this flight earn the low-losses goal? */
export const isLowLoss = (f: Flight, P: AscentParams) => f.inOrbit && P.payload >= LOW_LOSS_MIN_PAYLOAD && f.totalLoss < LOW_LOSS_TARGET;

// ───────────────────────────── optimiser ─────────────────────────────

/** Ranges of the design controls (shared by sliders, sweep and optimiser). */
export const RANGES = {
  tVertical: [4, 30],
  kick: [0, 8],
  pitch2: [-10, 50],
  levelTime: [100, 600],
  payload: [0, 25_000],
} as const;

type Knob = "tVertical" | "kick" | "pitch2" | "levelTime";
const KNOBS: Knob[] = ["tVertical", "kick", "pitch2", "levelTime"];
/** Typical scale of each knob: the optimiser works in units of these. */
const SCALE: Record<Knob, number> = { tVertical: 4, kick: 0.5, pitch2: 5, levelTime: 60 };

/** Objective: total losses, plus a stiff penalty for missing orbit. */
export function ascentCost(f: Flight): number {
  // km below the goal, with a 1 km margin (the optimiser flies at dt = 1 s; perigees agree with dt = 0.5 s to ~0.2 km)
  const short = Math.max(0, ORBIT_PERIGEE + 1e3 - f.perigee) / 1000;
  const notSeco = f.end === "seco" ? 0 : 1;
  return f.totalLoss + 40 * short + 2000 * notSeco;
}

/**
 * Nelder–Mead search over the four steering knobs (payload and throttle stay
 * fixed), minimising total losses while keeping perigee above the orbit goal.
 * Derivative-free: one flight costs about a millisecond, so a few hundred are
 * cheap. A generator, so the caller can spread the work over several frames;
 * each yield is the best design so far.
 */
export function* optimiseAscent(start: AscentParams, maxEvals = 500): Generator<AscentParams, AscentParams> {
  const toP = (z: number[]): AscentParams => {
    const P = { ...start };
    KNOBS.forEach((k, i) => (P[k] = Math.min(RANGES[k][1], Math.max(RANGES[k][0], start[k] + z[i]! * SCALE[k]))));
    return P;
  };
  let evals = 0;
  const cost = (z: number[]) => {
    evals++;
    return ascentCost(simulate(toP(z), { dt: 1 }));
  };
  let best: { z: number[]; c: number } = { z: [0, 0, 0, 0], c: cost([0, 0, 0, 0]) };
  for (let restart = 0; restart < 3 && evals < maxEvals; restart++) {
    const n = KNOBS.length;
    const size = restart === 0 ? 1.5 : 0.6;
    const simplex = [best.z.slice()];
    for (let i = 0; i < n; i++) {
      const z = best.z.slice();
      z[i] = z[i]! + size;
      simplex.push(z);
    }
    let vals = simplex.map((z, i) => (i === 0 ? best.c : cost(z)));
    for (let it = 0; it < 200 && evals < maxEvals; it++) {
      const order = vals.map((_, i) => i).sort((a, b) => vals[a]! - vals[b]!);
      const S = order.map((i) => simplex[i]!);
      vals = order.map((i) => vals[i]!);
      simplex.splice(0, simplex.length, ...S);
      if (vals[0]! < best.c) best = { z: simplex[0]!.slice(), c: vals[0]! };
      if (vals[n]! - vals[0]! < 0.5) break;
      const cen = new Array<number>(n).fill(0);
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) cen[j] = cen[j]! + simplex[i]![j]! / n;
      const along = (t: number) => cen.map((c, j) => c + t * (simplex[n]![j]! - c));
      const xr = along(-1);
      const fr = cost(xr);
      if (fr < vals[0]!) {
        const xe = along(-2);
        const fe = cost(xe);
        if (fe < fr) [simplex[n], vals[n]] = [xe, fe];
        else [simplex[n], vals[n]] = [xr, fr];
      } else if (fr < vals[n - 1]!) {
        [simplex[n], vals[n]] = [xr, fr];
      } else {
        const xc = along(fr < vals[n]! ? -0.5 : 0.5);
        const fc = cost(xc);
        if (fc < Math.min(fr, vals[n]!)) [simplex[n], vals[n]] = [xc, fc];
        else {
          for (let i = 1; i <= n; i++) {
            simplex[i] = simplex[i]!.map((v, j) => simplex[0]![j]! + 0.5 * (v - simplex[0]![j]!));
            vals[i] = cost(simplex[i]!);
          }
        }
      }
      if (it % 5 === 0) yield toP(best.z);
    }
  }
  return toP(best.z);
}
