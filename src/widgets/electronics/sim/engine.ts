/**
 * The circuit solver: modified nodal analysis with Newton–Raphson for the
 * nonlinear devices and a stiffly stable implicit integrator for time stepping.
 * Pure TypeScript — no DOM, no React — so it can be unit-tested with plain Bun.
 *
 * Unknowns:  x = [ node voltages (ground excluded) | extra unknowns ]
 * where the extra unknowns are branch currents (sources, inductors, switches,
 * op-amp outputs) and one internal variable per op-amp.
 *
 * Equations:  one KCL row per node ("currents leaving the node sum to zero"),
 * one constitutive row per extra unknown.
 *
 * Time stepping uses backward Euler for the first two steps after any
 * discontinuity and second-order BDF (Gear-2) otherwise. BDF2 is second-order
 * accurate — an RLC circuit rings at the right frequency with the right decay —
 * yet, unlike the trapezoidal rule, it does not ring numerically after a switch
 * opens or a diode turns off.
 *
 * Indices passed to devices are *unknown* indices: node k is unknown k − 1 and
 * ground is −1 (so stamping code just skips negative indices).
 */

/** Thermal voltage kT/q at 300 K. */
export const VT = 0.025852;
/** Leakage conductance from every node to ground and across every junction. */
export const GMIN = 1e-12;
/** Series resistance of every "ideal" source and inductor: keeps source loops solvable. */
export const R_SERIES = 1e-6;
/** Resistance of a closed switch. */
export const R_SWITCH = 1e-3;
/** Smallest resistance a resistor may have. */
export const R_MIN = 1e-3;
/** Output resistance of an op-amp. */
const R_OUT = 1e-3;
/** A pivot smaller than this means the matrix is singular. */
const TINY = 1e-20;

const MAX_ITER_TRAN = 60;
const MAX_ITER_DC = 200;
const MAX_SUBSTEP_DEPTH = 3;
/** At most this many jumps of a source cut one time step into parts; past that the rest of the wave is averaged over the step. */
const MAX_CUTS = 4;

// ───────────────────────────── waveforms ─────────────────────────────

export type Wave =
  | { kind: "dc"; v: number }
  | { kind: "sine"; amplitude: number; frequency: number; offset: number; phase: number }
  | { kind: "square"; low: number; high: number; frequency: number; duty: number; phase: number }
  | { kind: "pulse"; low: number; high: number; delay: number; width: number };

const frac = (u: number) => u - Math.floor(u);

/** Time spent high from cycle position 0 to `u` (in cycles) for a square wave of the given duty. */
function squareHigh(u: number, duty: number): number {
  const whole = Math.floor(u);
  return whole * duty + Math.min(u - whole, duty);
}

/** Time spent high from −∞ to `t` for a single pulse. */
function pulseHigh(t: number, delay: number, width: number): number {
  const dt = t - delay;
  if (dt <= 0) return 0;
  return width > 0 ? Math.min(dt, width) : dt;
}

/** Instantaneous value of a waveform at time t. */
export function waveValue(w: Wave, t: number): number {
  switch (w.kind) {
    case "dc":
      return w.v;
    case "sine":
      return w.offset + w.amplitude * Math.sin(2 * Math.PI * w.frequency * t + w.phase);
    case "square":
      return frac(w.frequency * t + w.phase) < w.duty ? w.high : w.low;
    case "pulse":
      return t >= w.delay && (w.width <= 0 || t < w.delay + w.width) ? w.high : w.low;
  }
}

/**
 * Value to use for the step (t0, t1]. Smooth waveforms are sampled at t1;
 * square waves and pulses are averaged over the step, so an edge that falls
 * inside a step is represented exactly on average (PWM duty stays exact).
 */
export function waveStep(w: Wave, t0: number, t1: number): number {
  if (!(t1 > t0)) return waveValue(w, t1);
  if (w.kind === "square") {
    const u0 = w.frequency * t0 + w.phase;
    const u1 = w.frequency * t1 + w.phase;
    if (!(u1 - u0 > 1e-12)) return waveValue(w, t1);
    const f = (squareHigh(u1, w.duty) - squareHigh(u0, w.duty)) / (u1 - u0);
    return w.low + (w.high - w.low) * Math.min(1, Math.max(0, f));
  }
  if (w.kind === "pulse") {
    const f = (pulseHigh(t1, w.delay, w.width) - pulseHigh(t0, w.delay, w.width)) / (t1 - t0);
    return w.low + (w.high - w.low) * Math.min(1, Math.max(0, f));
  }
  return waveValue(w, t1);
}

/** The first instant in (t0, t1] at which the waveform jumps, or Infinity if there is none. */
export function waveJump(w: Wave, t0: number, t1: number): number {
  let jumps: number[] = [];
  if (w.kind === "square" && w.duty > 0 && w.duty < 1) {
    const cycle = Math.floor(w.frequency * t0 + w.phase);
    jumps = [cycle + w.duty, cycle + 1, cycle + 1 + w.duty].map((u) => (u - w.phase) / w.frequency);
  } else if (w.kind === "pulse") jumps = w.width > 0 ? [w.delay, w.delay + w.width] : [w.delay];
  for (const t of jumps) if (t > t0) return t <= t1 ? t : Number.POSITIVE_INFINITY;
  return Number.POSITIVE_INFINITY;
}

// ───────────────────────────── linear algebra ─────────────────────────────

/**
 * Dense LU factorisation with partial pivoting, in place (row-major n×n).
 * Returns false if a pivot had to be patched, i.e. the matrix was singular.
 */
