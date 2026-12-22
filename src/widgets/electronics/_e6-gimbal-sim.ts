/**
 * The desktop thrust-vector-control rig used by `servo-gimbal-rig` and its lab.
 *
 * Vehicle (one axis, pivoting about its centre of gravity, like the test rocket at full thrust):
 *   θ̈ = μc · δ                        μc = 10 s⁻² per rad of gimbal (F·l/I = 30 kN · 3 m / 9000 kg·m²)
 * Servo (a hobby servo's own position loop, seen from outside):
 *   δ̇ = clamp((δc − δ) / τs, ±slew)   first-order lag τs with a slew-rate limit
 * Flight computer, running every T = 1/f s:
 *   δc = clamp(−(Kp (θ − θref) + Kd θ̇), ±δmax)   PD on the measured tilt and the gyro's rate
 * The command is held until the next sample (zero-order hold) and reaches the servo
 * after an extra `latency` seconds (filtering, bus transfers, the servo's pulse frame).
 *
 * Pure functions only, so the lesson's numbers and the unit test can use them directly.
 */

export const DEG = Math.PI / 180;

export type RigTest = "step" | "bump";

export interface RigParams {
  /** Proportional gain (gimbal rad per rad of tilt error). */
  kp: number;
  /** Derivative gain on the gyro rate (s). */
  kd: number;
  /** Control-loop rate (Hz). */
  rateHz: number;
  /** Added latency between reading the IMU and the servo acting (s). */
  latency: number;
  /** "step": the tilt command jumps by `stepDeg`; "bump": a tap kicks the rate by `bumpDegPerS`. */
  test?: RigTest;
  /** Control effectiveness μc (s⁻² per rad). */
  muC?: number;
  /** Servo time constant (s). */
  tauServo?: number;
  /** Servo slew-rate limit (°/s). */
  slewDegPerS?: number;
  /** Gimbal limit (°). */
  limitDeg?: number;
  stepDeg?: number;
  bumpDegPerS?: number;
  /** Simulated duration (s). */
  tEnd?: number;
}

export const RIG_DEFAULTS = {
  muC: 10,
  tauServo: 0.04,
  slewDegPerS: 300,
  limitDeg: 8,
  stepDeg: 5,
  bumpDegPerS: 20,
  tEnd: 5,
  /** When the step or bump happens (s). */
  tEvent: 0.2,
  /** Integration step (s). */
  dt: 0.00025,
  /** The rig hits its mechanical stop here (°). */
  stopDeg: 45,
} as const;

/**
 * settled: inside the band and staying there. ringing: still swinging, but the swings are dying out. creeping: still on
 * its way to the command, without a swing (too much Kd for the Kp). unstable: the swings never die out.
 */
export type RigStatus = "settled" | "ringing" | "creeping" | "unstable";

export interface RigResult {
  /** [t, θ in degrees] */
  theta: [number, number][];
  /** [t, tilt command in degrees] */
  ref: [number, number][];
  /** [t, actual gimbal angle δ in degrees] */
  delta: [number, number][];
  /** [t, commanded gimbal angle δc in degrees], one point per sample (a staircase) */
  cmd: [number, number][];
  /** Step: overshoot past the command, % of the step. Bump: 0. */
  overshootPct: number;
  /** Largest |θ − θref| after the event (°). */
  peakErrorDeg: number;
  /** Time from the event until |θ − θref| stays within the band, or null. */
  settlingTime: number | null;
  /** The ± band used for settling (°): 5 % of the step, or 0.25° for a bump. */
  bandDeg: number;
  status: RigStatus;
  /** The tilt ran into the mechanical stop. */
  hitStop: boolean;
  /** Fraction of the run the gimbal command spent at its limit. */
  saturatedFraction: number;
  /** Fraction of the run the servo spent at its slew limit. */
  slewLimitedFraction: number;
}

function clamp(x: number, lo: number, hi: number) {
  return x < lo ? lo : x > hi ? hi : x;
}

