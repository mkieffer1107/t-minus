/**
 * One liquid engine on a test stand with every pipe any of the six cycles needs, built once. World units are about
 * 1.5 cm: x runs from the fuel side (left) to the oxygen side (right), y toward the viewer, z up. The engine fires
 * down along the z axis at x = y = 0; the turbomachinery lies on a shaft along x above the injector, with the fuel
 * pump on the left, the turbine (or, for full flow, two turbines) in the middle and the oxygen pump on the right; the
 * tanks stand at the two top corners.
 *
 * Every item carries the cycles it belongs to: hardware from the model's part lists, pipes from the model's links
 * (`pipesOf`), so a pipe is drawn only where the model has one. Shapes are recorded with the anatomy audit's
 * recorder; `_engine-plumbing-settle.ts` measures true depth wherever two items that coexist overlap, writes the
 * painter's keys to `_engine-plumbing-keys.ts`, and runs the audit cycle by cycle.
 */
import { G as Lathe, TUBE as Tube, corners, dotsSvg, fadedSvg, fitProjection, haloOf, insetPlan, iso, lineSvg, pathOf, planOutline, slabOf, solidSvg, topTicks, cylinder, ring, lineOnTop, type Flat, type Plan, type Point3, type Projection, type SolidPaths } from "../lib/iso";
import * as Audit from "../lib/iso/audit.mjs";
import { CYCLES, ORDER, cyclesOfPart, cyclesOfPipe, type CycleId, type Fluid, type PartId, type PipeId } from "./_engine-plumbing-model";
import { KEYS } from "./_engine-plumbing-keys";

type V3 = [number, number, number];
/* The kit's lathe, tube and audit modules are plain JavaScript; their inferred types are narrower than their use. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const G: any = Lathe;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const TUBE: any = Tube;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const A: any = Audit;

export const WIDTH = 640;
export const HEIGHT = 470;
const AZIMUTH = 60;
const ELEVATION = 24;

/* ------------------------------------------------------------------------------------------- layout */

/** Shaft axis height. */
export const ZA = 222;
const DECK: Plan = { x: -212, y: -66, w: 424, d: 130, r: 8 };
const DECK_H = 9;
const FOOT_H = 7;
const COL = 12;
const COL_X = 165;
const COL_Y = -46;
const TOP_BEAM_Z = 284;
const PUMP_BEAM_Z = 212;
const TANK_X = 165;
const TANK_R = 28;
const TANK_Z0 = 262; // cylinder bottom
const TANK_Z1 = 304; // cylinder top
const TANK_DOME = 12;
const TANK_OUT = TANK_Z0 - TANK_DOME - 3; // outlet face
const TANK_TOP = TANK_Z1 + TANK_DOME + 3; // top port face

/* engine body: s = z along the engine axis */
const EXIT_Z = 30;
const THROAT_Z = 96;
const JOIN_Z = 80;
const CHAMBER_Z = 118;
const HEAD_Z0 = 146;
const HEAD_Z1 = 162;
const HEAD_R = 27;
const DOME_TOP = 184;
const CHAMBER_R = 22;
const C_UP = Math.sqrt(CHAMBER_R ** 2 - 144) / (CHAMBER_Z - THROAT_Z);
const C_DN = 0.75;
const J_R = Math.sqrt(144 + (C_DN * (JOIN_Z - THROAT_Z)) ** 2);
const J_SLOPE = (C_DN ** 2 * (JOIN_Z - THROAT_Z)) / J_R; // dr/dz at the join (negative)
const BELL_Q = 0.0043;
/** The wall of the nozzle and throat as r(z), and its slope. */
export function wallR(z: number) {
  if (z >= JOIN_Z) {
    const c = z >= THROAT_Z ? C_UP : C_DN;
    return Math.sqrt(144 + (c * (z - THROAT_Z)) ** 2);
  }
  const d = JOIN_Z - z;
  return J_R - J_SLOPE * d - BELL_Q * d * d;
}
export function wallSlope(z: number) {
  if (z >= JOIN_Z) {
    const c = z >= THROAT_Z ? C_UP : C_DN;
    return (c * c * (z - THROAT_Z)) / wallR(z);
  }
  const d = JOIN_Z - z;
  return J_SLOPE + 2 * BELL_Q * d;
}

/* cooling jacket manifolds: z spans and outer radii */
const INLET_Z: [number, number] = [36, 46];
const OUTLET_Z: [number, number] = [134, 144];
const INLET_OUT = 38;
const OUTLET_OUT = 31;

/* turbomachinery along x */
const PUMP_R = 19;
const PUMP_S0 = 80; // inboard face (|x|)
const PUMP_S1 = 136; // inlet face (|x|)
const VOLUTE = [87, 113];
const TURB_R = 18;
const TURB_HALF = 17;
const FF_X = 46; // full-flow turbines at x = ±46
const HOUSING_R = 7;
const PB_R = 10;
const PB_BASE = ZA + TURB_R + 1.5; // top of the saddle pad on the turbine
const PB_TOP = PB_BASE + 33; // the preburner's top port face
const GG_R = 7.5;

/* --------------------------------------------------------------------------------------------- camera */

const FIT: Point3[] = [
  [DECK.x, DECK.y, -DECK_H - FOOT_H],
  [DECK.x + DECK.w, DECK.y, -DECK_H - FOOT_H],
  [DECK.x, DECK.y + DECK.d, -DECK_H - FOOT_H],
  [DECK.x + DECK.w, DECK.y + DECK.d, -DECK_H - FOOT_H],
  [-COL_X - COL, COL_Y - COL, TOP_BEAM_Z + 10],
  [COL_X + COL, COL_Y - COL, TOP_BEAM_Z + 10],
  [-COL_X - TANK_R, 0, TANK_TOP + 16],
  [COL_X + TANK_R, 0, TANK_TOP + 16],
  [-COL_X + TANK_R, -TANK_R, TANK_TOP],
];
export const P: Projection = fitProjection(FIT, WIDTH, HEIGHT, { pad: 10, azimuth: AZIMUTH, elevation: ELEVATION });
const V = G.viewOf(P) as V3;
const KS = G.scaleOf(P) as number;
const at = (p: Point3) => iso(p, P);

/* ----------------------------------------------------------------------------------------- recorder */

export interface Item {
  name: string;
  key: number;
  svg: string;
  part: PartId;
  pipe?: PipeId;
  cycles: CycleId[];
  shapes: unknown[];
  route?: string;
  chunk?: number;
}

export const R = A.recorder(P);
const record = (shape: unknown) => R.solid(shape);
const ALL = ORDER;
let current: { part: PartId; cycles: CycleId[]; pipe?: PipeId } = { part: "stand", cycles: ALL };
/** Everything drawn while `fn` runs belongs to this part and these cycles. */
function as<T>(part: PartId, cycles: CycleId[], fn: () => T, pipe?: PipeId): T {
  const saved = current;
  current = { part, cycles, pipe };
  try {
    return fn();
  } finally {
    current = saved;
  }
}
function put(ref: Point3, svg: string, { bias = 0, shapes = [] as unknown[], name, route, chunk }: { bias?: number; shapes?: unknown[]; name?: string; route?: string; chunk?: number } = {}) {
  const id = name ?? R.nameFor(`${current.pipe ?? current.part}.item`);
  for (const shape of shapes) {
    const s = shape as { cycles?: CycleId[] };
    s.cycles = current.cycles;
  }
  R.put({ at: ref, bias, svg, shapes, name: id, route, chunk, part: current.part, pipe: current.pipe, cycles: current.cycles });
  return id;
}

const S = (paths: SolidPaths, style: Parameters<typeof solidSvg>[1] = {}) => solidSvg(paths, style);
const Ln = (d: string, style: Parameters<typeof lineSvg>[1] = {}) => lineSvg(d, style);
const Dots = (points: Array<Flat | [number, number, number]>, style: Parameters<typeof dotsSvg>[1] = {}) => dotsSvg(points, style);
const FADE: [number, number] = [0.04, 0.42];

/* ----------------------------------------------------------------------------------- part helpers */

const UP: V3 = [0, 0, 1];
const X: V3 = [1, 0, 0];
const ENGINE = G.frameOf([0, 0, 0], UP, X, [0, 1, 0]);
const SHAFT = G.frameOf([0, 0, ZA], X, [0, 1, 0], UP);