export function luFactor(a: Float64Array, n: number, perm: Int32Array): boolean {
  let ok = true;
  for (let k = 0; k < n; k++) {
    const kn = k * n;
    let p = k;
    let max = Math.abs(a[kn + k]!);
    for (let i = k + 1; i < n; i++) {
      const v = Math.abs(a[i * n + k]!);
      if (v > max) {
        max = v;
        p = i;
      }
    }
    perm[k] = p;
    if (p !== k) {
      const pn = p * n;
      for (let j = 0; j < n; j++) {
        const t = a[kn + j]!;
        a[kn + j] = a[pn + j]!;
        a[pn + j] = t;
      }
    }
    let piv = a[kn + k]!;
    if (!(max > TINY)) {
      piv = piv < 0 ? -TINY : TINY;
      a[kn + k] = piv;
      ok = false;
    }
    const inv = 1 / piv;
    for (let i = k + 1; i < n; i++) {
      const row = i * n;
      const f = a[row + k]! * inv;
      if (f !== 0) {
        a[row + k] = f;
        for (let j = k + 1; j < n; j++) a[row + j] -= f * a[kn + j]!;
      }
    }
  }
  return ok;
}

/** Solve A x = b using the factors from `luFactor`. `b` is not modified. */
export function luSolve(a: Float64Array, n: number, perm: Int32Array, b: Float64Array, x: Float64Array): void {
  for (let i = 0; i < n; i++) x[i] = b[i]!;
  for (let k = 0; k < n; k++) {
    const p = perm[k]!;
    if (p !== k) {
      const t = x[k]!;
      x[k] = x[p]!;
      x[p] = t;
    }
  }
  for (let i = 1; i < n; i++) {
    const row = i * n;
    let s = x[i]!;
    for (let j = 0; j < i; j++) s -= a[row + j]! * x[j]!;
    x[i] = s;
  }
  for (let i = n - 1; i >= 0; i--) {
    const row = i * n;
    let s = x[i]!;
    for (let j = i + 1; j < n; j++) s -= a[row + j]! * x[j]!;
    x[i] = s / a[row + i]!;
  }
}

function allFinite(v: Float64Array): boolean {
  for (let i = 0; i < v.length; i++) if (!Number.isFinite(v[i]!)) return false;
  return true;
}

// ───────────────────────────── stamping helpers ─────────────────────────────

/** Conductance g between unknowns a and b (−1 = ground). */
function stampG(A: Float64Array, n: number, a: number, b: number, g: number): void {
  if (a >= 0) {
    A[a * n + a] += g;
    if (b >= 0) {
      A[a * n + b] -= g;
      A[b * n + a] -= g;
    }
  }
  if (b >= 0) A[b * n + b] += g;
}

/** A current i flowing from a to b *through the element* (it leaves node a and enters node b). */
function stampI(z: Float64Array, a: number, b: number, i: number): void {
  if (a >= 0) z[a] -= i;
  if (b >= 0) z[b] += i;
}

const at = (x: Float64Array, i: number) => (i >= 0 ? x[i]! : 0);

// ───────────────────────────── junction limiting (as in SPICE) ─────────────────────────────

/** Limit the per-iteration change of a p–n junction voltage so exp() cannot run away. */
function pnjlim(vnew: number, vold: number, vt: number, vcrit: number): number {
  if (vnew > vcrit && Math.abs(vnew - vold) > vt + vt) {
    if (vold > 0) {
      const arg = 1 + (vnew - vold) / vt;
      return arg > 0 ? vold + vt * Math.log(arg) : vcrit;
    }
    return vt * Math.log(vnew / vt);
  }
  return vnew;
}

const critical = (vt: number, is: number) => vt * Math.log(vt / (Math.SQRT2 * is));

/** Limit the per-iteration change of a MOSFET gate voltage. */
function fetlim(vnew: number, vold: number, vto: number): number {
  const vtsthi = Math.abs(2 * (vold - vto)) + 2;
  const vtstlo = vtsthi / 2 + 2;
  const vtox = vto + 3.5;
  const delv = vnew - vold;
  if (vold >= vto) {
    if (vold >= vtox) {
      if (delv <= 0) {
        if (vnew >= vtox) {
          if (-delv > vtstlo) vnew = vold - vtstlo;
        } else {
          vnew = Math.max(vnew, vto + 2);
        }
      } else if (delv >= vtsthi) {
        vnew = vold + vtsthi;
      }
    } else if (delv <= 0) {
      vnew = Math.max(vnew, vto - 0.5);
    } else {
      vnew = Math.min(vnew, vto + 4);
    }
  } else if (delv <= 0) {
    if (-delv > vtsthi) vnew = vold - vtsthi;
  } else {
    const vtemp = vto + 0.5;
    if (vnew <= vtemp) {
      if (delv > vtstlo) vnew = vold + vtstlo;
    } else {
      vnew = vtemp;
    }
  }
  return vnew;
}

/** Limit the per-iteration change of a MOSFET drain–source voltage. */
function limvds(vnew: number, vold: number): number {
  if (vold >= 3.5) {
    if (vnew > vold) return Math.min(vnew, 3 * vold + 2);
    if (vnew < 3.5) return Math.max(vnew, 2);
    return vnew;
  }
  if (vnew > vold) return Math.min(vnew, 4);
  return Math.max(vnew, -0.5);
}

// ───────────────────────────── devices ─────────────────────────────

/** Base class of everything that stamps into the matrix. */
export abstract class Device {
  /** Needs Newton iteration. */
  nonlinear = false;
  /** Number of extra unknowns this device owns. */
  nExtra = 0;
  /** Index of its first extra unknown (assigned by the engine). */
  k = -1;
  /** Constant part of the matrix for the current integration coefficients. */
  stampLinear(_e: Engine, _A: Float64Array): void {}
  /** Right-hand side for this step: sources and history terms. */
  stampRhs(_e: Engine, _z: Float64Array): void {}
  /** Linearised nonlinear part, around the iterate x. May set e.limited. */
  stampNonlinear(_e: Engine, _A: Float64Array, _z: Float64Array, _x: Float64Array): void {}
  /** True if the last linearisation is exact at x (piecewise-linear devices). */
  exact(_x: Float64Array): boolean {
    return false;
  }
  /** Called once before each Newton solve. */
  beginSolve(): void {}
  /** The step was accepted with solution x: update history and operating point. */
  accept(_e: Engine, _x: Float64Array): void {}
  /** Remember / restore iteration state around a step that may be rejected. */
  save(): void {}
  restore(): void {}
  /** Forget all state (capacitor charge, inductor current, iteration memory). */
  reset(): void {}
  /** State that should survive a rebuild of the circuit (see Simulation.memory). */
  getState(): number[] {
    return [];
  }
  setState(_s: readonly number[]): void {}
  /** The first instant in (t0, t1] at which this source jumps, or Infinity. */
  jump(_t0: number, _t1: number): number {
    return Number.POSITIVE_INFINITY;
  }
}

