/**
 * An illustrative Falcon-9-like booster recovery, from main-engine cutoff to touchdown.
 *
 * Point mass over a spherical, non-rotating Earth (2-D, in the trajectory plane), inverse-square
 * gravity, US Standard Atmosphere drag with a constant drag coefficient, no body lift.
 * Merlin 1D: 914 kN vacuum / 845 kN sea level, constant mass flow. Burns:
 *   boostback (RTLS only)  3 engines, thrust horizontal and back toward the launch site;
 *                          duration found by bisection so the stage comes down on the pad
 *   entry burn             3 engines, retrograde, lit descending through 55 km, cut at a target speed
 *   landing burn           1 engine, retrograde, lit when 90 % throttle (with drag) would just stop it,
 *                          then the throttle that stops it at the ground is re-solved every 0.5 s
 *
 * The starting states and targets are rough reconstructions from public webcast figures, not
 * SpaceX data. Treat every number as "about right", not as a flight record.
 */
import { G0, MU_EARTH, R_EARTH, atmosphere } from "../lib";

export type Mode = "rtls" | "asds";

const F_VAC = 914_000;
const F_SL = 845_000;
const MDOT = F_VAC / (311 * G0); // kg/s per engine
const AREA = Math.PI * 1.83 * 1.83;
const CD = 1.2;
const DRY = 25_600;
const P0 = 101_325;
const IGN = 0.9;

/**
 * Landing-burn predictor: fly straight down from altitude h at speed s (mass m) with one engine
 * at a constant throttle, with drag. Returns the altitude at which the stage stops (negative:
 * how far below the ground it would have stopped, extrapolated from its speed at the ground).
 */
function stopAltitude(h: number, s: number, m: number, thr: number): number {
  const dt = 0.1;
  for (let i = 0; i < 2000; i++) {
    const air = atmosphere(h);
    const f = thr * (F_VAC - ((F_VAC - F_SL) * air.p) / P0);
    const drag = 0.5 * air.rho * s * s * CD * AREA;
    const a = (f + drag) / m - G0; // deceleration
    s -= a * dt;
    h -= s * dt;
    m -= thr * MDOT * dt;
    if (s <= 0) return h;
    if (h <= 0) return -(s * s) / (2 * Math.max(a, 1));
  }
  return h;
}

/** Constant throttle that stops the stage at the ground, by bisection on the predictor. */
function landingThrottle(h: number, s: number, m: number): number {
  let lo = 0.4;
  let hi = 1;
  if (stopAltitude(h, s, m, hi) <= 0) return 1;
  if (stopAltitude(h, s, m, lo) >= 0) return lo;
  for (let k = 0; k < 10; k++) {
    const mid = (lo + hi) / 2;
    if (stopAltitude(h, s, m, mid) > 0) hi = mid;
    else lo = mid;
  }
  return (lo + hi) / 2;
}

interface Start {
  h: number;
  v: number;
  gammaDeg: number;
  down: number;
  prop: number;
  entryEnd: number;
}

/** Approximate states at stage separation. */
export const STARTS: Record<Mode, Start> = {
  // lighter payload, earlier cutoff, slower and closer in
  rtls: { h: 65_000, v: 1_650, gammaDeg: 40, down: 60_000, prop: 44_000, entryEnd: 1_000 },
  // heavier payload, later cutoff, faster
  asds: { h: 67_000, v: 2_280, gammaDeg: 30, down: 85_000, prop: 26_000, entryEnd: 1_400 },
};

export type Phase = "coast" | "boostback" | "entry" | "landing";

export interface RecoveryRun {
  t: number[];
  h: number[];
  v: number[];
  down: number[];
  q: number[];
  phase: Phase[];
  /** Propellant used per burn (kg) */
  used: Record<Exclude<Phase, "coast">, number>;
  /** Δv delivered per burn (m/s), ∫F/m dt */
  dv: Record<Exclude<Phase, "coast">, number>;
  startMass: number;
  peakQ: number;
  /** Peak of √ρ·v³ (a stagnation-heating index, SI units) */
  peakHeat: number;
  apogee: number;
  touchdownSpeed: number;
  landedDown: number;
  /** Boostback duration used (s) */
  boostback: number;
}