function turned(F: unknown, profile: number[][], { tone = "hi", inner = "", extra = "", bias = 0, name, bevel = 0, rims, steps, smooth, meta = {} }: { tone?: "hi" | "mid" | "lo"; inner?: string; extra?: string; bias?: number; name?: string; bevel?: number; rims?: string; steps?: number; smooth?: unknown; meta?: Record<string, unknown> } = {}) {
  const soft = smooth ?? (profile.some((p) => p[2]) ? { rows: Math.max(...profile.map(([, r]) => r)) < 20 ? 3 : 5 } : false);
  const paths = G.solidOf(profile, F, P, { bevel, smooth: soft, ...(rims ? { rims } : {}), ...(steps ? { steps } : {}) }) as SolidPaths;
  const mid = (profile[0][0] + profile[profile.length - 1][0]) / 2;
  const id = R.nameFor(name ?? `${current.part}.turned`);
  const shape = record(A.solid(F, profile, { name: id, curve: soft && !(soft as { slope?: unknown }).slope ? profile : undefined, ...meta }));
  const F2 = F as { o: V3; a: V3 };
  put(G.add3(F2.o, G.mul3(F2.a, mid)), S(paths, { tone, inner: inner ? Ln(inner, { tone: "faint" }) : "" }) + extra, { bias, name: id, shapes: [shape] });
  return shape;
}

function discAt(centre: V3, axis: V3, r: number, thick: number, { tone = "hi", bolts = 0, boltR, bias = 0, name, owner }: { tone?: "hi" | "mid" | "lo"; bolts?: number; boltR?: number; bias?: number; name?: string; owner?: string } = {}) {
  const F = G.frameAlong(centre, axis);
  const id = R.nameFor(name ?? `${current.part}.disc`);
  const paths = G.disc(-thick / 2, thick / 2, r, F, P) as SolidPaths;
  const towards = G.dot3(F.a, V) > 0 ? thick / 2 : -thick / 2;
  const face = Math.abs(G.dot3(F.a, V)) > 0.12 && bolts ? Dots(G.dotsOf(F, towards, boltR ?? r * 0.74, bolts, P, { all: true }), { size: 0.42, tone: "mid" }) : "";
  put(centre, S(paths, { tone }) + face, { bias, name: id, shapes: [record(A.disc(F, -thick / 2, thick / 2, r, { name: id, owner }))] });
}

function boxAt(plan: Plan, z: number, h: number, { tone = "mid", extra = "", bias = 0, bevel = 0.5, steps = 3, name, inner = "" }: { tone?: "hi" | "mid" | "lo"; extra?: string; bias?: number; bevel?: number; steps?: number; name?: string; inner?: string } = {}) {
  const centre: V3 = [plan.x + plan.w / 2, plan.y + plan.d / 2, z + h / 2];
  const id = R.nameFor(name ?? `${current.part}.box`);
  put(centre, S(slabOf(plan, z, h, P, steps, bevel), { tone, inner }) + extra, { bias, name: id, shapes: [record(A.box([plan.x, plan.y, z], [plan.x + plan.w, plan.y + plan.d, z + h], { name: id }))] });
}

function ballAt(centre: V3, r: number, { tone = "mid", bias = 0, name, owner }: { tone?: "hi" | "mid" | "lo"; bias?: number; name?: string; owner?: string } = {}) {
  const id = R.nameFor(name ?? `${current.part}.ball`);
  put(centre, S(G.sphereOf(centre, r, P, { steps: G.stepsFor(r, 32) }) as SolidPaths, { tone }), { bias, name: id, shapes: [record(A.ball(centre, r, { name: id, owner }))] });
}

/** A saddle pad on a curved host, from the host's surface out to a flat face `h` from `point` along `outward`. */
function padOn(host: unknown, point: V3, outward: V3, a: number, h: number, { tone = "hi", name, owner }: { tone?: "hi" | "mid"; name?: string; owner?: string } = {}) {
  const hosts = [host].flat();
  const inside = (p: V3) => hosts.some((shape) => A.sdf(shape, p) < 0);
  const axis = G.unit3(outward) as V3;
  const F = G.frameAlong(point, axis);
  const start = (angle: number) => {
    let lo = -2.5 * a;
    let hi = h;
    if (!inside(G.pointOf(F, lo, a, angle))) return 0;
    for (let step = 0; step < 40; step++) {
      const mid = (lo + hi) / 2;
      if (inside(G.pointOf(F, mid, a, angle))) lo = mid;
      else hi = mid;
    }
    return hi;
  };
  const low = Math.min(...Array.from({ length: 48 }, (_, index) => start((index / 48) * Math.PI * 2)));
  const id = R.nameFor(name ?? `${current.part}.pad`);
  put(G.add3(point, G.mul3(axis, h / 2)), S(G.saddleOf(F, a, start, h, P) as SolidPaths, { tone }), { bias: 0.1, name: id, shapes: [record(A.disc(F, low - 0.05, h, a, { name: id, owner, seated: true, cut: hosts }))] });
  return G.add3(point, G.mul3(axis, h)) as V3;
}

/** A valve on a straight leg: a bulged body, a neck and an actuator (a box on a level pipe, a can on a vertical one). */
function valveOn(line: V3[], along: number, r: number, side: V3, { owner }: { owner?: string } = {}) {
  const centre = G.pointAlong(line, along) as V3;
  const tangent = G.tangentAlong(line, along) as V3;
  const F = G.frameAlong(centre, tangent);
  const body = r * 1.85;
  const crown = body * 1.08;
  const half = r * 1.6;
  const bulge = (x: number) => r * 1.45 + (crown - r * 1.45) * Math.sqrt(Math.max(0, 1 - (x / half) ** 2));
  const bulgeSlope = (x: number) => {
    if (Math.abs(x) >= half - 1e-9) return 0;
    const t = Math.max(-0.995, Math.min(0.995, x / half));
    return (-(crown - r * 1.45) * t) / (half * Math.sqrt(1 - t * t));
  };
  const meridian = [[-r * 2.4, 0], [-r * 2.4, r * 1.45], ...Array.from({ length: 17 }, (_, index) => {
    const x = half * Math.sin(((index - 8) / 8) * (Math.PI / 2));
    return [x, bulge(x), index && index < 16 ? 1 : 0];
  }), [r * 2.4, r * 1.45], [r * 2.4, 0]];
  const id = R.nameFor(`${current.part}.valve`);
  put(centre, S(G.lathe(meridian, F, P, { steps: 28, smooth: { slope: bulgeSlope, rows: 2 } }) as SolidPaths, { tone: "hi" }) + Dots([...G.dotsOf(F, -r * 2.4, r * 1.2, 8, P, { all: true }), ...G.dotsOf(F, r * 2.4, r * 1.2, 8, P, { all: true })].filter((_: unknown, index: number) => index % 2 === 0), { size: 0.4, tone: "mid" }), {
    name: id,
    shapes: [record(A.body(F, meridian, { name: id, owner }))],
  });
  const up = G.unit3(side) as V3;
  const NF = G.frameAlong(centre, up);
  const s0 = crown - 0.25;
  const s1 = crown + body * 0.45;
  put(G.add3(centre, G.mul3(up, (s0 + s1) / 2)), S(G.disc(s0, s1, r * 0.5, NF, P) as SolidPaths, { tone: "hi" }), { bias: 0.2, name: `${id}.neck`, shapes: [record(A.disc(NF, s0, s1, r * 0.5, { name: `${id}.neck`, owner }))] });
  if (up[2] > 0.99) {
    const top = G.add3(centre, [0, 0, s1]) as V3;
    const plan = { x: top[0] - r * 1.5, y: top[1] - r * 1.5, w: r * 3, d: r * 3, r: 0.8 };
    const lid = top[2] + r * 2.2;
    boxAt(plan, top[2], r * 2.2, {
      tone: "hi",
      bias: 0.3,
      name: `${id}.actuator`,
      extra: Ln(planOutline(insetPlan(plan, 0.8), lid, P, 2), { tone: "faint" }) + Dots([at([plan.x + 1.2, plan.y + 1.2, lid]), at([plan.x + plan.w - 1.2, plan.y + plan.d - 1.2, lid])], { size: 0.4 }),
    });
    return;
  }
  const can = [[s1, 0], [s1, r * 1.5], [s1 + r * 2.2, r * 1.5], [s1 + r * 2.2, 0]];
  const end = s1 + r * 2.2;
  const face = G.dot3(up, V) > 0.15 ? Ln(G.circleOf(NF, end, r * 1.1, P, 24), { tone: "faint" }) + Dots(G.dotsOf(NF, end, r * 1.25, 4, P, { all: true, phase: Math.PI / 4 }), { size: 0.4 }) : "";
  put(G.add3(centre, G.mul3(up, (s1 + end) / 2)), S(G.lathe(can, NF, P, { steps: 32, bevel: 0.6 }) as SolidPaths, { tone: "hi" }) + face, { bias: 0.3, name: `${id}.actuator`, shapes: [record(A.body(NF, can, { name: `${id}.actuator`, owner }))] });
}

