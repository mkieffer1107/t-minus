/**
 * Simulation core for the "Fly the Hopper" lab (widget hopper-lab). Not a widget.
 *
 * A 2-D rigid-body model of Hopper H-1 in the vertical x–z plane. θ is the pitch from vertical,
 * positive when the nose leans towards +x; δ is the gimbal angle, positive when it pitches the nose
 * towards +x (θ̈ = μ_c δ). The thrust line points at angle θ − δ from vertical.
 *
 *   ẍ = (F sin(θ − δ) + F_w) / m
 *   z̈ = F cos(θ − δ) / m − g
 *   θ̈ = (F l_cg sin δ + F_w l_cp) / I
 *   ṁ = −F / (I_sp g₀)                  (mass falls as propellant burns)
 *
 * F_w = ½ ρ C_d A (w − ẋ)|w − ẋ| is the side force from the wind w, acting l_cp above the CG.
 * Simplifications: I and l_cg are held constant as the tanks drain; no slosh, no bending, no
 * aerodynamic angle-of-attack moment beyond the side force (the hopper never flies fast).
 *
 * Controller (50 Hz, zero-order hold):
 *   attitude   δ_cmd = K_pθ (θ_cmd − θ_meas) − K_dθ ω_meas,           limited to ±8°
 *   position   θ_cmd = (K_px·clamp(x_ref − x, ±4 m) − K_dx ẋ) / g,    limited to ±15°
 *   altitude   F_cmd = m̂ (g + K_pz e_z + K_dz (ż_ref − ż) + K_iz ∫e_z) / cos θ, 40–100 % of 30 kN
 *              (the state holds the integral term K_iz ∫e_z itself, limited to ±IZ_MAX)
 * δ_cmd passes through a pure delay (whole samples) and a first-order actuator; thrust through a
 * 0.1 s engine lag.
 *
 * The state vector layout and `hopperStep` are mirrored exactly by the batched jax-js step in
 * `_hopper-jax.ts`; the test suite checks the two agree.
 */

export const G = 9.80665;
export const G0 = 9.80665;
export const DEG = Math.PI / 180;

export const H1 = {
  mWet: 2000,
  mDry: 1200,
  fMax: 30000,
  thrMin: 0.4,
  isp: 250,
  /** Pitch moment of inertia, kg·m² (held constant). */
  I: 9000,
  /** Gimbal-to-CG arm, m. */
  lcg: 3.0,
  /** Side-force centre above the CG, m. */
  lcp: 1.0,
  length: 8,
  diameter: 1.2,
  dMax: 8 * DEG,
  rho: 1.225,
  /** Side-force coefficient × side area (C_d ≈ 0.8 on 8 m × 1.2 m), m². */
  CdA: 0.8 * 8 * 1.2,
  /** Engine throttle time constant, s. */
  tauF: 0.1,
  /** Mass the controller assumes when it has no mass model. */
  mNominal: 2000,
} as const;

/** Controller period and physics sub-step, s. */
export const TS = 0.02;
export const NSUB = 2;
export const HSUB = TS / NSUB;
export const THETA_MAX = 15 * DEG;
export const EX_MAX = 4;
export const CLIMB_RATE = 2;
export const DESCENT_RATE = 1;
/** Start the descent when within this distance of the pad (and slow), or after DESCENT_TIMEOUT regardless. */
export const ARRIVE_DX = 1.0;
export const ARRIVE_V = 0.3;
export const DESCENT_TIMEOUT = 30;
/** Limit on the altitude loop's integral term, m/s². */
export const IZ_MAX = 4;

// State layout.
export const S = {
  x: 0, z: 1, vx: 2, vz: 3, th: 4, om: 5, m: 6, d: 7, F: 8, iz: 9, zref: 10, desc: 11, landed: 12, maxTilt: 13,
} as const;
export const NS_BASE = 14;

// Parameter layout (per flight).
export const P = {
  kpT: 0, kdT: 1, kpZ: 2, kdZ: 3, kiZ: 4, kpX: 5, kdX: 6, aAct: 7, mModel: 8, posOn: 9, hop: 10, padX: 11, hopZ: 12, tTr: 13,
} as const;
export const NP = 14;

// External inputs per control step: θ-noise, ω-noise, wind speed, time.
export const E = { nT: 0, nW: 1, wind: 2, t: 3 } as const;
export const NE = 4;

