/**
 * Pressure-tank sizing used by the tank-sizing figure. Thin-wall hoop stress, sized to the
 * aerospace factors of safety of the course: 1.25 on yield and 1.4 on ultimate.
 * Not a widget: files starting with "_" are never registered.
 */
import type { Material } from "./_materials";

export const FS_YIELD = 1.25;
export const FS_ULT = 1.4;

/** Working stress (Pa) the wall may reach at maximum operating pressure: the lower of yield/1.25 and ultimate/1.4. */
export function workingStress(m: Material): number {
  const byUltimate = m.su / FS_ULT;
  return m.sy === null ? byUltimate : Math.min(byUltimate, m.sy / FS_YIELD);
}

export function governs(m: Material): "yield" | "ultimate" {
  return m.sy !== null && m.sy / FS_YIELD < m.su / FS_ULT ? "yield" : "ultimate";
}

export interface TankResult {
  /** Wall thickness, m (cylinder, sized by hoop stress). */
  t: number;
  /** Wall mass of the cylindrical section, kg. */
  mass: number;
  /** Cylinder length for the chosen volume and radius, m. */
  length: number;
  /** r / t. */
  slenderness: number;
}

/** Cylindrical tank of radius r (m) holding V (m³) at pressure pBar (gauge, bar). */
export function sizeCylinder(m: Material, pBar: number, r: number, V: number): TankResult {
  const p = pBar * 1e5;
  const s = workingStress(m);
  const t = (p * r) / s;
  const length = V / (Math.PI * r * r);
  const mass = 2 * Math.PI * r * length * t * m.rho;
  return { t, mass, length, slenderness: r / t };
}

/** Wall mass divided by pV, in kg per (Pa·m³): k ρ / σ with k = 2 (cylinder) or 3/2 (sphere). */
export function massPerPV(m: Material, k: number): number {
  return (k * m.rho) / workingStress(m);
}
