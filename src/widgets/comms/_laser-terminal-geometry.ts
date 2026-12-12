/**
 * A laser communication terminal with its cover off, on an optical breadboard, built once at module load.
 *
 * World units are about 1 px of the model: x runs along the bench (the target card at -x, the terminal at +x),
 * y across it (toward the viewer), z up. The light path runs at height ZB everywhere.
 *
 * Parts list (grouped as the skill asks; each sits on another):
 *  base       breadboard slab with a chamfer, four isolator feet with flanges, the grid of tapped holes, a label
 *             plate with screws and rule lines, a ruler strip with ticks beside the rail
 *  card rail  dovetail rail, two end stops with screws, a carriage with a locking thumb screw, a post holder
 *             with its thumb screw, a post, a card clamp with two screws, the target card with rings and a
 *             crosshair, the receiver's aperture ring
 *  gimbal     mounting plate with four screws, azimuth bearing (stator with bolt circle, rotor, seam), a U yoke
 *             base, two arms, the elevation bearing housing with bolt circle and its cap, the motor can
 *  telescope  tube sectioned on the plane facing the viewer: tube wall and front stop ring, back cell, primary
 *             mirror (concave, with its central hole), secondary mirror on its hub, three spider vanes, the
 *             relay lens tube behind the cell
 *  bench      fast steering mirror: post holder, post, voice-coil housing, flexure frame with four flexure
 *             slots, the mirror (tilts); dichroic cube and beam-splitter cube, each on a platform, post and
 *             holder; the quad-cell tracking detector (housing, chip with four quadrants, connector, post);
 *             the receive fiber collimator in a V-block, its FC connector, boot and fiber running to the
 *             photoreceiver box with its connector and screws; the transmit laser on its heat-sink riser with
 *             fins and its collimator
 *  light      the beam (the one lit thing): through the telescope as two marginal rays, along the bench as a
 *             line through every element, out to the card, and its spot on the card and on the quad cell
 */
import {
  G,
  TUBE,
  boxCorners,
  corners,
  cylinder,
  dotsSvg,
  fitProjection,
  insetPlan,
  iso,
  lineOnTop,
  lineSvg,
  pathOf,
  planOutline,
  ring,
  sideArc,
  sideSeam,
  slabOf,
  solidSvg,
  topTicks,
  type Flat,
  type Plan,
  type Point3,
  type SolidPaths,
  type Tone,
} from "../lib/iso";

export const WIDTH = 660;
export const HEIGHT = 400;
export const AZIMUTH = 54;
export const ELEVATION = 28;

/** Height of the light path above the bench. */
export const ZB = 45;

const BENCH: Plan = { x: -170, y: -38, w: 272, d: 124, r: 4 };
const BENCH_H = 9;

/** The card's x at each link (the rail is a scaled, logarithmic stand-in for the range). */
export const CARD_NEAR = -94;
export const CARD_FAR = -146;
/** The telescope's aperture plane, where the drawn distance to the card is measured from. */
export const APERTURE_X = -64;
/** The card's +x face, at the rest position CARD_NEAR. */
const CARD_T = 1.6;
const CARD_HALF = 22;

export const P = fitProjection(
  [
    ...boxCorners(BENCH, -BENCH_H - 8, 0),
    [CARD_FAR, -CARD_HALF, ZB + CARD_HALF],
    [CARD_FAR, CARD_HALF, ZB + CARD_HALF],
    [-29, -24, ZB + 16],
    [80, 26, 58],
  ],
  WIDTH,
  HEIGHT,
  { pad: 10, azimuth: AZIMUTH, elevation: ELEVATION },
);
export const at = (point: Point3): Flat => iso(point, P);
const V = G.viewOf(P) as Point3;
const L = G.lightOf(P) as Point3;

/** Screen offset of a world translation. */
export function shiftOf([dx, dy, dz]: Point3): Flat {
  const a = at([0, 0, 0]);
  const b = at([dx, dy, dz]);
  return [b[0] - a[0], b[1] - a[1]];
}

// --- helpers -------------------------------------------------------------------------------------

const S = (paths: SolidPaths, tone: Tone = "mid", extra: { crease?: Tone | "none"; inner?: string; lit?: boolean; halo?: boolean } = {}) =>
  solidSvg(paths, { tone, crease: extra.crease ?? "faint", inner: extra.inner ?? "", lit: extra.lit, halo: extra.halo });