export class Resistor extends Device {
  constructor(
    public a: number,
    public b: number,
    public r: number,
  ) {
    super();
  }
  stampLinear(e: Engine, A: Float64Array): void {
    stampG(A, e.n, this.a, this.b, 1 / Math.max(this.r, R_MIN));
  }
  current(x: Float64Array): number {
    return (at(x, this.a) - at(x, this.b)) / Math.max(this.r, R_MIN);
  }
}

export class Capacitor extends Device {
  /** Voltage at the last two accepted time points. */
  v1 = 0;
  v2 = 0;
  /** Current through the capacitor (a → b) at the last accepted point. */
  i = 0;
  constructor(
    public a: number,
    public b: number,
    public c: number,
  ) {
    super();
  }
  stampLinear(e: Engine, A: Float64Array): void {
    if (!e.dcMode) stampG(A, e.n, this.a, this.b, this.c * e.a0);
  }
  stampRhs(e: Engine, z: Float64Array): void {
    if (!e.dcMode) stampI(z, this.a, this.b, this.c * (e.a1 * this.v1 + e.a2 * this.v2));
  }
  accept(e: Engine, x: Float64Array): void {
    const v = at(x, this.a) - at(x, this.b);
    if (e.dcMode) {
      this.i = 0;
      this.v1 = this.v2 = v;
    } else {
      this.i = this.c * (e.a0 * v + e.a1 * this.v1 + e.a2 * this.v2);
      this.v2 = this.v1;
      this.v1 = v;
    }
  }
  reset(): void {
    this.v1 = this.v2 = this.i = 0;
  }
  getState(): number[] {
    return [this.v1];
  }
  setState(s: readonly number[]): void {
    this.v1 = this.v2 = s[0] ?? 0;
  }
}

export class Inductor extends Device {
  nExtra = 1;
  /** Current (a → b) at the last two accepted time points. */
  i1 = 0;
  i2 = 0;
  constructor(
    public a: number,
    public b: number,
    public l: number,
  ) {
    super();
  }
  stampLinear(e: Engine, A: Float64Array): void {
    const { n } = e;
    const k = this.k;
    if (this.a >= 0) {
      A[this.a * n + k] += 1;
      A[k * n + this.a] += 1;
    }
    if (this.b >= 0) {
      A[this.b * n + k] -= 1;
      A[k * n + this.b] -= 1;
    }
    A[k * n + k] -= (e.dcMode ? 0 : this.l * e.a0) + R_SERIES;
  }
  stampRhs(e: Engine, z: Float64Array): void {
    if (!e.dcMode) z[this.k] += this.l * (e.a1 * this.i1 + e.a2 * this.i2);
  }
  accept(e: Engine, x: Float64Array): void {
    const i = x[this.k]!;
    if (e.dcMode) this.i1 = this.i2 = i;
    else {
      this.i2 = this.i1;
      this.i1 = i;
    }
  }
  reset(): void {
    this.i1 = this.i2 = 0;
  }
  getState(): number[] {
    return [this.i1];
  }
  setState(s: readonly number[]): void {
    this.i1 = this.i2 = s[0] ?? 0;
  }
}

/** Independent voltage source. Its branch current flows from `neg` to `pos` inside the source. */
export class VSource extends Device {
  nExtra = 1;
  constructor(
    public neg: number,
    public pos: number,
    public wave: Wave,
  ) {
    super();
  }
  stampLinear(e: Engine, A: Float64Array): void {
    const { n } = e;
    const k = this.k;
    if (this.neg >= 0) {
      A[this.neg * n + k] += 1;
      A[k * n + this.neg] -= 1;
    }
    if (this.pos >= 0) {
      A[this.pos * n + k] -= 1;
      A[k * n + this.pos] += 1;
    }
    A[k * n + k] += R_SERIES;
  }
  stampRhs(e: Engine, z: Float64Array): void {
    z[this.k] += e.srcScale * (e.dcMode ? waveValue(this.wave, e.tNew) : waveStep(this.wave, e.tPrev, e.tNew));
  }
  jump(t0: number, t1: number): number {
    return waveJump(this.wave, t0, t1);
  }
}

/** Independent current source pushing `i` from a to b through itself. */
export class ISource extends Device {
  constructor(
    public a: number,
    public b: number,
    public i: number,
  ) {
    super();
  }
  stampRhs(e: Engine, z: Float64Array): void {
    stampI(z, this.a, this.b, this.i * e.srcScale);
  }
}

/** Ideal switch: a milliohm when closed, an open circuit when open. Branch current flows a → b. */
export class Switch extends Device {
  nExtra = 1;
  constructor(
    public a: number,
    public b: number,
    public closed: boolean,
  ) {
    super();
  }
  stampLinear(e: Engine, A: Float64Array): void {
    const { n } = e;
    const k = this.k;
    if (!this.closed) {
      A[k * n + k] += 1; // i = 0
      return;
    }
    if (this.a >= 0) {
      A[this.a * n + k] += 1;
      A[k * n + this.a] += 1;
    }
    if (this.b >= 0) {
      A[this.b * n + k] -= 1;
      A[k * n + this.b] -= 1;
    }
    A[k * n + k] -= R_SWITCH;
  }
}

