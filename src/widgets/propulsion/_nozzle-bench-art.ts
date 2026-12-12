/**
 * Geometry of the nozzle-bench figure: a thrust chamber turned from one piece, bolted by its injector flange to an
 * angle plate on a surface plate, with a vernier caliper standing across the exit lip, a steel rule under it, a
 * rider marking the 15° reference cone, a ball gauge in the throat and three thumbwheels for the three driving
 * dimensions.
 *
 * World units: the drawing keeps the throat the same size (1 throat radius = U units), so ε and the bell length
 * change the shape and size of the part on the bench, while the throat diameter changes only the true size: the
 * graduations on the rule and on the caliper beam close up as the throat grows. x runs along the axis (flow
 * toward +x, throat at x = 0), y across the plate (toward the viewer) and z up from the plate's top.
 *
 * Static parts are built once at module load. The parts that depend on the driving dimensions (the turned part,
 * the graduations, the knurls that turn) are rebuilt by the functions at the end, which the live figure calls
 * only when a dimension has moved.
 */
import {
  G as LATHE,
  corners,
  cylinder,
  fitProjection,
  insetPlan,
  iso,
  onTop,
  pathOf,
  planOutline,
  ring,
  segment,
  slabOf,
  type Flat,
  type Plan,
  type Point3,
  type Projection,
  type SolidPaths,
} from "../lib/iso";
import { FLANGE_R, FLANGE_THICK, LIP_LENGTH, LIP_PROUD, R_CHAMBER, RANGES, WALL_CHAMBER, WALL_EXIT, contour, type Contour } from "./_nozzle-bench-model";

/** World units per throat radius. */
export const U = 6;
export const WIDTH = 640;
export const HEIGHT = 420;
const AZIMUTH = 62;

/** Clearance from the plate's top to the bottom of the exit lip: the part is set at this height on the angle plate. */
export const CLEAR = 2.6;
/** Outer radius of the exit lip, throat radii. */
export const lipRadius = (eps: number) => Math.sqrt(eps) + WALL_EXIT + LIP_PROUD;
/** Height of the axis above the plate, throat radii. */
export const axisHeight = (eps: number) => CLEAR + lipRadius(eps);

const MAX_LIP = lipRadius(RANGES.eps[1]);
const MAX_LENGTH = contour(RANGES.eps[1], RANGES.pct[1]).length;

// The lathe is plain JavaScript; its option objects are wider than what TypeScript infers from its defaults.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const G: any = LATHE;

const plan = (x: number, y: number, w: number, d: number, r: number): Plan => ({ x: x * U, y: y * U, w: w * U, d: d * U, r: r * U });
const w3 = (x: number, y: number, z: number): Point3 => [x * U, y * U, z * U];

// ---------------------------------------------------------------------------------------------- layout (throat radii)
const PLATE = plan(-11.4, -8.2, 53.6, 19.2, 1.4);
const PLATE_H = 2.2 * U;
const FOOT_H = 0.9 * U;

/** Angle plate: the web's working face is the plane x = FACE, against which the injector flange is bolted. */
const FACE = -5.14;
const WEB_T = 1.4;
const WEB_Y = 5.6;
const WEB_H = MAX_LIP + CLEAR + FLANGE_R + 0.6 + (axisHeight(RANGES.eps[1]) - CLEAR - MAX_LIP);
const BASE_X = -10.6;
const SLOT_Y = 1.77;

/** Steel rule under the axis, zero at the throat plane. */
const RULE_Y = 0.9;
const RULE_D = 1.6;
const RULE_T = 0.14;
const RULE_END = MAX_LENGTH + 2.4;

/** Caliper: beam centre a little downstream of the exit plane, in the plane of the axis. */
const BEAM_GAP = 0.78;
const BEAM_W = 0.8;
const BEAM_T = 0.24;
const JAW = 0.7;
const BEAM_TOP = CLEAR + 2 * MAX_LIP + 2.6;
const BASE_TOP = 1.2;
const SLIDER_H = 1.7;

/** Thumbwheels on the front of the plate: throat diameter, area ratio, bell length. */
export const WHEELS = [13.5, 18.5, 23.5];
const WHEEL_Y = 8.3;
const WHEEL_R = 1.35;
const WHEEL_Z = 2.0;
const WHEEL_HALF = 0.42;

