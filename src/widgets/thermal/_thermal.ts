/**
 * Shared data and helpers for the Thermal Engineering figures.
 * All SI: temperatures in K, fluxes in W/m², conductivities in W/(m·K).
 */
import { C, SIGMA_SB, clamp, formatNumber } from "../lib";

export const SIGMA = SIGMA_SB;
/** Solar constant at 1 AU, W/m². */
export const S_SUN = 1361;

/** 1234 → "1.23 kW/m²". Three significant figures, SI prefix chosen for you. */
export function withPrefix(x: number, unit: string, sig = 3): string {
  if (!Number.isFinite(x)) return "—";
  const a = Math.abs(x);
  const s = String(sig);
  if (a === 0) return `0 ${unit}`;
  if (a >= 1e9) return `${formatNumber(x / 1e9, s)} G${unit}`;
  if (a >= 1e6) return `${formatNumber(x / 1e6, s)} M${unit}`;
  if (a >= 1e3) return `${formatNumber(x / 1e3, s)} k${unit}`;
  if (a >= 1) return `${formatNumber(x, s)} ${unit}`;
  return `${formatNumber(x, "2")} ${unit}`;
}

/** Mass in kg → "38.6 kg" or "4.82 t". */
export function fmtMass(kg: number, sig = 3): string {
  if (!Number.isFinite(kg)) return "—";
  if (Math.abs(kg) >= 1000) return `${formatNumber(kg / 1000, String(sig))} t`;
  if (Math.abs(kg) >= 1) return `${formatNumber(kg, String(sig))} kg`;
  return `${formatNumber(kg, "2")} kg`;
}

/** Kelvin → "281 K (8 °C)". */
export function kelvinAndCelsius(T: number): string {
  const c = Math.round(T - 273.15);
  return `${formatNumber(T, "int")} K (${formatNumber(c, "int")} °C)`;
}

/** A cold-blue → warm-orange blend built from theme colours, for "how warm is this" fills. */
export function tempColor(T: number, cold = 120, hot = 480): string {
  const f = clamp((T - cold) / (hot - cold), 0, 1);
  return `color-mix(in oklab, ${C.s1} ${(f * 100).toFixed(0)}%, ${C.s2})`;
}

/** Incandescent glow for very hot surfaces: grey → red → orange → yellow, from theme colours. */
export function glowColor(T: number): string {
  if (T < 750) return C.faint;
  if (T < 1300) return `color-mix(in oklab, ${C.bad} ${(clamp((T - 750) / 550, 0, 1) * 100).toFixed(0)}%, ${C.faint})`;
  if (T < 2200) return `color-mix(in oklab, ${C.warn} ${(clamp((T - 1300) / 900, 0, 1) * 100).toFixed(0)}%, ${C.bad})`;
  return `color-mix(in oklab, ${C.fg} ${(clamp((T - 2200) / 1800, 0, 1) * 70).toFixed(0)}%, ${C.warn})`;
}

export type CryogenId = "lox" | "ch4" | "lh2";

/** Saturated-liquid properties at 1 atm (normal boiling point). */
export const CRYOGENS: Record<CryogenId, { name: string; long: string; T: number; rho: number; hfg: number }> = {
  lox: { name: "LOX", long: "liquid oxygen", T: 90.2, rho: 1141, hfg: 213e3 },
  ch4: { name: "Methane", long: "liquid methane", T: 111.7, rho: 422, hfg: 510e3 },
  lh2: { name: "LH₂", long: "liquid hydrogen", T: 20.3, rho: 70.8, hfg: 446e3 },
};

/** Solve f(x) = 0 on [lo, hi] for a monotonically increasing f, by bisection. */
export function bisect(f: (x: number) => number, lo: number, hi: number, iters = 60): number {
  let a = lo;
  let b = hi;
  for (let i = 0; i < iters; i++) {
    const m = 0.5 * (a + b);
    if (f(m) > 0) b = m;
    else a = m;
  }
  return 0.5 * (a + b);
}
