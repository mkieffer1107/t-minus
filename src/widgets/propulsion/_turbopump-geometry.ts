/**
 * The turbopump, built once: a single-shaft oxygen/kerosene turbopump on a test stand, its casing cut away
 * along the shaft (the upper half removed) so the rotor shows. World units are 2.5 mm; x runs along the shaft
 * from the turbine (left) to the oxygen inlet (right), y toward the viewer, z up.
 *
 * Painter's order. Every casing section is a half shell drawn in two layers: its "back" (the far cut face and
 * the inside of the trough) before the parts inside it, and its "front" (the outer wall, the end face toward
 * the viewer and the near cut face) after them. Sections and the parts inside them are painted in order of x:
 * the viewer sits on the +x side, so a section further along x is always nearer. The pump comes apart by
 * moving whole assemblies along x (gaps only open, never close), and the rotating parts of each assembly lift
 * straight up out of their trough, so this one order is right in every pose.
 */
import { G as Lathe, TUBE as Tube, cylinder, dotsSvg, fadedSvg, fitProjection, iso, lineOnTop, lineSvg, pathOf, radialTicks, ring, sideArc, slabOf, sideSeam, solidSvg, corners, insetPlan, planOutline, topTicks, haloOf, knurl, type Flat, type Plan, type Point3, type Projection, type SolidPaths } from "../lib/iso";

type V3 = [number, number, number];
/* The lathe and tube helpers are plain JavaScript; their inferred types are narrower than their use. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const G: any = Lathe;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const TUBE: any = Tube;

export const WIDTH = 640;
export const HEIGHT = 330;

/** Axis height above the floor. The bed's top is at z = 8. */
export const ZA = 80;
const BED_TOP = 8;

/** Explode: each assembly slides this far along x per step from the seal package, rotors lift by LIFT. */
export const GAP = 13;
export const LIFT = 30;

const AZIMUTH = 54;
const ELEVATION = 30;

/* --------------------------------------------------------------------------------------------- camera */

const FIT_POINTS: Point3[] = [
  [-168, -40, BED_TOP],
  [-168, 66, -6],
  [126, -40, -6],
  [126, 66, -6],
  [-158 - 4 * GAP, -26, ZA - 26],
  [-158 - 4 * GAP, 26, ZA - 26],
  [-112 - 3 * GAP, -40, ZA + 41 + LIFT],
  [-112 - 3 * GAP, 40, ZA + 41 + LIFT],
  [118 + 4 * GAP, 0, BED_TOP],
  [100 + 4 * GAP, 0, ZA + 31],
];

export const P: Projection = fitProjection(FIT_POINTS, WIDTH, HEIGHT, { pad: 8, azimuth: AZIMUTH, elevation: ELEVATION });
const V = G.viewOf(P) as V3;
const L = G.lightOf(P) as V3;
const SCALE = G.scaleOf(P) as number;

/** The shaft's frame: s along +x, angle 0 toward the viewer (+y), angle pi/2 up. The lower half is (pi, 2pi). */
export const SHAFT = G.frameOf([0, 0, ZA], [1, 0, 0], [0, 1, 0], [0, 0, 1]);
const F = SHAFT;

const TAU = Math.PI * 2;
const at = (s: number, r: number, t: number) => G.pointOf(F, s, r, t) as V3;
const flat = (p: Point3) => iso(p, P);
const px = (s: number, r: number, t: number) => flat(at(s, r, t));

/** Screen offset of a world move, for transforms. */
export function shift([dx, dy, dz]: Point3): Flat {
  const o = iso([0, 0, 0], P);
  const p = iso([dx, dy, dz], P);
  return [p[0] - o[0], p[1] - o[1]];
}

/* ------------------------------------------------------------------------------------- small helpers */

const r1 = (v: number) => Math.round(v * 10) / 10;
function poly(points: Flat[]) {
  let area = 0;
  for (let i = 0; i < points.length; i++) {
    const [ax, ay] = points[i];
    const [bx, by] = points[(i + 1) % points.length];
    area += ax * by - bx * ay;
  }
  const list = area < 0 ? [...points].reverse() : points;
  return pathOf(list, true);
}
const line = (points: Flat[]) => pathOf(points);
const shadeOf = (n: V3) => G.toneOf(n, P) as number;
const S = (paths: SolidPaths, style: Parameters<typeof solidSvg>[1] = {}) => solidSvg(paths, style);
const Ln = (d: string, style: Parameters<typeof lineSvg>[1] = {}) => lineSvg(d, style);

/* ---------------------------------------------------------------------------- the cut casing sections */

interface Shell {
  s0: number;
  s1: number;
  ri: [number, number];
  ro: [number, number];
  /** Extra outer radius as a function of angle (a volute grows round the wheel). */
  grow?: (t: number) => number;
  /** Whether the end face at s1 (toward the viewer) is drawn. */
  cap?: boolean;
  /** The next section carries the same bore on from s1, so the bore has no edge there. */
  joined?: boolean;
}

const HALF = 56; // facets over the lower half turn

function roAt(shell: Shell, f: number, t: number) {
  return shell.ro[0] + (shell.ro[1] - shell.ro[0]) * f + (shell.grow ? shell.grow(t) : 0);
}
const riAt = (shell: Shell, f: number) => shell.ri[0] + (shell.ri[1] - shell.ri[0]) * f;

function outerNormal(shell: Shell, t: number): V3 {
  const len = shell.s1 - shell.s0;
  const e = 1e-3;
  const p = (f: number, a: number) => at(shell.s0 + f * len, roAt(shell, f, a), a);
  const dt = G.sub3(p(0.5, t + e), p(0.5, t - e)) as V3;
  const ds = G.sub3(p(0.5 + e, t), p(0.5 - e, t)) as V3;
  const n = G.unit3(G.cross3(dt, ds)) as V3;
  const radial = G.radialOf(F, t) as V3;
  return G.dot3(n, radial) < 0 ? (G.mul3(n, -1) as V3) : n;
}
function innerNormal(shell: Shell, t: number): V3 {
  const slope = (shell.ri[1] - shell.ri[0]) / (shell.s1 - shell.s0);
  const radial = G.radialOf(F, t) as V3;
  return G.unit3(G.sub3([slope, 0, 0], radial)) as V3; // pointing toward the axis
}

