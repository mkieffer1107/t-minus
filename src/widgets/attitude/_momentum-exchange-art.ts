/**
 * The drawing for attitude/momentum-exchange: a small satellite on a spherical air bearing, on a granite
 * table with a ring of angle marks, a reaction wheel seen through a cut-away in its top deck. Pure functions,
 * no DOM.
 *
 * World units are drawing units (about a centimeter each), z up, the bearing's axis at the origin. Everything
 * on the bearing turns about z with the body angle ψ, so its parts are rebuilt for each ψ (`bodyLayers`);
 * the table, the pedestal and the inside of the cut-away are drawn once. The cut-away is round and centered
 * on the axis, so what is seen through it does not change as the body turns; only the wheel's holes and its
 * index mark move (`wheelMarks`).
 *
 * Painter's order, back to front: table and instruments · parts on the far side of the body (a panel that
 * faces away, with its laser beam) · pedestal, bearing and hose · the body box · the cut-away · parts on the
 * deck, sorted by depth · parts on the near side.
 */
import {
  circleRing,
  cylinder,
  depthOf,
  dotsSvg,
  extrude,
  fitProjection,
  haloOf,
  iso,
  lineSvg,
  onTop,
  pathOf,
  ring as ringOnTop,
  ringSeam,
  roundedPlan,
  radialTicks,
  slabOf,
  solidSvg,
  sideArc,
  knurl,
  type Flat,
  type Plan,
  type Plane,
  type Point3,
  type SolidPaths,
  type Tone,
} from "../lib/iso/iso-kit";
import * as G from "../lib/iso/lathe.mjs";
import * as TUBE from "../lib/iso/tube.mjs";

type Vec = [number, number, number];

// ---------------------------------------------------------------- layout (drawing units)

const TABLE: Plan = { x: -86, y: -86, w: 172, d: 172, r: 6 };
const Z_TABLE = -14; // underside of the granite plate; its top is z = 0
const DIAL = { r: 68, z: 1, ticks: 67.85 };
const PED = { flange: 19, flangeTop: 4, column: 9, collar: 12, collar0: 36, collar1: 39, cup: 16, cupTop: 46, seat: 14 };
const BALL = { r: 13.2, z: 52 };
const STEM = { lower: 7, post: 5.5, upper: 12, z0: 52, z1: 54, z2: 77, z3: 80 };
export const BODY = { half: 34, z0: 80, z1: 114, corner: 3 };
const DECK = BODY.z1;
const BEZEL = { rIn: 19, rOut: 22.5, top: DECK + 0.8 };
const CAVITY = { floor: 98 };
const WHEEL = { r: 15.5, z0: 106, z1: 112, recess: 11.6, web: 110.4, hub: 3.4, hubTop: 112.6, holeR: 1.9, holeAt: 7.6, holes: 6 };
const MOTOR = { r: 7, z0: CAVITY.floor, z1: WHEEL.z0 };
const PANEL = { x0: 41, x1: 69, half: 13, z: 96, t: 1.4 };
export const LASER_R = 60;
const LASER = { r: 1.5, z0: 92.6 };
const HOSE = { angle: -30, r: 1.7, portZ: 14 };
const REG = { s0: 76, s1: 88, half: 6.5, h: 13 };
const TACH = { angle: 135, at: 88, halfS: 11, halfT: 9.5, h: 8, dial: 7.2, dialAt: -2.2 };

// ---------------------------------------------------------------- projection

export const WIDTH = 600;
const FIT_POINTS: Point3[] = [
  [TABLE.x, TABLE.y, Z_TABLE - 6],
  [TABLE.x + TABLE.w, TABLE.y, Z_TABLE - 6],
  [TABLE.x, TABLE.y + TABLE.d, Z_TABLE - 6],
  [TABLE.x + TABLE.w, TABLE.y + TABLE.d, Z_TABLE - 6],
  [TABLE.x, TABLE.y, 0],
  [TABLE.x + TABLE.w, TABLE.y, 0],
  [TABLE.x, TABLE.y + TABLE.d, 0],
  ...Array.from({ length: 24 }, (_, i) => {
    const t = (i / 24) * Math.PI * 2;
    return [PANEL.x1 * Math.cos(t), PANEL.x1 * Math.sin(t), PANEL.z + 2] as Point3;
  }),
  ...Array.from({ length: 24 }, (_, i) => {
    const t = (i / 24) * Math.PI * 2;
    return [36 * Math.cos(t), 36 * Math.sin(t), DECK + 20] as Point3;
  }),
];
const unitP = fitProjection(FIT_POINTS, 1000, 1000, { pad: 0 });
const span = (() => {
  const flat = FIT_POINTS.map((p) => iso(p, unitP));
  const xs = flat.map((f) => f[0]);
  const ys = flat.map((f) => f[1]);
  return [Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)];
})();
const PAD = 16;
export const HEIGHT = Math.round(((WIDTH - 2 * PAD) * span[1]) / span[0] + 2 * PAD);
export const P = fitProjection(FIT_POINTS, WIDTH, HEIGHT, { pad: PAD });
const V = G.viewOf(P) as Vec;
const K = G.scaleOf(P) as number;
const depth = (p: Vec) => depthOf(p as Point3, P);
export const at = (p: Vec): Flat => iso(p as Point3, P);
/** The horizontal direction that points at the viewer. */
const TOWARD: Plane = [V[0] / Math.hypot(V[0], V[1]), V[1] / Math.hypot(V[0], V[1])];

// ---------------------------------------------------------------- SVG helpers

const S = (paths: SolidPaths, tone: Tone = "mid", extra: { inner?: string; crease?: Tone | "none"; lit?: boolean; id?: string } = {}) => {
  const svg = solidSvg(paths, { tone, crease: extra.crease ?? "faint", inner: extra.inner, lit: extra.lit });
  return extra.id ? svg.replace("<g ", `<g id="${extra.id}" `) : svg;
};
const L = (d: string, tone: Tone | "lit" = "faint", free = false) => (d ? lineSvg(d, { tone, free }) : "");
const dots = (points: Flat[], tone: Tone = "mid", size = 0.5) => (points.length ? dotsSvg(points, { size, tone }) : "");
const fillPath = (d: string, shade: 0 | 1 | 2 | 3 | "top" | "paper") =>
  shade === "top" ? `<path class="iso-top" d="${d}"/>` : shade === "paper" ? `<path class="iso-fill" d="${d}"/>` : `<path class="iso-shade" data-shade="${shade}" d="${d}"/>`;