/* ------------------------------------------------------------------------------------------ pipes */

export interface Flow {
  /** Screen polyline of one chunk's centreline. */
  d: string;
  /** Screen arc length of the route at the chunk's start, for the dash phase. */
  s0: number;
  width: number;
}

/** Screen arc length along a dense 3D route, as a function of 3D arc length. */
function screenLength(dense: V3[]) {
  const s3 = [0];
  const s2 = [0];
  for (let i = 1; i < dense.length; i++) {
    s3.push(s3[i - 1] + G.len3(G.sub3(dense[i], dense[i - 1])));
    const a = at(dense[i - 1]);
    const b = at(dense[i]);
    s2.push(s2[i - 1] + Math.hypot(b[0] - a[0], b[1] - a[1]));
  }
  return (l: number) => {
    let i = 1;
    while (i < s3.length - 1 && s3[i] < l) i++;
    const t = (l - s3[i - 1]) / Math.max(1e-9, s3[i] - s3[i - 1]);
    return s2[i - 1] + (s2[i] - s2[i - 1]) * Math.max(0, Math.min(1, t));
  };
}

/** 3D arc length along a dense route of the point on it nearest to `p`. */
function arcOf(dense: V3[], p: V3) {
  let best = 0;
  let bestD = Infinity;
  let along = 0;
  for (let i = 1; i < dense.length; i++) {
    const a = dense[i - 1];
    const ab = G.sub3(dense[i], a) as V3;
    const len = G.len3(ab) as number;
    const t = Math.max(0, Math.min(1, G.dot3(G.sub3(p, a), ab) / Math.max(1e-9, len * len)));
    const d = G.len3(G.sub3(p, G.add3(a, G.mul3(ab, t)))) as number;
    if (d < bestD) {
      bestD = d;
      best = along + t * len;
    }
    along += len;
  }
  return best;
}

const TINT: Record<Fluid, string> = {
  fuel: "var(--ep-fuel-tint)",
  ox: "var(--ep-ox-tint)",
  fuelGas: "var(--ep-fuel-tint)",
  fuelRich: "var(--ep-gas-tint)",
  oxRich: "var(--ep-gas-tint)",
  helium: "var(--anatomy-shade-2)",
};

/**
 * Flow marks on a chunk: dashes in the fluid's color, phased by the route's screen arc length. The kit keeps every stroke
 * at a fixed size in screen pixels, its dashes too; these scale with the drawing instead, because the phase is in drawing
 * units and the marks of neighboring chunks would otherwise meet only where the drawing is shown at its own size.
 */
function flowSvg(flow: Flow, fluid: Fluid) {
  const base = `fill="none" stroke-linecap="butt" d="${flow.d}"`;
  const w = flow.width.toFixed(2);
  const off = (extra = 0) => `vector-effect:none;stroke-dashoffset:calc(${(flow.s0 + extra).toFixed(1)}px - var(--ep-flow) * 1px)`;
  const offGas = (extra = 0) => `vector-effect:none;stroke-dashoffset:calc(${(flow.s0 + extra).toFixed(1)}px - var(--ep-flow-gas) * 1px)`;
  switch (fluid) {
    case "fuel":
      return `<path data-flow="" ${base} style="stroke:var(--anatomy-red);stroke-width:${w};stroke-dasharray:5 4;${off()}"/>`;
    case "ox":
      return `<path data-flow="" ${base} style="stroke:var(--anatomy-blue);stroke-width:${w};stroke-dasharray:5 4;${off()}"/>`;
    case "fuelGas":
      return `<path data-flow="" ${base} style="stroke:var(--anatomy-red);stroke-width:${w};stroke-linecap:round;stroke-dasharray:0.01 4.5;${offGas()}"/>`;
    case "fuelRich":
    case "oxRich": {
      const rich = fluid === "fuelRich" ? "var(--anatomy-red)" : "var(--anatomy-blue)";
      return `<path data-flow="" ${base} style="stroke:var(--anatomy-green);stroke-width:${w};stroke-dasharray:6 6;${offGas()}"/><path data-flow="" ${base} style="stroke:${rich};stroke-width:${w};stroke-dasharray:0 6.5 3 2.5;${offGas()}"/>`;
    }
    case "helium":
      return `<path data-flow="" ${base} style="stroke:var(--anatomy-mid);stroke-width:${w};stroke-dasharray:2 3;${offGas()}"/>`;
  }
}

function tubeItems(route: V3[], r: number, fluid: Fluid | null, { name, tone = "hi", gaps = [], maxLength = 22, spacing, rims, caps = true, bias = 0, breaks = [] }: { name: string; tone?: "hi" | "mid"; gaps?: number[][]; maxLength?: number; spacing?: number; rims?: number[]; caps?: boolean | boolean[]; bias?: number; breaks?: number[] }) {
  const id = R.nameFor(name);
  R.route(id, route, r, { owner: id, gaps, rims });
  const step = spacing ?? (r > 3 ? 1.6 : 2.2);
  const dense = G.resample(route, step) as V3[];
  const screen = screenLength(dense);
  const pieces = TUBE.tubePieces(route, r, P, { maxLength, spacing: step, gaps, caps, breaks });
  pieces.forEach((piece: { mid: V3; points: V3[]; radii: number[]; from: number; to: number }, index: number) => {
    let svg = TUBE.tubeSvg(piece, { tone }) as string;
    if (fluid) {
      svg = svg.replace(/class="tb-body"/g, `class="tb-body" style="fill:${TINT[fluid]}"`);
      const pts = piece.points.map((p) => at(p));
      /* At a joint the neighbour's shine and shade run half a unit over this chunk, so its marks do too: a hairline would cut them. */
      const past = (from: Flat, to: Flat): Flat => {
        const k = 0.6 / Math.max(1e-6, Math.hypot(to[0] - from[0], to[1] - from[1]));
        return [from[0] + (from[0] - to[0]) * k, from[1] + (from[1] - to[1]) * k];
      };
      const joined = (a?: { to: number }, b?: { from: number }) => !!a && !!b && b.from - a.to < 0.01;
      const start = joined(pieces[index - 1], piece);
      if (start) pts[0] = past(pts[0], pts[1]);
      if (joined(piece, pieces[index + 1])) pts.push(past(pts[pts.length - 1], pts[pts.length - 2]));
      /* phase the marks from where this chunk's own centreline starts (it overlaps its neighbour a little) */
      svg += flowSvg({ d: pathOf(pts), s0: screen(arcOf(dense, piece.points[0])) - (start ? 0.6 : 0), width: Math.max(0.6, r * KS * 0.55) }, fluid);
    }
    put(piece.mid, svg, { bias, name: `${id}:${index}`, route: id, chunk: index, shapes: [A.tube(piece.points, piece.radii)] });
  });
  return id;
}

/**
 * A pipe from port to port: filleted legs, a flange whose back face sits on each end, and an optional valve. The
 * first and last control points are the port faces.
 */
function pipe(control: V3[], r: number, fluid: Fluid | null, { flangeR = 1.3, flanges = [true, true], valve, valveSide = UP, bend = 2.6, name, maxLength, tone = "hi" }: { flangeR?: number; flanges?: boolean[]; valve?: number; valveSide?: V3; bend?: number; name?: string; maxLength?: number; tone?: "hi" | "mid" } = {}) {
  const line = G.fillet(control, Math.max(r * bend, 3), r > 3 ? 18 : 10, { P, tube: r }) as V3[];
  const total = G.pathLength(line) as number;
  const thick = Math.max(0.9, r * 0.5);
  const gaps: number[][] = [];
  const collars: { centre: V3; tangent: V3; radius: number; thick: number }[] = [];
  [[0, -1], [total, 1]].forEach(([along, sign], index) => {
    if (!flanges[index]) return;
    const tangent = G.tangentAlong(line, along) as V3;
    collars.push({ centre: G.add3(G.pointAlong(line, along), G.mul3(tangent, (-sign * thick) / 2)), tangent, radius: r * flangeR, thick });
    gaps.push(sign < 0 ? [0, thick] : [total - thick, total]);
  });
  let valveAt = -1;
  if (valve !== undefined) {
    valveAt = valve > 1 ? valve : total * valve;
    gaps.push([valveAt - r * 2.4, valveAt + r * 2.4]);
  }
  const id = tubeItems(line, r, fluid, { name: name ?? `${current.pipe ?? current.part}.pipe`, gaps, maxLength: maxLength ?? (r > 3 ? 18 : 24), tone, rims: flanges.map((f) => (f ? r * flangeR : r)) });
  for (const c of collars) discAt(c.centre, c.tangent, c.radius, c.thick, { tone, bolts: r > 3 ? 6 : 0, name: `${id}.flange`, owner: id });
  if (valveAt >= 0) valveOn(line, valveAt, r, valveSide, { owner: id });
  return { line, id };
}

