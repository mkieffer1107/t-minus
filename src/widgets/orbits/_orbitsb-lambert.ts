/**
 * Lambert's problem and a small planetary ephemeris, for the porkchop-plot figure.
 * Not a widget: files starting with "_" are never registered.
 *
 * Units: metres, seconds, radians unless a name says otherwise (…Days, …Deg, …AU).
 *
 * The solver is the classical universal-variable formulation (Bate, Mueller & White;
 * Curtis, "Orbital Mechanics for Engineering Students", algorithm 5.2), solved by
 * bisection on z instead of Newton's method. Bisection is slower but cannot diverge,
 * and a porkchop grid visits some very ugly corners. The velocity is assembled in
 * polar form (radial, transverse) so that nothing blows up for a transfer angle of
 * exactly 180° — which is where the Hohmann transfer lives.
 */
import { AU, MU_SUN, keplerE } from "../lib";

export type Vec3 = [number, number, number];

const TWO_PI = 2 * Math.PI;
const D2R = Math.PI / 180;

export const dot3 = (a: Vec3, b: Vec3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const cross3 = (a: Vec3, b: Vec3): Vec3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const norm3 = (a: Vec3) => Math.hypot(a[0], a[1], a[2]);
export const sub3 = (a: Vec3, b: Vec3): Vec3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
export const scale3 = (a: Vec3, s: number): Vec3 => [a[0] * s, a[1] * s, a[2] * s];
export const add3 = (a: Vec3, b: Vec3): Vec3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];

/** Stumpff function C(z) = (1 − cos√z)/z, continued analytically to z ≤ 0. */
export function stumpffC(z: number): number {
  if (z > 1e-6) return (1 - Math.cos(Math.sqrt(z))) / z;
  if (z < -1e-6) return (Math.cosh(Math.sqrt(-z)) - 1) / -z;
  return 0.5 - z / 24 + (z * z) / 720;
}

/** Stumpff function S(z) = (√z − sin√z)/z^{3/2}, continued analytically to z ≤ 0. */
export function stumpffS(z: number): number {
  if (z > 1e-6) {
    const s = Math.sqrt(z);
    return (s - Math.sin(s)) / (s * s * s);
  }
  if (z < -1e-6) {
    const s = Math.sqrt(-z);
    return (Math.sinh(s) - s) / (s * s * s);
  }
  return 1 / 6 - z / 120 + (z * z) / 5040;
}

export interface LambertPlanar {
  /** Radial and transverse velocity at departure (m/s). */
  vr1: number;
  vt1: number;
  /** Radial and transverse velocity at arrival (m/s). */
  vr2: number;
  vt2: number;
  /** Semi-major axis (negative for a hyperbola), semi-latus rectum, eccentricity. */
  a: number;
  p: number;
  e: number;
  /** True anomaly at departure (radians), so the arc can be drawn. */
  nu1: number;
}

/**
 * Solve Lambert's problem in the plane of the transfer.
 *
 * @param r1     departure radius
 * @param r2     arrival radius
 * @param dtheta transfer angle swept about the focus, 0 < dtheta < 2π
 * @param dt     time of flight (s)
 * @param mu     gravitational parameter of the central body
 * @returns the single-revolution solution, or null if there is none in range
 */