function simulate(mode: Mode, tbb: number, entry: boolean, record: boolean): RecoveryRun {
  const s = STARTS[mode];
  const th = s.down / R_EARTH;
  let rx = (R_EARTH + s.h) * Math.sin(th);
  let ry = (R_EARTH + s.h) * Math.cos(th);
  const g0r = (s.gammaDeg * Math.PI) / 180;
  // local up = (sin θ, cos θ); local downrange = (cos θ, −sin θ)
  let vx = s.v * (Math.cos(g0r) * Math.cos(th) + Math.sin(g0r) * Math.sin(th));
  let vy = s.v * (-Math.cos(g0r) * Math.sin(th) + Math.sin(g0r) * Math.cos(th));
  let m = DRY + s.prop;
  const tb0 = 10; // flip manoeuvre after separation
  const dt = 0.05;
  let entryState = entry ? 0 : 2;
  let landing = false;
  let landThr = -1;
  const out: RecoveryRun = {
    t: [], h: [], v: [], down: [], q: [], phase: [],
    used: { boostback: 0, entry: 0, landing: 0 },
    dv: { boostback: 0, entry: 0, landing: 0 },
    startMass: m, peakQ: 0, peakHeat: 0, apogee: s.h, touchdownSpeed: 0, landedDown: 0, boostback: mode === "rtls" ? tbb : 0,
  };
  let t = 0;
  for (let i = 0; i < 40_000; i++) {
    const r = Math.hypot(rx, ry);
    const h = r - R_EARTH;
    const ux = rx / r;
    const uy = ry / r;
    const ex = uy;
    const ey = -ux;
    const v = Math.hypot(vx, vy);
    const air = atmosphere(h);
    const f1 = F_VAC - ((F_VAC - F_SL) * air.p) / P0;
    const vr = vx * ux + vy * uy;
    const q = 0.5 * air.rho * v * v;
    const drag = q * CD * AREA;
    let n = 0;
    let thr = 1;
    let dx = 0;
    let dy = 0;
    let ph: Phase = "coast";
    if (mode === "rtls" && t >= tb0 && t < tb0 + tbb) {
      n = 3;
      dx = -ex;
      dy = -ey;
      ph = "boostback";
    }
    if (entryState === 0 && vr < 0 && h < 55_000 && t > tb0 + tbb) entryState = 1;
    if (entryState === 1) {
      if (v <= s.entryEnd) entryState = 2;
      else {
        n = 3;
        dx = -vx / v;
        dy = -vy / v;
        ph = "entry";
      }
    }
    // (Bisection runs, record = false, skip the landing burn: it barely moves the stage sideways.)
    // Landing burn: light when one engine at IGN throttle would just stop the stage at the
    // ground; then re-solve the constant throttle that does so every half second.
    if (!landing && ph === "coast" && vr < 0 && record && h < 12_000 && i % 10 === 0 && stopAltitude(h, v, m, IGN) <= 0) landing = true;
    if (landing) {
      if (i % 10 === 0 || landThr < 0) landThr = landingThrottle(h, v, m);
      thr = landThr;
      n = 1;
      dx = -vx / v;
      dy = -vy / v;
      ph = "landing";
    }
    const f = n * thr * f1;
    const md = n * thr * MDOT;
    if (q > out.peakQ) out.peakQ = q;
    const heat = Math.sqrt(air.rho) * v * v * v;
    if (heat > out.peakHeat) out.peakHeat = heat;
    if (h > out.apogee) out.apogee = h;
    if (record && i % 10 === 0) {
      out.t.push(t);
      out.h.push(h);
      out.v.push(v);
      out.down.push(R_EARTH * Math.atan2(rx, ry));
      out.q.push(q);
      out.phase.push(ph);
    }
    const g = MU_EARTH / (r * r);
    const ax = (f * dx - (drag * vx) / v) / m - g * ux;
    const ay = (f * dy - (drag * vy) / v) / m - g * uy;
    if (ph !== "coast") {
      out.used[ph] += md * dt;
      out.dv[ph] += (f / m) * dt;
    }
    vx += ax * dt;
    vy += ay * dt;
    rx += vx * dt;
    ry += vy * dt;
    m -= md * dt;
    t += dt;
    const hNew = Math.hypot(rx, ry) - R_EARTH;
    const vrNew = (vx * rx + vy * ry) / Math.hypot(rx, ry);
    if (hNew <= 0 || (landing && vrNew >= 0)) {
      out.touchdownSpeed = Math.hypot(vx, vy);
      out.landedDown = R_EARTH * Math.atan2(rx, ry);
      if (record) {
        out.t.push(t);
        out.h.push(Math.max(0, hNew));
        out.v.push(Math.hypot(vx, vy));
        out.down.push(out.landedDown);
        out.q.push(q);
        out.phase.push(ph);
      }
      break;
    }
  }
  return out;
}

/** Run a recovery profile; for RTLS the boostback length is chosen to come home to the pad. */
export function recover(mode: Mode, entry: boolean): RecoveryRun {
  let tbb = 0;
  if (mode === "rtls") {
    let lo = 5;
    let hi = 90;
    for (let k = 0; k < 22; k++) {
      const mid = (lo + hi) / 2;
      if (simulate(mode, mid, entry, false).landedDown > 0) lo = mid;
      else hi = mid;
    }
    tbb = (lo + hi) / 2;
  }
  return simulate(mode, tbb, entry, true);
}