const Ln = (d: string, tone: "hi" | "mid" | "lo" | "faint" | "lit" = "lo", free?: boolean) => lineSvg(d, { tone, free });
const Dt = (points: Flat[], size = 0.5, tone: Tone = "mid") => dotsSvg(points, { size, tone });
const slab = (plan: Plan, z: number, h: number, steps = 3, bevel = 0) => slabOf(plan, z, h, P, steps, bevel);
const cyl = (cx: number, cy: number, r: number, z: number, h: number, steps = 28, bevel = 0) => cylinder(cx, cy, r, z, h, P, steps, bevel);
const X: Point3 = [1, 0, 0];
const Y: Point3 = [0, 1, 0];
const Z: Point3 = [0, 0, 1];
const add = (a: Point3, b: Point3): Point3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const mul = (a: Point3, k: number): Point3 => [a[0] * k, a[1] * k, a[2] * k];
const unit = (a: Point3): Point3 => G.unit3(a) as Point3;
const dot = (a: Point3, b: Point3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a: Point3, b: Point3): Point3 => G.cross3(a, b) as Point3;
/** A frame whose u and v are chosen by the kit. */
const along = (o: Point3, axis: Point3) => G.frameAlong(o, axis) as { o: Point3; a: Point3; u: Point3; v: Point3 };
const discOn = (F: object, s0: number, s1: number, r: number) => G.disc(s0, s1, r, F, P) as SolidPaths;
const bandOn = (F: object, s0: number, s1: number, rIn: number, rOut: number) => G.ringBand(s0, s1, rIn, rOut, F, P) as SolidPaths;
const poly = (points: Point3[]) => pathOf(points.map(at), true);
const line = (points: Point3[]) => pathOf(points.map(at));
/** A flat face polygon given its world points, shaded by its normal: an inlay, a section, a chip. */
function face(points: Point3[], normal: Point3, tone: Tone = "lo"): string {
  const d = poly(points);
  const band = G.toneOf(normal, P) as number;
  const fill = band >= 4 ? `<path class="iso-top" d="${d}"/>` : `<path class="iso-shade" data-shade="${band}" d="${d}"/>`;
  return `<g class="iso-solid"><path class="iso-fill" d="${d}"/>${fill}<path class="iso-line iso-edge" data-tone="${tone}" d="${d}"/></g>`;
}
/** Points of a circle of radius r about c in the plane spanned by e1, e2. */
const circle3 = (c: Point3, e1: Point3, e2: Point3, r: number, n = 40, a0 = 0, a1 = Math.PI * 2, closed = true): Point3[] =>
  Array.from({ length: closed ? n : n + 1 }, (_, i) => {
    const t = a0 + ((a1 - a0) * i) / n;
    return add(c, add(mul(e1, r * Math.cos(t)), mul(e2, r * Math.sin(t))));
  });

interface Item {
  k: number;
  svg: string;
}
const depth = (p: Point3) => dot(p, V);

/** A post holder (with its thumb screw on the +y side) and a post rising to `top`. Returns depth-keyed items. */
function postStack(x: number, y: number, holderTop: number, top: number, holderR = 4.2, postR = 2.3): string {
  const base = slab({ x: x - 6, y: y - 6, w: 12, d: 12, r: 2 }, 0, 1.6, 3, 0.4);
  const holder = cyl(x, y, holderR, 1.6, holderTop - 1.6, 28, 0.4);
  const screwF = along([x, y + holderR - 0.3, holderTop - 4], Y);
  const neck = discOn(screwF, 0, 1.6, 1.1);
  const knob = discOn(screwF, 1.6, 3.6, 1.9);
  const post = cyl(x, y, postR, holderTop, top - holderTop, 24);
  const seam = sideArc(x, y, postR, holderTop + (top - holderTop) * 0.55, P, 16);
  const screws = corners({ x: x - 6, y: y - 6, w: 12, d: 12, r: 2 }, 1.8).filter((_, i) => i % 2 === 0).map(([px, py]) => at([px, py, 1.6]));
  return (
    S(base, "lo") +
    Dt(screws, 0.45, "mid") +
    S(holder, "mid", { inner: Ln(sideArc(x, y, holderR, holderTop - 1.2, P, 20), "faint") }) +
    S(neck, "mid") +
    S(knob, "mid") +
    S(post, "hi", { inner: Ln(seam, "faint") })
  );
}

// --- base ----------------------------------------------------------------------------------------

function benchArt(): string {
  const out: string[] = [];
  out.push(`<path class="iso-halo" d="${slabOf(insetPlan(BENCH, 6), -BENCH_H - 8, 4, P).fill}"/>`);
  // Isolator feet: flange, rubber, cap.
  for (const [x, y] of corners(BENCH, 18).sort((a, b) => depth([a[0], a[1], 0]) - depth([b[0], b[1], 0]))) {
    out.push(S(cyl(x, y, 7.5, -BENCH_H - 8, 1.6, 32), "lo"));
    out.push(S(cyl(x, y, 6, -BENCH_H - 6.4, 4.4, 32), "mid", { inner: Ln(sideArc(x, y, 6, -BENCH_H - 4.2, P, 24), "faint") }));
    out.push(S(cyl(x, y, 6.8, -BENCH_H - 2, 2, 32), "lo"));
  }
  out.push(S(slab(BENCH, -BENCH_H, BENCH_H, 4, 1.2), "mid"));
  // Tapped holes on a 12-unit grid, as small rings; parts standing on the bench cover the ones under them.
  const holes: string[] = [];
  for (let x = BENCH.x + 10; x < BENCH.x + BENCH.w - 4; x += 12) {
    for (let y = BENCH.y + 9; y < BENCH.y + BENCH.d - 4; y += 12) holes.push(ring(x, y, 1.05, 0, P, 10));
  }
  out.push(Ln(holes.join(""), "lo"));
  return out.join("");
}

