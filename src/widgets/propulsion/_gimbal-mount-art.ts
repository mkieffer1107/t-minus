/**
 * The drawing for propulsion/gimbal-mount: the aft end of the test rocket on a stand, its engine hanging
 * from a two-axis gimbal, two actuators and two feed lines with bellows. Pure functions, no DOM.
 *
 * World units are drawing units (z up, the gimbal center at the origin); see _gimbal-mount-model.ts for the
 * scale. Static parts are built once at module load; `movingItems(pitch, yaw)` rebuilds the parts that swing.
 * Every item is an SVG string with a painter's key: the scene is the static back layer, then the middle
 * items (static and moving) sorted by key, then the static front layer.
 */
import {
  corners,
  cylinder,
  depthOf,
  dotsSvg,
  extrude,
  fitProjection,
  insetPlan,
  iso,
  lineOnTop,
  lineSvg,
  pathOf,
  planOutline,
  ring as ringOnTop,
  slabOf,
  solidSvg,
  type Flat,
  type Plan,
  type Point3,
  type SolidPaths,
  type Tone,
} from "../lib/iso/iso-kit";
import * as G from "../lib/iso/lathe.mjs";
import * as TUBE from "../lib/iso/tube.mjs";
import { rotate, rotateCross, type ActuatorMount, type Vec } from "./_gimbal-mount-model";

type Frame = { o: Vec; a: Vec; u: Vec; v: Vec };
export interface Item {
  id: string;
  key: number;
  svg: string;
}

// ---------------------------------------------------------------- layout (drawing units)

const BASE_R = 80; // a round base plate
const Z_BASE = -202;
const Z_FLOOR = -190; // top of the base plate
const Z_DEFLECT = Z_FLOOR + 3; // top of the blast plate
const RING = { z0: 64, z1: 72, rIn: 46, rOut: 72 };
const LEG_R = 66;
const STRUT = { top: 56, topZ: 56, bottom: 24, bottomZ: 24, rod: 2.4, ball: 3.8 };
const BLOCK = { r: 18, z0: 18, z1: 30 };
const CROSS = { drum: 6, arm: 3, lugIn: 12, lugOut: 16, cap: 18.6, capR: 4.8 };
const ENGINE = { plate: [10, 14, 17], flange: [14, 17, 23.5], head: [17, 22, 21], body0: 22, exit: 140 };
const LUG = { s: 46, r: 44 };
const PIVOT_T = 0.3; // where the actuator's upper bracket clamps the strut, from its top
const LINE = { r: 64, pipe: 2.8, bellows: 4.4, fixed: 8, moving: -9, boss: 28 };
/** The plumb line hangs against the protractor's face (journal + plate): in front of it, the slanted view would shift the reading. */
const PLUMB = { journal: 30, plate: 1.4, radius: 21, pinX: 31.4, bob: 26 };

export const EXIT_REACH = ENGINE.exit;

const unit = (a: Vec) => G.unit3(a) as Vec;
const add = (a: Vec, b: Vec) => G.add3(a, b) as Vec;
const sub = (a: Vec, b: Vec) => G.sub3(a, b) as Vec;
const mul = (a: Vec, k: number) => G.mul3(a, k) as Vec;
const cross = (a: Vec, b: Vec) => G.cross3(a, b) as Vec;
/** A right-handed frame on axis `a` with `u` given (made perpendicular). */
function frame(o: Vec, a: Vec, u: Vec): Frame {
  const axis = unit(a);
  const uu = unit(sub(u, mul(axis, G.dot3(u, axis))));
  return { o, a: axis, u: uu, v: cross(axis, uu) };
}
/** Facet counts sized for this drawing: outlines are sampled from the true circle anyway, facets only set the tones. */
const stepsOf = (r: number) => (r < 3 ? 18 : r < 7 ? 26 : r < 15 ? 36 : 56);
const disc = (s0: number, s1: number, r: number, F: Frame, P_: unknown, options: Record<string, unknown> = {}) => G.disc(s0, s1, r, F, P_, { steps: stepsOf(r), ...options });
const vertical = (o: Vec): Frame => ({ o, a: [0, 0, 1], u: [1, 0, 0], v: [0, 1, 0] });

// ---------------------------------------------------------------- the nozzle contour

const CHAMBER = 20;
const THROAT = 10;
const CONV = [56, 72];
const C_BELL = 0.8 / 68;
/** Radius of the chamber, throat and bell at distance s below the gimbal center. */
export function radiusAt(s: number) {
  if (s <= CONV[0]) return CHAMBER;
  if (s <= CONV[1]) return THROAT + 5 * (1 + Math.cos((Math.PI * (s - CONV[0])) / 16));
  const x = s - CONV[1];
  const e = Math.exp(-x / 3);
  return THROAT + 0.55 * (x - (C_BELL * x * x) / 2 - (-3 * e + 3 * C_BELL * x * e + 9 * C_BELL * e + 3 - 9 * C_BELL));
}
export function slopeAt(s: number) {
  if (s <= CONV[0]) return 0;
  if (s <= CONV[1]) return ((-5 * Math.PI) / 16) * Math.sin((Math.PI * (s - CONV[0])) / 16);
  const x = s - CONV[1];
  return 0.55 * (1 - Math.exp(-x / 3)) * (1 - C_BELL * x);
}
const BODY_KNOTS: number[] = [ENGINE.body0, 40, 56, 60, 64, 68, 72, 74, 77, 81, 86, 92, 100, 110, 120, 130, ENGINE.exit];
const BODY_PROFILE = BODY_KNOTS.map((s) => [s, radiusAt(s), 1]);

