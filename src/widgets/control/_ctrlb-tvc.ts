/**
 * The pitch-plane thrust-vector-control loop used by the TVC, LQR and sampled-control figures.
 * Not a widget: files starting with "_" are never registered.
 *
 * Plant (rocket-6dof notation):   θ̈ = μ_α·(θ + α_w) + μ_c·δ
 * Controller:                     δ_cmd = −(K_p·θ + K_d·θ̇), delayed by `delay`, limited to ±δ_max
 * Actuator:                       τ_a·δ̇ + δ = δ_cmd
 *
 * Loop transfer function:  L(s) = μ_c (K_p + K_d s) e^{−s·delay} / ((τ_a s + 1)(s² − μ_α))
 */

export interface TvcLoop {
  /** Aerodynamic instability μ_α = N_α·l_cp / I, s⁻² (≥ 0; positive when unstable). */
  muA: number;
  /** Control effectiveness μ_c = F·l_cg / I, s⁻² per radian of gimbal. */
  muC: number;
  /** Attitude gain K_p, rad of gimbal per rad of pitch error. */
  kp: number;
  /** Rate gain K_d, seconds. */
  kd: number;
  /** Actuator time constant τ_a = 1 / (2π·bandwidth), seconds (0 = ideal). */
  tauA: number;
  /** Pure delay (sampling + computation), seconds. */
  delay: number;
}

/** |L(jω)| and its phase in radians (unwrapped; −π at ω → 0). */
export function loopAt(w: number, p: TvcLoop): { mag: number; phase: number } {
  const mag = (p.muC * Math.hypot(p.kp, w * p.kd)) / ((w * w + p.muA) * Math.hypot(1, w * p.tauA));
  const phase = -Math.PI + Math.atan2(w * p.kd, p.kp) - Math.atan(w * p.tauA) - w * p.delay;
  return { mag, phase };
}

export interface TvcMargins {
  /** Low-frequency loop gain μ_c K_p / μ_α: the factor by which the gain may fall (∞ when μ_α = 0). */
  gainDown: number;
  /** Gain crossover frequency, rad/s (NaN if |L| never crosses 1). */
  wc: number;
  /** Phase margin at `wc`, degrees (NaN without a crossover). */
  pm: number;
  /** Frequency where the phase falls back through −180°, rad/s (NaN if it never does). */
  w180: number;
  /** Factor by which the gain may rise before the loop goes unstable (∞ if the phase never returns to −180°). */
  gainUp: number;
  stable: boolean;
}

const W_LO = 1e-2;
const W_HI = 3e3;
const GRID = 700;

/**
 * Stability margins of the conditionally stable TVC loop.
 * The open loop has one unstable pole, so the loop is stable only if the gain is high enough at low
 * frequency (gainDown > 1) *and* the phase is still above −180° where |L| falls through 1.
 */
export function tvcMargins(p: TvcLoop): TvcMargins {
  const gainDown = p.muA > 1e-12 ? (p.muC * p.kp) / p.muA : p.kp > 0 ? Infinity : 0;
  let wc = NaN;
  let w180 = NaN;
  let prevW = W_LO;
  let prev = loopAt(prevW, p);
  const startsAbove = prev.phase > -Math.PI;
  for (let i = 1; i <= GRID; i++) {
    const w = W_LO * Math.pow(W_HI / W_LO, i / GRID);
    const cur = loopAt(w, p);
    if (Number.isNaN(wc) && prev.mag >= 1 && cur.mag < 1) {
      let a = prevW;
      let b = w;
      for (let k = 0; k < 44; k++) {
        const m = Math.sqrt(a * b);
        if (loopAt(m, p).mag >= 1) a = m;
        else b = m;
      }
      wc = Math.sqrt(a * b);
    }
    if (Number.isNaN(w180) && prev.phase > -Math.PI && cur.phase <= -Math.PI) {
      let a = prevW;
      let b = w;
      for (let k = 0; k < 44; k++) {
        const m = 0.5 * (a + b);
        if (loopAt(m, p).phase > -Math.PI) a = m;
        else b = m;
      }
      w180 = 0.5 * (a + b);
    }
    prevW = w;
    prev = cur;
  }
  const pm = Number.isNaN(wc) ? NaN : ((loopAt(wc, p).phase + Math.PI) * 180) / Math.PI;
  const gainUp = Number.isNaN(w180) ? (startsAbove ? Infinity : 0) : 1 / loopAt(w180, p).mag;
  const stable = gainDown > 1 && startsAbove && pm > 0 && gainUp > 1;
  return { gainDown, wc, pm, w180, gainUp, stable };
}

