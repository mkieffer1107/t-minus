/**
 * Geometry for the launch-window globe: a desk globe whose axis is tilted 23.4° in a brass meridian ring, on a
 * turned stand, with a second brass hoop (the orbital plane) pivoted on a fork from the stand. Everything is in
 * world units of about one pixel (globe radius 100), z up. Static parts are built once at module load; the
 * hoop is rebuilt when the inclination changes, and the turning lines on the globe and the pin each frame.
 *
 * Draw order is worked out from three facts, so no part needs a hand-tuned key:
 * - the meridian ring and the hoop are concentric shells outside the globe, so where two of them overlap on
 *   screen the outer one is in front on the near side (depth > 0) and behind on the far side;
 * - the stand and the fork lie in the plane x = 0, and the camera looks from +x, so any piece of a ring with
 *   x > 0 is in front of them and any piece with x < 0 behind;
 * - each ring is therefore cut into four arcs by the signs of x and depth, and the pin is put in one of four
 *   slots by the same two signs.
 */
import { G, fitProjection, insetPlan, iso, lineOnTop, pathOf, planOutline, slabOf, type Point3, type Projection, type SolidPaths } from "../lib/iso";

export type V3 = [number, number, number];
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const mul = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k];
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = (a: V3): V3 => {
  const l = Math.hypot(a[0], a[1], a[2]) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};

const RAD = Math.PI / 180;
const TAU = Math.PI * 2;

export const WIDTH = 600;
export const HEIGHT = 440;
const AZIMUTH = -35;
const ELEVATION = 45;
/** Which tine of the fork is nearer the reader: +1 for +y, −1 for −y. */
const NEAR = Math.sin(AZIMUTH * RAD) >= 0 ? 1 : -1;

/** Globe radius. */
export const R = 100;
/** The desk globe's axis is tilted by the obliquity of the ecliptic, toward the reader. */
const TILT = 23.44 * RAD;
/** The globe's north axis, the hoop's line of nodes (ascending node toward +y, the front pivot), and λ = 90°. */
export const AXIS: V3 = [Math.sin(TILT), 0, Math.cos(TILT)];
export const NODE: V3 = [0, 1, 0];
// The kit's screen mapping is a mirror image of a right-handed world, so the eastward basis is taken
// left-handed here; on screen the globe then turns west to east and the continents read the right way round.
export const EAST: V3 = cross(NODE, AXIS);

const MERIDIAN = { rIn: 113, rOut: 119, h: 1.7 };
export const HOOP = { rIn: 124.5, rOut: 131, h: 2 };
const TINE_Y = 137.5;
const TINE_DEPTH = 5.5;
const DIAL_FACE = TINE_Y + TINE_DEPTH + 1.1;
const SOCKET = { r: 7.5, z0: -128.5, z1: -110.4 };

/** Unit vector from the globe's centre for latitude and inertial longitude (degrees from the node). */
export function surface(latDeg: number, lamDeg: number): V3 {
  const f = latDeg * RAD;
  const l = lamDeg * RAD;
  const c = Math.cos(f);
  return add(add(mul(NODE, c * Math.cos(l)), mul(EAST, c * Math.sin(l))), mul(AXIS, Math.sin(f)));
}

/** The orbit's normal for inclination i (ascending node on NODE), and the hoop's in-plane direction at 90°. */
export function hoopFrame(incDeg: number) {
  const i = incDeg * RAD;
  const n = add(mul(AXIS, Math.cos(i)), mul(EAST, -Math.sin(i)));
  const d = add(mul(EAST, Math.cos(i)), mul(AXIS, Math.sin(i)));
  return { o: [0, 0, 0] as V3, a: n, u: NODE, v: d };
}

// ---------------------------------------------------------------- camera