function labelArt(): string {
  const plate: Plan = { x: -110, y: 64, w: 40, d: 13, r: 1 };
  const z = 0.8;
  const rules = [
    [plate.x + 4, plate.x + 30],
    [plate.x + 4, plate.x + 22],
    [plate.x + 4, plate.x + 26],
  ].map(([a, b], i) => lineOnTop([a!, plate.y + 3.6 + i * 2.9], [b!, plate.y + 3.6 + i * 2.9], z, P));
  return (
    S(slab(plate, 0, z, 3, 0.4), "lo") +
    Ln(planOutline(insetPlan(plate, 1.4), z, P, 3), "faint") +
    rules.map((d) => Ln(d, "lo", true)).join("") +
    Dt([at([plate.x + plate.w - 3.4, plate.y + 3.4, z]), at([plate.x + plate.w - 3.4, plate.y + plate.d - 3.4, z])], 0.5, "mid")
  );
}

// --- card rail and the target card ----------------------------------------------------------------

const RAIL: Plan = { x: -158, y: -8, w: 76, d: 16, r: 1 };
const RAIL_TOP = 7;

function railArt(): string {
  const out: string[] = [];
  const strip: Plan = { x: RAIL.x + 4, y: 10, w: RAIL.w - 8, d: 6, r: 0.8 };
  out.push(S(slab(strip, 0, 0.6, 3), "lo", { crease: "none" }));
  const t = topTicks(strip.x + 3, strip.x + strip.w - 3, 2.6, 5, strip.y + 0.15, 0.6, [1.6, 3], P, "x");
  out.push(Ln(t.minor, "lo"), Ln(t.major, "mid"));
  out.push(S(slab(RAIL, 0, 4, 3, 0.4), "mid"));
  out.push(S(slab({ x: RAIL.x, y: -5, w: RAIL.w, d: 10, r: 0.6 }, 4, RAIL_TOP - 4, 3, 0.4), "mid"));
  const screws: Flat[] = [];
  for (let x = RAIL.x + 10; x < RAIL.x + RAIL.w; x += 24) screws.push(at([x, 0, RAIL_TOP]));
  out.push(Dt(screws, 0.45, "mid"));
  for (const x0 of [RAIL.x - 6, RAIL.x + RAIL.w]) {
    const stop: Plan = { x: x0, y: -10, w: 6, d: 20, r: 1 };
    out.push(S(slab(stop, 0, 11, 3, 0.5), "mid"));
    out.push(Dt([at([x0 + 3, -5, 11]), at([x0 + 3, 5, 11])], 0.5, "mid"));
  }
  return out.join("");
}

/** The card assembly, built at x = CARD_NEAR and moved along the rail. */
function cardArt(): string {
  const x = CARD_NEAR;
  const out: string[] = [];
  const car: Plan = { x: x - 10, y: -12, w: 20, d: 24, r: 1.6 };
  out.push(`<path class="iso-halo" d="${slabOf(car, RAIL_TOP, 3, P).fill}"/>`);
  out.push(S(slab(car, RAIL_TOP, 3.6, 3, 0.5), "mid"));
  out.push(Dt(corners(car, 2.4).map(([px, py]) => at([px, py, RAIL_TOP + 3.6])), 0.45, "mid"));
  // Locking thumb screw on the carriage's +y face.
  const lockF = along([x, 12, RAIL_TOP + 1.8], Y);
  out.push(S(discOn(lockF, 0, 1.4, 1.1), "mid"));
  const knob = discOn(lockF, 1.4, 4.2, 2.6);
  const knurl = G.ribsOf(lockF, 1.6, 4, 2.6, 18, P, { fade: [0.05, 0.5] as never });
  out.push(S(knob, "mid") + (knurl as { d: string; alpha: number }[]).map((r) => `<path class="iso-line" data-tone="lo" opacity="${r.alpha.toFixed(2)}" d="${r.d}"/>`).join(""));
  const z0 = RAIL_TOP + 3.6;
  const holderTop = z0 + 5;
  const clampZ = ZB - CARD_HALF - 3.4;
  out.push(S(cyl(x, 0, 4.2, z0, holderTop - z0, 28, 0.4), "mid"));
  const screwF = along([x, 3.9, z0 + 2.5], Y);
  out.push(S(discOn(screwF, 0, 1.6, 1), "mid"), S(discOn(screwF, 1.6, 3.4, 1.7), "mid"));
  out.push(S(cyl(x, 0, 2.3, holderTop, clampZ - holderTop, 24), "hi"));
  const clamp: Plan = { x: x - 3, y: -13, w: 6, d: 26, r: 1 };
  out.push(S(slab(clamp, clampZ, 3.4, 3, 0.4), "mid"));
  out.push(Dt([at([x, -9.5, clampZ + 3.4]), at([x, 9.5, clampZ + 3.4])], 0.5, "mid"));
  // The card: a thin white plate, its face at x + CARD_T/2 facing the terminal.
  const card: Plan = { x: x - CARD_T / 2, y: -CARD_HALF, w: CARD_T, d: CARD_HALF * 2, r: 0.3 };
  out.push(S(slab(card, ZB - CARD_HALF, CARD_HALF * 2, 2), "hi", { inner: Ln(line([[x + CARD_T / 2, CARD_HALF, ZB - CARD_HALF], [x + CARD_T / 2, CARD_HALF, ZB + CARD_HALF]]), "faint") }));
  // Printed target: crosshair edge to edge and rings.
  const fx = x + CARD_T / 2 + 0.02;
  const print: string[] = [];
  print.push(line([[fx, -CARD_HALF, ZB], [fx, CARD_HALF, ZB]]), line([[fx, 0, ZB - CARD_HALF], [fx, 0, ZB + CARD_HALF]]));
  for (const r of [5, 10, 15, 20]) print.push(poly(circle3([fx, 0, ZB], Y, Z, r, 56)));
  out.push(Ln(print.join(""), "faint"));
  return out.join("");
}