export interface HopperGains {
  /** Attitude: gimbal per pitch error (rad/rad) and per pitch rate (s). */
  kpT: number;
  kdT: number;
  /** Altitude: s⁻², s⁻¹, s⁻³. */
  kpZ: number;
  kdZ: number;
  kiZ: number;
  /** Position: s⁻², s⁻¹ (acceleration per metre and per m/s). */
  kpX: number;
  kdX: number;
}

/**
 * Hand-tuned defaults: attitude ω_n ≈ 3.1 rad/s at lift-off (μ_c = 6.5 s⁻²), position ω_n = 0.5 rad/s
 * with ζ = 0.8 — about six times slower. Altitude ω_n = 1 rad/s.
 */
export const DEFAULT_GAINS: HopperGains = { kpT: 1.5, kdT: 1.0, kpZ: 1.0, kdZ: 1.6, kiZ: 0.2, kpX: 0.25, kdX: 0.8 };

export interface HopperConfig {
  gains: HopperGains;
  /** Actuator bandwidth, Hz (time constant 1/(2π·bw)). */
  actBw: number;
  /** Pure delay on the gimbal command, s (rounded to whole 20 ms samples). */
  delay: number;
  /** Does the flight computer know the current mass? */
  massModel: boolean;
  /** Is the position loop closed? */
  posLoop: boolean;
  /** Fly the full hop (translate, then descend and land)? */
  hop: boolean;
  padX: number;
  hopZ: number;
  /** Time at which the position target moves to the pad, s. */
  tTranslate: number;
}

export const DEFAULT_CONFIG: HopperConfig = {
  gains: DEFAULT_GAINS, actBw: 10, delay: 0.02, massModel: true, posLoop: true, hop: true, padX: 20, hopZ: 10, tTranslate: 6,
};

export const delaySteps = (delay: number) => Math.max(0, Math.min(10, Math.round(delay / TS)));
export const actAlpha = (bw: number) => 1 - Math.exp(-HSUB * 2 * Math.PI * Math.max(0.1, bw));
const F_ALPHA = 1 - Math.exp(-HSUB / H1.tauF);

export function makeParams(c: HopperConfig, actBw = c.actBw): number[] {
  const g = c.gains;
  const p = new Array<number>(NP).fill(0);
  p[P.kpT] = g.kpT; p[P.kdT] = g.kdT; p[P.kpZ] = g.kpZ; p[P.kdZ] = g.kdZ; p[P.kiZ] = g.kiZ; p[P.kpX] = g.kpX; p[P.kdX] = g.kdX;
  p[P.aAct] = actAlpha(actBw);
  p[P.mModel] = c.massModel ? 1 : 0;
  p[P.posOn] = c.posLoop ? 1 : 0;
  p[P.hop] = c.hop ? 1 : 0;
  p[P.padX] = c.padX;
  p[P.hopZ] = c.hopZ;
  p[P.tTr] = c.tTranslate;
  return p;
}

export interface InitOptions {
  /** Start airborne at this height above the pad (z), or on the ground if 0. */
  z0?: number;
  theta0?: number;
  omega0?: number;
  m0?: number;
  nDelay?: number;
}

export function initState(o: InitOptions = {}): number[] {
  const s = new Array<number>(NS_BASE + (o.nDelay ?? 0)).fill(0);
  const m = o.m0 ?? H1.mWet;
  s[S.z] = o.z0 ?? 0;
  s[S.th] = o.theta0 ?? 0;
  s[S.om] = o.omega0 ?? 0;
  s[S.m] = m;
  s[S.F] = (o.z0 ?? 0) > 0 ? m * G : 0;
  s[S.zref] = o.z0 ?? 0;
  s[S.maxTilt] = Math.abs(s[S.th]!);
  return s;
}

const clamp = (x: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, x));

/** Side force from the wind, N. */
export const windForce = (w: number, vx: number) => 0.5 * H1.rho * H1.CdA * (w - vx) * Math.abs(w - vx);

export interface StepInfo {
  dCmd: number;
  thCmd: number;
  Fcmd: number;
}

/**
 * One 20 ms controller period followed by two 10 ms physics sub-steps. Returns a new state.
 * `ext` = [θ noise (rad), ω noise (rad/s), wind (m/s), t (s)]. The optional `info` receives the commands.
 */