export function lambertPlanar(r1: number, r2: number, dtheta: number, dt: number, mu: number): LambertPlanar | null {
  if (!(r1 > 0) || !(r2 > 0) || !(dt > 0) || !(dtheta > 1e-9) || !(dtheta < TWO_PI - 1e-9)) return null;
  const cosT = Math.cos(dtheta);
  const sgn = dtheta < Math.PI ? 1 : -1;
  const A = sgn * Math.sqrt(Math.max(0, r1 * r2 * (1 + cosT)));
  const sqrtMu = Math.sqrt(mu);

  // W(z) = (z S − 1)/√C. Closed forms avoid 0/0 near z = 0.
  const W = (z: number) => {
    if (z > 1e-6) return -Math.SQRT2 * Math.cos(Math.sqrt(z) / 2);
    if (z < -1e-6) return -Math.SQRT2 * Math.cosh(Math.sqrt(-z) / 2);
    return -Math.SQRT2 * (1 - z / 8);
  };
  const yOf = (z: number) => r1 + r2 + A * W(z);
  const tOf = (z: number) => {
    const y = yOf(z);
    if (!(y > 0)) return -1;
    const C = stumpffC(z);
    const chi = Math.sqrt(y / C);
    return (chi * chi * chi * stumpffS(z) + A * Math.sqrt(y)) / sqrtMu;
  };

  // Bracket: time of flight rises monotonically with z on (zMin, 4π²).
  let hi = TWO_PI * TWO_PI - 1e-9;
  let lo = -4;
  for (let k = 0; k < 12 && tOf(lo) > dt; k++) lo *= 2;
  if (!(tOf(lo) <= dt)) return null; // faster than this solver bothers with
  if (!(tOf(hi) >= dt)) return null; // would need more than one revolution
  for (let k = 0; k < 90; k++) {
    const mid = 0.5 * (lo + hi);
    const t = tOf(mid);
    if (t < dt) lo = mid;
    else hi = mid;
  }
  const z = 0.5 * (lo + hi);
  const y = yOf(z);
  if (!(y > 0)) return null;

  const k = Math.sqrt(mu / y);
  const w = W(z);
  const vr1 = k * (w + sgn * Math.sqrt((r2 * (1 + cosT)) / r1));
  const vt1 = k * Math.sqrt((r2 * (1 - cosT)) / r1);
  const vr2 = -k * (w + sgn * Math.sqrt((r1 * (1 + cosT)) / r2));
  const vt2 = k * Math.sqrt((r1 * (1 - cosT)) / r2);

  const p = (r1 * r2 * (1 - cosT)) / y;
  const energy = 0.5 * (vr1 * vr1 + vt1 * vt1) - mu / r1;
  const a = -mu / (2 * energy);
  const e = Math.sqrt(Math.max(0, 1 + (2 * energy * p) / mu));
  // e cos ν = p/r − 1,  e sin ν = v_r √(p/μ)
  const nu1 = Math.atan2(vr1 * Math.sqrt(p / mu), p / r1 - 1);
  return { vr1, vt1, vr2, vt2, a, p, e, nu1 };
}

export interface Lambert3 {
  v1: Vec3;
  v2: Vec3;
  /** Transfer angle about the Sun, measured the prograde way (radians). */
  dtheta: number;
  /** Unit normal of the transfer plane. */
  h: Vec3;
  planar: LambertPlanar;
}

/**
 * Lambert's problem between two position vectors, always choosing the prograde
 * direction (counter-clockwise seen from ecliptic north, like the planets).
 */
export function lambert(R1: Vec3, R2: Vec3, dt: number, mu: number): Lambert3 | null {
  const r1 = norm3(R1);
  const r2 = norm3(R2);
  const u1 = scale3(R1, 1 / r1);
  const u2 = scale3(R2, 1 / r2);
  let n = cross3(u1, u2);
  const nLen = norm3(n);
  const ang = Math.atan2(nLen, dot3(u1, u2)); // 0 … π
  let dtheta: number;
  let h: Vec3;
  if (nLen < 1e-9) {
    // Collinear: the plane is undefined; the ecliptic is the only sensible choice.
    h = [0, 0, 1];
    dtheta = ang < 1 ? 1e-9 : Math.PI;
  } else {
    n = scale3(n, 1 / nLen);
    if (n[2] >= 0) {
      h = n;
      dtheta = ang;
    } else {
      h = scale3(n, -1);
      dtheta = TWO_PI - ang;
    }
  }
  const planar = lambertPlanar(r1, r2, dtheta, dt, mu);
  if (!planar) return null;
  const t1 = cross3(h, u1);
  const t2 = cross3(h, u2);
  return {
    v1: add3(scale3(u1, planar.vr1), scale3(t1, planar.vt1)),
    v2: add3(scale3(u2, planar.vr2), scale3(t2, planar.vt2)),
    dtheta,
    h,
    planar,
  };
}

/** Points along the transfer arc from R1 to R2 (for drawing), in the same frame as R1. */
export function lambertArc(R1: Vec3, sol: Lambert3, n = 80): Vec3[] {
  const r1 = norm3(R1);
  const u1 = scale3(R1, 1 / r1);
  const t1 = cross3(sol.h, u1);
  const { p, e, nu1 } = sol.planar;
  const out: Vec3[] = [];
  for (let i = 0; i <= n; i++) {
    const th = (sol.dtheta * i) / n;
    const r = p / (1 + e * Math.cos(nu1 + th));
    if (!(r > 0) || !Number.isFinite(r)) continue;
    out.push(add3(scale3(u1, r * Math.cos(th)), scale3(t1, r * Math.sin(th))));
  }
  return out;
}

