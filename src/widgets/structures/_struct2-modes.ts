/**
 * Free-free Euler–Bernoulli beam: the maths behind the bending-modes figure.
 * Not a widget: files starting with "_" are never registered.
 */

/** β_n L for the first three free-free bending modes (roots of cos x cosh x = 1). */
export const LAMBDA = [4.730040745, 7.853204624, 10.99560784] as const;

/** Frequency of mode n (1-based) in Hz for stiffness EI (N·m²), total mass (kg) and length (m), uniform beam. */
export function modeFreq(n: 1 | 2 | 3, EI: number, mass: number, L: number): number {
  const lam = LAMBDA[n - 1];
  return ((lam * lam) / (2 * Math.PI)) * Math.sqrt(EI / (mass * L ** 3));
}

/** Unnormalised shape of mode n, and its peak magnitude on a 201-point grid (found once per mode, not per call). */
const RAW = LAMBDA.map((lam) => {
  const sig = (Math.cosh(lam) - Math.cos(lam)) / (Math.sinh(lam) - Math.sin(lam));
  const raw = (u: number) => Math.cosh(lam * u) + Math.cos(lam * u) - sig * (Math.sinh(lam * u) + Math.sin(lam * u));
  let peak = 0;
  for (let i = 0; i <= 200; i++) peak = Math.max(peak, Math.abs(raw(i / 200)));
  return { raw, peak };
});

/** Mode shape at ξ = x/L in [0, 1], normalised to a peak magnitude of 1. */
export function modeShape(n: 1 | 2 | 3, xi: number): number {
  const { raw, peak } = RAW[n - 1]!;
  return raw(xi) / peak;
}

/** Positions (ξ) of the nodes, found numerically. */
export function nodes(n: 1 | 2 | 3): number[] {
  const out: number[] = [];
  let prev = modeShape(n, 0);
  for (let i = 1; i <= 2000; i++) {
    const xi = i / 2000;
    const v = modeShape(n, xi);
    if (prev * v < 0) out.push(xi - (1 / 2000) * (v / (v - prev)));
    prev = v;
  }
  return out;
}
