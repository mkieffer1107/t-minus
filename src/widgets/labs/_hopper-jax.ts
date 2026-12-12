/**
 * Batched Monte-Carlo for the hopper lab, in jax-js. Not a widget.
 *
 * `stepOne` is the jax-js twin of `hopperStep` in `_hopper-sim.ts` (same state, parameter and
 * input layout, same equations, branch-free with `where`). It is vectorised over flights with
 * `vmap` and compiled once with `jit`; the rollout is a plain JavaScript loop that calls the
 * compiled step, so nothing long is unrolled into the trace.
 *
 * Reference counting: every jax function consumes its array arguments. Inside `stepOne` all
 * operations go through the small wrappers below, which pass `.ref` (a new reference) instead of
 * the array itself, so any intermediate can be reused freely. The originals are tracers that only
 * exist while `jit` traces the function once, so nothing leaks at run time.
 */
import type { Jax } from "../lib";
import {
  ARRIVE_DX, ARRIVE_V, CLIMB_RATE, DESCENT_RATE, DESCENT_TIMEOUT, E, EX_MAX, G, G0, H1, HSUB, IZ_MAX, NE, NS_BASE, NSUB, P, S, THETA_MAX, TS,
  actAlpha, delaySteps, judge, makeParams, type HopperConfig, type Touchdown,
} from "./_hopper-sim";
import { makeNormal, makeUniform } from "./_pid-sim";

type Arr = import("@jax-js/jax").Array;
type Val = Arr | number;

