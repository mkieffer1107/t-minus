/**
 * Simulation core for the "Tune a PID" lab (widget pid-lab). Not a widget: files starting with "_"
 * are never registered. Pure TypeScript so the tests can drive it directly.
 *
 * Two rigs:
 *  - Hover: H-1 as a 1-D rocket holding altitude. z̈ = F/m − g (+ disturbance), thrust limited to
 *    40–100 % of 30 kN, optional first-order engine lag. The controller runs at 50 Hz and commands an
 *    acceleration a = K_p e + K_i ∫e − K_d ż_meas (derivative on the measurement, so a set-point step
 *    gives no derivative kick), turned into thrust F = m (a + g·[feed-forward]).
 *  - Broom: an inverted pendulum (point mass on a light rod of length L) balanced by accelerating its
 *    base. θ̈ = (g sin θ − a cos θ) / L, a = K_p θ + K_i ∫θ + K_d θ̇, limited to ±a_max, with an optional
 *    "hand" lag.
 */

export const G = 9.80665;
/** Controller sample period (50 Hz), s. */
export const TS = 0.02;
const SUB = 4;
const H = TS / SUB;

// ─────────────────────────── small utilities ───────────────────────────

export const clampTo = (x: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, x));

/** Deterministic uniform PRNG on [0, 1) (mulberry32). */
export function makeUniform(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Deterministic standard normals (Box–Muller on mulberry32). */
export function makeNormal(seed: number): () => number {
  const uni = makeUniform(seed);
  return () => {
    const u = Math.max(1e-12, uni());
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * uni());
  };
}

// ─────────────────────────────── Hover rig ───────────────────────────────

export const HOVER = {
  /** Mass, kg (held constant in this lab: a short test, and it keeps the arithmetic clean). */
  m: 2000,
  fMax: 30000,
  fMin: 0.4 * 30000,
} as const;

export interface PidGains {
  kp: number;
  ki: number;
  kd: number;
}

export interface HoverOptions {
  /** Add m·g to the thrust command, so the PID only supplies the extra acceleration. */
  feedforward: boolean;
  /** Conditional integration: freeze the integrator while the thrust is pinned and the error would push it further. */
  antiWindup: boolean;
  /** Engine (throttle) time constant, s; 0 = instant. */
  engineLag: number;
  /** Altimeter noise, standard deviation in metres; 0 = clean. */
  noise: number;
  /** First-order filter on the derivative term (time constant DFILTER_TAU). */
  dFilter: boolean;
}

export const DFILTER_TAU = 0.25;

export const HOVER_DEFAULT_OPTIONS: HoverOptions = { feedforward: true, antiWindup: false, engineLag: 0, noise: 0, dFilter: false };

export interface HoverState {
  t: number;
  z: number;
  vz: number;
  /** Actual thrust, N. */
  F: number;
  /** Commanded thrust after limits, N. */
  Fcmd: number;
  /** The integral term itself, K_i ∫e dt (m/s²): integrating K_i·e rather than e makes a change of K_i bumpless. */
  integ: number;
  zPrev: number;
  dz: number;
  saturated: boolean;
  /** Last measured altitude. */
  zMeas: number;
  rand: () => number;
}

export function hoverInit(z0 = 10, seed = 1): HoverState {
  const F = HOVER.m * G;
  return { t: 0, z: z0, vz: 0, F, Fcmd: F, integ: 0, zPrev: z0, dz: 0, saturated: false, zMeas: z0, rand: makeNormal(seed) };
}