/** A horizontal circle as a closed screen path. */
const ellipse = (cx: number, cy: number, r: number, z: number, steps = 72) => pathOf(circleRing(cx, cy, r, steps).map(([x, y]) => at([x, y, z])), true);
const vertical = (o: Vec) => ({ o, a: [0, 0, 1] as Vec, u: [1, 0, 0] as Vec, v: [0, 1, 0] as Vec });
const frameAlong = (o: Vec, a: Vec) => G.frameAlong(o, a) as { o: Vec; a: Vec; u: Vec; v: Vec };
const stepsOf = (r: number) => G.stepsFor(r, 14, 72, K) as number;

/** Rotate a floor point by ψ about the axis. */
const turn = ([x, y]: Plane, c: number, s: number): Plane => [x * c - y * s, x * s + y * c];
/** A floor outline rotated by ψ. */
const turned = (ring: Plane[], c: number, s: number) => ring.map((p) => turn(p, c, s));
/** A box in body coordinates, turned with the body. */
const boxOf = (plan: Plan, z: number, h: number, c: number, s: number, steps = 3, bevel = 0) =>
  extrude(turned(roundedPlan(plan, steps), c, s), z, h, P, { bevel });
/** A vertical cylinder in body coordinates. */
const postOf = (x: number, y: number, r: number, z: number, h: number, c: number, s: number, bevel = 0) => {
  const [wx, wy] = turn([x, y], c, s);
  return cylinder(wx, wy, r, z, h, P, stepsOf(r), bevel);
};
/**
 * Parts whose shape does not change as the body turns (anything round about a vertical axis) are built once
 * at the axis and moved to their place with a translate.
 */
const ORIGIN = iso([0, 0, 0], P);
const placedCache = new Map<string, string>();
function placed(key: string, build: () => string, wx: number, wy: number) {
  let svg = placedCache.get(key);
  if (svg === undefined) {
    svg = build();
    placedCache.set(key, svg);
  }
  const p = iso([wx, wy, 0], P);
  return `<g transform="translate(${(p[0] - ORIGIN[0]).toFixed(2)} ${(p[1] - ORIGIN[1]).toFixed(2)})">${svg}</g>`;
}
/** A vertical post in body coordinates, as SVG. */
function post(x: number, y: number, r: number, z: number, h: number, c: number, s: number, tone: Tone = "mid", bevel = 0) {
  const [wx, wy] = turn([x, y], c, s);
  return placed(`post ${r} ${z} ${h} ${bevel} ${tone}`, () => S(cylinder(0, 0, r, z, h, P, stepsOf(r), bevel), tone), wx, wy);
}
/** Lines on a horizontal face in body coordinates. */
const onTopOf = (points: Plane[], z: number, c: number, s: number, closed = false) => onTop(turned(points, c, s), z, P, closed);
const pointAt = (x: number, y: number, z: number, c: number, s: number) => {
  const [wx, wy] = turn([x, y], c, s);
  return at([wx, wy, z]);
};
/** A box whose sides run along the direction `angle` (degrees) on the table: s along it, t across. */
function alignedBox(angle: number, s0: number, s1: number, t0: number, t1: number, z: number, h: number, r = 1.2, bevel = 0.5) {
  const a = (angle * Math.PI) / 180;
  return boxOf({ x: s0, y: t0, w: s1 - s0, d: t1 - t0, r }, z, h, Math.cos(a), Math.sin(a), 4, bevel);
}

// ---------------------------------------------------------------- the table, the angle ring and the instruments

const dirOf = (deg: number): Vec => [Math.cos((deg * Math.PI) / 180), Math.sin((deg * Math.PI) / 180), 0];
const along = (d: Vec, s: number, z: number): Vec => [d[0] * s, d[1] * s, z];
const HD = dirOf(HOSE.angle);

/** Parts of the regulator and the tachometer that carry the needle's hub, for the live code. */
export const TACH_CENTER: Plane = (() => {
  const d = dirOf(TACH.angle);
  return [d[0] * (TACH.at + TACH.dialAt), d[1] * (TACH.at + TACH.dialAt)];
})();
export const TACH_TOP = TACH.h + 1.4;
const TACH_SPAN = (3 * Math.PI) / 4;
/** radialTicks measures angles from −y, clockwise seen from above; zero on the dial points away from the viewer. */
const TACH_ZERO = Math.atan2(-TOWARD[0], TOWARD[1]);

/** The tachometer's needle for a wheel momentum h, as a fraction of its limit (−1…1). */
export function tachNeedle(fraction: number) {
  const a = TACH_ZERO + Math.max(-1, Math.min(1, fraction)) * TACH_SPAN;
  const [cx, cy] = TACH_CENTER;
  const tip: Plane = [cx + Math.sin(a) * (TACH.dial - 1.6), cy - Math.cos(a) * (TACH.dial - 1.6)];
  const tail: Plane = [cx - Math.sin(a) * 1.8, cy + Math.cos(a) * 1.8];
  return pathOf([at([tail[0], tail[1], TACH_TOP + 0.15]), at([tip[0], tip[1], TACH_TOP + 0.15])]);
}

function tableSvg() {
  let svg = `<path class="iso-halo" d="${haloOf(TABLE, Z_TABLE - 6, 20, P)}"/>`;
  const feet = [
    [TABLE.x + 22, TABLE.y + 22],
    [TABLE.x + TABLE.w - 22, TABLE.y + 22],
    [TABLE.x + 22, TABLE.y + TABLE.d - 22],
    [TABLE.x + TABLE.w - 22, TABLE.y + TABLE.d - 22],
  ].sort((a, b) => depth([a[0], a[1], 0]) - depth([b[0], b[1], 0]));
  for (const [x, y] of feet) {
    svg += S(cylinder(x, y, 8, Z_TABLE - 6, 1.6, P, 32), "lo");
    svg += S(cylinder(x, y, 5.6, Z_TABLE - 4.4, 4.4, P, 28), "lo");
  }
  svg += S(slabOf(TABLE, Z_TABLE, -Z_TABLE, P, 6, 1.4), "lo", { inner: L(ringSeam(roundedPlan(TABLE, 6), Z_TABLE + 3, P), "faint") });
  // The angle ring: a thin steel plate on the table, with a mark every 5° and a longer one every 30°.
  svg += S(cylinder(0, 0, DIAL.r, 0, DIAL.z, P, 160, 0.6), "lo");
  const ticks = radialTicks(0, 0, DIAL.ticks, 72, 6, DIAL.z, [2.4, 9.5], P);
  svg += L(ticks.minor, "lo") + L(ticks.major, "mid");
  // Zero: the +x direction, where the laser points when the body is at 0°.
  svg += L(onTop([[DIAL.ticks - 9.5, 0], [DIAL.ticks, 0]], DIAL.z, P), "hi");
  svg += L(ringOnTop(0, 0, DIAL.ticks - 9.5, DIAL.z, P, 720), "faint");
  svg += dots(Array.from({ length: 8 }, (_, i) => at([30 * Math.cos(((i + 0.5) / 8) * Math.PI * 2), 30 * Math.sin(((i + 0.5) / 8) * Math.PI * 2), DIAL.z])), "mid", 0.5);
  return svg;
}

