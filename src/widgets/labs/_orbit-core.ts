/**
 * Planar two-body mechanics for the orbit lab: exact Kepler propagation by
 * universal variables (any conic), osculating elements, apsis timing, burns
 * in the local frame, and the target-centred LVLH frame. SI units throughout.
 *
 * Shared by orbit-sandbox and orbit-mission-planner, and tested in
 * tests/orbit-lab.test.ts.
 */

export type V2 = readonly [number, number];
export interface State {
  r: V2;
  v: V2;
}

const TWO_PI = 2 * Math.PI;
const norm = (a: V2) => Math.hypot(a[0], a[1]);
const dot = (a: V2, b: V2) => a[0] * b[0] + a[1] * b[1];
const cross = (a: V2, b: V2) => a[0] * b[1] - a[1] * b[0];

// ───────────────────────── universal-variable Kepler ─────────────────────────

function stumpC(z: number): number {
  if (Math.abs(z) < 1e-3) return 1 / 2 - z / 24 + (z * z) / 720 - (z * z * z) / 40320;
  if (z > 0) return (1 - Math.cos(Math.sqrt(z))) / z;
  return (Math.cosh(Math.sqrt(-z)) - 1) / -z;
}

function stumpS(z: number): number {
  if (Math.abs(z) < 1e-3) return 1 / 6 - z / 120 + (z * z) / 5040 - (z * z * z) / 362880;
  if (z > 0) {
    const s = Math.sqrt(z);
    return (s - Math.sin(s)) / (s * s * s);
  }
  const s = Math.sqrt(-z);
  return (Math.sinh(s) - s) / (s * s * s);
}

/**
 * Exact two-body propagation of `s` by `dt` seconds (any sign, any conic).
 * Safeguarded Newton on the universal anomaly: F(χ) is monotonic, so a bracket
 * plus bisection fallback always converges. Bound orbits are first reduced
 * modulo the period, so long coasts cost the same as short ones and do not drift.
 */
export function propagate(mu: number, s: State, dt: number): State {
  const r0 = norm(s.r);
  const v0 = norm(s.v);
  const alpha = 2 / r0 - (v0 * v0) / mu; // 1/a
  if (alpha > 1e-15) {
    const T = TWO_PI / Math.sqrt(mu * alpha * alpha * alpha);
    dt = dt - T * Math.floor(dt / T);
  }
  if (dt === 0) return { r: [s.r[0], s.r[1]], v: [s.v[0], s.v[1]] };
  const smu = Math.sqrt(mu);
  const vr0 = dot(s.r, s.v) / r0;
  const k1 = (r0 * vr0) / smu;
  const k2 = 1 - alpha * r0;
  const F = (x: number) => {
    const z = alpha * x * x;
    const val = k1 * x * x * stumpC(z) + k2 * x * x * x * stumpS(z) + r0 * x - smu * dt;
    // Far out on a hyperbola the Stumpff functions overflow; F is monotonic, so ±∞ is the right answer.
    return Number.isFinite(val) ? val : x > 0 ? Infinity : -Infinity;
  };
  const dF = (x: number) => {
    const z = alpha * x * x;
    const val = k1 * x * (1 - z * stumpS(z)) + k2 * x * x * stumpC(z) + r0;
    return Number.isFinite(val) ? val : Infinity;
  };
  // Bracket the root. F(0) = −√μ·dt, F increasing.
  let guess = alpha > 1e-15 ? smu * alpha * dt : (smu * dt) / r0;
  if (!Number.isFinite(guess) || guess === 0) guess = (smu * dt) / r0;
  let lo: number, hi: number;
  if (dt > 0) {
    lo = 0;
    hi = Math.abs(guess) || 1;
    for (let i = 0; i < 200 && !(F(hi) > 0); i++) hi *= 2;
  } else {
    hi = 0;
    lo = -(Math.abs(guess) || 1);
    for (let i = 0; i < 200 && !(F(lo) < 0); i++) lo *= 2;
  }
  let x = Math.min(hi, Math.max(lo, guess));
  let fPrev = Infinity;
  for (let i = 0; i < 300; i++) {
    const f = F(x);
    if (f > 0) hi = x;
    else lo = x;
    let xn = x - f / dF(x);
    // Bisect when Newton leaves the bracket or is crawling (far out on a hyperbola).
    if (!Number.isFinite(xn) || xn <= lo || xn >= hi || Math.abs(f) > 0.5 * Math.abs(fPrev)) xn = 0.5 * (lo + hi);
    fPrev = f;
    const done = Math.abs(xn - x) <= 1e-13 * Math.max(1, Math.abs(xn));
    x = xn;
    if (done || hi - lo <= 1e-14 * Math.max(1, Math.abs(x))) break;
  }
  const z = alpha * x * x;
  const C = stumpC(z);
  const S = stumpS(z);
  const f = 1 - (x * x * C) / r0;
  const g = dt - (x * x * x * S) / smu;
  const r: V2 = [f * s.r[0] + g * s.v[0], f * s.r[1] + g * s.v[1]];
  const rn = norm(r);
  const fd = (smu / (rn * r0)) * x * (z * S - 1);
  const gd = 1 - (x * x * C) / rn;
  return { r, v: [fd * s.r[0] + gd * s.v[0], fd * s.r[1] + gd * s.v[1]] };
}

