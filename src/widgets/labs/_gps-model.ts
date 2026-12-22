/**
 * GPS fix by Gauss–Newton least squares. Pure TypeScript; used by the GPS lab
 * widgets (as the reference and as the fallback when jax-js cannot load) and
 * by tests/gps-lab.test.ts.
 *
 * Units: kilometres throughout. The receiver clock bias b is carried as the
 * range-equivalent c·b, also in km, so every unknown has the same unit.
 *
 * Frame: an Earth-centred frame rotated so that x points east, y north and z
 * up through the lab's receiver site. The true receiver sits a few km from
 * the z axis, so near it the axes are the local east / north / up directions
 * (to within ~0.05°), which makes the geometry matrix and the DOPs readable.
 */

export const R_EARTH_KM = 6371;
/** GPS orbit radius (semi-major axis ≈ 26,560 km, altitude ≈ 20,200 km). */
export const R_GPS_KM = 26_560;
export const C_KM_S = 299_792.458;

export type Vec3 = [number, number, number];

/** A satellite as the receiver sees it, degrees. */
export interface SkySat {
  az: number;
  el: number;
}

/** Hidden truth: east, north, up (km, Earth-centred) and c·b (km ≈ 214 µs of clock error). */
export const TRUTH: readonly number[] = [3.172, -1.846, 6371.284, 64.2];

/** Lowest elevation a satellite may be dragged to, degrees. */
export const EL_MASK = 5;

/**
 * Eight satellites in a mediocre-but-workable default sky: GDOP ≈ 3.2 for six and still ≈ 2.3 for all
 * eight, so getting below 2 takes moving a satellite or two down towards the horizon, not just adding more.
 */
export const DEFAULT_SKY: readonly SkySat[] = [
  { az: 40, el: 62 },
  { az: 115, el: 38 },
  { az: 200, el: 55 },
  { az: 290, el: 30 },
  { az: 330, el: 70 },
  { az: 160, el: 18 },
  { az: 250, el: 25 },
  { az: 70, el: 25 },
];

const D2R = Math.PI / 180;

/** Unit vector (east, north, up) towards azimuth/elevation in degrees. */
export function losFromAzEl(az: number, el: number): Vec3 {
  const a = az * D2R;
  const e = el * D2R;
  return [Math.sin(a) * Math.cos(e), Math.cos(a) * Math.cos(e), Math.sin(e)];
}

/** Where a GPS satellite at (az, el) seen from `rx` actually is: on the orbit sphere along that line of sight. */
export function satFromSky(rx: readonly number[], s: SkySat): Vec3 {
  const u = losFromAzEl(s.az, s.el);
  const xu = rx[0]! * u[0] + rx[1]! * u[1] + rx[2]! * u[2];
  const xx = rx[0]! ** 2 + rx[1]! ** 2 + rx[2]! ** 2;
  const rho = -xu + Math.sqrt(xu * xu - xx + R_GPS_KM * R_GPS_KM);
  return [rx[0]! + rho * u[0], rx[1]! + rho * u[1], rx[2]! + rho * u[2]];
}

export function geomRange(s: readonly number[], p: readonly number[]): number {
  return Math.hypot(s[0]! - p[0]!, s[1]! - p[1]!, s[2]! - p[2]!);
}

/**
 * The pseudorange model ρ̂ᵢ = ‖sᵢ − x‖ + c·b. `p` is [x, y, z, cb] with the
 * clock, or [x, y, z] without (then the clock bias is assumed zero).
 */
export function modelRanges(sats: readonly Vec3[], p: readonly number[]): number[] {
  const cb = p.length > 3 ? p[3]! : 0;
  return sats.map((s) => geomRange(s, p) + cb);
}

/** Analytic Jacobian ∂ρ̂ᵢ/∂p: row i = [−(sᵢ − x)/‖sᵢ − x‖, 1]. */
export function analyticJacobian(sats: readonly Vec3[], p: readonly number[]): number[][] {
  return sats.map((s) => {
    const r = geomRange(s, p) || 1;
    const row = [-(s[0] - p[0]!) / r, -(s[1] - p[1]!) / r, -(s[2] - p[2]!) / r];
    if (p.length > 3) row.push(1);
    return row;
  });
}

// ───────────────────────────── small linear algebra ─────────────────────────────