/** The card's face plane x, relative to the card group. */
export const CARD_FACE = CARD_NEAR + CARD_T / 2 + 0.05;
const CARD_CLIP = poly([
  [CARD_FACE, -CARD_HALF, ZB - CARD_HALF],
  [CARD_FACE, CARD_HALF, ZB - CARD_HALF],
  [CARD_FACE, CARD_HALF, ZB + CARD_HALF],
  [CARD_FACE, -CARD_HALF, ZB + CARD_HALF],
]);
export { CARD_CLIP };
/** The receiver's aperture, a small ring at the card's center (not to scale: it is far smaller than any spot). */
export const RECEIVER = Ln(poly(circle3([CARD_FACE, 0, ZB], Y, Z, 0.9, 20)), "hi") + Dt([at([CARD_FACE, 0, ZB])], 0.35, "mid");

/** A circle on the card face, in the card group's coordinates. */
export function spotPath(cy: number, cz: number, r: number) {
  return poly(circle3([CARD_FACE, cy, ZB + cz], Y, Z, Math.max(0.2, r), 48));
}

// --- the gimbal and the sectioned telescope --------------------------------------------------------

const GX = -29;
/** The cut plane through the telescope's axis faces the viewer: u points at the viewer, w lies in the plane. */
const CU = unit([0, V[1], V[2]]);
const CW = cross(X, CU);
const onCut = (x: number, rho: number): Point3 => [x, rho * CW[1], ZB + rho * CW[2]];
const radial = (t: number): Point3 => add(mul(CU, Math.cos(t)), mul(CW, Math.sin(t)));
const onTube = (x: number, r: number, t: number): Point3 => add([x, 0, ZB], mul(radial(t), r));
const BACK = [Math.PI / 2, (3 * Math.PI) / 2] as const;

const T_MOUTH = -64;
const T_STOP = -60;
const T_BACK = 0;
const R_IN = 12.4;
const R_OUT = 13.6;
const R_STOP = 11.4;
const CELL_X = 5;
const R_CELL = 15;
const R_BORE = 3;
/** Primary: concave toward -x, focal length 50, back face against the cell. */
const F_PRI = 50;
const PRI_C = -5;
const priFront = (r: number) => PRI_C - (r * r) / (4 * F_PRI);
const R_PRI = 12;
const R_HOLE = 2.5;
/** Secondary: convex toward +x at x = -46, on a hub, held by vanes. */
const SEC_X = -46;
const R_SEC = 3.6;
const secFront = (r: number) => SEC_X - (r * r) / 40;
const HUB = [-53, -49.2] as const;
const R_HUB = 2.2;
/** Focus of the Cassegrain pair, just behind the cell, where the relay lens recollimates the beam. */
export const FOCUS_X = 12;
const RAY_R = R_STOP - 0.05;

function gimbalBackArt(): string {
  const out: string[] = [];
  const plate: Plan = { x: GX - 22, y: -32, w: 44, d: 64, r: 2 };
  out.push(S(slab(plate, 0, 2.4, 3, 0.5), "lo"));
  for (const [px, py] of corners(plate, 4)) out.push(Ln(ring(px, py, 1.6, 2.4, P, 14), "lo"), Dt([at([px, py, 2.4])], 0.45, "mid"));
  out.push(S(cyl(GX, 0, 16, 2.4, 6, 72, 0.6), "mid"));
  const bolts = G.dotsOf(G.frameOf([GX, 0, 8.4], Z, X, Y), 0, 14, 16, P, { all: true }) as Flat[];
  out.push(Dt(bolts, 0.45, "mid"));
  out.push(S(cyl(GX, 0, 13.4, 8.4, 3.2, 72, 0.5), "mid", { inner: Ln(sideArc(GX, 0, 13.4, 10, P, 40), "faint") }));
  // Far arm and the U yoke's base.
  out.push(S(slab({ x: GX - 8, y: -25, w: 16, d: 50, r: 2 }, 11.6, 4, 3, 0.5), "mid"));
  out.push(S(slab({ x: GX - 5, y: -25, w: 10, d: 6, r: 1 }, 15.6, ZB + 9 - 15.6, 3, 0.4), "mid"));
  return out.join("");
}

function nearArmArt(): string {
  const out: string[] = [];
  out.push(S(slab({ x: GX - 5, y: 19, w: 10, d: 6, r: 1 }, 15.6, ZB + 9 - 15.6, 3, 0.4), "mid"));
  // Elevation bearing housing on the arm's outer face, its cap, and the motor can below it.
  const F = G.frameOf([GX, 25, ZB], Y, Z, X);
  out.push(S(discOn(F, 0, 2.6, 7.4), "mid", { inner: Ln(G.arcOf(F, 1.3, 7.4, P) as string, "faint") }));
  out.push(Dt(G.dotsOf(F, 2.6, 6, 8, P, { all: true }) as Flat[], 0.45, "mid"));
  out.push(S(discOn(F, 2.6, 4, 4.4), "mid"));
  out.push(Ln(G.circleOf(F, 4, 2.4, P) as string, "faint"));
  const can = G.frameOf([GX, 25, ZB - 17], Y, Z, X);
  out.push(S(discOn(can, 0, 7, 4.2), "mid", { inner: Ln(G.arcOf(can, 5.4, 4.2, P) as string, "faint") }));
  out.push(Dt([at([GX, 32.05, ZB - 17])], 0.5, "mid"));
  return out.join("");
}