/** The pressure regulator at the end of the air hose, with its gauge, knob and supply line through the table. */
function regulatorSvg() {
  const a = HOSE.angle;
  let svg = "";
  // Supply line: from the regulator's back face, out and down through a bulkhead fitting in the table.
  const bulk = along(HD, REG.s1 + 5, 0);
  svg += S(cylinder(bulk[0], bulk[1], 3.2, 0, 0.8, P, 40, 0.3), "lo");
  svg += dots(Array.from({ length: 4 }, (_, i) => at([bulk[0] + 2.4 * Math.cos((i / 4) * Math.PI * 2 + 0.4), bulk[1] + 2.4 * Math.sin((i / 4) * Math.PI * 2 + 0.4), 0.8])), "mid", 0.4);
  const supply = G.fillet([along(HD, REG.s1 + 1.6, 6), along(HD, REG.s1 + 5, 6), along(HD, REG.s1 + 5, 0.8)], 2.6, 7) as Vec[];
  const pieces = TUBE.tubePieces(supply, 1.3, P, { maxLength: 40 });
  const behind = depth(along(HD, REG.s1 + 4, 3)) > depth(along(HD, REG.s1 - 6, 3));
  const supplySvg = pieces.map((piece: unknown) => TUBE.tubeSvg(piece, { tone: "mid" })).join("");
  const fitIn = G.frameAlong(along(HD, REG.s1, 6), HD) as never;
  const fitting = S(G.disc(0, 1.6, 1.9, fitIn, P, { steps: 32 }), "mid");
  // Body: a cast block on two feet.
  let block = S(alignedBox(a, REG.s0 + 1, REG.s0 + 4, -REG.half + 0.5, REG.half - 0.5, 0, 1.2, 0.6, 0.3), "lo");
  block += S(alignedBox(a, REG.s1 - 4, REG.s1 - 1, -REG.half + 0.5, REG.half - 0.5, 0, 1.2, 0.6, 0.3), "lo");
  const r = (a * Math.PI) / 180;
  const c = Math.cos(r);
  const s = Math.sin(r);
  const seam = ringSeam(turned(roundedPlan({ x: REG.s0, y: -REG.half, w: REG.s1 - REG.s0, d: 2 * REG.half, r: 1.6 }, 4), c, s), 1.2 + 4, P);
  block += S(alignedBox(a, REG.s0, REG.s1, -REG.half, REG.half, 1.2, REG.h - 1.2, 1.6, 0.6), "mid", { inner: L(seam, "faint") });
  // Gauge, face up, and the adjusting knob behind it.
  const g = along(HD, REG.s0 + 4.6, 0);
  const top = REG.h;
  block += S(cylinder(g[0], g[1], 4.2, top, 1.8, P, 48, 0.4), "mid");
  block += L(ringOnTop(g[0], g[1], 3.3, top + 1.8, P, 48), "lo");
  const gt = radialTicks(g[0], g[1], 3.2, 10, 5, top + 1.8, [0.6, 1.2], P, -2.3, 4.6);
  block += L(gt.minor, "lo") + L(gt.major, "mid");
  block += L(pathOf([at([g[0], g[1], top + 1.9]), at([g[0] + 2.6 * Math.sin(0.8), g[1] - 2.6 * Math.cos(0.8), top + 1.9])]), "hi", true);
  block += dots([at([g[0], g[1], top + 1.9])], "mid", 0.55);
  const k = along(HD, REG.s1 - 3.6, 0);
  block += S(cylinder(k[0], k[1], 1.2, top, 1.4, P, 20), "mid");
  block += S(cylinder(k[0], k[1], 2.6, top + 1.4, 3.2, P, 40, 0.4), "hi", { inner: L(knurl(k[0], k[1], 2.6, top + 1.4, top + 4.6, 30, P), "lo") });
  block += dots(
    [
      [REG.s0 + 1.6, -REG.half + 1.6],
      [REG.s0 + 1.6, REG.half - 1.6],
      [REG.s1 - 1.6, -REG.half + 1.6],
      [REG.s1 - 1.6, REG.half - 1.6],
    ].map(([u, v]) => pointAt(u, v, top, c, s)),
    "mid",
    0.45,
  );
  // Order: the supply line is behind the block when the block's back face turns away.
  svg += behind ? supplySvg + fitting + block : block + fitting + supplySvg;
  return svg;
}

/** The tachometer on the table: a box with a dial face up, reading the wheel's speed by telemetry. */
function tachSvg() {
  const a = TACH.angle;
  const r = (a * Math.PI) / 180;
  const c = Math.cos(r);
  const s = Math.sin(r);
  const s0 = TACH.at - TACH.halfS;
  const s1 = TACH.at + TACH.halfS;
  let svg = "";
  const plan: Plan = { x: s0, y: -TACH.halfT, w: s1 - s0, d: 2 * TACH.halfT, r: 2 };
  svg += S(alignedBox(a, s0 + 1.5, s0 + 4, -TACH.halfT + 1, TACH.halfT - 1, 0, 1, 0.5, 0.2), "lo");
  svg += S(alignedBox(a, s1 - 4, s1 - 1.5, -TACH.halfT + 1, TACH.halfT - 1, 0, 1, 0.5, 0.2), "lo");
  svg += S(extrude(turned(roundedPlan(plan, 4), c, s), 1, TACH.h - 1, P, { bevel: 0.6 }), "mid", { inner: L(ringSeam(turned(roundedPlan(plan, 4), c, s), 3.2, P), "faint") });
  // The dial: puck, bezel, ticks (12 a side, a long one every 2,000 rpm) and two stop pins at the limits.
  const [cx, cy] = TACH_CENTER;
  svg += S(cylinder(cx, cy, TACH.dial, TACH.h, 1.4, P, 64, 0.5), "hi", { crease: "lo" });
  svg += L(ringOnTop(cx, cy, TACH.dial - 0.9, TACH_TOP, P, 64), "lo");
  const t = radialTicks(cx, cy, TACH.dial - 0.9, 24, 4, TACH_TOP, [0.9, 1.8], P, TACH_ZERO - TACH_SPAN, 2 * TACH_SPAN);
  svg += L(t.minor, "lo") + L(t.major, "mid");
  for (const sign of [-1, 1]) {
    const pa = TACH_ZERO + sign * (TACH_SPAN + 0.12);
    const px = cx + Math.sin(pa) * (TACH.dial - 2.2);
    const py = cy - Math.cos(pa) * (TACH.dial - 2.2);
    svg += S(cylinder(px, py, 0.45, TACH_TOP, 0.9, P, 12), "mid");
  }
  // A label plate with three rule lines, in front of the dial.
  const lp: Plan = { x: TACH.at + 6.2, y: -7, w: 4.4, d: 14, r: 0.6 };
  svg += S(extrude(turned(roundedPlan(lp, 3), c, s), TACH.h, 0.5, P), "lo");
  for (const [v0, v1, u] of [[-5.4, 4.6, 1.2], [-5.4, 2.2, 2.2], [-5.4, 3.4, 3.2]] as const) {
    svg += L(onTopOf([[lp.x + u, v0], [lp.x + u, v1]], TACH.h + 0.5, c, s), "lo", true);
  }
  // Telemetry antenna on the far corner.
  const [ax, ay] = turn([TACH.at - 9.2, TACH.halfT - 1.8], c, s);
  svg += S(cylinder(ax, ay, 1.6, TACH.h, 1.2, P, 24, 0.3), "mid");
  svg += S(cylinder(ax, ay, 0.45, TACH.h + 1.2, 15, P, 12), "mid");
  svg += S(G.sphereOf([ax, ay, TACH.h + 16.6], 0.85, P), "mid");
  return svg;
}