// ───────────────────────────── planets ─────────────────────────────

/**
 * Mean Keplerian elements at J2000 and their rates per Julian century, referred to
 * the mean ecliptic and equinox of J2000 (JPL, "Keplerian elements for approximate
 * positions of the major planets", valid 1800–2050). Good to a few arc-minutes:
 * plenty for a porkchop plot, not for flying a real mission.
 */
export interface Elements {
  name: string;
  /** a (AU), e, inclination (deg), mean longitude (deg), longitude of perihelion (deg), longitude of ascending node (deg) */
  el: readonly [number, number, number, number, number, number];
  /** the same six, per century */
  rate: readonly [number, number, number, number, number, number];
}

export const EARTH: Elements = {
  name: "Earth",
  el: [1.00000261, 0.01671123, -0.00001531, 100.46457166, 102.93768193, 0],
  rate: [0.00000562, -0.00004392, -0.01294668, 35999.37244981, 0.32327364, 0],
};

export const MARS: Elements = {
  name: "Mars",
  el: [1.52371034, 0.0933941, 1.84969142, -4.55343205, -23.94362959, 49.55953891],
  rate: [0.00001847, 0.00007882, -0.00813131, 19140.30268499, 0.44441088, -0.29257343],
};

export const VENUS: Elements = {
  name: "Venus",
  el: [0.72333566, 0.00677672, 3.39467605, 181.9790995, 131.60246718, 76.67984255],
  rate: [0.0000039, -0.00004107, -0.0007889, 58517.81538729, 0.00268329, -0.27769418],
};

export const JUPITER: Elements = {
  name: "Jupiter",
  el: [5.202887, 0.04838624, 1.30439695, 34.39644051, 14.72847983, 100.47390909],
  rate: [-0.00011607, -0.00013253, -0.00183714, 3034.74612775, 0.21252668, 0.20469106],
};

export interface PlanetState {
  r: Vec3;
  v: Vec3;
}

/**
 * Heliocentric position and velocity of a planet, `days` after J2000 (2000-01-01 12:00 TT).
 * With `ideal` the orbit is flattened into the ecliptic and made circular, keeping the
 * same semi-major axis and mean longitude — the textbook "circular, coplanar" model.
 */
export function planetState(pl: Elements, days: number, ideal = false): PlanetState {
  const T = days / 36525;
  const a = (pl.el[0] + pl.rate[0] * T) * AU;
  const L = (pl.el[3] + pl.rate[3] * T) * D2R;
  if (ideal) {
    const v = Math.sqrt(MU_SUN / a);
    return { r: [a * Math.cos(L), a * Math.sin(L), 0], v: [-v * Math.sin(L), v * Math.cos(L), 0] };
  }
  const e = pl.el[1] + pl.rate[1] * T;
  const inc = (pl.el[2] + pl.rate[2] * T) * D2R;
  const peri = (pl.el[4] + pl.rate[4] * T) * D2R;
  const node = (pl.el[5] + pl.rate[5] * T) * D2R;
  const argp = peri - node;
  const E = keplerE(L - peri, e);
  const b = Math.sqrt(1 - e * e);
  const xp = a * (Math.cos(E) - e);
  const yp = a * b * Math.sin(E);
  const rr = a * (1 - e * Math.cos(E));
  const k = Math.sqrt(MU_SUN * a) / rr;
  const vxp = -k * Math.sin(E);
  const vyp = k * b * Math.cos(E);
  const cw = Math.cos(argp), sw = Math.sin(argp);
  const cO = Math.cos(node), sO = Math.sin(node);
  const ci = Math.cos(inc), si = Math.sin(inc);
  const rot = (x: number, y: number): Vec3 => [
    (cw * cO - sw * sO * ci) * x + (-sw * cO - cw * sO * ci) * y,
    (cw * sO + sw * cO * ci) * x + (-sw * sO + cw * cO * ci) * y,
    sw * si * x + cw * si * y,
  ];
  return { r: rot(xp, yp), v: rot(vxp, vyp) };
}

// ───────────────────────────── dates ─────────────────────────────

const J2000_MS = Date.UTC(2000, 0, 1, 12, 0, 0);
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** Days after J2000 of a calendar date (UTC noon). Month is 1–12. */
export function daysFromDate(year: number, month: number, day: number): number {
  return (Date.UTC(year, month - 1, day, 12, 0, 0) - J2000_MS) / 86400000;
}