function fitPoints(): Point3[] {
  const points: Point3[] = [];
  const count = 240;
  for (let k = 0; k < count; k++) {
    const z = 1 - (2 * (k + 0.5)) / count;
    const r = Math.sqrt(1 - z * z);
    const a = k * 2.399963;
    points.push([HOOP.rOut * r * Math.cos(a), HOOP.rOut * r * Math.sin(a), HOOP.rOut * z]);
  }
  for (let k = 0; k < 48; k++) {
    const a = (k / 48) * TAU;
    points.push([66 * Math.cos(a), 66 * Math.sin(a), -214]);
  }
  for (const y of [-NEAR * (TINE_Y + TINE_DEPTH), NEAR * (DIAL_FACE + 6.5)]) for (const z of [-140, 9]) for (const x of [-4, 4]) points.push([x, y, z]);
  return points;
}

export const P: Projection = fitProjection(fitPoints(), WIDTH, HEIGHT, { pad: 14, azimuth: AZIMUTH, elevation: ELEVATION });
export const VIEW = G.viewOf(P) as V3;
const at = (p: V3) => iso(p, P);
const depth = (p: V3) => dot(p, VIEW);

// ---------------------------------------------------------------- bands: the hoop and the meridian ring

export type Slot = "xd" | "xD" | "Xd" | "XD";
/** Slot key: x is "x" (< 0) or "X" (> 0); depth is "d" (< 0, far) or "D" (> 0, near). */
const slotOf = (x: number, d: number): Slot => `${x > 0 ? "X" : "x"}${d > 0 ? "D" : "d"}` as Slot;

interface Frame {
  o: V3;
  a: V3;
  u: V3;
  v: V3;
}

interface Arc {
  from: number;
  to: number;
  /** Whether each end is a real end of the band (a cut face to draw) rather than a joint with the next arc. */
  ends: [boolean, boolean];
}

export interface BandArt {
  fill: string;
  shades: string[];
  top: string;
  crease: string;
  outline: string;
  ticks: { minor: string; major: string; zero: string };
}

interface TickSpec {
  /** Angle of the zero mark in the frame, radians. */
  zero: number;
  step: number;
  every: number;
  lengths: [number, number];
}

const STEP = 1.5 * RAD;

/** Splits [0, 2π) at the angles where x and depth change sign, minus a gap, into arcs per slot. */
function arcsBySlot(F: Frame, r: number, gap?: [number, number]): Record<Slot, Arc[]> {
  const roots = (A: number, B: number) => {
    const t = Math.atan2(-A, B);
    return [t, t + Math.PI].map((x) => ((x % TAU) + TAU) % TAU);
  };
  const cuts = [...roots(F.u[0], F.v[0]), ...roots(dot(F.u, VIEW), dot(F.v, VIEW))];
  const round = (c: number) => Math.round(c * 1e9) / 1e9;
  if (gap) cuts.push(gap[0], gap[1]);
  const sorted = [...new Set(cuts.map((c) => Math.round(c * 1e9) / 1e9))].sort((a, b) => a - b);
  const out: Record<Slot, Arc[]> = { xd: [], xD: [], Xd: [], XD: [] };
  for (let k = 0; k < sorted.length; k++) {
    const from = sorted[k];
    const to = k + 1 < sorted.length ? sorted[k + 1] : sorted[0] + TAU;
    const mid = (from + to) / 2;
    const m = ((mid % TAU) + TAU) % TAU;
    if (gap && m > gap[0] && m < gap[1]) continue;
    const p = radial(F, mid);
    const startsGap = gap ? Math.abs(from - round(gap[1])) < 1e-8 : false;
    const endsGap = gap ? Math.abs(round(((to % TAU) + TAU) % TAU) - round(gap[0])) < 1e-8 : false;
    out[slotOf(p[0] * r, depth(p))].push({ from, to, ends: [startsGap, endsGap] });
  }
  return out;
}

function radial(F: Frame, t: number): V3 {
  return add(mul(F.u, Math.cos(t)), mul(F.v, Math.sin(t)));
}

function pointOn(F: Frame, r: number, s: number, t: number): V3 {
  return add(add(F.o, mul(F.a, s)), mul(radial(F, t), r));
}

const tone = (normal: V3) => G.toneOf(normal, P) as number;