/** Shockley diode, optionally with reverse (Zener) breakdown. Anode a, cathode c. */
export class Diode extends Device {
  nonlinear = true;
  is = 1e-14;
  nvt = VT;
  /** Breakdown voltage (0 = none), current at breakdown, and knee sharpness. */
  bv = 0;
  ibv = 5e-3;
  nzvt = 0.04;
  private vcrit = 0;
  private zcrit = 0;
  /** Voltage the model was last linearised at. */
  vd = 0;
  private vdSaved = 0;
  private g = GMIN;
  private ieq = 0;
  /** Current (anode → cathode) and voltage at the last accepted point. */
  i = 0;
  v = 0;

  constructor(
    public a: number,
    public c: number,
    is: number,
    nvt: number,
    bv = 0,
  ) {
    super();
    this.setModel(is, nvt, bv);
  }
  setModel(is: number, nvt: number, bv = 0): void {
    this.is = Math.max(is, 1e-30);
    this.nvt = Math.max(nvt, 1e-3);
    this.bv = Math.max(0, bv);
    this.vcrit = critical(this.nvt, this.is);
    this.zcrit = critical(this.nzvt, this.ibv);
  }
  stampNonlinear(e: Engine, A: Float64Array, z: Float64Array, x: Float64Array): void {
    let v = at(x, this.a) - at(x, this.c);
    if (this.bv > 0 && v < Math.min(0, -this.bv + 10 * this.nzvt)) {
      const u = -(v + this.bv);
      const ul = pnjlim(u, -(this.vd + this.bv), this.nzvt, this.zcrit);
      if (ul !== u) {
        e.limited = true;
        v = -(ul + this.bv);
      }
    } else {
      const vl = pnjlim(v, this.vd, this.nvt, this.vcrit);
      if (vl !== v) {
        e.limited = true;
        v = vl;
      }
    }
    this.vd = v;
    let i: number;
    let g: number;
    const arg = v / this.nvt;
    if (arg > -40) {
      const ex = Math.exp(Math.min(arg, 200));
      i = this.is * (ex - 1);
      g = (this.is / this.nvt) * ex;
    } else {
      i = -this.is;
      g = 0;
    }
    if (this.bv > 0) {
      const u = -(v + this.bv) / this.nzvt;
      if (u > -40) {
        const ex = Math.exp(Math.min(u, 200));
        i -= this.ibv * ex;
        g += (this.ibv / this.nzvt) * ex;
      }
    }
    i += GMIN * v;
    g += GMIN;
    this.g = g;
    this.ieq = i - g * v;
    stampG(A, e.n, this.a, this.c, g);
    stampI(z, this.a, this.c, this.ieq);
  }
  accept(_e: Engine, x: Float64Array): void {
    this.v = at(x, this.a) - at(x, this.c);
    this.i = this.g * this.v + this.ieq;
  }
  save(): void {
    this.vdSaved = this.vd;
  }
  restore(): void {
    this.vd = this.vdSaved;
  }
  reset(): void {
    this.vd = this.v = this.i = 0;
  }
  getState(): number[] {
    return [this.vd];
  }
  setState(s: readonly number[]): void {
    this.vd = s[0] ?? 0;
  }
}

/** Ebers–Moll (transport form) bipolar transistor. */
export class Bjt extends Device {
  nonlinear = true;
  is = 1e-14;
  bf = 100;
  br = 1;
  /** +1 for NPN, −1 for PNP. */
  pol: 1 | -1;
  private vcrit = critical(VT, 1e-14);
  /** Junction voltages (in NPN sense) the model was last linearised at. */
  vbe = 0;
  vbc = 0;
  private saved: [number, number] = [0, 0];
  private gf = 0;
  private dc = 0;
  private gbe = 0;
  private gbc = 0;
  private icEq = 0;
  private ibEq = 0;
  /** Currents into the collector and base at the last accepted point. */
  ic = 0;
  ib = 0;

  constructor(
    public c: number,
    public b: number,
    public e: number,
    pnp: boolean,
  ) {
    super();
    this.pol = pnp ? -1 : 1;
  }
  setModel(bf: number, br = 1, is = 1e-14): void {
    this.bf = Math.max(bf, 1e-3);
    this.br = Math.max(br, 1e-3);
    this.is = Math.max(is, 1e-30);
    this.vcrit = critical(VT, this.is);
  }
  stampNonlinear(e: Engine, A: Float64Array, z: Float64Array, x: Float64Array): void {
    const p = this.pol;
    const { n } = e;
    const { c, b } = this;
    const em = this.e;
    const vb = at(x, b);
    let vbe = p * (vb - at(x, em));
    let vbc = p * (vb - at(x, c));
    const l1 = pnjlim(vbe, this.vbe, VT, this.vcrit);
    if (l1 !== vbe) {
      e.limited = true;
      vbe = l1;
    }
    const l2 = pnjlim(vbc, this.vbc, VT, this.vcrit);
    if (l2 !== vbc) {
      e.limited = true;
      vbc = l2;
    }
    this.vbe = vbe;
    this.vbc = vbc;
    const ef = Math.exp(Math.min(vbe / VT, 200));
    const er = Math.exp(Math.min(vbc / VT, 200));
    const If = this.is * (ef - 1);
    const Ir = this.is * (er - 1);
    const gf = (this.is / VT) * ef;
    const gr = (this.is / VT) * er;
    const kr = 1 + 1 / this.br;
    const ic = If - Ir * kr;
    const ib = If / this.bf + Ir / this.br;
    const dc = -gr * kr;
    const gbe = gf / this.bf;
    const gbc = gr / this.br;
    this.gf = gf;
    this.dc = dc;
    this.gbe = gbe;
    this.gbc = gbc;
    this.icEq = ic - gf * vbe - dc * vbc;
    this.ibEq = ib - gbe * vbe - gbc * vbc;
    const icq = p * this.icEq;
    const ibq = p * this.ibEq;
    if (c >= 0) {
      if (b >= 0) A[c * n + b] += gf + dc;
      if (em >= 0) A[c * n + em] -= gf;
      A[c * n + c] -= dc;
      z[c] -= icq;
    }
    if (b >= 0) {
      A[b * n + b] += gbe + gbc;
      if (em >= 0) A[b * n + em] -= gbe;
      if (c >= 0) A[b * n + c] -= gbc;
      z[b] -= ibq;
    }
    if (em >= 0) {
      if (b >= 0) A[em * n + b] -= gf + dc + gbe + gbc;
      A[em * n + em] += gf + gbe;
      if (c >= 0) A[em * n + c] += dc + gbc;
      z[em] += icq + ibq;
    }
    stampG(A, n, b, em, GMIN);
    stampG(A, n, b, c, GMIN);
  }
  accept(_e: Engine, x: Float64Array): void {
    const vb = at(x, this.b);
    const vbe = vb - at(x, this.e);
    const vbc = vb - at(x, this.c);
    this.ic = this.gf * vbe + this.dc * vbc + this.pol * this.icEq - GMIN * vbc;
    this.ib = this.gbe * vbe + this.gbc * vbc + this.pol * this.ibEq + GMIN * (vbe + vbc);
  }
  save(): void {
    this.saved = [this.vbe, this.vbc];
  }
  restore(): void {
    [this.vbe, this.vbc] = this.saved;
  }
  reset(): void {
    this.vbe = this.vbc = this.ic = this.ib = 0;
  }
  getState(): number[] {
    return [this.vbe, this.vbc];
  }
  setState(s: readonly number[]): void {
    this.vbe = s[0] ?? 0;
    this.vbc = s[1] ?? 0;
  }
}

