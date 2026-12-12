/**
 * Helpers for the orbits-3 figures (constellation viewer, porkchop plot, Lagrange points).
 * Not a widget: files starting with "_" are never registered.
 */

/** Earth: equatorial radius (km), μ (km³/s²), sidereal spin rate (rad/s). */
export const RE_KM = 6378;
export const MU_KM = 398600.4418;
export const W_EARTH = (2 * Math.PI) / 86164.09;

/**
 * Earth central angle λ (radians) from the sub-satellite point to the edge of the footprint,
 * for altitude z (km) and minimum elevation ε (radians):  λ = arccos(R cos ε / (R + z)) − ε.
 */
export function footprintAngle(zKm: number, eps: number): number {
  const s = Math.min(1, (RE_KM / (RE_KM + Math.max(1, zKm))) * Math.cos(eps));
  return Math.max(0, Math.acos(s) - eps);
}

/** Line segments of the contour f = level over a regular grid (marching squares). */
export type Seg = [number, number, number, number];

/**
 * Marching squares. `f(i, j)` gives the value at column i, row j (or NaN where undefined);
 * the result is in grid coordinates (i, j as floats). Cells with an undefined corner are skipped.
 */
export function contour(f: (i: number, j: number) => number, nx: number, ny: number, level: number): Seg[] {
  const out: Seg[] = [];
  for (let j = 0; j < ny - 1; j++) {
    for (let i = 0; i < nx - 1; i++) {
      const a = f(i, j) - level; // (i, j)
      const b = f(i + 1, j) - level; // (i+1, j)
      const c = f(i + 1, j + 1) - level; // (i+1, j+1)
      const d = f(i, j + 1) - level; // (i, j+1)
      if (!Number.isFinite(a) || !Number.isFinite(b) || !Number.isFinite(c) || !Number.isFinite(d)) continue;
      const pts: [number, number][] = [];
      if (a < 0 !== b < 0) pts.push([i + a / (a - b), j]);
      if (b < 0 !== c < 0) pts.push([i + 1, j + b / (b - c)]);
      if (c < 0 !== d < 0) pts.push([i + 1 - c / (c - d), j + 1]);
      if (d < 0 !== a < 0) pts.push([i, j + 1 - d / (d - a)]);
      if (pts.length === 2) out.push([pts[0]![0], pts[0]![1], pts[1]![0], pts[1]![1]]);
      else if (pts.length === 4) {
        out.push([pts[0]![0], pts[0]![1], pts[1]![0], pts[1]![1]]);
        out.push([pts[2]![0], pts[2]![1], pts[3]![0], pts[3]![1]]);
      }
    }
  }
  return out;
}