/** Tone runs over the lower half: [{tone, from, to}] in facet indices, visible facets only. */
function runs(normal: (t: number) => V3) {
  const out: { tone: number; from: number; to: number }[] = [];
  for (let j = 0; j < HALF; j++) {
    const t = Math.PI + ((j + 0.5) / HALF) * Math.PI;
    const n = normal(t);
    if (G.dot3(n, V) <= 1e-6) continue;
    const tone = shadeOf(n);
    const last = out[out.length - 1];
    if (last && last.tone === tone && last.to === j) last.to = j + 1;
    else out.push({ tone, from: j, to: j + 1 });
  }
  return out;
}
const angleOf = (j: number) => Math.PI + (j / HALF) * Math.PI;

function stripPolygon(shell: Shell, from: number, to: number, radius: (f: number, t: number) => number) {
  const a: Flat[] = [];
  const b: Flat[] = [];
  for (let j = from; j <= to; j++) {
    const t = angleOf(j);
    a.push(px(shell.s0, radius(0, t), t));
    b.push(px(shell.s1, radius(1, t), t));
  }
  return poly([...a, ...b.reverse()]);
}

function shades(list: { tone: number; d: string }[], extra = "") {
  return list.map(({ tone, d }) => (tone > 3 ? `<path class="iso-top" d="${d}"/>` : `<path class="iso-shade" data-shade="${tone}" d="${d}"/>`)).join("") + extra;
}

/** The far cut face and the inside of the trough. */
function shellBack(shell: Shell) {
  const { s0, s1 } = shell;
  const far: Flat[] = [px(s0, riAt(shell, 0), Math.PI), px(s1, riAt(shell, 1), Math.PI), px(s1, roAt(shell, 1, Math.PI), Math.PI), px(s0, roAt(shell, 0, Math.PI), Math.PI)];
  const inside = runs((t) => innerNormal(shell, t)).map(({ tone, from, to }) => ({ tone, d: stripPolygon(shell, from, to, (f) => riAt(shell, f)) }));
  const insideFill = inside.length ? stripPolygon(shell, 0, HALF, (f) => riAt(shell, f)) : "";
  const fill = poly(far) + insideFill;
  const lines = [
    Ln(line([far[0], far[1]]), { tone: "mid" }),
    Ln(line([far[3], far[2]]), { tone: "mid" }),
    Ln(line([far[0], far[3]]), { tone: "mid" }),
  ].join("");
  return `<g class="iso-solid tp-cavity" data-seamless=""><path class="iso-fill" d="${fill}"/>${shades(inside)}<path class="iso-top" d="${poly(far)}"/>${lines}</g>`;
}

/** The outer wall, the end face toward the viewer and the near cut face. */
function shellFront(shell: Shell) {
  const { s0, s1 } = shell;
  const outer = runs((t) => outerNormal(shell, t));
  const outerShades = outer.map(({ tone, from, to }) => ({ tone, d: stripPolygon(shell, from, to, (f, t) => roAt(shell, f, t)) }));
  const first = outer.length ? outer[0].from : HALF;
  const outerFill = outer.length ? stripPolygon(shell, first, HALF, (f, t) => roAt(shell, f, t)) : "";
  const near: Flat[] = [px(s0, riAt(shell, 0), TAU), px(s1, riAt(shell, 1), TAU), px(s1, roAt(shell, 1, TAU), TAU), px(s0, roAt(shell, 0, TAU), TAU)];
  const capOn = shell.cap !== false && G.dot3([1, 0, 0], V) > 0;
  const outerArc: Flat[] = [];
  const innerArc: Flat[] = [];
  for (let j = 0; j <= HALF; j++) {
    const t = angleOf(j);
    outerArc.push(px(s1, roAt(shell, 1, t), t));
    innerArc.push(px(s1, riAt(shell, 1), t));
  }
  const cap = capOn ? poly([...outerArc, ...[...innerArc].reverse()]) : "";
  const capTone = shadeOf([1, 0, 0]);
  const limb0: Flat[] = [];
  for (let j = first; j <= HALF; j++) limb0.push(px(s0, roAt(shell, 0, angleOf(j)), angleOf(j)));
  const limb = outer.length ? line([px(s0, roAt(shell, 0, angleOf(first)), angleOf(first)), px(s1, roAt(shell, 1, angleOf(first)), angleOf(first))]) : "";
  const fill = outerFill + cap + poly(near);
  const lines = [
    Ln(limb, { tone: "mid" }),
    Ln(line(limb0), { tone: "mid" }),
    capOn ? Ln(line(outerArc), { tone: "mid" }) + (shell.joined ? "" : Ln(line(innerArc), { tone: "mid" })) : "",
    Ln(line([near[0], near[1]]), { tone: "mid" }),
    Ln(line([near[3], near[2]]), { tone: "mid" }),
    Ln(line([near[0], near[3]]), { tone: "mid" }),
    Ln(line([near[1], near[2]]), { tone: "mid" }),
  ].join("");
  const capShade = capOn ? shades([{ tone: capTone, d: cap }]) : "";
  return `<g class="iso-solid" data-seamless=""><path class="iso-fill" d="${fill}"/>${shades(outerShades)}${capShade}<path class="iso-top" d="${poly(near)}"/>${lines}</g>`;
}

/* --------------------------------------------------------------------------------- rotating parts */

const disc = (s0: number, s1: number, r: number, options: Record<string, unknown> = {}) => G.disc(s0, s1, r, F, P, options) as SolidPaths;
const turned = (profile: number[][], options: Record<string, unknown> = {}) => G.solidOf(profile, F, P, options) as SolidPaths;
const band = (s0: number, s1: number, rIn: number, rOut: number, options: Record<string, unknown> = {}) => G.ringBand(s0, s1, rIn, rOut, F, P, options) as SolidPaths;
const arc = (s: number, r: number, options: Record<string, unknown> = {}) => G.arcOf(F, s, r, P, options) as string;
const circle = (s: number, r: number) => G.circleOf(F, s, r, P) as string;
const bolts = (s: number, r: number, count: number, options: Record<string, unknown> = { all: true }) => dotsSvg(G.dotsOf(F, s, r, count, P, options), { size: 0.5, tone: "mid" });

/** A solid whose fill has a hole in it (a ring seen from its open side): the fill is drawn even-odd, so what is behind shows through. */
const ringS = (paths: SolidPaths, style: Parameters<typeof solidSvg>[1] = {}) => S(paths, style).replace('class="iso-fill"', 'class="iso-fill" fill-rule="evenodd"');