/* ------------------------------------------------------------------------------------------ stand */

export const BACK: string[] = [];
BACK.push(`<path class="iso-halo" d="${haloOf(DECK, -DECK_H - FOOT_H, DECK_H, P)}"/>`);
{
  const feet = corners(DECK, 16).sort((a, b) => G.dot3([a[0], a[1], 0], V) - G.dot3([b[0], b[1], 0], V));
  for (const [x, y] of feet) {
    BACK.push(S(cylinder(x, y, 8, -DECK_H - FOOT_H, 1.6, P, 28), { tone: "lo" }));
    BACK.push(S(cylinder(x, y, 6, -DECK_H - FOOT_H + 1.6, FOOT_H - 1.6, P, 28), { tone: "mid" }));
  }
  const groove = Ln(planOutline(insetPlan(DECK, 5), 0, P), { tone: "lo" });
  const screws = corners(DECK, 11).map(([x, y]) => Ln(ring(x, y, 2.2, 0, P, 16), { tone: "lo" })).join("") + Dots(corners(DECK, 11).map(([x, y]) => at([x, y, 0])), { size: 0.5 });
  BACK.push(S(slabOf(DECK, -DECK_H, DECK_H, P, 8, 1.4), { tone: "mid" }) + groove + screws);
  /* flame opening under the nozzle: a round steel liner set into the deck */
  const hole = (r: number, z: number, steps = 72) => pathOf(Array.from({ length: steps }, (_, i) => at([r * Math.cos((i / steps) * 2 * Math.PI), r * Math.sin((i / steps) * 2 * Math.PI), z])), true);
  BACK.push(`<path class="iso-fill" d="${hole(46, 0)}"/>` + Ln(hole(46, 0), { tone: "mid" }) + `<path class="iso-shade" data-shade="0" d="${hole(40, 0)}"/>` + Ln(hole(40, 0), { tone: "lo" }) + Dots(Array.from({ length: 12 }, (_, i) => at([43 * Math.cos((i / 12) * 2 * Math.PI), 43 * Math.sin((i / 12) * 2 * Math.PI), 0])), { size: 0.45 }));
  /* ruler strip along the front edge */
  const strip: Plan = { x: -150, y: DECK.y + DECK.d - 13, w: 300, d: 6, r: 1 };
  const t = topTicks(strip.x + 4, strip.x + strip.w - 4, 6, 5, strip.y + 0.6, 0.6, [1.8, 3.4], P);
  BACK.push(S(slabOf(strip, 0, 0.6, P, 3), { tone: "lo", crease: "none" }) + Ln(t.minor, { tone: "lo" }) + Ln(t.major, { tone: "mid" }));
  /* label plate */
  const plate: Plan = { x: 160, y: DECK.y + DECK.d - 28, w: 34, d: 18, r: 1.5 };
  const rule = (y: number, x1: number) => Ln(lineOnTop([plate.x + 5, y], [x1, y], 0.8, P), { tone: "lo", free: true });
  BACK.push(S(slabOf(plate, 0, 0.8, P, 4), { tone: "mid" }) + Ln(planOutline(insetPlan(plate, 1.6), 0.8, P), { tone: "faint" }) + rule(plate.y + 5, plate.x + 27) + rule(plate.y + 9, plate.x + 22) + rule(plate.y + 13, plate.x + 25) + Dots([at([plate.x + 2.6, plate.y + 9, 0.8]), at([plate.x + plate.w - 2.6, plate.y + 9, 0.8])], { size: 0.45 }));
}
/* ground shape for the audit */
record(A.slab(DECK, -DECK_H, DECK_H, { name: "stand.deck", ground: true }));

as("stand", ALL, () => {
  for (const sx of [-1, 1]) {
    const x = sx * COL_X;
    const plan: Plan = { x: x - COL / 2, y: COL_Y - COL / 2, w: COL, d: COL, r: 1 };
    boxAt({ x: x - 10, y: COL_Y - 10, w: 20, d: 20, r: 2 }, 0, 3, { tone: "mid", name: "stand.base", extra: Dots(corners({ x: x - 10, y: COL_Y - 10, w: 20, d: 20, r: 2 }, 3).map(([px, py]) => at([px, py, 3])), { size: 0.45 }) });
    boxAt(plan, 3, TOP_BEAM_Z + 10 - 3, { tone: "mid", name: "stand.column" });
  }
  const beam = (z: number, h: number, name: string) => boxAt({ x: -COL_X + COL / 2, y: COL_Y - 5, w: 2 * COL_X - COL, d: 10, r: 1 }, z, h, { tone: "mid", name });
  beam(TOP_BEAM_Z, 10, "stand.topBeam");
  beam(PUMP_BEAM_Z, 8, "stand.pumpBeam");
  /* thrust block from the beam to the back of the injector head */
  /* thrust post: up from the deck behind the engine, an arm forward, and a pad against the back of the injector head */
  boxAt({ x: -14, y: COL_Y - 14, w: 28, d: 28, r: 2 }, 0, 3, { tone: "mid", name: "stand.thrustBase", extra: Dots(corners({ x: -14, y: COL_Y - 14, w: 28, d: 28, r: 2 }, 3).map(([px, py]) => at([px, py, 3])), { size: 0.45 }) });
  boxAt({ x: -7, y: COL_Y - 7, w: 14, d: 14, r: 1 }, 3, OUTLET_Z[0] + 1 - 3, { tone: "mid", name: "stand.thrustPost" });
  boxAt({ x: -5, y: COL_Y + 7, w: 10, d: -OUTLET_OUT - (COL_Y + 7), r: 1 }, OUTLET_Z[0] - 6, HEAD_Z0 + 10 - OUTLET_Z[0] + 6, { tone: "mid", name: "stand.thrust" });
  boxAt({ x: -5, y: -OUTLET_OUT, w: 10, d: OUTLET_OUT - HEAD_R + 0.05, r: 0.6 }, HEAD_Z0 + 1, 9, { tone: "mid", name: "stand.thrustPad" });
});

/* ------------------------------------------------------------------------------------------ tanks */