/** Run one test of the rig. Bounded: at most 4 tEnd/dt ≈ 80,000 cheap steps. */
export function simulateRig(p: RigParams): RigResult {
  const D = RIG_DEFAULTS;
  const muC = p.muC ?? D.muC;
  const tau = Math.max(1e-3, p.tauServo ?? D.tauServo);
  const slew = (p.slewDegPerS ?? D.slewDegPerS) * DEG;
  const lim = (p.limitDeg ?? D.limitDeg) * DEG;
  const test = p.test ?? "step";
  const stepDeg = p.stepDeg ?? D.stepDeg;
  const bump = (p.bumpDegPerS ?? D.bumpDegPerS) * DEG;
  const tEnd = clamp(p.tEnd ?? D.tEnd, 1, 20);
  const T = 1 / clamp(Number.isFinite(p.rateHz) ? p.rateHz : 50, 1, 2000);
  const lat = clamp(Number.isFinite(p.latency) ? p.latency : 0, 0, 1);
  const kp = Number.isFinite(p.kp) ? p.kp : 0;
  const kd = Number.isFinite(p.kd) ? p.kd : 0;
  const dt = D.dt;
  const tEv: number = D.tEvent;
  const stop = D.stopDeg * DEG;

  let th = 0;
  let om = 0;
  let de = 0; // actual gimbal angle
  let applied = 0; // command the servo is currently following
  // A sample falls at the moment of the step or the bump at every rate, as in the lab's bench sketch, which adds a bump at the
  // start of a tick. (Counted from t = 0, the wait for the first sample after a bump, and with it the peak, would jump by up to
  // a whole period from one notch of the loop-rate slider to the next: 3.2° or 3.6° at what the slider calls 50 Hz.)
  let nextSample = (tEv % T) - T;
  let kicked = false;
  // Commands in flight: [time they reach the servo, value]
  const queue: [number, number][] = [];

  const theta: [number, number][] = [];
  const ref: [number, number][] = [];
  const delta: [number, number][] = [];
  const cmd: [number, number][] = [];
  const refAt = (t: number) => (test === "step" && t >= tEv ? stepDeg * DEG : 0);

  const n = Math.round(tEnd / dt);
  // Whether a swing dies out can't always be told from the run on show (a slow one has barely turned around by its end),
  // so the simulation carries on, unrecorded, to 4 tEnd and compares how fast the tilt still turns late on.
  const nAll = 4 * n;
  let early = 0; // largest |θ̇| from 2 tEnd to 3 tEnd (rad/s)
  let late = 0; // the same from 3 tEnd to 4 tEnd
  let fell = false; // hit the stop, on show or later
  let turns = 0; // times the tilt turned around or crossed the command in the second half of the run on show
  let omWas = 0;
  let eWas = 0;
  const every = 8; // record every 2 ms
  let sat = 0;
  let slewing = 0;
  let hitStop = false;
  // error statistics after the event
  let peakErr = 0;
  let maxTheta = -Infinity;
  let lastOutside = tEv;
  const band = test === "step" ? 0.05 * Math.abs(stepDeg) : 0.25;

  for (let i = 0; i <= nAll; i++) {
    const t = i * dt;
    const shown = i <= n;
    if (test === "bump" && !kicked && t >= tEv) {
      om += bump;
      kicked = true;
    }
    // Flight computer samples
    if (t >= nextSample - 1e-12) {
      const r = refAt(t);
      const c = clamp(-(kp * (th - r) + kd * om), -lim, lim);
      queue.push([t + lat, c]);
      if (shown) cmd.push([t, c / DEG]);
      nextSample += T;
    }
    while (queue.length > 0 && queue[0]![0] <= t + 1e-12) applied = queue.shift()![1];
    if (shown && Math.abs(applied) >= lim * 0.999) sat++;

    // Record
    const r = refAt(t);
    const eDeg = (th - r) / DEG;
    if (shown && i % every === 0) {
      theta.push([t, th / DEG]);
      ref.push([t, r / DEG]);
      delta.push([t, de / DEG]);
    }
    if (shown && t >= tEv) {
      peakErr = Math.max(peakErr, Math.abs(eDeg));
      maxTheta = Math.max(maxTheta, th / DEG);
      if (Math.abs(eDeg) > band) lastOutside = t;
      if (i > n / 2 && (om * omWas < 0 || eDeg * eWas < 0)) turns++;
      omWas = om;
      eWas = eDeg;
    }
    if (i >= 3 * n) late = Math.max(late, Math.abs(om));
    else if (i >= 2 * n) early = Math.max(early, Math.abs(om));
    if (Math.abs(th) > stop) {
      fell = true;
      hitStop = shown;
      break;
    }
    if (i === nAll) break;

    // Servo: rate-limited first-order lag (exact enough at dt ≪ τ)
    let rate = (applied - de) / tau;
    if (Math.abs(rate) > slew) {
      rate = Math.sign(rate) * slew;
      if (i < n) slewing++;
    }
    // Vehicle: semi-implicit Euler on θ̈ = μc δ (dt is 80× smaller than τs)
    de += rate * dt;
    om += muC * de * dt;
    th += om * dt;
  }

  const steps = Math.max(1, theta.length * every);
  const settled = !fell && lastOutside < tEnd - 0.5;
  // A swing that stopped growing at the gimbal's limits can be uneven, so a loop whose small swings grow counts too.
  const unstable = fell || (late > 0.5 * DEG && (late > 0.9 * early || swingGrowth(p) > 1));
  const status: RigStatus = settled ? "settled" : unstable ? "unstable" : turns === 0 ? "creeping" : "ringing";
  const overshootPct =
    test === "step" && Number.isFinite(maxTheta) ? Math.max(0, ((maxTheta - stepDeg) / Math.abs(stepDeg)) * 100) : 0;

  return {
    theta,
    ref,
    delta,
    cmd,
    overshootPct,
    peakErrorDeg: peakErr,
    settlingTime: settled ? Math.max(0, lastOutside - tEv) : null,
    bandDeg: band,
    status,
    hitStop,
    saturatedFraction: sat / steps,
    slewLimitedFraction: slewing / steps,
  };
}

