/**
 * A shell laid out like Starlink's first one, as a network: 72 planes of 22 satellites at 550 km and 53°, each linked to
 * the satellite ahead of it, the one behind, and the one level with it in each neighboring plane ("+Grid"). The quickest
 * route between two places on the ground is found with Dijkstra's algorithm. Circular orbits, spherical Earth. The
 * phasing F = 1 is a choice: it makes the sideways links run almost east and west (with the next plane 7° farther back
 * they run north and south, and London to Johannesburg takes 36 ms and not 56). The real shell was measured as
 * 53°: 1296/72/45, with 18 regular satellites to a plane (arXiv 2603.25835), and how SpaceX links its satellites is not
 * published. Units: km, seconds, and milliseconds for travel times.
 */
export const PLANES = 72;
export const PER_PLANE = 22;
export const COUNT = PLANES * PER_PLANE;
const PHASING = 1;
const INC = (53 * Math.PI) / 180;
export const RE = 6371;
export const HEIGHT = 550;
const A = RE + HEIGHT;
const MU = 398600.4;
const N = Math.sqrt(MU / (A * A * A));
const W_EARTH = 7.2921159e-5;
export const KM_PER_MS = 299.792458;
/** A terminal does not use a satellite lower than this. */
const SIN_MIN_ELEVATION = Math.sin((25 * Math.PI) / 180);

export type V3 = readonly [number, number, number];
export const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

/** Unit vector from the Earth's center to a place, in axes that turn with the Earth (z north, x at 0°, y at 90° E). */
export function place(latDeg: number, lonDeg: number): V3 {
  const f = (latDeg * Math.PI) / 180;
  const l = (lonDeg * Math.PI) / 180;
  return [Math.cos(f) * Math.cos(l), Math.cos(f) * Math.sin(l), Math.sin(f)];
}

/** Positions of all satellites at time t, x y z after one another, in the axes that turn with the Earth. */
export function positions(t: number, out = new Float64Array(3 * COUNT)): Float64Array {
  const ci = Math.cos(INC);
  const si = Math.sin(INC);
  for (let p = 0; p < PLANES; p++) {
    const node = (2 * Math.PI * p) / PLANES - W_EARTH * t;
    const cn = Math.cos(node);
    const sn = Math.sin(node);
    for (let s = 0; s < PER_PLANE; s++) {
      const u = (2 * Math.PI * s) / PER_PLANE + (2 * Math.PI * PHASING * p) / COUNT + N * t;
      const cu = Math.cos(u);
      const su = Math.sin(u);
      const k = 3 * (p * PER_PLANE + s);
      out[k] = A * (cn * cu - sn * su * ci);
      out[k + 1] = A * (sn * cu + cn * su * ci);
      out[k + 2] = A * su * si;
    }
  }
  return out;
}

const mod = (a: number, n: number) => ((a % n) + n) % n;
/** The four partners of each satellite: ahead, behind, east, west. */
export const PARTNERS: Int32Array = (() => {
  const out = new Int32Array(4 * COUNT);
  for (let p = 0; p < PLANES; p++) {
    for (let s = 0; s < PER_PLANE; s++) {
      const k = 4 * (p * PER_PLANE + s);
      // Going once round the planes shifts the count along a plane by F places.
      const east = p + 1 < PLANES ? (p + 1) * PER_PLANE + s : mod(s + PHASING, PER_PLANE);
      const west = p > 0 ? (p - 1) * PER_PLANE + s : (PLANES - 1) * PER_PLANE + mod(s - PHASING, PER_PLANE);
      out[k] = p * PER_PLANE + mod(s + 1, PER_PLANE);
      out[k + 1] = p * PER_PLANE + mod(s - 1, PER_PLANE);
      out[k + 2] = east;
      out[k + 3] = west;
    }
  }
  return out;
})();

const range = (pos: Float64Array, a: number, b: number) =>
  Math.hypot(pos[3 * a]! - pos[3 * b]!, pos[3 * a + 1]! - pos[3 * b + 1]!, pos[3 * a + 2]! - pos[3 * b + 2]!);

