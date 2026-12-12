/**
 * The ascent model of `_ascent-model.ts`, rewritten branch-free for jax-js so
 * that a whole grid of ascents can be flown at once.
 *
 * One time step for ONE trajectory is written with 0-d arrays, `vmap` turns it
 * into a step for a batch, and `jit` compiles that batched step once. The
 * rollout is a plain JS loop that calls the compiled step (jax-js has no
 * scan/while, and unrolling ~600 RK4 steps inside one trace would be slow to
 * compile). Every trajectory carries its own clock and its own step size, so
 * the events (pitch kick, MECO, end of coast, burnout) land exactly on step
 * boundaries just as in the TypeScript integrator; second-stage cut-off is
 * placed by interpolating within the step that crosses the target energy.
 *
 * jax-js arrays are reference-counted and every op consumes its inputs. Inside
 * the traced step we never consume: the helpers below pass `x.ref`, which only
 * leaks tracers during the one-off trace. Outside, each call to the compiled
 * step consumes the state it is given and returns a fresh one.
 */
import type { Jax } from "../lib";
import {
  AE1,
  ATM_A,
  ATM_KNOTS,
  ATM_LNP,
  ATM_LNRHO,
  CD_MACH,
  CD_VALS,
  KICK_RAMP,
  MDOT1,
  MDOT2,
  MIN_THROTTLE,
  Q_LIMIT,
  TARGET_ENERGY,
  VEHICLE,
  orbitOf,
  type AscentParams,
} from "./_ascent-model";
import { DEG, MU_EARTH, R_EARTH } from "../lib/math";

type Arr = import("@jax-js/jax").Array;
type X = Arr | number;
type L = X | (() => Arr);

/** Per-trajectory state (all 0-d inside the step, shape [N] outside). */
export type JState = {
  x: Arr; y: Arr; vx: Arr; vy: Arr;
  p1: Arr; p2: Arr; cs: Arr; tau: Arr; t: Arr;
  /** Accumulated losses: back-pressure + gravity + drag + steering, m/s. */
  loss: Arr;
  /** 0 flying · 1 cut-off at target energy · 2 stage-2 burnout · 3 impact */
  end: Arr;
};

/** Per-trajectory controls. */
export type JParams = { tv: Arr; kick: Arr; tan0: Arr; T: Arr; payload: Arr; thrQ: Arr };

const STATE_KEYS = ["x", "y", "vx", "vy", "p1", "p2", "cs", "tau", "t", "loss", "end"] as const;
const PARAM_KEYS = ["tv", "kick", "tan0", "T", "payload", "thrQ"] as const;

