/**
 * Stage 5 of "Stick the Landing": Monte-Carlo dispersion of the polynomial-guidance
 * landing, a few hundred at once with jax-js `vmap`.
 *
 * One landing is a 3-D point mass (x, y horizontal, z up) flying the stage-3 law with the
 * same throttle and tilt limits. Each sample gets its own start error, wind, thrust error
 * and navigation bias (the guidance steers to where it *thinks* the pad is). Wind acts
 * through quadratic drag on the velocity relative to the air, which the guidance does not
 * model. `step` advances ONE landing by dt; `vmap(step)` advances all of them, and the
 * `jit`-compiled batch step is called from a plain JS loop (there is no scan primitive).
 */
import type { Jax } from "../lib/jax";
import { clipThrust, G, H1, polyCommand, TGO_MIN, ve, type Start2D, type Vehicle2D } from "./_landing-model";

type Arr = InstanceType<Jax["numpy"]["Array"]>;

export const DT_DISP = 0.05;
/** Side-on and end-on drag per unit mass, 1/m: ½ρ C_D A / m for the H-1 (8 m × 1.2 m). */
const CD_SIDE = (0.5 * 1.2 * 1.0 * 9.6) / 1900;
const CD_END = (0.5 * 1.2 * 0.8 * 1.13) / 1900;

export interface Dispersions {
  /** Start position σ, horizontal / vertical, m. */
  pos: number;
  /** Start velocity σ per axis, m/s. */
  vel: number;
  /** Wind σ per horizontal axis, m/s. */
  wind: number;
  /** Thrust magnitude σ, fraction. */
  thrust: number;
  /** Navigation (horizontal position) bias σ, m. */
  nav: number;
}

export const DEFAULT_DISP: Dispersions = { pos: 15, vel: 2, wind: 6, thrust: 0.02, nav: 0.5 };

/** Box–Muller with a seeded PRNG (mulberry32) so a run is reproducible. */
export function gaussians(n: number, seed = 1): Float64Array {
  let a = seed >>> 0;
  const rnd = () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const out = new Float64Array(n);
  for (let i = 0; i < n; i += 2) {
    const u = Math.max(1e-12, rnd());
    const v = rnd();
    const r = Math.sqrt(-2 * Math.log(u));
    out[i] = r * Math.cos(2 * Math.PI * v);
    if (i + 1 < n) out[i + 1] = r * Math.sin(2 * Math.PI * v);
  }
  return out;
}

/** Initial states [B, 7] = (x, y, z, vx, vy, vz, m) and per-sample constants [B, 5] = (wx, wy, thrust scale, nav x, nav y). */
export function sampleBatch(B: number, s0: Start2D, d: Dispersions, seed = 1, veh: Vehicle2D = H1) {
  const g = gaussians(B * 11, seed);
  const st = new Float32Array(B * 7);
  const pr = new Float32Array(B * 5);
  for (let i = 0; i < B; i++) {
    const r = g.subarray(i * 11, i * 11 + 11);
    st.set([s0.x + d.pos * r[0]!, d.pos * r[1]!, s0.z + d.pos * 0.5 * r[2]!, s0.vx + d.vel * r[3]!, d.vel * r[4]!, s0.vz + d.vel * r[5]!, veh.m0], i * 7);
    pr.set([d.wind * r[6]!, d.wind * r[7]!, 1 + d.thrust * r[8]!, d.nav * r[9]!, d.nav * r[10]!], i * 5);
  }
  return { st, pr };
}

/**
 * The nominal (undispersed) closed-loop flight, recorded as a thrust-force schedule
 * (N per step) so an open-loop comparison can replay it blindly.
 */
