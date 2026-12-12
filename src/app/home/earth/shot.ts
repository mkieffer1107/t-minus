/**
 * The camera for the Home picture, shared by the Earth (in the lazy WebGL chunk) and by the page,
 * which sets the name along the limb. Small and dependency-free so the page can use it before the
 * picture has loaded.
 *
 * World: Earth's centre at the origin, radius 1; at the point beneath the camera x is east, y north,
 * z up. The camera hangs `alt` above that point, looks north and `pitch` degrees down, rolled `roll`.
 */

export type V3 = [number, number, number];

export interface Shot {
  /** Vertical field of view, degrees. */
  fovy: number;
  /** Altitude in Earth radii. */
  alt: number;
  pitch: number;
  roll: number;
}

/** The shot for a window of this shape (width / height). */
export function shotFor(aspect: number): Shot {
  return aspect >= 1.15 ? { fovy: 40, alt: 0.2, pitch: 44, roll: -5 } : { fovy: 58, alt: 0.2, pitch: 46, roll: -4 };
}

const DEG = Math.PI / 180;

/** The camera's axes in the world: right, up and back (the view looks along −back). */
export function cameraAxes(s: Shot): { right: V3; up: V3; back: V3 } {
  const p = s.pitch * DEG, r = s.roll * DEG;
  const fwd: V3 = [0, Math.cos(p), -Math.sin(p)];
  const up0: V3 = [0, Math.sin(p), Math.cos(p)];
  const cr = Math.cos(r), sr = Math.sin(r);
  const right: V3 = [cr, up0[1] * sr, up0[2] * sr];
  const up: V3 = [-sr, up0[1] * cr, up0[2] * cr];
  return { right, up, back: [-fwd[0], -fwd[1], -fwd[2]] };
}

/**
 * Where the Earth's edge crosses the frame: for each of `n + 1` columns from left to right, the height
 * of the limb in CSS pixels from the top (NaN where the column misses the Earth entirely).
 */
export function limbLine(width: number, height: number, n = 24, over = 0): [number, number][] {
  const s = shotFor(width / height);
  const { right, up, back } = cameraAxes(s);
  const tanY = Math.tan((s.fovy * DEG) / 2);
  const tanX = tanY * (width / height);
  const ro: V3 = [0, 0, 1 + s.alt];
  const c = ro[2] * ro[2] - 1;
  const hits = (nx: number, ny: number) => {
    const vx = nx * tanX, vy = ny * tanY;
    const d: V3 = [right[0] * vx + up[0] * vy - back[0], right[1] * vx + up[1] * vy - back[1], right[2] * vx + up[2] * vy - back[2]];
    const l = Math.hypot(d[0], d[1], d[2]);
    const b = (ro[2] * d[2]) / l;
    return b < 0 && b * b - c > 0;
  };
  const out: [number, number][] = [];
  for (let i = 0; i <= n; i++) {
    // `over` carries the line past both edges of the window, by that share of its width.
    const fx = -over + (i / n) * (1 + 2 * over);
    const nx = fx * 2 - 1;
    // Search downward from well above the frame for the first ray that meets the Earth.
    let lo = 3, hi = -3; // ndc y: lo misses, hi hits
    if (!hits(nx, hi) || hits(nx, lo)) {
      out.push([fx * width, NaN]);
      continue;
    }
    for (let k = 0; k < 30; k++) {
      const mid = (lo + hi) / 2;
      if (hits(nx, mid)) hi = mid;
      else lo = mid;
    }
    out.push([fx * width, ((1 - hi) / 2) * height]);
  }
  return out;
}
