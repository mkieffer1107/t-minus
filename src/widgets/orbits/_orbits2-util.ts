/**
 * Small shared constants and formatters for the orbits-2 figures
 * (manoeuvres, rendezvous, perturbations). Not a widget.
 * Units: km, km/s, s.
 */
import { MU_EARTH } from "../lib";

/** Earth's gravitational parameter, km³/s². */
export const MU2 = MU_EARTH / 1e9;
/** Earth's equatorial radius, km (altitudes in these figures are measured from it). */
export const RE2 = 6378.137;
/** Earth's J2 (oblateness) coefficient. */
export const J2_EARTH = 1.08263e-3;
/** Rate a Sun-synchronous orbit's node must turn: 360° per tropical year, in rad/s. */
export const SSO_RATE = (2 * Math.PI) / (365.2422 * 86400);

/** "3.2 h", "47 min", "5.0 days" — a duration in seconds, in the unit a person would use. */
export function fmtDuration(sec: number): string {
  const s = Math.max(0, sec);
  if (s < 3600) return `${Math.round(s / 60)} min`;
  if (s < 2 * 86400) return `${(s / 3600).toFixed(s < 36000 ? 2 : 1)} h`;
  return `${(s / 86400).toFixed(1)} days`;
}