/** Build the jitted, batched step. Call once per loaded jax module. */
export function makeAscentStep(jax: Jax, unroll = 1, useVmap = true) {
  const np = jax.numpy;
  // A value is an array, a number, or a thunk. Thunks are re-traced at every use, so
  // the compiler sees one long expression and fuses it into a single kernel instead of
  // writing every shared intermediate to memory (≈ 3× faster on the Wasm backend).
  const r = (a: L): X => (typeof a === "function" ? a() : typeof a === "number" ? a : a.ref);
  const A = (a: L): Arr => r(a) as Arr;
  const add = (a: L, b: L) => np.add(r(a), r(b));
  const sub = (a: L, b: L) => np.subtract(r(a), r(b));
  const mul = (a: L, b: L) => np.multiply(r(a), r(b));
  const div = (a: L, b: L) => np.divide(r(a), r(b));
  const max = (a: L, b: L) => np.maximum(r(a), r(b));
  const min = (a: L, b: L) => np.minimum(r(a), r(b));
  const clip = (a: L, lo: number, hi: number) => np.clip(A(a), lo, hi);
  const where = (c: L, a: L, b: L) => np.where(A(c), r(a), r(b));
  const gt = (a: L, b: L) => np.greater(r(a), r(b));
  const lt = (a: L, b: L) => np.less(r(a), r(b));
  const and = (a: L, b: L) => np.logicalAnd(A(a), A(b));
  const not = (a: L) => np.logicalNot(A(a));
  const sqrt = (a: L) => np.sqrt(A(a));

  /** Piecewise-linear interpolation as a sum of clipped ramps (extrapolates above the last knot). */
  const interp = (knots: readonly number[], vals: readonly number[], xv: L): Arr => {
    let out: Arr = add(mul(xv, 0), vals[0]!);
    const n = knots.length;
    for (let i = 0; i < n - 1; i++) {
      const s = (vals[i + 1]! - vals[i]!) / (knots[i + 1]! - knots[i]!);
      const seg = i < n - 2 ? clip(xv, knots[i]!, knots[i + 1]!) : max(xv, knots[i]!);
      out = add(out, mul(sub(seg, knots[i]!), s));
    }
    return out;
  };

  /** The part of the state integrated by RK4; the rest moves at a constant rate within a step. */
  type Dyn = { x: L; y: L; vx: L; vy: L; p1: L; loss: L };
  const DYN = ["x", "y", "vx", "vy", "p1", "loss"] as const;
  /** Phase of the step. Steps end exactly on events, so these hold for the whole step. */
  type Phase = { burn1: Arr; burn2: Arr; phase3: Arr };

  const deriv = (Y: Dyn, t: L, tau: L, p2: L, F: Phase, P: JParams): { [K in keyof Dyn]: Arr } & { rate1: Arr } => {
    const rr = () => sqrt(add(mul(Y.x, Y.x), mul(Y.y, Y.y)));
    const rx = () => div(Y.x, rr);
    const ry = () => div(Y.y, rr);
    const v = () => sqrt(add(mul(Y.vx, Y.vx), mul(Y.vy, Y.vy)));
    const small = () => lt(v, 1e-6);
    const vs = () => max(v, 1e-6);
    const vr = () => add(mul(Y.vx, rx), mul(Y.vy, ry));
    const vE = () => sub(mul(Y.vx, ry), mul(Y.vy, rx)); // ê = (r̂_y, −r̂_x)
    const ux = () => where(small, rx, div(Y.vx, vs));
    const uy = () => where(small, ry, div(Y.vy, vs));
    const h = () => sub(rr, R_EARTH);

    // Materialised once (each is a kernel): the expensive, widely used quantities.
    const q = mul(mul(np.exp(interp(ATM_KNOTS, ATM_LNRHO, h)), mul(v, v)), 0.5);
    const a = () => max(interp(ATM_KNOTS, ATM_A, min(h, ATM_KNOTS[ATM_KNOTS.length - 1]!)), 180);
    const Dg = mul(mul(q, interp(CD_MACH, CD_VALS, clip(div(v, a), 0, 10))), VEHICLE.area);
    const thr = () => sub(1, mul(P.thrQ, sub(1, clip(div(Q_LIMIT, max(q, 1)), MIN_THROTTLE, 1))));
    const fIdeal = () => where(F.burn1, mul(thr, VEHICLE.s1.fVac), where(F.burn2, VEHICLE.s2.fVac, 0));
    const Fth = sub(fIdeal, where(F.burn1, mul(np.exp(interp(ATM_KNOTS, ATM_LNP, h)), AE1), 0));
    const m = () => add(add(P.payload, VEHICLE.s2.dry), add(max(p2, 0), where(F.burn1, add(Y.p1, VEHICLE.s1.dry), 0)));

    // Steering: angle ψ of the thrust from the local vertical.
    const th3 = () => max(np.atan(mul(P.tan0, sub(1, div(tau, max(P.T, 1))))), -30 * DEG);
    const ramp = () => mul(P.kick, min(1, div(sub(t, P.tv), KICK_RAMP)));
    const psiV = () => where(small, 0, np.atan2(A(vE), A(vr)));
    const psi = () => where(F.phase3, sub(Math.PI / 2, th3), where(lt(t, P.tv), 0, max(ramp, psiV)));
    const dx = () => add(mul(() => np.cos(A(psi)), rx), mul(() => np.sin(A(psi)), ry));
    const dy = () => sub(mul(() => np.cos(A(psi)), ry), mul(() => np.sin(A(psi)), rx));

    const rate1 = where(F.burn1, mul(thr, MDOT1), 0);
    const g = () => div(MU_EARTH, mul(rr, rr));
    const ax = sub(div(sub(mul(Fth, dx), mul(Dg, ux)), m), mul(g, rx));
    const ay = sub(div(sub(mul(Fth, dy), mul(Dg, uy)), m), mul(g, ry));
    const cosA = () => add(mul(dx, ux), mul(dy, uy));
    const sinG = () => add(mul(rx, ux), mul(ry, uy));
    const loss = add(add(div(sub(fIdeal, Fth), m), mul(g, sinG)), add(div(Dg, m), mul(div(Fth, m), sub(1, cosA))));
    return { x: A(Y.vx), y: A(Y.vy), vx: ax, vy: ay, p1: mul(rate1, -1), loss, rate1 };
  };

  const energy = (x: Arr, y: Arr, vx: Arr, vy: Arr) =>
    sub(mul(add(mul(vx, vx), mul(vy, vy)), 0.5), div(MU_EARTH, sqrt(add(mul(x, x), mul(y, y)))));

  const step = (S: JState, P: JParams, dtArr: Arr): JState => {
    const burn1 = gt(S.p1, 0);
    const coasting = and(not(burn1), lt(S.cs, VEHICLE.coast));
    const phase3 = and(not(burn1), not(coasting));
    const burn2 = and(phase3, gt(S.p2, 0));
    const F: Phase = { burn1, burn2, phase3 };
    const Y0: { [K in keyof Dyn]: Arr } = { x: S.x, y: S.y, vx: S.vx, vy: S.vy, p1: S.p1, loss: S.loss };

    const k1 = deriv(Y0, S.t, S.tau, S.p2, F, P);
    // Step size: land exactly on the events.
    let h: Arr = dtArr.ref;
    for (const tb of [P.tv, add(P.tv, KICK_RAMP)]) {
      const cross = and(burn1, and(lt(S.t, sub(tb, 1e-9)), gt(add(S.t, h), tb)));
      h = where(cross, sub(tb, S.t), h);
    }
    h = where(and(burn1, lt(sub(S.p1, mul(k1.rate1, h)), 1e-12)), div(S.p1, max(k1.rate1, 1e-9)), h);
    h = where(coasting, min(h, sub(VEHICLE.coast, S.cs)), h);
    h = where(and(burn2, lt(sub(S.p2, mul(h, MDOT2)), 1e-12)), div(S.p2, MDOT2), h);
    h = max(h, 1e-6);
    const half = mul(h, 0.5);

    // Quantities with a constant rate inside the step.
    const tauRate = where(phase3, 1, 0);
    const p2Rate = where(burn2, -MDOT2, 0);
    const at = (c: Arr | number) => ({
      t: add(S.t, c),
      tau: add(S.tau, mul(tauRate, c)),
      p2: add(S.p2, mul(p2Rate, c)),
    });
    const axpy = (k: Dyn, c: L): Dyn => {
      const o = {} as Dyn;
      for (const key of DYN) o[key] = () => add(Y0[key], mul(k[key], c));
      return o;
    };
    const mid = at(half);
    const k2 = deriv(axpy(k1, half), mid.t, mid.tau, mid.p2, F, P);
    const k3 = deriv(axpy(k2, half), mid.t, mid.tau, mid.p2, F, P);
    const end = at(h);
    const k4 = deriv(axpy(k3, h), end.t, end.tau, end.p2, F, P);
    const h6 = div(h, 6);
    const N = {} as JState;
    for (const key of DYN) N[key] = add(Y0[key], mul(add(add(k1[key], mul(k2[key], 2)), add(mul(k3[key], 2), k4[key])), h6));
    N.t = end.t;
    N.tau = end.tau;
    N.p2 = where(lt(end.p2, 1e-3), 0, end.p2);
    N.p1 = where(lt(N.p1, 1e-3), 0, N.p1);
    const cs = add(S.cs, where(burn1, 0, h));
    N.cs = where(gt(cs, VEHICLE.coast - 1e-9), VEHICLE.coast, cs);

    // Cut-off at the target orbital energy: interpolate inside the step.
    const e0 = energy(S.x, S.y, S.vx, S.vy);
    const e1 = energy(N.x, N.y, N.vx, N.vy);
    const seco = and(phase3, np.greaterEqual(e1.ref, TARGET_ENERGY));
    const f = clip(div(sub(TARGET_ENERGY, e0), max(sub(e1, e0), 1e-9)), 0, 1);
    const I = {} as JState;
    for (const key of [...DYN, "t", "tau", "p2", "cs"] as const) I[key] = where(seco, add(S[key], mul(f, sub(N[key], S[key]))), N[key]);

    const alt = sub(sqrt(add(mul(I.x, I.x), mul(I.y, I.y))), R_EARTH);
    const crash = and(lt(alt, -1), gt(I.t, 1));
    const burnout = and(phase3, np.lessEqual(I.p2.ref, 0));
    I.end = where(seco, 1, where(crash, 3, where(burnout, 2, 0)));

    // Freeze finished trajectories.
    const done = gt(S.end, 0);
    const out = {} as JState;
    for (const key of STATE_KEYS) out[key] = where(done, S[key], I[key]);
    return out;
  };

  const body = (S: JState, P: JParams, dt: Arr) => {
    let s = S;
    for (let i = 0; i < unroll; i++) s = step(s, P, dt);
    return s;
  };
  return jax.jit(useVmap ? jax.vmap(body) : body);
}