function buildStep(jax: Jax, nd: number, k: number) {
  const np = jax.numpy;
  const r = (a: Val): Val => (typeof a === "number" ? a : a.ref);
  const add = (a: Val, b: Val) => np.add(r(a), r(b));
  const sub = (a: Val, b: Val) => np.subtract(r(a), r(b));
  const mul = (a: Val, b: Val) => np.multiply(r(a), r(b));
  const div = (a: Val, b: Val) => np.trueDivide(r(a), r(b));
  const clip = (a: Val, lo: Val, hi: Val) => np.clip(r(a), r(lo), r(hi));
  const where = (c: Val, a: Val, b: Val) => np.where(r(c), r(a), r(b));
  const gt = (a: Val, b: Val) => np.greater(r(a), r(b));
  const lt = (a: Val, b: Val) => np.less(r(a), r(b));
  const ge = (a: Val, b: Val) => np.greaterEqual(r(a), r(b));
  const and = (a: Val, b: Val) => np.logicalAnd(r(a), r(b));
  const or = (a: Val, b: Val) => np.logicalOr(r(a), r(b));
  const abs = (a: Val) => np.abs(r(a));
  const sin = (a: Val) => np.sin(r(a));
  const cos = (a: Val) => np.cos(r(a));
  const max = (a: Val, b: Val) => np.maximum(r(a), r(b));
  const min = (a: Val, b: Val) => np.minimum(r(a), r(b));
  const fAlpha = 1 - Math.exp(-HSUB / H1.tauF);
  const fMin = H1.thrMin * H1.fMax;

  function stepOne(sIn: Arr, pIn: Arr, eIn: Arr): Arr {
    const s = np.unstack(sIn);
    const p = np.unstack(pIn);
    const e = np.unstack(eIn);
    let x: Val = s[S.x]!, z: Val = s[S.z]!, vx: Val = s[S.vx]!, vz: Val = s[S.vz]!, th: Val = s[S.th]!, om: Val = s[S.om]!;
    let m: Val = s[S.m]!, d: Val = s[S.d]!, F: Val = s[S.F]!;
    const zref = s[S.zref]!, desc = s[S.desc]!, landedOld = s[S.landed]!;
    const t = e[E.t]!, wind = e[E.wind]!;
    const thM = add(th, e[E.nT]!);
    const omM = add(om, e[E.nW]!);
    // Position loop.
    const xref = where(ge(t, p[P.tTr]!), p[P.padX]!, 0);
    const ex = clip(sub(xref, x), -EX_MAX, EX_MAX);
    const thCmd = mul(p[P.posOn]!, clip(div(sub(mul(p[P.kpX]!, ex), mul(p[P.kdX]!, vx)), G), -THETA_MAX, THETA_MAX));
    // Attitude loop.
    const dCmd = clip(sub(mul(p[P.kpT]!, sub(thCmd, thM)), mul(p[P.kdT]!, omM)), -H1.dMax, H1.dMax);
    // Altitude loop.
    const hopZ = p[P.hopZ]!;
    const descB = gt(desc, 0.5);
    const climbing = where(lt(zref, sub(hopZ, 1e-6)), 1, 0);
    const vzref = where(descB, -DESCENT_RATE, mul(climbing, CLIMB_RATE));
    const ez = sub(zref, z);
    const az = add(add(mul(p[P.kpZ]!, ez), mul(p[P.kdZ]!, sub(vzref, vz))), s[S.iz]!);
    const mHat = where(gt(p[P.mModel]!, 0.5), m, H1.mNominal);
    const Fraw = div(mul(mHat, add(az, G)), max(cos(thM), 0.7));
    const Fcmd = clip(Fraw, fMin, H1.fMax);
    const freeze = or(and(gt(Fraw, H1.fMax), gt(ez, 0)), and(lt(Fraw, fMin), lt(ez, 0)));
    const iz = clip(add(s[S.iz]!, where(freeze, 0, mul(mul(p[P.kiZ]!, ez), TS))), -IZ_MAX, IZ_MAX);
    // Guidance.
    const zrefN = where(descB, max(sub(zref, DESCENT_RATE * TS), -1.5), min(add(zref, CLIMB_RATE * TS), hopZ));
    const near = and(and(ge(t, add(p[P.tTr]!, 3)), lt(abs(sub(x, p[P.padX]!)), ARRIVE_DX)), lt(abs(vx), ARRIVE_V));
    const arrive = and(
      and(and(gt(p[P.hop]!, 0.5), gt(p[P.posOn]!, 0.5)), ge(zref, sub(hopZ, 1e-6))),
      or(near, ge(t, add(p[P.tTr]!, DESCENT_TIMEOUT))),
    );
    const descN = where(or(descB, arrive), 1, 0);
    // Delay line.
    const dApplied: Val = nd > 0 ? s[NS_BASE + nd - 1]! : dCmd;
    const buf: Val[] = [];
    for (let i = 0; i < nd; i++) buf.push(i === 0 ? dCmd : s[NS_BASE + i - 1]!);
    // Physics.
    const aAct = p[P.aAct]!;
    for (let k = 0; k < NSUB; k++) {
      F = add(F, mul(sub(Fcmd, F), fAlpha));
      d = add(d, mul(sub(dApplied, d), aAct));
      const rel = sub(wind, vx);
      const Fw = mul(0.5 * H1.rho * H1.CdA, mul(rel, abs(rel)));
      const tmd = sub(th, d);
      const ax = div(add(mul(F, sin(tmd)), Fw), m);
      const azz = sub(div(mul(F, cos(tmd)), m), G);
      const al = div(add(mul(mul(F, H1.lcg), sin(d)), mul(Fw, H1.lcp)), H1.I);
      vx = add(vx, mul(ax, HSUB)); vz = add(vz, mul(azz, HSUB)); om = add(om, mul(al, HSUB));
      x = add(x, mul(vx, HSUB)); z = add(z, mul(vz, HSUB)); th = add(th, mul(om, HSUB));
      m = max(sub(m, div(mul(F, HSUB), H1.isp * G0)), H1.mDry);
    }
    // Ground.
    const below = lt(z, 0);
    const touch = and(below, or(gt(descN, 0.5), lt(vz, -3)));
    const hold = and(below, np.logicalNot(r(touch)));
    const landed = where(touch, 1, 0);
    z = where(hold, 0, z);
    vz = where(hold, max(vz, 0), vz);
    vx = where(hold, 0, vx);
    om = where(hold, 0, om);
    th = where(hold, 0, th);
    const maxTilt = max(s[S.maxTilt]!, abs(th));
    const next: Val[] = [];
    next[S.x] = x; next[S.z] = z; next[S.vx] = vx; next[S.vz] = vz; next[S.th] = th; next[S.om] = om; next[S.m] = m; next[S.d] = d; next[S.F] = F;
    next[S.iz] = iz; next[S.zref] = zrefN; next[S.desc] = descN; next[S.landed] = landed; next[S.maxTilt] = maxTilt;
    for (let i = 0; i < nd; i++) next[NS_BASE + i] = buf[i]!;
    // A landed flight is frozen.
    const frozen = gt(landedOld, 0.5);
    const outs = next.map((v, i) => where(frozen, s[i]!, v));
    return np.stack(outs);
  }
  /** `k` controller periods per call: e is [k, NE] per flight. A short unroll amortises the call overhead. */
  function stepMany(sIn: Arr, pIn: Arr, eIn: Arr): Arr {
    if (k === 1) return stepOne(sIn, pIn, eIn.reshape([NE]));
    const rows = np.unstack(eIn);
    let st = sIn;
    for (let i = 0; i < k; i++) st = stepOne(st, i === k - 1 ? pIn : pIn.ref, rows[i]!);
    return st;
  }
  return jax.jit(jax.vmap(stepMany, [0, 0, 0]));
}

