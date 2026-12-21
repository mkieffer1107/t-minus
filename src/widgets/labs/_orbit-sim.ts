/**
 * The orbit-sandbox flight state: one spacecraft (and optionally a passive
 * target) around Earth, advanced frame by frame with exact Kepler arcs between
 * burns — or, for comparison, a fixed-step RK4 or Euler integrator.
 * Pure functions: every call returns a new Sim.
 */
import { MU_EARTH, R_EARTH } from "../lib/math";
import {
  applyBurn, circularState, elements, eulerStep, lvlh, propagate, radius, rk4Step, timeToApsis,
  type BurnDir, type State, type V2,
} from "./_orbit-core";

export const MU = MU_EARTH;
export const RE = R_EARTH;
/** The course's reference parking orbit. */
export const Z_LEO = 400e3;
/** Below this altitude we call it re-entry (no drag is modelled above it). */
export const Z_REENTRY = 80e3;
/** Earth's sphere of influence about the Sun, roughly. */
export const R_SOI = 9.25e8;
/** Fixed step for the numerical integrators, s. */
export const H_STEP = 20;

export type Integrator = "kepler" | "rk4" | "euler";
export type Status = "flying" | "reentry" | "escaped";

export interface Craft {
  /** Epoch of the current coast arc, s. */
  t0: number;
  /** State at t0. */
  s0: State;
}

export interface PendingBurn {
  at: number;
  dir: BurnDir;
  dv: number;
  where: "peri" | "apo";
}

export interface Sim {
  t: number;
  ship: Craft;
  target: Craft | null;
  pending: PendingBurn | null;
  /** Running total of Δv spent, m/s. */
  dvUsed: number;
  burns: number;
  integrator: Integrator;
  status: Status;
  /** Energy right after the last burn, J/kg — the reference for drift. */
  energy0: number;
  /** Recent ship positions, m. */
  trail: V2[];
  /** Recent chaser positions in the target's LVLH frame [along-track, radial], m. */
  rel: V2[];
  lastTrailT: number;
  lastRelT: number;
}

export function craftState(c: Craft, t: number): State {
  return t === c.t0 ? c.s0 : propagate(MU, c.s0, t - c.t0);
}

/**
 * The ship now. With a numerical integrator, ship.s0 sits on the integrator's
 * fixed 20 s grid (t0 ≤ t < t0 + 20 s); the last fraction of a step is shown
 * with an exact Kepler arc, which never feeds back into the integration.
 */
export function shipState(sim: Sim): State {
  return craftState(sim.ship, sim.t);
}

export function targetState(sim: Sim): State | null {
  return sim.target ? craftState(sim.target, sim.t) : null;
}

/**
 * A fresh sim: ship in a circular orbit at altitude z (m) at angle 0;
 * with `targetLead` (radians) a passive target in the same orbit, that far ahead.
 */
export function newSim(z = Z_LEO, targetLead: number | null = null, integrator: Integrator = "kepler"): Sim {
  const r = RE + z;
  const s0 = circularState(MU, r, 0);
  const sim: Sim = {
    t: 0,
    ship: { t0: 0, s0 },
    target: targetLead === null ? null : { t0: 0, s0: circularState(MU, r, targetLead) },
    pending: null,
    dvUsed: 0,
    burns: 0,
    integrator,
    status: "flying",
    energy0: elements(MU, s0).energy,
    trail: [[s0.r[0], s0.r[1]]],
    rel: [],
    lastTrailT: 0,
    lastRelT: -Infinity,
  };
  return sim.target ? recordRel(sim, s0) : sim;
}

function recordRel(sim: Sim, ship: State): Sim {
  const tgt = targetState(sim);
  if (!tgt) return sim;
  const q = lvlh(tgt, ship);
  const rel = sim.rel.length >= 900 ? sim.rel.slice(sim.rel.length - 899) : sim.rel.slice();
  rel.push([q.y, q.x]);
  return { ...sim, rel, lastRelT: sim.t };
}

