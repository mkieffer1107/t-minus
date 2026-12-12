/**
 * Ideal-gas, isentropic quasi-one-dimensional flow helpers shared by the
 * first-half propulsion figures (thrust → nozzle performance).
 *
 * Notation: M Mach number, g heat-capacity ratio γ, subscript 0 / c = stagnation
 * (chamber) state, * = sonic (throat) state. All ratios are dimensionless.
 */

/** Universal gas constant, J/(kmol·K) — divide by molar mass in g/mol (= kg/kmol) to get R in J/(kg·K). */
export const R_UNIVERSAL = 8314.462618;

/** Sea-level standard pressure, Pa. */
export const P_SEA_LEVEL = 101_325;

/** T0/T = 1 + (γ−1)/2 · M² */
export const stagnationT = (M: number, g: number) => 1 + 0.5 * (g - 1) * M * M;

/** p0/p */
export const stagnationP = (M: number, g: number) => Math.pow(stagnationT(M, g), g / (g - 1));

/** ρ0/ρ */
export const stagnationRho = (M: number, g: number) => Math.pow(stagnationT(M, g), 1 / (g - 1));

/** Area–Mach relation: A/A* for a given Mach number. */
export function areaRatio(M: number, g: number): number {
  const m = Math.max(M, 1e-6);
  return (1 / m) * Math.pow((2 / (g + 1)) * stagnationT(m, g), (g + 1) / (2 * (g - 1)));
}

/**
 * Invert the area–Mach relation by bisection. `supersonic` picks the branch.
 * `ratio` is clamped to ≥ 1 (the throat).
 */
export function machFromArea(ratio: number, g: number, supersonic = true): number {
  const ar = Math.max(1, ratio);
  if (ar <= 1 + 1e-12) return 1;
  let lo = supersonic ? 1 : 1e-5;
  let hi = supersonic ? 80 : 1;
  for (let i = 0; i < 80; i++) {
    const mid = 0.5 * (lo + hi);
    const a = areaRatio(mid, g);
    // A/A* rises with M on the supersonic branch and falls with M on the subsonic one.
    if (supersonic ? a < ar : a > ar) lo = mid;
    else hi = mid;
  }
  return 0.5 * (lo + hi);
}

/** Γ(γ) = √γ · (2/(γ+1))^((γ+1)/(2(γ−1))) — the choked-flow function: ṁ = Γ p0 A* / √(R T0). */
export const chokedGamma = (g: number) => Math.sqrt(g) * Math.pow(2 / (g + 1), (g + 1) / (2 * (g - 1)));

/** Characteristic velocity c* = √(R T0) / Γ, m/s. `R` is the specific gas constant, J/(kg·K). */
export const cStar = (g: number, R: number, T0: number) => Math.sqrt(R * T0) / chokedGamma(g);

/** Sonic pressure ratio p* / p0. */
export const criticalPressureRatio = (g: number) => Math.pow(2 / (g + 1), g / (g - 1));

export interface NozzleState {
  /** Exit Mach number. */
  Me: number;
  /** p_e / p_c */
  pRatio: number;
  /** T_e / T_c */
  tRatio: number;
  /** Momentum part of the thrust coefficient, ṁ·v_exit / (p_c A_t) = v_exit / c*. */
  cfMomentum: number;
  /** Vacuum thrust coefficient. */
  cfVacuum: number;
}

/** Exit state and thrust coefficients of an ideal nozzle of expansion ratio ε = A_e/A_t (full, attached flow). */
export function nozzleExit(g: number, eps: number): NozzleState {
  const e = Math.max(1, eps);
  const Me = machFromArea(e, g, true);
  const pRatio = 1 / stagnationP(Me, g);
  const tRatio = 1 / stagnationT(Me, g);
  const cfMomentum = chokedGamma(g) * Math.sqrt(((2 * g) / (g - 1)) * (1 - tRatio));
  return { Me, pRatio, tRatio, cfMomentum, cfVacuum: cfMomentum + pRatio * e };
}

/** Thrust coefficient at ambient-to-chamber pressure ratio p_a/p_c, assuming the nozzle flows full. */
export const thrustCoefficient = (n: NozzleState, eps: number, paOverPc: number) => n.cfVacuum - eps * paOverPc;

/** Expansion ratio that expands exactly to p_e/p_c = `pRatio` (the ideally expanded nozzle). */
export function idealExpansionRatio(g: number, pRatio: number): number {
  const pr = Math.min(Math.max(pRatio, 1e-9), criticalPressureRatio(g));
  const Me = Math.sqrt((2 / (g - 1)) * (Math.pow(pr, -(g - 1) / g) - 1));
  return areaRatio(Math.max(1, Me), g);
}