/** Advance one controller period. `dist` is an external vertical force in newtons (a gust). Mutates and returns `s`. */
export function hoverStep(s: HoverState, g: PidGains, o: HoverOptions, setpoint: number, dist = 0): HoverState {
  const m = HOVER.m;
  // Measure.
  const zm = s.z + (o.noise > 0 ? o.noise * s.rand() : 0);
  const raw = (zm - s.zPrev) / TS;
  s.dz = o.dFilter ? s.dz + (raw - s.dz) * (TS / (DFILTER_TAU + TS)) : raw;
  s.zPrev = zm;
  s.zMeas = zm;
  // Control law.
  const e = setpoint - zm;
  const a = g.kp * e + s.integ - g.kd * s.dz;
  const raw_F = m * (a + (o.feedforward ? G : 0));
  const Fcmd = clampTo(raw_F, HOVER.fMin, HOVER.fMax);
  const pinnedHigh = raw_F > HOVER.fMax;
  const pinnedLow = raw_F < HOVER.fMin;
  s.saturated = pinnedHigh || pinnedLow;
  const freeze = o.antiWindup && ((pinnedHigh && e > 0) || (pinnedLow && e < 0));
  if (!freeze) s.integ = clampTo(s.integ + g.ki * e * TS, -100, 100);
  s.Fcmd = Fcmd;
  // Plant.
  const lagA = o.engineLag > 0 ? 1 - Math.exp(-H / o.engineLag) : 1;
  for (let k = 0; k < SUB; k++) {
    s.F += (Fcmd - s.F) * lagA;
    const acc = (s.F + dist) / m - G;
    s.vz += acc * H;
    s.z += s.vz * H;
    if (s.z <= 0) {
      s.z = 0;
      if (s.vz < 0) s.vz = 0;
    }
  }
  s.t += TS;
  return s;
}

export interface HoverRun {
  t: number[];
  z: number[];
  throttle: number[];
  saturated: number;
}

/** Run the hover loop from a hover at z0 to t1, with the set-point stepping to z1 at tStep. */
export function simulateHoverStep(g: PidGains, o: HoverOptions, z0: number, z1: number, tStep = 1, t1 = 25, seed = 1): HoverRun {
  const s = hoverInit(z0, seed);
  // Start in equilibrium: if there is no feed-forward, preload the integrator with gravity.
  if (!o.feedforward && g.ki > 0) s.integ = G;
  const out: HoverRun = { t: [], z: [], throttle: [], saturated: 0 };
  const n = Math.round(t1 / TS);
  for (let i = 0; i < n; i++) {
    hoverStep(s, g, o, s.t < tStep ? z0 : z1);
    out.t.push(s.t);
    out.z.push(s.z);
    out.throttle.push(s.Fcmd / HOVER.fMax);
    if (s.saturated) out.saturated += TS;
  }
  return out;
}

export interface StepMetrics {
  /** Percent of the step size. */
  overshoot: number;
  /** Seconds after the step until the response last entered the band (NaN if it never settled). */
  settling: number;
  /** Mean |error| over the final `tail` seconds, m. */
  steadyError: number;
  peak: number;
}

/**
 * Metrics of a step response from `from` to `target` that started at time t0.
 * The band is ±`band` of the step size (default 2 %), with a floor of 5 cm.
 */
export function stepMetrics(t: readonly number[], y: readonly number[], t0: number, from: number, target: number, band = 0.02, tail = 2): StepMetrics {
  const span = target - from;
  const dir = Math.sign(span) || 1;
  const tol = Math.max(0.05, Math.abs(span) * band);
  let peak = -Infinity;
  let lastOut = t0;
  let tEnd = t0;
  for (let i = 0; i < t.length; i++) {
    if (t[i]! < t0) continue;
    const v = (y[i]! - target) * dir;
    if (v > peak) peak = v;
    if (Math.abs(y[i]! - target) > tol) lastOut = t[i]!;
    tEnd = t[i]!;
  }
  let sum = 0;
  let cnt = 0;
  for (let i = 0; i < t.length; i++)
    if (t[i]! >= tEnd - tail) {
      sum += Math.abs(y[i]! - target);
      cnt++;
    }
  const settled = tEnd - lastOut > 0.5;
  return {
    overshoot: Math.abs(span) > 0 ? (Math.max(0, peak) / Math.abs(span)) * 100 : 0,
    settling: settled ? lastOut - t0 : NaN,
    steadyError: cnt ? sum / cnt : 0,
    peak,
  };
}