// ---------------------------------------------------------------- projection

const WIDTH = 600;
const FIT_POINTS: Point3[] = [
  ...Array.from({ length: 32 }, (_, i) => {
    const t = (i / 32) * Math.PI * 2;
    return [[BASE_R * Math.cos(t), BASE_R * Math.sin(t), Z_BASE - 6] as Point3, [BASE_R * Math.cos(t), BASE_R * Math.sin(t), Z_FLOOR] as Point3];
  }).flat(),
  ...Array.from({ length: 16 }, (_, i) => {
    const t = (i / 16) * Math.PI * 2;
    return [RING.rOut * Math.cos(t), RING.rOut * Math.sin(t), RING.z1] as Point3;
  }),
];
const unitP = fitProjection(FIT_POINTS, 1000, 1000, { pad: 0 });
const span = (() => {
  const flat = FIT_POINTS.map((p) => iso(p, unitP));
  const xs = flat.map((f) => f[0]);
  const ys = flat.map((f) => f[1]);
  return [Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)];
})();
const PAD = 22;
export const HEIGHT = Math.round(((WIDTH - 2 * PAD) * span[1]) / span[0] + 2 * PAD);
export { WIDTH };
export const P = fitProjection(FIT_POINTS, WIDTH, HEIGHT, { pad: PAD });
const V = G.viewOf(P) as Vec;
const K = G.scaleOf(P) as number;
const depth = (p: Vec) => depthOf(p as Point3, P);
export const at = (p: Vec): Flat => iso(p as Point3, P);

// ---------------------------------------------------------------- SVG helpers

const S = (paths: SolidPaths, tone: Tone = "mid", extra: { inner?: string; crease?: Tone | "none"; halo?: boolean; lit?: boolean } = {}) =>
  solidSvg(paths, { tone, crease: extra.crease ?? "faint", inner: extra.inner, halo: extra.halo, lit: extra.lit });
const L = (d: string, tone: string = "faint", free = false) => (d ? lineSvg(d, { tone: tone as Tone, free }) : "");
const dots = (points: Flat[] | [number, number, number][], tone: Tone = "mid", size = 0.5) => (points.length ? dotsSvg(points as Flat[], { size, tone }) : "");
const facing = (n: Vec) => G.dot3(n, V) > 0.12;

/** A bolt circle on a face whose outward normal is `F.a` at `s`; nothing when the face turns away. */
function bolts(F: Frame, s: number, r: number, count: number, phase = 0, size = 0.45) {
  if (!facing(F.a)) return "";
  return dots(G.dotsOf(F, s, r, count, P, { all: true, phase }) as Flat[], "mid", size);
}

// ---------------------------------------------------------------- static parts

const back: Item[] = [];
const middle: Item[] = [];
const front: Item[] = [];
const put = (list: Item[], id: string, key: number, svg: string) => list.push({ id, key, svg });

// Base: a round plate on four feet, with its groove, screws, label plate, and the blast plate with its target.
/** Radius on the blast plate where the thrust line lands at a gimbal angle of `deg` (the plate is |Z_DEFLECT| below the gimbal). */
export const landingRadius = (deg: number) => -Z_DEFLECT * Math.tan((deg * Math.PI) / 180);
const BLAST_R = 36;
{
  const FZ = vertical([0, 0, 0]);
  let svg = `<path class="iso-halo" d="${cylinder(0, 0, BASE_R, Z_BASE - 6, 18, P, 128).fill}"/>`;
  const feet = [45, 135, 225, 315]
    .map((deg) => [62 * Math.cos((deg * Math.PI) / 180), 62 * Math.sin((deg * Math.PI) / 180)] as [number, number])
    .sort((a, b) => depth([a[0], a[1], 0]) - depth([b[0], b[1], 0]));
  for (const [x, y] of feet) {
    svg += S(cylinder(x, y, 9, Z_BASE - 6, 1.6, P, 32), "lo");
    svg += S(cylinder(x, y, 6.6, Z_BASE - 4.4, 4.4, P, 28), "lo");
  }
  svg += S(cylinder(0, 0, BASE_R, Z_BASE, Z_FLOOR - Z_BASE, P, 128, 1.4), "lo", { inner: L(G.arcOf(FZ, Z_BASE + 4, BASE_R, P), "faint") });
  svg += L(ringOnTop(0, 0, BASE_R - 6, Z_FLOOR, P, 128), "faint");
  for (const deg of [45, 135, 225, 315]) {
    const a = (deg * Math.PI) / 180;
    const [x, y] = [70 * Math.cos(a), 70 * Math.sin(a)];
    svg += L(ringOnTop(x, y, 2.4, Z_FLOOR, P, 18), "lo") + dots([iso([x, y, Z_FLOOR], P)], "mid", 0.55);
  }
  // Label plate near the front edge, clear of the base's screw at 45°, with three rule lines that stand for its text.
  const label: Plan = { x: 27, y: 35.5, w: 26, d: 10, r: 1.2 };
  svg += S(slabOf(label, Z_FLOOR, 0.8, P, 4), "lo");
  svg += L(planOutline(insetPlan(label, 1.4), Z_FLOOR + 0.8, P, 4), "faint");
  const rule = (y: number, x0: number, x1: number) => L(lineOnTop([x0, y], [x1, y], Z_FLOOR + 0.8, P), "lo", true);
  svg += rule(label.y + 3.4, label.x + 4.5, label.x + 21) + rule(label.y + 5.6, label.x + 4.5, label.x + 16) + rule(label.y + 7.8, label.x + 4.5, label.x + 19);
  svg += dots([iso([label.x + 2.3, label.y + 5, Z_FLOOR + 0.8], P), iso([label.x + label.w - 2.3, label.y + 5, Z_FLOOR + 0.8], P)], "mid", 0.45);
  // The blast plate under the nozzle, engraved with a target: cross-hairs and rings where the thrust line lands at 4° and 8°.
  svg += S(cylinder(0, 0, BLAST_R, Z_FLOOR, 3, P, 96, 0.8), "lo");
  const hairs = pathOf([iso([-BLAST_R, 0, Z_DEFLECT], P), iso([BLAST_R, 0, Z_DEFLECT], P)]) + pathOf([iso([0, -BLAST_R, Z_DEFLECT], P), iso([0, BLAST_R, Z_DEFLECT], P)]);
  svg += L(hairs, "faint");
  svg += L(ringOnTop(0, 0, landingRadius(4), Z_DEFLECT, P, 72), "lo") + L(ringOnTop(0, 0, landingRadius(8), Z_DEFLECT, P, 96), "mid");
  svg += dots(Array.from({ length: 12 }, (_, i) => iso([(BLAST_R - 3) * Math.cos(((i + 0.5) / 12) * Math.PI * 2), (BLAST_R - 3) * Math.sin(((i + 0.5) / 12) * Math.PI * 2), Z_DEFLECT], P)), "mid", 0.45);
  put(back, "base", -1e6, svg);
}