/** A ball bearing: inner race, a ring of balls, an outer race open on the face toward the viewer. */
function bearing(s0: number, s1: number) {
  const mid = (s0 + s1) / 2;
  const balls: { d: number; svg: string }[] = [];
  const n = 11;
  for (let i = 0; i < n; i++) {
    const c = at(mid, 12.4, (i / n) * TAU + 0.2);
    balls.push({ d: G.dot3(c, V), svg: S(G.sphereOf(c, 2.55, P, { steps: 28 }) as SolidPaths, { tone: "hi" }) });
  }
  balls.sort((a, b) => a.d - b.d);
  // The outer race goes on in two passes: its far inside before the balls, its wall and its open face after them.
  const race = G.bandOfProfile([[s0, 17.6], [s1, 17.6], [s1, 15.2]], F, P, { hole: [s1, 15.2] }) as SolidPaths;
  return [
    ringS(band(s0, s1, 15.2, 17.6, { hole: [s1, 15.2] }), { tone: "hi", crease: "none" }),
    S(disc(s0, s1, 9.6), { tone: "hi", inner: Ln(arc(mid, 9.6), { tone: "faint" }) }),
    balls.map((b) => b.svg).join(""),
    ringS(race, { tone: "hi", inner: Ln(circle(s1, 16.4), { tone: "faint" }) }),
  ].join("");
}

/* ------------------------------------------------------------------------------------- live textures */

export interface Faded3 {
  strong: string;
  middle: string;
  weak: string;
}
function bucket(list: { d: string; alpha: number }[]): Faded3 {
  const out = { strong: "", middle: "", weak: "" };
  for (const { d, alpha } of list) {
    if (alpha > 0.66) out.strong += d;
    else if (alpha > 0.33) out.middle += d;
    else if (alpha > 0.06) out.weak += d;
  }
  return out;
}

/** Inducer: three helical blades on a hub. Blade tips at r = 15.2, roots at the hub, from s = 31 to 50. */
export const INDUCER = { s0: 31, s1: 50, hub: 6.6, tip: 15.2, blades: 3, wrap: 1.15 * TAU };
export function inducerLines(phase: number) {
  const { s0, s1, hub, tip, blades, wrap } = INDUCER;
  const tips: { d: string; alpha: number }[] = [];
  const roots: { d: string; alpha: number }[] = [];
  const edges: string[] = [];
  const steps = 64;
  const pitch = (s1 - s0) / wrap; // ds per radian
  for (let b = 0; b < blades; b++) {
    const t0 = phase + (b / blades) * TAU;
    for (const [r, list] of [[tip, tips], [hub, roots]] as const) {
      for (let i = 0; i < steps; i++) {
        const fa = i / steps;
        const fb = (i + 1) / steps;
        const ta = t0 - fa * wrap;
        const tb = t0 - fb * wrap;
        const tm = (ta + tb) / 2;
        // a helix's surface normal is radial; it faces the viewer by its radial facing
        const facing = G.dot3(G.radialOf(F, tm), V);
        const alpha = G.fadeOf(facing, [-0.05, 0.35]) as number;
        if (alpha < 0.06) continue;
        const d = line([px(s1 - fa * (s1 - s0), r, ta), px(s1 - fb * (s1 - s0), r, tb)]);
        list.push({ d, alpha });
      }
    }
    // leading edge at the inlet face (s1) and trailing edge (s0), hub to tip
    edges.push(line([px(s1, hub, t0), px(s1, tip, t0)]));
  }
  void pitch;
  return { tips: bucket(tips), roots: bucket(roots), edges: edges.join("") };
}

/**
 * The inducer's blades as surfaces: each blade is a helicoid from the hub to the tip, cut into small quads,
 * shaded by facing and painted far to near. Quads behind the hub go in "back" (painted before the hub),
 * the rest in "front". The tip edge of each quad is inked, so the blade's helix reads as one line.
 */
export function inducerBlades(phase: number, lit: boolean) {
  const { s0, s1, hub, tip, blades, wrap } = INDUCER;
  const steps = 30;
  const quads: { depth: number; back: boolean; svg: string }[] = [];
  const tipTone = lit ? "lit" : "hi";
  for (let b = 0; b < blades; b++) {
    const t0 = phase + (b / blades) * TAU;
    for (let i = 0; i < steps; i++) {
      const fa = i / steps;
      const fb = (i + 1) / steps;
      const sa = s1 - fa * (s1 - s0);
      const sb = s1 - fb * (s1 - s0);
      const ta = t0 - fa * wrap;
      const tb = t0 - fb * wrap;
      const A = at(sa, hub, ta);
      const B = at(sa, tip, ta);
      const C = at(sb, tip, tb);
      const D = at(sb, hub, tb);
      const n = G.unit3(G.cross3(G.sub3(B, A), G.sub3(D, A))) as V3;
      const facing = G.dot3(n, V);
      const shown = facing >= 0 ? n : (G.mul3(n, -1) as V3);
      const tone = shadeOf(shown);
      const mid = at((sa + sb) / 2, (hub + tip) / 2, (ta + tb) / 2);
      const back = G.dot3(G.radialOf(F, (ta + tb) / 2), V) < -0.05;
      const fill = poly([flat(A), flat(B), flat(C), flat(D)]);
      const cls = tone > 3 ? `class="iso-top"` : `class="iso-shade" data-shade="${tone}"`;
      const edge = `<path class="iso-line" data-tone="${tipTone}" d="${line([flat(B), flat(C)])}"/>`;
      const lead = i === 0 ? `<path class="iso-line" data-tone="${tipTone}" d="${line([flat(A), flat(B)])}"/>` : "";
      const trail = i === steps - 1 ? `<path class="iso-line" data-tone="${tipTone}" d="${line([flat(D), flat(C)])}"/>` : "";
      quads.push({ depth: G.dot3(mid, V), back, svg: `<path ${cls} d="${fill}"/>${edge}${lead}${trail}` });
    }
  }
  quads.sort((a, b) => a.depth - b.depth);
  const wrapG = (list: typeof quads) => `<g class="iso-solid" data-seamless=""${lit ? ' data-lit=""' : ""}>${list.map((q) => q.svg).join("")}</g>`;
  return { back: wrapG(quads.filter((q) => q.back)), front: wrapG(quads.filter((q) => !q.back)) };
}

/** Open impeller vanes on the face at s, from the eye to the tip, swept back against the rotation. */
export function vaneLines(face: number, rEye: number, rTip: number, count: number, height: [number, number], sweep: number, phase: number) {
  let base = "";
  let top = "";
  const steps = 12;
  for (let v = 0; v < count; v++) {
    const t0 = phase + (v / count) * TAU;
    const a: Flat[] = [];
    const b: Flat[] = [];
    for (let i = 0; i <= steps; i++) {
      const f = i / steps;
      const r = rEye + (rTip - rEye) * f;
      const t = t0 + sweep * Math.pow(f, 0.8);
      const h = height[0] + (height[1] - height[0]) * f;
      a.push(px(face, r, t));
      b.push(px(face + h, r, t));
    }
    base += line(a);
    top += line([a[0], ...b, a[a.length - 1]]);
  }
  return { base, top };
}

