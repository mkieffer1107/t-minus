/**
 * Shared numerics for the first-half Control figures (feedback, s-plane, PID, Bode, pole placement).
 * Not a widget: files starting with "_" are never registered.
 *
 * Everything a figure shows as a time response comes from `simulateLoop`, which integrates the
 * actual closed loop (plant + PID + actuator limit + transport delay) with fixed-step RK4.
 */

export const clampTo = (x: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, x));

/** Fixed-decimal number with a real minus sign, for SVG text and readouts. */
export function fx(x: number, digits = 2): string {
  if (!Number.isFinite(x)) return "—";
  const s = Math.abs(x).toFixed(digits);
  return x < 0 && Number(s) !== 0 ? `−${s}` : s;
}

/** Root of an increasing-or-decreasing function on [a, b] by bisection (f(a) and f(b) must differ in sign). */
export function bisect(f: (x: number) => number, a: number, b: number, iters = 70): number {
  let lo = a;
  let hi = b;
  let flo = f(lo);
  for (let i = 0; i < iters; i++) {
    const mid = 0.5 * (lo + hi);
    const fm = f(mid);
    if ((fm > 0) === (flo > 0)) {
      lo = mid;
      flo = fm;
    } else hi = mid;
  }
  return 0.5 * (lo + hi);
}

// ───────────────────────────── closed-loop simulation ─────────────────────────────

export interface Plant {
  /** State derivative for the plant input `u` (after limit and delay, disturbance already added). */
  f: (x: readonly number[], u: number) => number[];
  /** The measured output y. */
  out: (x: readonly number[]) => number;
  /** dy/dt when it depends on the state alone (what a rate gyro would measure). Omit if it depends on u. */
  rate?: (x: readonly number[]) => number;
  x0: readonly number[];
}

export interface LoopOptions {
  plant: Plant;
  kp: number;
  ki?: number;
  kd?: number;
  /** Derivative filter time constant (s); used when the plant has no directly measurable rate. */
  tf?: number;
  /** Transport delay between the controller's decision and the plant feeling it (s). */
  delay?: number;
  /** Symmetric actuator limit |u| ≤ uMax. Omit or Infinity for none. */
  uMax?: number;
  /** Stop integrating the error while the actuator is pinned and the error pushes it further in. */
  antiWindup?: boolean;
  ref: (t: number) => number;
  /** Disturbance added at the plant input (not subject to the actuator limit). */
  dist?: (t: number) => number;
  tEnd: number;
  /** Nominal step; shortened so that the delay is a whole number of steps. */
  dt: number;
  /** Stop early when |y| exceeds this (default 1e4). */
  yBlow?: number;
}

export interface LoopRun {
  t: number[];
  y: number[];
  /** Actuator output reaching the plant (after limit and delay, before the disturbance). */
  u: number[];
  /** The integral term Ki·∫e dt. */
  iTerm: number[];
  diverged: boolean;
}

/**
 * Integrate a single feedback loop:
 *
 *   v(t)  = Kp·e + Ki·∫e dt − Kd·dy/dt            (derivative on the measurement)
 *   u(t)  = clamp(v(t − delay), ±uMax)
 *   ẋ     = f(x, u + d),   y = out(x),   e = r − y
 *
 * The delayed command is read from a history buffer (method of steps), so the delay is exact
 * to within linear interpolation over one step.
 */