// ---------------------------------------------------------------- the pedestal, the bearing and the hose

/** The near half of a horizontal circle, as screen points from one side of the outline to the other. */
function halfArc(r: number, z: number, near: boolean, steps = 96) {
  const base = Math.atan2(TOWARD[1], TOWARD[0]);
  const from = near ? base - Math.PI / 2 : base + Math.PI / 2;
  return Array.from({ length: steps + 1 }, (_, i) => {
    const t = from + (i / steps) * Math.PI;
    return at([r * Math.cos(t), r * Math.sin(t), z]);
  });
}
/** A clip region: everything above (screen) an arc, or everything below it. */
function regionBy(arc: Flat[], keep: "above" | "below") {
  const y = keep === "above" ? -1000 : 2000;
  const first = arc[0]!;
  const last = arc[arc.length - 1]!;
  return pathOf([[first[0] - 500, first[1]], ...arc, [last[0] + 500, last[1]], [last[0] + 500, y], [first[0] - 500, y]] as Flat[], true);
}

const CLIPS = {
  cup: regionBy(halfArc(PED.seat, PED.cupTop, true), "above"),
  equator: regionBy(halfArc(BALL.r, BALL.z, false), "below"),
  open: ellipse(0, 0, BEZEL.rIn, BEZEL.top, 144),
  recess: ellipse(0, 0, WHEEL.recess, WHEEL.z1, 96),
};
export const CLIP_DEFS =
  `<clipPath id="me-cup"><path d="${CLIPS.cup}"/></clipPath>` +
  `<clipPath id="me-equator"><path d="${CLIPS.equator}"/></clipPath>` +
  `<clipPath id="me-open"><path d="${CLIPS.open}"/></clipPath>` +
  `<clipPath id="me-recess"><path d="${CLIPS.recess}"/></clipPath>`;

function hoseSvg() {
  // Port boss on the column, a fitting, then the hose: out, down onto the angle plate, and along it to the
  // regulator's outlet, rising over the plate's edge.
  const F = frameAlong([0, 0, HOSE.portZ], HD);
  let svg = S(G.disc(PED.column - 0.6, PED.column + 2.4, 2.5, F, P, { steps: 40 }), "mid");
  svg += S(G.disc(PED.column + 2.4, PED.column + 4.6, 2.1, F, P, { steps: 6 }), "mid");
  const route = G.fillet(
    [
      along(HD, PED.column + 4.6, HOSE.portZ),
      along(HD, 25, HOSE.portZ),
      along(HD, 25, DIAL.z + HOSE.r),
      along(HD, 66, DIAL.z + HOSE.r),
      along(HD, 71, 6),
      along(HD, REG.s0 - 2.2, 6),
    ],
    4.2,
    9,
  ) as Vec[];
  const pieces = TUBE.tubePieces(route, HOSE.r, P, { maxLength: 18 });
  for (const piece of pieces) svg += TUBE.tubeSvg(piece, { tone: "hi" });
  const out = frameAlong(along(HD, REG.s0 - 2.2, 6), HD);
  svg += S(G.disc(0, 2.2, 2.2, out, P, { steps: 6 }), "mid");
  // A hose clamp where it lies on the plate.
  return svg;
}

function pedestalSvg() {
  let svg = "";
  svg += S(cylinder(0, 0, PED.flange, DIAL.z, PED.flangeTop - DIAL.z, P, 96, 0.6), "mid");
  for (let i = 0; i < 6; i++) {
    const t = ((i + 0.5) / 6) * Math.PI * 2;
    const x = 15 * Math.cos(t);
    const y = 15 * Math.sin(t);
    svg += S(cylinder(x, y, 1.5, PED.flangeTop, 1, P, 6), "mid");
  }
  svg += S(cylinder(0, 0, PED.column, PED.flangeTop, PED.collar0 - PED.flangeTop, P, 72), "mid", {
    inner: L(sideArc(0, 0, PED.column, 12, P, 48), "faint") + L(sideArc(0, 0, PED.column, 26, P, 48), "faint"),
  });
  svg += S(cylinder(0, 0, PED.collar, PED.collar0, PED.collar1 - PED.collar0, P, 80, 0.4), "mid");
  svg += S(cylinder(0, 0, PED.cup, PED.collar1, PED.cupTop - PED.collar1, P, 96, 0.6), "mid", { inner: L(sideArc(0, 0, PED.cup, PED.collar1 + 2, P, 64), "faint") });
  svg += fillPath(ellipse(0, 0, PED.seat, PED.cupTop, 96), 0) + L(ellipse(0, 0, PED.seat, PED.cupTop, 96), "lo");
  svg += dots(Array.from({ length: 12 }, (_, i) => at([15 * Math.cos(((i + 0.5) / 12) * Math.PI * 2), 15 * Math.sin(((i + 0.5) / 12) * Math.PI * 2), PED.cupTop])), "mid", 0.4);
  // The rotor: a hemisphere, flat face up, floating in the cup on a film of air.
  const ball = G.sphereOf([0, 0, BALL.z], BALL.r, P, { steps: 64 });
  svg += `<g clip-path="url(#me-cup)"><g clip-path="url(#me-equator)">${S(ball, "hi")}</g>`;
  svg += fillPath(ellipse(0, 0, BALL.r, BALL.z, 96), "top") + L(ellipse(0, 0, BALL.r, BALL.z, 96), "hi") + `</g>`;
  // The post that carries the body: flanges at both ends.
  svg += S(cylinder(0, 0, STEM.lower, STEM.z0, STEM.z1 - STEM.z0, P, 64, 0.4), "mid");
  svg += dots(Array.from({ length: 6 }, (_, i) => at([5.6 * Math.cos((i / 6) * Math.PI * 2), 5.6 * Math.sin((i / 6) * Math.PI * 2), STEM.z1])), "mid", 0.4);
  svg += S(cylinder(0, 0, STEM.post, STEM.z1, STEM.z2 - STEM.z1, P, 48), "mid");
  svg += S(cylinder(0, 0, STEM.upper, STEM.z2, STEM.z3 - STEM.z2, P, 72, 0.4), "mid");
  return svg;
}