const cache = new WeakMap<Jax, Map<number, ReturnType<typeof buildStep>>>();

/** The jitted, vmapped step for a delay line of `nd` samples (compiled on first call, then cached). */
export function batchedStep(jax: Jax, nd: number, k = STEPS_PER_CALL) {
  let m = cache.get(jax);
  if (!m) cache.set(jax, (m = new Map()));
  const key = nd * 1000 + k;
  let f = m.get(key);
  if (!f) m.set(key, (f = buildStep(jax, nd, k)));
  return f;
}

/** Controller periods advanced per call of the compiled step (a short, fixed unroll). */
export const STEPS_PER_CALL = 5;

/** A 1 − cos gust of amplitude `amp` (m/s) starting at t0 and lasting `dur` seconds. */
export const gustShape = (t: number, t0: number, amp: number, dur = 2) =>
  t >= t0 && t <= t0 + dur ? 0.5 * amp * (1 - Math.cos((2 * Math.PI * (t - t0)) / dur)) : 0;

/** What the Monte-Carlo randomises, and how much. */
export const MC_SPREAD = {
  tiltSigma: 4, // deg
  rateSigma: 3, // deg/s
  mass: [1600, 2000] as const, // kg
  bw: [0.5, 1.5] as const, // × the lab's actuator bandwidth
  wind: 10, // ±m/s steady
  gust: 18, // ±m/s peak
  noiseT: 0.3, // deg (1σ)
  noiseW: 1, // deg/s (1σ)
  start: 10, // m above the pad
  tEnd: 50, // s
} as const;

export interface McFlight {
  theta0: number;
  omega0: number;
  m0: number;
  bw: number;
  wind: number;
  gustAmp: number;
  gustT: number;
  noise: () => number;
}

export function mcFlights(n: number, seed = 7, bwNominal = 10): McFlight[] {
  const rnd = makeNormal(seed);
  const uni = makeUniform(seed + 99991);
  const D = Math.PI / 180;
  return Array.from({ length: n }, (_, i) => ({
    theta0: MC_SPREAD.tiltSigma * D * rnd(),
    omega0: MC_SPREAD.rateSigma * D * rnd(),
    m0: MC_SPREAD.mass[0] + (MC_SPREAD.mass[1] - MC_SPREAD.mass[0]) * uni(),
    bw: bwNominal * (MC_SPREAD.bw[0] + (MC_SPREAD.bw[1] - MC_SPREAD.bw[0]) * uni()),
    wind: MC_SPREAD.wind * (2 * uni() - 1),
    gustAmp: MC_SPREAD.gust * (2 * uni() - 1),
    gustT: 3 + 20 * uni(),
    noise: makeNormal(seed * 7919 + i * 104729 + 1),
  }));
}