export function transpose(A: readonly (readonly number[])[]): number[][] {
  const m = A.length;
  const n = A[0]?.length ?? 0;
  return Array.from({ length: n }, (_, j) => Array.from({ length: m }, (_, i) => A[i]![j]!));
}

/** AᵀA for an m×n matrix. */
export function normalMatrix(H: readonly (readonly number[])[]): number[][] {
  const n = H[0]?.length ?? 0;
  const N = Array.from({ length: n }, () => new Array<number>(n).fill(0));
  for (const row of H) for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) N[i]![j]! += row[i]! * row[j]!;
  return N;
}

/** Aᵀv for an m×n matrix and an m-vector. */
export function atv(H: readonly (readonly number[])[], v: readonly number[]): number[] {
  const n = H[0]?.length ?? 0;
  const g = new Array<number>(n).fill(0);
  H.forEach((row, k) => {
    for (let i = 0; i < n; i++) g[i]! += row[i]! * v[k]!;
  });
  return g;
}

/** Solve A x = b by Gaussian elimination with partial pivoting. Returns NaNs if singular. */
export function solve(A: readonly (readonly number[])[], b: readonly number[]): number[] {
  const n = b.length;
  const M = A.map((r, i) => [...r, b[i]!]);
  for (let c = 0; c < n; c++) {
    let piv = c;
    for (let r = c + 1; r < n; r++) if (Math.abs(M[r]![c]!) > Math.abs(M[piv]![c]!)) piv = r;
    if (!(Math.abs(M[piv]![c]!) > 1e-300)) return new Array<number>(n).fill(NaN);
    [M[c], M[piv]] = [M[piv]!, M[c]!];
    for (let r = 0; r < n; r++) {
      if (r === c) continue;
      const f = M[r]![c]! / M[c]![c]!;
      if (f !== 0) for (let k = c; k <= n; k++) M[r]![k]! -= f * M[c]![k]!;
    }
  }
  return M.map((r, i) => r[n]! / r[i]!);
}

export function invert(A: readonly (readonly number[])[]): number[][] {
  const n = A.length;
  const cols = Array.from({ length: n }, (_, j) => solve(A, Array.from({ length: n }, (_, i) => (i === j ? 1 : 0))));
  return transpose(cols);
}

// ───────────────────────────── one Gauss–Newton step ─────────────────────────────

export interface StepResult {
  /** Geometry matrix (Jacobian) at the current estimate, m × n. */
  H: number[][];
  /** Residuals ρᵢ − ρ̂ᵢ at the current estimate, km. */
  resid: number[];
  /** The update the normal equations ask for, km. */
  dp: number[];
}

/** Everything a numerical engine has to supply. Arrays are plain JS numbers. */
export interface Engine {
  kind: "jax" | "analytic";
  /** Jacobian of the pseudorange model at p, m × n (rows = satellites). */
  jacobian(sats: readonly Vec3[], p: readonly number[]): number[][];
  /** Residuals, Jacobian and Gauss–Newton update at p. */
  step(sats: readonly Vec3[], rho: readonly number[], p: readonly number[]): StepResult;
  /** (HᵀH + RIDGE·I)⁻¹ — the cofactor matrix behind the DOPs. */
  cofactor(H: readonly (readonly number[])[]): number[][];
  /** `n` fixes, each from `iters` Gauss–Newton steps starting at `start`, with fresh N(0, σ²) noise (σ in km) on `rhoClean`. */
  monteCarlo(sats: readonly Vec3[], rhoClean: readonly number[], start: readonly number[], sigmaKm: number, n: number, seed: number, iters?: number): number[][];
}

/**
 * Added to the diagonal of HᵀH before it is inverted for the DOPs. It changes a DOP that means something by less than
 * one part in 10,000. With satellites all at one elevation HᵀH has no inverse, and what comes out is down to rounding;
 * with this the DOPs that are lost (height, clock) come out enormous and the ones that are not (horizontal) come out right.
 */
export const RIDGE = 1e-10;
/** A GDOP this large means the sky cannot give a fix. */
export const NO_FIX_DOP = 1000;

export function gnStep(sats: readonly Vec3[], rho: readonly number[], p: readonly number[], jac = analyticJacobian): StepResult {
  const H = jac(sats, p);
  const pred = modelRanges(sats, p);
  const resid = rho.map((r, i) => r - pred[i]!);
  const dp = solve(normalMatrix(H), atv(H, resid));
  return { H, resid, dp };
}

