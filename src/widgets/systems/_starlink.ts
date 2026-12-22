/**
 * The sums behind three figures of the Starlink lessons (the fourth, the laser mesh, has its own file, _mesh.ts):
 * a stack let go from a turning stage, a thruster against the drag, and the odds of a collision. SI units unless a
 * name says otherwise.
 */

// ------------------------------------------------------------------ letting go of a stack (stack-release)

/**
 * Before the release everything turns at ω about the common center of mass. Afterwards nothing pushes: each body keeps
 * the velocity ω × r it had and goes on turning at ω. With û the direction of the stack at the release and v̂ the
 * direction of motion at right angles to it, a body whose center was at r is at r (û + x v̂) once the slabs have turned
 * through x = ωτ. So everything depends on x alone, and the turn rate only sets how long it takes.
 */
export const stretch = (x: number) => Math.sqrt(1 + x * x);
/** Two neighbors whose centers were `t` apart: their distance now, measured at right angles to the slabs … */
export const neighborsApart = (t: number, x: number) => t * (Math.cos(x) + x * Math.sin(x));
/** … and how far the upper one has slid along the lower. */
export const neighborsSlid = (t: number, x: number) => t * (x * Math.cos(x) - Math.sin(x));
/** The angle at which neighbors touch again, cos x + x sin x = 1, that is tan(x/2) = x. */
export const X_TOUCH = 2.3311223704144224;

// ------------------------------------------------------------------ thruster against drag (climb-or-fall)

const MU = 398600.4; // km³/s²
const RE = 6371; // km
export const DAY = 86400;
export const MASS = 575; // kg, the lighter V2 Mini that has been flying since 2025, as publicly described
export const THRUST = 0.17; // N
export const CD = 2.2;
export const LOST = 120; // km: below this it is gone within minutes, so that is where a flight ends
export const SHELL = 550; // km

/** U.S. Standard Atmosphere 1976, height in km and density in kg/m³; exponential in between. */
const AIR: readonly (readonly [number, number])[] = [
  [110, 9.708e-8], [120, 2.222e-8], [130, 8.152e-9], [140, 3.831e-9], [150, 2.076e-9], [160, 1.233e-9], [180, 5.194e-10],
  [200, 2.541e-10], [220, 1.367e-10], [240, 7.858e-11], [260, 4.742e-11], [280, 2.971e-11], [300, 1.916e-11], [350, 7.014e-12],
  [400, 2.803e-12], [450, 1.184e-12], [500, 5.215e-13], [550, 2.384e-13], [600, 1.137e-13],
];
export function density(h: number): number {
  let k = 1;
  while (k < AIR.length - 1 && h > AIR[k]![0]) k++;
  const [h0, r0] = AIR[k - 1]!;
  const [h1, r1] = AIR[k]!;
  return r0 * Math.pow(r1 / r0, (h - h0) / (h1 - h0));
}
/** Speed in a circular orbit, km/s. */
export const speed = (h: number) => Math.sqrt(MU / (RE + h));
/** Drag in newtons on `area` (m²) at height h (km), in air `thicker` times as dense as on an ordinary day. */
export const drag = (h: number, area: number, thicker = 1) => 0.5 * density(h) * thicker * (speed(h) * 1000) ** 2 * CD * area;
/**
 * Change of height in km per day with the thruster on. The net force puts in the power (F − D) v, and with E = −μm/2a
 * that makes da/dt = 2a (F − D)/(m v).
 */
export const climb = (h: number, area: number, thicker = 1) => ((2 * (RE + h) * (THRUST - drag(h, area, thicker))) / (MASS * speed(h) * 1000)) * DAY;