/** One arc set of a band of rectangular section (radii rIn..rOut, thickness 2h along the frame's axis). */
function bandArt(F: Frame, rIn: number, rOut: number, h: number, arcs: Arc[], ticks?: TickSpec): BandArt {
  const buckets: string[][] = [[], [], [], [], []];
  const fills: string[] = [];
  const outline: string[] = [];
  const crease: string[] = [];
  const tick = { minor: [] as string[], major: [] as string[], zero: [] as string[] };
  const faceSign = dot(F.a, VIEW) >= 0 ? 1 : -1;
  const faceTone = tone(mul(F.a, faceSign));

  const emit = (points: V3[], key: number) => {
    const d = pathOf(points.map(at), true);
    buckets[key].push(d);
    fills.push(d);
  };

  for (const arc of arcs) {
    const n = Math.max(1, Math.ceil((arc.to - arc.from) / STEP));
    const ts = Array.from({ length: n + 1 }, (_, k) => arc.from + ((arc.to - arc.from) * k) / n);
    // Faces: outer, inner (cylinders), and the two flat faces.
    const faces = [
      { r0: rOut, s0: -h, r1: rOut, s1: h, normal: (t: number) => radial(F, t) },
      { r0: rIn, s0: h, r1: rIn, s1: -h, normal: (t: number) => mul(radial(F, t), -1) },
      { r0: rIn, s0: h, r1: rOut, s1: h, normal: () => F.a },
      { r0: rOut, s0: -h, r1: rIn, s1: -h, normal: () => mul(F.a, -1) },
    ];
    const seen = faces.map((face) => ts.slice(0, -1).map((t, k) => dot(face.normal((t + ts[k + 1]) / 2), VIEW) > 1e-6));
    faces.forEach((face, f) => {
      let k = 0;
      while (k < n) {
        if (!seen[f][k]) {
          k++;
          continue;
        }
        const key = tone(face.normal((ts[k] + ts[k + 1]) / 2));
        let j = k;
        while (j + 1 < n && seen[f][j + 1] && tone(face.normal((ts[j + 1] + ts[j + 2]) / 2)) === key) j++;
        const span = ts.slice(k, j + 2);
        emit([...span.map((t) => pointOn(F, face.r0, face.s0, t)), ...span.reverse().map((t) => pointOn(F, face.r1, face.s1, t))], key);
        k = j + 1;
      }
    });
    // Edges: the four corner circles, drawn as outline where one neighbouring face shows and as a crease where both do.
    const corners: [number, number, number, number][] = [
      [rOut, h, 0, 2],
      [rOut, -h, 0, 3],
      [rIn, h, 1, 2],
      [rIn, -h, 1, 3],
    ];
    for (const [r, s, fa, fb] of corners) {
      let k = 0;
      while (k < n) {
        const state = Number(seen[fa][k]) + Number(seen[fb][k]);
        let j = k;
        while (j + 1 < n && Number(seen[fa][j + 1]) + Number(seen[fb][j + 1]) === state) j++;
        if (state) (state === 2 ? crease : outline).push(pathOf(ts.slice(k, j + 2).map((t) => at(pointOn(F, r, s, t)))));
        k = j + 1;
      }
    }
    // Cut faces where the band really ends (into the socket).
    arc.ends.forEach((real, e) => {
      if (!real) return;
      const t = e === 0 ? arc.from : arc.to;
      const along = add(mul(F.u, -Math.sin(t)), mul(F.v, Math.cos(t)));
      const normal = e === 0 ? mul(along, -1) : along;
      const quad = [pointOn(F, rIn, -h, t), pointOn(F, rOut, -h, t), pointOn(F, rOut, h, t), pointOn(F, rIn, h, t)];
      if (dot(normal, VIEW) > 1e-6) emit(quad, tone(normal));
      outline.push(pathOf(quad.map(at), true));
    });
    // Ticks on the visible flat face, rooted on its outer edge.
    if (ticks) {
      const s = faceSign * h;
      const first = Math.ceil((arc.from - ticks.zero) / ticks.step - 1e-9);
      const last = Math.ceil((arc.to - ticks.zero) / ticks.step - 1e-9) - 1;
      for (let k = first; k <= last; k++) {
        const t = ticks.zero + k * ticks.step;
        const index = ((k % Math.round(TAU / ticks.step)) + Math.round(TAU / ticks.step)) % Math.round(TAU / ticks.step);
        const major = index % ticks.every === 0;
        const length = major ? ticks.lengths[1] : ticks.lengths[0];
        const d = pathOf([at(pointOn(F, rOut, s, t)), at(pointOn(F, rOut - length, s, t))]);
        (index === 0 ? tick.zero : major ? tick.major : tick.minor).push(d);
      }
    }
  }
  void faceTone;
  return {
    fill: fills.join(""),
    shades: buckets.slice(0, 4).map((list) => list.join("")),
    top: buckets[4].join(""),
    crease: crease.join(""),
    outline: outline.join(""),
    ticks: { minor: tick.minor.join(""), major: tick.major.join(""), zero: tick.zero.join("") },
  };
}

