/**
 * Small helpers shared by the second-half Control figures (LQR, sampled control, Kalman filters, TVC).
 * Not a widget: files starting with "_" are never registered.
 */

/** Fixed-decimal number with a real minus sign, for SVG text and readouts. */
export function fx(x: number, digits = 2): string {
  if (!Number.isFinite(x)) return "—";
  const s = Math.abs(x).toFixed(digits);
  return x < 0 && Number(s) !== 0 ? `−${s}` : s;
}

/** Gain as decibels, "+18.2 dB" / "−6.0 dB" / "∞". */
export function dbText(ratio: number, digits = 1): string {
  if (!(ratio > 0)) return "—";
  if (!Number.isFinite(ratio)) return "∞";
  const db = 20 * Math.log10(ratio);
  return `${db >= 0 ? "+" : "−"}${Math.abs(db).toFixed(digits)} dB`;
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
export function gaussians(n: number, seed: number): number[] {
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

export type Complex = { re: number; im: number };

/**
 * All complex roots of  c[0]·xⁿ + c[1]·xⁿ⁻¹ + … + c[n]  (c[0] ≠ 0) by the Durand–Kerner iteration.
 * Fine for the low orders (2–4) these figures need.
 */
export function polyRoots(c: readonly number[]): Complex[] {
  const n = c.length - 1;
  const lead = c[0] ?? 1;
  if (n < 1 || lead === 0) return [];
  const a = c.map((v) => v / lead);
  const z: Complex[] = [];
  // Start on a circle whose radius bounds the roots (Cauchy), at angles that avoid symmetry.
  let radius = 0;
  for (let k = 1; k <= n; k++) radius = Math.max(radius, Math.abs(a[k] ?? 0));
  radius = Math.max(0.5, Math.min(1 + radius, 1e6));
  for (let i = 0; i < n; i++) {
    const ang = 0.4 + (2 * Math.PI * i) / n;
    z.push({ re: radius * Math.cos(ang), im: radius * Math.sin(ang) });
  }
  for (let it = 0; it < 400; it++) {
    let moved = 0;
    for (let i = 0; i < n; i++) {
      const zi = z[i]!;
      // p(zi) by Horner
      let pr = 1;
      let pi = 0;
      for (let k = 1; k <= n; k++) {
        const nr = pr * zi.re - pi * zi.im + (a[k] ?? 0);
        const ni = pr * zi.im + pi * zi.re;
        pr = nr;
        pi = ni;
      }
      // q = Π (zi − zj)
      let qr = 1;
      let qi = 0;
      for (let j = 0; j < n; j++) {
        if (j === i) continue;
        const dr = zi.re - z[j]!.re;
        const di = zi.im - z[j]!.im;
        const nr = qr * dr - qi * di;
        const ni = qr * di + qi * dr;
        qr = nr;
        qi = ni;
      }
      const den = qr * qr + qi * qi;
      if (den < 1e-300) continue;
      const dr = (pr * qr + pi * qi) / den;
      const di = (pi * qr - pr * qi) / den;
      z[i] = { re: zi.re - dr, im: zi.im - di };
      moved = Math.max(moved, Math.abs(dr) + Math.abs(di));
    }
    if (moved < 1e-13) break;
  }
  return z.map((r) => ({ re: r.re, im: Math.abs(r.im) < 1e-9 * (1 + Math.abs(r.re)) ? 0 : r.im }));
}

/** Roots of s² + b·s + c as a display string: "−4.20 ± 4.24j" or "−2.00, −9.00". */
export function quadRootsText(b: number, c: number, digits = 2): string {
  const disc = b * b - 4 * c;
  if (disc < 0) return `${fx(-b / 2, digits)} ± ${fx(Math.sqrt(-disc) / 2, digits)}j`;
  const r = Math.sqrt(disc);
  return `${fx((-b + r) / 2, digits)}, ${fx((-b - r) / 2, digits)}`;
}

/** Keep every `stride`-th point (and the last) so long simulations plot quickly. */
export function thin<T>(pts: readonly T[], maxPoints = 600): T[] {
  if (pts.length <= maxPoints) return pts.slice();
  const stride = Math.ceil(pts.length / maxPoints);
  const out: T[] = [];
  for (let i = 0; i < pts.length; i += stride) out.push(pts[i]!);
  const last = pts[pts.length - 1]!;
  if (out[out.length - 1] !== last) out.push(last);
  return out;
}