function fit(): Projection {
  const points: Point3[] = [];
  for (const x of [PLATE.x, PLATE.x + PLATE.w]) for (const y of [PLATE.y, PLATE.y + PLATE.d]) for (const z of [-PLATE_H - FOOT_H, 0]) points.push([x, y, z]);
  const MIN_LENGTH = contour(RANGES.eps[0], RANGES.pct[0]).length;
  points.push(w3(BASE_X, -WEB_Y, WEB_H), w3(FACE, WEB_Y, WEB_H), w3(MAX_LENGTH + BEAM_GAP, 0, BEAM_TOP + 0.6), w3(MIN_LENGTH + BEAM_GAP, 0, BEAM_TOP + 0.6));
  const top = axisHeight(RANGES.eps[1]);
  for (const a of [0, 0.5, 1, 1.5, 2, 2.5, 3]) points.push(w3(MAX_LENGTH, -MAX_LIP * Math.cos(a), top + MAX_LIP * Math.sin(a)));
  return fitProjection(points, WIDTH, HEIGHT, { pad: 18, azimuth: AZIMUTH });
}

export const P = fit();
export const at = (p: Point3): Flat => iso(p, P);
const atR = (x: number, y: number, z: number) => at(w3(x, y, z));
const fine = (v: number) => Math.round(v * 100) / 100;
/** Screen offset of a world move (throat radii). */
export function shift(dx: number, dy: number, dz: number) {
  const o = at([0, 0, 0]);
  const p = at(w3(dx, dy, dz));
  return `translate(${fine(p[0] - o[0])} ${fine(p[1] - o[1])})`;
}