/** Apply a burn right now. A burn already planned moves to that apsis of the new orbit, or is dropped if there is none. */
export function burnNow(sim: Sim, dir: BurnDir, dv: number): Sim {
  if (sim.status !== "flying" || !(dv > 0)) return sim;
  const s = applyBurn(shipState(sim), dir, dv);
  const wait = sim.pending && timeToApsis(MU, s, sim.pending.where);
  return {
    ...sim,
    pending: sim.pending && wait !== null ? { ...sim.pending, at: sim.t + wait } : null,
    ship: { t0: sim.t, s0: s },
    dvUsed: sim.dvUsed + dv,
    burns: sim.burns + 1,
    energy0: elements(MU, s).energy,
  };
}

/** Schedule a burn at the next periapsis or apoapsis; returns null if there is none. */
export function scheduleBurn(sim: Sim, dir: BurnDir, dv: number, where: "peri" | "apo"): Sim | null {
  if (sim.status !== "flying" || !(dv > 0)) return null;
  const dt = timeToApsis(MU, shipState(sim), where);
  if (dt === null) return null;
  return { ...sim, pending: { at: sim.t + dt, dir, dv, where } };
}

export function setIntegrator(sim: Sim, integrator: Integrator): Sim {
  const s = shipState(sim);
  return { ...sim, integrator, ship: { t0: sim.t, s0: s }, energy0: elements(MU, s).energy };
}

/** Move the ship (only) from sim.t to t1, without burns or checks. */
function coast(sim: Sim, t1: number): Sim {
  if (sim.integrator === "kepler") return { ...sim, t: t1 };
  // Whole fixed steps only, whatever the frame rate or time warp: the error the
  // learner sees is the error of a 20 s step, as the label says.
  let s = sim.ship.s0;
  let t = sim.ship.t0;
  const step = sim.integrator === "rk4" ? rk4Step : eulerStep;
  let guard = 0;
  while (t + H_STEP <= t1 + 1e-9 && guard++ < 20000) {
    s = step(MU, s, H_STEP);
    t += H_STEP;
  }
  return { ...sim, t: t1, ship: { t0: t, s0: s } };
}

/**
 * Advance by `span` seconds of simulated time: executes a pending burn at its
 * exact time, samples trails, and stops at re-entry or escape.
 */
export function advance(sim: Sim, span: number): Sim {
  if (sim.status !== "flying" || !(span > 0)) return sim;
  const tEnd = sim.t + span;
  const el = elements(MU, shipState(sim));
  const T = el.bound ? el.period : 2 * Math.PI * Math.sqrt(Math.pow(radius(shipState(sim)), 3) / MU);
  const trailDt = T / 240;
  const relDt = (sim.target ? elements(MU, sim.target.s0).period : T) / 200;
  const n = Math.min(48, Math.max(1, Math.ceil(span / (T / 360))));
  let out = sim;
  for (let i = 1; i <= n; i++) {
    let t1 = sim.t + (span * i) / n;
    if (i === n) t1 = tEnd;
    // A pending burn inside this sub-step: coast to it exactly, burn, carry on.
    if (out.pending && out.pending.at <= t1) {
      const p = out.pending;
      out = coast(out, Math.max(out.t, p.at));
      out = burnNow({ ...out, pending: null }, p.dir, p.dv);
    }
    out = coast(out, t1);
    const s = shipState(out);
    const r = radius(s);
    if (r < RE + Z_REENTRY) return { ...out, status: "reentry" };
    if (r > R_SOI) return { ...out, status: "escaped" };
    if (out.t - out.lastTrailT >= trailDt) {
      const trail = out.trail.length >= 320 ? out.trail.slice(out.trail.length - 319) : out.trail.slice();
      trail.push([s.r[0], s.r[1]]);
      out = { ...out, trail, lastTrailT: out.t };
    }
    if (out.target && out.t - out.lastRelT >= relDt) out = recordRel(out, s);
  }
  return out;
}