/** "14 Nov 2026" */
export function dateLabel(days: number, withYear = true): string {
  const d = new Date(J2000_MS + Math.round(days) * 86400000);
  const s = `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]}`;
  return withYear ? `${s} ${d.getUTCFullYear()}` : s;
}

/** Days-after-J2000 of the first of each month inside [d0, d1], with labels, for axis ticks. */
export function monthTicks(d0: number, d1: number, every = 1): { days: number; label: string }[] {
  const start = new Date(J2000_MS + d0 * 86400000);
  let y = start.getUTCFullYear();
  let m = start.getUTCMonth();
  const out: { days: number; label: string }[] = [];
  for (let guard = 0; guard < 200; guard++) {
    const t = (Date.UTC(y, m, 1, 12) - J2000_MS) / 86400000;
    if (t > d1) break;
    if (t >= d0 && m % every === 0) out.push({ days: t, label: m === 0 ? `Jan ’${String(y).slice(2)}` : MONTHS[m]! });
    m++;
    if (m > 11) {
      m = 0;
      y++;
    }
  }
  return out;
}

// ───────────────────────────── the porkchop grid ─────────────────────────────

export interface PorkchopCell {
  /** Departure characteristic energy C3 = v∞² (km²/s²). */
  c3: number;
  /** Arrival hyperbolic excess speed (km/s). */
  vinfArr: number;
  /** Transfer angle (radians). */
  dtheta: number;
}

export interface PorkchopGrid {
  dep: number[];
  arr: number[];
  /** cells[j][i] for arr[j], dep[i]; null where no sensible transfer exists. */
  cells: (PorkchopCell | null)[][];
  /** The cell with the lowest departure C3. */
  best: { i: number; j: number; c3: number } | null;
}

/** One Lambert solution between two planets, in mission-design units. */
export function transfer(from: Elements, to: Elements, depDays: number, arrDays: number, ideal: boolean) {
  const tof = (arrDays - depDays) * 86400;
  if (!(tof > 0)) return null;
  const p1 = planetState(from, depDays, ideal);
  const p2 = planetState(to, arrDays, ideal);
  const sol = lambert(p1.r, p2.r, tof, MU_SUN);
  if (!sol) return null;
  const vinfDep = sub3(sol.v1, p1.v);
  const vinfArr = sub3(sol.v2, p2.v);
  return { p1, p2, sol, vinfDep: norm3(vinfDep), vinfArr: norm3(vinfArr), c3: dot3(vinfDep, vinfDep) / 1e6 };
}

/** Departure-date × arrival-date grid of Lambert solutions. Bounded: at most 120 × 120 cells. */
export function porkchop(
  from: Elements, to: Elements, dep0: number, dep1: number, arr0: number, arr1: number, nDep: number, nArr: number, ideal: boolean,
  minTofDays = 60, maxTofDays = 520,
): PorkchopGrid {
  const nx = Math.max(2, Math.min(120, Math.round(nDep)));
  const ny = Math.max(2, Math.min(120, Math.round(nArr)));
  const dep = Array.from({ length: nx }, (_, i) => dep0 + ((dep1 - dep0) * i) / (nx - 1));
  const arr = Array.from({ length: ny }, (_, j) => arr0 + ((arr1 - arr0) * j) / (ny - 1));
  const s1 = dep.map((d) => planetState(from, d, ideal));
  const s2 = arr.map((d) => planetState(to, d, ideal));
  const cells: (PorkchopCell | null)[][] = [];
  let best: PorkchopGrid["best"] = null;
  for (let j = 0; j < ny; j++) {
    const row: (PorkchopCell | null)[] = [];
    for (let i = 0; i < nx; i++) {
      const tofDays = arr[j]! - dep[i]!;
      if (tofDays < minTofDays || tofDays > maxTofDays) {
        row.push(null);
        continue;
      }
      const sol = lambert(s1[i]!.r, s2[j]!.r, tofDays * 86400, MU_SUN);
      if (!sol) {
        row.push(null);
        continue;
      }
      const d1 = sub3(sol.v1, s1[i]!.v);
      const d2 = sub3(sol.v2, s2[j]!.v);
      const c3 = dot3(d1, d1) / 1e6;
      if (!Number.isFinite(c3)) {
        row.push(null);
        continue;
      }
      row.push({ c3, vinfArr: norm3(d2) / 1e3, dtheta: sol.dtheta });
      if (!best || c3 < best.c3) best = { i, j, c3 };
    }
    cells.push(row);
  }
  return { dep, arr, cells, best };
}