/** Level-1 (square-law) MOSFET with an optional body diode. Source and body are tied together. */
export class Mosfet extends Device {
  nonlinear = true;
  /** +1 for N-channel, −1 for P-channel. */
  pol: 1 | -1;
  /** Threshold voltage (positive for both polarities), transconductance parameter (A/V²), channel-length modulation (1/V). */
  vth = 1.5;
  kp = 1;
  lambda = 0;
  bodyDiode = true;
  private static readonly IS_BODY = 1e-12;
  private static readonly VCRIT_BODY = critical(VT, Mosfet.IS_BODY);
  /** Voltages (N-channel sense) the model was last linearised at. */
  vgs = 0;
  vds = 0;
  private saved: [number, number] = [0, 0];
  private gm = 0;
  private gds = 0;
  private ieq = 0;
  /** Current into the drain at the last accepted point. */
  id = 0;
  // scratch outputs of `channel`
  private ci = 0;
  private cgm = 0;
  private cgds = 0;

  constructor(
    public d: number,
    public g: number,
    public s: number,
    pch: boolean,
  ) {
    super();
    this.pol = pch ? -1 : 1;
  }
  /** Channel current for vds ≥ 0 and its derivatives. */
  private channel(vgs: number, vds: number): void {
    const vov = vgs - this.vth;
    if (vov <= 0) {
      this.ci = this.cgm = this.cgds = 0;
      return;
    }
    const f = 1 + this.lambda * vds;
    if (vds >= vov) {
      const half = 0.5 * this.kp * vov * vov;
      this.ci = half * f;
      this.cgm = this.kp * vov * f;
      this.cgds = half * this.lambda;
    } else {
      const q = vov * vds - 0.5 * vds * vds;
      this.ci = this.kp * q * f;
      this.cgm = this.kp * vds * f;
      this.cgds = this.kp * (vov - vds) * f + this.kp * q * this.lambda;
    }
  }
  stampNonlinear(e: Engine, A: Float64Array, z: Float64Array, x: Float64Array): void {
    const p = this.pol;
    const { n } = e;
    const { d, g, s } = this;
    const vs = at(x, s);
    const vgsRaw = p * (at(x, g) - vs);
    const vdsRaw = p * (at(x, d) - vs);
    let vgs = vgsRaw;
    let vds = vdsRaw;
    let vgd = vgs - vds;
    if (this.vds >= 0) {
      vgs = fetlim(vgs, this.vgs, this.vth);
      vds = vgs - vgd;
      vds = limvds(vds, this.vds);
    } else {
      vgd = fetlim(vgd, this.vgs - this.vds, this.vth);
      vds = vgs - vgd;
      vds = -limvds(-vds, -this.vds);
      vgs = vgd + vds;
    }
    // The body diode (source → drain) must not be pushed far into conduction in one go either.
    if (this.bodyDiode && vds < 0) {
      const lim = pnjlim(-vds, -this.vds, VT, Mosfet.VCRIT_BODY);
      vds = -lim;
    }
    if (Math.abs(vgs - vgsRaw) > 1e-9 || Math.abs(vds - vdsRaw) > 1e-9) e.limited = true;
    this.vgs = vgs;
    this.vds = vds;

    let ids: number;
    let gm: number;
    let gds: number;
    if (vds >= 0) {
      this.channel(vgs, vds);
      ids = this.ci;
      gm = this.cgm;
      gds = this.cgds;
    } else {
      // Source and drain swap roles.
      this.channel(vgs - vds, -vds);
      ids = -this.ci;
      gm = -this.cgm;
      gds = this.cgm + this.cgds;
    }
    if (this.bodyDiode) {
      const arg = -vds / VT;
      if (arg > -40) {
        const ex = Math.exp(Math.min(arg, 200));
        ids -= Mosfet.IS_BODY * (ex - 1);
        gds += (Mosfet.IS_BODY / VT) * ex;
      } else {
        ids += Mosfet.IS_BODY;
      }
    }
    this.gm = gm;
    this.gds = gds;
    this.ieq = ids - gm * vgs - gds * vds;
    const iq = p * this.ieq;
    if (d >= 0) {
      if (g >= 0) A[d * n + g] += gm;
      if (s >= 0) A[d * n + s] -= gm + gds;
      A[d * n + d] += gds;
      z[d] -= iq;
    }
    if (s >= 0) {
      if (g >= 0) A[s * n + g] -= gm;
      A[s * n + s] += gm + gds;
      if (d >= 0) A[s * n + d] -= gds;
      z[s] += iq;
    }
    stampG(A, n, d, s, GMIN);
  }
  accept(_e: Engine, x: Float64Array): void {
    const vs = at(x, this.s);
    const vgs = at(x, this.g) - vs;
    const vds = at(x, this.d) - vs;
    this.id = this.gm * vgs + (this.gds + GMIN) * vds + this.pol * this.ieq;
  }
  save(): void {
    this.saved = [this.vgs, this.vds];
  }
  restore(): void {
    [this.vgs, this.vds] = this.saved;
  }
  reset(): void {
    this.vgs = this.vds = this.id = 0;
  }
  getState(): number[] {
    return [this.vgs, this.vds];
  }
  setState(s: readonly number[]): void {
    this.vgs = s[0] ?? 0;
    this.vds = s[1] ?? 0;
  }
}