// ---------------------------------------------------------------- inside the cut-away (does not change as the body turns)

function cavitySvg() {
  let svg = `<g clip-path="url(#me-open)">`;
  // The inner wall of the opening, and the floor of the wheel bay.
  svg += fillPath(CLIPS.open, 1);
  svg += fillPath(ellipse(0, 0, BEZEL.rIn, CAVITY.floor), 2) + L(ellipse(0, 0, BEZEL.rIn, CAVITY.floor), "faint");
  svg += dots(Array.from({ length: 10 }, (_, i) => at([17 * Math.cos((i / 10) * Math.PI * 2), 17 * Math.sin((i / 10) * Math.PI * 2), CAVITY.floor])), "mid", 0.4);
  // The motor under the wheel.
  svg += S(cylinder(0, 0, MOTOR.r, MOTOR.z0, MOTOR.z1 - MOTOR.z0, P, 64), "mid", { inner: L(sideArc(0, 0, MOTOR.r, MOTOR.z0 + 2.5, P, 32), "faint") });
  // The flywheel: a heavy rim, a recessed web with holes, a hub.
  svg += S(cylinder(0, 0, WHEEL.r, WHEEL.z0, WHEEL.z1 - WHEEL.z0, P, 96, 0.5), "hi", { id: "me-rim", inner: L(sideArc(0, 0, WHEEL.r, WHEEL.z0 + 1.6, P, 64), "faint") });
  svg += `<g clip-path="url(#me-recess)">${fillPath(CLIPS.recess, 0)}${fillPath(ellipse(0, 0, WHEEL.recess, WHEEL.web, 96), 3)}<g data-holes="">${holesSvg(0)}</g></g>`;
  svg += L(CLIPS.recess, "lo");
  svg += `<path data-index="" class="iso-line" data-tone="hi" d="${indexPath(0)}"/>`;
  svg += S(cylinder(0, 0, WHEEL.hub, WHEEL.web, WHEEL.hubTop - WHEEL.web, P, 40, 0.3), "hi");
  svg += `<g data-hubdots="">${hubDots(0)}</g>`;
  svg += `</g>`;
  svg += L(CLIPS.open, "lo");
  return svg;
}

/** The six lightening holes in the web at wheel angle `a` (rad, absolute). */
export function holesSvg(a: number) {
  let svg = "";
  for (let i = 0; i < WHEEL.holes; i++) {
    const t = a + (i / WHEEL.holes) * Math.PI * 2;
    const d = ellipse(WHEEL.holeAt * Math.cos(t), WHEEL.holeAt * Math.sin(t), WHEEL.holeR, WHEEL.web, 24);
    svg += fillPath(d, 0) + L(d, "lo");
  }
  return svg;
}
/** The index mark across the rim's top face: from the recess edge to the outer edge. */
export function indexPath(a: number) {
  const c = Math.cos(a);
  const s = Math.sin(a);
  return pathOf([at([WHEEL.recess * c, WHEEL.recess * s, WHEEL.z1]), at([WHEEL.r * c, WHEEL.r * s, WHEEL.z1])]);
}
/** Three cap screws on the hub. */
export function hubDots(a: number) {
  return dots(Array.from({ length: 3 }, (_, i) => at([2.1 * Math.cos(a + (i / 3) * Math.PI * 2), 2.1 * Math.sin(a + (i / 3) * Math.PI * 2), WHEEL.hubTop])), "mid", 0.45);
}

// ---------------------------------------------------------------- the static layers

export const BACK_SVG = tableSvg() + tachSvg() + regulatorSvg();
export const MIDDLE_SVG = pedestalSvg() + hoseSvg();
export const CAVITY_SVG = cavitySvg();

// ---------------------------------------------------------------- the body, rebuilt for each angle ψ

interface Part {
  key: number;
  svg: string;
}

const BOX: Plan = { x: -BODY.half, y: -BODY.half, w: 2 * BODY.half, d: 2 * BODY.half, r: BODY.corner };

function boxSvg(c: number, s: number) {
  const ring = turned(roundedPlan(BOX, 4), c, s);
  let inner = L(ringSeam(ring, DECK - 4, P), "faint") + L(ringSeam(ring, BODY.z0 + 3, P), "faint");
  // An access panel on each face that faces the viewer, with a screw at each corner.
  const faces: [Plane, Plane][] = [
    [[1, 0], [0, 1]],
    [[0, 1], [-1, 0]],
    [[-1, 0], [0, -1]],
    [[0, -1], [1, 0]],
  ];
  let screws: Flat[] = [];
  for (const [n, u] of faces) {
    const [nx, ny] = turn(n, c, s);
    if (nx * TOWARD[0] + ny * TOWARD[1] < 0.08) continue;
    const corner = (a: number, z: number): Vec => {
      const [px, py] = turn([n[0] * BODY.half + u[0] * a, n[1] * BODY.half + u[1] * a], c, s);
      return [px, py, z];
    };
    const w = BODY.half - 7;
    const z0 = BODY.z0 + 7;
    const z1 = DECK - 8;
    inner += L(pathOf([at(corner(-w, z0)), at(corner(w, z0)), at(corner(w, z1)), at(corner(-w, z1))], true), "lo");
    screws = screws.concat([at(corner(-w + 1.6, z0 + 1.6)), at(corner(w - 1.6, z0 + 1.6)), at(corner(w - 1.6, z1 - 1.6)), at(corner(-w + 1.6, z1 - 1.6))]);
  }
  let svg = S(extrude(ring, BODY.z0, BODY.z1 - BODY.z0, P, { bevel: 1 }), "hi", { inner: inner + dots(screws, "mid", 0.45) });
  // The deck: a groove round the edge, screws at the corners, and the bezel round the cut-away.
  svg += L(onTopOf(roundedPlan({ x: -BODY.half + 2.2, y: -BODY.half + 2.2, w: 2 * BODY.half - 4.4, d: 2 * BODY.half - 4.4, r: 1.2 }, 4), DECK, c, s, true), "faint");
  svg += S(cylinder(0, 0, BEZEL.rOut, DECK, BEZEL.top - DECK, P, 128, 0.4), "mid");
  svg += dots(Array.from({ length: 12 }, (_, i) => pointAt(21 * Math.cos(((i + 0.5) / 12) * Math.PI * 2), 21 * Math.sin(((i + 0.5) / 12) * Math.PI * 2), BEZEL.top, c, s)), "mid", 0.42);
  return svg;
}