// ───────────────────────── fixed-step integrators ─────────────────────────

function accel(mu: number, r: V2): V2 {
  const d = norm(r);
  const k = -mu / (d * d * d);
  return [k * r[0], k * r[1]];
}

/** One classical RK4 step of the two-body equations. */
export function rk4Step(mu: number, s: State, h: number): State {
  const a1 = accel(mu, s.r);
  const r2: V2 = [s.r[0] + 0.5 * h * s.v[0], s.r[1] + 0.5 * h * s.v[1]];
  const v2: V2 = [s.v[0] + 0.5 * h * a1[0], s.v[1] + 0.5 * h * a1[1]];
  const a2 = accel(mu, r2);
  const r3: V2 = [s.r[0] + 0.5 * h * v2[0], s.r[1] + 0.5 * h * v2[1]];
  const v3: V2 = [s.v[0] + 0.5 * h * a2[0], s.v[1] + 0.5 * h * a2[1]];
  const a3 = accel(mu, r3);
  const r4: V2 = [s.r[0] + h * v3[0], s.r[1] + h * v3[1]];
  const v4: V2 = [s.v[0] + h * a3[0], s.v[1] + h * a3[1]];
  const a4 = accel(mu, r4);
  return {
    r: [s.r[0] + (h / 6) * (s.v[0] + 2 * v2[0] + 2 * v3[0] + v4[0]), s.r[1] + (h / 6) * (s.v[1] + 2 * v2[1] + 2 * v3[1] + v4[1])],
    v: [s.v[0] + (h / 6) * (a1[0] + 2 * a2[0] + 2 * a3[0] + a4[0]), s.v[1] + (h / 6) * (a1[1] + 2 * a2[1] + 2 * a3[1] + a4[1])],
  };
}

/** One forward-Euler step — here to show why nobody uses it. */
export function eulerStep(mu: number, s: State, h: number): State {
  const a = accel(mu, s.r);
  return { r: [s.r[0] + h * s.v[0], s.r[1] + h * s.v[1]], v: [s.v[0] + h * a[0], s.v[1] + h * a[1]] };
}

// ───────────────────────── osculating elements ─────────────────────────

