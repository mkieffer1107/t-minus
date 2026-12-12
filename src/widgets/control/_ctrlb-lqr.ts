/**
 * Small dense-matrix helpers and a continuous-time LQR solver for the Control figures.
 * Not a widget: files starting with "_" are never registered.
 *
 * The algebraic Riccati equation  AᵀP + PA − P B R⁻¹ Bᵀ P + Q = 0  is solved by integrating the
 * Riccati differential equation  dP/dτ = AᵀP + PA − P B R⁻¹ Bᵀ P + Q  from P = 0 until it stops changing.
 * That converges to the stabilising solution whenever (A, B) is stabilisable and the weighted states
 * "see" every unstable mode, which is always true for the pitch models used here.
 * Single input only (B is a column, R a scalar): that is all the figures need.
 */

export type Mat = number[][];

export function zeros(n: number, m = n): Mat {
  return Array.from({ length: n }, () => new Array<number>(m).fill(0));
}

export function matMul(a: Mat, b: Mat): Mat {
  const n = a.length;
  const m = b[0]!.length;
  const k = b.length;
  const out = zeros(n, m);
  for (let i = 0; i < n; i++)
    for (let j = 0; j < m; j++) {
      let s = 0;
      for (let l = 0; l < k; l++) s += a[i]![l]! * b[l]![j]!;
      out[i]![j] = s;
    }
  return out;
}

export function transpose(a: Mat): Mat {
  return a[0]!.map((_, j) => a.map((row) => row[j]!));
}

/** Characteristic polynomial coefficients [1, c1, …, cn] of an n×n matrix (n ≤ 4), via Faddeev–LeVerrier. */
export function charPoly(a: Mat): number[] {
  const n = a.length;
  const coeffs = [1];
  let mk = zeros(n);
  for (let k = 1; k <= n; k++) {
    // M_k = A·M_{k−1} + c_{k−1} I ;  c_k = −tr(A·M_k)/k
    const am = matMul(a, mk);
    const ck1 = coeffs[k - 1]!;
    for (let i = 0; i < n; i++) am[i]![i]! += ck1;
    mk = am;
    const amk = matMul(a, mk);
    let tr = 0;
    for (let i = 0; i < n; i++) tr += amk[i]![i]!;
    coeffs.push(-tr / k);
  }
  return coeffs;
}

export interface LqrResult {
  /** Gain row: u = −K·x. */
  K: number[];
  /** Riccati solution. */
  P: Mat;
  /** True if the iteration settled. */
  converged: boolean;
}

/**
 * Continuous LQR for ẋ = A x + B u (single input), cost ∫ xᵀQx + R u² dt.
 * `dt` is the pseudo-time step of the Riccati integration; it must be small compared with the fastest
 * time constant in A (a fifth of it is safe for RK4).
 */
export function lqr(A: Mat, B: number[], Q: Mat, R: number, dt: number, maxSteps = 40000): LqrResult {
  const n = A.length;
  const At = transpose(A);
  const rinv = 1 / R;
  const f = (P: Mat): Mat => {
    const pa = matMul(P, A);
    const atp = matMul(At, P);
    const pb = P.map((row) => row.reduce((s, v, j) => s + v * B[j]!, 0));
    const out = zeros(n);
    for (let i = 0; i < n; i++)
      for (let j = 0; j < n; j++) out[i]![j] = atp[i]![j]! + pa[i]![j]! - rinv * pb[i]! * pb[j]! + Q[i]![j]!;
    return out;
  };
  const axpy = (P: Mat, D: Mat, h: number): Mat => P.map((row, i) => row.map((v, j) => v + h * D[i]![j]!));
  let P = zeros(n);
  let converged = false;
  for (let step = 0; step < maxSteps; step++) {
    const k1 = f(P);
    const k2 = f(axpy(P, k1, dt / 2));
    const k3 = f(axpy(P, k2, dt / 2));
    const k4 = f(axpy(P, k3, dt));
    let change = 0;
    let size = 1e-300;
    const next = zeros(n);
    for (let i = 0; i < n; i++)
      for (let j = 0; j < n; j++) {
        const d = (dt / 6) * (k1[i]![j]! + 2 * k2[i]![j]! + 2 * k3[i]![j]! + k4[i]![j]!);
        next[i]![j] = P[i]![j]! + d;
        change = Math.max(change, Math.abs(d));
        size = Math.max(size, Math.abs(next[i]![j]!));
      }
    P = next;
    if (!Number.isFinite(size)) break;
    if (step > 20 && change < 1e-10 * size * dt * 1e3) {
      converged = true;
      break;
    }
  }
  const K = B.length ? P[0]!.map((_, j) => rinv * B.reduce((s, b, i) => s + b * P[i]![j]!, 0)) : [];
  return { K, P, converged };
}

/** Integrate ẋ = M x (RK4) from x0 for tEnd seconds; returns samples every `every` steps. */
export function simulateLinear(M: Mat, x0: number[], tEnd: number, dt: number, forcing?: (t: number) => number[]): { t: number[]; x: number[][] } {
  const f = (t: number, x: number[]) => {
    const g = forcing ? forcing(t) : null;
    return M.map((row, i) => row.reduce((s, v, j) => s + v * x[j]!, 0) + (g ? g[i]! : 0));
  };
  const steps = Math.max(1, Math.min(200000, Math.round(tEnd / dt)));
  const every = Math.max(1, Math.round(steps / 600));
  const ts = [0];
  const xs = [x0.slice()];
  let x = x0.slice();
  for (let s = 0; s < steps; s++) {
    const t = s * dt;
    const k1 = f(t, x);
    const k2 = f(t + dt / 2, x.map((v, i) => v + (dt / 2) * k1[i]!));
    const k3 = f(t + dt / 2, x.map((v, i) => v + (dt / 2) * k2[i]!));
    const k4 = f(t + dt, x.map((v, i) => v + dt * k3[i]!));
    x = x.map((v, i) => v + (dt / 6) * (k1[i]! + 2 * k2[i]! + 2 * k3[i]! + k4[i]!));
    if ((s + 1) % every === 0 || s === steps - 1) {
      ts.push((s + 1) * dt);
      xs.push(x.slice());
    }
    if (x.some((v) => !Number.isFinite(v) || Math.abs(v) > 1e6)) break;
  }
  return { t: ts, x: xs };
}