// Legs: four square posts at the middle of each side of the base, under the ring.
const LEGS: Vec[] = [
  [LEG_R, 0, 0],
  [0, LEG_R, 0],
  [-LEG_R, 0, 0],
  [0, -LEG_R, 0],
];
for (const [x, y] of LEGS) {
  const foot: Plan = { x: x - 11, y: y - 11, w: 22, d: 22, r: 2 };
  const post: Plan = { x: x - 5, y: y - 5, w: 10, d: 10, r: 1.2 };
  const pad: Plan = { x: x - 6.5, y: y - 6.5, w: 13, d: 13, r: 1.4 };
  let svg = S(slabOf(foot, Z_FLOOR, 2.6, P, 4, 0.5), "lo");
  svg += dots(corners(foot, 3.2).map(([cx, cy]) => iso([cx, cy, Z_FLOOR + 2.6], P)), "mid", 0.5);
  svg += S(slabOf(post, Z_FLOOR + 2.6, RING.z0 - 2 - Z_FLOOR - 2.6, P, 3, 0.5), "mid");
  svg += S(slabOf(pad, RING.z0 - 2, 2, P, 4, 0.4), "mid");
  const front = depth([x, y, 0]) > 0;
  put(front ? middle : back, `leg${x}${y}`, front ? 1e5 + depth([x, y, 0]) : -9e5 + depth([x, y, 0]), svg);
}

// The thrust ring, split where its outline turns (135° and 315°) into a back half and a front half.
function ringHalf(from: number, to: number, front: boolean) {
  const n = 72;
  const arc = (r: number) => Array.from({ length: n + 1 }, (_, i) => {
    const t = ((from + ((to - from) * i) / n) * Math.PI) / 180;
    return [r * Math.cos(t), r * Math.sin(t)] as [number, number];
  });
  const outer = arc(RING.rOut);
  const inner = arc(RING.rIn).reverse();
  const paths = extrude([...outer, ...inner], RING.z0, RING.z1 - RING.z0, P, { convex: false });
  const top = (pts: [number, number][]) => pathOf(pts.map(([x, y]) => iso([x, y, RING.z1], P)));
  const low = (pts: [number, number][]) => pathOf(pts.map(([x, y]) => iso([x, y, RING.z0], P)));
  const rise = (r: number, t: number) => {
    const a = (t * Math.PI) / 180;
    return pathOf([iso([r * Math.cos(a), r * Math.sin(a), RING.z1], P), iso([r * Math.cos(a), r * Math.sin(a), RING.z0], P)]);
  };
  const outline = front ? low(outer) + top(inner) + rise(RING.rOut, from) + rise(RING.rOut, to) : top(outer) + low(inner);
  const crease = front ? top(outer) : top(inner);
  const seam = front ? pathOf(outer.map(([x, y]) => iso([x, y, RING.z0 + 3], P))) : "";
  return { ...paths, outline, crease, bevel: undefined, inner: seam };
}
{
  const FZ = vertical([0, 0, 0]);
  const boltsTop = (from: number, to: number) => {
    const pts: Flat[] = [];
    for (let i = 0; i < 48; i++) {
      const t = (i / 48) * 360;
      const inside = from < to ? t >= from && t < to : t >= from || t < to;
      if (!inside) continue;
      const a = (t * Math.PI) / 180;
      pts.push(iso([67 * Math.cos(a), 67 * Math.sin(a), RING.z1], P), iso([51 * Math.cos(a + 0.065), 51 * Math.sin(a + 0.065), RING.z1], P));
    }
    return dots(pts, "mid", 0.5);
  };
  const groove = (from: number, to: number) => {
    const pts: Flat[] = [];
    for (let i = 0; i <= 60; i++) {
      const a = ((from + ((to - from) * i) / 60) * Math.PI) / 180;
      pts.push(iso([59 * Math.cos(a), 59 * Math.sin(a), RING.z1], P));
    }
    return pathOf(pts);
  };
  void FZ;
  const b = ringHalf(135, 315, false);
  put(back, "ring-back", -5e5, S(b, "mid", { inner: L(groove(135, 315), "faint") }) + boltsTop(135, 315));
  const f = ringHalf(-45, 135, true);
  put(front, "ring-front", 2e6, S(f, "mid", { inner: L(f.inner, "faint") + L(groove(-45, 135), "faint") }) + boltsTop(315, 135));
}