const tankShapes: Record<string, unknown> = {};
for (const side of [-1, 1] as const) {
  const part: PartId = side < 0 ? "fuelTank" : "oxTank";
  as(part, ALL, () => {
    const x = side * TANK_X;
    const F = G.frameOf([x, 0, 0], UP, X, [0, 1, 0]);
    const ell = (s: number) => {
      // ellipsoidal heads of depth TANK_DOME on a cylinder of radius TANK_R
      if (s < TANK_Z0) return TANK_R * Math.sqrt(Math.max(0, 1 - ((TANK_Z0 - s) / TANK_DOME) ** 2));
      if (s > TANK_Z1) return TANK_R * Math.sqrt(Math.max(0, 1 - ((s - TANK_Z1) / TANK_DOME) ** 2));
      return TANK_R;
    };
    const ellSlope = (s: number) => {
      if (s < TANK_Z0) {
        const u = (TANK_Z0 - s) / TANK_DOME;
        return (TANK_R * u) / (TANK_DOME * Math.sqrt(Math.max(1e-4, 1 - u * u)));
      }
      if (s > TANK_Z1) {
        const u = (s - TANK_Z1) / TANK_DOME;
        return (-TANK_R * u) / (TANK_DOME * Math.sqrt(Math.max(1e-4, 1 - u * u)));
      }
      return 0;
    };
    const lo = TANK_Z0 - TANK_DOME + 0.6;
    const hi = TANK_Z1 + TANK_DOME - 0.6;
    const knots: number[][] = [];
    for (let i = 0; i <= 24; i++) {
      const s = lo + ((TANK_Z0 - lo) * i) / 24;
      knots.push([s, ell(s), 1]);
    }
    for (let i = 1; i <= 24; i++) {
      const s = TANK_Z1 + ((hi - TANK_Z1) * i) / 24;
      knots.push([s, ell(s), 1]);
    }
    const RINGS = [TANK_Z0 + 12, TANK_Z1 - 12];
    const bands = G.bandsOf(knots, [TANK_Z0 + 6, ...RINGS.flatMap((z) => [z - 2.5, z + 2.5]), TANK_Z1 - 6], F, P, { radius: ell, slope: ellSlope, rows: 6 });
    const shapes: unknown[] = [];
    bands.bands.forEach((band: { s0: number; s1: number; profile: number[][]; paths: SolidPaths; seam: string }, index: number) => {
      if (RINGS.some((z) => Math.abs((band.s0 + band.s1) / 2 - z) < 1)) return; // the band under a ring is the ring
      const id = R.nameFor(`${part}.shell`);
      const shape = record(A.solid(F, band.profile, { name: id, radius: ell }));
      shapes.push(shape);
      const mid = (band.s0 + band.s1) / 2;
      const seam = index === 0 || index === bands.bands.length - 2 ? Ln(band.seam, { tone: "faint" }) : "";
      put([x, 0, mid], S(band.paths, { tone: "hi", inner: seam }), { name: id, shapes: [shape] });
    });
    const spans: [number, number, boolean | "first" | "last"][] = [[lo, RINGS[0] - 2.5, "first"], [RINGS[0] + 2.5, RINGS[1] - 2.5, false], [RINGS[1] + 2.5, hi, "last"]];
    for (const [a, b, ends] of spans) {
      const sides = bands.sidesOf(a, b, { ends });
      const rim = ends ? [A.tube(G.arcPoints(F, ends === "first" ? a : b, ell(ends === "first" ? a : b), 0, 2 * Math.PI, 48), 0.4 / KS)] : [];
      put([x, 0, (a + b) / 2], Ln(sides.d, { tone: "hi" }), { bias: 0.4, name: R.nameFor(`${part}.outline`), shapes: [...sides.points.map((list: V3[]) => A.tube(list, 0.4 / KS)), ...rim] });
    }
    /* support bands and brackets to the column */
    for (const z of RINGS) {
      const id = R.nameFor(`${part}.band`);
      put([x, 0, z], S(G.disc(z - 2.5, z + 2.5, TANK_R + 1.4, F, P) as SolidPaths, { tone: "mid" }) + Dots(G.dotsOf(F, z, TANK_R + 1.4, 24, P, { fade: FADE }), { size: 0.38, tone: "mid" }), { name: id, shapes: [record(A.disc(F, z - 2.5, z + 2.5, TANK_R + 1.4, { name: id }))] });
      boxAt({ x: x - 4, y: COL_Y + COL / 2, w: 8, d: -TANK_R - 1.4 - (COL_Y + COL / 2) + 0.4, r: 0.6 }, z - 2.5, 5, { tone: "mid", name: `${part}.bracket` });
    }
    /* outlet boss below, pressurization boss on top */
    turned(F, [[TANK_OUT, 7.5], [lo, 7.5]], { tone: "hi", name: `${part}.outlet` });
    turned(F, [[hi, 4], [TANK_TOP, 4]], { tone: "hi", name: `${part}.vent` });
    tankShapes[part] = shapes;
  });
}

/* ------------------------------------------------------------------------------------ engine body */

const NOZZLE_CUTS = [36, 46, 56, 70, 86, 104];
const BODY = G.bandsOf(
  Array.from({ length: 33 }, (_, i) => {
    const z = EXIT_Z + ((CHAMBER_Z - EXIT_Z) * i) / 32;
    return [z, wallR(z), 1];
  }),
  NOZZLE_CUTS,
  ENGINE,
  P,
  { radius: wallR, slope: wallSlope, rows: 8 },
);
const BODY_SHAPES: unknown[] = [];
const NO_JACKET = ORDER.filter((c) => !cyclesOfPart("jacket").includes(c));
as("nozzle", ALL, () => {
  BODY.bands.forEach((band: { s0: number; s1: number; profile: number[][]; paths: SolidPaths; seam: string }) => {
    const under = band.s0 === INLET_Z[0];
    as("nozzle", under ? NO_JACKET : ALL, () => {
      const id = R.nameFor("nozzle.band");
      const shape = record(A.solid(ENGINE, band.profile, { name: id, radius: wallR }));
      BODY_SHAPES.push(shape);
      put([0, 0, (band.s0 + band.s1) / 2], S(band.paths, { tone: "hi" }), { name: id, shapes: [shape] });
    });
  });
  const outline = (from: number, to: number, ends: boolean | "first" | "last", name: string, cycles: CycleId[]) =>
    as("nozzle", cycles, () => {
      const sides = BODY.sidesOf(from, to, { ends });
      put([0, 0, (from + to) / 2], Ln(sides.d, { tone: "hi" }), { bias: 0.3, name, shapes: sides.points.map((list: V3[]) => A.tube(list, 0.4 / KS)) });
    });
  outline(EXIT_Z, INLET_Z[0], false, "nozzle.outline", ALL);
  outline(INLET_Z[0], INLET_Z[1], false, "nozzle.outlineMid", NO_JACKET);
  outline(INLET_Z[1], CHAMBER_Z, false, "nozzle.outlineTop", ALL);
  /* the open exit: the dark inside of the bell */
  const lip = G.ringBand(EXIT_Z - 1.6, EXIT_Z, wallR(EXIT_Z) - 1, wallR(EXIT_Z) + 0.8, ENGINE, P);
  const voidD = G.circleOf(ENGINE, EXIT_Z - 1.6, wallR(EXIT_Z) - 1, P, 96);
  put([0, 0, EXIT_Z - 0.8], S(lip, { tone: "hi" }) + `<path class="iso-shade" data-shade="0" d="${voidD}"/>`, { bias: -0.1, name: "nozzle.lip", shapes: [record(A.ring(ENGINE, EXIT_Z - 1.6, EXIT_Z, wallR(EXIT_Z) - 1, wallR(EXIT_Z) + 0.8, { name: "nozzle.lip" }))] });
});
as("chamber", ALL, () => {
  /* the weld ring is a solid of its own: outlined together, ring and wall share one hull and look like an open cup */
  turned(ENGINE, [[CHAMBER_Z, CHAMBER_R + 1.6], [CHAMBER_Z + 3, CHAMBER_R + 1.6]], { tone: "hi", name: "chamber.weld" });
  turned(ENGINE, [[CHAMBER_Z + 3, CHAMBER_R], [OUTLET_Z[0], CHAMBER_R]], { tone: "hi", name: "chamber.wall" });
  as("chamber", NO_JACKET, () => turned(ENGINE, [[OUTLET_Z[0], CHAMBER_R], [OUTLET_Z[1], CHAMBER_R]], { tone: "hi", name: "chamber.wall" }));
  turned(ENGINE, [[OUTLET_Z[1], CHAMBER_R], [HEAD_Z0, CHAMBER_R]], { tone: "hi", name: "chamber.wall" });
});

