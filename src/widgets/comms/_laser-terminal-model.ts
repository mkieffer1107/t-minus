/**
 * The numbers behind the laser-terminal figure, from the lesson "Laser Communications" (optical-comms):
 * a 1550 nm Gaussian beam of half-angle divergence theta = lambda / (pi w0), with the waist w0 half the
 * telescope's diameter; a spot of 1/e^2 radius w = theta R at range R; a 40 cm receiving telescope; a
 * pointing error delta that moves the spot's center by delta R; and the point-ahead angle 2 v_perp / c.
 * Pure functions only: the drawing and the read-outs both come from here.
 */

import { ALT, CROSSLINK_KM, MU, PER_PLANE, R_E } from "./_network-model-truth";

export const LAMBDA = 1.55e-6;
export const C = 299_792_458;
/** The receiving telescope of the lesson's lunar example, 40 cm across. */
export const RX_DIAMETER = 0.4;

export type LinkKey = "leo" | "isl" | "geo" | "moon";

export interface Link {
  key: LinkKey;
  label: string;
  /** Range in km. */
  km: number;
  /** Relative transverse speed, km/s, for the point-ahead angle. */
  vPerp: number;
  /** Where the speed comes from, in words. */
  why: string;
}

/**
 * Neighbours in one plane of the satellite-networks lesson's shell, the same shell as the network-model figure:
 * 550 km, 22 satellites per plane. The crosslink is the straight chord between them, which is the path the light takes.
 */
const R_SHELL = R_E + ALT;
const V_SHELL = Math.sqrt(MU / R_SHELL);
const PHI = (2 * Math.PI) / PER_PLANE;
/** Two satellites on one circular orbit: their relative velocity is perpendicular to the chord, 2 v sin(phi/2). */
const ISL_V = 2 * V_SHELL * Math.sin(PHI / 2);

export const LINKS: Record<LinkKey, Link> = {
  leo: { key: "leo", label: "Ground to LEO", km: 1_000, vPerp: 7.6, why: "a low satellite crossing the sky" },
  isl: {
    key: "isl",
    label: "LEO crosslink",
    km: CROSSLINK_KM,
    vPerp: ISL_V,
    why: `2v sin(φ/2) for two neighbors φ = ${((PHI * 180) / Math.PI).toFixed(1)}° apart in one orbital plane, each moving at v = ${V_SHELL.toFixed(1)} km/s`,
  },
  geo: { key: "geo", label: "Ground to GEO", km: 40_000, vPerp: 2.6, why: "a geostationary relay's 3.07 km/s less the ground's 0.46 km/s" },
  moon: { key: "moon", label: "Earth to Moon", km: 384_400, vPerp: 1.0, why: "about the Moon's orbital speed" },
};
export const LINK_ORDER: LinkKey[] = ["leo", "isl", "geo", "moon"];

/** Half-angle divergence (rad) of a beam from a telescope of diameter d (m): lambda / (pi d/2). */
export const divergence = (d: number) => LAMBDA / (Math.PI * (d / 2));

/** 1/e^2 spot diameter (m) at range r (m). */
export const spotDiameter = (d: number, r: number) => 2 * divergence(d) * r;

/** Point-ahead angle (rad) for a relative transverse speed v (m/s). */
export const pointAhead = (v: number) => (2 * v) / C;

/** Pointing loss in dB for an error delta against divergence theta, 8.686 (delta/theta)^2. */
export const pointingLossDb = (delta: number, theta: number) => 8.686 * (delta / theta) ** 2;

/**
 * Fraction of the transmitted power that falls on a round receiving aperture of diameter dr (m), for a Gaussian
 * spot of 1/e^2 radius w (m) whose center is off by `offset` (m). Integrated over the aperture on a polar grid,
 * which is exact enough for any ratio of aperture to spot; for a small aperture it is (2 A / pi w^2) e^(-2 d^2/w^2).
 */
export function fractionOnAperture(w: number, offset: number, dr = RX_DIAMETER) {
  const a = dr / 2;
  if (a / w < 0.02) return ((2 * Math.PI * a * a) / (Math.PI * w * w)) * Math.exp((-2 * offset * offset) / (w * w));
  const rings = 40;
  const spokes = 64;
  let sum = 0;
  for (let i = 0; i < rings; i++) {
    const r = ((i + 0.5) / rings) * a;
    for (let j = 0; j < spokes; j++) {
      const t = ((j + 0.5) / spokes) * 2 * Math.PI;
      const x = r * Math.cos(t) - offset;
      const y = r * Math.sin(t);
      sum += Math.exp((-2 * (x * x + y * y)) / (w * w)) * r;
    }
  }
  return ((2 / (Math.PI * w * w)) * sum * (a / rings) * ((2 * Math.PI) / spokes));
}

export interface LinkState {
  /** Half-angle divergence, rad. */
  theta: number;
  /** 1/e^2 spot diameter at range, m. */
  spot: number;
  /** Fraction of the beam on the 40 cm receiver. */
  fraction: number;
  /** Loss from the pointing error, dB (positive). */
  lossDb: number;
  /** Point-ahead angle, rad. */
  pointAhead: number;
}

/** Everything the read-outs show, for aperture d (m), link, and the residual pointing error (rad). */
export function linkState(d: number, link: Link, residual: number): LinkState {
  const theta = divergence(d);
  const r = link.km * 1000;
  const w = theta * r;
  return {
    theta,
    spot: 2 * w,
    fraction: fractionOnAperture(w, residual * r),
    lossDb: pointingLossDb(residual, theta),
    pointAhead: pointAhead(link.vPerp * 1000),
  };
}

/**
 * A length in m, written the way the lesson writes it. The unit and the number of decimals are chosen on the
 * value as it will be printed, so 999.7 m reads "1.00 km" (not "1000 m") and 9.996 m reads "10.0 m".
 */
export function lengthText(m: number) {
  if (m >= 999.5) {
    const km = m / 1000;
    return `${km >= 99.95 ? Math.round(km).toLocaleString("en-US") : km.toFixed(km >= 9.995 ? 1 : 2)} km`;
  }
  return `${m >= 99.95 ? Math.round(m) : m.toFixed(m >= 9.995 ? 1 : 2)} m`;
}

/** A small fraction as "5.6 × 10⁻⁹". */
export function fractionText(f: number) {
  if (!(f > 0)) return "0";
  if (f >= 0.00995) return f.toFixed(2);
  let e = Math.floor(Math.log10(f));
  // 9.97 × 10⁻⁹ would print as "10.0 × 10⁻⁹": carry it to "1.0 × 10⁻⁸".
  if (f / 10 ** e >= 9.95) e += 1;
  const m = f / 10 ** e;
  const sup = String(e)
    .replace("-", "⁻")
    .replace(/\d/g, (c) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[Number(c)]!);
  return `${m.toFixed(1)} × 10${sup}`;
}