// The mount block the struts carry, with the structure's half of the gimbal hanging from it.
{
  const F = vertical([0, 0, BLOCK.z0]);
  const svg =
    S(disc(0, BLOCK.z1 - BLOCK.z0, BLOCK.r, F, P, { bevel: 0 }), "mid", { inner: L(G.arcOf(F, 4, BLOCK.r, P), "faint") }) +
    L(G.circleOf(F, BLOCK.z1 - BLOCK.z0, 11, P), "faint") +
    bolts(F, BLOCK.z1 - BLOCK.z0, 14.5, 8, Math.PI / 8) +
    dots([at([0, 0, BLOCK.z1])], "mid", 0.6);
  put(middle, "block", depth([BLOCK.r * 0.7, BLOCK.r * 0.7, BLOCK.z0]), svg);
}
/** A gimbal lug in its own (u, v) plane: a plate `half` wide from `root` to the bearing axis at v = 0, rounded beyond it. */
function lugPolygon(root: number, half: number) {
  const sg = root > 0 ? -1 : 1;
  const pts: [number, number][] = [
    [-half, root],
    [half, root],
  ];
  for (let i = 0; i <= 16; i++) {
    const t = (i / 16) * Math.PI;
    pts.push([half * Math.cos(t), sg * half * Math.sin(t)]);
  }
  return pts;
}
for (const sx of [1, -1] as const) {
  // Structure lugs hang from the block on the ±x sides; the bearing for the cross's x arms runs through them.
  const F: Frame = { o: [0, 0, 0], a: [1, 0, 0], u: [0, 1, 0], v: [0, 0, 1] };
  const poly = lugPolygon(BLOCK.z0, 5.2);
  const s0 = sx > 0 ? CROSS.lugIn : -CROSS.lugOut;
  const s1 = sx > 0 ? CROSS.lugOut : -CROSS.lugIn;
  let svg = S(G.prismOf(F, poly, s0, s1, P), "mid");
  if (sx > 0) svg += dots([at([CROSS.lugOut, -3, 12]), at([CROSS.lugOut, 3, 12])], "mid", 0.45);
  put(middle, `slug${sx}`, depth([sx * 14, 0, 4]), svg);
}

// Struts: four tubes from the ring to the block, each ending in a ball on a short stem.
interface StrutGeo {
  dir: Vec;
  top: Vec;
  bottom: Vec;
  band: Vec;
}
const STRUTS: StrutGeo[] = [0, 90, 180, 270].map((deg) => {
  const a = (deg * Math.PI) / 180;
  const dir: Vec = [Math.cos(a), Math.sin(a), 0];
  const top: Vec = [STRUT.top * dir[0], STRUT.top * dir[1], STRUT.topZ];
  const bottom: Vec = [STRUT.bottom * dir[0], STRUT.bottom * dir[1], STRUT.bottomZ];
  return { dir, top, bottom, band: add(top, mul(sub(bottom, top), PIVOT_T)) };
});
const rimOn = (r: number, rod: number) => Math.sqrt(r * r - rod * rod);
STRUTS.forEach((st, index) => {
  const axis = unit(sub(st.bottom, st.top));
  const length = G.len3(sub(st.bottom, st.top)) as number;
  const F = frame(st.top, axis, [0, 0, 1]);
  const items: [number, string][] = [];
  // Upper stem from the ring's underside, and its ball.
  const stemTop = vertical(st.top);
  items.push([depth(add(st.top, [0, 0, 4])), S(disc(rimOn(STRUT.ball, 2), RING.z0 - st.top[2], 2, stemTop, P), "mid") + S(G.sphereOf(st.top, STRUT.ball, P), "mid")]);
  // Lower stem from the block's side, and its ball.
  const stemLow = frame(st.bottom, mul(st.dir, -1), [0, 0, 1]);
  items.push([depth(st.bottom) + 0.5, S(disc(rimOn(STRUT.ball, 2), st.bottom[0] * st.dir[0] + st.bottom[1] * st.dir[1] - BLOCK.r, 2, stemLow, P), "mid") + S(G.sphereOf(st.bottom, STRUT.ball, P), "mid")]);
  const r0 = rimOn(STRUT.ball, STRUT.rod);
  const actuated = index < 2;
  const bandAt = PIVOT_T * length;
  if (actuated) {
    items.push([depth(add(st.top, mul(axis, (r0 + bandAt - 2.6) / 2))) + 0.3, S(disc(r0, bandAt - 2.6, STRUT.rod, F, P), "mid")]);
    items.push([depth(add(st.top, mul(axis, (bandAt + 2.6 + length - r0) / 2))) + 0.3, S(disc(bandAt + 2.6, length - r0, STRUT.rod, F, P), "mid")]);
    // The clamp band that carries the actuator's upper clevis.
    const bandSvg = S(disc(bandAt - 2.6, bandAt + 2.6, 4.2, F, P), "mid") + bolts(F, bandAt + 2.6, 3.3, 4, Math.PI / 4, 0.35);
    items.push([depth(st.band) + 0.8, bandSvg]);
  } else {
    items.push([depth(add(st.top, mul(axis, length / 2))) + 0.3, S(disc(r0, length - r0, STRUT.rod, F, P), "mid")]);
  }
  const isFront = depth(st.dir) > -1e-6;
  for (const [k, svg] of items) {
    if (isFront) put(middle, `strut${index}-${k.toFixed(2)}`, k, svg);
    else put(back, `strut${index}-${k.toFixed(2)}`, -8e5 + k, svg);
  }
});