/** Points along the back half of a ring of the tube at x, radius r. */
const backArc = (x: number, r: number, n = 40) => Array.from({ length: n + 1 }, (_, i) => onTube(x, r, BACK[0] + ((BACK[1] - BACK[0]) * i) / n));

/** The inside of the back half of a cylinder from x0 to x1 at radius r, shaded by facing, with its fill. */
function insideOf(x0: number, x1: number, r: number, n = 36): string {
  const buckets: string[][] = [[], [], [], [], []];
  for (let i = 0; i < n; i++) {
    const t0 = BACK[0] + ((BACK[1] - BACK[0]) * i) / n;
    const t1 = BACK[0] + ((BACK[1] - BACK[0]) * (i + 1)) / n;
    const normal = mul(radial((t0 + t1) / 2), -1);
    buckets[G.toneOf(normal, P) as number]!.push(poly([onTube(x0, r, t0), onTube(x1, r, t0), onTube(x1, r, t1), onTube(x0, r, t1)]));
  }
  const fill = poly([...backArc(x0, r), ...backArc(x1, r).reverse()]);
  const tones = buckets
    .map((list, band) => (list.length ? (band >= 4 ? `<path class="iso-top" d="${list.join("")}"/>` : `<path class="iso-shade" data-shade="${band}" d="${list.join("")}"/>`) : ""))
    .join("");
  return `<g class="iso-solid"><path class="iso-fill" d="${fill}"/>${tones}</g>`;
}

/** A section face in the cut plane, given (x, rho) corners, drawn on both sides of the axis. */
function section(outline: [number, number][], tone: Tone = "hi", both = true): string {
  const sides = both ? [1, -1] : [1];
  return sides.map((sgn) => face(outline.map(([x, r]) => onCut(x, sgn * r)), CU, tone)).join("");
}

function telescopeArt(): string {
  const out: string[] = [];
  // Outline of the half tube, behind everything inside it.
  out.push(`<path class="iso-fill" d="${poly([...backArc(T_MOUTH, R_OUT), ...backArc(T_BACK, R_OUT).reverse()])}"/>`);
  out.push(insideOf(T_STOP, T_BACK, R_IN));
  out.push(insideOf(T_MOUTH, T_STOP, R_STOP, 30));
  // The stop ring's face toward the primary.
  out.push(face([...backArc(T_STOP, R_STOP, 30), ...backArc(T_STOP, R_IN, 30).reverse()], X, "lo"));
  // A seam where the tube is joined, inside: a faint arc.
  out.push(Ln(line(backArc(-30, R_IN, 40)), "faint"));
  // Spider vane running away from the viewer (the two in the cut plane are sectioned below).
  const vF = G.frameOf([0, 0, ZB], X, mul(CU, -1), CW);
  out.push(S(G.prismOf(vF, [[R_HUB - 0.2, -0.35], [R_IN, -0.35], [R_IN, 0.35], [R_HUB - 0.2, 0.35]], -52.4, -50.6, P) as SolidPaths, "mid"));
  // Back cell's outer face (half annulus) and the relay lens tube through its bore.
  out.push(face([...backArc(CELL_X, R_BORE, 24), ...backArc(CELL_X, R_CELL, 40).reverse()], X, "mid"));
  out.push(Dt([0.62, 0.8, 1, 1.2, 1.38].map((f) => at(onTube(CELL_X, 12.6, Math.PI * f))), 0.45, "mid"));
  // The secondary's mirror face, the half toward the back of the tube.
  out.push(face(backArc(-46 - (R_SEC * R_SEC) / 40, R_SEC, 24), X, "hi"));
  // Sections, all in the cut plane.
  const housing: [number, number][] = [
    [T_MOUTH, R_STOP],
    [T_STOP, R_STOP],
    [T_STOP, R_IN],
    [T_BACK, R_IN],
    [T_BACK, R_BORE],
    [CELL_X, R_BORE],
    [CELL_X, R_CELL],
    [T_BACK, R_CELL],
    [T_BACK, R_OUT],
    [T_MOUTH, R_OUT],
  ];
  out.push(section(housing, "hi"));
  const pri: [number, number][] = [];
  for (let i = 0; i <= 12; i++) {
    const r = R_HOLE + ((R_PRI - R_HOLE) * i) / 12;
    pri.push([priFront(r), r]);
  }
  pri.push([T_BACK, R_PRI], [T_BACK, R_HOLE]);
  out.push(section(pri, "hi"));
  out.push(section([[HUB[0], R_HUB + 0.01], [HUB[0], R_IN], [HUB[0] + 1.8, R_IN], [HUB[0] + 1.8, R_HUB + 0.01]], "mid"));
  out.push(section([[HUB[0], 0], [HUB[0], R_HUB], [HUB[1], R_HUB], [HUB[1], 0]], "mid", false));
  out.push(section([[HUB[0], 0], [HUB[0], R_HUB], [HUB[1], R_HUB], [HUB[1], 0]].map(([x, r]) => [x, -r] as [number, number]), "mid", false));
  const sec: [number, number][] = [[HUB[1], 0]];
  for (let i = 0; i <= 8; i++) {
    const r = (R_SEC * i) / 8;
    sec.push([secFront(r), r]);
  }
  sec.push([HUB[1], R_SEC]);
  out.push(section(sec, "hi"));
  return out.join("");
}