export interface SweepCell {
  kick: number;
  pitch2: number;
  /** Perigee altitude, m (NaN after an impact). */
  perigee: number;
  apogee: number;
  /** Total losses, m/s. */
  loss: number;
  end: "seco" | "burnout" | "crash" | "timeout";
}

export interface SweepGrid {
  kicks: number[];
  pitches: number[];
}

export const SWEEP_GRID: SweepGrid = {
  kicks: Array.from({ length: 19 }, (_, i) => 0.5 + 0.25 * i), // 0.5 … 5°
  pitches: Array.from({ length: 21 }, (_, i) => -10 + 3 * i), // −10 … 50°
};

type StepFn = ReturnType<typeof makeAscentStep>;
const stepCache = new WeakMap<Jax, StepFn>();

/** The compiled batched step for this jax module (built once). */
export function ascentStep(jax: Jax): StepFn {
  let s = stepCache.get(jax);
  if (!s) {
    s = makeAscentStep(jax);
    stepCache.set(jax, s);
  }
  return s;
}

/**
 * Fly every (state, params) pair at once. `params` gives one AscentParams per
 * trajectory. Resolves to the final state of each, as plain numbers.
 * `shouldStop` lets the caller abandon a stale run between chunks.
 */
export async function flyBatch(
  jax: Jax,
  params: readonly AscentParams[],
  opts: { dt?: number; maxSteps?: number; chunk?: number; shouldStop?: () => boolean } = {},
): Promise<{ x: number; y: number; vx: number; vy: number; loss: number; end: number; t: number; p2: number }[] | null> {
  const np = jax.numpy;
  const n = params.length;
  const dt = opts.dt ?? 3;
  const maxSteps = opts.maxSteps ?? 400;
  const chunk = opts.chunk ?? 25;
  const f64 = { dtype: np.float64 };
  const col = (fn: (p: AscentParams) => number) => np.array(Float64Array.from(params, fn), f64);
  const full = (v: number) => np.array(new Float64Array(n).fill(v), f64);
  const P0: JParams = {
    tv: col((p) => p.tVertical),
    kick: col((p) => p.kick * DEG),
    tan0: col((p) => Math.tan(p.pitch2 * DEG)),
    T: col((p) => p.levelTime),
    payload: col((p) => p.payload),
    thrQ: col((p) => (p.throttleQ ? 1 : 0)),
  };
  const dtArr = full(dt);
  let S: JState = {
    x: full(0), y: full(R_EARTH), vx: full(0), vy: full(0),
    p1: full(VEHICLE.s1.prop), p2: full(VEHICLE.s2.prop), cs: full(0), tau: full(0), t: full(0),
    loss: full(0), end: full(0),
  };
  const step = ascentStep(jax);
  const disposeAll = () => {
    for (const k of STATE_KEYS) S[k].dispose();
    for (const k of PARAM_KEYS) P0[k].dispose();
    dtArr.dispose();
  };
  for (let i = 0; i < maxSteps; i++) {
    const Pi = {} as JParams;
    for (const k of PARAM_KEYS) Pi[k] = P0[k].ref;
    S = step(S, Pi, dtArr.ref);
    if ((i + 1) % chunk === 0) {
      const ends = await S.end.ref.data();
      if (opts.shouldStop?.()) {
        disposeAll();
        return null;
      }
      let all = true;
      for (let j = 0; j < n; j++) if (ends[j] === 0) all = false;
      if (all) break;
      await new Promise((res) => setTimeout(res, 0));
    }
  }
  const read = async (k: (typeof STATE_KEYS)[number]) => Array.from(await S[k].ref.data());
  const [x, y, vx, vy, loss, end, t, p2] = await Promise.all((["x", "y", "vx", "vy", "loss", "end", "t", "p2"] as const).map(read));
  disposeAll();
  return Array.from({ length: n }, (_, j) => ({ x: x[j]!, y: y[j]!, vx: vx[j]!, vy: vy[j]!, loss: loss[j]!, end: end[j]!, t: t[j]!, p2: p2[j]! }));
}

const END = ["timeout", "seco", "burnout", "crash"] as const;

/** Fly the kick × upper-stage-pitch grid around `base` (other controls held). */
export async function sweepAscent(jax: Jax, base: AscentParams, shouldStop?: () => boolean, grid = SWEEP_GRID): Promise<SweepCell[] | null> {
  const params: AscentParams[] = [];
  for (const pitch2 of grid.pitches) for (const kick of grid.kicks) params.push({ ...base, kick, pitch2 });
  const out = await flyBatch(jax, params, { shouldStop });
  if (!out) return null;
  return out.map((s, i) => {
    const o = orbitOf(s.x, s.y, s.vx, s.vy);
    const end = END[Math.round(s.end)] ?? "timeout";
    return {
      kick: params[i]!.kick,
      pitch2: params[i]!.pitch2,
      perigee: end === "crash" ? NaN : o.rp - R_EARTH,
      apogee: end === "crash" ? NaN : o.ra - R_EARTH,
      loss: s.loss,
      end,
    };
  });
}
