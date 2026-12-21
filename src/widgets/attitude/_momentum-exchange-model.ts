/**
 * The truth behind attitude/momentum-exchange: one axis of a satellite on an air bearing, turned by a
 * reaction wheel. Pure functions and plain numbers, no DOM.
 *
 * The numbers are the lesson's (attitude-actuators, "Slewing a small satellite"): the body has
 * I = 40 kg·m² about its vertical axis, the wheel motor gives at most 0.02 N·m and the wheel stores at most
 * 0.5 N·m·s, which at 6,000 rpm means a rotor of about 8×10⁻⁴ kg·m².
 *
 * About the one axis, with h the wheel's momentum relative to the body,
 *
 *   H = I·ω + h,   dH/dt = τ_ext,   I·dω/dt = u + τ_ext,   dh/dt = −u,
 *
 * where u is the torque the wheel motor puts on the body. With no external torque H stays where it is: the
 * body and the wheel only trade momentum. The controller is the lesson's slew: full torque, a coast at the
 * rate the wheel's limit allows, then full torque the other way.
 */

export const I_BODY = 40; // kg·m², body and everything on the bearing, about the vertical axis
export const TAU_MAX = 0.02; // N·m, wheel motor torque limit
export const H_MAX = 0.5; // N·m·s, wheel momentum limit
export const RPM_MAX = 6000;
export const OMEGA_MAX = (RPM_MAX * 2 * Math.PI) / 60; // rad/s
export const I_WHEEL = H_MAX / OMEGA_MAX; // kg·m², ≈ 7.96e-4
export const PUSH = 0.15; // N·m·s, the angular impulse of one push by hand on the body
export const TAU_DUMP = 0.015; // N·m, the cold-gas thruster couple, kept under the wheel's torque so the body can be held still
export const ARM = 0.5; // m, thruster moment arm
export const ISP = 70; // s, cold nitrogen
export const G0 = 9.80665;
/** The figure runs this many times faster than real time. */
export const WARP = 10;

const ALPHA = TAU_MAX / I_BODY; // rad/s², the body's largest angular acceleration
const PROFILE = 0.96; // the braking curve uses a little less than full torque, so the rate loop can follow it
const KP = 1; // 1/s, near the target the rate command is proportional to the error
const LOOP = 0.05; // s, time constant of the rate loop: fast enough to stay on the braking curve to the end, so the slew takes the lesson's time
const SUB = 0.02; // s, integration step
const QUIET = 1e-4; // |H| below this ends a dump

export const DEG = Math.PI / 180;

export interface State {
  /** Body angle, rad (the drawing turns clockwise, seen from above, as it grows). */
  theta: number;
  /** Body rate, rad/s. */
  omega: number;
  /** Wheel momentum relative to the body, N·m·s. */
  h: number;
  /** Commanded angle, rad. */
  target: number;
  /** Thrusters firing to dump momentum. */
  dumping: boolean;
  /** Torque the thrusters put on the body this step, N·m (for the drawing). */
  thrust: number;
  /** Gas used so far, kg. */
  gas: number;
  /** Simulated time, s. */
  t: number;
  /** When the slew began, s, and how long it takes from then until the body holds still at its target. */
  slewFrom: number;
  slewPredicted: number;
  /** When the last command came, s. */
  commanded: number;
  /** Wheel angle relative to the body, rad (a drawing quantity). */
  spin: number;
}

export const restState = (): State => ({
  theta: 0,
  omega: 0,
  h: 0,
  target: 0,
  dumping: false,
  thrust: 0,
  gas: 0,
  t: 0,
  slewFrom: 0,
  slewPredicted: 0,
  commanded: 0,
  spin: 0,
});

/** Total angular momentum about the axis, N·m·s. */
export const totalOf = (s: State) => I_BODY * s.omega + s.h;
export const wheelRpm = (h: number) => (h / I_WHEEL) * (60 / (2 * Math.PI));
export const saturated = (s: State) => Math.abs(s.h) >= H_MAX - 1e-6;

/**
 * The time the lesson's formulas give for a turn of `delta` rad from rest, when the wheel already holds the
 * momentum H. Turning the body one way sends the wheel the other way, so the room the wheel has left in that
 * direction sets the coast rate: (H_MAX ± H)/I. Null when the wheel has no room left that way.
 */
export function slewTime(delta: number, H = 0): { t: number; limit: "torque" | "momentum"; peak: number } | null {
  const angle = Math.abs(delta);
  if (angle < 1e-9) return { t: 0, limit: "torque", peak: 0 };
  const cap = delta > 0 ? (H + H_MAX) / I_BODY : (H_MAX - H) / I_BODY;
  if (cap <= 1e-9) return null;
  const peak = Math.sqrt(angle * ALPHA); // the body rate a bang-bang slew reaches at its midpoint
  if (peak <= cap) return { t: 2 * Math.sqrt(angle / ALPHA), limit: "torque", peak: peak * I_BODY };
  return { t: angle / cap + cap / ALPHA, limit: "momentum", peak: cap * I_BODY };
}