/** The relay lens tube behind the cell, a whole part. */
function relayArt(): string {
  const F = G.frameOf([0, 0, ZB], X, CU, CW);
  return S(discOn(F, CELL_X, FOCUS_X + 6, R_BORE - 0.4), "mid", { inner: Ln(G.arcOf(F, FOCUS_X + 2, R_BORE - 0.4, P) as string, "faint") }) + Ln(G.circleOf(F, FOCUS_X + 6, 1.4, P) as string, "lo") + Dt([at([FOCUS_X + 6, 0, ZB])], 0.4, "mid");
}

/** Marginal rays through the telescope, in the cut plane: aperture to primary, to secondary, to the focus. */
function raysArt(): string {
  const d: string[] = [];
  for (const sgn of [1, -1]) {
    const r = RAY_R * sgn;
    const hitPri = priFront(RAY_R);
    // Paraxial: the primary sends the ray toward its focus at PRI_C - F_PRI; it meets the secondary there.
    const fx = PRI_C - F_PRI;
    const tSec = (SEC_X - hitPri) / (fx - hitPri);
    const rSec = r + (0 - r) * tSec;
    d.push(line([onCut(T_MOUTH, r), onCut(hitPri, r), onCut(SEC_X, rSec), onCut(FOCUS_X, 0)]));
  }
  return Ln(d.join(""), "lit");
}

// --- the bench optics ------------------------------------------------------------------------------

export const FSM_C: Point3 = [36, 0, ZB];
/** The mirror's rest normal: light from the telescope (+x) leaves toward +y. */
export const FSM_N0 = unit([-1, 1, 0]);
/** Directions in the mirror's plane for its two tilt axes: about z (horizontal error) and about h (vertical). */
export const FSM_H = unit(cross(Z, FSM_N0));
const D_C: Point3 = [36, 26, ZB];
const BS_C: Point3 = [36, 52, ZB];
const QC_X = 10;
const COL_Y = [62, 72] as const;
const LASER_X = 56;

function fsmMountArt(): string {
  const out: string[] = [];
  out.push(postStack(FSM_C[0], FSM_C[1] - 2, 14, ZB - 9));
  // Voice-coil housing behind the mirror: a square body along the normal.
  const F = G.frameOf(FSM_C, FSM_N0, FSM_H, Z);
  out.push(S(G.prismOf(F, [[-9, -9], [9, -9], [9, 9], [-9, 9]], -10, -3, P) as SolidPaths, "mid"));
  out.push(S(bandOn(F, -3, -1.2, 6.6, 8.6), "mid"));
  out.push(Dt([[-7.6, -7.6], [7.6, -7.6], [7.6, 7.6], [-7.6, 7.6]].map(([a, b]) => at(add(add(FSM_C, mul(FSM_N0, -3)), add(mul(FSM_H, a!), mul(Z, b!))))), 0.5, "mid"));
  // Four flexure slots on the frame's face: short closed arcs.
  const slots: string[] = [];
  for (let k = 0; k < 4; k++) {
    const a0 = (k * Math.PI) / 2 + 0.25;
    const inner = circle3(add(FSM_C, mul(FSM_N0, -1.2)), FSM_H, Z, 7.2, 8, a0, a0 + 1.05, false);
    const outer = circle3(add(FSM_C, mul(FSM_N0, -1.2)), FSM_H, Z, 8, 8, a0, a0 + 1.05, false).reverse();
    slots.push(poly([...inner, ...outer]));
  }
  out.push(Ln(slots.join(""), "lo"));
  return out.join("");
}

/** The mirror itself, at a tilt: rebuilt per frame. */
export function fsmMirror(tiltH: number, tiltV: number): string {
  const n = unit(add(FSM_N0, add(mul(FSM_H, tiltH), mul(Z, tiltV))));
  const F = G.frameAlong(FSM_C, n);
  return S(discOn(F, -1.4, 0.6, 6), "hi", { inner: Ln(G.circleOf(F, 0.6, 4.8, P) as string, "faint") });
}

function cube(c: Point3, side: number, diagonal: 1 | -1): string {
  const h = side / 2;
  const plan: Plan = { x: c[0] - h, y: c[1] - h, w: side, d: side, r: 0.3 };
  const top = c[2] + h;
  const diag = diagonal > 0 ? lineOnTop([c[0] - h, c[1] - h], [c[0] + h, c[1] + h], top, P) : lineOnTop([c[0] - h, c[1] + h], [c[0] + h, c[1] - h], top, P);
  const platform = cyl(c[0], c[1], 6.4, c[2] - h - 2.4, 2.4, 40, 0.4);
  return postStack(c[0], c[1], 14, c[2] - h - 2.4) + S(platform, "mid") + S(slab(plan, c[2] - h, side, 2, 0.4), "hi", { inner: "" }) + Ln(diag, "mid");
}

