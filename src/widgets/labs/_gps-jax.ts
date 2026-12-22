/**
 * The GPS lab's numerical engine on jax-js: the Jacobian of the pseudorange
 * model by forward-mode automatic differentiation (`jacfwd`), the normal
 * equations by `numpy.linalg.solve`, DOP by `numpy.linalg.inv`, and the
 * Monte-Carlo scatter as one `vmap` over a batch of noisy pseudorange vectors.
 *
 * Everything runs in float64: positions are ~26,000 km and we care about
 * millimetres, which float32 (7 significant digits ≈ 3 m here) cannot hold.
 *
 * jax-js notes that bit us:
 *   - `jacfwd(f)(x)` returns shape [n_in, n_out] in this version — the
 *     TRANSPOSE of JAX's [n_out, n_in]. We probe the orientation once on a
 *     known 2→3 function rather than trusting either convention.
 *   - `arr.js()` consumes the array (refcount −1), like passing it to a function.
 *   - `random.normal` returns float32; cast with `.astype(np.float64)`.
 *
 * If anything throws, the engine flags itself `broken` and the caller falls
 * back to the analytic TypeScript engine in _gps-model.ts.
 */
import { useEffect, useMemo, useState } from "react";
import { loadJax, useJax, type Jax } from "../lib/jax";
import { analyticEngine, RIDGE, type Engine, type StepResult, type Vec3 } from "./_gps-model";

type Arr = InstanceType<Jax["numpy"]["Array"]>;

export interface JaxEngine extends Engine {
  /** Set when a jax call threw; the method then answered with the analytic engine. */
  broken: boolean;
  /** jacfwd returns [n_in, n_out] (true for jax-js today). */
  transposed: boolean;
}

/** Does jacfwd put the input axis first? Checked on f(x) = [x₀, 2x₁, 3x₀]. */
export function jacfwdInputFirst(jax: Jax): boolean {
  const np = jax.numpy;
  const f = (x: Arr) => np.stack([x.ref.slice(0), x.ref.slice(1).mul(2), x.slice(0).mul(3)]);
  const J = jax.jacfwd(f)(np.array([1, 2], { dtype: np.float64 }));
  const shape = [...J.shape];
  J.dispose();
  if (shape[0] === 2 && shape[1] === 3) return true;
  if (shape[0] === 3 && shape[1] === 2) return false;
  throw new Error(`unexpected jacfwd shape ${shape.join("×")}`);
}

export function makeJaxEngine(jax: Jax): JaxEngine {
  const np = jax.numpy;
  const F64 = { dtype: np.float64 };
  const transposed = jacfwdInputFirst(jax);

  /** The pseudorange model as a jax function of p = [x, y, z(, cb)]. Satellites are constants. */
  const model = (sats: readonly Vec3[], n: number) => (p: Arr) => {
    const S = np.array(sats.map((s) => [...s]), F64);
    if (n === 3) {
      const d = S.sub(p);
      return np.sqrt(np.sum(d.ref.mul(d), 1));
    }
    const d = S.sub(p.ref.slice([0, 3]));
    return np.sqrt(np.sum(d.ref.mul(d), 1)).add(p.slice(3));
  };

  /** Jᵀ (shape n × m) of the model at p, whatever orientation jacfwd uses. Consumes p. */
  const jacT = (f: (p: Arr) => Arr, p: Arr): Arr => {
    const J = jax.jacfwd(f)(p);
    return transposed ? J : J.transpose();
  };

  /** One Gauss–Newton update inside jax. Consumes p and rho. */
  const gnUpdate = (f: (p: Arr) => Arr, p: Arr, rho: Arr): Arr => {
    const Jt = jacT(f, p.ref);
    const r = rho.sub(f(p.ref));
    const N = np.matmul(Jt.ref, Jt.ref.transpose());
    const g = np.matmul(Jt, r);
    return p.add(np.linalg.solve(N, g));
  };

  const eng: JaxEngine = {
    kind: "jax",
    broken: false,
    transposed,
    jacobian(sats, p) {
      try {
        const Jt = jacT(model(sats, p.length), np.array(p as number[], F64));
        return Jt.transpose().js() as number[][];
      } catch (e) {
        return fail(e, () => analyticEngine.jacobian(sats, p));
      }
    },
    step(sats, rho, p): StepResult {
      try {
        const f = model(sats, p.length);
        const pA = np.array(p as number[], F64);
        const Jt = jacT(f, pA.ref);
        const r = np.array(rho as number[], F64).sub(f(pA));
        const N = np.matmul(Jt.ref, Jt.ref.transpose());
        const g = np.matmul(Jt.ref, r.ref);
        const dp = np.linalg.solve(N, g).js() as number[];
        return { H: Jt.transpose().js() as number[][], resid: r.js() as number[], dp };
      } catch (e) {
        return fail(e, () => analyticEngine.step(sats, rho, p));
      }
    },
    cofactor(H) {
      try {
        const A = np.array(H as number[][], F64);
        const N = np.matmul(A.ref.transpose(), A).add(np.eye(H[0]!.length, undefined, F64).mul(RIDGE));
        return np.linalg.inv(N).js() as number[][];
      } catch (e) {
        return fail(e, () => analyticEngine.cofactor(H));
      }
    },
    monteCarlo(sats, rhoClean, start, sigmaKm, n, seed, iters = 2) {
      try {
        const m = sats.length;
        const f = model(sats, start.length);
        const noise = jax.random.normal(jax.random.key(seed), [n, m]).astype(np.float64);
        const batch = np.array(rhoClean as number[], F64).reshape([1, m]).add(noise.mul(sigmaKm));
        const fix = (rho: Arr) => {
          let p = np.array(start as number[], F64);
          for (let k = 0; k < iters; k++) p = gnUpdate(f, p, rho.ref);
          rho.dispose();
          return p;
        };
        return jax.vmap(fix)(batch).js() as number[][];
      } catch (e) {
        return fail(e, () => analyticEngine.monteCarlo(sats, rhoClean, start, sigmaKm, n, seed, iters));
      }
    },
  };

  function fail<T>(e: unknown, fallback: () => T): T {
    if (!eng.broken) console.error("GPS lab: jax-js call failed, using the analytic Jacobian", e);
    eng.broken = true;
    return fallback();
  }

  return eng;
}

export type EngineStatus = "loading" | "jax" | "fallback";

/**
 * The engine a widget should use right now. While jax-js loads (or if it never
 * does) this is the analytic engine; `status` says which, for the visible note.
 */
export function useGpsEngine(timeoutMs = 20_000): { engine: Engine; status: EngineStatus } {
  const jax = useJax();
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let live = true;
    const timer = setTimeout(() => live && setFailed(true), timeoutMs);
    loadJax().then(
      () => clearTimeout(timer),
      () => live && setFailed(true),
    );
    return () => {
      live = false;
      clearTimeout(timer);
    };
  }, [timeoutMs]);
  const jaxEngine = useMemo(() => {
    if (!jax) return null;
    try {
      return makeJaxEngine(jax);
    } catch (e) {
      console.error("GPS lab: jax-js engine unavailable", e);
      return null;
    }
  }, [jax]);
  if (jaxEngine && !jaxEngine.broken) return { engine: jaxEngine, status: "jax" };
  if (jax || failed) return { engine: analyticEngine, status: "fallback" };
  return { engine: analyticEngine, status: "loading" };
}
