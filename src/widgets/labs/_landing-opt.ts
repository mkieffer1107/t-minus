/**
 * Stage 4 of "Stick the Landing": differentiable trajectory optimisation with jax-js.
 *
 * Decision variables: throttle u[k] ∈ [0.4, 1] and tilt θ[k] (from vertical) at N knots,
 * each held for dt = t_f/N (zero-order hold). The rollout is the same exact-for-constant-
 * acceleration integrator as `rolloutTS`, written without a loop: with the thrust held
 * over each interval the state update is linear, so every knot state is a prefix sum
 * of the accelerations — a matrix product with a lower-triangular matrix. That is one
 * fused kernel instead of N sequential ones, and reverse-mode AD goes straight through it.
 *
 * Loss (all terms dimensionless):
 *   terminal  (x_N/1 m)² + (z_N/1 m)² + (vx_N/0.5 m/s)² + (vz_N/0.5 m/s)²
 *   fuel      w_fuel · propellant / 100 kg
 *   throttle  Σ relu(u − 1)² + relu(0.4 − u)²   / (1 %)²
 *   tilt      Σ relu(|θ| − θ_max)²              / (1°)²
 *   ground    Σ relu(−z_k)²                     / (1 m)²
 *
 * The jax function is jit-compiled once per (N, t_f, start, w_fuel) and the optimiser
 * (Adam with global-norm gradient clipping and a decaying step) runs in plain JS on the
 * 2N parameters. Arrays are reference counted: every array we create is either passed
 * into a jax function (which consumes it) or disposed.
 */
import type { Jax } from "../lib/jax";
import { G, H1, rolloutTS, START_2D, ve, type Start2D, type Vehicle2D } from "./_landing-model";

type Arr = InstanceType<Jax["numpy"]["Array"]>;
/** Decision variables: throttle and tilt at the knots, and log of the time-of-flight scale (shape [1]). */
type Params = { u: Arr; th: Arr; lt: Arr };

export interface OptSettings {
  /** Number of control knots. */
  N: number;
  /** Time of flight, s. */
  tf: number;
  start: Start2D;
  /** Weight on propellant (per 100 kg). */
  wFuel: number;
  /** Let the optimiser change the time of flight (t_f is then the first guess). */
  freeTime: boolean;
  veh?: Vehicle2D;
}

export const DEFAULT_OPT: OptSettings = { N: 50, tf: 18, start: START_2D, wFuel: 10, freeTime: true };

/** Penalty scales (see the header). */
const S_POS = 1;
const S_VEL = 0.5;
const S_PROP = 100;
const S_THR = 0.01;
const S_TILT = Math.PI / 180;
const S_GROUND = 1;

/** Constant prefix-sum matrices of the zero-order-hold integrator. */
function integratorMatrices(N: number) {
  const strict = new Float32Array(N * N); // S[k, j] = 1 for j < k   → mass at the start of interval k
  const incl = new Float32Array(N * N); // L[k, j] = 1 for j ≤ k     → velocity after interval k
  const wpos = new Float32Array(N * N); // W[k, j] = k − j + ½, j ≤ k → position after interval k
  for (let k = 0; k < N; k++)
    for (let j = 0; j <= k; j++) {
      if (j < k) strict[k * N + j] = 1;
      incl[k * N + j] = 1;
      wpos[k * N + j] = k - j + 0.5;
    }
  const kk = new Float32Array(N);
  for (let k = 0; k < N; k++) kk[k] = k + 1;
  return { strict, incl, wpos, kk };
}

/**
 * The differentiable rollout: knot states after each of the N intervals. Consumes p.
 * x_{k+1} = x₀ + (k+1) v₀ dt + dt² Σ_{j≤k} (k − j + ½) a_j,  v_{k+1} = v₀ + dt Σ_{j≤k} a_j,
 * m_k = m₀ − (F_max/v_e) dt Σ_{j<k} u_j — exactly what the step loop in `rolloutTS` computes.
 */
export function makeRollout(jax: Jax, s: OptSettings) {
  const np = jax.numpy;
  const veh = s.veh ?? H1;
  const { N, tf, start } = s;
  const vex = ve(veh);
  const { strict, incl, wpos, kk } = integratorMatrices(N);
  const dt0 = tf / N;
  return function rollout(p: Params): { x: Arr; z: Arr; vx: Arr; vz: Arr } {
    const u = p.u;
    const th = p.th;
    // time of flight t_f = t_f0 · e^{lt}; dt is a traced scalar so the optimiser can move it
    const dt = np.exp(p.lt).mul(dt0);
    const S = np.array(strict).reshape([N, N]);
    const L = np.array(incl).reshape([N, N]);
    const W = np.array(wpos).reshape([N, N]);
    const K = np.array(kk);
    const burned = np.matmul(S, u.ref).mul(dt.ref).mul(veh.fMax / vex); // kg, before interval k
    const m = np.subtract(veh.m0, burned);
    const F = u.mul(veh.fMax);
    const ax = F.ref.mul(np.sin(th.ref)).div(m.ref);
    const az = F.mul(np.cos(th)).div(m).sub(G);
    const dt2 = np.square(dt.ref);
    const vx = np.matmul(L.ref, ax.ref).mul(dt.ref).add(start.vx);
    const vz = np.matmul(L, az.ref).mul(dt.ref).add(start.vz);
    const x = np.matmul(W.ref, ax).mul(dt2.ref).add(K.ref.mul(dt.ref).mul(start.vx)).add(start.x);
    const z = np.matmul(W, az).mul(dt2).add(K.mul(dt).mul(start.vz)).add(start.z);
    return { x, z, vx, vz };
  };
}