export function hopperStep(s: readonly number[], p: readonly number[], ext: readonly number[], info?: StepInfo): number[] {
  if (s[S.landed]! > 0.5) {
    if (info) { info.dCmd = 0; info.thCmd = 0; info.Fcmd = 0; }
    return s.slice();
  }
  const nd = s.length - NS_BASE;
  let x = s[S.x]!, z = s[S.z]!, vx = s[S.vx]!, vz = s[S.vz]!, th = s[S.th]!, om = s[S.om]!, m = s[S.m]!, d = s[S.d]!, F = s[S.F]!;
  let iz = s[S.iz]!;
  const zref = s[S.zref]!, desc = s[S.desc]!;
  const t = ext[E.t]!, wind = ext[E.wind]!;
  const thM = th + ext[E.nT]!;
  const omM = om + ext[E.nW]!;

  // Position loop → commanded tilt.
  const xref = t >= p[P.tTr]! ? p[P.padX]! : 0;
  const ex = clamp(xref - x, -EX_MAX, EX_MAX);
  const thCmd = p[P.posOn]! * clamp((p[P.kpX]! * ex - p[P.kdX]! * vx) / G, -THETA_MAX, THETA_MAX);
  // Attitude loop → gimbal command.
  const dCmd = clamp(p[P.kpT]! * (thCmd - thM) - p[P.kdT]! * omM, -H1.dMax, H1.dMax);
  // Altitude loop → thrust command.
  const hopZ = p[P.hopZ]!;
  const climbing = zref < hopZ - 1e-6 ? 1 : 0;
  const vzref = desc > 0.5 ? -DESCENT_RATE : climbing * CLIMB_RATE;
  const ez = zref - z;
  const az = p[P.kpZ]! * ez + p[P.kdZ]! * (vzref - vz) + iz;
  const mHat = p[P.mModel]! > 0.5 ? m : H1.mNominal;
  const Fraw = (mHat * (G + az)) / Math.max(Math.cos(thM), 0.7);
  const fMin = H1.thrMin * H1.fMax;
  const Fcmd = clamp(Fraw, fMin, H1.fMax);
  const freeze = (Fraw > H1.fMax && ez > 0) || (Fraw < fMin && ez < 0);
  // The state holds the integral term itself, K_iz ∫e_z dt (m/s²), so changing K_iz in flight is bumpless.
  iz = clamp(iz + (freeze ? 0 : p[P.kiZ]! * ez * TS), -IZ_MAX, IZ_MAX);
  // Guidance: the reference altitude ramps up, holds, then ramps down once over the pad.
  const zrefN = desc > 0.5 ? Math.max(zref - DESCENT_RATE * TS, -1.5) : Math.min(zref + CLIMB_RATE * TS, hopZ);
  const arrive = p[P.hop]! > 0.5 && p[P.posOn]! > 0.5 && zref >= hopZ - 1e-6 &&
    ((t >= p[P.tTr]! + 3 && Math.abs(x - p[P.padX]!) < ARRIVE_DX && Math.abs(vx) < ARRIVE_V) || t >= p[P.tTr]! + DESCENT_TIMEOUT);
  const descN = desc > 0.5 || arrive ? 1 : 0;
  // Delay line.
  const dApplied = nd > 0 ? s[NS_BASE + nd - 1]! : dCmd;
  const out = s.slice();
  for (let i = nd - 1; i > 0; i--) out[NS_BASE + i] = s[NS_BASE + i - 1]!;
  if (nd > 0) out[NS_BASE] = dCmd;
  // Physics.
  const aAct = p[P.aAct]!;
  for (let k = 0; k < NSUB; k++) {
    F += (Fcmd - F) * F_ALPHA;
    d += (dApplied - d) * aAct;
    const Fw = windForce(wind, vx);
    const sn = Math.sin(th - d), cs = Math.cos(th - d);
    const ax = (F * sn + Fw) / m;
    const azz = (F * cs) / m - G;
    const al = (F * H1.lcg * Math.sin(d) + Fw * H1.lcp) / H1.I;
    vx += ax * HSUB; vz += azz * HSUB; om += al * HSUB;
    x += vx * HSUB; z += vz * HSUB; th += om * HSUB;
    m = Math.max(m - (F * HSUB) / (H1.isp * G0), H1.mDry);
  }
  // Ground: touchdown while descending (or any hard hit) ends the flight; otherwise the legs hold it.
  let landed = 0;
  if (z < 0) {
    if (descN > 0.5 || vz < -3) landed = 1;
    else { z = 0; vz = Math.max(vz, 0); vx = 0; om = 0; th = 0; }
  }
  out[S.x] = x; out[S.z] = z; out[S.vx] = vx; out[S.vz] = vz; out[S.th] = th; out[S.om] = om; out[S.m] = m; out[S.d] = d; out[S.F] = F;
  out[S.iz] = iz; out[S.zref] = zrefN; out[S.desc] = descN; out[S.landed] = landed;
  out[S.maxTilt] = Math.max(s[S.maxTilt]!, Math.abs(th));
  if (info) { info.dCmd = dCmd; info.thCmd = thCmd; info.Fcmd = Fcmd; }
  return out;
}

