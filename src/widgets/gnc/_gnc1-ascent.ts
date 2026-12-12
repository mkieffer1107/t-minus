/**
 * Planar upper-stage ascent in polar coordinates with linear-tangent steering,
 * tan θ = A − B·(t − t_solve), θ measured from the local horizontal.
 * Shared by the ascent-guidance figure. Point mass, vacuum, spherical Earth.
 */
import { MU_EARTH, R_EARTH, rk4 } from "../lib";

export interface Stage {
  /** Mass at the start of the burn, kg (stage + payload + propellant). */
  m0: number;
  /** Propellant available, kg. */
  mp: number;
  /** Vacuum thrust, N. */
  F: number;
  /** Exhaust velocity, m/s. */
  ve: number;
}

export const UPPER: Stage = { m0: 126_500, mp: 107_500, F: 981_000, ve: 3413 };

/** State: [r, downrange angle, radial speed w, horizontal speed u, mass]. */
export type State = [number, number, number, number, number];

export interface Target {
  r: number;
  v: number;
}

export const circularTarget = (alt: number): Target => {
  const r = R_EARTH + alt;
  return { r, v: Math.sqrt(MU_EARTH / r) };
};

function deriv(s: number[], thrust: number, mdot: number, theta: number): number[] {
  const [r, , w, u, m] = s as State;
  const a = m > 0 ? thrust / m : 0;
  return [w, u / r, a * Math.sin(theta) - MU_EARTH / (r * r) + (u * u) / r, a * Math.cos(theta) - (u * w) / r, -mdot];
}

const pitch = (A: number, B: number, tau: number) => Math.atan(A - B * tau);

/** Propagate a guess (A, B, tgo) from state s with constant thrust; returns final state. */
function predict(s: State, thrust: number, mdot: number, A: number, B: number, tgo: number): State {
  const n = Math.max(8, Math.min(80, Math.ceil(tgo / 4)));
  const h = tgo / n;
  let y: number[] = s.slice();
  for (let i = 0; i < n; i++) {
    const t = i * h;
    y = rk4((tt, yy) => deriv(yy, thrust, mdot, pitch(A, B, tt)), t, y, h);
  }
  return y as State;
}

function residual(s: State, thrust: number, mdot: number, A: number, B: number, tgo: number, tg: Target): [number, number, number] {
  const f = predict(s, thrust, mdot, A, B, tgo);
  return [(f[0] - tg.r) / 1000, f[2] / 10, (f[3] - tg.v) / 10];
}

export interface Solution {
  A: number;
  B: number;
  tgo: number;
  ok: boolean;
}

/** Newton iteration on (A, B, tgo) to hit radius, zero radial speed and target speed. */
export function solveSteering(s: State, thrust: number, mdot: number, tg: Target, guess: Solution, iters = 12): Solution {
  let { A, B, tgo } = guess;
  for (let k = 0; k < iters; k++) {
    const r0 = residual(s, thrust, mdot, A, B, tgo, tg);
    const err = Math.hypot(...r0);
    if (err < 1e-3) return { A, B, tgo, ok: true };
    const dA = 1e-4, dB = 1e-6, dT = 0.05;
    const rA = residual(s, thrust, mdot, A + dA, B, tgo, tg);
    const rB = residual(s, thrust, mdot, A, B + dB, tgo, tg);
    const rT = residual(s, thrust, mdot, A, B, tgo + dT, tg);
    const J = [0, 1, 2].map((i) => [(rA[i]! - r0[i]!) / dA, (rB[i]! - r0[i]!) / dB, (rT[i]! - r0[i]!) / dT]);
    const d = solve3(J, r0.map((x) => -x));
    if (!d) return { A, B, tgo, ok: false };
    // Damp large steps.
    let lam = 1;
    for (let j = 0; j < 6; j++) {
      const nA = A + lam * d[0]!, nB = B + lam * d[1]!, nT = Math.max(5, tgo + lam * d[2]!);
      const e2 = Math.hypot(...residual(s, thrust, mdot, nA, nB, nT, tg));
      if (e2 < err || j === 5) {
        A = nA; B = nB; tgo = nT;
        break;
      }
      lam /= 2;
    }
  }
  const e = Math.hypot(...residual(s, thrust, mdot, A, B, tgo, tg));
  return { A, B, tgo, ok: e < 0.05 };
}

function solve3(J: number[][], b: number[]): number[] | null {
  const M = J.map((row, i) => [...row, b[i]!]);
  for (let c = 0; c < 3; c++) {
    let p = c;
    for (let r = c + 1; r < 3; r++) if (Math.abs(M[r]![c]!) > Math.abs(M[p]![c]!)) p = r;
    if (Math.abs(M[p]![c]!) < 1e-12) return null;
    [M[c], M[p]] = [M[p]!, M[c]!];
    for (let r = 0; r < 3; r++) {
      if (r === c) continue;
      const f = M[r]![c]! / M[c]![c]!;
      for (let k = c; k < 4; k++) M[r]![k]! -= f * M[c]![k]!;
    }
  }
  return [0, 1, 2].map((i) => M[i]![3]! / M[i]![i]!);
}