export interface Elements {
  /** Specific orbital energy, J/kg. */
  energy: number;
  /** Specific angular momentum (signed: + is counter-clockwise), m²/s. */
  h: number;
  e: number;
  /** Semi-major axis (negative for hyperbolas, ±Infinity for parabolas). */
  a: number;
  /** Semi-latus rectum. */
  p: number;
  rp: number;
  /** Apoapsis radius, Infinity when unbound. */
  ra: number;
  /** Period, Infinity when unbound. */
  period: number;
  /** Direction of periapsis (radians); 0 for a circle. */
  argp: number;
  /** True anomaly now (radians, −π…π). */
  nu: number;
  bound: boolean;
}

export function elements(mu: number, s: State): Elements {
  const r = norm(s.r);
  const v2 = dot(s.v, s.v);
  const rv = dot(s.r, s.v);
  const energy = v2 / 2 - mu / r;
  const h = cross(s.r, s.v);
  const ev: V2 = [((v2 - mu / r) * s.r[0] - rv * s.v[0]) / mu, ((v2 - mu / r) * s.r[1] - rv * s.v[1]) / mu];
  const e = norm(ev);
  const p = (h * h) / mu;
  const bound = energy < 0;
  const a = -mu / (2 * energy);
  const rp = p / (1 + e);
  const ra = bound && e < 1 ? p / (1 - e) : Infinity;
  const period = bound ? TWO_PI * Math.sqrt((a * a * a) / mu) : Infinity;
  const argp = e > 1e-9 ? Math.atan2(ev[1], ev[0]) : 0;
  let nu = 0;
  if (e > 1e-9) {
    const c = Math.max(-1, Math.min(1, dot(ev, s.r) / (e * r)));
    nu = Math.sign(rv || 1) * Math.acos(c);
  }
  return { energy, h, e, a, p, rp, ra, period, argp, nu, bound };
}

/**
 * Time from now to the next periapsis or apoapsis passage, or null when there
 * is none (circular orbit, apoapsis of an escape orbit, periapsis already passed).
 * From the apsis itself, as right after a burn there, it is a whole lap.
 */
export function timeToApsis(mu: number, s: State, which: "peri" | "apo"): number | null {
  const el = elements(mu, s);
  // Low enough for the smallest burn of the sandbox: 0.1 m/s in low orbit gives e = 2.6e-5.
  if (el.e < 1e-5) return null;
  if (el.bound && el.e < 1) {
    const E = Math.atan2(Math.sqrt(1 - el.e * el.e) * Math.sin(el.nu), el.e + Math.cos(el.nu));
    let M = E - el.e * Math.sin(E);
    M = ((M % TWO_PI) + TWO_PI) % TWO_PI;
    const n = Math.sqrt(mu / (el.a * el.a * el.a));
    let dM = which === "peri" ? TWO_PI - M : Math.PI - M;
    dM = ((dM % TWO_PI) + TWO_PI) % TWO_PI;
    // Round-off can put a spacecraft that has just burned at its apsis some microseconds short of it.
    if (dM / n < 0.5) dM += TWO_PI;
    return dM / n;
  }
  if (which === "apo" || el.e <= 1) return null;
  if (el.nu >= 0) return null;
  const Fh = 2 * Math.atanh(Math.sqrt((el.e - 1) / (el.e + 1)) * Math.tan(el.nu / 2));
  const M = el.e * Math.sinh(Fh) - Fh;
  const n = Math.sqrt(mu / Math.pow(-el.a, 3));
  return -M / n;
}

/** Points of the osculating conic, in the inertial frame, out to radius rMax. */
export function conicPath(el: Elements, rMax: number, n = 220): [number, number][] {
  const out: [number, number][] = [];
  if (!(el.p > 0)) return out;
  // Largest true anomaly with r ≤ rMax (and inside the hyperbola's asymptotes).
  let lim = Math.PI;
  if (el.e > 1e-9) {
    const c = (el.p / rMax - 1) / el.e;
    if (c > -1) lim = Math.acos(Math.min(1, c));
    if (el.e >= 1) lim = Math.min(lim, Math.acos(-1 / el.e) * 0.999);
  }
  for (let i = 0; i <= n; i++) {
    const nu = -lim + (2 * lim * i) / n;
    const r = el.p / (1 + el.e * Math.cos(nu));
    out.push([r * Math.cos(nu + el.argp), r * Math.sin(nu + el.argp)]);
  }
  return out;
}

