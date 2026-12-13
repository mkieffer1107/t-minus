/**
 * The truth behind the nozzle-bench figure: a thrust chamber and bell nozzle defined by three driving
 * dimensions, and the geometry and ideal performance that follow from them.
 *
 * Driving dimensions
 *   Dt   throat diameter, m
 *   eps  area ratio ε = A_e / A_t
 *   pct  bell length as a fraction of a 15° cone with the same ε (0.6 to 1)
 *
 * Lengths in the contour functions are in throat radii (R_t = 1, throat at x = 0, flow toward +x), so the shape
 * depends only on ε and pct; Dt only scales it. Everything the figure draws and every number it shows comes from here.
 */
import { chokedGamma, machFromArea, stagnationP, stagnationT } from "./_propa-gas";

const DEG = Math.PI / 180;

/** Heat-capacity ratio of the hot combustion gas, as in the propulsion lessons. */
export const GAMMA = 1.2;

/** Contraction ratio A_c / A_t of the chamber (fixed here), and the chamber radius it gives, in throat radii. */
export const CONTRACTION = 3;
export const R_CHAMBER = Math.sqrt(CONTRACTION);
/** Length of the cylindrical part of the chamber, throat radii. */
export const L_CYLINDER = 3.2;
/** Convergent: half-angle, the arc into it from the chamber, and the arc into the throat (radii in R_t). */
const BETA = 30 * DEG;
const R_ENTRY = 1.0;
const R_UP = 1.5;
/** Downstream throat arc of the Rao contour: 0.382 R_t. */
export const R_DOWN = 0.382;
/** Half-angle of the reference cone. */
export const CONE = 15 * DEG;

/** Wall thickness of the turned part, throat radii: chamber and throat, and at the exit. */
export const WALL_CHAMBER = 0.3;
export const WALL_EXIT = 0.22;
/** The stiffening lip at the exit: its length along the axis and how far it stands proud of the bell. */
export const LIP_LENGTH = 0.4;
export const LIP_PROUD = 0.18;
/** The injector flange at the head end: thickness and outer radius. */
export const FLANGE_THICK = 0.5;
export const FLANGE_R = R_CHAMBER + WALL_CHAMBER + 0.95;

export const RANGES = {
  Dt: [0.1, 0.4] as const,
  eps: [4, 120] as const,
  pct: [0.6, 1] as const,
};

export interface Params {
  Dt: number;
  eps: number;
  pct: number;
}

export const DEFAULTS: Params = { Dt: 0.2, eps: 16, pct: 0.8 };

/** Length of a 15° cone of area ratio ε, from the throat to the exit, with the same 0.382 R_t throat arc (throat radii). */
export const coneLength = (eps: number) => (Math.sqrt(eps) - 1 + R_DOWN * (1 / Math.cos(CONE) - 1)) / Math.tan(CONE);

/**
 * The angles of the parabolic (Rao) bell: θn where the contour leaves the throat arc, θe at the exit, in degrees.
 * These are an approximation: smooth fits through the usual published curves (Rao's optimum contours as
 * reproduced in Huzel and Huang), which give, for an 80% bell, θn ≈ 21.5°, 26°, 33.5° and θe ≈ 14°, 11°, 7°
 * at ε = 4, 10 and 100. A shorter bell turns more sharply at the throat and leaves at a wider angle.
 */
export function bellAngles(eps: number, pct: number) {
  const u = Math.log(Math.max(1, eps) / 4);
  const f = pct - 0.8;
  const n80 = 21.5 + 5.84 * u - 0.657 * u * u;
  const e80 = 14 - 3.713 * u + 0.478 * u * u;
  const thetaN = n80 * (1 - 1.0 * f + 1.0 * f * f);
  const thetaE = e80 * (1 - 1.9 * f);
  return { thetaN, thetaE: Math.max(1.5, thetaE) };
}

export interface Contour {
  eps: number;
  pct: number;
  /** Axial stations, throat radii: head end of the chamber, end of the cylinder, throat (0), end of the throat arc, exit. */
  xHead: number;
  xCyl: number;
  xN: number;
  xExit: number;
  /** Exit radius, throat radii (= √ε). */
  rExit: number;
  thetaN: number;
  thetaE: number;
  /** Bell length (throat to exit) and the 15° cone it is compared with, throat radii. */
  length: number;
  cone: number;
  /** Inner radius and its slope dr/dx at axial station x (throat radii). */
  r: (x: number) => number;
  slope: (x: number) => number;
  /** Wall thickness at x, and the outer radius and its slope. */
  wall: (x: number) => number;
  rOut: (x: number) => number;
  slopeOut: (x: number) => number;
}