/** A solar panel stub on the face at +x (side = 1) or −x (side = −1), with the laser under the +x one. */
function panelSvg(side: 1 | -1, c: number, s: number) {
  const x = (v: number) => side * v;
  const span = (a: number, b: number) => (side > 0 ? [a, b] : [-b, -a]) as [number, number];
  let svg = "";
  const [h0, h1] = span(BODY.half, BODY.half + 3);
  svg += S(boxOf({ x: h0, y: -4, w: h1 - h0, d: 8, r: 0.8 }, PANEL.z - 3, 7.4, c, s, 3, 0.3), "mid");
  svg += dots([pointAt(x(BODY.half + 1.5), -2.6, PANEL.z + 4.4, c, s), pointAt(x(BODY.half + 1.5), 2.6, PANEL.z + 4.4, c, s)], "mid", 0.4);
  const [a0, a1] = span(BODY.half + 3, PANEL.x0);
  svg += S(boxOf({ x: a0, y: -1.6, w: a1 - a0, d: 3.2, r: 0.6 }, PANEL.z - 0.4, 2.2, c, s, 3, 0.2), "mid");
  const [p0, p1] = span(PANEL.x0, PANEL.x1);
  const plate: Plan = { x: p0, y: -PANEL.half, w: p1 - p0, d: 2 * PANEL.half, r: 1 };
  const top = PANEL.z + PANEL.t;
  // Cells: a frame inset from the edge, split into a grid; each line ends on the frame.
  const inset: Plan = { x: p0 + 1.2, y: -PANEL.half + 1.2, w: p1 - p0 - 2.4, d: 2 * PANEL.half - 2.4, r: 0.4 };
  let cells = L(onTopOf(roundedPlan(inset, 2), top, c, s, true), "lo");
  for (let i = 1; i < 4; i++) {
    const cx = inset.x + (inset.w * i) / 4;
    cells += L(onTopOf([[cx, inset.y], [cx, inset.y + inset.d]], top, c, s), "faint");
  }
  cells += L(onTopOf([[inset.x, 0], [inset.x + inset.w, 0]], top, c, s), "faint");
  svg += S(boxOf(plate, PANEL.z, PANEL.t, c, s, 3, 0.4), "hi") + cells;
  return svg;
}

/** The laser under the +x panel and its beam down to the angle ring (or onto the hose, where it crosses it). */
function laserSvg(c: number, s: number, front: boolean) {
  const [lx, ly] = turn([LASER_R, 0], c, s);
  let svg = "";
  // The beam first: the module is drawn over its top end.
  const top = LASER.z0;
  let foot: Vec = [lx, ly, DIAL.z];
  let spot = true;
  if (front) {
    // Where the beam's foot lies within reach of the hose, it lands on the hose, or the hose hides its foot.
    const along_ = lx * HD[0] + ly * HD[1];
    const across = -lx * HD[1] + ly * HD[0];
    const hz = DIAL.z + HOSE.r;
    if (along_ > 28 && along_ < 63) {
      if (Math.abs(across) < HOSE.r) {
        foot = [lx, ly, hz + Math.sqrt(HOSE.r * HOSE.r - across * across)];
      } else {
        // Is the foot behind the hose, inside its band on screen? Then the hose hides it, and the beam ends
        // where it comes out above the hose's upper edge.
        const a = at([HD[0] * along_, HD[1] * along_, hz]);
        const b = at([HD[0] * (along_ + 1), HD[1] * (along_ + 1), hz]);
        const tl = Math.hypot(b[0] - a[0], b[1] - a[1]);
        let nx = -(b[1] - a[1]) / tl;
        let ny = (b[0] - a[0]) / tl;
        if (ny > 0) {
          nx = -nx;
          ny = -ny;
        }
        const f = at(foot);
        const half = HOSE.r * K;
        const dist = (f[0] - a[0]) * nx + (f[1] - a[1]) * ny;
        if (dist > 0 && dist < half) {
          const rise = (half - dist) / -ny;
          foot = [lx, ly, DIAL.z + rise / (Math.cos((30 * Math.PI) / 180) * K)];
          spot = false;
        }
      }
    }
  }
  svg += L(pathOf([at([lx, ly, top]), at(foot)]), "mid");
  if (spot) {
    const f = at(foot);
    svg += `<circle class="iso-line" data-tone="hi" cx="${f[0].toFixed(2)}" cy="${f[1].toFixed(2)}" r="1.3"/>` + dots([f], "hi", 0.55);
  }
  svg += placed("laser", () => S(cylinder(0, 0, LASER.r, LASER.z0, PANEL.z - LASER.z0, P, 20), "mid") + S(cylinder(0, 0, 0.8, LASER.z0 - 0.6, 0.6, P, 16), "lo"), lx, ly);
  return svg;
}

const STAR = { x0: -31, x1: -19, y0: -31, y1: -21, h: 6, bx: -25, by: -26, r: 4.6, top: 13 };
const BOARD: Plan = { x: 16.5, y: 15.5, w: 15, d: 15, r: 0.6 };
const THRUSTERS: Plane[] = [
  [-35.2, 35.2],
  [35.2, -35.2],
];