/** Turbine blades on the rim, and the phonic wheel's teeth: axial lines that turn with the shaft. */
export const turbineBlades = (phase: number) => bucket(G.ribsOf(F, TURBINE.b0, TURBINE.b1, TURBINE.tip, 44, P, { phase, twist: 0.22, fade: [0.02, 0.4] }) as { d: string; alpha: number }[]);
export const phonicTeeth = (phase: number) => bucket(G.ribsOf(F, PHONIC.s0, PHONIC.s1, PHONIC.r, 24, P, { phase, fade: [0.02, 0.4] }) as { d: string; alpha: number }[]);

/** A shaft key mark: a short axial line on the shaft at the coupling, so the bare shaft is seen to turn. */
export const TURBINE = { s0: -114, s1: -105, b0: -112.5, b1: -106.5, tip: 41, hub: 30 };
export const PHONIC = { s0: -32, s1: -29, r: 13 };
export const OX_IMPELLER = { back: [7, 10] as [number, number], tip: 29, eye: 12.5, hub: [10, 18] as [number, number], vanes: 7, height: [6, 2.6] as [number, number], sweep: -1.15 };
export const FUEL_IMPELLER = { back: [-66, -63] as [number, number], tip: 36, eye: 14.5, hub: [-63, -54] as [number, number], vanes: 8, height: [7, 3] as [number, number], sweep: -1.05 };

/* --------------------------------------------------------------------------------------- the dials */

export interface Dial {
  c: Point3; // centre of the face (top)
  r: number;
  max: number; // full-scale reading
}
const SWEEP = (270 * Math.PI) / 180;
const START = Math.PI + (45 * Math.PI) / 180; // zero at lower left as seen from above (radialTicks angle)

export function needleOf(dial: Dial, value: number) {
  const f = Math.max(0, Math.min(1.02, value / dial.max));
  const a = START + f * SWEEP;
  const [cx, cy, z] = dial.c;
  const tip: [number, number] = [cx + Math.sin(a) * dial.r * 0.78, cy - Math.cos(a) * dial.r * 0.78];
  const tail: [number, number] = [cx - Math.sin(a) * dial.r * 0.18, cy + Math.cos(a) * dial.r * 0.18];
  return lineOnTop(tail, tip, z + 0.15, P);
}

function dialArt(dial: Dial, base: number) {
  const [cx, cy, z] = dial.c;
  const r = dial.r;
  const ticks = radialTicks(cx, cy, r - 1.4, 40, 5, z, [0.9, 1.9], P, START, SWEEP);
  return [
    S(cylinder(cx, cy, r, base, z - base, P, 56, 0.5), { tone: "hi", crease: "lo", inner: Ln(sideArc(cx, cy, r, z - 2, P, 40), { tone: "faint" }) }),
    Ln(knurl(cx, cy, r, z - 2, z, 60, P, 0.3), { tone: "faint" }),
    Ln(ring(cx, cy, r - 0.9, z, P, 64), { tone: "lo" }),
    Ln(ticks.minor, { tone: "lo" }),
    Ln(ticks.major, { tone: "mid" }),
    Ln(ring(cx, cy, 1.1, z, P, 16), { tone: "hi" }),
  ].join("");
}

/* -------------------------------------------------------------------------------------- the pipes */

function pipe(route: Point3[], r: number, { bend = 2.8, tone = "hi", caps = true, maxLength = 400 }: { bend?: number; tone?: "hi" | "mid"; caps?: boolean | [boolean, boolean]; maxLength?: number } = {}) {
  const points = G.fillet(route, Math.max(3, r * bend), 9) as Point3[];
  const pieces = TUBE.tubePieces(points, r, P, { maxLength, caps }) as { mid: Point3 }[];
  return pieces
    .map((piece) => ({ d: G.dot3(piece.mid, V), svg: TUBE.tubeSvg(piece, { tone }) as string }))
    .sort((a, b) => a.d - b.d)
    .map((p) => p.svg)
    .join("");
}

/** A flange on a pipe end, its back face on the end, with a bolt circle on the face toward the viewer. */
function flangeOn(centre: Point3, axis: Point3, r: number, thick: number, boltCount = 8) {
  const Fl = G.frameAlong(centre, axis);
  const paths = G.disc(-thick / 2, thick / 2, r, Fl, P) as SolidPaths;
  const facing = G.dot3(G.unit3(axis), V);
  const face = facing > 0 ? thick / 2 : -thick / 2;
  const dots = Math.abs(facing) > 0.12 ? dotsSvg(G.dotsOf(Fl, face, r * 0.74, boltCount, P, { all: true }), { size: 0.45, tone: "mid" }) : "";
  return S(paths, { tone: "hi" }) + dots;
}

/** A port block on the bed with a flange on top, where a vertical line lands. */
function bedPort(x: number, y: number, r: number) {
  const block: Plan = { x: x - r - 3, y: y - r - 3, w: 2 * r + 6, d: 2 * r + 6, r: 1.5 };
  return [
    S(slabOf(block, BED_TOP, 5, P, 3, 0.5), { tone: "mid" }),
    dotsSvg(corners(block, 1.8).map(([bx, by]) => iso([bx, by, BED_TOP + 5], P)), { size: 0.45, tone: "mid" }),
  ].join("");
}

/* ---------------------------------------------------------------------------------- the assemblies */

export type PartId = "stand" | "exhaust" | "turbine" | "bearingT" | "fuel" | "seal" | "bearingP" | "oxygen" | "inducer" | "inlet" | "line";

export const PARTS: { id: PartId; name: string; about: string }[] = [
  { id: "exhaust", name: "Turbine exhaust duct", about: "carries the spent turbine gas away" },
  { id: "turbine", name: "Turbine", about: "hot gas expands through the nozzle ring and drives the bladed wheel; all the shaft power comes from here" },
  { id: "bearingT", name: "Turbine-end bearing", about: "a ball bearing that carries the shaft beside the turbine" },
  { id: "fuel", name: "Fuel pump", about: "an impeller and volute that raise the kerosene by 330 bar at design speed; its impeller is larger than the oxygen one because kerosene needs more head" },
  { id: "seal", name: "Seal package", about: "labyrinth seals with a purge between them keep the kerosene and the oxygen apart; the toothed wheel here passes the speed pickup" },
  { id: "bearingP", name: "Pump-end bearing", about: "a ball bearing between the two pumps, cooled by the propellant" },
  { id: "oxygen", name: "Oxygen pump", about: "the centrifugal impeller flings the oxygen into the volute, which collects it and slows it, turning its speed into pressure" },
  { id: "inducer", name: "Inducer", about: "an axial screw ahead of the impeller that tolerates some cavitation and raises the pressure enough for the impeller" },
  { id: "inlet", name: "Inlet housing", about: "the bore that guides the oxygen onto the inducer, with the inlet flange and its bolt circle" },
  { id: "line", name: "Inlet line and gauges", about: "the feed from the tank, with the inlet pressure gauge; the discharge gauge sits on the oxygen pump's outlet" },
  { id: "stand", name: "Test stand", about: "a bedplate on feet with two pedestals and the ports the lines land on" },
];

