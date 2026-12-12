/**
 * Illustrative de Laval nozzle geometry shared by the nozzle-flow figures (batch prop-1).
 *
 * Lengths are in throat radii (r = 1 at the throat). The shape is a drawing aid: a cylindrical
 * chamber, a smooth cosine contraction and a bell-like divergence with a rounded throat. The flow
 * model only ever uses the local area ratio A/A* = r², so the details do not affect the physics.
 */
import { machFromArea, stagnationP, stagnationRho, stagnationT } from "./_propa-gas";

/** Chamber radius in throat radii (contraction ratio A_c/A_t = 4). */
export const R_CHAMBER = 2;
const L_CHAMBER = 2.2;
const L_CONVERGE = 1.8;

export interface NozzleGeometry {
  /** Exit radius, throat radii. */
  re: number;
  /** Axial position of the chamber's closed end (negative), the throat (0) and the exit. */
  x0: number;
  xe: number;
  /** Radius at axial position x. */
  radius: (x: number) => number;
}

/** Nozzle with expansion ratio ε = A_e/A_t. */
export function nozzleGeometry(eps: number): NozzleGeometry {
  const re = Math.sqrt(Math.max(1, eps));
  // An "80% bell": about 0.8 × the length of a 15° half-angle cone with the same exit.
  const L = Math.max(1.2, (0.8 * (re - 1)) / Math.tan((15 * Math.PI) / 180));
  const x0 = -(L_CHAMBER + L_CONVERGE);
  const radius = (x: number) => {
    if (x <= -L_CONVERGE) return R_CHAMBER;
    if (x <= 0) {
      const t = (x + L_CONVERGE) / L_CONVERGE; // 0 → 1
      return 1 + (R_CHAMBER - 1) * 0.5 * (1 + Math.cos(Math.PI * t));
    }
    const t = Math.min(1, x / L);
    // Steep just downstream of a rounded throat, flattening towards the exit.
    return 1 + (re - 1) * (2 * t - t * t) * (1 - Math.exp(-t / 0.06));
  };
  return { re, x0, xe: L, radius };
}

export interface FlowPoint {
  x: number;
  r: number;
  /** Local area ratio A/A*. */
  ar: number;
  M: number;
  /** p/p0, T/T0, ρ/ρ0 */
  p: number;
  T: number;
  rho: number;
}

/** Isentropic, choked flow along the nozzle: subsonic up to the throat, supersonic after it. */
export function flowAlong(geom: NozzleGeometry, g: number, n = 180): FlowPoint[] {
  const out: FlowPoint[] = [];
  for (let i = 0; i <= n; i++) {
    const x = geom.x0 + ((geom.xe - geom.x0) * i) / n;
    const r = geom.radius(x);
    const ar = r * r;
    const M = x < 0 ? machFromArea(ar, g, false) : machFromArea(ar, g, true);
    out.push({ x, r, ar, M, p: 1 / stagnationP(M, g), T: 1 / stagnationT(M, g), rho: 1 / stagnationRho(M, g) });
  }
  return out;
}

/** SVG path of the nozzle wall (upper and lower) scaled into a box. */
export function wallPaths(
  geom: NozzleGeometry,
  map: (x: number, r: number) => [number, number],
  n = 120,
): { upper: string; lower: string; outline: string } {
  const pts: [number, number][] = [];
  for (let i = 0; i <= n; i++) {
    const x = geom.x0 + ((geom.xe - geom.x0) * i) / n;
    pts.push([x, geom.radius(x)]);
  }
  const up = pts.map(([x, r]) => map(x, r));
  const lo = pts.map(([x, r]) => map(x, -r));
  const d = (ps: [number, number][]) => ps.map(([a, b], i) => `${i ? "L" : "M"}${a.toFixed(1)},${b.toFixed(1)}`).join(" ");
  const outline = `${d(up)} ${lo
    .slice()
    .reverse()
    .map(([a, b]) => `L${a.toFixed(1)},${b.toFixed(1)}`)
    .join(" ")} Z`;
  return { upper: d(up), lower: d(lo), outline };
}