const slab = (p: Plan, z: number, h: number, steps = 4, bevel = 0) => slabOf(p, z * U, h * U, P, steps, bevel);
const along = (axis: Point3, o: Point3) => {
  // A frame on a world axis with angle 0 toward +z where possible, so that knurl phases mean something.
  const up: Point3 = Math.abs(axis[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1];
  const v = G.unit3(G.cross3(axis, up));
  return G.frameOf(o, axis, up, v);
};
const join = (list: string[]) => list.filter(Boolean).join("");

// ---------------------------------------------------------------------------------------------- the surface plate
const FEET = corners(PLATE, 2.6 * U);
const SCREWS = corners(PLATE, 1.25 * U);
const LABEL = plan(-10.2, 7.0, 6.0, 2.3, 0.25);
const NOTE = plan(-3.4, 7.2, 3.2, 2.0, 0.2);

export const PLATE_ART = {
  halo: slabOf(insetPlan(PLATE, -0.6 * U), -PLATE_H - FOOT_H, PLATE_H, P).fill,
  feet: [...FEET]
    .sort((a, b) => G.dot3([a[0], a[1], 0], G.viewOf(P)) - G.dot3([b[0], b[1], 0], G.viewOf(P)))
    .map(([x, y]) => ({
      pad: cylinder(x, y, 1.5 * U, -PLATE_H - FOOT_H, 0.25 * U, P, 28),
      foot: cylinder(x, y, 1.15 * U, -PLATE_H - FOOT_H + 0.25 * U, FOOT_H - 0.25 * U, P, 28),
    })),
  slab: slabOf(PLATE, -PLATE_H, PLATE_H, P, 8, 1.6),
  groove: planOutline(insetPlan(PLATE, 0.7 * U), 0, P),
  screwRings: join(SCREWS.map(([x, y]) => ring(x, y, 0.42 * U, 0, P, 18))),
  screws: SCREWS.map(([x, y]) => at([x, y, 0])),
  label: slab(LABEL, 0, 0.1, 3),
  labelLine: planOutline(insetPlan(LABEL, 0.25 * U), 0.1 * U, P),
  labelRule: join([0, 1, 2].map((row) => onTop([[LABEL.x + 1.1 * U, LABEL.y + (0.75 + row * 0.42) * U], [LABEL.x + (row === 1 ? 3.6 : 5.0) * U, LABEL.y + (0.75 + row * 0.42) * U]], 0.1 * U, P))),
  labelScrews: [at([LABEL.x + 0.5 * U, LABEL.y + LABEL.d / 2, 0.1 * U]), at([LABEL.x + LABEL.w - 0.5 * U, LABEL.y + LABEL.d / 2, 0.1 * U])],
  note: slab(NOTE, 0, 0.1, 3),
  noteLine: planOutline(insetPlan(NOTE, 0.22 * U), 0.1 * U, P),
  noteRule: join([0, 1].map((row) => onTop([[NOTE.x + 0.6 * U, NOTE.y + (0.75 + row * 0.5) * U], [NOTE.x + (row ? 2.0 : 2.7) * U, NOTE.y + (0.75 + row * 0.5) * U]], 0.1 * U, P))),
};

// ---------------------------------------------------------------------------------------------- the angle plate
const AP_BASE = plan(BASE_X, -WEB_Y, FACE - WEB_T - BASE_X + 0.01, WEB_Y * 2, 0.25);
const AP_WEB = plan(FACE - WEB_T, -WEB_Y, WEB_T, WEB_Y * 2, 0.2);
const GUSSET_Y = [-4.4, 3.6];
const gusset = (y0: number) => {
  const F = G.frameOf(w3(0, y0, 0), [0, 1, 0], [1, 0, 0], [0, 0, 1]);
  const poly: [number, number][] = [
    [(FACE - WEB_T) * U, 1.1 * U],
    [(BASE_X + 0.4) * U, 1.1 * U],
    [(FACE - WEB_T) * U, (WEB_H - 3) * U],
  ];
  return G.prismOf(F, poly, 0, 0.8 * U, P) as SolidPaths;
};
/** A slot on the web's working face (the plane x = FACE): a closed outline, so it has no ends. */
function faceSlot(y: number, half: number, z0: number, z1: number) {
  const pts: Flat[] = [];
  const steps = 8;
  for (let i = 0; i <= steps; i++) {
    const a = Math.PI + (i / steps) * Math.PI;
    pts.push(atR(FACE, y + half * Math.cos(a), z0 + half * Math.sin(a) + half));
  }
  for (let i = 0; i <= steps; i++) {
    const a = (i / steps) * Math.PI;
    pts.push(atR(FACE, y + half * Math.cos(a), z1 + half * Math.sin(a) - half));
  }
  return pathOf(pts, true);
}

const SLOT_LOW = 1.4;
const SLOT_HIGH = WEB_H - 1.0;

export const ANGLE_ART = {
  base: slab(AP_BASE, 0, 1.1, 3, 0.4),
  baseScrews: [-3.8, 3.8].map((y) => atR(BASE_X + 1.3, y, 1.1)),
  baseRings: join([-3.8, 3.8].map((y) => ring((BASE_X + 1.3) * U, y * U, 0.45 * U, 1.1 * U, P, 16))),
  gussets: GUSSET_Y.map(gusset),
  web: slab(AP_WEB, 0, WEB_H, 3, 0.4),
  slots: join([faceSlot(-SLOT_Y, 0.26, SLOT_LOW, SLOT_HIGH), faceSlot(SLOT_Y, 0.26, SLOT_LOW, SLOT_HIGH), faceSlot(0, 0.5, SLOT_LOW + 1.2, SLOT_HIGH - 1.2)]),
};

// ---------------------------------------------------------------------------------------------- the rule
const RULE = plan(-0.02, RULE_Y, RULE_END, RULE_D, 0.08);
export const RULE_ART = {
  body: slab(RULE, 0, RULE_T, 2, 0),
  hang: join([0.5, RULE_END - 0.5].map((x) => ring((x - 0.02) * U, (RULE_Y + RULE_D - 0.35) * U, 0.16 * U, RULE_T * U, P, 14))),
};

/**
 * Graduations of the rule in meters, true for throat diameter Dt: a tick every 5 cm (faded out where they would
 * crowd), longer every 10 cm and longest every 50 cm, rooted on the rule's back edge.
 */
export function ruleTicks(Dt: number) {
  const perMeter = (U * 2) / Dt;
  const edge = RULE_Y * U + 0.02 * U;
  const z = RULE_T * U;
  const end = (RULE_END - 0.3) * U;
  const fine5: string[] = [];
  const mid: string[] = [];
  const big: string[] = [];
  const spacing = 0.05 * perMeter;
  for (let i = 0; i * spacing <= end; i++) {
    const x = i * spacing;
    if (x < 0.15 * U) continue;
    const isBig = i % 10 === 0;
    const isMid = i % 2 === 0;
    const len = (isBig ? 0.85 : isMid ? 0.55 : 0.32) * U;
    (isBig ? big : isMid ? mid : fine5).push(onTop([[x, edge], [x, edge + len]], z, P));
  }
  const alpha = Math.max(0, Math.min(1, (spacing - 2.6) / 2.4));
  return { fine: join(fine5), fineAlpha: Math.round(alpha * 100) / 100, mid: join(mid), big: join(big), zero: onTop([[0.06 * U, edge], [0.06 * U, edge + RULE_D * U * 0.9]], z, P) };
}

// ---------------------------------------------------------------------------------------------- the rider (15° cone)
/** A small clamp on the rule's front edge, built at x = 0 and moved to the reference cone's length. */
export const RIDER_ART = (() => {
  const body = plan(-0.36, RULE_Y + 0.75, 0.72, RULE_D - 0.75 + 0.35, 0.1);
  const lug = plan(-0.36, RULE_Y + RULE_D + 0.0, 0.72, 0.35, 0.06);
  return {
    body: slab(body, RULE_T, 0.42, 3, 0.15),
    lug: slab(lug, -0.12, 0.3, 2),
    screw: cylinder(0, (RULE_Y + RULE_D - 0.25) * U, 0.2 * U, (RULE_T + 0.42) * U, 0.32 * U, P, 16),
    knurl: G.ribsOf(along([0, 0, 1], w3(0, RULE_Y + RULE_D - 0.25, 0)), (RULE_T + 0.42) * U, (RULE_T + 0.74) * U, 0.2 * U, 12, P, { fade: [0.1, 0.55] }) as { d: string; alpha: number }[],
    index: onTop([[0, (RULE_Y + 0.75) * U], [0, (RULE_Y + 1.05) * U]], (RULE_T + 0.42) * U, P),
    foot: segment(w3(0, RULE_Y + 0.75, RULE_T + 0.42), w3(0, RULE_Y + 0.75, RULE_T), P),
  };
})();

// ---------------------------------------------------------------------------------------------- the caliper
/**
 * The caliper stands on a small base on the plate, its beam upright in the plane of the axis, a little downstream
 * of the exit. The fixed jaw reaches back under the exit lip (its top face is the measuring face, at the clearance
 * height); the slider's jaw rests on top of the lip. Built with the beam at x = 0; the figure moves it to the exit,
 * and moves the slider up by the measured diameter.
 */
const JAW_REACH = BEAM_GAP + 1.05;
/** Clip a convex polygon to lo <= x <= hi. */
function clipX(poly: [number, number][], lo: number, hi: number) {
  const cut = (list: [number, number][], keep: (p: [number, number]) => boolean, edge: number) => {
    const out: [number, number][] = [];
    for (let i = 0; i < list.length; i++) {
      const a = list[i]!;
      const b = list[(i + 1) % list.length]!;
      if (keep(a)) out.push(a);
      if (keep(a) !== keep(b)) {
        const t = (edge - a[0]) / (b[0] - a[0]);
        out.push([edge, a[1] + (b[1] - a[1]) * t]);
      }
    }
    return out;
  };
  return cut(cut(poly, (p) => p[0] >= lo, lo), (p) => p[0] <= hi, hi);
}
/**
 * A jaw: a plate in the plane of the beam reaching back over the exit lip. Its measuring face is flat and the other
 * side tapers toward the tip. `from`, `to` cut it along x (the tip under the lip is drawn on its own, since in the
 * whole view the near half of the lip hides it).
 */
const jawPrism = (z0: number, z1: number, measureTop: boolean, from = -JAW_REACH, to = BEAM_W / 2) => {
  const F = G.frameOf(w3(0, -BEAM_T / 2, 0), [0, 1, 0], [1, 0, 0], [0, 0, 1]);
  const left = -JAW_REACH;
  const right = BEAM_W / 2;
  const poly: [number, number][] = measureTop
    ? [
        [left, z1],
        [right, z1],
        [right, z0 - 0.15],
        [left + 0.9, z0],
        [left, z1 - 0.28],
      ]
    : [
        [left, z0],
        [left, z0 + 0.28],
        [left + 0.9, z1],
        [right, z1 + 0.15],
        [right, z0],
      ];
  const piece = clipX(poly, from, to).map(([x, z]) => [x * U, z * U] as [number, number]);
  return G.prismOf(F, piece, 0, BEAM_T * U, P) as SolidPaths;
};

const BEAM = plan(-BEAM_W / 2, -BEAM_T / 2, BEAM_W, BEAM_T, 0.04);
const SLIDER = plan(-BEAM_W / 2 - 0.16, -BEAM_T / 2 - 0.12, BEAM_W + 0.32, BEAM_T + 0.24, 0.08);
const CAL_BASE = plan(-0.75, -0.75, 1.5, 1.5, 0.15);
const POINTER = plan(-BEAM_GAP - 0.06, 0.6, 0.62, RULE_Y + 0.75 - 0.6, 0.05);
/** Height of the slider's measuring face above the plate for a lip of outer radius R. */
export const sliderLift = (R: number) => 2 * R;

export const CALIPER_ART = {
  base: slab(CAL_BASE, 0, BASE_TOP, 3, 0.2),
  baseScrews: [atR(-0.45, -0.45, BASE_TOP), atR(0.45, -0.45, BASE_TOP), atR(-0.45, 0.45, BASE_TOP), atR(0.45, 0.45, BASE_TOP)],
  thumb: (() => {
    const F = along([1, 0, 0], w3(0.75, 0, 0.62));
    return { neck: G.disc(0, 0.22 * U, 0.14 * U, F, P), head: G.disc(0.22 * U, 0.52 * U, 0.3 * U, F, P), knurl: G.ribsOf(F, 0.22 * U, 0.52 * U, 0.3 * U, 18, P, { fade: [0.1, 0.55], seams: true }) };
  })(),
  pointer: slab(POINTER, RULE_T + 0.02, 0.1, 2),
  pointerIndex: onTop([[(-BEAM_GAP) * U, (0.7) * U], [(-BEAM_GAP) * U, (RULE_Y + 0.75) * U]], (RULE_T + 0.12) * U, P),
  fixedTip: jawPrism(CLEAR - JAW, CLEAR, true, -JAW_REACH, -BEAM_GAP),
  fixedJaw: jawPrism(CLEAR - JAW, CLEAR, true, -BEAM_GAP, BEAM_W / 2),
  /** The beam is drawn in two pieces around the slider (below it and above it), rebuilt as the slider moves. */
  beamBelow: (z1: number) => slab(BEAM, BASE_TOP - 0.05, Math.max(0.05, z1 - BASE_TOP + 0.05), 2),
  beamAbove: (z0: number) => slab(BEAM, z0, Math.max(0.05, BEAM_TOP - z0), 2, 0.12),
  beamTop: BEAM_TOP,
  /** Slider, its jaw and the locking screw, built with the measuring face at z = CLEAR (zero reading). */
  slider: slab(SLIDER, CLEAR, SLIDER_H, 2, 0.12),
  sliderJaw: jawPrism(CLEAR, CLEAR + JAW, false),
  window: (() => {
    const y = SLIDER.y / U + SLIDER.d / U;
    const x0 = -BEAM_W / 2 + 0.02;
    const x1 = BEAM_W / 2 - 0.02;
    const z0 = CLEAR + JAW + 0.15;
    const z1 = CLEAR + SLIDER_H - 0.18;
    return pathOf([atR(x0, y, z0), atR(x1, y, z0), atR(x1, y, z1), atR(x0, y, z1)], true);
  })(),
  vernier: (() => {
    const y = SLIDER.y / U + SLIDER.d / U;
    const x0 = -BEAM_W / 2 + 0.02;
    const lines: string[] = [];
    const z0 = CLEAR + JAW + 0.15;
    const z1 = CLEAR + SLIDER_H - 0.18;
    for (let i = 0; i <= 8; i++) {
      const z = z0 + ((z1 - z0) * i) / 8;
      if (i === 0 || i === 8) continue;
      lines.push(pathOf([atR(x0, y, z), atR(x0 + (i % 4 === 0 ? 0.36 : 0.22), y, z)]));
    }
    return join(lines);
  })(),
  lock: cylinder(0.1 * U, 0, 0.17 * U, (CLEAR + SLIDER_H) * U, 0.34 * U, P, 16),
  lockKnurl: G.ribsOf(along([0, 0, 1], w3(0.1, 0, 0)), (CLEAR + SLIDER_H) * U, (CLEAR + SLIDER_H + 0.34) * U, 0.17 * U, 14, P, { fade: [0.1, 0.55] }) as { d: string; alpha: number }[],
  roller: (() => {
    const F = along([0, 1, 0], w3(BEAM_W / 2 + 0.32, -0.08, CLEAR + 0.45));
    return { wheel: G.disc(-0.1 * U, 0.26 * U, 0.3 * U, F, P), axle: G.disc(-0.24 * U, -0.1 * U, 0.12 * U, F, P) };
  })(),
};

/**
 * Graduations on the beam's front face, in meters from the fixed jaw's measuring face (zero), true for throat
 * diameter Dt. Ticks under the slider (between `hideFrom` and `hideTo`, throat radii) are left out.
 */
export function beamTicks(Dt: number, hideFrom = -1, hideTo = -1) {
  const perMeter = (U * 2) / Dt;
  const y = BEAM_T / 2;
  const x0 = -BEAM_W / 2;
  const fine1: string[] = [];
  const big: string[] = [];
  const spacing = 0.05 * perMeter;
  const to = (BEAM_TOP - 0.3) * U;
  for (let i = 1; ; i++) {
    const z = CLEAR * U + i * spacing;
    if (z > to) break;
    if (z > hideFrom * U - 0.2 && z < hideTo * U + 0.2) continue;
    const isBig = i % 2 === 0;
    const len = (isBig ? 0.42 : 0.24) * U;
    (isBig ? big : fine1).push(pathOf([at([x0 * U, y * U, z]), at([x0 * U + len, y * U, z])]));
  }
  const alpha = Math.max(0, Math.min(1, (spacing - 2.4) / 2.4));
  return { fine: join(fine1), fineAlpha: Math.round(alpha * 100) / 100, big: join(big) };
}

// ---------------------------------------------------------------------------------------------- thumbwheels
const wheelFrame = (x: number) => G.frameOf(w3(x, WHEEL_Y, WHEEL_Z), [1, 0, 0], [0, 0, 1], [0, -1, 0]);
export const WHEEL_ART = WHEELS.map((x) => {
  const F = wheelFrame(x);
  const block = plan(x - 1.05, WHEEL_Y - 1.2, 2.1, 2.4, 0.2);
  const cheek = (x0: number) => slab(plan(x0, WHEEL_Y - 0.55, 0.2, 1.1, 0.06), 0.55, WHEEL_Z - 0.05, 2, 0.06);
  return {
    block: slab(block, 0, 0.55, 3, 0.25),
    blockScrews: [atR(x - 0.75, WHEEL_Y - 0.9, 0.55), atR(x + 0.75, WHEEL_Y + 0.9, 0.55)],
    slot: planOutline(plan(x - WHEEL_HALF - 0.08, WHEEL_Y - WHEEL_R * 0.55, (WHEEL_HALF + 0.08) * 2, WHEEL_R * 1.1, 0.08), 0.55 * U, P),
    back: cheek(x - WHEEL_HALF - 0.24),
    front: cheek(x + WHEEL_HALF + 0.04),
    wheel: G.disc(-WHEEL_HALF * U, WHEEL_HALF * U, WHEEL_R * U, F, P),
    hub: G.disc(WHEEL_HALF * U, (WHEEL_HALF + 0.08) * U, 0.42 * U, F, P),
    axle: G.disc((WHEEL_HALF + 0.24) * U, (WHEEL_HALF + 0.34) * U, 0.22 * U, F, P),
  };
});

/** The knurl and index of a thumbwheel turned to `turn` radians. */
export function wheelTurn(index: number, turn: number) {
  const F = wheelFrame(WHEELS[index]!);
  const ribs = G.ribsOf(F, -WHEEL_HALF * U, WHEEL_HALF * U, WHEEL_R * U, 40, P, { phase: turn, fade: [0.08, 0.5] }) as { d: string; alpha: number }[];
  const a = turn;
  const tip = G.pointOf(F, (WHEEL_HALF + 0.081) * U, (WHEEL_R - 0.12) * U, a);
  const root = G.pointOf(F, (WHEEL_HALF + 0.081) * U, 0.42 * U, a);
  return { ribs, index: pathOf([at(root as Point3), at(tip as Point3)]) };
}

// ---------------------------------------------------------------------------------------------- the turned part
/**
 * Every path of the thrust chamber for area ratio ε, length pct and the whole or the sectioned view, built with
 * the axis at z = 0 (the figure lifts the group to the axis height). The turned surfaces are smooth-shaded lathes
 * from the analytic contour; the sectioned view shows the far half: its inside, the strip of outside seen over the
 * top, and the cut faces in the plane of the axis.
 */
export function partArt(eps: number, pct: number, cut: boolean, draft = false) {
  const c = contour(eps, pct);
  const x0 = c.xHead + FLANGE_THICK;
  const x1 = c.xExit - LIP_LENGTH;
  const rLip = c.rOut(c.xExit) + LIP_PROUD;
  const F = G.frameOf([0, 0, 0], [1, 0, 0], [0, 1, 0], [0, 0, 1]);

  // Knots: the special stations, and enough between them for the outline; the surface itself comes from the
  // analytic radius and slope, so the shading follows the true curve.
  const stations = (from: number, to: number) => {
    const list = new Set<number>([from, to]);
    const n = draft ? 16 : 44;
    for (let i = 1; i < n; i++) {
      const t = i / n;
      // Denser near the throat, where the curvature is.
      const x = from + (to - from) * t;
      list.add(x);
    }
    for (const x of [c.xCyl, -0.75, -0.3, 0, 0.12, c.xN, c.xN + 0.4]) if (x > from && x < to) list.add(x);
    return [...list].sort((a, b) => a - b);
  };
  const outer = stations(x0, x1).map((x) => [x * U, c.rOut(x) * U, 1] as [number, number, number]);
  const radiusOut = (s: number) => c.rOut(s / U) * U;
  const slopeOut = (s: number) => c.slopeOut(s / U);
  // While a dimension is moving the part is rebuilt every frame at a coarser sampling; at rest, in full.
  const quality = draft ? { rows: 2, error: 1.2, depth: 4 } : {};
  const steps = draft ? 56 : undefined;
  const body = G.lathe(outer, F, P, { smooth: { slope: slopeOut, radius: radiusOut, ...quality }, rims: "none", ...(steps ? { steps } : {}) }) as SolidPaths;

  const flange = G.disc(c.xHead * U, x0 * U, FLANGE_R * U, F, P) as SolidPaths;
  // The lip is a ring: its fill gets the mouth cut out of it (drawn even-odd), so the inside shows through.
  const lipRing = G.ringBand(x1 * U, c.xExit * U, c.r(c.xExit) * U, rLip * U, F, P) as SolidPaths;
  const lip: SolidPaths = { ...lipRing, fill: lipRing.fill + (G.circleOf(F, c.xExit * U, c.r(c.xExit) * U, P, 120) as string) };

  // The inside: the same contour turned with its meridian running the other way (exit to head), so that its
  // normals point in and only the inner faces that look at us are drawn.
  const inside = (from: number, to: number) => {
    const knots = stations(from, to)
      .reverse()
      .map((x) => [x * U, c.r(x) * U, 1] as [number, number, number]);
    return G.lathe(knots, F, P, {
      smooth: { slope: (s: number) => c.slope(s / U), radius: (s: number) => c.r(s / U) * U, ...quality },
      fill: "facets",
      rims: "none",
      ...(steps ? { steps } : {}),
    }) as SolidPaths;
  };

  // Bolts: four through the flange into the T-slots of the angle plate, at 45°.
  const bolts = [45, 135, 225, 315].map((deg) => {
    const a = (deg * Math.PI) / 180;
    const y = 2.5 * Math.cos(a);
    const z = 2.5 * Math.sin(a);
    const Fb = G.frameOf(w3(x0, y, z), [1, 0, 0], [0, 1, 0], [0, 0, 1]);
    return { y, z, washer: G.disc(0, 0.06 * U, 0.42 * U, Fb, P) as SolidPaths, head: G.disc(0.06 * U, 0.3 * U, 0.3 * U, Fb, P) as SolidPaths };
  });

  if (!cut) {
    // Through the mouth, the far inside of the bell near the exit.
    const depth = Math.max(c.xN + 0.05, c.xExit - 1.6 * c.rExit);
    const mouthInside = inside(depth, c.xExit);
    const mouth: string = G.circleOf(F, c.xExit * U, c.r(c.xExit) * U, P, 96);
    return { kind: "whole" as const, c, rLip, body, flange, lip, mouthInside, mouth, bolts };
  }

  // Sectioned: clip regions on screen, and the two cut faces in the plane y = 0.
  const BIG = 4000;
  const above = (pts: Flat[]): string => {
    const first = pts[0]!;
    const last = pts[pts.length - 1]!;
    return pathOf([[-BIG, -BIG], [-BIG, first[1]], ...pts, [BIG, last[1]], [BIG, -BIG]], true);
  };
  const xs = stations(c.xHead, c.xExit);
  const innerBottom = above(xs.map((x) => at([x * U, 0, -c.r(x) * U])));
  const outerTop = above(stations(x0, x1).map((x) => at([x * U, 0, c.rOut(x) * U])));
  // A thin disc (flange, lip): its far half is what lies over its top edge or right of its downstream diameter.
  const farOfDisc = (xa: number, xb: number, R: number) => {
    const tl = at([xa * U, 0, R * U]);
    const tr = at([xb * U, 0, R * U]);
    const br = at([xb * U, 0, -R * U]);
    return pathOf([[-BIG, -BIG], [-BIG, tl[1]], tl, tr, br, [br[0], BIG], [BIG, BIG], [BIG, -BIG]], true);
  };
  const flangeClip = farOfDisc(c.xHead, x0, FLANGE_R);
  const lipClip = farOfDisc(x1, c.xExit, rLip);

  // The section: outer profile out along the top, inner profile back; mirrored below.
  const section = (sign: 1 | -1) => {
    const pt = (x: number, r: number) => at([x * U, 0, sign * r * U]);
    const pts: Flat[] = [];
    pts.push(pt(c.xHead, R_CHAMBER), pt(c.xHead, FLANGE_R), pt(x0, FLANGE_R), pt(x0, c.rOut(x0)));
    for (const x of stations(x0, x1)) pts.push(pt(x, c.rOut(x)));
    pts.push(pt(x1, rLip), pt(c.xExit, rLip), pt(c.xExit, c.r(c.xExit)));
    for (const x of [...xs].reverse()) pts.push(pt(x, c.r(x)));
    return pathOf(pts, true);
  };
  const contourLine = (sign: 1 | -1) => pathOf(xs.map((x) => at([x * U, 0, sign * c.r(x) * U])));
  const cutFace = (sign: 1 | -1): SolidPaths => {
    const d = section(sign);
    return { fill: d, outline: d, crease: "", top: d, shades: ["", "", "", ""] };
  };
  const innerAll = inside(c.xHead, c.xExit);
  // The ball gauge sits in the throat on a rod that leaves through the head end.
  const ball = G.sphereOf([0, 0, 0], 0.995 * U, P) as SolidPaths;
  const Frod = G.frameOf([0, 0, 0], [-1, 0, 0], [0, 1, 0], [0, 0, 1]);
  const rodEnd = Math.sqrt(0.995 * 0.995 - 0.13 * 0.13);
  const rod = G.disc(rodEnd * U, -c.xHead * U, 0.13 * U, Frod, P) as SolidPaths;
  const collar = G.disc((rodEnd + 0.9) * U, (rodEnd + 1.25) * U, 0.24 * U, Frod, P) as SolidPaths;
  return {
    kind: "cut" as const,
    c,
    rLip,
    body,
    flange,
    lip,
    inner: innerAll,
    innerBottom,
    outerTop,
    flangeClip,
    lipClip,
    upper: cutFace(1),
    lower: cutFace(-1),
    upperContour: contourLine(1),
    lowerContour: contourLine(-1),
    ball,
    rod,
    collar,
    bolts,
  };
}

export type PartArt = ReturnType<typeof partArt>;

/** The soft shadow under the part on the plate. */
export function partHalo(c: Contour) {
  const R = Math.max(R_CHAMBER + WALL_CHAMBER, c.rExit * 0.8);
  return slabOf(plan(c.xHead, -R * 0.7, c.xExit - c.xHead, R * 1.4, R * 0.6), 0, 0.1, P).fill;
}

/** The ring of a thumbwheel's slot etc. reuse these; exported for the figure's static layer. */
export const STATIC = { WEB_H, FACE, BEAM_GAP, RULE_T, RULE_Y, SLIDER_H, BEAM_TOP, BASE_TOP, CLEAR, JAW };
export const BEAM_GAP_X = BEAM_GAP;