export interface TvcRun {
  /** [t, θ in degrees] */
  theta: [number, number][];
  /** [t, δ in degrees] */
  delta: [number, number][];
  /** Largest |δ| reached, degrees. */
  peakDelta: number;
  /** Largest |θ| reached, degrees. */
  peakTheta: number;
  /** True if the command hit the gimbal limit at any time. */
  saturated: boolean;
  /** True if |θ| ran away past `blowDeg`. */
  diverged: boolean;
}

export interface TvcRunOptions {
  /** Simulated time, s. */
  tEnd: number;
  /** Extra angle of attack from the wind, degrees, applied as a step at `tGust`. */
  gustDeg?: number;
  tGust?: number;
  /** Initial pitch error, degrees. */
  theta0Deg?: number;
  /** Gimbal limit, degrees (Infinity for none). */
  limitDeg?: number;
  /** Stop when |θ| exceeds this many degrees (default 60). */
  blowDeg?: number;
}

const DEG = Math.PI / 180;

/**
 * Integrate the closed loop (RK4, 1 ms steps): delayed PD command → gimbal limit → first-order actuator → vehicle.
 * The command is recomputed every step from the state one `delay` ago.
 */
export function simulateTvc(p: TvcLoop, o: TvcRunOptions): TvcRun {
  const dt = 0.001;
  const n = Math.max(1, Math.round(o.tEnd / dt));
  const nd = Math.max(0, Math.round(p.delay / dt));
  const limit = (o.limitDeg ?? Infinity) * DEG;
  const gust = (o.gustDeg ?? 0) * DEG;
  const tGust = o.tGust ?? 0;
  const blow = (o.blowDeg ?? 60) * DEG;
  const ideal = p.tauA < 1e-6;

  let th = (o.theta0Deg ?? 0) * DEG;
  let om = 0;
  let de = 0;
  const cmds = new Float64Array(n + 1);
  const theta: [number, number][] = [[0, th / DEG]];
  const delta: [number, number][] = [[0, 0]];
  let peakDelta = 0;
  let peakTheta = Math.abs(th) / DEG;
  let saturated = false;
  let diverged = false;
  const every = Math.max(1, Math.round(n / 700));

  for (let i = 0; i < n; i++) {
    const t = i * dt;
    cmds[i] = -(p.kp * th + p.kd * om);
    let cmd = i >= nd ? cmds[i - nd]! : 0;
    if (cmd > limit) {
      cmd = limit;
      saturated = true;
    } else if (cmd < -limit) {
      cmd = -limit;
      saturated = true;
    }
    const aw = t >= tGust ? gust : 0;
    if (ideal) {
      // No actuator lag: the gimbal is at the (delayed, limited) command for the whole step.
      de = cmd;
      const f = (a: number, b: number): [number, number] => [b, p.muA * (a + aw) + p.muC * de];
      const k1 = f(th, om);
      const k2 = f(th + 0.5 * dt * k1[0], om + 0.5 * dt * k1[1]);
      const k3 = f(th + 0.5 * dt * k2[0], om + 0.5 * dt * k2[1]);
      const k4 = f(th + dt * k3[0], om + dt * k3[1]);
      th += (dt / 6) * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]);
      om += (dt / 6) * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]);
    } else {
      const f = (a: number, b: number, c: number): [number, number, number] => [b, p.muA * (a + aw) + p.muC * c, (cmd - c) / p.tauA];
      const k1 = f(th, om, de);
      const k2 = f(th + 0.5 * dt * k1[0], om + 0.5 * dt * k1[1], de + 0.5 * dt * k1[2]);
      const k3 = f(th + 0.5 * dt * k2[0], om + 0.5 * dt * k2[1], de + 0.5 * dt * k2[2]);
      const k4 = f(th + dt * k3[0], om + dt * k3[1], de + dt * k3[2]);
      th += (dt / 6) * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]);
      om += (dt / 6) * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]);
      de += (dt / 6) * (k1[2] + 2 * k2[2] + 2 * k3[2] + k4[2]);
    }
    peakDelta = Math.max(peakDelta, Math.abs(de) / DEG);
    peakTheta = Math.max(peakTheta, Math.abs(th) / DEG);
    if ((i + 1) % every === 0 || i === n - 1) {
      theta.push([(i + 1) * dt, th / DEG]);
      delta.push([(i + 1) * dt, de / DEG]);
    }
    if (Math.abs(th) > blow) {
      diverged = true;
      theta.push([(i + 1) * dt, th / DEG]);
      delta.push([(i + 1) * dt, de / DEG]);
      break;
    }
  }
  return { theta, delta, peakDelta, peakTheta, saturated, diverged };
}

/** PD gains that give the ideal loop (no lag) a natural frequency ω_n and damping ratio ζ. */
export function pdGains(muA: number, muC: number, wn: number, zeta: number): { kp: number; kd: number } {
  return { kp: (wn * wn + muA) / muC, kd: (2 * zeta * wn) / muC };
}