/** The inner contour of chamber, convergent and bell, with its wall, for area ratio ε and fractional length pct. */
export function contour(eps0: number, pct0: number): Contour {
  const eps = Math.min(RANGES.eps[1], Math.max(RANGES.eps[0], eps0));
  const pct = Math.min(RANGES.pct[1], Math.max(RANGES.pct[0], pct0));
  const rExit = Math.sqrt(eps);

  // Convergent, built from the throat upstream: an arc of radius 1.5 R_t, a straight 30° cone, and an arc of
  // radius 1.0 R_t that blends into the cylinder.
  const x1 = -R_UP * Math.sin(BETA);
  const r1 = 1 + R_UP * (1 - Math.cos(BETA));
  const rTangent = R_CHAMBER - R_ENTRY * (1 - Math.cos(BETA));
  const xTangent = x1 - (rTangent - r1) / Math.tan(BETA);
  const xCyl = xTangent - R_ENTRY * Math.sin(BETA);
  const xHead = xCyl - L_CYLINDER;

  // Bell: an arc of 0.382 R_t from the throat to θn, then a parabola (a quadratic Bézier) to the exit at θe.
  const { thetaN, thetaE } = bellAngles(eps, pct);
  const tn = Math.tan(thetaN * DEG);
  const te = Math.tan(thetaE * DEG);
  const xN = R_DOWN * Math.sin(thetaN * DEG);
  const rN = 1 + R_DOWN * (1 - Math.cos(thetaN * DEG));
  const cone = coneLength(eps);
  const length = pct * cone;
  const xE = length;
  // The control point is where the two tangent lines meet; keep it strictly between the ends.
  let xQ = (rExit - rN + tn * xN - te * xE) / (tn - te);
  xQ = Math.min(xE - 0.05 * (xE - xN), Math.max(xN + 0.05 * (xE - xN), xQ));
  const rQ = rN + tn * (xQ - xN);
  const a = xN - 2 * xQ + xE;
  const b = 2 * (xQ - xN);
  const tAt = (x: number) => {
    if (Math.abs(a) < 1e-9) return Math.min(1, Math.max(0, (x - xN) / b));
    const disc = Math.max(0, b * b - 4 * a * (xN - x));
    return Math.min(1, Math.max(0, (-b + Math.sqrt(disc)) / (2 * a)));
  };
  const bez = (t: number) => (1 - t) * (1 - t) * rN + 2 * t * (1 - t) * rQ + t * t * rExit;
  const bezSlope = (t: number) => {
    const dr = 2 * (1 - t) * (rQ - rN) + 2 * t * (rExit - rQ);
    const dx = 2 * (1 - t) * (xQ - xN) + 2 * t * (xE - xQ);
    return dr / dx;
  };

  const r = (x: number) => {
    if (x <= xCyl) return R_CHAMBER;
    if (x <= xTangent) {
      const dx = x - xCyl;
      return R_CHAMBER - R_ENTRY + Math.sqrt(Math.max(0, R_ENTRY * R_ENTRY - dx * dx));
    }
    if (x <= x1) return r1 + Math.tan(BETA) * (x1 - x);
    if (x <= 0) return 1 + R_UP - Math.sqrt(Math.max(0, R_UP * R_UP - x * x));
    if (x <= xN) return 1 + R_DOWN - Math.sqrt(Math.max(0, R_DOWN * R_DOWN - x * x));
    if (x >= xE) return rExit;
    return bez(tAt(x));
  };
  const slope = (x: number) => {
    if (x <= xCyl) return 0;
    if (x <= xTangent) {
      const dx = x - xCyl;
      return -dx / Math.sqrt(Math.max(1e-9, R_ENTRY * R_ENTRY - dx * dx));
    }
    if (x <= x1) return -Math.tan(BETA);
    if (x <= 0) return x / Math.sqrt(Math.max(1e-9, R_UP * R_UP - x * x));
    if (x <= xN) return x / Math.sqrt(Math.max(1e-9, R_DOWN * R_DOWN - x * x));
    if (x >= xE) return te;
    return bezSlope(tAt(x));
  };
  // The wall thins smoothly from the chamber to the exit (a smoothstep over the bell), so the outer contour
  // stays as smooth as the inner one.
  const smooth = (x: number) => {
    const t = Math.min(1, Math.max(0, x / Math.max(xE, 1e-6)));
    return t * t * (3 - 2 * t);
  };
  const smoothSlope = (x: number) => {
    if (x <= 0 || x >= xE) return 0;
    const t = x / xE;
    return (6 * t * (1 - t)) / xE;
  };
  const wall = (x: number) => WALL_CHAMBER + (WALL_EXIT - WALL_CHAMBER) * smooth(x);
  const rOut = (x: number) => r(x) + wall(x);
  const slopeOut = (x: number) => slope(x) + (WALL_EXIT - WALL_CHAMBER) * smoothSlope(x);
  return { eps, pct, xHead, xCyl, xN, xExit: xE, rExit, thetaN, thetaE, length, cone, r, slope, wall, rOut, slopeOut };
}

export interface Performance {
  /** Exit Mach number, exit-to-chamber pressure ratio, ideal vacuum thrust coefficient. */
  Me: number;
  pe: number;
  cfVac: number;
  /**
   * Divergence factor λ = (1 + cos((α + θe)/2))/2, the usual correction for a bell: α is the half-angle of the cone
   * through the throat and the exit, and θe the wall's angle at the exit. And λ·C_F.
   */
  lambda: number;
  cfReal: number;
}

/** Ideal, one-dimensional, frozen flow with γ = 1.2 (as in the nozzle-flow and nozzle-performance lessons). */
export function performance(eps: number, pct: number, g = GAMMA): Performance {
  const Me = machFromArea(eps, g, true);
  const pe = 1 / stagnationP(Me, g);
  const tRatio = 1 / stagnationT(Me, g);
  // C_F,vac = Γ √(2γ/(γ−1) · (1 − (p_e/p_c)^((γ−1)/γ))) + (p_e/p_c) ε
  const cfVac = chokedGamma(g) * Math.sqrt(((2 * g) / (g - 1)) * (1 - tRatio)) + pe * eps;
  const { thetaE } = bellAngles(eps, pct);
  const cone = Math.atan((Math.sqrt(eps) - 1) / contour(eps, pct).length);
  const alpha = (cone + thetaE * DEG) / 2;
  const lambda = (1 + Math.cos(alpha)) / 2;
  return { Me, pe, cfVac, lambda, cfReal: lambda * cfVac };
}

/** Everything the read-outs show, in meters. */
export function readings({ Dt, eps, pct }: Params) {
  const c = contour(eps, pct);
  const Rt = Dt / 2;
  return {
    De: Dt * Math.sqrt(c.eps),
    length: c.length * Rt,
    cone: c.cone * Rt,
    ...performance(c.eps, c.pct),
  };
}