/**
 * Op-amp: V_out = clamp(gain · (V₊ − V₋), vmin, vmax), no input current.
 *
 * The clamp makes a naive Newton iteration cycle (the linear region is only
 * microvolts wide), so the characteristic is parametrised by an internal
 * variable s instead:
 *
 *   |s| ≤ 1   linear region    V_out = Vmid + s·Vswing,  V_d = V_out / gain
 *   s > 1     stuck high       V_out = vmax,             V_d = vmax/gain + (s − 1)·Vswing
 *   s < −1    stuck low        V_out = vmin,             V_d = vmin/gain + (s + 1)·Vswing
 *
 * Both V_out(s) and V_d(s) have slopes of ordinary size in every region, so
 * Newton walks along the curve instead of jumping over the linear region.
 * Extra unknowns: k = output current (out of the amplifier), k + 1 = s.
 */
export class OpAmp extends Device {
  nonlinear = true;
  nExtra = 2;
  gain = 1e5;
  vmax = 12;
  vmin = -12;
  /** Value of s the model was last linearised at. */
  s = 0;
  private sSaved = 0;
  private regions: number[] = [];
  private jumps = 0;

  constructor(
    public inp: number,
    public inn: number,
    public out: number,
  ) {
    super();
  }
  private static region(s: number): number {
    return s > 1 ? 1 : s < -1 ? -1 : 0;
  }
  beginSolve(): void {
    this.regions.length = 0;
    this.jumps = 0;
  }
  stampNonlinear(e: Engine, A: Float64Array, z: Float64Array, x: Float64Array): void {
    const { n } = e;
    const ki = this.k;
    const ks = this.k + 1;
    let s = x[ks]!;
    // With positive feedback the present branch can cease to exist (a Schmitt trigger
    // flipping). Newton then bounces between two regions for ever; the solution is in the third.
    const h = this.regions;
    h.push(OpAmp.region(s));
    const m = h.length;
    if (m >= 4 && this.jumps < 3 && h[m - 1] === h[m - 3] && h[m - 2] === h[m - 4] && h[m - 1] !== h[m - 2]) {
      s = -(h[m - 1]! + h[m - 2]!) * 2;
      this.jumps += 1;
      h.length = 0;
      e.limited = true;
    }
    this.s = s;
    const hi = Math.max(this.vmax, this.vmin);
    const lo = Math.min(this.vmax, this.vmin);
    const mid = 0.5 * (hi + lo);
    const sw = Math.max(0.5 * (hi - lo), 1e-3);
    const gain = Math.max(this.gain, 1);
    let psi: number;
    let dpsi: number;
    let phi: number;
    let dphi: number;
    if (s > 1) {
      psi = hi;
      dpsi = 0;
      phi = hi / gain + (s - 1) * sw;
      dphi = sw;
    } else if (s < -1) {
      psi = lo;
      dpsi = 0;
      phi = lo / gain + (s + 1) * sw;
      dphi = sw;
    } else {
      psi = mid + s * sw;
      dpsi = sw;
      phi = psi / gain;
      dphi = sw / gain;
    }
    // Output: V_out + R_out·i − ψ(s) = 0; the current i flows out of the amplifier into the node.
    if (this.out >= 0) {
      A[this.out * n + ki] -= 1;
      A[ki * n + this.out] += 1;
    }
    A[ki * n + ki] += R_OUT;
    A[ki * n + ks] -= dpsi;
    z[ki] += psi - dpsi * s;
    // Input: V₊ − V₋ − φ(s) = 0.
    if (this.inp >= 0) A[ks * n + this.inp] += 1;
    if (this.inn >= 0) A[ks * n + this.inn] -= 1;
    A[ks * n + ks] -= dphi;
    z[ks] += phi - dphi * s;
  }
  exact(x: Float64Array): boolean {
    return OpAmp.region(x[this.k + 1]!) === OpAmp.region(this.s);
  }
  save(): void {
    this.sSaved = this.s;
  }
  restore(): void {
    this.s = this.sSaved;
  }
  reset(): void {
    this.s = 0;
  }
  getState(): number[] {
    return [this.s];
  }
  setState(s: readonly number[]): void {
    this.s = s[0] ?? 0;
  }
}

// ───────────────────────────── the engine ─────────────────────────────

interface LinearSystem {
  a0: number;
  gshunt: number;
  A: Float64Array;
  lu: Float64Array;
  perm: Int32Array;
  factored: boolean;
  singular: boolean;
}

export class Engine {
  /** Number of unknowns. */
  readonly n: number;
  /** Number of nodes excluding ground. */
  readonly nNodes: number;
  readonly devices: readonly Device[];
  private readonly nl: Device[];
  /** The accepted solution. */
  readonly x: Float64Array;
  /** Simulation time in seconds. */
  time = 0;

  // Set while a system is being assembled; read by the devices.
  a0 = 0;
  a1 = 0;
  a2 = 0;
  dcMode = false;
  tPrev = 0;
  tNew = 0;
  srcScale = 1;
  gshunt = 0;
  limited = false;

