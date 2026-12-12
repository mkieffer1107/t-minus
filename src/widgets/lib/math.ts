/**
 * Numerical helpers shared by figures: integration, the standard atmosphere,
 * two-body orbits, and a few constants. All SI units unless noted.
 */

export const G0 = 9.80665;
export const MU_EARTH = 3.986004418e14;
export const R_EARTH = 6.371e6;
export const MU_SUN = 1.32712440018e20;
export const MU_MOON = 4.9048695e12;
export const MU_MARS = 4.282837e13;
export const R_MARS = 3.3895e6;
export const R_MOON = 1.7374e6;
export const AU = 1.495978707e11;
export const C_LIGHT = 299_792_458;
export const K_BOLTZMANN = 1.380649e-23;
export const SIGMA_SB = 5.670374419e-8;
export const R_GAS = 8.314462618;
export const DEG = Math.PI / 180;

export const clamp = (x: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, x));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export function linspace(a: number, b: number, n: number): number[] {
  if (n <= 1) return [a];
  const out = new Array<number>(n);
  for (let i = 0; i < n; i++) out[i] = a + ((b - a) * i) / (n - 1);
  return out;
}

/** `n` values from `a` to `b`, evenly spaced on a log scale. `a` and `b` are the end VALUES (1e3, 1e10), not exponents. */
export function logspace(a: number, b: number, n: number): number[] {
  return linspace(Math.log10(a), Math.log10(b), n).map((e) => Math.pow(10, e));
}

/** Sample y = f(x) as [x, y] pairs, ready for <Plot>. */
export function sample(f: (x: number) => number, a: number, b: number, n = 200, log = false): [number, number][] {
  return (log ? logspace(a, b, n) : linspace(a, b, n)).map((x) => [x, f(x)]);
}

export type Vec = number[];
export type Deriv = (t: number, y: Vec) => Vec;

/** One classical Runge–Kutta step. */
export function rk4(f: Deriv, t: number, y: Vec, dt: number): Vec {
  const n = y.length;
  const k1 = f(t, y);
  const y2 = new Array<number>(n);
  for (let i = 0; i < n; i++) y2[i] = y[i]! + 0.5 * dt * k1[i]!;
  const k2 = f(t + 0.5 * dt, y2);
  const y3 = new Array<number>(n);
  for (let i = 0; i < n; i++) y3[i] = y[i]! + 0.5 * dt * k2[i]!;
  const k3 = f(t + 0.5 * dt, y3);
  const y4 = new Array<number>(n);
  for (let i = 0; i < n; i++) y4[i] = y[i]! + dt * k3[i]!;
  const k4 = f(t + dt, y4);
  const out = new Array<number>(n);
  for (let i = 0; i < n; i++) out[i] = y[i]! + (dt / 6) * (k1[i]! + 2 * k2[i]! + 2 * k3[i]! + k4[i]!);
  return out;
}

/** One forward-Euler step (for showing why we do not use it). */
export function euler(f: Deriv, t: number, y: Vec, dt: number): Vec {
  const k = f(t, y);
  return y.map((v, i) => v + dt * k[i]!);
}

export interface Trajectory {
  t: number[];
  y: Vec[];
}

/**
 * Integrate y' = f(t, y) from t0 to t1 with fixed-step RK4.
 * `stop` ends the run early (e.g. altitude < 0).
 */
export function integrate(f: Deriv, y0: Vec, t0: number, t1: number, dt: number, stop?: (t: number, y: Vec) => boolean): Trajectory {
  const t: number[] = [t0];
  const y: Vec[] = [y0];
  let tt = t0;
  let yy = y0;
  const steps = Math.ceil((t1 - t0) / dt - 1e-9);
  for (let i = 0; i < steps; i++) {
    const h = Math.min(dt, t1 - tt);
    yy = rk4(f, tt, yy, h);
    tt += h;
    t.push(tt);
    y.push(yy);
    if (stop?.(tt, yy)) break;
  }
  return { t, y };
}

// ───────────────────────────── atmosphere ─────────────────────────────

export interface Air {
  /** Temperature, K */
  T: number;
  /** Pressure, Pa */
  p: number;
  /** Density, kg/m³ */
  rho: number;
  /** Speed of sound, m/s */
  a: number;
}

const ATM_LAYERS = [
  // base geopotential altitude (m), lapse rate (K/m), base temperature (K), base pressure (Pa)
  [0, -0.0065, 288.15, 101325],
  [11000, 0, 216.65, 22632.06],
  [20000, 0.001, 216.65, 5474.889],
  [32000, 0.0028, 228.65, 868.0187],
  [47000, 0, 270.65, 110.9063],
  [51000, -0.0028, 270.65, 66.93887],
  [71000, -0.002, 214.65, 3.956420],
] as const;