export function simulateLoop(o: LoopOptions): LoopRun {
  const { plant, kp, ref } = o;
  const ki = o.ki ?? 0;
  const kd = o.kd ?? 0;
  const tf = Math.max(1e-4, o.tf ?? 0.02);
  const uMax = o.uMax ?? Infinity;
  const yBlow = o.yBlow ?? 1e4;
  const dist = o.dist ?? (() => 0);
  const n = plant.x0.length;
  const useFilter = !plant.rate;

  let h = Math.max(1e-5, o.dt);
  let nDelay = 0;
  const delay = Math.max(0, o.delay ?? 0);
  if (delay > 0) {
    nDelay = Math.max(1, Math.round(delay / h));
    const hd = delay / nDelay;
    // A delay much shorter than the step would need a huge number of steps; treat it as zero instead.
    if (o.tEnd / hd > 60000) nDelay = 0;
    else h = hd;
  }
  const steps = Math.min(60000, Math.ceil(o.tEnd / h - 1e-9));

  // z = [plant states…, integral of e, derivative-filter state]
  let z = [...plant.x0, 0, plant.out(plant.x0)];
  const hist: number[] = []; // limited command at each step boundary

  /** PID output before and after the actuator limit, from the state at time t. */
  const command = (t: number, zz: readonly number[]) => {
    const y = plant.out(zz);
    const e = ref(t) - y;
    const dy = useFilter ? (y - zz[n + 1]!) / tf : plant.rate!(zz);
    const v = kp * e + ki * zz[n]! - kd * dy;
    return { y, e, v, uc: clampTo(v, -uMax, uMax) };
  };
  const delayed = (idx: number) => {
    // idx is in units of steps and may be a half-integer
    if (idx < 0) return 0;
    const i0 = Math.floor(idx);
    const a = hist[Math.min(i0, hist.length - 1)] ?? 0;
    if (i0 === idx) return a;
    const b = hist[Math.min(i0 + 1, hist.length - 1)] ?? a;
    return a + (b - a) * (idx - i0);
  };
  const deriv = (t: number, zz: readonly number[], k: number, frac: number) => {
    const c = command(t, zz);
    const u = nDelay > 0 ? delayed(k + frac - nDelay) : c.uc;
    const dx = plant.f(zz, u + dist(t));
    const pinned = o.antiWindup && c.v !== c.uc && c.e * c.v > 0;
    const out = new Array<number>(n + 2);
    for (let i = 0; i < n; i++) out[i] = dx[i]!;
    out[n] = pinned ? 0 : c.e;
    out[n + 1] = useFilter ? (c.y - zz[n + 1]!) / tf : 0;
    return out;
  };

  const run: LoopRun = { t: [], y: [], u: [], iTerm: [], diverged: false };
  const m = n + 2;
  const tmp = new Array<number>(m);
  for (let k = 0; k <= steps; k++) {
    const t = k * h;
    const c = command(t, z);
    hist.push(c.uc);
    run.t.push(t);
    run.y.push(c.y);
    run.u.push(nDelay > 0 ? delayed(k - nDelay) : c.uc);
    run.iTerm.push(ki * z[n]!);
    if (!Number.isFinite(c.y) || Math.abs(c.y) > yBlow) {
      run.diverged = true;
      break;
    }
    if (k === steps) break;
    const k1 = deriv(t, z, k, 0);
    for (let i = 0; i < m; i++) tmp[i] = z[i]! + 0.5 * h * k1[i]!;
    const k2 = deriv(t + 0.5 * h, tmp, k, 0.5);
    for (let i = 0; i < m; i++) tmp[i] = z[i]! + 0.5 * h * k2[i]!;
    const k3 = deriv(t + 0.5 * h, tmp, k, 0.5);
    for (let i = 0; i < m; i++) tmp[i] = z[i]! + h * k3[i]!;
    // The last stage sits at t + h; with a one-step delay it needs the command at t, which is in hist.
    const k4 = deriv(t + h, tmp, k, 1);
    const next = new Array<number>(m);
    for (let i = 0; i < m; i++) next[i] = z[i]! + (h / 6) * (k1[i]! + 2 * k2[i]! + 2 * k3[i]! + k4[i]!);
    z = next;
  }
  return run;
}

/** [t, value] pairs for <Plot>, thinned to at most `maxPoints`. */
export function series(t: readonly number[], v: readonly number[], maxPoints = 700): [number, number][] {
  const stride = Math.max(1, Math.ceil(t.length / maxPoints));
  const out: [number, number][] = [];
  for (let i = 0; i < t.length; i += stride) out.push([t[i]!, v[i]!]);
  const last = t.length - 1;
  if (last >= 0 && (last % stride) !== 0) out.push([t[last]!, v[last]!]);
  return out;
}

export interface StepMetrics {
  /** Peak overshoot beyond the target, as a fraction of the step size (0 if it never crosses). */
  overshoot: number;
  /** Time after which the response stays within ±band of the target; null if it never settles in the window. */
  settle: number | null;
  /** Value at the end of the window. */
  final: number;
}