/** Everything standing on the deck, each with its own depth key. */
function deckParts(c: number, s: number, firing: number, puff: number): Part[] {
  const parts: Part[] = [];
  const keyAt = (x: number, y: number, z = DECK) => {
    const [wx, wy] = turn([x, y], c, s);
    return depth([wx, wy, z]);
  };

  // Star tracker: an electronics box with a baffle on top, its vanes and its dark aperture.
  {
    let svg = S(boxOf({ x: STAR.x0, y: STAR.y0, w: STAR.x1 - STAR.x0, d: STAR.y1 - STAR.y0, r: 1 }, DECK, STAR.h, c, s, 3, 0.4), "mid");
    const [bx, by] = turn([STAR.bx, STAR.by], c, s);
    const z0 = DECK + STAR.h;
    svg += placed(
      "baffle",
      () => {
        let out = S(cylinder(0, 0, STAR.r + 1, z0, 1.4, P, 40, 0.3), "mid");
        out += S(cylinder(0, 0, STAR.r, z0 + 1.4, STAR.top, P, 40), "hi", {
          inner: L(sideArc(0, 0, STAR.r, z0 + 5, P, 32), "faint") + L(sideArc(0, 0, STAR.r, z0 + 9, P, 32), "faint"),
        });
        const lip = z0 + 1.4 + STAR.top;
        return out + fillPath(ellipse(0, 0, STAR.r - 0.8, lip, 40), 0) + L(ellipse(0, 0, STAR.r - 0.8, lip, 40), "lo");
      },
      bx,
      by,
    );
    svg += dots([pointAt(STAR.x0 + 1.4, STAR.y1 - 1.4, DECK + STAR.h, c, s), pointAt(STAR.x1 - 1.4, STAR.y0 + 1.4, DECK + STAR.h, c, s)], "mid", 0.42);
    parts.push({ key: keyAt((STAR.x0 + STAR.x1) / 2, (STAR.y0 + STAR.y1) / 2), svg });
  }

  // The flight computer: a board on four standoffs, three chips and the header the harness plugs into.
  {
    let svg = "";
    const z = DECK + 2.6;
    for (const [x, y] of [
      [BOARD.x + 1.4, BOARD.y + 1.4],
      [BOARD.x + BOARD.w - 1.4, BOARD.y + 1.4],
      [BOARD.x + 1.4, BOARD.y + BOARD.d - 1.4],
      [BOARD.x + BOARD.w - 1.4, BOARD.y + BOARD.d - 1.4],
    ].sort((a, b) => keyAt(a[0]!, a[1]!) - keyAt(b[0]!, b[1]!))) {
      svg += post(x!, y!, 0.8, DECK, 2.6, c, s, "mid");
    }
    svg += S(boxOf(BOARD, z, 0.8, c, s, 2, 0.2), "lo");
    const chips: Plan[] = [
      { x: BOARD.x + 6, y: BOARD.y + 6, w: 5, d: 5, r: 0.3 },
      { x: BOARD.x + 2.4, y: BOARD.y + 9.5, w: 3, d: 3.6, r: 0.3 },
      { x: BOARD.x + 11.4, y: BOARD.y + 2.6, w: 2.4, d: 4.6, r: 0.3 },
    ];
    for (const chip of chips.sort((a, b) => keyAt(a.x, a.y) - keyAt(b.x, b.y))) svg += S(boxOf(chip, z + 0.8, 0.9, c, s, 2, 0.2), "mid");
    svg += L(onTopOf([[BOARD.x + 3.2, BOARD.y + 3.4], [BOARD.x + 3.2, BOARD.y + 7.6], [BOARD.x + 5.2, BOARD.y + 7.6]], z + 0.8, c, s), "faint");
    svg += dots([pointAt(BOARD.x + 3.2, BOARD.y + 3.4, z + 0.8, c, s), pointAt(BOARD.x + 5.2, BOARD.y + 7.6, z + 0.8, c, s)], "lo", 0.5);
    svg += dots([pointAt(BOARD.x + 1.4, BOARD.y + 1.4, z + 0.8, c, s), pointAt(BOARD.x + BOARD.w - 1.4, BOARD.y + BOARD.d - 1.4, z + 0.8, c, s), pointAt(BOARD.x + 1.4, BOARD.y + BOARD.d - 1.4, z + 0.8, c, s), pointAt(BOARD.x + BOARD.w - 1.4, BOARD.y + 1.4, z + 0.8, c, s)], "mid", 0.4);
    // Header and the plug on it.
    svg += S(boxOf({ x: BOARD.x + 4, y: BOARD.y + 0.6, w: 5, d: 2, r: 0.3 }, z + 0.8, 1.2, c, s, 2), "mid");
    svg += S(boxOf({ x: BOARD.x + 3.6, y: BOARD.y - 1.2, w: 5.8, d: 3.4, r: 0.5 }, z + 2, 2, c, s, 2, 0.2), "hi");
    parts.push({ key: keyAt(BOARD.x + BOARD.w / 2, BOARD.y + BOARD.d / 2), svg });
  }

  // The harness: from a grommet at the cut-away's bezel to the plug on the board.
  {
    const gx = 22.5;
    const gy = 6.2;
    let svg = post(gx, gy, 1.5, BEZEL.top - 0.8, 1.2, c, s, "mid", 0.2);
    const plugY = BOARD.y - 1.2;
    const z = DECK + 2.6 + 0.8 + 2 + 1;
    const local: Vec[] = [
      [gx, gy, DECK + 1.2],
      [gx, gy, DECK + 3.2],
      [gx + 0.6, plugY - 1.6, z],
      [gx + 0.6, plugY, z],
    ];
    const route = G.fillet(
      local.map(([x, y, zz]) => {
        const [wx, wy] = turn([x, y], c, s);
        return [wx, wy, zz] as Vec;
      }),
      1.6,
      7,
    ) as Vec[];
    const pieces = TUBE.tubePieces(route, 0.7, P, { maxLength: 40, caps: [false, true] as never });
    svg += pieces.map((piece) => TUBE.tubeSvg(piece, { tone: "mid" })).join("");
    parts.push({ key: keyAt(gx + 0.3, (gy + plugY) / 2) - 0.2, svg });
  }

  // Trim masses: brass discs on threaded posts, for balancing the body on the bearing.
  for (const y of [-27.5, 27.5]) {
    const [wx, wy] = turn([0, y], c, s);
    const svg = placed(
      "trim",
      () =>
        S(cylinder(0, 0, 3.4, DECK, 1.6, P, 28, 0.3), "mid") +
        S(cylinder(0, 0, 3.4, DECK + 1.6, 1.6, P, 28, 0.3), "mid") +
        S(cylinder(0, 0, 0.7, DECK + 3.2, 2.6, P, 12), "mid") +
        S(cylinder(0, 0, 1.4, DECK + 3.2, 1, P, 6, 0.2), "mid"),
      wx,
      wy,
    );
    parts.push({ key: keyAt(0, y), svg });
  }

  // Telemetry antenna.
  {
    const [ax, ay] = turn([-27, 0], c, s);
    const svg = placed(
      "antenna",
      () => S(cylinder(0, 0, 2.2, DECK, 1.4, P, 28, 0.3), "mid") + S(cylinder(0, 0, 0.45, DECK + 1.4, 15, P, 12), "mid") + S(G.sphereOf([0, 0, DECK + 17.2], 0.85, P, { steps: 20 }), "mid"),
      ax,
      ay,
    );
    parts.push({ key: keyAt(-27, 0), svg });
  }

  // Battery: a box with a label plate and two terminals.
  {
    const plan: Plan = { x: 25, y: -7, w: 6.5, d: 14, r: 0.8 };
    let svg = S(boxOf(plan, DECK, 4.4, c, s, 3, 0.4), "mid");
    const z = DECK + 4.4;
    svg += L(onTopOf(roundedPlan({ x: 26.2, y: -5.4, w: 4.1, d: 7.4, r: 0.4 }, 2), z, c, s, true), "faint");
    for (const [u, v0, v1] of [[27.4, -4.6, 1], [28.4, -4.6, -0.8], [29.3, -4.6, 0.2]] as const) svg += L(onTopOf([[u, v0], [u, v1]], z, c, s), "lo", true);
    for (const v of [3.4, 5.4]) svg += post(28.2, v, 0.8, z, 1, c, s, "mid", 0.2);
    parts.push({ key: keyAt(28, 0), svg });
  }

  // Cold-gas thrusters: a valve block on a bracket at two opposite corners, each with a nozzle each way.
  THRUSTERS.forEach(([tx, ty], index) => {
    const r = Math.hypot(tx, ty);
    const ux = tx / r;
    const uy = ty / r;
    // The bracket from the deck corner out to the block.
    let svg = "";
    const arm: Plane[] = [
      [ux * 42 - uy * 1.4, uy * 42 + ux * 1.4],
      [ux * 47.5 - uy * 1.4, uy * 47.5 + ux * 1.4],
      [ux * 47.5 + uy * 1.4, uy * 47.5 - ux * 1.4],
      [ux * 42 + uy * 1.4, uy * 42 - ux * 1.4],
    ];
    svg += S(extrude(turned(arm, c, s), DECK, 1.2, P, { bevel: 0.2 }), "mid");
    const bc: Plane = [ux * 50, uy * 50];
    const blockRing: Plane[] = [
      [bc[0] + ux * 2.6 - uy * 3, bc[1] + uy * 2.6 + ux * 3],
      [bc[0] - ux * 2.6 - uy * 3, bc[1] - uy * 2.6 + ux * 3],
      [bc[0] - ux * 2.6 + uy * 3, bc[1] - uy * 2.6 - ux * 3],
      [bc[0] + ux * 2.6 + uy * 3, bc[1] + uy * 2.6 - ux * 3],
    ];
    const zb = DECK;
    const block = S(extrude(turned(blockRing, c, s), zb, 4, P, { bevel: 0.3 }), "mid");
    const coil = post(bc[0], bc[1], 1.4, zb + 4, 2.4, c, s, "mid", 0.2);
    // Nozzles along ±tangent, turned with the body; the one pointing away is drawn first.
    const tangent: Plane = turn([-uy, ux], c, s);
    const centre = turn(bc, c, s);
    const nozzles = [1, -1].map((sign) => {
      const dir: Vec = [tangent[0] * sign, tangent[1] * sign, 0];
      const F = frameAlong([centre[0] + dir[0] * 3, centre[1] + dir[1] * 3, zb + 2], dir);
      const q = Math.round((Math.atan2(dir[1], dir[0]) * 180) / Math.PI / 0.5) * 0.5;
      const qa = (q * Math.PI) / 180;
      const svgN = placed(
        `nozzle ${q}`,
        () => S(G.solidOf([[0, 1.1], [0.9, 1.1], [0.9, 0.7], [1.6, 0.7], [3.6, 1.5]], frameAlong([0, 0, zb + 2], [Math.cos(qa), Math.sin(qa), 0]), P, { steps: 16 }), "mid"),
        centre[0] + dir[0] * 3,
        centre[1] + dir[1] * 3,
      );
      const tip = at(G.pointOf(F, 3.6, 0, 0) as Vec);
      let plume = "";
      if (firing && Math.sign(firing) === -sign * 1) {
        // Exhaust leaves along `dir`; the force on the body is the other way.
        for (let k = 0; k < 3; k++) {
          const age = (puff + k / 3) % 1;
          const o = G.pointOf(F, 3.6 + 2 + age * 12, 0, 0) as Vec;
          const p = at(o);
          const rr = (1.2 + age * 4.2) * K;
          plume += `<circle class="iso-line" data-tone="mid" cx="${p[0].toFixed(2)}" cy="${p[1].toFixed(2)}" r="${rr.toFixed(2)}" style="opacity:${(0.8 * (1 - age)).toFixed(2)}"/>`;
        }
      }
      return { key: G.dot3(dir, V), svg: svgN, plume, tip };
    });
    nozzles.sort((a, b) => a.key - b.key);
    svg += nozzles[0]!.svg + block + coil + nozzles[1]!.svg;
    svg += nozzles.map((n) => n.plume).join("");
    void index;
    parts.push({ key: keyAt(bc[0], bc[1]), svg });
  });

  return parts.sort((a, b) => a.key - b.key);
}

/**
 * The body's layers at angle ψ (rad). `firing` is the sign of the thrusters' torque on the body (0 when
 * off) and `puff` a phase 0…1 for the exhaust puffs.
 */
export function bodyLayers(psi: number, firing = 0, puff = 0) {
  const c = Math.cos(psi);
  const s = Math.sin(psi);
  const facingPlus = c * TOWARD[0] + s * TOWARD[1] > 0;
  const plus = panelSvg(1, c, s);
  const minus = panelSvg(-1, c, s);
  const laser = laserSvg(c, s, facingPlus);
  // The +x panel: the laser hangs under its tip, so it is drawn before the panel.
  const plusAll = laser + plus;
  return {
    far: facingPlus ? minus : plusAll,
    box: boxSvg(c, s),
    deck: deckParts(c, s, firing, puff)
      .map((p) => p.svg)
      .join(""),
    near: facingPlus ? plusAll : minus,
  };
}

/** The wheel's moving marks at absolute wheel angle a (rad). */
export const wheelMarks = (a: number) => ({ holes: holesSvg(a), index: indexPath(a), hub: hubDots(a) });