export interface Touchdown {
  landed: boolean;
  dx: number;
  vz: number;
  vx: number;
  tilt: number;
  maxTilt: number;
  ok: boolean;
}

export const LANDING_SPEC = { dx: 1.5, vz: 2, vx: 1, tilt: 5 * DEG, maxTilt: 30 * DEG } as const;

export function judge(s: readonly number[], padX: number): Touchdown {
  const landed = s[S.landed]! > 0.5;
  const dx = s[S.x]! - padX;
  const r: Touchdown = { landed, dx, vz: s[S.vz]!, vx: s[S.vx]!, tilt: s[S.th]!, maxTilt: s[S.maxTilt]!, ok: false };
  r.ok = landed && Math.abs(dx) < LANDING_SPEC.dx && r.vz > -LANDING_SPEC.vz && Math.abs(r.vx) < LANDING_SPEC.vx && Math.abs(r.tilt) < LANDING_SPEC.tilt && r.maxTilt < LANDING_SPEC.maxTilt;
  return r;
}

export interface HopRun {
  t: number[];
  states: number[][];
  touchdown: Touchdown;
}

/** Fly a whole hop from the pad with no noise or wind (unless `wind` is given). */
export function simulateHop(c: HopperConfig = DEFAULT_CONFIG, wind: (t: number) => number = () => 0, tMax = 90): HopRun {
  const p = makeParams(c);
  let s = initState({ nDelay: delaySteps(c.delay) });
  const run: HopRun = { t: [], states: [], touchdown: judge(s, c.padX) };
  for (let i = 0, n = Math.round(tMax / TS); i < n; i++) {
    const t = i * TS;
    s = hopperStep(s, p, [0, 0, wind(t), t]);
    run.t.push(t + TS);
    run.states.push(s);
    if (s[S.landed]! > 0.5) break;
  }
  run.touchdown = judge(s, c.padX);
  return run;
}

// ───────────────────────────── linear model and LQR ─────────────────────────────

export type Mat = number[][];

export const eye = (n: number): Mat => Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? 1 : 0)));
export const matMul = (a: Mat, b: Mat): Mat => a.map((row) => b[0]!.map((_, j) => row.reduce((acc, v, k) => acc + v * b[k]![j]!, 0)));
export const transpose = (a: Mat): Mat => a[0]!.map((_, j) => a.map((row) => row[j]!));
const add = (a: Mat, b: Mat, sb = 1): Mat => a.map((row, i) => row.map((v, j) => v + sb * b[i]![j]!));
const scale = (a: Mat, k: number): Mat => a.map((row) => row.map((v) => v * k));

/** Inverse and determinant by Gauss–Jordan elimination with partial pivoting. */
export function invDet(a: Mat): { inv: Mat; det: number } {
  const n = a.length;
  const m = a.map((row, i) => [...row, ...eye(n)[i]!]);
  let det = 1;
  for (let c = 0; c < n; c++) {
    let piv = c;
    for (let r = c + 1; r < n; r++) if (Math.abs(m[r]![c]!) > Math.abs(m[piv]![c]!)) piv = r;
    const pv = m[piv]![c]!;
    if (Math.abs(pv) < 1e-300) return { inv: eye(n).map((r) => r.map(() => NaN)), det: 0 };
    if (piv !== c) {
      [m[piv], m[c]] = [m[c]!, m[piv]!];
      det = -det;
    }
    det *= pv;
    const row = m[c]!;
    for (let j = 0; j < 2 * n; j++) row[j] = row[j]! / pv;
    for (let r = 0; r < n; r++) {
      if (r === c) continue;
      const f = m[r]![c]!;
      if (f === 0) continue;
      const rr = m[r]!;
      for (let j = 0; j < 2 * n; j++) rr[j] = rr[j]! - f * row[j]!;
    }
  }
  return { inv: m.map((row) => row.slice(n)), det };
}

