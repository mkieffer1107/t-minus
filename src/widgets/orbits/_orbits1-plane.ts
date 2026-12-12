/**
 * Helpers for the 2-D orbit-plane figures of the first Orbits lessons (equal areas, conic
 * explorer, Kepler anomalies): a world → screen mapping and swept-sector paths.
 * Not a widget: files starting with "_" are never registered.
 *
 * World coordinates are the perifocal frame: focus at the origin, periapsis on +x, y up.
 */
import { keplerE } from "../lib";

export interface View {
  /** World x → screen x. */
  sx: (x: number) => number;
  /** World y → screen y (screen y grows downward). */
  sy: (y: number) => number;
  /** Pixels per world unit. */
  k: number;
}

/** A uniform-scale view with the world point (fx, fy) drawn at screen (cx, cy). */
export function viewAt(cx: number, cy: number, k: number, fx = 0, fy = 0): View {
  return { sx: (x) => cx + (x - fx) * k, sy: (y) => cy - (y - fy) * k, k };
}

/** Fit a world box into a screen box, keeping the aspect ratio, centred. */
export function fitBox(x0: number, x1: number, y0: number, y1: number, left: number, top: number, w: number, h: number): View {
  const k = Math.min(w / Math.max(1e-9, x1 - x0), h / Math.max(1e-9, y1 - y0));
  const cx = left + w / 2;
  const cy = top + h / 2;
  return viewAt(cx, cy, k, (x0 + x1) / 2, (y0 + y1) / 2);
}

/** Screen point for a world point. */
export const toScreen = (v: View, p: readonly [number, number]): [number, number] => [v.sx(p[0]), v.sy(p[1])];

/** Eccentric anomaly for an unwrapped mean anomaly (keeps whole turns, so it is monotonic in M). */
export function unwrappedE(M: number, e: number): number {
  const turns = Math.floor(M / (2 * Math.PI));
  return keplerE(M, e) + 2 * Math.PI * turns;
}

/** Point on the ellipse (focus at origin, periapsis on +x) at eccentric anomaly E. */
export const ellipseAtE = (a: number, e: number, E: number): [number, number] => [a * (Math.cos(E) - e), a * Math.sqrt(1 - e * e) * Math.sin(E)];

/**
 * SVG path of the region swept by the radius vector of an ellipse between mean anomalies
 * M0 and M1 (M1 > M0, radians): focus → orbit arc → focus. The arc is sampled uniformly in
 * eccentric anomaly, which stays smooth even close to periapsis on very eccentric orbits.
 */
export function sweptSector(v: View, a: number, e: number, M0: number, M1: number, n = 96): string {
  if (!(M1 > M0)) return "";
  const E0 = unwrappedE(M0, e);
  const E1 = unwrappedE(M1, e);
  const steps = Math.max(2, Math.ceil((n * (E1 - E0)) / (2 * Math.PI)) + 2);
  let d = `M${v.sx(0).toFixed(2)},${v.sy(0).toFixed(2)}`;
  for (let k = 0; k <= steps; k++) {
    const [x, y] = ellipseAtE(a, e, E0 + ((E1 - E0) * k) / steps);
    d += `L${v.sx(x).toFixed(2)},${v.sy(y).toFixed(2)}`;
  }
  return `${d}Z`;
}

/** Flight-path velocity on a conic, in the perifocal frame, per unit √(μ/p). */
export const perifocalVelocity = (e: number, nu: number): [number, number] => [-Math.sin(nu), e + Math.cos(nu)];