  /** Did the last solve converge? */
  converged = true;
  /** Was the last matrix singular (no unique solution)? */
  singular = false;
  /** Newton iterations used by the last solve. */
  iterations = 0;

  private readonly A: Float64Array;
  private readonly z: Float64Array;
  private readonly zlin: Float64Array;
  private xa: Float64Array;
  private xb: Float64Array;
  private readonly perm: Int32Array;
  private cache: LinearSystem[] = [];
  private lin!: LinearSystem;
  /** Accepted steps since the last discontinuity (BDF2 needs two clean points). */
  private since = 0;
  private lastDt = Number.NaN;

  constructor(nNodes: number, devices: Device[]) {
    this.nNodes = nNodes;
    let n = nNodes;
    for (const d of devices) {
      if (d.nExtra > 0) {
        d.k = n;
        n += d.nExtra;
      }
    }
    this.n = n;
    this.devices = devices;
    this.nl = devices.filter((d) => d.nonlinear);
    this.x = new Float64Array(n);
    this.A = new Float64Array(n * n);
    this.z = new Float64Array(n);
    this.zlin = new Float64Array(n);
    this.xa = new Float64Array(n);
    this.xb = new Float64Array(n);
    this.perm = new Int32Array(n);
  }

  /** Voltage of node k (0 = ground). */
  v(node: number): number {
    return node > 0 ? this.x[node - 1]! : 0;
  }

  /** A component value changed: rebuild the matrices on the next solve and restart the integrator. */
  invalidate(): void {
    this.cache.length = 0;
    this.since = 0;
  }

  /** Something jumped (a switch was thrown): use backward Euler for the next two steps. */
  event(): void {
    this.since = 0;
  }

  /** Discharge everything and go back to t = 0. */
  resetState(): void {
    for (const d of this.devices) d.reset();
    this.x.fill(0);
    this.time = 0;
    this.since = 0;
    this.converged = true;
    this.singular = false;
  }

  private prepare(): void {
    const a0 = this.dcMode ? -1 : this.a0;
    for (const c of this.cache) {
      if (c.a0 === a0 && c.gshunt === this.gshunt) {
        this.lin = c;
        return;
      }
    }
    const n = this.n;
    const c: LinearSystem =
      this.cache.length >= 4
        ? this.cache.shift()!
        : { a0: 0, gshunt: 0, A: new Float64Array(n * n), lu: new Float64Array(n * n), perm: new Int32Array(n), factored: false, singular: false };
    c.a0 = a0;
    c.gshunt = this.gshunt;
    c.factored = false;
    c.singular = false;
    c.A.fill(0);
    const g = GMIN + this.gshunt;
    for (let i = 0; i < this.nNodes; i++) c.A[i * n + i] = g;
    for (const d of this.devices) d.stampLinear(this, c.A);
    this.cache.push(c);
    this.lin = c;
  }

  private rhs(): void {
    this.zlin.fill(0);
    for (const d of this.devices) d.stampRhs(this, this.zlin);
  }

  /**
   * Solve the assembled system, starting Newton from `this.xa`.
   * On return the latest iterate is in `this.xa`.
   */
  private solve(maxIter: number): boolean {
    const n = this.n;
    const lin = this.lin;
    if (n === 0) {
      this.iterations = 0;
      return true;
    }
    if (this.nl.length === 0) {
      if (!lin.factored) {
        lin.lu.set(lin.A);
        lin.singular = !luFactor(lin.lu, n, lin.perm);
        lin.factored = true;
      }
      if (lin.singular) this.singular = true;
      luSolve(lin.lu, n, lin.perm, this.zlin, this.xa);
      this.iterations = 1;
      return allFinite(this.xa);
    }
    const { A, z, perm, nl } = this;
    for (const d of nl) d.beginSolve();
    for (let it = 0; it < maxIter; it++) {
      const guess = this.xa;
      const next = this.xb;
      A.set(lin.A);
      z.set(this.zlin);
      this.limited = false;
      for (const d of nl) d.stampNonlinear(this, A, z, guess);
      const regular = luFactor(A, n, perm);
      luSolve(A, n, perm, z, next);
      if (!allFinite(next)) {
        this.singular = true;
        return false;
      }
      // If plain Newton is going around in circles, damp it.
      const damped = it >= 20;
      if (damped) {
        const alpha = it >= 40 ? 0.25 : 0.5;
        for (let i = 0; i < n; i++) next[i] = guess[i]! + alpha * (next[i]! - guess[i]!);
      }
      let done = !this.limited;
      if (done) {
        done = this.close(guess, next);
        if (!done && !damped) {
          done = true;
          for (const d of nl) {
            if (!d.exact(next)) {
              done = false;
              break;
            }
          }
        }
      }
      this.xa = next;
      this.xb = guess;
      if (done) {
        this.iterations = it + 1;
        if (!regular) this.singular = true;
        return true;
      }
    }
    this.iterations = maxIter;
    return false;
  }

  /** Have two successive iterates converged? */
  private close(a: Float64Array, b: Float64Array): boolean {
    const nv = this.nNodes;
    for (let i = 0; i < this.n; i++) {
      const p = a[i]!;
      const q = b[i]!;
      const tol = (i < nv ? 1e-7 : 1e-10) + 1e-6 * Math.max(Math.abs(p), Math.abs(q));
      if (Math.abs(p - q) > tol) return false;
    }
    return true;
  }

  private commit(): void {
    this.x.set(this.xa);
    for (const d of this.devices) d.accept(this, this.x);
    this.time = this.tNew;
  }