// The actuators' upper pivots: under each clamp band, two cheek plates and a pin.
export const MOUNTS: { name: string; mount: ActuatorMount; pin: Vec; radial: Vec; enginePin: Vec }[] = STRUTS.slice(0, 2).map((st, index) => {
  const upper: Vec = [st.band[0], st.band[1], st.band[2] - 7.6];
  const radial = st.dir;
  const pin: Vec = index === 0 ? [0, 1, 0] : [1, 0, 0];
  return { name: index === 0 ? "yaw" : "pitch", mount: { upper, lower: [radial[0] * LUG.r, radial[1] * LUG.r, -LUG.s] }, pin, radial, enginePin: pin };
});
for (const m of MOUNTS) {
  const U = m.mount.upper;
  const radial = m.radial;
  // Cheek polygon in (radial, z) about the pivot; extruded along the pin axis on both sides of the eye.
  const ring: [number, number][] = [];
  for (let i = 0; i <= 18; i++) {
    const t = Math.PI + (i / 18) * Math.PI;
    ring.push([4.4 * Math.cos(t), 4.4 * Math.sin(t)]);
  }
  ring.push([4.4, 7.4], [-4.4, 7.4]);
  const F: Frame = { o: U, a: m.pin, u: radial, v: [0, 0, 1] };
  for (const side of [-1, 1]) {
    const s0 = side > 0 ? 2.5 : -4.1;
    const s1 = side > 0 ? 4.1 : -2.5;
    const centre = add(U, mul(m.pin, side * 3.3));
    put(middle, `ucheek-${m.name}${side}`, depth(centre) + side * 0.4, S(G.prismOf(F, ring, s0, s1, P), "mid"));
  }
  // The pin, through both cheeks, with a head on the near side and a split pin hole on the far.
  const pinF = frame(U, m.pin, [0, 0, 1]);
  const near = facing(m.pin) ? 1 : -1;
  const pin = S(disc(-5.2, 5.2, 1.3, pinF, P), "hi") + S(disc(near * 4.1, near * 5.4, 2.2, pinF, P), "hi");
  put(middle, `upin-${m.name}`, depth(add(U, mul(m.pin, near * 5))) + 0.6, pin);
}

// The cross's fixed half: the drum, the x arms and their bearing caps, and the journal that carries the protractor.
{
  const FX: Frame = { o: [0, 0, 0], a: [1, 0, 0], u: [0, 1, 0], v: [0, 0, 1] };
  put(middle, "drum", depth([0, 0, 0]) + 0.2, S(disc(-7, 7, CROSS.drum, FX, P), "hi", { inner: L(G.arcOf(FX, -3.5, CROSS.drum, P), "faint") + L(G.arcOf(FX, 3.5, CROSS.drum, P), "faint") }));
  for (const sx of [1, -1]) {
    const a0 = sx > 0 ? 7 : -CROSS.lugIn;
    const a1 = sx > 0 ? CROSS.lugIn : -7;
    put(middle, `xarm${sx}`, depth([sx * 9.5, 0, 0]) + (sx > 0 ? 0.3 : -0.3), S(disc(a0, a1, CROSS.arm, FX, P), "hi"));
    const c0 = sx > 0 ? CROSS.lugOut : -CROSS.cap;
    const c1 = sx > 0 ? CROSS.cap : -CROSS.lugOut;
    let cap = S(disc(c0, c1, CROSS.capR, FX, P), "hi");
    if (sx > 0) cap += bolts(FX, CROSS.cap, 3.4, 4, Math.PI / 4, 0.4);
    put(middle, `xcap${sx}`, depth([sx * 17.5, 0, 0]) + 0.5 * sx, cap);
  }
  put(middle, "journal", depth([24, 0, 0]), S(disc(CROSS.cap, PLUMB.journal, 2, FX, P), "hi", { inner: L(G.arcOf(FX, 24, 2, P), "faint") }));
}

// The plumb bob: a pin at the journal's end, a fine line, and a turned bob.
{
  const FX: Frame = { o: [0, 0, 0], a: [1, 0, 0], u: [0, 1, 0], v: [0, 0, 1] };
  const x0 = PLUMB.journal + PLUMB.plate;
  put(middle, "pin", depth([x0 + 1.5, 0, 0]) + 4, S(disc(x0, x0 + 2.4, 1, FX, P), "hi") + S(disc(x0 + 2.4, x0 + 3.2, 1.8, FX, P), "hi"));
  const top: Vec = [PLUMB.pinX, 0, 0];
  const bobTop: Vec = [PLUMB.pinX, 0, -PLUMB.bob];
  put(middle, "plumb-line", depth([x0 + 1.5, 0, 0]) + 3.5, L(pathOf([at(top), at([PLUMB.pinX, 0, -PLUMB.bob - 1.5])]), "hi"));
  const FB = frame(bobTop, [0, 0, -1], [1, 0, 0]);
  const bob = G.solidOf(
    [
      [0, 0.7],
      [1, 0.7],
      [1, 2.4],
      [2.2, 2.6, 1],
      [4.2, 2.1, 1],
      [6.6, 0.6, 1],
      [7.4, 0.15],
    ],
    FB,
    P,
  );
  put(middle, "bob", depth([x0 + 1.5, 0, 0]) + 3.7, S(bob, "hi", { inner: L(G.arcOf(FB, 1, 2.4, P), "faint") }));
}