/** The meridian ring, in the plane y = 0, cut where it passes through the socket at the bottom. */
const MERIDIAN_FRAME: Frame = { o: [0, 0, 0], a: [0, 1, 0], u: [0, 0, 1], v: [1, 0, 0] };
const SOCKET_GAP = Math.asin(Math.sqrt(SOCKET.r ** 2 - MERIDIAN.h ** 2) / ((MERIDIAN.rIn + MERIDIAN.rOut) / 2));

function meridianArt(): Record<Slot, BandArt> {
  const arcs = arcsBySlot(MERIDIAN_FRAME, MERIDIAN.rOut, [Math.PI - SOCKET_GAP, Math.PI + SOCKET_GAP]);
  // Degrees of latitude engraved from the equator, every 5° with a longer mark every 15°.
  const equator = Math.atan2(dot(EAST, MERIDIAN_FRAME.v), dot(EAST, MERIDIAN_FRAME.u));
  const ticks: TickSpec = { zero: equator, step: 5 * RAD, every: 3, lengths: [1.6, 2.8] };
  const out = {} as Record<Slot, BandArt>;
  for (const slot of Object.keys(arcs) as Slot[]) out[slot] = bandArt(MERIDIAN_FRAME, MERIDIAN.rIn, MERIDIAN.rOut, MERIDIAN.h, arcs[slot], ticks);
  return out;
}
export const MERIDIAN_ART = meridianArt();

/** The hoop at inclination i: four arc sets with a degree scale from the ascending node. */
export function hoopArt(incDeg: number): Record<Slot, BandArt> {
  const F = hoopFrame(incDeg);
  const arcs = arcsBySlot(F, HOOP.rOut);
  const ticks: TickSpec = { zero: 0, step: 5 * RAD, every: 6, lengths: [2, 3.6] };
  const out = {} as Record<Slot, BandArt>;
  for (const slot of Object.keys(arcs) as Slot[]) out[slot] = bandArt(F, HOOP.rIn, HOOP.rOut, HOOP.h, arcs[slot], ticks);
  return out;
}

// ---------------------------------------------------------------- the stand

const Z_AXIS = G.frameOf([0, 0, 0], [0, 0, 1], [1, 0, 0], [0, 1, 0]);
/** Along y toward the near tine, and toward the far one. */
const NEAR_AXIS = G.frameOf([0, 0, 0], [0, NEAR, 0], [0, 0, 1], [1, 0, 0]);
const FAR_AXIS = G.frameOf([0, 0, 0], [0, -NEAR, 0], [0, 0, 1], [1, 0, 0]);
const barPlan = (side: number) => ({ x: -4, y: side > 0 ? 10 : -TINE_Y - TINE_DEPTH, w: 8, d: TINE_Y + TINE_DEPTH - 10, r: 1.2 });
const tinePlan = (side: number) => ({ x: -3.5, y: side > 0 ? TINE_Y : -TINE_Y - TINE_DEPTH, w: 7, d: TINE_DEPTH, r: 1 });
const solid = (profile: number[][], F = Z_AXIS, options = {}) => G.solidOf(profile, F, P, options) as SolidPaths;
const disc = (s0: number, s1: number, r: number, F = Z_AXIS) => G.disc(s0, s1, r, F, P) as SolidPaths;

const PLATE = { x: 27, y: -30, w: 11, d: 15, r: 1.2 };