/** One painted item in an assembly: static markup or a live element named by key. */
export interface Item {
  part: PartId;
  lift?: boolean;
  svg?: string;
  live?: string;
}
export interface Slab {
  id: string;
  index: number; // steps from the seal package
  items: Item[];
}

/* Dials */
export const INLET_DIAL: Dial = { c: [80, 0, ZA + 31], r: 8.5, max: 8 };
export const DISCHARGE_DIAL: Dial = { c: [-5, 24, ZA - 42], r: 8.5, max: 400 };

function build(): { stand: string; slabs: Slab[]; halo: string } {
  const slabs: Slab[] = [];
  const add = (id: string, index: number, items: Item[]) => slabs.push({ id, index, items });

  /* ---- exhaust duct and hood (x -158 .. -120) */
  {
    const flange: Shell = { s0: -158, s1: -153, ri: [18, 18], ro: [26, 26], joined: true };
    const duct: Shell = { s0: -153, s1: -134, ri: [18, 18], ro: [21, 21], joined: true };
    const hood: Shell = { s0: -134, s1: -120, ri: [18, 40], ro: [21, 45] };
    const items: Item[] = [];
    for (const shell of [flange, duct, hood]) items.push({ part: "exhaust", svg: shellBack(shell) }, { part: "exhaust", svg: shellFront(shell) });
    add("exhaust", -4, items);
  }

  /* ---- turbine (x -120 .. -90): case, nozzle ring, bladed wheel, end wall, hot-gas inlet */
  {
    const items: Item[] = [];
    const caseA: Shell = { s0: -120, s1: -101, ri: [43, 43], ro: [48, 48], joined: true };
    const caseB: Shell = { s0: -101, s1: -96, ri: [43, 43], ro: [48, 48] };
    const wall: Shell = { s0: -96, s1: -90, ri: [9.8, 9.8], ro: [48, 48] };
    items.push({ part: "turbine", svg: shellBack(caseA) });
    // the wheel: nut, disc with its blade ring, shaft
    items.push({ part: "turbine", lift: true, svg: S(disc(-118, -114, 7)) });
    items.push({ part: "turbine", lift: true, svg: S(turned([[-114, 8.2], [-112.8, 8.2]]), { tone: "hi" }) });
    const wheel = [
      [-114, 13],
      [-112.5, 18],
      [-112.5, TURBINE.tip],
      [-106.5, TURBINE.tip],
      [-106.5, 18],
      [-105, 13],
    ];
    items.push({
      part: "turbine",
      lift: true,
      svg: S(turned(wheel), { tone: "hi", inner: Ln(circle(-106.5, TURBINE.hub), { tone: "faint" }) + Ln(arc(-109.5, TURBINE.tip), { tone: "faint" }) }),
    });
    items.push({ part: "turbine", lift: true, live: "turbineBlades" });
    items.push({ part: "turbine", lift: true, svg: S(disc(-105, -103, 7)) });
    items.push({ part: "turbine", svg: shellFront(caseA) });
    // nozzle ring: a stator ring of vanes just downstream of the wheel's inlet side (fixed in the case)
    items.push({ part: "turbine", svg: shellBack(caseB) });
    items.push({ part: "turbine", lift: true, svg: S(disc(-103, -101, 7)) });
    const nozzle = band(-102, -98.5, 9.8, 42.6);
    const vanes = fadedSvg(G.ribsOf(F, -102, -98.5, 42.6, 36, P, { phase: 0.1, twist: -0.3, fade: [0.02, 0.4] }) as { d: string; alpha: number }[], { tone: "lo" });
    items.push({ part: "turbine", svg: S(nozzle, { tone: "mid", inner: vanes + Ln(circle(-98.5, 30), { tone: "faint" }) }) + fadedSvg(G.spokesOf(F, -98.5, 30, 42.4, 36, P, { sweep: 0.12 }).split("M").filter(Boolean).map((d: string) => ({ d: "M" + d, alpha: 0.6 })), { tone: "faint" }) });
    items.push({ part: "turbine", lift: true, svg: S(disc(-98.5, -96, 7)) });
    items.push({ part: "turbine", svg: shellFront(caseB) });
    items.push({ part: "turbine", svg: shellBack(wall) });
    items.push({ part: "turbine", lift: true, svg: S(disc(-96, -90, 7)) });
    // hot-gas inlet: a duct from the bottom of the case, down to a port on the bed
    const hx = -104;
    const hy = 18;
    const top = ZA - Math.sqrt(48 * 48 - hy * hy) + 2;
    items.push({ part: "turbine", svg: pipe([[hx, hy, top], [hx, hy, BED_TOP + 10.5]], 6.5, { caps: [false, true] }) + flangeOn([hx, hy, BED_TOP + 7.75], [0, 0, 1], 10, 2.5) });
    items.push({ part: "turbine", svg: shellFront(wall) });
    add("turbine", -3, items);
  }

  /* ---- turbine-end bearing (x -90 .. -72) */
  {
    const housing: Shell = { s0: -90, s1: -72, ri: [18, 18], ro: [23, 23] };
    add("bearingT", -2, [
      { part: "bearingT", svg: shellBack(housing) },
      { part: "bearingT", lift: true, svg: S(disc(-90, -85, 7)) },
      { part: "bearingT", lift: true, svg: bearing(-85, -77) },
      { part: "bearingT", lift: true, svg: S(disc(-77, -72, 7)) },
      { part: "bearingT", svg: shellFront(housing) },
    ]);
  }

  /* ---- fuel pump (x -72 .. -34): back wall, volute, front wall, inlet chamber */
  {
    const grow = (t: number) => 7 * ((TAU - t) / Math.PI);
    const back: Shell = { s0: -72, s1: -67, ri: [9.8, 9.8], ro: [45, 45], grow };
    const volute: Shell = { s0: -67, s1: -51, ri: [39, 39], ro: [45, 45], grow };
    const front: Shell = { s0: -51, s1: -47, ri: [15.5, 15.5], ro: [45, 45], grow, joined: true };
    const chamber: Shell = { s0: -47, s1: -34, ri: [15.5, 15.5], ro: [28, 28] };
    const items: Item[] = [];
    // the kerosene lines run behind: discharge from the volute's far side, inlet into the chamber
    items.push({ part: "fuel", svg: pipe([[-59, -22, ZA - 40], [-59, -22, BED_TOP + 10.5]], 6, { caps: [false, true] }) + flangeOn([-59, -22, BED_TOP + 7.75], [0, 0, 1], 9.5, 2.5) });
    items.push({ part: "fuel", svg: pipe([[-40.5, -16, ZA - 22], [-40.5, -16, BED_TOP + 10.5]], 5.5, { caps: [false, true] }) + flangeOn([-40.5, -16, BED_TOP + 7.75], [0, 0, 1], 9, 2.5) });
    items.push({ part: "fuel", svg: shellBack(back) });
    items.push({ part: "fuel", lift: true, svg: S(disc(-72, -66, 7)) });
    items.push({ part: "fuel", svg: shellFront(back) });
    items.push({ part: "fuel", svg: shellBack(volute) });
    items.push({ part: "fuel", lift: true, svg: S(disc(...FUEL_IMPELLER.back, FUEL_IMPELLER.tip, { bevel: 0.4 }), { tone: "hi", inner: Ln(arc(-64.5, FUEL_IMPELLER.tip), { tone: "faint" }) }) });
    items.push({ part: "fuel", lift: true, live: "fuelVanes" });
    items.push({ part: "fuel", lift: true, svg: S(turned([[-63, 13.5], [-60, 12.6, 1], [-57, 11.4, 1], [-54, 10]])) });
    items.push({ part: "fuel", lift: true, svg: S(disc(-54, -51, 7)) });
    items.push({ part: "fuel", svg: shellFront(volute) });
    items.push({ part: "fuel", svg: shellBack(front) });
    items.push({ part: "fuel", lift: true, svg: S(disc(-51, -47, 7)) });
    items.push({ part: "fuel", svg: shellFront(front) });
    items.push({ part: "fuel", svg: shellBack(chamber) });
    items.push({ part: "fuel", lift: true, svg: S(disc(-47, -34, 7), { tone: "hi", inner: Ln(arc(-40.5, 7), { tone: "faint" }) }) });
    items.push({ part: "fuel", svg: shellFront(chamber) });
    add("fuel", -1, items);
  }

  /* ---- seal package (x -34 .. -14): phonic wheel, labyrinth runner, speed pickup, purge line */
  {
    const cavity: Shell = { s0: -34, s1: -27, ri: [14.5, 14.5], ro: [24, 24] };
    const laby: Shell = { s0: -27, s1: -14, ri: [11.8, 11.8], ro: [24, 24] };
    const items: Item[] = [];
    items.push({ part: "seal", svg: shellBack(cavity) });
    items.push({ part: "seal", lift: true, svg: S(disc(-34, PHONIC.s0, 7)) });
    items.push({ part: "seal", lift: true, svg: S(disc(PHONIC.s0, PHONIC.s1, PHONIC.r, { bevel: 0.3 }), { tone: "hi" }) });
    items.push({ part: "seal", lift: true, live: "phonicTeeth" });
    items.push({ part: "seal", lift: true, svg: S(disc(PHONIC.s1, -27, 7)) });
    items.push({ part: "seal", svg: shellFront(cavity) });
    items.push({ part: "seal", svg: shellBack(laby) });
    // the runner: a sleeve with knife-edge teeth, in two groups with the purge groove between
    const teeth = [-25.5, -23, -20.5, -17.5, -15];
    let s = -27;
    const runner: string[] = [];
    for (const tooth of teeth) {
      runner.push(S(disc(s, tooth, 9.2)));
      runner.push(S(disc(tooth, tooth + 0.9, 11.2)));
      s = tooth + 0.9;
    }
    runner.push(S(disc(s, -14, 9.2)));
    items.push({ part: "seal", lift: true, svg: runner.join("") });
    items.push({ part: "seal", svg: shellFront(laby) });
    // speed pickup through the near wall at the phonic wheel, with its cable to a junction box on the bed
    const tp = TAU - 0.62;
    const radial = G.radialOf(F, tp) as V3;
    const PF = G.frameAlong(at(-30.5, 0, tp), radial);
    const pickup = [
      S(G.disc(23.4, 26.5, 4.6, PF, P) as SolidPaths, { tone: "mid" }),
      S(G.disc(26.5, 29.5, 4.1, PF, P) as SolidPaths, { tone: "hi" }),
      S(G.disc(29.5, 35, 2.9, PF, P) as SolidPaths, { tone: "hi", inner: Ln(G.arcOf(PF, 32, 2.9, P) as string, { tone: "faint" }) }),
      S(G.disc(35, 37.5, 2.2, PF, P) as SolidPaths, { tone: "hi" }),
    ].join("");
    const tipP = at(-30.5, 37.5, tp);
    const cable = pipe([tipP, G.add3(tipP, G.mul3(radial, 3)) as Point3, [-30.5, 42, BED_TOP + 12], [-30.5, 42, BED_TOP + 9]], 0.65, { bend: 6, tone: "mid" });
    items.push({ part: "seal", svg: pickup + cable });
    // purge line: helium into the groove between the seals
    const tg = TAU - 0.3;
    const pr = G.radialOf(F, tg) as V3;
    const PB = G.frameAlong(at(-19, 0, tg), pr);
    const boss = S(G.disc(23.6, 27, 3.2, PB, P) as SolidPaths, { tone: "mid" }) + Ln(G.circleOf(PB, 27, 1.5, P) as string, { tone: "faint" });
    const bossEnd = at(-19, 27, tg);
    const purge = pipe([bossEnd, G.add3(bossEnd, G.mul3(pr, 4)) as Point3, [-19, PURGE_Y, BED_TOP + 20], [-19, PURGE_Y, BED_TOP + 1.6]], 1.3, { bend: 5 });
    items.push({ part: "seal", svg: boss + purge });
    add("seal", 0, items);
  }

  /* ---- pump-end bearing (x -14 .. 2) */
  {
    const housing: Shell = { s0: -14, s1: 2, ri: [18, 18], ro: [23, 23] };
    add("bearingP", 1, [
      { part: "bearingP", svg: shellBack(housing) },
      { part: "bearingP", lift: true, svg: S(disc(-14, -10, 7)) },
      { part: "bearingP", lift: true, svg: bearing(-10, -2) },
      { part: "bearingP", lift: true, svg: S(disc(-2, 2, 7)) },
      { part: "bearingP", svg: shellFront(housing) },
    ]);
  }

  /* ---- oxygen pump (x 2 .. 24) */
  {
    const grow = (t: number) => 6 * ((TAU - t) / Math.PI);
    const back: Shell = { s0: 2, s1: 6, ri: [9.8, 9.8], ro: [37, 37], grow };
    const volute: Shell = { s0: 6, s1: 20, ri: [32, 32], ro: [37, 37], grow };
    const front: Shell = { s0: 20, s1: 24, ri: [13.6, 13.6], ro: [37, 37], grow };
    const items: Item[] = [];
    items.push({ part: "oxygen", svg: shellBack(back) });
    items.push({ part: "oxygen", lift: true, svg: S(disc(2, 7, 7)) });
    items.push({ part: "oxygen", svg: shellFront(back) });
    items.push({ part: "oxygen", svg: shellBack(volute) });
    items.push({ part: "oxygen", lift: true, svg: S(disc(...OX_IMPELLER.back, OX_IMPELLER.tip, { bevel: 0.4 }), { tone: "hi", inner: Ln(arc(8.5, OX_IMPELLER.tip), { tone: "faint" }) }) });
    items.push({ part: "oxygen", lift: true, live: "oxVanes" });
    items.push({ part: "oxygen", lift: true, svg: S(turned([[10, 11.5], [13, 10.7, 1], [16, 9.6, 1], [18, 8.6]])) });
    items.push({ part: "oxygen", lift: true, svg: S(disc(18, 20, 7)) });
    // discharge: down from the bottom of the volute to a port on the bed
    const dx = 13;
    const dy = 18;
    const dTop = ZA - Math.sqrt(37 * 37 - dy * dy) + 2;
    items.push({ part: "oxygen", svg: pipe([[dx, dy, dTop], [dx, dy, BED_TOP + 10.5]], 6.5, { caps: [false, true] }) + flangeOn([dx, dy, BED_TOP + 7.75], [0, 0, 1], 10, 2.5) });
    items.push({ part: "oxygen", svg: shellFront(volute) });
    items.push({ part: "oxygen", svg: shellBack(front) });
    items.push({ part: "oxygen", lift: true, svg: S(disc(20, 24, 7)) });
    items.push({ part: "oxygen", svg: shellFront(front) });
    // discharge gauge: a sense tap on the discharge pipe, a stem, a face-up dial
    const tap: Point3 = [dx - 6.5, dy, DISCHARGE_DIAL.c[2] - 12];
    const tapEnd: Point3 = [DISCHARGE_DIAL.c[0], dy, tap[2]];
    const ball: Point3 = [tapEnd[0] - 0.4, dy, tap[2]];
    const stemTop = DISCHARGE_DIAL.c[2] - 5;
    const gauge = [
      pipe([tap, [tapEnd[0] + 1.8, dy, tap[2]]], 1.4, { caps: [false, true] }),
      S(G.sphereOf(ball, 2.4, P) as SolidPaths, { tone: "hi" }),
      S(cylinder(DISCHARGE_DIAL.c[0], dy, 1.5, tap[2] + 2, stemTop - tap[2] - 2, P, 18), { tone: "hi" }),
      S(cylinder(DISCHARGE_DIAL.c[0], dy, 3.2, stemTop - 1.5, 1.5, P, 6), { tone: "mid" }),
      dialArt(DISCHARGE_DIAL, stemTop),
    ].join("");
    items.push({ part: "line", svg: gauge }, { part: "line", live: "dischargeNeedle" });
    add("oxygen", 2, items);
  }

  /* ---- inlet housing with the inducer (x 24 .. 61) */
  {
    const bore: Shell = { s0: 24, s1: 56, ri: [16, 16], ro: [21.5, 21.5], joined: true };
    const flange: Shell = { s0: 56, s1: 61, ri: [16, 16], ro: [29, 29] };
    const items: Item[] = [];
    items.push({ part: "inlet", svg: shellBack(bore) });
    items.push({ part: "inducer", lift: true, svg: S(disc(24, INDUCER.s0, 7)) });
    items.push({ part: "inducer", lift: true, live: "inducerBack" });
    items.push({ part: "inducer", lift: true, live: "inducerHub" });
    items.push({ part: "inducer", lift: true, live: "inducerFront" });
    items.push({ part: "inlet", svg: shellFront(bore) });
    items.push({ part: "inlet", svg: shellBack(flange) });
    // the bolts of the lower half only: the upper half of this flange went with the top of the casing
    const lower = Array.from({ length: 12 }, (_, i) => 0.13 + (i / 12) * TAU).filter((t) => Math.sin(t) < 0);
    items.push({ part: "inlet", svg: shellFront(flange) + dotsSvg(lower.map((t) => px(61, 25, t)), { size: 0.5, tone: "mid" }) });
    // housing foot on the inlet pedestal
    const foot: Plan = { x: 30, y: -9, w: 18, d: 18, r: 1.5 };
    items.unshift({ part: "inlet", svg: S(slabOf(foot, PED_TOP, ZA - 21 - PED_TOP + 1.5, P, 3, 0.4), { tone: "mid" }) + dotsSvg(corners(foot, 2.6).map(([x, y]) => iso([x, y, PED_TOP + 0.4], P)), { size: 0.5, tone: "mid" }) });
    add("inlet", 3, items);
  }

  /* ---- inlet line: mating flange, spool, elbow down to the bed, the inlet gauge on top */
  {
    const items: Item[] = [];
    items.push({ part: "line", svg: S(band(61, 66, 13, 29), { tone: "hi" }) + bolts(66, 25, 12, { all: true, phase: 0.13 }) + Ln(circle(66, 14.2), { tone: "faint" }) });
    const route: Point3[] = [
      [66, 0, ZA],
      [100, 0, ZA],
      [100, 0, BED_TOP + 10.5],
    ];
    items.push({ part: "line", svg: pipe(route, 13, { bend: 2.1 }) + flangeOn([100, 0, BED_TOP + 7.75], [0, 0, 1], 18, 2.5) });
    // gauge boss on top of the spool
    const [gx, gy] = [INLET_DIAL.c[0], INLET_DIAL.c[1]];
    const base = ZA + 12.4;
    const stemTop = INLET_DIAL.c[2] - 5;
    items.push({
      part: "line",
      svg: [
        S(cylinder(gx, gy, 3.4, base, 2.6, P, 24, 0.3), { tone: "mid" }),
        S(cylinder(gx, gy, 1.5, base + 2.6, stemTop - base - 4.1, P, 18), { tone: "hi" }),
        S(cylinder(gx, gy, 3.2, stemTop - 1.5, 1.5, P, 6), { tone: "mid" }),
        dialArt(INLET_DIAL, stemTop),
      ].join(""),
    });
    items.push({ part: "line", live: "inletNeedle" });
    add("line", 4, items);
  }

  return { stand: standArt(), slabs, halo: haloOf(BED, -6, 14, P) };
}