export function nominalSchedule(s0: Start2D, T: number, veh: Vehicle2D = H1): Float32Array {
  const n = Math.ceil((T + 20) / DT_DISP);
  const out = new Float32Array(n * 2);
  let { x, z, vx, vz } = s0;
  let m = veh.m0;
  for (let i = 0; i < n; i++) {
    const tgo = T - i * DT_DISP;
    if (tgo <= 0 || z <= 0) break;
    const [cx, cz] = polyCommand(x, z, vx, vz, Math.max(tgo, TGO_MIN));
    const c = clipThrust(veh, m, cx, cz);
    out[2 * i] = c.ax * m;
    out[2 * i + 1] = c.az * m;
    const azn = c.az - G;
    x += vx * DT_DISP + 0.5 * c.ax * DT_DISP * DT_DISP;
    z += vz * DT_DISP + 0.5 * azn * DT_DISP * DT_DISP;
    vx += c.ax * DT_DISP;
    vz += azn * DT_DISP;
    m -= (c.f / ve(veh)) * DT_DISP;
  }
  return out;
}

/**
 * One landing, one step. s: [7] state, p: [5] constants, c: [4] = (t_go, open-loop Fx, Fz, closed-loop weight).
 * Returns the next [7] state; a sample that has touched down (z ≤ 0) stays frozen.
 */
export function makeStep(jax: Jax, veh: Vehicle2D = H1, dt = DT_DISP) {
  const np = jax.numpy;
  const vex = ve(veh);
  return function step(s: Arr, p: Arr, c: Arr): Arr {
    const [x, y, z, vx, vy, vz, m] = Array.from({ length: 7 }, (_, i) => s.ref.slice(i));
    const [wx, wy, k, nx, ny] = Array.from({ length: 5 }, (_, i) => p.ref.slice(i));
    const [tgo, fox, foz, w] = Array.from({ length: 4 }, (_, i) => c.ref.slice(i));
    p.dispose();
    c.dispose();
    const alive = z.ref.greater(0);
    const burning = tgo.ref.greater(0);
    // ── closed loop: the law on the *estimated* position (nav bias), then the limits
    const tg = np.maximum(tgo, TGO_MIN);
    const tg2 = np.square(tg.ref);
    const ax = x.ref.add(nx).mul(-6).div(tg2.ref).sub(vx.ref.mul(4).div(tg.ref));
    const ay = y.ref.add(ny).mul(-6).div(tg2.ref).sub(vy.ref.mul(4).div(tg.ref));
    const az = z.ref.mul(-6).div(tg2).sub(vz.ref.mul(4).div(tg)).add(G);
    const h = np.sqrt(np.square(ax.ref).add(np.square(ay.ref)).add(1e-9));
    const mag = np.sqrt(np.square(h.ref).add(np.square(az.ref)));
    // magnitude into the throttle range; tilt into the cone (an upward-pointing thrust)
    const f = np.clip(mag.mul(m.ref), veh.minThrottle * veh.fMax, veh.fMax);
    const tilt = np.minimum(np.atan2(h.ref, az), veh.tiltMax);
    const fh = f.ref.mul(np.sin(tilt.ref));
    const fcx = fh.ref.mul(ax).div(h.ref);
    const fcy = fh.mul(ay).div(h);
    const fcz = f.mul(np.cos(tilt));
    // ── blend with the open-loop schedule (w = 1 closed, 0 open), apply the thrust error, cut at t_go = 0
    const wo = np.subtract(1, w.ref);
    const on = burning.astype(np.float32).mul(k);
    const Fx = fcx.mul(w.ref).add(fox.mul(wo.ref)).mul(on.ref);
    const Fy = fcy.mul(w.ref).mul(on.ref);
    const Fz = fcz.mul(w).add(foz.mul(wo)).mul(on);
    // ── drag on the velocity relative to the air
    const rx = vx.ref.sub(wx);
    const ry = vy.ref.sub(wy);
    const rh = np.sqrt(np.square(rx.ref).add(np.square(ry.ref)));
    const dax = rx.mul(rh.ref).mul(-CD_SIDE);
    const day = ry.mul(rh).mul(-CD_SIDE);
    const daz = vz.ref.mul(np.abs(vz.ref)).mul(-CD_END);
    const accx = Fx.ref.div(m.ref).add(dax);
    const accy = Fy.ref.div(m.ref).add(day);
    const accz = Fz.ref.div(m.ref).add(daz).sub(G);
    const fmag = np.sqrt(np.square(Fx).add(np.square(Fy)).add(np.square(Fz)));
    const next = [
      x.ref.add(vx.ref.mul(dt)).add(accx.ref.mul(0.5 * dt * dt)),
      y.ref.add(vy.ref.mul(dt)).add(accy.ref.mul(0.5 * dt * dt)),
      z.ref.add(vz.ref.mul(dt)).add(accz.ref.mul(0.5 * dt * dt)),
      vx.ref.add(accx.mul(dt)),
      vy.ref.add(accy.mul(dt)),
      vz.ref.add(accz.mul(dt)),
      m.ref.sub(fmag.mul(dt / vex)),
    ];
    const prev = [x, y, z, vx, vy, vz, m];
    const out = next.map((nv, i) => np.where(alive.ref, nv, prev[i]!));
    alive.dispose();
    s.dispose();
    return np.stack(out);
  };
}

