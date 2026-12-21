/**
 * Closed-form beam results for the beam-diagrams figure, in normalised units:
 * span L = 1, total load = 1 and EI = 1. Multiply by the real P (or W = wL), L and EI.
 * Conventions: x runs left to right; shear V is the sum of the upward forces to the left of the cut;
 * bending moment M is positive when the beam sags; deflection y is positive downward; dM/dx = V.
 * Not a widget: files starting with "_" are never registered.
 */

export type Support = "cantilever" | "simple";
export type LoadKind = "point" | "uniform";

export interface BeamCurves {
  /** Uniform grid of x in [0, 1]. */
  x: number[];
  /** Bending moment at each x. */
  M: number[];
  /** Downward deflection at each x. */
  y: number[];
  /** Shear force as a polyline (exact, so a point load shows as a step). */
  V: [number, number][];
}

/** The load position is clamped so that a simply supported load never sits on a support. */
export function clampPosition(support: Support, a: number): number {
  return support === "simple" ? Math.min(0.97, Math.max(0.03, a)) : Math.min(1, Math.max(0.03, a));
}

/** The grid of 1/200 puts a point at every load position of the slider (steps of 0.01), so the peak under the load is exact. */
export function beamCurves(support: Support, load: LoadKind, aIn: number, n = 200): BeamCurves {
  const a = clampPosition(support, aIn);
  const b = 1 - a;
  const x: number[] = [];
  const M: number[] = [];
  const y: number[] = [];
  for (let i = 0; i <= n; i++) {
    const xi = i / n;
    x.push(xi);
    if (support === "cantilever" && load === "point") {
      M.push(xi < a ? -(a - xi) : 0);
      y.push(xi <= a ? (xi * xi * (3 * a - xi)) / 6 : (a * a * (3 * xi - a)) / 6);
    } else if (support === "cantilever") {
      M.push(-((1 - xi) ** 2) / 2);
      y.push((xi * xi * (6 - 4 * xi + xi * xi)) / 24);
    } else if (load === "point") {
      M.push(xi <= a ? b * xi : a * (1 - xi));
      y.push(xi <= a ? (b * xi * (1 - b * b - xi * xi)) / 6 : (a * (1 - xi) * (1 - a * a - (1 - xi) ** 2)) / 6);
    } else {
      M.push((xi * (1 - xi)) / 2);
      y.push((xi * (1 - 2 * xi * xi + xi ** 3)) / 24);
    }
  }
  let V: [number, number][];
  if (support === "cantilever" && load === "point") V = [[0, 1], [a, 1], [a, 0], [1, 0]];
  else if (support === "cantilever") V = [[0, 1], [1, 0]];
  else if (load === "point") V = [[0, b], [a, b], [a, b - 1], [1, b - 1]];
  else V = [[0, 0.5], [1, -0.5]];
  return { x, M, y, V };
}

/** Largest possible |M|, |V| and deflection over all load positions, used to fix each case's drawing scale. */
export function caseMax(support: Support, load: LoadKind): { V: number; M: number; y: number } {
  if (support === "cantilever") return load === "point" ? { V: 1, M: 1, y: 1 / 3 } : { V: 1, M: 0.5, y: 1 / 8 };
  return load === "point" ? { V: 1, M: 0.25, y: 1 / 48 } : { V: 0.5, M: 0.125, y: 5 / 384 };
}

export function peak(values: readonly number[], xs: readonly number[]): { v: number; x: number } {
  let best = 0;
  let at = 0;
  for (let i = 0; i < values.length; i++) {
    if (Math.abs(values[i]) > Math.abs(best) + 1e-12) {
      best = values[i];
      at = xs[i];
    }
  }
  return { v: best, x: at };
}