/**
 * Solve the continuous algebraic Riccati equation  AᵀP + PA − P B R⁻¹ Bᵀ P + Q = 0
 * by the matrix sign function of the Hamiltonian H = [[A, −BR⁻¹Bᵀ], [−Q, −Aᵀ]]:
 * W = sign(H) satisfies (W + I)[I; P] = 0, which is solved for P by least squares.
 * Single input (B is a column), scalar R. Returns P and the gain row K = R⁻¹BᵀP (u = −Kx).
 */
export function care(A: Mat, B: number[], Q: Mat, R: number): { P: Mat; K: number[]; residual: number } {
  const n = A.length;
  const Gm: Mat = B.map((bi) => B.map((bj) => (bi * bj) / R));
  const Hm: Mat = [];
  for (let i = 0; i < n; i++) Hm.push([...A[i]!, ...Gm[i]!.map((v) => -v)]);
  const At = transpose(A);
  for (let i = 0; i < n; i++) Hm.push([...Q[i]!.map((v) => -v), ...At[i]!.map((v) => -v)]);
  let W = Hm;
  for (let it = 0; it < 100; it++) {
    const { inv, det } = invDet(W);
    const c = Math.pow(Math.abs(det), 1 / (2 * n));
    const k = Number.isFinite(c) && c > 0 ? c : 1;
    const next = scale(add(scale(W, 1 / k), scale(inv, k)), 0.5);
    let diff = 0, size = 0;
    for (let i = 0; i < 2 * n; i++) for (let j = 0; j < 2 * n; j++) {
      diff = Math.max(diff, Math.abs(next[i]![j]! - W[i]![j]!));
      size = Math.max(size, Math.abs(next[i]![j]!));
    }
    W = next;
    if (diff < 1e-12 * size) break;
  }
  // [W12; W22 + I] P = −[W11 + I; W21]
  const M: Mat = [], N: Mat = [];
  for (let i = 0; i < n; i++) {
    M.push(W[i]!.slice(n));
    N.push(W[i]!.slice(0, n).map((v, j) => -(v + (i === j ? 1 : 0))));
  }
  for (let i = 0; i < n; i++) {
    M.push(W[n + i]!.slice(n).map((v, j) => v + (i === j ? 1 : 0)));
    N.push(W[n + i]!.slice(0, n).map((v) => -v));
  }
  const Mt = transpose(M);
  let Pm = matMul(invDet(matMul(Mt, M)).inv, matMul(Mt, N));
  Pm = Pm.map((row, i) => row.map((v, j) => 0.5 * (v + Pm[j]![i]!)));
  const K = Pm[0]!.map((_, j) => B.reduce((acc, b, i) => acc + b * Pm[i]![j]!, 0) / R);
  // Residual of the Riccati equation, for the curious and the tests.
  const PA = matMul(Pm, A);
  const PB = Pm.map((row) => row.reduce((acc, v, j) => acc + v * B[j]!, 0));
  let residual = 0;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++)
    residual = Math.max(residual, Math.abs(PA[j]![i]! + PA[i]![j]! - (PB[i]! * PB[j]!) / R + Q[i]![j]!));
  return { P: Pm, K, residual };
}

/** Control effectiveness μ_c = F l_cg / I, at hover thrust F = m g. */
export const muC = (m: number, F = m * G) => (F * H1.lcg) / H1.I;

/** Linearised lateral model about hover at mass m, state [x, ẋ, θ, ω], input δ. */
export function lateralModel(m: number): { A: Mat; B: number[] } {
  return {
    A: [
      [0, 1, 0, 0],
      [0, 0, G, 0],
      [0, 0, 0, 1],
      [0, 0, 0, 0],
    ],
    B: [0, -G, 0, muC(m)],
  };
}

export interface LqrWeights {
  /** Bryson's rule: the largest position error, tilt and gimbal angle you will tolerate. */
  xMax: number;
  thMax: number;
  dMax: number;
}