const ogee = (z: number) => {
  // The cove of the turned base: r from 66 at z = −203 in to 53.5 at z = −193, a quarter of a sine.
  const x = Math.min(1, Math.max(0, (z + 203) / 10));
  return 53.5 + 12.5 * Math.cos((x * Math.PI) / 2);
};

export const STAND = {
  halo: (G.disc(-214, -212, 64, Z_AXIS, P) as SolidPaths).fill,
  felt: disc(-214, -211.6, 62),
  base: solid([[-211.6, 63.2], [-210.4, 66], [-203, 66], ...Array.from({ length: 9 }, (_, k) => [-203 + (k + 1) * 1.1, ogee(-203 + (k + 1) * 1.1), 1]), [-192.6, 53.5], [-192, 53]]),
  baseBead: G.arcOf(Z_AXIS, -206.5, 66, P) as string,
  /** Two turned grooves on the top of the base. */
  baseGrooves: [44, 47.5].map((r) => G.circleOf(Z_AXIS, -192, r, P) as string).join(""),
  /** The maker's plate on the base, with its lines of engraving and two screws. */
  plate: slabOf(PLATE, -192, 0.8, P, 3, 0.4),
  plateLines: {
    groove: planOutline(insetPlan(PLATE, 1.2), -191.2, P, 3),
    rules: [
      [3.4, 10.4],
      [5.4, 9.2],
      [7.4, 10.4],
    ].map(([dx, len]) => lineOnTop([PLATE.x + dx, PLATE.y + 2.6], [PLATE.x + dx, PLATE.y + 2.6 + len], -191.2, P)).join(""),
  },
  plateScrews: [at([PLATE.x + 2, PLATE.y + PLATE.d / 2, -191.2]), at([PLATE.x + PLATE.w - 2, PLATE.y + PLATE.d / 2, -191.2])],
  collar: disc(-192, -188, 14),
  collarScrews: G.dotsOf(Z_AXIS, -188, 10.6, 4, P, { all: true, phase: Math.PI / 4 }) as [number, number][],
  columnLow: solid(
    [
      [-188, 8.6],
      [-185.5, 8.6],
      [-185.5, 7],
      [-183, 7.4, 1],
      [-178, 9.6, 1],
      [-172, 10.4, 1],
      [-166, 9.2, 1],
      [-161, 6.8, 1],
      [-157.5, 6.2],
      [-157.5, 7.8],
      [-151, 7.8],
    ],
    Z_AXIS,
  ),
  block: slabOf({ x: -9, y: -10, w: 18, d: 20, r: 2 }, -151, 14, P, 4, 0.6),
  blockScrews: [at([9, -5, -144]), at([9, 5, -144])],
  barFar: slabOf(barPlan(-NEAR), -148, 8, P, 3, 0.5),
  barNear: slabOf(barPlan(NEAR), -148, 8, P, 3, 0.5),
  columnHigh: solid([
    [-137, 5.6],
    [-134.5, 5.6],
    [-134.5, 7],
    [-131.5, 7],
    [-131.5, 5.6],
    [-128.5, 5.6],
  ]),
  socket: disc(SOCKET.z0, SOCKET.z1, SOCKET.r),
  socketSeam: G.arcOf(Z_AXIS, SOCKET.z0 + 3, SOCKET.r, P) as string,
  socketScrew: at([SOCKET.r, 0, SOCKET.z0 + 8]),
  tineFar: slabOf(tinePlan(-NEAR), -140, 149, P, 3, 0.5),
  tineNear: slabOf(tinePlan(NEAR), -140, 149, P, 3, 0.5),
  tineScrews: [at([3.5, -NEAR * (TINE_Y + TINE_DEPTH / 2), -134]), at([3.5, NEAR * (TINE_Y + TINE_DEPTH / 2), -134])],
  pinFar: disc(HOOP.rOut, TINE_Y, 1.9, FAR_AXIS),
  washerFar: disc(TINE_Y - 1.4, TINE_Y, 3.6, FAR_AXIS),
  pinNear: disc(HOOP.rOut, TINE_Y, 1.9, NEAR_AXIS),
  washerNear: disc(TINE_Y - 1.4, TINE_Y, 3.6, NEAR_AXIS),
  dial: disc(TINE_Y + TINE_DEPTH, DIAL_FACE, 14, NEAR_AXIS),
  hub: disc(DIAL_FACE, DIAL_FACE + 1.2, 3.8, NEAR_AXIS),
  knob: disc(DIAL_FACE + 1.2, DIAL_FACE + 4.6, 4.4, NEAR_AXIS),
  knurl: (G.ribsOf as (...args: unknown[]) => unknown)(NEAR_AXIS, DIAL_FACE + 1.2, DIAL_FACE + 4.6, 4.4, 24, P, { fade: [0.1, 0.55] }) as { d: string; alpha: number }[],
};

