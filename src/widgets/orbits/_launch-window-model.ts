/**
 * The truth behind the launch-window globe (lesson `launch-windows`).
 *
 * A launch site at latitude φ is carried eastward by the Earth's rotation through a target orbital plane of
 * inclination i that is fixed in inertial space. Longitudes here are inertial and measured eastward from the
 * plane's ascending node. The site is in the plane when
 *
 *   sin Δλ = tan φ / tan i           (north-easterly crossing at Δλ, south-easterly at 180° − Δλ)
 *
 * and the inertial launch azimuth there satisfies cos i = cos φ sin β (the lesson's formula, without the
 * correction for the Earth's rotation). Pure functions, no DOM.
 */

/** Hours in one turn of the Earth relative to the stars (86,164 s). */
export const SIDEREAL_HOURS = 86164 / 3600;
/** How close (degrees of the Earth's turn, about a minute and a half) counts as "in the window". */
export const WINDOW_TOLERANCE = 0.35;

const RAD = Math.PI / 180;
const wrap = (deg: number) => ((deg % 360) + 360) % 360;

export type Pass = "north" | "south";

export interface Crossings {
  /** "never": the plane never passes over the site; "always": the site lies in the plane all day (i = φ = 0). */
  kind: "two" | "one" | "never" | "always";
  /** Inertial longitudes of the site, from the ascending node, at which it is in the plane. */
  at: { lam: number; pass: Pass }[];
}

/** Where on its daily circle the site is in the orbital plane. */
export function crossingsOf(latDeg: number, incDeg: number): Crossings {
  const lat = latDeg * RAD;
  const inc = incDeg * RAD;
  const sinI = Math.sin(inc);
  if (Math.abs(sinI) < 1e-9) return Math.abs(latDeg) < 1e-9 ? { kind: "always", at: [] } : { kind: "never", at: [] };
  const ratio = (Math.sin(lat) * Math.cos(inc)) / (Math.cos(lat) * sinI);
  if (Math.abs(ratio) > 1 + 1e-9) return { kind: "never", at: [] };
  const dl = Math.asin(Math.max(-1, Math.min(1, ratio))) / RAD;
  if (Math.abs(Math.abs(ratio) - 1) < 1e-9) return { kind: "one", at: [{ lam: wrap(dl), pass: "north" }] };
  return {
    kind: "two",
    at: [
      { lam: wrap(dl), pass: "north" },
      { lam: wrap(180 - dl), pass: "south" },
    ],
  };
}

/** The inertial launch azimuth (degrees clockwise from north) for each pass, or null when there is none. */
export function azimuthOf(latDeg: number, incDeg: number, pass: Pass): number | null {
  const sb = Math.cos(incDeg * RAD) / Math.cos(latDeg * RAD);
  if (Math.abs(sb) > 1 + 1e-9) return null;
  const b = Math.asin(Math.max(-1, Math.min(1, sb))) / RAD;
  return pass === "north" ? wrap(b) : wrap(180 - b);
}

export interface Next {
  /** Degrees the Earth must still turn to the next crossing (0 when in the window now). */
  ahead: number;
  /** Degrees it has turned since the last crossing. */
  behind: number;
  pass: Pass;
  /** Inertial longitude of that crossing. */
  lam: number;
}

/**
 * The next crossing for a site now at inertial longitude `lam`. With `strict`, a crossing the site is sitting on
 * does not count (used to leave a window). Null when the plane never reaches the site or always contains it.
 */
export function nextOf(lam: number, latDeg: number, incDeg: number, strict = false): Next | null {
  const { at } = crossingsOf(latDeg, incDeg);
  if (!at.length) return null;
  let best: Next | null = null;
  let behind = 360;
  for (const c of at) {
    let ahead = wrap(c.lam - lam);
    if (ahead > 360 - 1e-9) ahead = 0;
    if (strict && ahead < 1e-6) ahead = 360;
    const back = wrap(lam - c.lam);
    behind = Math.min(behind, back > 360 - 1e-9 ? 0 : back);
    if (!best || ahead < best.ahead) best = { ahead, behind: 0, pass: c.pass, lam: c.lam };
  }
  return best ? { ...best, behind } : null;
}

/** Degrees of the Earth's turn as hours. */
export const hoursOf = (deg: number) => (deg / 360) * SIDEREAL_HOURS;

/** "3 h 12 min", "47 min", "under a minute". */
export function waitText(deg: number) {
  const minutes = Math.round(hoursOf(deg) * 60);
  if (minutes < 1) return "under a minute";
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return h ? `${h} h ${String(m).padStart(2, "0")} min` : `${m} min`;
}

const WINDS = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
/** The nearest of eight compass points. */
export const compassOf = (azimuth: number) => WINDS[Math.round(wrap(azimuth) / 45) % 8];

export interface Status {
  /** In the window now. */
  now: boolean;
  next: Next | null;
  kind: Crossings["kind"];
  azimuth: number | null;
  /** The azimuth as shown: "44.9° NE", or "none". */
  bearing: string;
  wait: string;
  heading: string;
  /** The lowest inclination reachable from the site (a launch due east): its latitude. */
  lowest: number;
}

/** Everything the read-outs say, for a site at latitude `latDeg` now at inertial longitude `lam`. */
export function statusOf(lam: number, latDeg: number, incDeg: number): Status {
  const { kind } = crossingsOf(latDeg, incDeg);
  const lowest = Math.abs(latDeg);
  if (kind === "always") return { now: true, next: null, kind, azimuth: 90, bearing: "90.0° E", wait: "always", heading: "due east", lowest };
  const next = nextOf(lam, latDeg, incDeg);
  if (!next) return { now: false, next: null, kind, azimuth: null, bearing: "none", wait: "never", heading: "out of reach", lowest };
  const now = next.ahead < WINDOW_TOLERANCE || next.behind < WINDOW_TOLERANCE;
  // In the window, describe the pass the site is on (which may be the one just reached).
  let pass = next.pass;
  if (now && next.ahead >= WINDOW_TOLERANCE) {
    const others = crossingsOf(latDeg, incDeg).at;
    pass = others.reduce((a, b) => (Math.min(wrap(lam - b.lam), wrap(b.lam - lam)) < Math.min(wrap(lam - a.lam), wrap(a.lam - lam)) ? b : a)).pass;
  }
  const azimuth = azimuthOf(latDeg, incDeg, pass);
  const due = azimuth !== null && Math.abs(azimuth - 90) < 0.05;
  const heading = due ? "due east" : pass === "north" ? "northbound" : "southbound";
  const bearing = azimuth === null ? "none" : `${azimuth.toFixed(1)}° ${compassOf(azimuth)}`;
  return { now, next, kind, azimuth, bearing, wait: now ? "now" : waitText(next.ahead), heading, lowest };
}