/** Initial state, parameters and per-step inputs for a set of Monte-Carlo flights, as plain arrays. */
export function mcSetup(cfg: HopperConfig, flights: McFlight[]) {
  const nd = delaySteps(cfg.delay);
  const mcCfg: HopperConfig = { ...cfg, hop: true, posLoop: true, tTranslate: 1, hopZ: MC_SPREAD.start };
  const ns = NS_BASE + nd;
  const s0: number[][] = flights.map((f) => {
    const s = new Array<number>(ns).fill(0);
    s[S.z] = MC_SPREAD.start; s[S.zref] = MC_SPREAD.start; s[S.th] = f.theta0; s[S.om] = f.omega0; s[S.m] = f.m0; s[S.F] = f.m0 * G;
    s[S.maxTilt] = Math.abs(f.theta0);
    return s;
  });
  const params: number[][] = flights.map((f) => {
    const p = makeParams(mcCfg);
    p[P.aAct] = actAlpha(f.bw);
    return p;
  });
  const D = Math.PI / 180;
  const ext = (f: McFlight, t: number): number[] => [
    MC_SPREAD.noiseT * D * f.noise(), MC_SPREAD.noiseW * D * f.noise(), f.wind + gustShape(t, f.gustT, f.gustAmp), t,
  ];
  return { nd, ns, s0, params, ext, padX: mcCfg.padX };
}

export interface McResult {
  flights: number;
  touchdowns: Touchdown[];
  success: number;
}

/**
 * Run `n` randomised hops at once. Calls `onProgress(fraction)` and yields to the browser between
 * chunks. Stops early when every flight has landed or `shouldStop()` returns true.
 */
export async function runMonteCarlo(
  jax: Jax, cfg: HopperConfig, n = 256, seed = 7,
  onProgress?: (f: number) => void, shouldStop?: () => boolean,
): Promise<McResult | null> {
  const np = jax.numpy;
  const flights = mcFlights(n, seed, cfg.actBw);
  const { nd, ns, s0, params, ext, padX } = mcSetup(cfg, flights);
  const step = batchedStep(jax, nd);
  let state = np.array(s0);
  const pArr = np.array(params);
  const K = STEPS_PER_CALL;
  const nCalls = Math.ceil(MC_SPREAD.tEnd / TS / K);
  const buf = new Float32Array(n * K * NE);
  try {
    for (let c = 0; c < nCalls; c++) {
      for (let k = 0; k < n; k++)
        for (let j = 0; j < K; j++) buf.set(ext(flights[k]!, (c * K + j) * TS), (k * K + j) * NE);
      state = step(state, pArr.ref, np.array(buf).reshape([n, K, NE]));
      const i = c;
      if (i % 20 === 19) {
        const data = (await state.ref.data()) as Float32Array;
        let all = true;
        for (let k = 0; k < n; k++) if (data[k * ns + S.landed]! < 0.5) { all = false; break; }
        onProgress?.((i + 1) / nCalls);
        if (all) break;
        if (shouldStop?.()) return null;
        await new Promise((res) => setTimeout(res, 0));
      }
    }
    const final = (await state.ref.data()) as Float32Array;
    const touchdowns: Touchdown[] = [];
    for (let k = 0; k < n; k++) touchdowns.push(judge(Array.from(final.subarray(k * ns, (k + 1) * ns)), padX));
    onProgress?.(1);
    return { flights: n, touchdowns, success: touchdowns.filter((t) => t.ok).length / n };
  } finally {
    state.dispose();
    pArr.dispose();
  }
}

/** Same flights through the plain TypeScript integrator (used by the tests, and as a reference). */
export function runMonteCarloTs(
  hopperStep: (s: readonly number[], p: readonly number[], e: readonly number[]) => number[],
  cfg: HopperConfig, n = 32, seed = 7,
): McResult {
  const flights = mcFlights(n, seed, cfg.actBw);
  const { s0, params, ext, padX } = mcSetup(cfg, flights);
  const touchdowns = flights.map((f, k) => {
    let s = s0[k]!;
    for (let i = 0, N = Math.round(MC_SPREAD.tEnd / TS); i < N; i++) {
      s = hopperStep(s, params[k]!, ext(f, i * TS));
      if (s[S.landed]! > 0.5) break;
    }
    return judge(s, padX);
  });
  return { flights: n, touchdowns, success: touchdowns.filter((t) => t.ok).length / n };
}