/** Engraved degrees on the dial plate, from the equator toward the pole: every 5°, longer every 30°. */
const dialDir = (deg: number): V3 => add(mul(EAST, Math.cos(deg * RAD)), mul(AXIS, Math.sin(deg * RAD)));
const onDial = (deg: number, r: number): V3 => add([0, NEAR * DIAL_FACE, 0], mul(dialDir(deg), r));
export const DIAL_TICKS = (() => {
  const minor: string[] = [];
  const major: string[] = [];
  const zero: string[] = [];
  for (let deg = 0; deg <= 180; deg += 5) {
    const big = deg % 30 === 0;
    const d = pathOf([at(onDial(deg, 14)), at(onDial(deg, big ? 10.8 : 12.2))]);
    (deg === 0 ? zero : big ? major : minor).push(d);
  }
  return { minor: minor.join(""), major: major.join(""), zero: zero.join("") };
})();

/** The pointer on the hoop's pivot shaft, reading the inclination on the dial. */
export const dialPointer = (incDeg: number) => pathOf([at(onDial(incDeg, 3.8)), at(onDial(incDeg, 13.2))]);

// ---------------------------------------------------------------- the globe's poles

function axle(sign: 1 | -1) {
  const F = G.frameAlong([0, 0, 0], mul(AXIS, sign)) as Frame;
  return {
    cap: disc(R - 0.2, R + 0.8, 3.8, F),
    stub: disc(R + 0.8, MERIDIAN.rIn, 1.5, F),
    nut: disc(MERIDIAN.rOut, MERIDIAN.rOut + 2.7, 3.1, F),
  };
}
export const NORTH = axle(1);
export const SOUTH = axle(-1);

// ---------------------------------------------------------------- lines on the globe

/** The visible runs of a polyline on the sphere (unit vectors), each ending exactly on the limb. */
function onSphere(units: V3[], closed = false, r = R): string {
  const list = closed ? [...units, units[0]] : units;
  const runs: [number, number][][] = [];
  let run: [number, number][] = [];
  const limb = (a: V3, b: V3) => {
    const fa = dot(a, VIEW);
    const fb = dot(b, VIEW);
    const t = fa / (fa - fb);
    const p = add(mul(a, 1 - t), mul(b, t));
    return unit(add(p, mul(VIEW, -dot(p, VIEW))));
  };
  for (let k = 0; k < list.length; k++) {
    const p = list[k];
    const seen = dot(p, VIEW) > 0;
    const before = k > 0 ? list[k - 1] : null;
    const was = before ? dot(before, VIEW) > 0 : false;
    if (seen) {
      if (before && !was) run.push(at(mul(limb(before, p), r)));
      run.push(at(mul(p, r)));
    } else if (before && was) {
      run.push(at(mul(limb(before, p), r)));
      runs.push(run);
      run = [];
    }
  }
  if (run.length) runs.push(run);
  if (closed && runs.length > 1 && dot(list[0], VIEW) > 0) {
    // Join the run that wraps round the seam of a closed line.
    const last = runs.pop()!;
    runs[0] = [...last, ...runs[0].slice(1)];
  }
  return runs.filter((r) => r.length > 1).map((r) => pathOf(r)).join("");
}