/* cooling jacket: tube-wall ribs on every band, inlet and outlet manifolds, flow up the wall */
const JACKET_CYCLES = cyclesOfPart("jacket");
const INLET_SHAPE: { v: unknown } = { v: null };
const OUTLET_SHAPE: { v: unknown } = { v: null };
as("jacket", JACKET_CYCLES, () => {
  const cuts = [EXIT_Z, ...NOZZLE_CUTS, CHAMBER_Z];
  for (let i = 0; i < cuts.length - 1; i++) {
    let s0 = cuts[i];
    let s1 = cuts[i + 1];
    if (s0 < INLET_Z[1] && s1 > INLET_Z[1]) s0 = INLET_Z[1];
    if (s1 <= INLET_Z[1]) continue;
    /* the tubes of the wall follow the curve: short straight pieces, with seam rings at the band's ends */
    const n = Math.max(1, Math.ceil((s1 - s0) / 4));
    let ribs: { d: string; alpha: number }[] = [];
    for (let k = 0; k < n; k++) {
      const a0 = s0 + ((s1 - s0) * k) / n;
      const a1 = s0 + ((s1 - s0) * (k + 1)) / n;
      ribs = ribs.concat(G.ribsOf(ENGINE, a0, a1, wallR(a0) + 0.05, 64, P, { r1: wallR(a1) + 0.05, fade: [0.1, 0.55], seams: k === 0 && n === 1 ? true : k === 0 ? "first" : k === n - 1 ? "last" : false }));
    }
    const knots = Array.from({ length: n * 2 + 1 }, (_, k) => {
      const z = s0 + ((s1 - s0) * k) / (n * 2);
      return [z, wallR(z) + 0.05, 1];
    });
    put([0, 0, (s0 + s1) / 2], fadedSvg(ribs, { tone: "lo" }), { bias: 0.15, name: R.nameFor("jacket.ribs"), shapes: [A.solid(ENGINE, knots, { radius: (z: number) => wallR(z) + 0.05 })] });
  }
  {
    const ribs = G.ribsOf(ENGINE, CHAMBER_Z + 3, OUTLET_Z[0], CHAMBER_R + 0.05, 72, P, { fade: [0.1, 0.55], seams: "first" });
    put([0, 0, (CHAMBER_Z + OUTLET_Z[0]) / 2], fadedSvg(ribs, { tone: "lo" }), { bias: 0.15, name: R.nameFor("jacket.ribs"), shapes: [A.solid(ENGINE, [[CHAMBER_Z + 3, CHAMBER_R + 0.05], [OUTLET_Z[0], CHAMBER_R + 0.05]])] });
  }
  const inMer = [[INLET_Z[0], 0], [INLET_Z[0], INLET_OUT], [INLET_Z[1], INLET_OUT], [INLET_Z[1], 0]];
  INLET_SHAPE.v = record(A.body(ENGINE, inMer, { name: "jacket.inlet" }));
  put([0, 0, 41], S(G.lathe(inMer, ENGINE, P, {}) as SolidPaths, { tone: "hi" }) + Dots(G.dotsOf(ENGINE, INLET_Z[1], INLET_OUT - 2.2, 36, P, { all: true }), { size: 0.4, tone: "mid" }), { name: "jacket.inlet", shapes: [INLET_SHAPE.v] });
  const outMer = [[OUTLET_Z[0], 0], [OUTLET_Z[0], OUTLET_OUT], [OUTLET_Z[1], OUTLET_OUT], [OUTLET_Z[1], 0]];
  OUTLET_SHAPE.v = record(A.body(ENGINE, outMer, { name: "jacket.outlet" }));
  put([0, 0, 139], S(G.lathe(outMer, ENGINE, P, {}) as SolidPaths, { tone: "hi" }) + Dots(G.dotsOf(ENGINE, OUTLET_Z[1], OUTLET_OUT - 2.2, 32, P, { all: true }), { size: 0.4, tone: "mid" }), { name: "jacket.outlet", shapes: [OUTLET_SHAPE.v] });
});

/** Flow lines up the jacket wall, on the side facing the viewer, cut at the bands so they sort with the pipes. */
export const JACKET_FLOW_ANGLES = [-0.55, -0.2, 0.15, 0.5].map((d) => Math.atan2(V[1], V[0]) + d);
as("jacket", JACKET_CYCLES, () => {
  const cuts = [INLET_Z[1], ...NOZZLE_CUTS.filter((c) => c > INLET_Z[1]), CHAMBER_Z, OUTLET_Z[0]];
  for (const t of JACKET_FLOW_ANGLES) {
    const line: V3[] = [];
    for (let z = INLET_Z[1]; z <= OUTLET_Z[0] + 1e-6; z += 1) {
      if (z > CHAMBER_Z - 0.5 && z < CHAMBER_Z + 3.5) continue; // under the weld band
      line.push(G.pointOf(ENGINE, z, (z >= CHAMBER_Z ? CHAMBER_R : wallR(z)) + 0.7, t));
    }
    const screen = screenLength(line);
    for (let i = 0; i < cuts.length - 1; i++) {
      const piece = line.filter((p) => p[2] >= cuts[i] - 0.5 && p[2] <= cuts[i + 1] + 0.5);
      if (piece.length < 2) continue;
      const svg = flowSvg({ d: pathOf(piece.map(at)), s0: screen(piece[0][2] - INLET_Z[1]), width: 1.1 }, "fuel");
      put([0, 0, (cuts[i] + cuts[i + 1]) / 2], svg.replace(/data-flow=""/g, 'data-flow="" data-jacket=""'), { bias: 0.2, name: R.nameFor("jacket.flow"), shapes: [A.tube(piece, 0.45)] });
    }
  }
});

/* injector head and dome */
const domeU = (s: number) => Math.max(0, Math.min(0.995, (s - 173) / 11));
const domeR = (s: number) => 13 + 11 * Math.sqrt(1 - domeU(s) ** 2);
const domeSlope = (s: number) => (s <= 173 ? 0 : (-11 * domeU(s)) / (11 * Math.sqrt(1 - domeU(s) ** 2)));
const DOME_PROFILE = [[HEAD_Z1, 24], [173, 24], ...Array.from({ length: 14 }, (_, i) => {
  const z = 173 + (11 * (i + 1)) / 15;
  return [z, domeR(z), 1];
}), [DOME_TOP, 13]];
const HEAD_SHAPE = as("injector", ALL, () => {
  const head = turned(ENGINE, [[HEAD_Z0, HEAD_R], [HEAD_Z1, HEAD_R]], {
    tone: "hi",
    name: "injector.head",
    inner: G.arcOf(ENGINE, HEAD_Z0 + 4, HEAD_R, P),
    extra: Dots(G.dotsOf(ENGINE, HEAD_Z1, HEAD_R - 1.8, 30, P, { all: true }), { size: 0.45, tone: "mid" }),
  });
  turned(ENGINE, DOME_PROFILE, { tone: "hi", name: "injector.dome", smooth: { slope: domeSlope, rows: 5 }, extra: Ln(G.circleOf(ENGINE, DOME_TOP, 9.5, P, 48), { tone: "faint" }) });
  return head;
});
const DOME_SHAPE = R.solids.find((s: { name?: string }) => s.name === "injector.dome");

/* ------------------------------------------------------------------------------ turbomachinery */

const PUMP_SHAPES: Record<string, unknown> = {};
for (const side of [-1, 1] as const) {
  const part: PartId = side < 0 ? "fuelPump" : "oxPump";
  as(part, cyclesOfPart(part), () => {
    const sgn = (v: number) => side * v;
    // profile along +x for both pumps, so s rises
    const raw = [
      [PUMP_S1, 9.5],
      [PUMP_S1 - 4, 9.5],
      [PUMP_S1 - 4, 7.6],
      [PUMP_S1 - 9, 7.6],
      [PUMP_S1 - 9, 12],
      [VOLUTE[1] + 4, 16.5, 1],
      [VOLUTE[1], PUMP_R],
      [VOLUTE[0], PUMP_R],
      [VOLUTE[0] - 3, 16],
      [PUMP_S0, 16],
    ];
    const profile = side < 0 ? raw.map((p) => [-p[0], ...p.slice(1)]) : raw.slice().reverse();
    const seams = Ln(G.arcOf(SHAFT, sgn(VOLUTE[0] + 6), PUMP_R, P), { tone: "faint" }) + Ln(G.arcOf(SHAFT, sgn(VOLUTE[1] - 6), PUMP_R, P), { tone: "faint" });
    const shape = turned(SHAFT, profile, {
      tone: "hi",
      name: `${part}.casing`,
      inner: "",
      extra: seams + Dots(G.dotsOf(SHAFT, sgn(VOLUTE[0]), PUMP_R - 1.6, 16, P, { fade: FADE }), { size: 0.4, tone: "mid" }),
    });
    PUMP_SHAPES[part] = shape;
    /* bracket to the pump beam */
    boxAt({ x: sgn(100) - 4, y: COL_Y + 5, w: 8, d: -PUMP_R - (COL_Y + 5) + 0.2, r: 0.6 }, PUMP_BEAM_Z, 8, { tone: "mid", name: `${part}.bracket` });
  });
}

/** A shaft housing between x0 and x1 (absolute), with two bearing collars. */
function housing(x0: number, x1: number, name: string) {
  const [a, b] = x0 < x1 ? [x0, x1] : [x1, x0];
  const C = HOUSING_R + 2.2;
  turned(SHAFT, [[a, HOUSING_R], [a + 3.5, HOUSING_R], [a + 3.5, C], [a + 6.5, C], [a + 6.5, HOUSING_R], [b - 6.5, HOUSING_R], [b - 6.5, C], [b - 3.5, C], [b - 3.5, HOUSING_R], [b, HOUSING_R]], { tone: "mid", name });
}

