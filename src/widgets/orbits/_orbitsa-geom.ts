/**
 * Geometry shared by the first-half Orbital Mechanics figures (two-body problem → launch windows):
 * conic sections, the 3-1-3 rotation from the orbit plane to inertial space, a small orthographic
 * camera for drawing 3-D scenes in SVG, and number formatting.
 * Not a widget: files starting with "_" are never registered.
 *
 * Units here are km, km/s and seconds — the units orbit people actually work in.
 */
import { MU_EARTH, clamp, keplerE, trueFromEccentric } from "../lib";

/**
 * Earth's mean radius, km: the first five Orbits lessons measure altitudes from it. From orbital-maneuvers on
 * the lessons use the equatorial 6,378 km (in _orbits2-util and _orbits3-shared).
 */
export const RE = 6371;
/** Earth's gravitational parameter, km³/s². */
export const MU = MU_EARTH / 1e9;
/** One rotation of the Earth relative to the stars, s. */
export const T_SIDEREAL = 86164.09;
/** Earth's spin rate, rad/s. */
export const W_EARTH = (2 * Math.PI) / T_SIDEREAL;
export const TAU = 2 * Math.PI;
export const D2R = Math.PI / 180;

export type Vec3 = readonly [number, number, number];
export type Pt = readonly [number, number];

