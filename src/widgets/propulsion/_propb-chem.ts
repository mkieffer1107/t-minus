/**
 * Shared propellant + ideal-rocket model for the engine-engineering figures
 * (mixture-ratio explorer, engine design workbook).
 *
 * THE MODEL, AND WHAT IT IS NOT
 * -----------------------------
 * For each propellant pair we tabulate, against oxidizer/fuel mass ratio (O/F):
 *
 *   T  chamber (adiabatic flame) temperature, K
 *   M  mean molar mass of the combustion products, g/mol
 *   g  an *effective* heat-capacity ratio γ for the expansion
 *
 * The tables come from a chemical-equilibrium calculation (species CO2, CO, H2O,
 * H2, O2, OH, H, O; liquid propellants at their boiling points; 150 bar). The
 * effective γ is the single constant value that makes ideal-rocket theory
 * reproduce the equilibrium ("shifting") vacuum specific impulse at an area
 * ratio of 35; with it, c* and vacuum Isp agree with the equilibrium calculation
 * to better than 1 % for area ratios between about 15 and 100.
 *
 * Everything downstream (c*, C_F, exit pressure, Isp) is textbook ideal-rocket
 * theory with that γ held constant through the nozzle. So the numbers are
 * *ideal*: no friction, no divergence loss, no incomplete combustion, no film
 * cooling, and no pressure dependence of T and M. Real engines deliver roughly
 * 92–98 % of these values. Treat the output as good to a few percent.
 */
import { G0, R_GAS, clamp } from "../lib";

export interface Propellant {
  id: "methalox" | "kerolox" | "hydrolox";
  name: string;
  fuel: string;
  oxidizer: string;
  /** Stoichiometric O/F by mass, as the combustion lesson works it out (kerosene as CH₂). */
  stoich: number;
  /** O/F that real engines of this family typically run at. */
  typical: number;
  typicalNote: string;
  /** Liquid densities, kg/m³. */
  rhoFuel: number;
  rhoOx: number;
  /** Table grid: first O/F and spacing. */
  of0: number;
  dOf: number;
  T: readonly number[];
  M: readonly number[];
  g: readonly number[];
}

export const METHALOX: Propellant = {
  id: "methalox",
  name: "Methane / oxygen",
  fuel: "CH₄",
  oxidizer: "LOX",
  stoich: 3.99,
  typical: 3.6,
  typicalNote: "Raptor ≈ 3.6",
  rhoFuel: 422,
  rhoOx: 1141,
  of0: 2.0,
  dOf: 0.2,
  T: [2562, 2853, 3102, 3304, 3457, 3562, 3626, 3662, 3678, 3681, 3675, 3663, 3648, 3629, 3608, 3586],
  M: [16.03, 17.06, 18.05, 18.98, 19.84, 20.6, 21.27, 21.87, 22.4, 22.88, 23.31, 23.72, 24.09, 24.44, 24.76, 25.07],
  g: [1.255, 1.235, 1.217, 1.199, 1.182, 1.165, 1.15, 1.137, 1.128, 1.123, 1.121, 1.122, 1.123, 1.124, 1.126, 1.128],
};

export const KEROLOX: Propellant = {
  id: "kerolox",
  name: "Kerosene / oxygen",
  fuel: "RP-1",
  oxidizer: "LOX",
  stoich: 3.42,
  typical: 2.36,
  typicalNote: "Merlin ≈ 2.36",
  rhoFuel: 810,
  rhoOx: 1141,
  of0: 1.6,
  dOf: 0.2,
  T: [2723, 3102, 3395, 3600, 3724, 3790, 3821, 3829, 3825, 3813, 3796, 3775],
  M: [18.37, 19.7, 20.92, 22.01, 22.93, 23.72, 24.39, 24.98, 25.51, 25.99, 26.42, 26.82],
  g: [1.266, 1.238, 1.213, 1.188, 1.165, 1.146, 1.132, 1.125, 1.121, 1.12, 1.12, 1.12],
};

