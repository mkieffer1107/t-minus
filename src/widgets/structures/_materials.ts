/**
 * Typical room-temperature properties of the structural materials used in the
 * Structures & Materials figures. These are representative handbook-style values
 * for teaching, not design allowables: real numbers depend on temper, product
 * form, grain direction, temperature and how the statistics are done.
 * Not a widget: files starting with "_" are never registered.
 */

export interface Material {
  id: MaterialId;
  /** Full name for readouts and captions. */
  name: string;
  /** Short name for buttons and plot labels. */
  short: string;
  /** Density, kg/m³. */
  rho: number;
  /** Young's modulus, Pa. */
  E: number;
  /** 0.2 % offset yield strength, Pa. `null` for a brittle material that never yields. */
  sy: number | null;
  /** Ultimate tensile strength, Pa. */
  su: number;
  /** Engineering strain at the ultimate strength (start of necking). */
  eu: number;
  /** Engineering strain at fracture. */
  ef: number;
  /** Engineering stress at fracture as a fraction of the ultimate strength. */
  drop: number;
  /** Theme series colour (1–6). */
  color: number;
}

export type MaterialId = "alli" | "ss-soft" | "ss-hard" | "ti" | "cfrp" | "al6061" | "in718";

const GPa = 1e9;
const MPa = 1e6;

export const MATERIALS: Record<MaterialId, Material> = {
  alli: { id: "alli", name: "Aluminum–lithium 2195", short: "Al–Li", rho: 2700, E: 76 * GPa, sy: 550 * MPa, su: 590 * MPa, eu: 0.07, ef: 0.1, drop: 0.94, color: 2 },
  "ss-soft": { id: "ss-soft", name: "Stainless 304L, annealed", short: "Stainless, soft", rho: 7900, E: 195 * GPa, sy: 210 * MPa, su: 560 * MPa, eu: 0.4, ef: 0.55, drop: 0.8, color: 3 },
  "ss-hard": { id: "ss-hard", name: "Stainless 301, cold-rolled", short: "Stainless, cold-rolled", rho: 7900, E: 193 * GPa, sy: 965 * MPa, su: 1275 * MPa, eu: 0.06, ef: 0.09, drop: 0.93, color: 4 },
  ti: { id: "ti", name: "Titanium Ti-6Al-4V", short: "Titanium", rho: 4430, E: 114 * GPa, sy: 880 * MPa, su: 950 * MPa, eu: 0.08, ef: 0.14, drop: 0.88, color: 5 },
  cfrp: { id: "cfrp", name: "Carbon-fiber laminate (quasi-isotropic)", short: "CFRP", rho: 1600, E: 55 * GPa, sy: null, su: 600 * MPa, eu: 600 / 55000, ef: 600 / 55000, drop: 1, color: 1 },
  al6061: { id: "al6061", name: "Aluminum 6061-T6", short: "Al 6061", rho: 2700, E: 69 * GPa, sy: 275 * MPa, su: 310 * MPa, eu: 0.08, ef: 0.12, drop: 0.9, color: 2 },
  in718: { id: "in718", name: "Inconel 718", short: "Inconel 718", rho: 8200, E: 200 * GPa, sy: 1100 * MPa, su: 1300 * MPa, eu: 0.12, ef: 0.18, drop: 0.9, color: 6 },
};

/**
 * Ramberg–Osgood hardening exponent chosen so that the curve
 *   ε = σ/E + 0.002 (σ/σ_y)^n
 * passes through the ultimate point (ε_u, σ_u).
 */
export function hardeningExponent(m: Material): number {
  if (m.sy === null) return Infinity;
  const plastic = Math.max(0.0021, m.eu - m.su / m.E);
  return Math.log(plastic / 0.002) / Math.log(m.su / m.sy);
}

/** Total strain at engineering stress σ on the rising (pre-necking) branch. */
export function strainAt(m: Material, sigma: number): number {
  const elastic = sigma / m.E;
  if (m.sy === null) return elastic;
  return elastic + 0.002 * Math.pow(Math.max(0, sigma) / m.sy, hardeningExponent(m));
}

/**
 * Engineering stress at total strain ε for an idealised tensile test:
 * Ramberg–Osgood up to the ultimate strength, a smooth drop while the specimen
 * necks, and zero once it has broken.
 */
export function stressAt(m: Material, eps: number): number {
  if (!(eps > 0)) return 0;
  if (eps > m.ef) return 0;
  if (m.sy === null) return m.E * eps;
  if (eps >= m.eu) {
    const s = (eps - m.eu) / Math.max(1e-9, m.ef - m.eu);
    return m.su * (1 - (1 - m.drop) * s * s);
  }
  // Invert ε(σ) by bisection: it is monotonic on [0, σ_u].
  let lo = 0;
  let hi = m.su;
  for (let i = 0; i < 50; i++) {
    const mid = 0.5 * (lo + hi);
    if (strainAt(m, mid) < eps) lo = mid;
    else hi = mid;
  }
  return 0.5 * (lo + hi);
}

/** The whole engineering stress–strain curve as [strain, stress in MPa] pairs. */
export function stressStrainCurve(m: Material, n = 260): [number, number][] {
  const pts: [number, number][] = [];
  if (m.sy === null) return [[0, 0], [m.ef, m.su / MPa]];
  for (let i = 0; i <= n; i++) {
    // Cluster samples near the origin, where the elastic line and the knee live.
    const eps = m.eu * Math.pow(i / n, 2.6);
    pts.push([eps, i === n ? m.su / MPa : stressAt(m, eps) / MPa]);
  }
  if (m.ef > m.eu) {
    for (let i = 1; i <= 40; i++) {
      const eps = m.eu + ((m.ef - m.eu) * i) / 40;
      pts.push([eps, (m.su * (1 - (1 - m.drop) * (i / 40) ** 2)) / MPa]);
    }
  }
  return pts;
}

/**
 * Allowable working stress with the course's aerospace factors of safety
 * (lesson stress-strain): yield ÷ 1.25 and ultimate ÷ 1.4, whichever is lower.
 */
export function allowable(m: Material): number {
  const byUltimate = m.su / 1.4;
  return m.sy === null ? byUltimate : Math.min(byUltimate, m.sy / 1.25);
}

/** Number with a fixed count of decimals and a true minus sign, for SVG text. */
export function fx(x: number, digits = 1): string {
  if (!Number.isFinite(x)) return "—";
  const s = Math.abs(x).toFixed(digits);
  return x < 0 && Number(s) !== 0 ? `−${s}` : s;
}

/** Thousands-separated integer for SVG text. */
export function grouped(x: number): string {
  if (!Number.isFinite(x)) return "—";
  return Math.round(x).toLocaleString("en-US");
}