const TURBINE_SHAPES: Record<string, unknown> = {};
function turbine(cx: number, part: PartId) {
  const profile = [
    [cx - TURB_HALF, 10],
    [cx - TURB_HALF + 3, 14.5, 1],
    [cx - TURB_HALF + 6, TURB_R],
    [cx + TURB_HALF - 6, TURB_R],
    [cx + TURB_HALF - 3, 14.5, 1],
    [cx + TURB_HALF, 10],
  ];
  const ribs = G.ribsOf(SHAFT, cx - TURB_HALF + 6, cx + TURB_HALF - 6, TURB_R + 0.02, 40, P, { fade: [0.1, 0.55], seams: true });
  TURBINE_SHAPES[part] = turned(SHAFT, profile, { tone: "hi", name: `${part}.casing`, extra: fadedSvg(ribs, { tone: "lo" }) });
}

const SINGLE = cyclesOfPart("turbine");
const FF = cyclesOfPart("fuelTurbine");
as("shaft", SINGLE, () => {
  housing(-PUMP_S0, -TURB_HALF, "shaft.housingF");
  housing(TURB_HALF, PUMP_S0, "shaft.housingO");
});
as("shaft", FF, () => {
  housing(-PUMP_S0, -FF_X - TURB_HALF, "shaft.housingFF");
  housing(FF_X + TURB_HALF, PUMP_S0, "shaft.housingOF");
});
as("turbine", SINGLE, () => turbine(0, "turbine"));
as("fuelTurbine", FF, () => turbine(-FF_X, "fuelTurbine"));
as("oxTurbine", FF, () => turbine(FF_X, "oxTurbine"));

/** A preburner or gas generator standing on its turbine: saddle pad, body, domed injector cap, top port. */
const BURNER: Record<string, { top: V3; ports: Record<string, V3>; shape: unknown }> = {};
function burner(cx: number, part: PartId, cycles: CycleId[], r: number, ports: Record<string, { at: [number, number]; dir: V3 }>) {
  as(part, cycles, () => {
    const turb = TURBINE_SHAPES[cx === 0 ? "turbine" : cx < 0 ? "fuelTurbine" : "oxTurbine"];
    const base = padOn(turb, [cx, 0, ZA + TURB_R - 3], UP, r + 1.5, 4.5, { tone: "mid", name: `${part}.pad` });
    const F = G.frameOf([cx, 0, 0], UP, X, [0, 1, 0]);
    const z0 = base[2];
    const z1 = PB_TOP - 9;
    const prof = [[z0, r + 1.4], [z0 + 3, r + 1.4], [z0 + 3, r], [z1, r], [z1 + 5.6, 6.5], [PB_TOP, 6.5]];
    const shape = turned(F, prof, {
      tone: "hi",
      name: `${part}.body`,
      extra: Ln(G.circleOf(F, PB_TOP, 3.4, P, 32), { tone: "faint" }) + Dots(G.dotsOf(F, z0 + 3, r + 0.7, 16, P, { all: true }), { size: 0.38 }),
    });
    const out: Record<string, V3> = {};
    for (const [key, port] of Object.entries(ports)) {
      const p: V3 = [cx + port.dir[0] * (r - 0.5), port.dir[1] * (r - 0.5), port.at[1]];
      out[key] = [p[0], p[1], p[2]];
    }
    BURNER[part] = { top: [cx, 0, PB_TOP], ports: out, shape };
  });
}
burner(0, "gasGenerator", cyclesOfPart("gasGenerator"), GG_R, { fuel: { at: [0, ZA + 40], dir: [-1, 0, 0] }, ox: { at: [0, ZA + 40], dir: [1, 0, 0] } });
burner(0, "preburner", cyclesOfPart("preburner"), PB_R, { fuel: { at: [0, ZA + 40], dir: [-1, 0, 0] }, ox: { at: [0, ZA + 40], dir: [1, 0, 0] } });
burner(-FF_X, "fuelPreburner", FF, PB_R, { ox: { at: [0, ZA + 30], dir: [0, -1, 0] } });
burner(FF_X, "oxPreburner", FF, PB_R, { fuel: { at: [0, ZA + 38], dir: [0, -1, 0] } });

/* ------------------------------------------------------------------------------ helium (pressure-fed) */

as("heBottle", cyclesOfPart("heBottle"), () => {
  const c: V3 = [0, 0, 300];
  ballAt(c, 15, { tone: "hi", name: "heBottle.sphere" });
  boxAt({ x: -2.5, y: COL_Y + 5, w: 5, d: -(COL_Y + 5) - 13.55, r: 0.5 }, TOP_BEAM_Z + 4, 6, { tone: "mid", name: "heBottle.cradle" });
  turned(G.frameOf([0, 0, 0], UP, X, [0, 1, 0]), [[c[2] + Math.sqrt(225 - 16), 4], [c[2] + 18, 4]], { tone: "hi", name: "heBottle.neck", meta: { seated: true, cut: R.solids.filter((x: { name?: string }) => x.name === "heBottle.sphere") } });
  boxAt({ x: -7, y: -5, w: 14, d: 10, r: 1 }, c[2] + 18, 9, { tone: "hi", name: "heBottle.regulator", extra: Ln(planOutline(insetPlan({ x: -7, y: -5, w: 14, d: 10, r: 1 }, 1), c[2] + 27, P, 2), { tone: "faint" }) });
});

/* ------------------------------------------------------------------------------------------ pipes */

const pumpX = (side: -1 | 1, s: number) => side * s;
const PIPES = new Map<PipeId, ReturnType<typeof pipe>>();
function line(id: PipeId, build: (fluid: Fluid) => ReturnType<typeof pipe>, part: PartId = "pipe") {
  const cycles = cyclesOfPipe(id);
  const fluids = new Set(cycles.map((c) => CYCLES[c].links.find((l) => l.pipe === id)!.fluid));
  if (fluids.size !== 1) {
    // a pipe whose contents differ between cycles is built once per fluid
    for (const fluid of fluids) {
      const these = cycles.filter((c) => CYCLES[c].links.find((l) => l.pipe === id)!.fluid === fluid);
      as(part, these, () => PIPES.set(id, build(fluid)), id);
    }
    return;
  }
  as(part, cycles, () => PIPES.set(id, build([...fluids][0])), id);
}

const PUMP_BOTTOM = ZA - PUMP_R;
const PUMP_TOP = ZA + PUMP_R;
const MAIN_R = 4.6;
const TAP_R = 1.8;
const HOT_R = 6;

/* tank to pump */
for (const side of [-1, 1] as const) {
  const id: PipeId = side < 0 ? "feed-fuel" : "feed-ox";
  line(id, (fluid) => pipe([[side * TANK_X, 0, TANK_OUT], [side * TANK_X, 0, ZA], [side * PUMP_S1, 0, ZA]], MAIN_R, fluid, { flangeR: 1.6 }));
}

/* pressure-fed: tank straight to the injector head */
const HEAD_PORT_Z = 154;
for (const side of [-1, 1] as const) {
  const id: PipeId = side < 0 ? "pf-fuel" : "pf-ox";
  line(id, (fluid) => {
    const port = padOn(HEAD_SHAPE, [side * (HEAD_R - 2), 0, HEAD_PORT_Z], [side, 0, 0], MAIN_R * 1.3 + 0.4, 4.5, { name: `${id}.port` });
    return pipe([[side * TANK_X, 0, TANK_OUT], [side * TANK_X, 0, HEAD_PORT_Z], port], MAIN_R, fluid, { valve: 0.32, valveSide: [side, 0, 0] });
  });
}

/* pump discharge down: fuel to the jacket inlet, oxygen to the injector head */
line("fuel-down", (fluid) => {
  const top = padOn(PUMP_SHAPES.fuelPump, [-100, 0, PUMP_BOTTOM + 3], [0, 0, -1], MAIN_R * 1.3 + 0.4, 5, { name: "fuel-down.port" });
  const bottom = padOn(INLET_SHAPE.v, [-INLET_OUT + 2, 0, 41], [-1, 0, 0], MAIN_R * 1.3 + 0.4, 4, { name: "fuel-down.inlet" });
  return pipe([top, [-100, 0, 41], bottom], MAIN_R, fluid, { valve: 0.3, valveSide: [-1, 0, 0] });
});
line("ox-down", (fluid) => {
  const top = padOn(PUMP_SHAPES.oxPump, [100, 0, PUMP_BOTTOM + 3], [0, 0, -1], MAIN_R * 1.3 + 0.4, 5, { name: "ox-down.port" });
  const port = padOn(HEAD_SHAPE, [HEAD_R - 2, 0, HEAD_PORT_Z], [1, 0, 0], MAIN_R * 1.3 + 0.4, 4.5, { name: "ox-down.head" });
  return pipe([top, [100, 0, HEAD_PORT_Z], port], MAIN_R, fluid, { valve: 0.68 });
});