export const analyticEngine: Engine = {
  kind: "analytic",
  jacobian: analyticJacobian,
  step: (sats, rho, p) => gnStep(sats, rho, p),
  cofactor: (H) => invert(normalMatrix(H).map((r, i) => r.map((v, j) => (i === j ? v + RIDGE : v)))),
  monteCarlo(sats, rhoClean, start, sigmaKm, n, seed, iters = 2) {
    const z = gaussians(seed, n * sats.length);
    const out: number[][] = [];
    for (let k = 0; k < n; k++) {
      const rho = rhoClean.map((r, i) => r + sigmaKm * z[k * sats.length + i]!);
      let p = [...start];
      for (let it = 0; it < iters; it++) {
        const { dp } = gnStep(sats, rho, p);
        p = p.map((v, i) => v + dp[i]!);
      }
      out.push(p);
    }
    return out;
  },
};

export function addVec(a: readonly number[], b: readonly number[]): number[] {
  return a.map((v, i) => v + (b[i] ?? 0));
}

/** Iterate Gauss–Newton until the update is below `tolKm` (default 1 mm) or `maxIter`. Returns every iterate. */
export function solveFix(
  sats: readonly Vec3[], rho: readonly number[], start: readonly number[], engine: Engine = analyticEngine, maxIter = 12, tolKm = 1e-6,
): number[][] {
  const out = [[...start]];
  for (let k = 0; k < maxIter; k++) {
    const { dp } = engine.step(sats, rho, out[out.length - 1]!);
    if (!dp.every(Number.isFinite)) break;
    out.push(addVec(out[out.length - 1]!, dp));
    if (Math.hypot(dp[0]!, dp[1]!, dp[2]!) < tolKm) break;
  }
  return out;
}

// ───────────────────────────── dilution of precision ─────────────────────────────

export interface Dop {
  gdop: number;
  pdop: number;
  hdop: number;
  vdop: number;
  /** Time DOP (in units of c·b); 0 when the clock is not solved for. */
  tdop: number;
}

/** DOPs from the cofactor matrix Q = (HᵀH)⁻¹, with x, y, z = east, north, up. */
export function dopFromQ(Q: readonly (readonly number[])[]): Dop {
  const d = (i: number) => Q[i]?.[i] ?? 0;
  const ok = (v: number) => (Number.isFinite(v) && v >= 0 ? Math.sqrt(v) : Infinity);
  const tr = Q.reduce((s, _, i) => s + d(i), 0);
  return {
    gdop: ok(tr),
    pdop: ok(d(0) + d(1) + d(2)),
    hdop: ok(d(0) + d(1)),
    vdop: ok(d(2)),
    tdop: Q.length > 3 ? ok(d(3)) : 0,
  };
}

// ───────────────────────────── statistics ─────────────────────────────

/** Seeded standard normal deviates (mulberry32 + Box–Muller). */
export function gaussians(seed: number, n: number): number[] {
  let a = (seed * 2654435761) >>> 0 || 1;
  const rnd = () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const out: number[] = [];
  while (out.length < n) {
    const u = Math.max(1e-12, rnd());
    const v = rnd();
    const r = Math.sqrt(-2 * Math.log(u));
    out.push(r * Math.cos(2 * Math.PI * v), r * Math.sin(2 * Math.PI * v));
  }
  return out.slice(0, n);
}

/** Sample mean and covariance of 2-D points. */
export function cov2(pts: readonly (readonly number[])[]): { mean: [number, number]; cov: [[number, number], [number, number]] } {
  const n = Math.max(1, pts.length);
  let mx = 0;
  let my = 0;
  for (const p of pts) {
    mx += p[0]!;
    my += p[1]!;
  }
  mx /= n;
  my /= n;
  let sxx = 0;
  let syy = 0;
  let sxy = 0;
  for (const p of pts) {
    sxx += (p[0]! - mx) ** 2;
    syy += (p[1]! - my) ** 2;
    sxy += (p[0]! - mx) * (p[1]! - my);
  }
  const d = Math.max(1, n - 1);
  return { mean: [mx, my], cov: [[sxx / d, sxy / d], [sxy / d, syy / d]] };
}