// The fixed halves of the two feed lines: a flange under the ring, a straight drop and the bellows' upper collar.
export const LINES = [315, 135].map((deg) => {
  const a = (deg * Math.PI) / 180;
  return { name: deg === 315 ? "fuel" : "oxidizer", e: [Math.cos(a), Math.sin(a), 0] as Vec };
});
for (const line of LINES) {
  const x = LINE.r * line.e[0];
  const y = LINE.r * line.e[1];
  const FZ = vertical([x, y, 0]);
  const route: Vec[] = [
    [x, y, RING.z0 - 2.4],
    [x, y, LINE.fixed + 3],
  ];
  const pieces = TUBE.tubePieces(route, LINE.pipe, P, { maxLength: 18 });
  pieces.forEach((piece, index) => {
    put(middle, `fixed-${line.name}-${index}`, depth(piece.mid as Vec), TUBE.tubeSvg(piece, { tone: "mid" }));
  });
  const flange = S(disc(RING.z0 - 2.4, RING.z0, 5.6, FZ, P), "mid");
  put(middle, `flange-${line.name}`, depth([x, y, RING.z0 - 1]), flange);
  put(middle, `collar-${line.name}`, depth([x, y, LINE.fixed + 1.5]) + 0.5, S(disc(LINE.fixed, LINE.fixed + 3, 5.6, FZ, P), "mid"));
}

// ---------------------------------------------------------------- moving parts

/** The engine's frame: s runs down the thrust axis from the gimbal center. */
function engineFrame(pitch: number, yaw: number): Frame {
  return { o: [0, 0, 0], a: rotate([0, 0, -1], pitch, yaw), u: rotate([0, 1, 0], pitch, yaw), v: rotate([1, 0, 0], pitch, yaw) };
}

function actuator(m: (typeof MOUNTS)[number], pitch: number, yaw: number, out: Item[]) {
  const U = m.mount.upper;
  const Lw = rotate(m.mount.lower, pitch, yaw);
  const len = G.len3(sub(Lw, U)) as number;
  const len0 = G.len3(sub(m.mount.lower, U)) as number;
  const d = unit(sub(Lw, U));
  const F = frame(U, d, cross(d, m.pin));
  const barrel = G.solidOf(
    [
      [3.2, 2.6],
      [6.2, 2.6],
      [6.2, 5.9],
      [9.4, 5.9],
      [9.4, 5.2],
      [47, 5.2],
      [47, 5.9],
      [50.4, 5.9],
      [50.4, 3.8],
      [54, 3.8],
    ],
    F,
    P,
    { steps: 28 },
  );
  const seams = "";
  // Hydraulic ports near each end of the barrel, on its outer side.
  const portDir = unit(sub(m.radial, mul(d, G.dot3(m.radial, d))));
  const port = (s: number) => {
    const o = add(U, mul(d, s));
    const PF = frame(add(o, mul(portDir, 4.6)), portDir, d);
    return S(disc(0, 2.6, 1.7, PF, P), "mid") + L(G.circleOf(PF, 2.6, 0.8, P), "lo");
  };
  const eyeU = S(disc(-2.3, 2.3, 4.2, frame(U, m.pin, d), P), "hi");
  out.push({ id: `${m.name}-eye-u`, key: depth(U) + 0.1, svg: eyeU });
  out.push({ id: `${m.name}-barrel`, key: depth(U) + 0.15, svg: S(barrel, "hi", { inner: seams }) + port(13) + port(43) });
  // The rod, with its scale: a ring every 20 mm (5 drawing units), the zero ring stronger and at the gland when centered.
  const glandS = 54;
  const rodEnd = len - 6.8;
  let scale = "";
  const pitchMm = 20 / 4;
  for (let k = -3; k <= 8; k++) {
    const s = glandS + (len - len0) + k * pitchMm;
    if (s < glandS + 0.15 || s > rodEnd - 1) continue;
    const tone = k === 0 ? "hi" : "lo";
    scale += L(G.arcOf(F, s, 2.4, P), tone);
  }
  out.push({ id: `${m.name}-rod`, key: depth(Lw) + 0.12, svg: S(disc(glandS, rodEnd, 2.4, F, P), "hi", { inner: scale }) });
  out.push({ id: `${m.name}-neck`, key: depth(Lw) + 0.15, svg: S(disc(rodEnd, len - 3.2, 3.2, F, P), "hi") });
  const pinW = rotate(m.enginePin, pitch, yaw);
  out.push({ id: `${m.name}-eye-l`, key: depth(Lw) + 0.1, svg: S(disc(-2.3, 2.3, 4.2, frame(Lw, pinW, d), P), "hi") });
  // Lower clevis: two cheeks from the chamber either side of the eye, and the pin.
  const radialW = rotate(m.radial, pitch, yaw);
  const up = rotate([0, 0, 1], pitch, yaw);
  const CF: Frame = { o: [0, 0, 0], a: pinW, u: radialW, v: up };
  const cheek: [number, number][] = [
    [CHAMBER - 1.2, -LUG.s + 6.5],
    [CHAMBER - 1.2, -LUG.s - 6.5],
  ];
  for (let i = 0; i <= 18; i++) {
    const t = -Math.PI / 2 + (i / 18) * Math.PI;
    cheek.push([LUG.r + 4.4 * Math.cos(t), -LUG.s + 4.4 * Math.sin(t)]);
  }
  for (const side of [-1, 1]) {
    const s0 = side > 0 ? 2.5 : -4.1;
    const s1 = side > 0 ? 4.1 : -2.5;
    const c = add(Lw, mul(pinW, side * 3.3));
    out.push({ id: `${m.name}-lcheek${side}`, key: depth(c) + side * 0.4 - 0.2, svg: S(G.prismOf(CF, cheek, s0, s1, P), "hi") });
  }
  const pinF = frame(Lw, pinW, d);
  const near = facing(pinW) ? 1 : -1;
  out.push({ id: `${m.name}-lpin`, key: depth(add(Lw, mul(pinW, near * 5))) + 0.6, svg: S(disc(-5.2, 5.2, 1.3, pinF, P), "hi") + S(disc(near * 4.1, near * 5.4, 2.2, pinF, P), "hi") });
}