function quadCellArt(): string {
  const out: string[] = [];
  const c: Point3 = [QC_X, BS_C[1], ZB];
  out.push(postStack(QC_X - 4, c[1], 14, ZB - 7));
  const F = G.frameOf(c, X, Y, Z);
  out.push(S(discOn(F, -10, -8.4, 3), "mid"));
  out.push(S(discOn(F, -8.4, 0, 7), "mid", { inner: Ln(G.arcOf(F, -4, 7, P) as string, "faint") }));
  out.push(Dt(G.dotsOf(F, 0, 5.8, 4, P, { all: true, phase: Math.PI / 4 }) as Flat[], 0.45, "mid"));
  // The chip: a square with four quadrants, on the face.
  const h = 3.4;
  const fx = 0.03;
  const sq = poly([add(c, [fx, -h, -h]), add(c, [fx, h, -h]), add(c, [fx, h, h]), add(c, [fx, -h, h])]);
  out.push(`<path class="iso-shade" data-shade="1" d="${sq}"/>`);
  out.push(Ln(sq, "mid"), Ln(line([add(c, [fx, -h, 0]), add(c, [fx, h, 0])]) + line([add(c, [fx, 0, -h]), add(c, [fx, 0, h])]), "mid"));
  return out.join("");
}

export const QC_FACE: Point3 = [QC_X + 0.06, BS_C[1], ZB];
/** A circle on the quad cell's face. */
export function quadSpot(dy: number, dz: number, r: number) {
  return poly(circle3(add(QC_FACE, [0, dy, dz]), Y, Z, r, 28));
}

function collimatorArt(): string {
  const out: string[] = [];
  const c: Point3 = [BS_C[0], 0, ZB];
  out.push(postStack(c[0], (COL_Y[0] + COL_Y[1]) / 2, 14, ZB - 7));
  const vb: Plan = { x: c[0] - 6, y: COL_Y[0] + 1, w: 12, d: 8, r: 0.8 };
  out.push(S(slab(vb, ZB - 7, 3.6, 2, 0.4), "mid"));
  const F = G.frameOf([c[0], 0, ZB], Y, Z, X);
  out.push(S(discOn(F, COL_Y[0], COL_Y[1], 3.4), "hi", { inner: Ln(G.arcOf(F, COL_Y[0] + 2.2, 3.4, P) as string, "faint") }));
  out.push(S(discOn(F, COL_Y[1], COL_Y[1] + 1.4, 2.6), "mid"));
  out.push(S(G.prismOf(F, Array.from({ length: 6 }, (_, i) => [2.2 * Math.cos((i * Math.PI) / 3), 2.2 * Math.sin((i * Math.PI) / 3)] as [number, number]), COL_Y[1] + 1.4, COL_Y[1] + 3, P) as SolidPaths, "mid"));
  out.push(S(discOn(F, COL_Y[1] + 3, COL_Y[1] + 6.2, 1.2), "mid"));
  return out.join("");
}

const FIBER_ROUTE: Point3[] = [
  [BS_C[0], COL_Y[1] + 6.2, ZB],
  [BS_C[0], 82, ZB],
  [70, 82, ZB],
  [70, 82, 13.2],
];

function fiberArt(): string {
  const fillet = G.fillet as unknown as (points: Point3[], radius: number, perArc: number, options: object) => Point3[];
  const route = fillet(FIBER_ROUTE, 5, 9, { P, tube: 0.8 });
  const pieces = TUBE.tubePieces(route, 0.8, P, { maxLength: 400, caps: false }) as unknown[];
  return pieces.map((p) => TUBE.tubeSvg(p, { tone: "mid" })).join("");
}

/** The gimbal's motor driver: a small box with a connector, cabled to the elevation motor can. */
const DRIVER: Plan = { x: GX - 15, y: 52, w: 30, d: 18, r: 1.6 };
const MOTOR_CABLE: Point3[] = [
  [GX, 32.05, ZB - 17],
  [GX, 44, ZB - 17],
  [GX + 8, 56, ZB - 17],
  [GX + 8, 61, ZB - 17],
  [GX + 8, 61, 12.4],
];
function driverArt(): string {
  const out: string[] = [];
  out.push(S(slab(DRIVER, 0, 8, 3, 0.6), "mid"));
  out.push(Dt(corners(DRIVER, 2.6).map(([px, py]) => at([px, py, 8])), 0.5, "mid"));
  // Vent slots on the lid: closed outlines.
  for (let i = 0; i < 4; i++) out.push(Ln(planOutline({ x: DRIVER.x + 4, y: DRIVER.y + 4 + i * 2.6, w: 10, d: 1.2, r: 0.6 }, 8, P, 2), "lo"));
  out.push(S(cyl(GX + 8, 61, 2.4, 8, 2, 24), "mid"), S(cyl(GX + 8, 61, 1.6, 10, 2.4, 20), "mid"));
  const fillet = G.fillet as unknown as (points: Point3[], radius: number, perArc: number, options: object) => Point3[];
  const route = fillet(MOTOR_CABLE, 4, 9, { P, tube: 0.7 });
  const pieces = TUBE.tubePieces(route, 0.7, P, { maxLength: 400, caps: false }) as unknown[];
  out.push(pieces.map((p) => TUBE.tubeSvg(p, { tone: "mid" })).join(""));
  return out.join("");
}

