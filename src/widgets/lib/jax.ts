/**
 * jax-js loader for simulation-heavy widgets (differentiable physics,
 * Monte-Carlo, optimisation). https://github.com/ekzhang/jax-js
 *
 * jax-js is ~75 kB gzipped and compiles its kernels to WebAssembly at run
 * time, so it is loaded lazily: importing this file costs nothing until
 * `loadJax()` / `useJax()` is called.
 *
 *   const jax = useJax();              // null until ready
 *   if (!jax) return <Loading />;
 *   const { numpy: np, grad, jit, vmap } = jax;
 *
 * Things to know (read node_modules/@jax-js/jax/README.md):
 *   - Arrays are reference-counted. Passing an array to any jax function
 *     CONSUMES it. Use `x.ref` when you need `x` again afterwards, and
 *     `.dispose()` anything you create and do not pass on.
 *   - Read results back with `arr.js()` (nested JS arrays) or `await arr.data()`.
 *   - There is no scan/while primitive: write time-stepping loops as plain JS
 *     loops inside the traced function (they are unrolled), keep step counts
 *     modest (≲ 300), and wrap the whole thing in `jit()` once (module scope
 *     or useMemo) so it compiles a single time.
 *   - Default dtype is float32. Pass `{ dtype: np.float64 }` when precision matters.
 *   - It also runs under Bun, so simulation code can be unit-tested with `bun test`.
 */
import { useEffect, useState } from "react";

export type Jax = typeof import("@jax-js/jax");

let cached: Promise<Jax> | null = null;

export function loadJax(): Promise<Jax> {
  return (cached ??= (async () => {
    const jax = await import("@jax-js/jax");
    await jax.init("wasm");
    jax.defaultDevice("wasm");
    return jax;
  })());
}

/** Loads jax-js on first use; returns the module once the Wasm backend is ready. */
export function useJax(): Jax | null {
  const [jax, setJax] = useState<Jax | null>(null);
  useEffect(() => {
    let live = true;
    loadJax().then((j) => live && setJax(j), (e) => console.error("jax-js failed to load", e));
    return () => {
      live = false;
    };
  }, []);
  return jax;
}