  /** One attempt at a time step of size dt with backward Euler or BDF2. */
  private attempt(dt: number, euler: boolean): boolean {
    this.dcMode = false;
    this.gshunt = 0;
    this.srcScale = 1;
    if (euler) {
      this.a0 = 1 / dt;
      this.a1 = -1 / dt;
      this.a2 = 0;
    } else {
      this.a0 = 1.5 / dt;
      this.a1 = -2 / dt;
      this.a2 = 0.5 / dt;
    }
    this.tPrev = this.time;
    this.tNew = this.time + dt;
    this.prepare();
    this.rhs();
    for (const d of this.nl) d.save();
    this.xa.set(this.x);
    if (this.solve(MAX_ITER_TRAN)) {
      this.commit();
      return true;
    }
    for (const d of this.nl) d.restore();
    return false;
  }

  /** Take whatever the last iteration produced (if it is at least finite) and move on. */
  private forceAccept(): void {
    if (!allFinite(this.xa)) this.xa.set(this.x);
    this.commit();
    this.converged = false;
  }

  private substep(dt: number, depth: number): boolean {
    const h = dt / 2;
    let ok = true;
    for (let j = 0; j < 2; j++) {
      if (this.attempt(h, true)) continue;
      if (depth < MAX_SUBSTEP_DEPTH) {
        if (!this.substep(h, depth + 1)) ok = false;
      } else {
        this.attempt(h, true); // leaves the last iterate in xa
        for (const d of this.nl) d.save();
        this.forceAccept();
        ok = false;
      }
    }
    return ok;
  }

  /** One step of size h, halved (and halved again) if Newton does not converge. */
  private advance(h: number, euler: boolean): boolean {
    const t1 = this.time + h;
    if (this.attempt(h, euler)) {
      this.since += 1;
      return true;
    }
    const ok = this.substep(h, 1);
    this.time = t1; // avoid drift from the halved steps
    this.since = 0;
    this.lastDt = Number.NaN;
    return ok;
  }

  /**
   * Advance by dt. Returns false if Newton could not converge even after
   * cutting the step; the state is still finite and the simulation continues.
   *
   * A source that jumps inside the step cuts it in two at that instant, so a
   * transistor driven by PWM is on for exactly its share of the time. (With the
   * jump averaged over the step instead, the gate would sit at some voltage
   * between low and high, and count as wholly on or wholly off.)
   */
  step(dt: number): boolean {
    if (!(dt > 0) || !Number.isFinite(dt)) return true;
    this.converged = true;
    this.singular = false;
    if (dt !== this.lastDt) {
      this.since = 0;
      this.lastDt = dt;
    }
    const t1 = this.time + dt;
    const near = 0.01 * dt; // a jump this close to either end of the step needs no cut
    let ok = true;
    let whole = true;
    for (let from = this.time, cuts = 0; cuts < MAX_CUTS; cuts++) {
      let t = Number.POSITIVE_INFINITY;
      for (const d of this.devices) t = Math.min(t, d.jump(from, t1));
      if (t > t1) break;
      if (t > this.time + near && t < t1 - near) {
        ok = this.advance(t - this.time, true) && ok;
        whole = false;
      }
      this.since = 0;
      from = t;
    }
    ok = this.advance(whole ? dt : t1 - this.time, this.since < 2) && ok;
    this.time = t1;
    if (!ok) this.converged = false;
    return ok;
  }

  /**
   * Make the solution consistent with the present state without advancing time:
   * a backward-Euler step so short that capacitor voltages and inductor
   * currents cannot move. Used at t = 0 and after the circuit is edited.
   */
  settle(dtTiny = 1e-9): boolean {
    this.converged = true;
    this.singular = false;
    const t = this.time;
    this.dcMode = false;
    this.gshunt = 0;
    this.srcScale = 1;
    this.a0 = 1 / dtTiny;
    this.a1 = -1 / dtTiny;
    this.a2 = 0;
    this.tPrev = t;
    this.tNew = t;
    this.prepare();
    this.rhs();
    for (const d of this.nl) d.save();
    this.xa.set(this.x);
    let ok = this.solve(MAX_ITER_DC);
    if (!ok) {
      // Start again from scratch with the junctions relaxed.
      for (const d of this.nl) d.restore();
      this.xa.fill(0);
      ok = this.solve(MAX_ITER_DC);
    }
    if (ok) this.commit();
    else {
      for (const d of this.nl) d.save();
      this.forceAccept();
    }
    this.time = t;
    this.since = 0;
    this.cache = this.cache.filter((c) => c.a0 !== this.a0); // a one-off matrix
    return ok;
  }

  /**
   * DC operating point: capacitors open, inductors shorted, sources at their
   * value at the present time. Falls back to gmin stepping and then source
   * stepping if plain Newton does not converge.
   */
  solveDC(): boolean {
    this.converged = true;
    this.singular = false;
    this.dcMode = true;
    this.a0 = this.a1 = this.a2 = 0;
    this.tPrev = this.tNew = this.time;
    this.srcScale = 1;
    this.gshunt = 0;
    for (const d of this.nl) d.reset();
    this.xa.fill(0);
    this.prepare();
    this.rhs();
    let ok = this.solve(MAX_ITER_DC);

    if (!ok) {
      // gmin stepping: a large shunt on every node makes the problem easy; remove it gradually.
      ok = true;
      for (const d of this.nl) d.reset();
      this.xa.fill(0);
      for (let g = 1e-2; g > 1e-13 && ok; g /= 10) {
        this.gshunt = g;
        this.prepare();
        ok = this.solve(MAX_ITER_DC);
      }
      this.gshunt = 0;
      this.prepare();
      if (ok) ok = this.solve(MAX_ITER_DC);
    }

    if (!ok) {
      // Source stepping: ramp every source up from zero.
      ok = true;
      for (const d of this.nl) d.reset();
      this.xa.fill(0);
      const steps = 40;
      for (let s = 1; s <= steps && ok; s++) {
        this.srcScale = s / steps;
        this.rhs();
        ok = this.solve(MAX_ITER_DC);
      }
      this.srcScale = 1;
      this.rhs();
    }

    if (ok) this.commit();
    else this.forceAccept();
    this.dcMode = false;
    this.since = 0;
    this.cache = this.cache.filter((c) => c.a0 !== -1);
    return ok;
  }
}