/** The loss as a function of {u, th, lt}. Consumes its inputs. */
export function makeLoss(jax: Jax, s: OptSettings) {
  const np = jax.numpy;
  const veh = s.veh ?? H1;
  const { N, tf } = s;
  const vex = ve(veh);
  const rollout = makeRollout(jax, s);
  const thMax = veh.tiltMax;
  return function loss(p: Params): Arr {
    const u = p.u;
    const th = p.th;
    const lt = p.lt;
    const { x, z, vx, vz } = rollout({ u: u.ref, th: th.ref, lt: lt.ref });
    const xN = x.slice(N - 1).div(S_POS);
    const zN = z.ref.slice(N - 1).div(S_POS);
    const vxN = vx.slice(N - 1).div(S_VEL);
    const vzN = vz.slice(N - 1).div(S_VEL);
    const terminal = np.square(xN).add(np.square(zN)).add(np.square(vxN)).add(np.square(vzN));
    const dt = np.exp(lt).mul(tf / N);
    const fuel = u.ref.sum().mul(dt).mul((s.wFuel * veh.fMax) / vex / S_PROP);
    const thrHi = np.square(jax.nn.relu(u.ref.sub(1)).div(S_THR)).sum();
    const thrLo = np.square(jax.nn.relu(np.subtract(veh.minThrottle, u)).div(S_THR)).sum();
    const tilt = np.square(jax.nn.relu(np.abs(th).sub(thMax)).div(S_TILT)).sum();
    const ground = np.square(jax.nn.relu(z.neg()).div(S_GROUND)).sum();
    return terminal.add(fuel).add(thrHi).add(thrLo).add(tilt).add(ground).sum();
  };
}

/** The same loss in plain float64 TypeScript (for finite-difference checks). */
export function lossTS(s: OptSettings, u: ArrayLike<number>, th: ArrayLike<number>, lt = 0): number {
  const veh = s.veh ?? H1;
  const N = s.N;
  const tf = s.tf * Math.exp(lt);
  const r = rolloutTS(veh, s.start, u, th, tf);
  const relu = (v: number) => Math.max(0, v);
  let L = (r.x[N]! / S_POS) ** 2 + (r.z[N]! / S_POS) ** 2 + (r.vx[N]! / S_VEL) ** 2 + (r.vz[N]! / S_VEL) ** 2;
  let su = 0;
  for (let k = 0; k < N; k++) {
    su += u[k]!;
    L += (relu(u[k]! - 1) / S_THR) ** 2 + (relu(veh.minThrottle - u[k]!) / S_THR) ** 2;
    L += (relu(Math.abs(th[k]!) - veh.tiltMax) / S_TILT) ** 2;
    L += (relu(-r.z[k + 1]!) / S_GROUND) ** 2;
  }
  return L + (su * (tf / N) * s.wFuel * veh.fMax) / ve(veh) / S_PROP;
}

/** A sensible first guess: throttle that holds the starting weight, engine upright. */
export function initialGuess(s: OptSettings): { u: Float64Array; th: Float64Array } {
  const veh = s.veh ?? H1;
  const hover = Math.min(1, Math.max(veh.minThrottle, (veh.m0 * G) / veh.fMax));
  return { u: new Float64Array(s.N).fill(hover), th: new Float64Array(s.N).fill(0) };
}

export interface OptStats {
  iter: number;
  loss: number;
  /** Current time of flight, s. */
  tf: number;
  /** Plain-TS rollout of the current parameters (float64). */
  xEnd: number;
  zEnd: number;
  vxEnd: number;
  vzEnd: number;
  prop: number;
  /** Worst throttle bound violation (fraction) and tilt violation (deg), lowest altitude (m). */
  thrViol: number;
  tiltViol: number;
  zMin: number;
}

export interface Optimiser {
  readonly settings: OptSettings;
  u: Float64Array;
  th: Float64Array;
  /** log of t_f / t_f0. */
  lt: number;
  iter: number;
  losses: number[];
  /** Run n Adam iterations; returns the latest loss. */
  run(n: number): number;
  /** Current time of flight, s. */
  tf(): number;
  stats(): OptStats;
  dispose(): void;
}