/** 1976 US Standard Atmosphere (to 86 km), exponential extrapolation above. */
export function atmosphere(h: number): Air {
  const R = 287.05287;
  const gamma = 1.4;
  const alt = Math.max(0, h);
  if (alt > 86000) {
    // Thin upper atmosphere: scale height ≈ 6–7 km here; good enough for drag estimates.
    const base = atmosphere(86000);
    const rho = base.rho * Math.exp(-(alt - 86000) / 6500);
    return { T: 186.87, p: rho * R * 186.87, rho, a: Math.sqrt(gamma * R * 186.87) };
  }
  // geometric → geopotential altitude
  const hg = (R_EARTH * alt) / (R_EARTH + alt);
  let layer: (typeof ATM_LAYERS)[number] = ATM_LAYERS[0];
  for (const L of ATM_LAYERS) if (hg >= L[0]) layer = L;
  const [hb, lapse, Tb, pb] = layer;
  const T = Tb + lapse * (hg - hb);
  const p = lapse === 0 ? pb * Math.exp((-G0 * (hg - hb)) / (R * Tb)) : pb * Math.pow(Tb / T, G0 / (R * lapse));
  return { T, p, rho: p / (R * T), a: Math.sqrt(gamma * R * T) };
}

// ───────────────────────────── orbits ─────────────────────────────

/** Speed on an orbit of semi-major axis a at radius r. */
export const visViva = (mu: number, r: number, a: number) => Math.sqrt(mu * (2 / r - 1 / a));
export const circularSpeed = (mu: number, r: number) => Math.sqrt(mu / r);
export const escapeSpeed = (mu: number, r: number) => Math.sqrt((2 * mu) / r);
export const orbitalPeriod = (mu: number, a: number) => 2 * Math.PI * Math.sqrt((a * a * a) / mu);

/** Solve Kepler's equation M = E − e sin E for E (elliptic), by Newton's method. */
export function keplerE(M: number, e: number): number {
  const m = ((M % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
  let E = e < 0.8 ? m : Math.PI;
  for (let i = 0; i < 50; i++) {
    const d = (E - e * Math.sin(E) - m) / (1 - e * Math.cos(E));
    E -= d;
    if (Math.abs(d) < 1e-13) break;
  }
  return E;
}

/** True anomaly from eccentric anomaly. */
export const trueFromEccentric = (E: number, e: number) => 2 * Math.atan2(Math.sqrt(1 + e) * Math.sin(E / 2), Math.sqrt(1 - e) * Math.cos(E / 2));

/** Radius of a conic at true anomaly ν. */
export const conicRadius = (a: number, e: number, nu: number) => (a * (1 - e * e)) / (1 + e * Math.cos(nu));

/**
 * Points along an orbit in its own plane, focus at the origin, periapsis on +x.
 * `argp` rotates the orbit (radians). Works for ellipses (e < 1) and, with
 * a < 0, for hyperbolas (only the physical branch is drawn).
 */
export function orbitPoints(a: number, e: number, n = 240, argp = 0): [number, number][] {
  const out: [number, number][] = [];
  const p = a * (1 - e * e);
  const limit = e < 1 ? Math.PI : Math.acos(-1 / e) * 0.97;
  for (let i = 0; i <= n; i++) {
    const nu = -limit + (2 * limit * i) / n;
    const r = p / (1 + e * Math.cos(nu));
    out.push([r * Math.cos(nu + argp), r * Math.sin(nu + argp)]);
  }
  return out;
}

/** Position on an elliptic orbit at time t after periapsis (perifocal frame). */
export function orbitPosition(mu: number, a: number, e: number, t: number, argp = 0): { x: number; y: number; r: number; nu: number } {
  const n = Math.sqrt(mu / (a * a * a));
  const E = keplerE(n * t, e);
  const nu = trueFromEccentric(E, e);
  const r = a * (1 - e * Math.cos(E));
  return { x: r * Math.cos(nu + argp), y: r * Math.sin(nu + argp), r, nu };
}

export interface Hohmann {
  /** Transfer-ellipse semi-major axis. */
  a: number;
  dv1: number;
  dv2: number;
  total: number;
  /** Time of flight, s. */
  tof: number;
}

/** Hohmann transfer between coplanar circular orbits r1 → r2. */
export function hohmann(mu: number, r1: number, r2: number): Hohmann {
  const a = (r1 + r2) / 2;
  const dv1 = Math.abs(visViva(mu, r1, a) - circularSpeed(mu, r1));
  const dv2 = Math.abs(circularSpeed(mu, r2) - visViva(mu, r2, a));
  return { a, dv1, dv2, total: dv1 + dv2, tof: Math.PI * Math.sqrt((a * a * a) / mu) };
}

/** Tsiolkovsky: Δv from exhaust velocity and mass ratio. */
export const rocketDv = (ve: number, m0: number, mf: number) => ve * Math.log(m0 / mf);