/** The body rate the controller asks for, given the angle still to go and the total momentum. */
function rateWanted(error: number, H: number) {
  const size = Math.abs(error);
  let rate = Math.sign(error) * Math.min(Math.sqrt(2 * PROFILE * ALPHA * size), KP * size);
  // The wheel must stay within ±H_MAX, so the body's rate must stay in [(H − H_MAX)/I, (H + H_MAX)/I].
  const lo = (H - H_MAX) / I_BODY;
  const hi = (H + H_MAX) / I_BODY;
  rate = Math.min(hi, Math.max(lo, rate));
  return rate;
}

function substep(s: State, dt: number) {
  const H = totalOf(s);
  // External torque: the thruster couple, while a dump is on. The last step takes exactly what is left.
  let ext = 0;
  if (s.dumping) {
    if (Math.abs(H) < QUIET) s.dumping = false;
    else ext = -Math.sign(H) * Math.min(TAU_DUMP, Math.abs(H) / dt);
  }
  const wanted = rateWanted(s.target - s.theta, H);
  // While dumping, the wheel also cancels the thruster torque, so the body stays where it is.
  let u = (I_BODY * (wanted - s.omega)) / LOOP - ext;
  u = Math.max(-TAU_MAX, Math.min(TAU_MAX, u));
  // A wheel at its limit cannot be driven further: no torque that would speed it up.
  if (s.h >= H_MAX && u < 0) u = 0;
  if (s.h <= -H_MAX && u > 0) u = 0;
  s.omega += ((u + ext) / I_BODY) * dt;
  s.h = Math.max(-H_MAX, Math.min(H_MAX, s.h - u * dt));
  s.theta += s.omega * dt;
  s.spin += (s.h / I_WHEEL) * dt;
  s.gas += (Math.abs(ext) * dt) / (ARM * ISP * G0);
  s.thrust = ext;
  s.t += dt;
}

/** Advance the state by `dt` simulated seconds. */
export function advance(s: State, dt: number) {
  const steps = Math.max(1, Math.ceil(dt / SUB));
  const slice = dt / steps;
  for (let i = 0; i < steps; i++) substep(s, slice);
  if (!s.dumping) s.thrust = 0;
}

/** True when nothing will change any more: at the target, still, and no dump running. */
export function atRest(s: State) {
  return !s.dumping && Math.abs(s.target - s.theta) < 2e-5 && Math.abs(s.omega) < 2e-6;
}

/** Longer than any slew takes, s. The longest, a full turn against three stored pushes, takes 5,029. */
const LONGEST = 6000;

/** Run the state forward until it rests (or a cap): the final pose, for reduced motion. */
export function settle(s: State, cap = LONGEST) {
  let t = 0;
  while (!atRest(s) && t < cap) {
    advance(s, 0.5);
    t += 0.5;
  }
  if (atRest(s)) {
    s.theta = s.target;
    s.omega = 0;
  }
}

/** At the target and still. */
const still = (s: State) => Math.abs(s.target - s.theta) <= 2e-4 && Math.abs(s.omega) <= 1e-5;

/** Do something to the rig, and time the slew that follows by running a copy of it forward. */
function disturb(s: State, change: () => void, begins = still(s)) {
  if (begins) s.slewFrom = s.t;
  change();
  const c = { ...s };
  while (!still(c) && c.t - s.t < LONGEST && (c.dumping || Math.abs(totalOf(c)) <= H_MAX)) advance(c, 0.1);
  s.slewPredicted = still(c) ? c.t - s.slewFrom : Infinity;
}

/** Command a new angle, rad. The commands of a slider being dragged, a few seconds apart at most, are one slew. */
export function command(s: State, target: number) {
  disturb(s, () => (s.target = target), still(s) || s.t - s.commanded > WARP);
  s.commanded = s.t;
}

/** A push by hand on the body: an external angular impulse, N·m·s. In the middle of a slew the clock runs on. */
export const push = (s: State, impulse: number) => disturb(s, () => (s.omega += impulse / I_BODY));

export function startDump(s: State) {
  if (Math.abs(totalOf(s)) < QUIET) return;
  // Fired at rest it is no slew: the wheel holds the body still.
  if (still(s)) s.dumping = true;
  else disturb(s, () => (s.dumping = true));
}

/** Propellant a dump of momentum H costs, kg: m = H / (l · Isp · g0). */
export const gasFor = (H: number) => Math.abs(H) / (ARM * ISP * G0);

export type Phase = "holding" | "slewing" | "coasting" | "drifting" | "dumping";

/** What the rig is doing, in one word, from the state. */
export function phaseOf(s: State): Phase {
  if (s.dumping) return "dumping";
  const H = totalOf(s);
  if (Math.abs(H) > H_MAX + 1e-6) return "drifting";
  if (saturated(s) && Math.abs(s.omega) > 1e-6) return "coasting";
  return still(s) ? "holding" : "slewing";
}