/** Parallels every 15° and the equator: they do not change as the globe turns. */
export const PARALLELS = (() => {
  const lines: string[] = [];
  for (const lat of [-75, -60, -45, -30, -15, 15, 30, 45, 60, 75]) lines.push(onSphere(Array.from({ length: 144 }, (_, k) => surface(lat, k * 2.5)), true));
  return { lines: lines.join(""), equator: onSphere(Array.from({ length: 144 }, (_, k) => surface(0, k * 2.5)), true) };
})();

/** The launch site's own parallel: the path the pin travels once a day. */
export const trackOf = (latDeg: number) => onSphere(Array.from({ length: 180 }, (_, k) => surface(latDeg, k * 2)), true);

/** Meridians every 15° of longitude, for the globe turned by `turn` degrees. */
export function meridiansAt(turn: number) {
  const lines: string[] = [];
  for (let lon = 0; lon < 360; lon += 15) lines.push(onSphere(Array.from({ length: 61 }, (_, k) => surface(-90 + k * 3, lon + turn))));
  return lines.join("");
}

/** A few coastlines, very simplified, as [longitude, latitude] rings. */
const COASTS: [number, number][][] = [
  // North America
  [[-166, 62], [-162, 67], [-156, 71], [-140, 70], [-128, 70], [-115, 68], [-95, 69], [-82, 68], [-78, 62], [-64, 59], [-56, 52], [-60, 47], [-66, 44], [-70, 42], [-74, 40], [-76, 37], [-76, 35], [-81, 31], [-80, 27], [-80, 25], [-82, 27], [-83, 29], [-85, 30], [-89, 30], [-94, 29], [-97, 27], [-97, 22], [-95, 19], [-91, 19], [-90, 21], [-87, 21], [-88, 16], [-84, 15], [-83, 10], [-79, 9], [-78, 7], [-80, 7], [-83, 8], [-86, 12], [-92, 15], [-96, 16], [-105, 20], [-106, 23], [-109, 26], [-112, 29], [-114, 31], [-113, 29], [-111, 25], [-110, 23], [-112, 25], [-115, 28], [-117, 33], [-121, 35], [-124, 40], [-124, 46], [-123, 49], [-128, 51], [-133, 56], [-138, 59], [-146, 61], [-152, 59], [-158, 57], [-162, 55], [-158, 58], [-162, 59]],
  // Greenland
  [[-52, 60], [-44, 60], [-40, 65], [-22, 70], [-19, 75], [-20, 80], [-35, 83], [-60, 82], [-70, 78], [-60, 75], [-55, 70], [-53, 66]],
  // South America
  [[-78, 7], [-76, 9], [-72, 12], [-66, 11], [-60, 9], [-52, 5], [-50, 0], [-44, -2], [-35, -6], [-37, -12], [-39, -17], [-41, -22], [-48, -26], [-51, -31], [-57, -36], [-62, -39], [-65, -42], [-66, -47], [-69, -51], [-69, -55], [-74, -52], [-75, -46], [-73, -38], [-71, -30], [-70, -20], [-76, -14], [-80, -6], [-81, -3], [-80, 1], [-78, 3]],
  // Africa
  [[-17, 15], [-17, 21], [-16, 24], [-13, 27], [-10, 30], [-6, 35], [3, 37], [10, 37], [11, 34], [15, 32], [20, 31], [25, 32], [32, 31], [34, 28], [38, 20], [43, 12], [51, 12], [50, 8], [46, 2], [42, -2], [40, -10], [41, -15], [35, -22], [33, -27], [27, -34], [20, -35], [18, -32], [15, -27], [12, -18], [13, -10], [12, -5], [9, 0], [9, 4], [5, 5], [-4, 5], [-8, 4], [-12, 7], [-15, 11]],
  // Eurasia
  [[-9, 37], [-9, 43], [-2, 44], [-1, 46], [-4, 48], [1, 50], [4, 52], [8, 54], [9, 57], [11, 56], [12, 54], [19, 55], [21, 57], [24, 59], [22, 61], [21, 64], [24, 66], [20, 69], [16, 69], [12, 66], [7, 63], [5, 61], [6, 58], [11, 59], [15, 56], [18, 60], [26, 65], [30, 70], [41, 67], [44, 68], [55, 69], [66, 70], [74, 73], [80, 73], [88, 76], [100, 77], [113, 74], [128, 72], [140, 72], [152, 71], [162, 70], [175, 67], [178, 65], [172, 63], [162, 61], [160, 57], [157, 51], [162, 57], [163, 61], [155, 59], [143, 59], [137, 54], [141, 51], [140, 47], [135, 43], [131, 43], [129, 40], [128, 35], [126, 37], [125, 39], [121, 40], [122, 37], [119, 35], [121, 32], [122, 30], [120, 26], [117, 23], [111, 21], [108, 21], [106, 18], [109, 15], [109, 12], [105, 9], [103, 10], [100, 13], [99, 9], [101, 6], [103, 2], [104, 1], [101, 3], [98, 8], [98, 14], [94, 17], [92, 22], [88, 22], [86, 20], [80, 15], [80, 10], [77, 8], [73, 16], [72, 21], [69, 22], [67, 25], [62, 25], [57, 25], [56, 27], [52, 28], [48, 30], [50, 26], [52, 24], [56, 26], [57, 23], [59, 22], [55, 17], [52, 16], [45, 13], [42, 16], [39, 21], [35, 28], [34, 31], [35, 34], [36, 36], [30, 36], [27, 37], [26, 40], [24, 38], [22, 37], [21, 39], [19, 42], [16, 43], [13, 45], [12, 44], [16, 41], [18, 40], [16, 38], [12, 41], [9, 44], [5, 43], [3, 42], [0, 39], [-1, 37], [-5, 36]],
  // Australia
  [[114, -22], [116, -20], [122, -18], [126, -14], [130, -12], [136, -12], [137, -15], [140, -17], [142, -11], [144, -14], [146, -19], [150, -23], [153, -26], [153, -30], [150, -37], [146, -39], [141, -38], [138, -35], [135, -35], [131, -31], [124, -33], [118, -35], [115, -34], [114, -28]],
  // Great Britain
  [[-5, 50], [1, 51], [2, 53], [-1, 55], [-2, 57], [-3, 59], [-6, 58], [-5, 56], [-3, 55], [-3, 54], [-5, 52]],
  // Japan
  [[130, 31], [132, 34], [135, 34], [140, 35], [141, 38], [142, 42], [145, 44], [141, 45], [140, 42], [139, 38], [136, 37], [133, 35]],
  // Madagascar
  [[44, -24], [47, -25], [50, -16], [49, -12], [47, -15], [44, -17]],
];