export const dot = (a: Vec3, b: Vec3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const cross = (a: Vec3, b: Vec3): Vec3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const norm = (a: Vec3) => Math.hypot(a[0], a[1], a[2]);
export const scale3 = (a: Vec3, k: number): Vec3 => [a[0] * k, a[1] * k, a[2] * k];
export const add3 = (a: Vec3, b: Vec3): Vec3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
export const unit3 = (a: Vec3): Vec3 => {
  const n = norm(a);
  return n > 1e-12 ? scale3(a, 1 / n) : [0, 0, 0];
};

/** Wrap an angle to [0, 2π). */
export const wrap = (a: number) => ((a % TAU) + TAU) % TAU;
/** Wrap an angle to (−π, π]. */
export const wrapPi = (a: number) => {
  const w = wrap(a);
  return w > Math.PI ? w - TAU : w;
};

// ───────────────────────────── conics in the orbit plane ─────────────────────────────

/** Point on r = p / (1 + e cos ν) in the orbit plane: focus at the origin, periapsis on +x. */
export function conicPoint(p: number, e: number, nu: number): [number, number] {
  const r = p / (1 + e * Math.cos(nu));
  return [r * Math.cos(nu), r * Math.sin(nu)];
}

/**
 * Sample a conic as a polyline. Ellipses give the closed curve; parabolas and hyperbolas are
 * sampled out to radius `rMax` on both arms.
 */
export function conicPolyline(p: number, e: number, rMax: number, n = 240): [number, number][] {
  let lim = Math.PI;
  if (e >= 1 || p / (1 - e) > rMax) {
    // cos ν at which r = rMax
    const c = clamp((p / rMax - 1) / Math.max(e, 1e-9), -1, 1);
    lim = Math.acos(c);
    if (e >= 1) lim = Math.min(lim, Math.acos(-1 / e) - 1e-4);
  }
  const out: [number, number][] = [];
  for (let k = 0; k <= n; k++) out.push(conicPoint(p, e, -lim + (2 * lim * k) / n));
  return out;
}

export interface EllipseState {
  x: number;
  y: number;
  r: number;
  /** True anomaly, rad in (−π, π]. */
  nu: number;
  /** Eccentric anomaly, rad in [0, 2π). */
  E: number;
}

/** Position on an ellipse (focus at the origin, periapsis on +x) at mean anomaly M. */
export function ellipseAtM(a: number, e: number, M: number): EllipseState {
  const E = keplerE(M, e);
  const x = a * (Math.cos(E) - e);
  const y = a * Math.sqrt(1 - e * e) * Math.sin(E);
  return { x, y, r: a * (1 - e * Math.cos(E)), nu: trueFromEccentric(E, e), E };
}

/** Eccentric anomaly from true anomaly (ellipse), in the same half-turn as ν. */
export const eccentricFromTrue = (nu: number, e: number) =>
  2 * Math.atan2(Math.sqrt(1 - e) * Math.sin(nu / 2), Math.sqrt(1 + e) * Math.cos(nu / 2));

/** Mean anomaly from true anomaly (ellipse), wrapped to [0, 2π). */
export function meanFromTrue(nu: number, e: number): number {
  const E = eccentricFromTrue(nu, e);
  return wrap(E - e * Math.sin(E));
}

// ───────────────────────────── orbit plane → inertial space ─────────────────────────────

/**
 * Rotate a point of the orbit plane (x toward periapsis) into the inertial frame
 * (x toward the vernal equinox, z along Earth's spin axis) with the classical 3-1-3 sequence:
 * ω about z, then i about x, then Ω about z.
 */
export function perifocalToInertial(x: number, y: number, inc: number, raan: number, argp: number): Vec3 {
  const cw = Math.cos(argp);
  const sw = Math.sin(argp);
  const x1 = x * cw - y * sw;
  const y1 = x * sw + y * cw;
  const y2 = y1 * Math.cos(inc);
  const z2 = y1 * Math.sin(inc);
  const cO = Math.cos(raan);
  const sO = Math.sin(raan);
  return [x1 * cO - y2 * sO, x1 * sO + y2 * cO, z2];
}

/** Position and velocity in the inertial frame from the six classical elements (km, km/s). */
export function stateFromElements(a: number, e: number, inc: number, raan: number, argp: number, nu: number, mu = MU): { r: Vec3; v: Vec3 } {
  const p = a * (1 - e * e);
  const rr = p / (1 + e * Math.cos(nu));
  const k = Math.sqrt(mu / p);
  return {
    r: perifocalToInertial(rr * Math.cos(nu), rr * Math.sin(nu), inc, raan, argp),
    v: perifocalToInertial(-k * Math.sin(nu), k * (e + Math.cos(nu)), inc, raan, argp),
  };
}

// ───────────────────────────── a small orthographic camera ─────────────────────────────

export interface Camera {
  /** Azimuth of the viewing direction about the z axis, rad. */
  az: number;
  /** Elevation of the camera above the x–y plane, rad. */
  el: number;
  /** Pixels per world unit. */
  scale: number;
  /** Screen position of the world origin. */
  cx: number;
  cy: number;
}

export interface Projected {
  x: number;
  y: number;
  /** Depth toward the viewer in world units (positive = nearer than the origin). */
  d: number;
}

export function project(cam: Camera, p: Vec3): Projected {
  const ca = Math.cos(cam.az);
  const sa = Math.sin(cam.az);
  const ce = Math.cos(cam.el);
  const se = Math.sin(cam.el);
  const right = -sa * p[0] + ca * p[1];
  const up = -se * ca * p[0] - se * sa * p[1] + ce * p[2];
  const d = ce * ca * p[0] + ce * sa * p[1] + se * p[2];
  return { x: cam.cx + cam.scale * right, y: cam.cy - cam.scale * up, d };
}

/** Is a point outside a sphere of radius R (centred on the origin) hidden behind it? */
export function behindSphere(cam: Camera, p: Vec3, R: number): boolean {
  const q = project(cam, p);
  if (q.d >= 0) return false;
  const dx = (q.x - cam.cx) / cam.scale;
  const dy = (q.y - cam.cy) / cam.scale;
  return dx * dx + dy * dy < R * R;
}

/**
 * Turn a 3-D polyline into SVG path strings, sorted into classes by `classify`
 * (for example 0 = visible, 1 = hidden behind the planet). Consecutive points of
 * the same class are joined; a class change starts a new sub-path from the last point.
 */
export function splitPath(cam: Camera, pts: readonly Vec3[], classify: (p: Vec3, i: number) => number, classes: number): string[] {
  const out = new Array<string>(classes).fill("");
  let prev = -1;
  let last: Projected | null = null;
  pts.forEach((p, i) => {
    const q = project(cam, p);
    const c = classify(p, i);
    if (c !== prev) {
      out[c] += last ? `M${last.x.toFixed(1)},${last.y.toFixed(1)}L${q.x.toFixed(1)},${q.y.toFixed(1)}` : `M${q.x.toFixed(1)},${q.y.toFixed(1)}`;
    } else out[c] += `L${q.x.toFixed(1)},${q.y.toFixed(1)}`;
    prev = c;
    last = q;
  });
  return out;
}

/** Points along a circular arc in 3-D: centre + ρ (cos t · u + sin t · w) for t from t0 to t1. */
export function arc3(centre: Vec3, u: Vec3, w: Vec3, rho: number, t0: number, t1: number, n = 48): Vec3[] {
  const out: Vec3[] = [];
  const steps = Math.max(2, Math.ceil((Math.abs(t1 - t0) / TAU) * n) + 1);
  for (let k = 0; k <= steps; k++) {
    const t = t0 + ((t1 - t0) * k) / steps;
    out.push(add3(centre, add3(scale3(u, rho * Math.cos(t)), scale3(w, rho * Math.sin(t)))));
  }
  return out;
}

/** Unit vector for a geographic direction (longitude and latitude in radians). */
export const fromLonLat = (lon: number, lat: number, r = 1): Vec3 => [r * Math.cos(lat) * Math.cos(lon), r * Math.cos(lat) * Math.sin(lon), r * Math.sin(lat)];

// ───────────────────────────── formatting ─────────────────────────────

/** 42164.2 → "42,164" */
export function km(x: number, digits = 0): string {
  if (!Number.isFinite(x)) return "∞";
  const s = Math.abs(x).toFixed(digits);
  const [i, f] = s.split(".");
  const body = i!.replace(/\B(?=(\d{3})+(?!\d))/g, ",") + (f ? `.${f}` : "");
  return x < 0 && Number(s) !== 0 ? `−${body}` : body;
}

/** Fixed decimals with a real minus sign. */
export function fx(x: number, digits = 2): string {
  if (!Number.isFinite(x)) return "∞";
  const s = Math.abs(x).toFixed(digits);
  return x < 0 && Number(s) !== 0 ? `−${s}` : s;
}

/** Angle in degrees, e.g. "44.9°". */
export const degText = (rad: number, digits = 1) => `${fx(rad / D2R, digits)}°`;

/** A duration in the unit a person would say it in. */
export function duration(seconds: number): string {
  if (!Number.isFinite(seconds)) return "never";
  const s = Math.abs(seconds);
  if (s < 90) return `${s.toFixed(0)} s`;
  if (s < 120 * 60) return `${(s / 60).toFixed(1)} min`;
  if (s < 48 * 3600) {
    const h = Math.floor(s / 3600);
    const m = Math.round((s - h * 3600) / 60);
    return m === 60 ? `${h + 1} h 0 min` : `${h} h ${m} min`;
  }
  return `${(s / 86400).toFixed(1)} days`;
}