/** PD gains that give natural frequency ωn and damping ζ on θ̈ = μc δ (ideal, no lags). */
export function pdGains(wn: number, zeta: number, muC: number = RIG_DEFAULTS.muC) {
  return { kp: (wn * wn) / muC, kd: (2 * zeta * wn) / muC };
}

/** Crossover frequency (rad/s) of the ideal PD loop μc (Kp + jωKd)/(jω)²: |μc (Kp + jωKd)| = ω². */
export function crossover(kp: number, kd: number, muC: number = RIG_DEFAULTS.muC): number {
  const a = muC * muC * kd * kd;
  const b = muC * muC * kp * kp;
  // ω⁴ − a ω² − b = 0
  const w2 = (a + Math.sqrt(a * a + 4 * b)) / 2;
  return Math.sqrt(Math.max(w2, 0));
}

/**
 * Phase margin (°) of the linear loop with the PD lead, the servo lag, half a sample of
 * zero-order hold and the added latency. Ignores the slew limit and saturation.
 */
export function phaseMargin(p: RigParams): number {
  const muC = p.muC ?? RIG_DEFAULTS.muC;
  const tau = p.tauServo ?? RIG_DEFAULTS.tauServo;
  const wc = crossover(p.kp, p.kd, muC);
  if (!(wc > 0)) return -180;
  const lead = Math.atan2(wc * p.kd, p.kp);
  const lag = Math.atan(wc * tau) + wc * (0.5 / p.rateHz + p.latency);
  return (lead - lag) / DEG;
}

/**
 * The factor by which a swing too small to reach the gimbal's limits grows in one loop period; below 1 it dies out.
 * Exact, where `phaseMargin` estimates: with only a few samples to a swing, the hold costs less than half a sample of delay
 * would, and the lab's tuned gains still hold at 5 Hz (they let go below 4.6 Hz) with a phase margin "of −8°".
 * One period takes the state (θ, θ̇, δ and the commands on their way) to the next by a fixed matrix, and the factor is
 * that matrix's largest eigenvalue, which comes out as the matrix is squared over and over.
 */
export function swingGrowth(p: RigParams): number {
  const muC = p.muC ?? RIG_DEFAULTS.muC;
  const tau = p.tauServo ?? RIG_DEFAULTS.tauServo;
  const T = 1 / p.rateHz;
  // How long a command takes to arrive: so many whole periods, and the rest.
  const whole = Math.floor(p.latency / T + 1e-9);
  const rest = Math.max(0, p.latency - whole * T);
  /** θ, θ̇ and δ a time t later, with the servo told u all the while. */
  const coast = (x: number[], u: number, t: number) => {
    const [th, om, off] = [x[0]!, x[1]!, x[2]! - u];
    const e = Math.exp(-t / tau);
    const lag = tau * (1 - e);
    return [th + om * t + muC * ((u * t * t) / 2 + off * tau * (t - lag)), om + muC * (u * t + off * lag), u + off * e];
  };
  const period = (x: number[]) => {
    const u = [-(p.kp * x[0]! + p.kd * x[1]!), ...x.slice(3)]; // this sample's command, the last one, the one before that …
    return [...coast(coast(x, u[whole + 1]!, rest), u[whole]!, T - rest), ...u.slice(0, whole + 1)];
  };
  const unit = (j: number) => Array.from({ length: 4 + whole }, (_, i) => (i === j ? 1 : 0));
  let m = unit(0).map((_, j) => period(unit(j))); // by columns
  let log = 0;
  const squarings = 16;
  for (let k = 0; k < squarings; k++) {
    const by = m;
    m = by.map((col) => col.map((_, i) => col.reduce((sum, v, j) => sum + v * by[j]![i]!, 0)));
    const size = Math.max(...m.map((col) => Math.max(...col.map(Math.abs))));
    m = m.map((col) => col.map((v) => v / size));
    log = 2 * log + Math.log(size);
  }
  return Math.exp(log / 2 ** squarings);
}