function feedLine(line: (typeof LINES)[number], pitch: number, yaw: number, out: Item[]) {
  const e = line.e;
  const fixedEnd: Vec = [LINE.r * e[0], LINE.r * e[1], LINE.fixed];
  const movingLocal: Vec = [LINE.r * e[0], LINE.r * e[1], LINE.moving];
  const C = rotate(movingLocal, pitch, yaw);
  const down = rotate([0, 0, -1], pitch, yaw);
  // Bellows: a Hermite curve from the fixed collar (leaving straight down) to the engine's collar (along the engine axis).
  const length = G.len3(sub(C, fixedEnd)) as number;
  const m0: Vec = [0, 0, -length];
  const m1 = mul(down, length);
  const pts: Vec[] = [];
  for (let i = 0; i <= 16; i++) {
    const t = i / 16;
    const h00 = 2 * t ** 3 - 3 * t ** 2 + 1;
    const h10 = t ** 3 - 2 * t ** 2 + t;
    const h01 = -2 * t ** 3 + 3 * t ** 2;
    const h11 = t ** 3 - t ** 2;
    pts.push(add(add(mul(fixedEnd, h00), mul(m0, h10)), add(mul(C, h01), mul(m1, h11))));
  }
  const arc = G.pathLength(pts) as number;
  const bellows = TUBE.tubePieces(pts, LINE.bellows, P, { maxLength: 40, rings: { pitch: arc / 13, fade: [0.05, 0.5], tone: "lo", phase: arc / 26 } } as never);
  bellows.forEach((piece, index) => {
    out.push({ id: `bellows-${line.name}-${index}`, key: depth(piece.mid as Vec), svg: TUBE.tubeSvg(piece, { tone: "hi" }) });
  });
  const EF = frame(C, mul(down, -1), rotate([1, 0, 0], pitch, yaw));
  out.push({ id: `mcollar-${line.name}`, key: depth(rotate([LINE.r * e[0], LINE.r * e[1], LINE.moving - 1.5], pitch, yaw)) + 0.5, svg: S(disc(-3, 0, 5.6, EF, P), "hi") });
  // The engine side of the line: down from the collar, then in to the boss on the chamber.
  const local: Vec[] = [
    [LINE.r * e[0], LINE.r * e[1], LINE.moving - 3],
    [LINE.r * e[0], LINE.r * e[1], -LINE.boss],
    [(CHAMBER + 6.4) * e[0], (CHAMBER + 6.4) * e[1], -LINE.boss],
  ];
  const route = G.fillet(local.map((p) => rotate(p, pitch, yaw)), 9, 7);
  TUBE.tubePieces(route, LINE.pipe, P, { maxLength: 16 }).forEach((piece, index) => {
    out.push({ id: `eline-${line.name}-${index}`, key: depth(piece.mid as Vec), svg: TUBE.tubeSvg(piece, { tone: "hi" }) });
  });
  // Boss on the chamber and the line's flange on it.
  const bossO = rotate([0, 0, -LINE.boss], pitch, yaw);
  const eW = rotate(e, pitch, yaw);
  const BF = frame(bossO, eW, rotate([0, 0, 1], pitch, yaw));
  out.push({
    id: `boss-${line.name}`,
    key: depth(add(bossO, mul(eW, CHAMBER + 4))) - 0.5,
    svg: S(disc(CHAMBER - 1, CHAMBER + 4.2, 5, BF, P), "hi") + S(disc(CHAMBER + 4.2, CHAMBER + 6.4, 5.6, BF, P), "hi") + bolts(BF, CHAMBER + 6.4, 4.3, 6),
  });
}