/* ------------------------------------------------------------------------------------------ stand */

const BED: Plan = { x: -168, y: -40, w: 294, d: 106, r: 6 };
const PED_TOP = 44;
const PURGE_Y = 32;

function standArt() {
  const out: string[] = [];
  // feet
  const feet = corners(BED, 16).sort((a, b) => G.dot3([a[0], a[1], 0], V) - G.dot3([b[0], b[1], 0], V));
  for (const [x, y] of feet) {
    out.push(S(cylinder(x, y, 7, -6, 1.6, P, 28), { tone: "lo" }));
    out.push(S(cylinder(x, y, 5.2, -4.4, 4.4, P, 28), { tone: "mid" }));
  }
  out.push(S(slabOf(BED, 0, BED_TOP, P, 8, 1.4), { tone: "mid" }));
  out.push(Ln(planOutline(insetPlan(BED, 5), BED_TOP, P), { tone: "faint" }));
  for (const [x, y] of corners(BED, 10)) {
    out.push(Ln(ring(x, y, 2.2, BED_TOP, P, 18), { tone: "lo" }));
    out.push(dotsSvg([iso([x, y, BED_TOP], P)], { size: 0.5, tone: "mid" }));
  }
  // ruler strip along the front edge
  const strip: Plan = { x: -150, y: BED.y + BED.d - 13, w: 200, d: 6, r: 1 };
  out.push(S(slabOf(strip, BED_TOP, 0.6, P, 3), { tone: "lo", crease: "none" }));
  const t = topTicks(strip.x + 4, strip.x + strip.w - 4, 4, 5, strip.y + 0.6, BED_TOP + 0.6, [1.8, 3.4], P);
  out.push(Ln(t.minor, { tone: "lo" }), Ln(t.major, { tone: "mid" }));
  // label plate
  const label: Plan = { x: 70, y: BED.y + BED.d - 22, w: 34, d: 14, r: 1.2 };
  out.push(S(slabOf(label, BED_TOP, 0.8, P, 4), { tone: "mid" }));
  out.push(Ln(planOutline(insetPlan(label, 1.6), BED_TOP + 0.8, P, 4), { tone: "faint" }));
  for (const [i, w] of [20, 14, 17].entries()) out.push(Ln(lineOnTop([label.x + 4, label.y + 4 + i * 3], [label.x + 4 + w, label.y + 4 + i * 3], BED_TOP + 0.8, P), { tone: "lo", free: true }));
  out.push(dotsSvg([iso([label.x + 2.4, label.y + 2.4, BED_TOP + 0.8], P), iso([label.x + label.w - 2.4, label.y + label.d - 2.4, BED_TOP + 0.8], P)], { size: 0.45, tone: "mid" }));
  // ports where the lines land
  out.push(bedPort(-59, -22, 9.5), bedPort(-40.5, -16, 9), bedPort(-104, 18, 10), bedPort(13, 18, 10), bedPort(100, 0, 18));
  // junction box for the pickup and a stud for the purge line
  const box: Plan = { x: -38, y: 36, w: 15, d: 12, r: 1.2 };
  out.push(S(slabOf(box, BED_TOP, 6, P, 3, 0.4), { tone: "mid" }));
  out.push(Ln(planOutline(insetPlan(box, 1.5), BED_TOP + 6, P, 3), { tone: "faint" }));
  out.push(S(cylinder(-19, PURGE_Y, 3, BED_TOP, 1.6, P, 16), { tone: "mid" }));
  // pedestals under the turbine case and the inlet housing
  for (const plan of [
    { x: -122, y: -14, w: 26, d: 28, r: 2 },
    { x: 26, y: -13, w: 26, d: 26, r: 2 },
  ] as Plan[]) {
    out.push(S(slabOf({ ...plan, x: plan.x - 3, y: plan.y - 3, w: plan.w + 6, d: plan.d + 6 }, BED_TOP, 3, P, 4, 0.5), { tone: "mid" }));
    out.push(S(slabOf(plan, BED_TOP + 3, PED_TOP - BED_TOP - 3, P, 4, 0.6), { tone: "mid", inner: Ln(sideSeamOf(plan, PED_TOP - 4), { tone: "faint" }) }));
    out.push(dotsSvg(corners({ ...plan, x: plan.x - 3, y: plan.y - 3, w: plan.w + 6, d: plan.d + 6 }, 1.8).map(([x, y]) => iso([x, y, BED_TOP + 3], P)), { size: 0.5, tone: "mid" }));
  }
  return out.join("");
}