/** Each coast densified to steps of at most 3° so it follows the sphere. */
const COAST_POINTS: [number, number][][] = COASTS.map((ring) => {
  const out: [number, number][] = [];
  ring.forEach((a, k) => {
    const b = ring[(k + 1) % ring.length];
    const n = Math.max(1, Math.ceil(Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1])) / 3));
    for (let j = 0; j < n; j++) out.push([a[0] + ((b[0] - a[0]) * j) / n, a[1] + ((b[1] - a[1]) * j) / n]);
  });
  return out;
});

export function coastsAt(turn: number) {
  return COAST_POINTS.map((ring) => onSphere(ring.map(([lon, lat]) => surface(lat, lon + turn)), true)).join("");
}

// ---------------------------------------------------------------- the pin

export interface PinArt {
  slot: Slot;
  needle: string;
  head: SolidPaths;
  flag: string;
}

export function pinAt(latDeg: number, lamDeg: number): PinArt {
  const s = surface(latDeg, lamDeg);
  const l = lamDeg * RAD;
  const east = add(mul(NODE, -Math.sin(l)), mul(EAST, Math.cos(l)));
  const top = mul(s, R + 9);
  const flag = [mul(s, R + 8.6), add(mul(s, R + 6.4), mul(east, 7.2)), mul(s, R + 4.2)];
  return {
    slot: slotOf(s[0], depth(s)),
    needle: pathOf([at(mul(s, R)), at(top)]),
    head: G.sphereOf(mul(s, R + 9.3), 2.4, P) as SolidPaths,
    flag: pathOf(flag.map(at), true),
  };
}

/** The globe itself. */
export const GLOBE = G.sphereOf([0, 0, 0], R, P, { steps: 160 }) as SolidPaths;
