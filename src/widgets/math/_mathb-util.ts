/**
 * Small helpers shared by the second-half maths figures (state space, numerical
 * integration, Fourier, linearization, probability, optimization).
 * Not a widget: files starting with "_" are never registered.
 */

/** Fixed-decimal number with a real minus sign, for SVG text and readouts. */
export function fx(x: number, digits = 2): string {
  if (!Number.isFinite(x)) return "—";
  const s = Math.abs(x).toFixed(digits);
  return x < 0 && Number(s) !== 0 ? `−${s}` : s;
}

export interface Eig2 {
  /** Real parts of the two eigenvalues (re1 ≥ re2). */
  re1: number;
  re2: number;
  /** Imaginary part magnitude (0 when the eigenvalues are real). */
  im: number;
  complex: boolean;
  tr: number;
  det: number;
}

/** Eigenvalues of the real 2×2 matrix [[a, b], [c, d]] from its trace and determinant. */
export function eig2(a: number, b: number, c: number, d: number): Eig2 {
  const tr = a + d;
  const det = a * d - b * c;
  const disc = tr * tr - 4 * det;
  if (disc < -1e-12) {
    return { re1: tr / 2, re2: tr / 2, im: Math.sqrt(-disc) / 2, complex: true, tr, det };
  }
  const root = Math.sqrt(Math.max(0, disc));
  return { re1: (tr + root) / 2, re2: (tr - root) / 2, im: 0, complex: false, tr, det };
}

/** "−0.30 ± 1.38j" or "−0.38, −2.62". */
export function eigText(e: Eig2, digits = 2): string {
  if (e.complex) return `${fx(e.re1, digits)} ± ${fx(e.im, digits)}j`;
  return `${fx(e.re1, digits)}, ${fx(e.re2, digits)}`;
}

/** Name of the 2-D equilibrium type, with a tone for readouts. */
export function classify2(e: Eig2): { name: string; tone: "good" | "warn" | "bad" } {
  const eps = 1e-9;
  if (e.det < -eps) return { name: "saddle (unstable)", tone: "bad" };
  if (Math.abs(e.det) <= eps) {
    return e.tr < -eps
      ? { name: "one mode decays, one never moves", tone: "warn" }
      : { name: e.tr > eps ? "unstable" : "drifts (double zero)", tone: e.tr > eps ? "bad" : "warn" };
  }
  if (e.complex) {
    if (Math.abs(e.tr) <= eps) return { name: "center (oscillates forever)", tone: "warn" };
    return e.tr < 0 ? { name: "stable spiral", tone: "good" } : { name: "unstable spiral", tone: "bad" };
  }
  return e.tr < 0 ? { name: "stable node", tone: "good" } : { name: "unstable node", tone: "bad" };
}

/** Deterministic PRNG (mulberry32): the same seed always gives the same sequence. */
export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** `n` standard-normal samples from a seed (Box–Muller). */
export function gaussianSamples(n: number, seed: number): number[] {
  const rnd = mulberry32(seed);
  const out = new Array<number>(n);
  for (let i = 0; i < n; i += 2) {
    const u = Math.max(rnd(), 1e-12);
    const v = rnd();
    const r = Math.sqrt(-2 * Math.log(u));
    out[i] = r * Math.cos(2 * Math.PI * v);
    if (i + 1 < n) out[i + 1] = r * Math.sin(2 * Math.PI * v);
  }
  return out;
}

/** Mean and (population) standard deviation of a list. */
export function meanStd(xs: readonly number[]): { mean: number; std: number } {
  if (xs.length === 0) return { mean: 0, std: 0 };
  let s = 0;
  for (const x of xs) s += x;
  const mean = s / xs.length;
  let q = 0;
  for (const x of xs) q += (x - mean) * (x - mean);
  return { mean, std: Math.sqrt(q / xs.length) };
}

/**
 * Points for small arrowheads placed along a polyline every `every` pixels of arc length.
 * Returns triangles as SVG `points` strings.
 */
export function arrowheadsAlong(pts: readonly (readonly [number, number])[], every: number, size = 7, first = every * 0.5): string[] {
  const out: string[] = [];
  let acc = 0;
  let next = first;
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1]!;
    const [x1, y1] = pts[i]!;
    const seg = Math.hypot(x1 - x0, y1 - y0);
    if (!(seg > 0) || !Number.isFinite(seg)) continue;
    while (acc + seg >= next) {
      const f = (next - acc) / seg;
      const px = x0 + (x1 - x0) * f;
      const py = y0 + (y1 - y0) * f;
      const ux = (x1 - x0) / seg;
      const uy = (y1 - y0) / seg;
      const bx = px - ux * size;
      const by = py - uy * size;
      const w = size * 0.5;
      out.push(`${(px + ux * size * 0.4).toFixed(1)},${(py + uy * size * 0.4).toFixed(1)} ${(bx - uy * w).toFixed(1)},${(by + ux * w).toFixed(1)} ${(bx + uy * w).toFixed(1)},${(by - ux * w).toFixed(1)}`);
      next += every;
      if (out.length > 60) return out;
    }
    acc += seg;
  }
  return out;
}
