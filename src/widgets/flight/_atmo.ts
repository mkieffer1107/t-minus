/**
 * Atmosphere helpers shared by the flight figures.
 *
 * `stdAir(h)` is the 1976 US Standard Atmosphere: the toolkit's `atmosphere()`
 * up to 86 km, then the published table up to 120 km (interpolated), then a
 * slow exponential tail. All SI: altitude in metres.
 */
import { atmosphere, clamp, type Air } from "../lib";

export const RHO0 = 1.225;
export const P0 = 101_325;
export const T0 = 288.15;
export const R_AIR = 287.05287;
export const GAMMA_AIR = 1.4;

/** Geometric altitude (m), temperature (K), pressure (Pa), density (kg/m³) — US Standard Atmosphere 1976. */
const UPPER: readonly (readonly [number, number, number, number])[] = [
  [86_000, 186.87, 0.3734, 6.958e-6],
  [90_000, 186.87, 0.1836, 3.416e-6],
  [95_000, 188.42, 0.07597, 1.393e-6],
  [100_000, 195.08, 0.03201, 5.604e-7],
  [110_000, 240.0, 0.007104, 9.708e-8],
  [120_000, 360.0, 0.002538, 2.222e-8],
];

/** Standard atmosphere from the ground to 120 km (and a gentle extrapolation beyond). */
export function stdAir(h: number): Air {
  const alt = Math.max(0, h);
  if (alt <= 86_000) return atmosphere(alt);
  const top = UPPER[UPPER.length - 1]!;
  if (alt >= top[0]) {
    // Above 120 km the density scale height is already ≈ 12 km and growing.
    const f = Math.exp(-(alt - top[0]) / 12_000);
    return { T: top[1], p: top[2] * f, rho: top[3] * f, a: Math.sqrt(GAMMA_AIR * R_AIR * top[1]) };
  }
  let i = 0;
  while (i < UPPER.length - 2 && alt > UPPER[i + 1]![0]) i++;
  const lo = UPPER[i]!;
  const hi = UPPER[i + 1]!;
  const s = clamp((alt - lo[0]) / (hi[0] - lo[0]), 0, 1);
  const T = lo[1] + (hi[1] - lo[1]) * s;
  const p = lo[2] * Math.pow(hi[2] / lo[2], s);
  const rho = lo[3] * Math.pow(hi[3] / lo[3], s);
  return { T, p, rho, a: Math.sqrt(GAMMA_AIR * R_AIR * T) };
}

/** The one-line model: ρ = ρ₀ e^(−h/H). */
export const expDensity = (h: number, H: number) => RHO0 * Math.exp(-Math.max(0, h) / H);

/** 10⁻³ style tick labels for log axes. */
export function powerOfTen(v: number): string {
  const near = Math.round(Math.log10(v));
  // Between two ticks, where the box under the pointer needs a label, it is "3.2 × 10⁻⁵".
  const onTick = Math.abs(v / 10 ** near - 1) < 1e-6;
  const [factor, power] = v.toExponential(1).split("e");
  const e = onTick ? near : Number(power);
  if (e === 0) return onTick ? "1" : factor!;
  if (onTick && e === 1) return "10";
  const sup = String(Math.abs(e))
    .split("")
    .map((ch) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[Number(ch)]!)
    .join("");
  return `${onTick ? "" : `${factor} × `}10${e < 0 ? "⁻" : ""}${sup}`;
}

/** Pressure with a sensible unit: 101 kPa, 5.53 kPa, 79.8 Pa, 0.032 Pa. */
export function pressureText(p: number): { value: string; unit: string } {
  if (p >= 1000) return { value: (p / 1000).toPrecision(3), unit: "kPa" };
  if (p >= 0.1) return { value: p.toPrecision(3), unit: "Pa" };
  return { value: (p * 1000).toPrecision(3), unit: "mPa" };
}