const sideSeamOf = (plan: Plan, z: number) => sideSeam(plan, z, P, 4);

/* Turbine-case foot, drawn with the turbine assembly */
export const TURBINE_FOOT = (() => {
  const foot: Plan = { x: -119, y: -11, w: 20, d: 22, r: 1.5 };
  return S(slabOf(foot, PED_TOP, ZA - 48 - PED_TOP + 2, P, 3, 0.4), { tone: "mid" }) + dotsSvg(corners(foot, 2.6).map(([x, y]) => iso([x, y, PED_TOP + 0.4], P)), { size: 0.5, tone: "mid" });
})();

export const ART = build();
ART.slabs.find((slab) => slab.id === "turbine")!.items.unshift({ part: "turbine", svg: TURBINE_FOOT });

const HUB_PROFILE = [
    [INDUCER.s0, 7],
    [INDUCER.s0 + 1, INDUCER.hub],
    [INDUCER.s1, INDUCER.hub],
    [INDUCER.s1 + 1.5, 6.2, 1],
    [INDUCER.s1 + 3, 5.2, 1],
    [INDUCER.s1 + 4.5, 3.6, 1],
    [INDUCER.s1 + 5.6, 1.4, 1],
];
/** The inducer's hub and nose, plain and lit (cavitating). */
export const INDUCER_HUB = { plain: S(turned(HUB_PROFILE), { tone: "hi" }), lit: S(turned(HUB_PROFILE), { tone: "hi", lit: true }) };