export interface AdamOpts {
  lr?: number;
  /** Half-life of the exponential learning-rate decay, iterations. */
  decay?: number;
  /** Learning-rate floor. */
  lrMin?: number;
  /** Global gradient-norm clip. */
  clip?: number;
}

export const ADAM_DEFAULTS: Required<AdamOpts> = { lr: 0.05, decay: 500, lrMin: 2e-4, clip: 100 };

export function createOptimiser(jax: Jax, s: OptSettings, opts: AdamOpts = {}): Optimiser {
  const np = jax.numpy;
  const { lr, decay, lrMin, clip } = { ...ADAM_DEFAULTS, ...opts };
  const N = s.N;
  const veh = s.veh ?? H1;
  const vg = jax.jit(jax.valueAndGrad(makeLoss(jax, s)));
  const g0 = initialGuess(s);
  const P = 2 * N + 1;
  const m1 = new Float64Array(P);
  const m2 = new Float64Array(P);
  const b1 = 0.9;
  const b2 = 0.999;
  const grad = new Float64Array(P);
  const opt: Optimiser = {
    settings: s,
    u: g0.u,
    th: g0.th,
    lt: 0,
    iter: 0,
    losses: [],
    run(n: number) {
      let last = NaN;
      for (let i = 0; i < n; i++) {
        // the inputs are fresh arrays that the jitted function consumes
        const [val, g] = vg({
          u: np.array(Float32Array.from(opt.u)),
          th: np.array(Float32Array.from(opt.th)),
          lt: np.array([opt.lt]),
        });
        // dataSync() consumes its array (no dispose afterwards); copy out at once
        const loss = Number(val.dataSync()[0]);
        grad.set(g.u.dataSync(), 0);
        grad.set(g.th.dataSync(), N);
        grad[2 * N] = s.freeTime ? Number(g.lt.dataSync()[0]) : (g.lt.dispose(), 0);
        if (!Number.isFinite(loss)) break;
        last = loss;
        opt.losses.push(loss);
        let norm = 0;
        for (let j = 0; j < P; j++) norm += grad[j]! * grad[j]!;
        norm = Math.sqrt(norm);
        const sc = norm > clip ? clip / norm : 1;
        opt.iter++;
        const t = opt.iter;
        const a = Math.max(lrMin, lr * Math.pow(0.5, t / decay));
        const c1 = 1 - Math.pow(b1, t);
        const c2 = 1 - Math.pow(b2, t);
        for (let j = 0; j < P; j++) {
          const gj = grad[j]! * sc;
          m1[j] = b1 * m1[j]! + (1 - b1) * gj;
          m2[j] = b2 * m2[j]! + (1 - b2) * gj * gj;
          const step = (a * (m1[j]! / c1)) / (Math.sqrt(m2[j]! / c2) + 1e-8);
          if (j < N) opt.u[j]! -= step;
          else if (j < 2 * N) opt.th[j - N]! -= step;
          else if (s.freeTime) opt.lt -= step;
        }
        // keep the iterate in a sane region (not the constraint: the penalties do that)
        for (let k = 0; k < N; k++) {
          opt.u[k] = Math.min(1.2, Math.max(0.2, opt.u[k]!));
          opt.th[k] = Math.min(1.2, Math.max(-1.2, opt.th[k]!));
        }
        opt.lt = Math.min(0.7, Math.max(-0.7, opt.lt));
      }
      return last;
    },
    tf: () => s.tf * Math.exp(opt.lt),
    stats() {
      const tf = opt.tf();
      const r = rolloutTS(veh, s.start, opt.u, opt.th, tf);
      let thrViol = 0;
      let tiltViol = 0;
      for (let k = 0; k < N; k++) {
        thrViol = Math.max(thrViol, opt.u[k]! - 1, veh.minThrottle - opt.u[k]!);
        tiltViol = Math.max(tiltViol, (Math.abs(opt.th[k]!) - veh.tiltMax) / (Math.PI / 180));
      }
      return {
        iter: opt.iter,
        loss: opt.losses[opt.losses.length - 1] ?? NaN,
        tf,
        xEnd: r.x[N]!,
        zEnd: r.z[N]!,
        vxEnd: r.vx[N]!,
        vzEnd: r.vz[N]!,
        prop: r.prop,
        thrViol,
        tiltViol,
        zMin: Math.min(...r.z),
      };
    },
    dispose() {
      vg.dispose();
    },
  };
  return opt;
}

/** Converged = a soft, on-target touchdown that respects the limits (to within the penalties' slack). */
export function isConverged(st: OptStats): boolean {
  return (
    Math.hypot(st.xEnd, st.zEnd) < 1 &&
    Math.hypot(st.vxEnd, st.vzEnd) < 0.5 &&
    st.thrViol < 0.02 &&
    st.tiltViol < 1 &&
    st.zMin > -0.5
  );
}