export interface Flight {
  /** [downrange km, altitude km] */
  path: [number, number][];
  /** [time s, pitch deg] */
  pitch: [number, number][];
  tCut: number;
  final: State;
  outOfPropellant: boolean;
  /** Dropped back below 50 km before reaching orbital speed. */
  fellBack: boolean;
  perigee: number;
  apogee: number;
  propLeft: number;
}

export interface FlyOptions {
  stage?: Stage;
  s0: State;
  target: Target;
  /** Time of thrust loss (s) and the remaining thrust fraction. */
  failT: number;
  failK: number;
  closedLoop: boolean;
  /** Guidance cycle, s. */
  cycle?: number;
}

function orbitOf(s: State): { perigee: number; apogee: number } {
  const [r, , w, u] = s;
  const v2 = w * w + u * u;
  const eps = v2 / 2 - MU_EARTH / r;
  const h = r * u;
  const e = Math.sqrt(Math.max(0, 1 + (2 * eps * h * h) / (MU_EARTH * MU_EARTH)));
  if (eps >= 0) return { perigee: (h * h) / MU_EARTH / (1 + e) - R_EARTH, apogee: Infinity };
  const a = -MU_EARTH / (2 * eps);
  return { perigee: a * (1 - e) - R_EARTH, apogee: a * (1 + e) - R_EARTH };
}

/** Initial guess for the nominal solve. */
export const GUESS: Solution = { A: 0.3, B: 0.002, tgo: 330, ok: false };

export function fly(o: FlyOptions): Flight & { nominal: Solution } {
  const stage = o.stage ?? UPPER;
  const cycle = o.cycle ?? 2;
  const mdot0 = stage.F / stage.ve;
  const mEmpty = stage.m0 - stage.mp;
  const nominal = solveSteering(o.s0, stage.F, mdot0, o.target, GUESS, 30);
  let s: number[] = o.s0.slice();
  let t = 0;
  let sol = { ...nominal };
  let tSolve = 0;
  const dt = 0.5;
  const path: [number, number][] = [[0, (s[0]! - R_EARTH) / 1000]];
  const pitchHist: [number, number][] = [];
  let out = false;
  let fell = false;
  let nextCycle = cycle;
  for (let i = 0; i < 4000; i++) {
    const k = t >= o.failT ? o.failK : 1;
    const thrust = stage.F * k;
    const mdot = mdot0 * k;
    if (o.closedLoop && t >= nextCycle - 1e-9) {
      nextCycle += cycle;
      const tgoNow = sol.tgo - (t - tSolve);
      if (tgoNow > 10) {
        const guess = { A: sol.A - sol.B * (t - tSolve), B: sol.B, tgo: tgoNow, ok: true };
        const ns = solveSteering(s as State, thrust, mdot, o.target, guess, 6);
        if (ns.ok) {
          sol = ns;
          tSolve = t;
        }
      }
    }
    const th = pitch(sol.A, sol.B, t - tSolve);
    pitchHist.push([t, (th * 180) / Math.PI]);
    const speed = Math.hypot(s[2]!, s[3]!);
    if (speed >= o.target.v) break;
    if (s[4]! <= mEmpty) {
      out = true;
      break;
    }
    if (s[0]! - R_EARTH < 50e3) {
      fell = true;
      break;
    }
    // Step, shortening near cutoff so the speed target is not overshot much.
    let h = dt;
    const acc = thrust / s[4]!;
    if (speed + acc * h > o.target.v) h = Math.max(0.01, (o.target.v - speed) / acc);
    s = rk4((_, y) => deriv(y, thrust, mdot, th), t, s, h);
    t += h;
    if (i % 4 === 0) path.push([(s[1]! * R_EARTH) / 1000, (s[0]! - R_EARTH) / 1000]);
  }
  path.push([(s[1]! * R_EARTH) / 1000, (s[0]! - R_EARTH) / 1000]);
  const orb = orbitOf(s as State);
  return { path, pitch: pitchHist, tCut: t, final: s as State, outOfPropellant: out, fellBack: fell, ...orb, propLeft: s[4]! - mEmpty, nominal };
}

/** Staging-like start: altitude, speed, flight-path angle. */
export function startState(alt: number, speed: number, gammaDeg: number, m0: number): State {
  const g = (gammaDeg * Math.PI) / 180;
  return [R_EARTH + alt, 0, speed * Math.sin(g), speed * Math.cos(g), m0];
}