/** Distance from a place on the ground to a satellite, or Infinity if it is too low in the sky there. */
export function groundRange(pos: Float64Array, sat: number, g: V3): number {
  const x = pos[3 * sat]! - RE * g[0];
  const y = pos[3 * sat + 1]! - RE * g[1];
  const z = pos[3 * sat + 2]! - RE * g[2];
  const d = Math.hypot(x, y, z);
  return (x * g[0] + y * g[1] + z * g[2]) / d >= SIN_MIN_ELEVATION ? d : Infinity;
}

export interface Route {
  /** Satellites in the order the packet meets them. */
  sats: number[];
  /** One-way time and length, ground to ground. */
  ms: number;
  km: number;
}

/** Dijkstra's algorithm from one place to another, avoiding the satellites in `out`. */
export function quickest(pos: Float64Array, from: V3, to: V3, out: ReadonlySet<number> = new Set()): Route | null {
  const best = new Float64Array(COUNT).fill(Infinity);
  const via = new Int32Array(COUNT).fill(-1);
  const settled = new Uint8Array(COUNT);
  // A binary heap of (distance, satellite); a satellite may be in it twice, and the later copy is skipped.
  const key: number[] = [];
  const id: number[] = [];
  const push = (k: number, v: number) => {
    let i = key.length;
    key.push(k);
    id.push(v);
    while (i > 0) {
      const up = (i - 1) >> 1;
      if (key[up]! <= k) break;
      key[i] = key[up]!;
      id[i] = id[up]!;
      i = up;
    }
    key[i] = k;
    id[i] = v;
  };
  const pop = (): number => {
    const top = id[0]!;
    const k = key.pop()!;
    const v = id.pop()!;
    const n = key.length;
    if (n > 0) {
      let i = 0;
      for (;;) {
        let c = 2 * i + 1;
        if (c >= n) break;
        if (c + 1 < n && key[c + 1]! < key[c]!) c++;
        if (key[c]! >= k) break;
        key[i] = key[c]!;
        id[i] = id[c]!;
        i = c;
      }
      key[i] = k;
      id[i] = v;
    }
    return top;
  };
  for (let s = 0; s < COUNT; s++) {
    if (out.has(s)) continue;
    const d = groundRange(pos, s, from);
    if (d < Infinity) {
      best[s] = d;
      push(d, s);
    }
  }
  let end = -1;
  let total = Infinity;
  while (key.length) {
    if (key[0]! >= total) break; // nothing left can beat the best way down
    const s = pop();
    if (settled[s]) continue;
    settled[s] = 1;
    const down = best[s]! + groundRange(pos, s, to);
    if (down < total) {
      total = down;
      end = s;
    }
    for (let k = 0; k < 4; k++) {
      const q = PARTNERS[4 * s + k]!;
      if (settled[q] || out.has(q)) continue;
      const d = best[s]! + range(pos, s, q);
      if (d < best[q]!) {
        best[q] = d;
        via[q] = s;
        push(d, q);
      }
    }
  }
  if (end < 0) return null;
  const sats: number[] = [];
  for (let s = end; s >= 0; s = via[s]!) sats.push(s);
  return { sats: sats.reverse(), ms: total / KM_PER_MS, km: total };
}

/** Great-circle distance over the ground, in km. */
export const groundDistance = (a: V3, b: V3) => RE * Math.acos(Math.min(1, Math.max(-1, dot(a, b))));

export const CITIES = {
  london: { name: "London", at: place(51.51, -0.13) },
  newyork: { name: "New York", at: place(40.71, -74.01) },
  johannesburg: { name: "Johannesburg", at: place(-26.2, 28.05) },
  tokyo: { name: "Tokyo", at: place(35.68, 139.69) },
  losangeles: { name: "Los Angeles", at: place(34.05, -118.24) },
  singapore: { name: "Singapore", at: place(1.35, 103.82) },
  sydney: { name: "Sydney", at: place(-33.87, 151.21) },
  saopaulo: { name: "São Paulo", at: place(-23.55, -46.63) },
} as const;
export type City = keyof typeof CITIES;