export const HYDROLOX: Propellant = {
  id: "hydrolox",
  name: "Hydrogen / oxygen",
  fuel: "LH₂",
  oxidizer: "LOX",
  stoich: 7.94,
  typical: 6.0,
  typicalNote: "RS-25 ≈ 6.0",
  rhoFuel: 71,
  rhoOx: 1141,
  of0: 3.0,
  dOf: 0.5,
  T: [2460, 2736, 2978, 3181, 3349, 3482, 3581, 3649, 3690, 3708, 3709, 3697, 3678, 3653],
  M: [8.06, 9.05, 10.02, 10.97, 11.88, 12.74, 13.56, 14.32, 15.03, 15.68, 16.28, 16.83, 17.34, 17.82],
  g: [1.27, 1.249, 1.23, 1.211, 1.194, 1.179, 1.164, 1.151, 1.14, 1.132, 1.129, 1.131, 1.133, 1.135],
};

export const PROPELLANTS: Record<Propellant["id"], Propellant> = { methalox: METHALOX, kerolox: KEROLOX, hydrolox: HYDROLOX };

export const ofMin = (p: Propellant) => p.of0;
export const ofMax = (p: Propellant) => p.of0 + p.dOf * (p.T.length - 1);

/** Catmull–Rom interpolation on a uniform grid (smooth through every table point). */
function interp(table: readonly number[], x0: number, dx: number, x: number): number {
  const n = table.length;
  const u = clamp((x - x0) / dx, 0, n - 1);
  const i = Math.min(n - 2, Math.floor(u));
  const t = u - i;
  const p1 = table[i]!;
  const p2 = table[i + 1]!;
  const p0 = i > 0 ? table[i - 1]! : 2 * p1 - p2;
  const p3 = i < n - 2 ? table[i + 2]! : 2 * p2 - p1;
  return 0.5 * (2 * p1 + (p2 - p0) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (3 * p1 - p0 - 3 * p2 + p3) * t * t * t);
}

export interface ChamberGas {
  /** Chamber temperature, K. */
  Tc: number;
  /** Mean molar mass, g/mol. */
  M: number;
  /** Effective heat-capacity ratio. */
  gamma: number;
  /** Specific gas constant, J/(kg·K). */
  R: number;
  /** Characteristic velocity, m/s. */
  cStar: number;
}

/** Combustion-gas properties of a propellant pair at a given O/F (clamped to the table range). */
export function chamberGas(p: Propellant, of: number): ChamberGas {
  const r = clamp(of, ofMin(p), ofMax(p));
  const Tc = interp(p.T, p.of0, p.dOf, r);
  const M = interp(p.M, p.of0, p.dOf, r);
  const gamma = interp(p.g, p.of0, p.dOf, r);
  const R = (R_GAS * 1000) / M;
  return { Tc, M, gamma, R, cStar: cStar(Tc, M, gamma) };
}

/** Bulk density of the loaded propellant at a given O/F, kg/m³. */
export function bulkDensity(p: Propellant, of: number): number {
  return (1 + of) / (of / p.rhoOx + 1 / p.rhoFuel);
}

// ───────────────────────────── ideal-rocket relations ─────────────────────────────

/** The choked-flow function Γ(γ) = √γ · (2/(γ+1))^((γ+1)/(2(γ−1))). */
export function bigGamma(g: number): number {
  return Math.sqrt(g) * Math.pow(2 / (g + 1), (g + 1) / (2 * (g - 1)));
}

/** Characteristic velocity c* = √(R·Tc) / Γ, with M in g/mol. */
export function cStar(Tc: number, M: number, g: number): number {
  return Math.sqrt((R_GAS * 1000 * Tc) / M) / bigGamma(g);
}

/** Area ratio A/A* at Mach number `mach`. */
export function areaRatio(mach: number, g: number): number {
  return (1 / mach) * Math.pow((2 / (g + 1)) * (1 + ((g - 1) / 2) * mach * mach), (g + 1) / (2 * (g - 1)));
}