function receiverArt(): string {
  const box: Plan = { x: 58, y: 70, w: 24, d: 16, r: 1.6 };
  const out: string[] = [];
  out.push(S(slab(box, 0, 9, 3, 0.6), "mid"));
  out.push(Dt(corners(box, 2.6).map(([px, py]) => at([px, py, 9])), 0.5, "mid"));
  out.push(Ln(planOutline(insetPlan(box, 4.6), 9, P, 3), "faint"));
  out.push(S(cyl(70, 82, 2.6, 9, 2, 24), "mid"));
  out.push(S(cyl(70, 82, 1.8, 11, 2.2, 20), "mid"));
  return out.join("");
}

const ringSeamOf = (plan: Plan, z: number) => sideSeam(plan, z, P, 3);
function laserArt(): string {
  const out: string[] = [];
  const y = D_C[1];
  const riser: Plan = { x: LASER_X + 3, y: y - 6, w: 24, d: 12, r: 1 };
  out.push(S(slab({ x: LASER_X, y: y - 9, w: 30, d: 18, r: 1.2 }, 0, 2, 3, 0.4), "lo"));
  out.push(Dt(corners({ x: LASER_X, y: y - 9, w: 30, d: 18, r: 1.2 }, 2).map(([px, py]) => at([px, py, 2])), 0.45, "mid"));
  out.push(S(slab(riser, 2, ZB - 7 - 2, 3, 0.5), "mid", { inner: Ln([14, 26].map((z) => ringSeamOf(riser, z)).join(""), "faint") }));
  out.push(Dt([at([riser.x + 3, riser.y + 3, 2]), at([riser.x + riser.w - 3, riser.y + riser.d - 3, 2])], 0.45, "mid"));
  const body: Plan = { x: LASER_X, y: y - 7, w: 30, d: 14, r: 1.2 };
  out.push(S(slab(body, ZB - 7, 14, 3, 0.6), "mid"));
  const fins: Plan[] = Array.from({ length: 7 }, (_, i) => ({ x: LASER_X + 3 + i * 4, y: y - 6, w: 1.2, d: 12, r: 0.3 }));
  for (const f of fins) out.push(S(slab(f, ZB + 7, 4, 2), "mid"));
  const F = G.frameOf([LASER_X, y, ZB], X, Y, Z);
  out.push(S(discOn(F, -8, 0, 3), "hi", { inner: Ln(G.arcOf(F, -4.5, 3, P) as string, "faint") }));
  out.push(S(discOn(G.frameOf([LASER_X + 30, y, ZB - 2], X, Y, Z), 0, 2, 2.4), "mid"));
  out.push(Dt([at([LASER_X + 32.05, y, ZB - 2])], 0.5, "mid"));
  return out.join("");
}

/** Beam lines on the bench (static): relay to FSM, FSM to cubes, laser into the dichroic, BS to quad cell and fiber. */
function benchBeams(): { early: string; late: string } {
  const late = line([[FOCUS_X + 6, 0, ZB], FSM_C, BS_C]) + line([BS_C, QC_FACE]);
  const early = line([D_C, [LASER_X - 8, D_C[1], ZB]]) + line([BS_C, [BS_C[0], COL_Y[0], ZB]]);
  return { early: Ln(early, "lit"), late: Ln(late, "lit") };
}

// --- assembled ------------------------------------------------------------------------------------

function benchOptics(): string {
  const items: Item[] = [];
  const beams = benchBeams();
  items.push({ k: depth([FSM_C[0], FSM_C[1], 0]) - 1, svg: fsmMountArt() });
  items.push({ k: depth([D_C[0], D_C[1], 0]), svg: cube(D_C, 10, 1) });
  items.push({ k: depth([BS_C[0], BS_C[1], 0]), svg: cube(BS_C, 10, -1) });
  items.push({ k: depth([QC_X, BS_C[1], 0]) - 4, svg: quadCellArt() });
  items.push({ k: depth([BS_C[0], COL_Y[0], 0]) + 0.5, svg: Ln(line([BS_C, [BS_C[0], COL_Y[0], ZB]]), "lit") });
  items.push({ k: depth([BS_C[0], (COL_Y[0] + COL_Y[1]) / 2, 0]) + 2, svg: collimatorArt() });
  items.push({ k: depth([LASER_X - 2, D_C[1], 0]), svg: Ln(line([D_C, [LASER_X - 8, D_C[1], ZB]]), "lit") });
  items.push({ k: depth([LASER_X + 15, D_C[1], 0]), svg: laserArt() });
  items.push({ k: depth([70, 78, 0]), svg: receiverArt() });
  items.push({ k: depth([GX, 61, 0]), svg: driverArt() });
  items.push({ k: depth([60, 82, 0]) + 30, svg: fiberArt() });
  void beams.early;
  items.sort((a, b) => a.k - b.k);
  return items.map((i) => i.svg).join("");
}

export const ART = {
  base: benchArt() + labelArt() + railArt(),
  card: cardArt(),
  gimbalBack: gimbalBackArt(),
  telescope: telescopeArt() + relayArt(),
  rays: raysArt(),
  nearArm: nearArmArt(),
  optics: benchOptics(),
  /** Beam lines drawn over the optics: relay to FSM to the cubes, and the beam splitter to the quad cell. */
  beamsTop: benchBeams().late,
};

/** Where the outgoing beam leaves the telescope: on the axis, at the secondary's hub. */
export const BEAM_START: Point3 = [HUB[0], 0, ZB];