// ───────────────────────── burns and frames ─────────────────────────

export type BurnDir = "prograde" | "retrograde" | "radial-out" | "radial-in";

/** Δv vector for a burn of size dv. Prograde is along v; radial out is straight away from the planet. */
export function burnVector(s: State, dir: BurnDir, dv: number): V2 {
  const u: V2 = dir === "prograde" || dir === "retrograde" ? s.v : s.r;
  const n = norm(u) || 1;
  const sign = dir === "retrograde" || dir === "radial-in" ? -1 : 1;
  return [(sign * dv * u[0]) / n, (sign * dv * u[1]) / n];
}

export function applyBurn(s: State, dir: BurnDir, dv: number): State {
  const d = burnVector(s, dir, dv);
  return { r: [s.r[0], s.r[1]], v: [s.v[0] + d[0], s.v[1] + d[1]] };
}

/**
 * Chaser relative to target in the target's LVLH frame: x radial (up), y along-track
 * (direction of flight). Velocity is as seen from the rotating frame — what a
 * camera on the target would measure.
 */
export function lvlh(target: State, chaser: State): { x: number; y: number; vx: number; vy: number; range: number; speed: number } {
  const rt = norm(target.r);
  const sgn = cross(target.r, target.v) >= 0 ? 1 : -1;
  const xh: V2 = [target.r[0] / rt, target.r[1] / rt];
  const yh: V2 = [-sgn * xh[1], sgn * xh[0]];
  const w = cross(target.r, target.v) / (rt * rt);
  const rho: V2 = [chaser.r[0] - target.r[0], chaser.r[1] - target.r[1]];
  const dv: V2 = [chaser.v[0] - target.v[0] + w * rho[1], chaser.v[1] - target.v[1] - w * rho[0]];
  const x = dot(rho, xh);
  const y = dot(rho, yh);
  const vx = dot(dv, xh);
  const vy = dot(dv, yh);
  return { x, y, vx, vy, range: Math.hypot(x, y), speed: Math.hypot(vx, vy) };
}

/** A circular, counter-clockwise orbit of radius r, at polar angle θ. */
export function circularState(mu: number, r: number, theta = 0): State {
  const v = Math.sqrt(mu / r);
  return { r: [r * Math.cos(theta), r * Math.sin(theta)], v: [-v * Math.sin(theta), v * Math.cos(theta)] };
}

export function speed(s: State): number {
  return norm(s.v);
}

export function radius(s: State): number {
  return norm(s.r);
}

// ───────────────────────── formatting ─────────────────────────

/** "1 h 32 min", "5 h 16 min", "2 d 3 h", "45 s". */
export function fmtDuration(sec: number): string {
  if (!Number.isFinite(sec)) return "∞";
  const s = Math.max(0, sec);
  if (s < 90) return `${Math.round(s)} s`;
  // 3,570 s and up rounds to 60 min, so those fall through and print as "1 h 0 min".
  if (s < 3570) return `${Math.round(s / 60)} min`;
  if (s < 86400 * 2) {
    const h = Math.floor(s / 3600);
    const m = Math.round((s - h * 3600) / 60);
    return m === 60 ? `${h + 1} h 0 min` : `${h} h ${m} min`;
  }
  const d = Math.floor(s / 86400);
  const h = Math.round((s - d * 86400) / 3600);
  return h === 24 ? `${fmtInt(d + 1)} d 0 h` : `${fmtInt(d)} d ${h} h`;
}

/** Thousands-separated integer with a real minus sign. */
export function fmtInt(x: number): string {
  if (!Number.isFinite(x)) return "—";
  const s = Math.round(Math.abs(x)).toLocaleString("en-US");
  return x < -0.5 ? `−${s}` : s;
}