/** 1-σ ellipse of a 2×2 covariance: semi-axes a ≥ b and the angle of a from +x (radians). */
export function ellipse(c: readonly (readonly number[])[]): { a: number; b: number; angle: number } {
  const xx = c[0]![0]!;
  const yy = c[1]![1]!;
  const xy = c[0]![1]!;
  const tr = xx + yy;
  const disc = Math.sqrt(Math.max(0, ((xx - yy) / 2) ** 2 + xy * xy));
  const l1 = tr / 2 + disc;
  const l2 = Math.max(0, tr / 2 - disc);
  return { a: Math.sqrt(Math.max(0, l1)), b: Math.sqrt(l2), angle: 0.5 * Math.atan2(2 * xy, xx - yy) };
}

/** A lab "problem": satellite positions and the pseudoranges a receiver would measure. */
export function makeProblem(sky: readonly SkySat[], sigmaKm: number, seed: number) {
  const sats = sky.map((s) => satFromSky(TRUTH, s));
  const rhoClean = modelRanges(sats, TRUTH);
  const z = gaussians(seed, sats.length);
  const rho = rhoClean.map((r, i) => r + sigmaKm * z[i]!);
  return { sats, rhoClean, rho };
}

// ───────────────────────────── flatland (2-D) ─────────────────────────────

/**
 * Best point for circles of radius rᵢ about centres tᵢ in the plane: minimise
 * Σ(‖tᵢ − x‖ − rᵢ)² by damped Gauss–Newton (Levenberg–Marquardt). The sum can have
 * more than one dip, so the search starts from the centroid and from every dip met on a
 * walk around the smallest circle, and keeps the lowest. Transmitters on one line fit two
 * mirror-image points equally well; then the one nearer the origin is kept. Returns the
 * point and the RMS radial miss (how far the circles are from meeting there).
 */
export function flatFit(tx: readonly (readonly [number, number])[], r: readonly number[]): { x: number; y: number; rms: number } {
  const sum = (x: number, y: number) => tx.reduce((s, t, i) => s + (Math.hypot(x - t[0], y - t[1]) - r[i]!) ** 2, 0);
  const descend = (x0: number, y0: number) => {
    let x = x0;
    let y = y0;
    let s = sum(x, y);
    let damp = 1e-3;
    for (let it = 0; it < 80 && damp < 1e6; it++) {
      const H: number[][] = [];
      const res: number[] = [];
      tx.forEach((t, i) => {
        const d = Math.hypot(x - t[0], y - t[1]) || 1e-9;
        H.push([(x - t[0]) / d, (y - t[1]) / d]);
        res.push(r[i]! - d);
      });
      const N = normalMatrix(H);
      N[0]![0]! += damp;
      N[1]![1]! += damp;
      const dp = solve(N, atv(H, res));
      if (!dp.every(Number.isFinite)) break;
      const next = sum(x + dp[0]!, y + dp[1]!);
      // Take the step only if the circles meet better there; otherwise try a shorter one.
      if (next <= s) {
        x += dp[0]!;
        y += dp[1]!;
        s = next;
        damp = Math.max(1e-12, damp / 10);
      } else damp *= 10;
      if (Math.hypot(dp[0]!, dp[1]!) < 1e-9) break;
    }
    return { x, y, s };
  };

  // A little off the centroid: at the exact centroid of a symmetric layout the Jacobian is degenerate.
  let best = descend(tx.reduce((s, t) => s + t[0], 0) / tx.length + 1.3, tx.reduce((s, t) => s + t[1], 0) / tx.length + 0.7);
  const small = r.indexOf(Math.min(...r));
  const STEPS = 96;
  const ring = Array.from({ length: STEPS }, (_, k) => {
    const a = (k / STEPS) * 2 * Math.PI;
    const x = tx[small]![0] + Math.max(10, r[small]!) * Math.cos(a);
    const y = tx[small]![1] + Math.max(10, r[small]!) * Math.sin(a);
    return { x, y, s: sum(x, y) };
  });
  ring.forEach((q, k) => {
    if (q.s > ring[(k + 1) % STEPS]!.s || q.s > ring[(k + STEPS - 1) % STEPS]!.s) return;
    const c = descend(q.x, q.y);
    const tie = Math.abs(c.s - best.s) < 1e-6;
    if (tie ? Math.hypot(c.x, c.y) < Math.hypot(best.x, best.y) - 1e-3 : c.s < best.s) best = c;
  });
  return { x: best.x, y: best.y, rms: Math.sqrt(best.s / tx.length) };
}