export const DEFAULT_WEIGHTS: LqrWeights = { xMax: 2, thMax: 4 * DEG, dMax: 3 * DEG };
const V_MAX = 1.5;
const OM_MAX = 0.3;

export function lqrLateral(m: number, w: LqrWeights = DEFAULT_WEIGHTS) {
  const { A, B } = lateralModel(m);
  const Q: Mat = [
    [1 / (w.xMax * w.xMax), 0, 0, 0],
    [0, 1 / (V_MAX * V_MAX), 0, 0],
    [0, 0, 1 / (w.thMax * w.thMax), 0],
    [0, 0, 0, 1 / (OM_MAX * OM_MAX)],
  ];
  const R = 1 / (w.dMax * w.dMax);
  return { A, B, ...care(A, B, Q, R) };
}

/** The cascade (attitude PD inside position PD) written as one full-state gain row, δ = −K[x − x_ref, ẋ, θ, ω]. */
export function cascadeAsK(g: HopperGains): number[] {
  return [(g.kpT * g.kpX) / G, (g.kpT * g.kdX) / G, g.kpT, g.kdT];
}

/** The inverse map: any full-state gain row with K₃ > 0 is a cascade with these gains. */
export function kAsCascade(K: readonly number[], base: HopperGains): HopperGains {
  const k3 = Math.max(1e-6, K[2]!);
  return { ...base, kpT: k3, kdT: K[3]!, kpX: (K[0]! * G) / k3, kdX: (K[1]! * G) / k3 };
}

/** Closed-loop matrix A − B K. */
export const closedLoop = (A: Mat, B: number[], K: readonly number[]): Mat => A.map((row, i) => row.map((v, j) => v - B[i]! * K[j]!));

/** Characteristic polynomial (highest power first) by Faddeev–LeVerrier. */
export function charPoly(A: Mat): number[] {
  const n = A.length;
  const c = [1];
  let M = eye(n).map((r) => r.map(() => 0));
  for (let k = 1; k <= n; k++) {
    M = add(matMul(A, M), scale(eye(n), c[k - 1]!));
    const AM = matMul(A, M);
    let tr = 0;
    for (let i = 0; i < n; i++) tr += AM[i]![i]!;
    c.push(-tr / k);
  }
  return c;
}

export interface Complex {
  re: number;
  im: number;
}

/** Roots of a real polynomial (highest power first) by Durand–Kerner. */
export function polyRoots(coeffs: readonly number[]): Complex[] {
  let c = [...coeffs];
  while (c.length > 1 && Math.abs(c[0]!) < 1e-14) c = c.slice(1);
  const n = c.length - 1;
  if (n < 1) return [];
  const a = c.map((v) => v / c[0]!);
  const radius = 1 + Math.max(...a.slice(1).map(Math.abs));
  let z: Complex[] = Array.from({ length: n }, (_, k) => ({ re: radius * Math.cos(0.4 + (2 * Math.PI * k) / n), im: radius * Math.sin(0.4 + (2 * Math.PI * k) / n) }));
  const mul = (p: Complex, q: Complex): Complex => ({ re: p.re * q.re - p.im * q.im, im: p.re * q.im + p.im * q.re });
  const div = (p: Complex, q: Complex): Complex => {
    const d = q.re * q.re + q.im * q.im || 1e-300;
    return { re: (p.re * q.re + p.im * q.im) / d, im: (p.im * q.re - p.re * q.im) / d };
  };
  for (let it = 0; it < 500; it++) {
    let move = 0;
    z = z.map((zi, i) => {
      // Horner evaluation of the monic polynomial at zi.
      let pv: Complex = { re: 1, im: 0 };
      for (let k = 1; k <= n; k++) pv = { re: pv.re * zi.re - pv.im * zi.im + a[k]!, im: pv.re * zi.im + pv.im * zi.re };
      let den: Complex = { re: 1, im: 0 };
      z.forEach((zj, j) => {
        if (j !== i) den = mul(den, { re: zi.re - zj.re, im: zi.im - zj.im });
      });
      const step = div(pv, den);
      move = Math.max(move, Math.hypot(step.re, step.im));
      return { re: zi.re - step.re, im: zi.im - step.im };
    });
    if (move < 1e-13) break;
  }
  return z.map((r) => ({ re: r.re, im: Math.abs(r.im) < 1e-9 ? 0 : r.im }));
}

export const eigenvalues = (A: Mat) => polyRoots(charPoly(A));