export interface Touchdown {
  x: Float64Array;
  y: Float64Array;
  /** Touchdown speed, m/s. */
  speed: Float64Array;
  /** Still airborne at the end (should not happen). */
  airborne: number;
}

/** 1-σ ellipse of 2-D points: centre, semi-axes and orientation (rad). */
export function ellipse(x: ArrayLike<number>, y: ArrayLike<number>) {
  const n = x.length;
  let mx = 0;
  let my = 0;
  for (let i = 0; i < n; i++) {
    mx += x[i]!;
    my += y[i]!;
  }
  mx /= n;
  my /= n;
  let sxx = 0;
  let syy = 0;
  let sxy = 0;
  for (let i = 0; i < n; i++) {
    const dx = x[i]! - mx;
    const dy = y[i]! - my;
    sxx += dx * dx;
    syy += dy * dy;
    sxy += dx * dy;
  }
  sxx /= Math.max(1, n - 1);
  syy /= Math.max(1, n - 1);
  sxy /= Math.max(1, n - 1);
  const tr = (sxx + syy) / 2;
  const det = Math.sqrt(Math.max(0, ((sxx - syy) / 2) ** 2 + sxy * sxy));
  const l1 = tr + det;
  const l2 = Math.max(0, tr - det);
  const ang = 0.5 * Math.atan2(2 * sxy, sxx - syy);
  return { mx, my, a: Math.sqrt(l1), b: Math.sqrt(l2), ang };
}

/** Run a whole dispersion batch synchronously (tests; the widget runs the same loop across frames). */
export function runBatch(jax: Jax, B: number, s0: Start2D, T: number, d: Dispersions, closed = true, seed = 1): Touchdown {
  const np = jax.numpy;
  const step = jax.jit(jax.vmap(makeStep(jax), [0, 0, null]));
  const { st, pr } = sampleBatch(B, s0, d, seed);
  const sched = nominalSchedule(s0, T);
  let S = np.array(st).reshape([B, 7]);
  const P = np.array(pr).reshape([B, 5]);
  const n = Math.ceil((T + 20) / DT_DISP);
  for (let i = 0; i < n; i++) {
    const c = np.array([T - i * DT_DISP, closed ? 0 : sched[2 * i]!, closed ? 0 : sched[2 * i + 1]!, closed ? 1 : 0]);
    S = step(S, P.ref, c);
  }
  P.dispose();
  step.dispose();
  return readTouchdown(Float64Array.from(S.dataSync()), B);
}

export function readTouchdown(flat: ArrayLike<number>, B: number): Touchdown {
  const x = new Float64Array(B);
  const y = new Float64Array(B);
  const speed = new Float64Array(B);
  let airborne = 0;
  for (let i = 0; i < B; i++) {
    x[i] = flat[i * 7]!;
    y[i] = flat[i * 7 + 1]!;
    speed[i] = Math.hypot(flat[i * 7 + 3]!, flat[i * 7 + 4]!, flat[i * 7 + 5]!);
    if (flat[i * 7 + 2]! > 0) airborne++;
  }
  return { x, y, speed, airborne };
}