/** PD on 1/s²: the closed loop s² + K_d s + K_p has these ω_n and ζ. */
export function pdNaturalFrequency(g: PidGains): { wn: number; zeta: number } {
  const wn = Math.sqrt(Math.max(0, g.kp));
  return { wn, zeta: wn > 0 ? g.kd / (2 * wn) : 0 };
}

/** Pole-placement gains for 1/s²: K_p = ω_n², K_d = 2ζω_n. */
export function pdGainsFor(wn: number, zeta: number): { kp: number; kd: number } {
  return { kp: wn * wn, kd: 2 * zeta * wn };
}

/** The pole-placement challenge the lab sets. */
export const PLACEMENT_TARGET = { wn: 1.2, zeta: 0.75 } as const;
/** The hover specification: overshoot and 2 % settling time for a step of at least 5 m. */
export const HOVER_SPEC = { overshoot: 10, settling: 8, minStep: 5 } as const;
export const PLACEMENT_SPEC = { overshoot: 5, settling: 6, tol: 0.04 } as const;

// ─────────────────────────────── Broom rig ───────────────────────────────

export const BROOM = {
  /** Distance from the hand to the broom's centre of mass, m. */
  L: 1.2,
  /** Largest base acceleration, m/s². */
  aMax: 20,
  /** Hand lag time constant when "hand lag" is on, s. */
  lag: 0.05,
  /** Angle beyond which it has fallen, rad. */
  fall: 1.2,
} as const;

export const BROOM_DEFAULT_GAINS: PidGains = { kp: 20, ki: 0, kd: 4 };

export interface BroomState {
  t: number;
  x: number;
  v: number;
  th: number;
  om: number;
  /** Actual base acceleration. */
  a: number;
  aCmd: number;
  /** The integral term, K_i ∫θ dt (m/s²), integrated as K_i·θ so a change of K_i is bumpless. */
  integ: number;
  fallen: boolean;
}

export function broomInit(th0 = 0): BroomState {
  return { t: 0, x: 0, v: 0, th: th0, om: 0, a: 0, aCmd: 0, integ: 0, fallen: false };
}

/** One 50 Hz controller period. `lag`: model a hand that responds with a 50 ms lag. `control: false` = hands off. */
export function broomStep(s: BroomState, g: PidGains, lag: boolean, control = true): BroomState {
  if (s.fallen) {
    s.t += TS;
    return s;
  }
  s.integ = clampTo(s.integ + g.ki * s.th * TS, -2 * BROOM.aMax, 2 * BROOM.aMax);
  s.aCmd = control ? clampTo(g.kp * s.th + s.integ + g.kd * s.om, -BROOM.aMax, BROOM.aMax) : 0;
  const la = lag ? 1 - Math.exp(-H / BROOM.lag) : 1;
  for (let k = 0; k < SUB; k++) {
    s.a += (s.aCmd - s.a) * la;
    const al = (G * Math.sin(s.th) - s.a * Math.cos(s.th)) / BROOM.L;
    s.om += al * H;
    s.th += s.om * H;
    s.v += s.a * H;
    s.x += s.v * H;
  }
  if (Math.abs(s.th) > BROOM.fall) {
    s.fallen = true;
    s.th = Math.sign(s.th) * (Math.PI / 2);
    s.om = 0;
    s.v = 0;
    s.a = 0;
  }
  s.t += TS;
  return s;
}

/**
 * Linearised closed-loop characteristic polynomial (no lag), highest power first: L s³ + K_d s² + (K_p − g) s + K_i,
 * or L s² + K_d s + (K_p − g) when K_i = 0 (then there is no integrator state, and no spurious root at s = 0).
 */
export function broomCharPoly(g: PidGains): number[] {
  return g.ki === 0 ? [BROOM.L, g.kd, g.kp - G] : [BROOM.L, g.kd, g.kp - G, g.ki];
}

/** Open-loop unstable pole of the broom, 1/s: √(g/L). */
export const broomOpenLoopPole = () => Math.sqrt(G / BROOM.L);