/** Supersonic Mach number for a given area ratio ε ≥ 1 (bisection; always converges). */
export function machFromAreaRatio(eps: number, g: number): number {
  if (!(eps > 1)) return 1;
  let lo = 1;
  let hi = 60;
  for (let i = 0; i < 70; i++) {
    const mid = 0.5 * (lo + hi);
    if (areaRatio(mid, g) < eps) lo = mid;
    else hi = mid;
  }
  return 0.5 * (lo + hi);
}

/** Exit-to-chamber pressure ratio p_e/p_c for a nozzle of area ratio ε. */
export function exitPressureRatio(eps: number, g: number): number {
  const m = machFromAreaRatio(eps, g);
  return Math.pow(1 + ((g - 1) / 2) * m * m, -g / (g - 1));
}

/** Area ratio that expands the flow to a given pressure ratio p_e/p_c (< critical). */
export function areaRatioForPressure(pr: number, g: number): number {
  const prc = clamp(pr, 1e-7, 0.5);
  const m = Math.sqrt((2 / (g - 1)) * (Math.pow(prc, -(g - 1) / g) - 1));
  return areaRatio(Math.max(1, m), g);
}

export interface NozzleState {
  /** Exit Mach number. */
  Me: number;
  /** p_e / p_c. */
  pr: number;
  /** Vacuum thrust coefficient. */
  cfVac: number;
}

/** Ideal thrust coefficient in vacuum and the exit state for area ratio ε. */
export function nozzle(eps: number, g: number): NozzleState {
  const Me = machFromAreaRatio(eps, g);
  const pr = Math.pow(1 + ((g - 1) / 2) * Me * Me, -g / (g - 1));
  const momentum = Math.sqrt(((2 * g * g) / (g - 1)) * Math.pow(2 / (g + 1), (g + 1) / (g - 1)) * (1 - Math.pow(pr, (g - 1) / g)));
  return { Me, pr, cfVac: momentum + pr * eps };
}

/** Thrust coefficient at ambient pressure pa (same units as pc): C_F = C_F,vac − ε·pa/pc. */
export function thrustCoefficient(noz: NozzleState, eps: number, pc: number, pa: number): number {
  return noz.cfVac - (eps * pa) / pc;
}

export const ATM_BAR = 1.01325;

export interface EngineDesign {
  gas: ChamberGas;
  noz: NozzleState;
  /** Exit pressure, bar. */
  pe: number;
  cfSl: number;
  cfVac: number;
  ispSl: number;
  ispVac: number;
  /** Mass flow, kg/s. */
  mdot: number;
  /** Throat / exit areas (m²) and diameters (m). */
  At: number;
  Dt: number;
  Ae: number;
  De: number;
  thrustSl: number;
  thrustVac: number;
  /** p_e / p_a at sea level. */
  peOverPa: number;
}

/**
 * Size an ideal engine. `thrust` (N) is delivered at `refAmbient` ("sl" or "vac");
 * pc in bar. Returns the full design.
 */
export function sizeEngine(p: Propellant, thrust: number, pcBar: number, of: number, eps: number, ref: "sl" | "vac" = "sl"): EngineDesign {
  const gas = chamberGas(p, of);
  const noz = nozzle(eps, gas.gamma);
  const cfVac = noz.cfVac;
  const cfSl = thrustCoefficient(noz, eps, pcBar, ATM_BAR);
  const pc = pcBar * 1e5;
  const cfRef = ref === "sl" ? cfSl : cfVac;
  // A_t = F / (C_F · p_c). Guard against a nozzle so over-expanded that C_F ≤ 0 at sea level.
  const At = thrust / (Math.max(cfRef, 0.05) * pc);
  const mdot = (pc * At) / gas.cStar;
  const Ae = eps * At;
  return {
    gas,
    noz,
    pe: noz.pr * pcBar,
    cfSl,
    cfVac,
    ispSl: (gas.cStar * cfSl) / G0,
    ispVac: (gas.cStar * cfVac) / G0,
    mdot,
    At,
    Dt: Math.sqrt((4 * At) / Math.PI),
    Ae,
    De: Math.sqrt((4 * Ae) / Math.PI),
    thrustSl: cfSl * pc * At,
    thrustVac: cfVac * pc * At,
    peOverPa: (noz.pr * pcBar) / ATM_BAR,
  };
}