/** Every part that moves with the gimbal, for one pose. */
export function movingItems(pitch: number, yaw: number): Item[] {
  const out: Item[] = [];
  const E = engineFrame(pitch, yaw);
  const pos = (s: number, r = 0, dir: Vec = [0, 0, 0]) => add(mul(E.a, s), mul(dir, r));

  // The thrust line: from the nozzle exit along the thrust axis to the blast plate.
  const exit = pos(ENGINE.exit);
  const t = (Z_DEFLECT - exit[2]) / E.a[2];
  const hit = add(exit, mul(E.a, t));
  out.push({ id: "thrust", key: -1e5, svg: `<g class="gm-thrust">${L(pathOf([at(pos(ENGINE.exit - 30)), at(hit)]), "lit")}<circle class="iso-wire-end gm-thrust-end" cx="${at(hit)[0].toFixed(1)}" cy="${at(hit)[1].toFixed(1)}" r="1.5"/></g>` });

  // Chamber, throat and bell: one smoothly shaded body with two weld seams.
  const slope = (s: number) => slopeAt(s);
  const radius = (s: number) => radiusAt(s);
  const body = G.solidOf(BODY_PROFILE, E, P, { steps: 72, smooth: { slope, radius, rows: 4 } });
  const seams = [40, 56, 96].map((s) => L(G.arcOf(E, s, radiusAt(s), P, { slope: slopeAt(s) }), "faint")).join("");
  const bodyKey = depth(pos(70));
  out.push({ id: "body", key: bodyKey, svg: S(body, "hi", { inner: seams, crease: "lo" }) });
  // Injector head, flange and the mounting plate on top.
  const head = S(disc(ENGINE.head[0], ENGINE.head[1], ENGINE.head[2], E, P), "hi");
  const flange = S(disc(ENGINE.flange[0], ENGINE.flange[1], ENGINE.flange[2], E, P, { bevel: 0 }), "hi") + bolts({ ...E, a: mul(E.a, -1) }, -ENGINE.flange[0], 20.6, 16);
  // bolts() needs the face normal as F.a; the flange's top face points up the axis, at s = flange[0].
  out.push({ id: "head", key: depth(pos(19.5)), svg: head });
  out.push({ id: "flange", key: depth(pos(15.5)), svg: flange });
  const plateF = E;
  const plate = S(disc(ENGINE.plate[0], ENGINE.plate[1], ENGINE.plate[2], plateF, P), "hi") + bolts({ ...E, a: mul(E.a, -1) }, -ENGINE.plate[0], 14.4, 8, Math.PI / 8);
  out.push({ id: "plate", key: depth(pos(12)), svg: plate });

  // The engine's half of the gimbal: lugs rising from the plate at ±y, the cross's y arms and their caps.
  const y = rotate([0, 1, 0], pitch, yaw);
  const x = rotate([1, 0, 0], pitch, yaw);
  const up = rotate([0, 0, 1], pitch, yaw);
  for (const sy of [1, -1]) {
    const F: Frame = { o: [0, 0, 0], a: y, u: x, v: up };
    const ring = lugPolygon(-ENGINE.plate[0], 5.2);
    const s0 = sy > 0 ? CROSS.lugIn : -CROSS.lugOut;
    const s1 = sy > 0 ? CROSS.lugOut : -CROSS.lugIn;
    out.push({ id: `elug${sy}`, key: Math.max(depth(mul(y, sy * 14)) + depth(mul(up, -2)), depth(pos(ENGINE.plate[0])) + 0.5), svg: S(G.prismOf(F, ring, s0, s1, P), "hi") });
    // Arms of the cross along y (they turn with pitch only).
    const yc = rotateCross([0, 1, 0], pitch);
    const FY: Frame = frame([0, 0, 0], yc, [1, 0, 0]);
    const a0 = sy > 0 ? 5.4 : -CROSS.lugIn;
    const a1 = sy > 0 ? CROSS.lugIn : -5.4;
    out.push({ id: `yarm${sy}`, key: depth(mul(yc, sy * 9)) + 0.25 * sy, svg: S(disc(a0, a1, CROSS.arm, FY, P), "hi") });
    const c0 = sy > 0 ? CROSS.lugOut : -CROSS.cap;
    const c1 = sy > 0 ? CROSS.cap : -CROSS.lugOut;
    let cap = S(disc(c0, c1, CROSS.capR, FY, P), "hi");
    const face: Frame = { ...FY, a: mul(yc, sy) };
    cap += bolts(face, CROSS.cap, 3.4, 4, Math.PI / 4, 0.4);
    out.push({ id: `ycap${sy}`, key: depth(mul(yc, sy * 17.5)) + 0.5 * sy, svg: cap });
  }

  // The protractor: a sector plate on the journal's end, turning with the cross; ticks every 2°, longer at 0 and ±10°.
  {
    const FP: Frame = { o: [PLUMB.journal, 0, 0], a: [1, 0, 0], u: rotateCross([0, 1, 0], pitch), v: rotateCross([0, 0, -1], pitch) };
    const sector: [number, number][] = [];
    const span = 21;
    for (let i = 0; i <= 42; i++) {
      const t = ((-span + (2 * span * i) / 42) * Math.PI) / 180;
      sector.push([PLUMB.radius * Math.sin(t), PLUMB.radius * Math.cos(t)]);
    }
    for (let i = 0; i <= 12; i++) {
      const t = Math.PI / 2 + (i / 12) * Math.PI;
      sector.push([4.2 * Math.sin(t), 4.2 * Math.cos(t)]);
    }
    const plate = S(G.prismOf(FP, G.hullOf(sector), 0, PLUMB.plate, P), "mid");
    const face = (u: number, v: number) => at(add(add(FP.o, mul(FP.a, PLUMB.plate)), add(mul(FP.u, u), mul(FP.v, v))));
    let minor = "";
    let major = "";
    let zero = "";
    for (let deg = -18; deg <= 18; deg += 2) {
      const t = (deg * Math.PI) / 180;
      const len = deg === 0 ? 2.2 : deg % 10 === 0 ? 2 : 1.3;
      const d = pathOf([face(PLUMB.radius * Math.sin(t), PLUMB.radius * Math.cos(t)), face((PLUMB.radius - len) * Math.sin(t), (PLUMB.radius - len) * Math.cos(t))]);
      if (deg === 0) zero += d;
      else if (deg % 10 === 0) major += d;
      else minor += d;
    }
    out.push({ id: "protractor", key: depth([PLUMB.journal + 1, 0, -8]) + 2, svg: plate + L(minor, "lo") + L(major, "mid") + L(zero, "hi") });
  }
  for (const m of MOUNTS) actuator(m, pitch, yaw, out);
  for (const line of LINES) feedLine(line, pitch, yaw, out);
  return out;
}

export const BACK = back;
export const MIDDLE = middle;
export const FRONT = front;
export const SCALE = K;