/** Overshoot and settling time of a step from `from` to `target`, looking at samples with t0 ≤ t ≤ t1. */
export function stepMetrics(t: readonly number[], y: readonly number[], target: number, from = 0, t0 = 0, t1 = Infinity, band = 0.02): StepMetrics {
  const size = target - from;
  let peak = 0;
  let lastOut = -1;
  let first = -1;
  let last = -1;
  for (let i = 0; i < t.length; i++) {
    if (t[i]! < t0 || t[i]! > t1) continue;
    if (first < 0) first = i;
    last = i;
    const dev = (y[i]! - target) / (size || 1);
    if (dev > peak) peak = dev;
    if (Math.abs(dev) > band) lastOut = i;
  }
  if (last < 0) return { overshoot: 0, settle: null, final: target };
  const settled = lastOut < last - Math.max(2, Math.floor((last - first) * 0.03));
  return {
    overshoot: peak,
    settle: settled ? (lastOut < 0 ? 0 : t[Math.min(last, lastOut + 1)]! - t0) : null,
    final: y[last]!,
  };
}

// ───────────────────────────── frequency-domain helpers ─────────────────────────────

/**
 * First-order plant K/(τs+1) under proportional feedback with a transport delay Td:
 * the frequency at which the loop's phase reaches −180° and the largest loop gain K·Kp that is still stable.
 * With no delay the loop is stable for every gain (returns Infinity).
 */
export function lagDelayLimit(tau: number, td: number): { wu: number; gainMax: number } {
  if (!(td > 0)) return { wu: Infinity, gainMax: Infinity };
  // atan(ωτ) + ωTd = π has exactly one root, between π/(2Td) and π/Td.
  const wu = bisect((w) => Math.atan(w * tau) + w * td - Math.PI, Math.PI / (2 * td), Math.PI / td);
  return { wu, gainMax: Math.hypot(1, wu * tau) };
}

export interface PdLoop {
  /** μc·Kp: the loop's low-frequency coefficient (1/s²). */
  a: number;
  /** μc·Kd (1/s). */
  b: number;
  /** Transport delay (s). */
  delay: number;
}

/** |L(jω)| for L(s) = (a + b s) e^{−sT} / s². */
export const pdMag = (L: PdLoop, w: number) => Math.hypot(L.a, L.b * w) / (w * w);
/** Phase of the same loop in degrees, unwrapped (starts at −180° at low frequency). */
export const pdPhase = (L: PdLoop, w: number) => -180 + (Math.atan2(L.b * w, L.a) - w * L.delay) * (180 / Math.PI);

export interface Margins {
  /** Gain crossover frequency (rad/s), where |L| = 1. */
  wc: number;
  /** Phase margin in degrees (negative = unstable). */
  pm: number;
  /** Phase crossover frequency (rad/s), where the phase is −180°; null if it never returns there. */
  w180: number | null;
  /** Gain margin as a factor (>1 stable); Infinity when there is no phase crossover. 0 when the phase is below −180° everywhere. */
  gm: number;
  /** Extra delay the loop tolerates before the phase margin is gone (s); negative if already unstable. */
  delayMargin: number;
}

/** Stability margins of L(s) = (a + b s) e^{−sT} / s² (a PD-controlled double integrator with delay). */
export function pdMargins(L: PdLoop): Margins {
  // |L| falls monotonically with ω, so there is exactly one gain crossover: ω⁴ = a² + b²ω².
  const b2 = L.b * L.b;
  const wc = Math.sqrt(0.5 * (b2 + Math.sqrt(b2 * b2 + 4 * L.a * L.a)));
  const pm = 180 + pdPhase(L, wc);
  let w180: number | null = null;
  let gm = Infinity;
  if (L.delay > 0) {
    const lead0 = L.a > 0 ? L.b / L.a : Infinity; // slope of atan(bω/a) at ω = 0
    if (lead0 > L.delay) {
      // atan(bω/a) − ωT = 0 has one positive root; the left side is positive just above zero.
      const g = (w: number) => Math.atan2(L.b * w, L.a) - w * L.delay;
      let hi = Math.PI / (2 * L.delay);
      // g(hi) ≤ 0 because atan ≤ π/2 = hi·T
      let lo = 1e-6;
      while (g(lo) <= 0 && lo < hi) lo *= 2; // in case of round-off very close to zero
      if (g(hi) > 0) hi *= 1.0000001;
      w180 = bisect(g, lo, hi);
      gm = 1 / pdMag(L, w180);
    } else {
      // The delay eats more phase than the derivative term can ever add: unstable at any gain.
      gm = 0;
    }
  }
  return { wc, pm, w180, gm, delayMargin: ((pm * Math.PI) / 180) / wc };
}
