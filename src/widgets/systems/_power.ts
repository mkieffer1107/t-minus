/** Shared helpers for the systems figures (not a widget: the leading underscore keeps it unregistered). */

export const R_EARTH_KM = 6371;
export const MU_EARTH_KM = 398600.4418; // km³/s²
/** Solar constant at 1 AU, W/m². */
export const S0 = 1361;

/** Circular-orbit period in minutes for radius r (km). */
export function periodMinutes(rKm: number): number {
  return (2 * Math.PI * Math.sqrt((rKm * rKm * rKm) / MU_EARTH_KM)) / 60;
}

/**
 * Eclipse fraction of a circular orbit, cylindrical shadow (the space-power lesson's formula):
 *   f = (1/π) arccos( √(1 − (R/r)²) / cos β ),  and 0 when |β| > arcsin(R/r).
 */
export function eclipseFraction(rKm: number, betaDeg: number): number {
  const ratio = R_EARTH_KM / Math.max(rKm, R_EARTH_KM * 1.0001);
  const b = (Math.abs(betaDeg) * Math.PI) / 180;
  if (b >= Math.asin(ratio)) return 0;
  const arg = Math.sqrt(1 - ratio * ratio) / Math.cos(b);
  return Math.acos(Math.min(1, arg)) / Math.PI;
}