/* oxygen up to the preburner top (oxygen-rich and full flow) */
const ARCH_Z = PB_TOP + 20;
for (const [id, cx] of [["ox-up", 0], ["ox-up-ff", FF_X]] as [PipeId, number][]) {
  line(id, (fluid) => {
    const top = padOn(PUMP_SHAPES.oxPump, [104, 0, PUMP_TOP - 3], UP, MAIN_R * 1.3 + 0.4, 4, { name: `${id}.port` });
    return pipe([top, [104, 0, ARCH_Z], [cx, 0, ARCH_Z], BURNER[cx === 0 ? "preburner" : "oxPreburner"].top], MAIN_R, fluid, { valve: 0.17, valveSide: [1, 0, 0] });
  });
}

/* the jacket outlet rises to the turbine or the preburner, in front */
function riser(id: PipeId, toward: [number, number], target: V3, archZ: number) {
  line(id, (fluid) => {
    const dir = G.unit3([toward[0], toward[1], 0]) as V3;
    const port = padOn(OUTLET_SHAPE.v, [dir[0] * (OUTLET_OUT - 2), dir[1] * (OUTLET_OUT - 2), 139], dir, MAIN_R * 1.3 + 0.4, 4, { name: `${id}.port` });
    return pipe([port, [toward[0], toward[1], 139], [toward[0], toward[1], archZ], [target[0], target[1], archZ], target], MAIN_R, fluid);
  });
}
const TURBINE_TOP: V3 = [0, 0, 0];
as("turbine", cyclesOfPipe("riser-turbine"), () => {
  const p = padOn(TURBINE_SHAPES.turbine, [0, 0, ZA + TURB_R - 3], UP, MAIN_R * 1.3 + 0.4, 4.5, { name: "riser-turbine.port" });
  TURBINE_TOP.splice(0, 3, ...p);
}, "riser-turbine");
riser("riser-turbine", [-58, 30], TURBINE_TOP, TURBINE_TOP[2] + 28);
riser("riser-pb", [-58, 30], BURNER.preburner.top, ARCH_Z);
riser("riser-ff", [-72, 26], BURNER.fuelPreburner.top, ARCH_Z);

/* taps: a few percent of a propellant from the top of its pump to a burner's side port */
function tap(id: PipeId, side: -1 | 1, s: number, legs: (from: V3) => V3[], to: V3, dir: V3) {
  line(id, (fluid) => {
    const pump = side < 0 ? PUMP_SHAPES.fuelPump : PUMP_SHAPES.oxPump;
    const from = padOn(pump, [side * s, 0, PUMP_TOP - 2], UP, TAP_R * 1.5 + 0.5, 3, { name: `${id}.port` });
    const burnerShape = Object.values(BURNER).find((b) => Object.values(b.ports).some((p) => p === to))!.shape;
    const end = padOn(burnerShape, to, dir, TAP_R * 1.5 + 0.5, 3, { name: `${id}.boss` });
    return pipe([from, ...legs(from), end], TAP_R, fluid, { flangeR: 1.5, bend: 3 });
  });
}
const gg = BURNER.gasGenerator.ports;
const pb = BURNER.preburner.ports;
tap("tap-fuel-gg", -1, 104, () => [[-104, 0, gg.fuel[2]]], gg.fuel, [-1, 0, 0]);
tap("tap-ox-gg", 1, 92, () => [[92, 0, gg.ox[2]]], gg.ox, [1, 0, 0]);
tap("tap-fuel-pb", -1, 104, () => [[-104, 0, pb.fuel[2]]], pb.fuel, [-1, 0, 0]);
tap("tap-ox-pb", 1, 92, () => [[92, 0, pb.ox[2]]], pb.ox, [1, 0, 0]);
{
  const fo = BURNER.oxPreburner.ports.fuel;
  const of = BURNER.fuelPreburner.ports.ox;
  tap("tap-fuel-ff", -1, 104, () => [[-104, 0, fo[2]], [-104, -38, fo[2]], [FF_X, -38, fo[2]]], fo, [0, -1, 0]);
  tap("tap-ox-ff", 1, 92, () => [[92, 0, of[2]], [92, -38, of[2]], [-FF_X, -38, of[2]]], of, [0, -1, 0]);
}

/* turbine exhaust: down into the dome (closed cycles) or overboard (gas generator) */
line("hot-down", (fluid) => {
  const from = padOn(TURBINE_SHAPES.turbine, [0, 0, ZA - TURB_R + 3], [0, 0, -1], HOT_R * 1.3 + 0.4, 4.5, { name: "hot-down.port" });
  return pipe([from, [0, 0, DOME_TOP]], HOT_R, fluid);
});
for (const [id, side] of [["hot-down-f", -1], ["hot-down-o", 1]] as [PipeId, -1 | 1][]) {
  line(id, (fluid) => {
    const r = 4.4;
    const turb = side < 0 ? TURBINE_SHAPES.fuelTurbine : TURBINE_SHAPES.oxTurbine;
    const from = padOn(turb, [side * FF_X, 0, ZA - TURB_R + 3], [0, 0, -1], r * 1.3 + 0.4, 4.5, { name: `${id}.port` });
    const to = padOn(DOME_SHAPE, [side * 22, 0, 168], [side, 0, 0], r * 1.3 + 0.4, 4, { name: `${id}.dome` });
    return pipe([from, [side * FF_X, 0, 168], to], r, fluid);
  });
}
line("gg-exhaust", (fluid) => {
  const r = 5;
  const n = G.unit3([0, 0.62, -0.78]) as V3;
  const from = padOn(TURBINE_SHAPES.turbine, [0, n[1] * (TURB_R - 3), ZA + n[2] * (TURB_R - 3)], n, r * 1.3 + 0.4, 4.5, { name: "gg-exhaust.port" });
  const p1 = G.add3(from, G.mul3(n, 16)) as V3;
  const exit: V3 = [-34, 52, 92];
  const res = pipe([from, p1, [-34, 52, p1[2]], exit], r, fluid, { flanges: [true, false] });
  /* the exhaust exit: a collar and a short flared nozzle that throws the gas overboard */
  const F = G.frameOf(exit, [0, 0, -1], X, [0, 1, 0]);
  turned(F, [[0, r * 1.3], [2, r * 1.3], [2, r + 0.6], [11, r + 4.2]], { tone: "hi", name: "gg-exhaust.exit" });
  return res;
});

/* helium lines from the regulator to the tank tops */
for (const side of [-1, 1] as const) {
  const id: PipeId = side < 0 ? "he-fuel" : "he-ox";
  line(id, (fluid) => {
    const from: V3 = [side * 7, 0, 322.5];
    return pipe([from, [side * 40, 0, 322.5], [side * 40, 0, TANK_TOP + 14], [side * TANK_X, 0, TANK_TOP + 14], [side * TANK_X, 0, TANK_TOP]], 1.5, fluid, { flangeR: 1.7, bend: 4 });
  });
}

/* main valves are drawn by the pipes that carry them; give them their part ids */
for (const item of R.items as Item[]) {
  if (!item.name.includes(".valve")) continue;
  if (item.pipe === "fuel-down" || item.pipe === "pf-fuel") item.part = "mainFuelValve";
  if (item.pipe === "ox-down" || item.pipe === "pf-ox" || item.pipe === "ox-up" || item.pipe === "ox-up-ff") item.part = "mainOxValve";
}

/* --------------------------------------------------------------------------------- painter's order */

/** Settled keys from `_engine-plumbing-settle.ts`, where present; depth keys otherwise. */
for (const item of R.items as Item[]) {
  const settled = (KEYS as Record<string, number>)[item.name];
  if (settled !== undefined) item.key = settled;
}
export const ITEMS: Item[] = (R.items as Item[]).slice().sort((a, b) => a.key - b.key);
export const KEYED = (R.items as Item[]).every((item) => (KEYS as Record<string, number>)[item.name] !== undefined);
export const BACK_SVG = BACK.join("");