/** The lowest height (km) at which the thruster still balances the drag. */
export function holdHeight(area: number, thicker = 1): number {
  let lo = 110;
  let hi = 600;
  for (let i = 0; i < 50; i++) {
    const mid = (lo + hi) / 2;
    if (drag(mid, area, thicker) > THRUST) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

/** A flight: height (km) against time (days), and when it fell below `LOST`, or null if it did not. */
export interface Flight {
  pts: [number, number][];
  lost: number | null;
}

/**
 * The height averaged over the laps, for `days` days, with steps that shrink as the fall speeds up. Good as long as the
 * height changes little in one lap.
 */
export function flyAveraged(h0: number, area: number, thicker: number, days: number): Flight {
  const pts: [number, number][] = [[0, h0]];
  let h = h0;
  let t = 0;
  for (let i = 0; i < 6000 && t < days; i++) {
    const r1 = climb(h, area, thicker);
    const dt = Math.min(0.02, 0.6 / Math.max(1, Math.abs(r1)), days - t);
    const r2 = climb(Math.max(110, h + (r1 * dt) / 2), area, thicker); // midpoint step
    const next = Math.min(SHELL, h + r2 * dt);
    if (next <= LOST) {
      t += dt * ((h - LOST) / (h - next));
      pts.push([t, LOST]);
      return { pts, lost: t };
    }
    h = next;
    t += dt;
    pts.push([t, h]);
  }
  return { pts, lost: null };
}

/**
 * The real path of a satellite that starts on a circle, for at most `days` days: gravity, and thrust minus drag along
 * the direction of flight, in the plane of the orbit, by the classical Runge-Kutta rule.
 */
export function flyDirect(h0: number, area: number, thicker: number, days: number, step = 4): Flight {
  const pts: [number, number][] = [[0, h0]];
  // Position in km, velocity in km/s; [x, y, vx, vy].
  type State = readonly [number, number, number, number];
  const rate = ([x, y, vx, vy]: State): State => {
    const r = Math.hypot(x, y);
    const v = Math.hypot(vx, vy);
    const push = (THRUST - 0.5 * density(Math.max(100, r - RE)) * thicker * (v * 1000) ** 2 * CD * area) / MASS / 1000 / v; // along the velocity, per km/s of it
    const g = MU / r ** 3;
    return [vx, vy, push * vx - g * x, push * vy - g * y];
  };
  const add = (s: State, k: State, dt: number): State => [s[0] + k[0] * dt, s[1] + k[1] * dt, s[2] + k[2] * dt, s[3] + k[3] * dt];
  let s: State = [RE + h0, 0, 0, speed(h0)];
  let h = h0;
  let lost: number | null = null;
  for (let t = 0; t < days * DAY && lost === null; t += step) {
    const k1 = rate(s);
    const k2 = rate(add(s, k1, step / 2));
    const k3 = rate(add(s, k2, step / 2));
    const k4 = rate(add(s, k3, step));
    s = [0, 1, 2, 3].map((i) => s[i]! + ((k1[i]! + 2 * k2[i]! + 2 * k3[i]! + k4[i]!) * step) / 6) as unknown as State;
    const next = Math.hypot(s[0], s[1]) - RE;
    if (next <= LOST) lost = (t + step * ((h - LOST) / (h - next))) / DAY;
    h = next;
    pts.push(lost === null ? [(t + step) / DAY, h] : [lost, LOST]);
  }
  // A few hundred points draw the curve as well as all of them.
  const every = Math.ceil(pts.length / 600);
  return { pts: pts.filter((_, i) => i % every === 0 || i === pts.length - 1), lost };
}

/**
 * Height against time for `days` days. Averaging over the laps makes every fall about 20 minutes too short, which is most
 * of the fall when it's over in a lap, so a satellite that falls follows its real path.
 */
export function fly(h0: number, area: number, thicker: number, days: number): Flight {
  const run = flyAveraged(h0, area, thicker, days);
  return run.lost === null ? run : flyDirect(h0, area, thicker, days);
}

// ------------------------------------------------------------------ the odds of a collision (close-approach)

/** Both radii added, m. */
export const TARGET = 15;
/**
 * Probability that an object predicted to miss by d, with an error of standard deviation σ in each direction, hits a
 * disk of radius R whose area is scaled by `area`: R²/(2σ²) · exp(−d²/2σ²), good while σ is much larger than R.
 */
export const hitChance = (d: number, sigma: number, area = 1) => ((area * TARGET * TARGET) / (2 * sigma * sigma)) * Math.exp((-d * d) / (2 * sigma * sigma));
