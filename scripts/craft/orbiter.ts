/**
 * The Space Shuttle orbiter, payload bay doors open, for the Home drawings that show one (scripts/craft/shuttle.ts,
 * scripts/craft/iss.ts). Modelled in the orbiter's own frame, in metres: x aft from the nose tip, y to starboard,
 * z up from the centreline of the payload bay (docs/handoff/craft-shuttle/geometry.md has the numbers and where
 * each came from). The caller says where that frame sits in its model.
 *
 * Left out on purpose: the tile pattern, lettering and flags, thrusters, the body flap, the Ku-band dish and
 * the fittings in the bay.
 */
import { add, box, cross, dot, frame, lathe, mul, panel, poly, prism, rad, rungs, Scene, sub, type Camera, type Decor, type El, type Part, type PolyOptions, type Tone, type V2, type V3 } from "./ink";

// Set by buildOrbiter for the orbiter being drawn.
let AFT: V3 = [0, -1, 0];
let STAR: V3 = [1, 0, 0];
let UP: V3 = [0, 0, 1];
let B = (x: number, y: number, z: number): V3 => [y, -x, z];
let BELLY_TONE: Tone | undefined;
/** The tone of a flat face: the belly's, if one was asked for and the face looks straight down. */
const flatTone = (cam: Camera) => (n: V3): Tone => {
  if (BELLY_TONE && dot(n, UP) < -0.9) return BELLY_TONE;
  const l = dot(n, cam.L);
  return l >= 0.6 ? "paper" : l >= 0.12 ? "tone1" : "tone2";
};

// ───────── lofted bodies: the kit has turned and flat-faced solids, the fuselage is neither ─────────
interface Section {
  x: number;
  /** Half-width, top, bottom, and the height at which it is widest. */
  w: number;
  zt: number;
  zb: number;
  zm: number;
}
/** Facets round a section. Enough of them that the steps in a tone's edge are too small to see at Home's size. */
const SIDES = 40;
/** A point on a section's outline: t runs from starboard (0) over the top (90°) to port (180°) and under. */
const onSection = (s: Section, t: number): V3 => {
  const c = Math.cos(t);
  const q = Math.sin(t);
  const y = s.w * Math.sign(c) * Math.abs(c) ** 0.62;
  const z = q >= 0 ? s.zm + (s.zt - s.zm) * q ** 0.62 : s.zm - (s.zm - s.zb) * (-q) ** 0.36;
  return B(s.x, y, z);
};
const between = (a: Section, b: Section, x: number): Section => {
  const k = (x - a.x) / (b.x - a.x);
  return { x, w: a.w + (b.w - a.w) * k, zt: a.zt + (b.zt - a.zt) * k, zb: a.zb + (b.zb - a.zb) * k, zm: a.zm + (b.zm - a.zm) * k };
};

/** A convex body through a run of sections, shaded like a turned one, with no lines between its facets. */
function loft(cam: Camera, sections: Section[], options: PolyOptions & { dark?: (face: number) => boolean } = {}): Part {
  const verts = sections.flatMap((s) => Array.from({ length: SIDES }, (_, i) => onSection(s, ((i + 0.5) / SIDES) * Math.PI * 2)));
  const faces: number[][] = [];
  for (let k = 0; k < sections.length - 1; k++) for (let i = 0; i < SIDES; i++) faces.push([k * SIDES + i, k * SIDES + ((i + 1) % SIDES), (k + 1) * SIDES + ((i + 1) % SIDES), (k + 1) * SIDES + i]);
  faces.push(Array.from({ length: SIDES }, (_, i) => i), Array.from({ length: SIDES }, (_, i) => (sections.length - 1) * SIDES + i));
  const tone = (n: V3, face: number): Tone => {
    if (options.dark?.(face)) return "tone2";
    if (BELLY_TONE && dot(n, UP) < -0.75) return BELLY_TONE;
    const l = dot(n, cam.L);
    return l >= 0.3 ? "paper" : l >= -0.22 ? "tone1" : "tone2";
  };
  return merged(poly(cam, verts, faces, { crease: null, tone, ...options }));
}

/** Joins a part's separate facet fills of one tone into one path each, so that no hairline shows between facets. */
export function merged(part: Part): Part {
  const fills = new Map<string, string>();
  const rest: El[] = [];
  part.els.forEach((e, i) => {
    if (i === 0 || !/^(paper|tone1|tone2|solid)$/.test(e.cls)) return void rest.push(e);
    const n = (e.d.match(/-?\d+(\.\d+)?/g) ?? []).map(Number);
    const p: V2[] = [];
    for (let k = 0; k + 1 < n.length; k += 2) p.push([n[k]!, n[k + 1]!]);
    let area = 0;
    p.forEach((a, k) => {
      const b = p[(k + 1) % p.length]!;
      area += a[0] * b[1] - a[1] * b[0];
    });
    if (area < 0) p.reverse();
    fills.set(e.cls, (fills.get(e.cls) ?? "") + `M${p.map((v) => `${v[0]} ${v[1]}`).join("L")}Z`);
  });
  const base = rest.shift()!;
  return { ...part, els: [base, ...[...fills].map(([cls, d]) => ({ cls, d })), ...rest] };
}

// ───────── the fuselage's sections ─────────
const noseAt = (x: number): Section => {
  const k = x / 3.6;
  return { x, w: 2.15 * k ** 0.52, zt: -1.57 + 2.32 * k ** 0.6, zb: -1.57 - 1.53 * k ** 0.42, zm: -1.57 - 0.33 * k };
};
const CABIN: Section[] = [
  { x: 4.0, w: 2.25, zt: 0.9, zb: -3.12, zm: -1.75 },
  { x: 4.9, w: 2.42, zt: 1.62, zb: -3.14, zm: -1.42 },
  { x: 5.7, w: 2.51, zt: 2.25, zb: -3.15, zm: -1.13 },
  { x: 7.2, w: 2.63, zt: 2.6, zb: -3.15, zm: -0.58 },
  { x: 8.79, w: 2.67, zt: 2.67, zb: -3.15, zm: 0 },
];
const NOSE: Section[] = [...[0.12, 0.3, 0.55, 0.9, 1.3, 1.8, 2.3, 2.8, 3.3].map(noseAt), CABIN[0]!];
const cabinAt = (x: number): Section => {
  const i = Math.max(0, Math.min(CABIN.length - 2, CABIN.findIndex((s, k) => k < CABIN.length - 1 && x <= CABIN[k + 1]!.x)));
  return between(CABIN[i]!, CABIN[i + 1]!, x);
};

/** The payload bay: front and back, half its width, the sill's height and how deep the trough is. */
const BAY0 = 8.9;
const BAY1 = 27.1;
const BAY_W = 2.3;
const SILL = 0.51;
const DEEP = 2.1;
const HALF = 2.67;
const BELLY = -3.15;

/** Where the orbiter is in the model: its nose tip's place, and the directions of its aft, starboard and up. */
export interface Placement {
  origin: V3;
  aft: V3;
  star: V3;
  up: V3;
}

/**
 * The orbiter, payload bay doors open, as a scene of its own. `belly` darkens the tiled underside (the faces that
 * look straight down from the orbiter), for a view from below.
 */
export function buildOrbiter(cam: Camera, at: Placement, options: { cut?: boolean; contour?: boolean; belly?: Tone } = {}): Scene {
  AFT = at.aft;
  STAR = at.star;
  UP = at.up;
  B = (x, y, z) => add(at.origin, add(mul(AFT, x), add(mul(STAR, y), mul(UP, z))));
  BELLY_TONE = options.belly;
  const scene = new Scene(cam);
  scene.sliver = 0.03;
  scene.cut = options.cut ?? true;
  scene.contour = options.contour ?? true;

  // Forward fuselage: the nose, dark at its cap, and the cabin with its windows.
  scene.add("nose", loft(cam, NOSE, { dark: (face) => face < SIDES }));
  {
    const decor: Decor[] = [];
    const pane = (x0: number, x1: number, t0: number, t1: number, fill: Tone | undefined, line?: string) => {
      const p = [onSection(cabinAt(x0), rad(t0)), onSection(cabinAt(x0), rad(t1)), onSection(cabinAt(x1), rad(t1)), onSection(cabinAt(x1), rad(t0))];
      let n = cross(sub(p[1]!, p[0]!), sub(p[3]!, p[0]!));
      const out = sub(p[0]!, B((x0 + x1) / 2, 0, -0.5));
      if (dot(n, out) < 0) n = mul(n, -1);
      decor.push({ n, lines: [p], fill, line, close: true });
    };
    // Six windshield panes round the front, two overhead windows, and the side hatch on the port side.
    for (const [t0, t1] of [[38, 57], [60, 76], [78, 89], [91, 102], [104, 120], [123, 142]] as const) pane(4.42, 5.5, t0, t1, "solid", "thin");
    for (const [t0, t1] of [[76, 87], [93, 104]] as const) pane(6.25, 6.85, t0, t1, "solid", "thin");
    pane(6.7, 7.7, 196, 212, undefined, "thin");
    // Sections every 0.4 m or so, for the same reason as SIDES.
    const fine = CABIN.flatMap((s, i) => (i === 0 ? [s] : [1, 2, 3].map((k) => between(CABIN[i - 1]!, s, CABIN[i - 1]!.x + ((s.x - CABIN[i - 1]!.x) * k) / 3))));
    scene.add("cabin", loft(cam, fine, { decor }));
  }

  // Mid fuselage, with the open bay drawn into its top: of the inside, this view shows the far wall, the aft
  // bulkhead and part of the floor (a sight line goes down 1 m for every metre it runs aft and to starboard).
  {
    const floor = SILL - DEEP;
    const p = (x: number, y: number, z: number) => B(x, y, z);
    const farWall = [p(BAY0, BAY_W, SILL), p(BAY1, BAY_W, SILL), p(BAY1, BAY_W, floor), p(BAY0 + DEEP, BAY_W, floor)];
    const aftWall = [p(BAY1, -BAY_W, SILL), p(BAY1, BAY_W, SILL), p(BAY1, BAY_W, floor), p(BAY1, -BAY_W + DEEP, floor)];
    const deck = [p(BAY0 + DEEP, -BAY_W + DEEP, floor), p(BAY1, -BAY_W + DEEP, floor), p(BAY1, BAY_W, floor), p(BAY0 + DEEP, BAY_W, floor)];
    const frames: V3[][] = [];
    for (let x = BAY0 + DEEP + 2.6; x < BAY1 - 1; x += 2.6) frames.push([p(x, -BAY_W + DEEP, floor), p(x, BAY_W, floor), p(x - DEEP, BAY_W - DEEP, SILL)]);
    scene.add(
      "mid",
      box(cam, B((8.79 + 27.2) / 2, 0, (SILL + BELLY) / 2), [AFT, STAR, UP], [(27.2 - 8.79) / 2, HALF, (SILL - BELLY) / 2], {
        tone: flatTone(cam),
        decor: [
          { n: UP, lines: [deck], fill: "tone1", close: true },
          { n: UP, lines: [farWall, aftWall], fill: "tone2", line: "thin", close: true },
          { n: UP, lines: frames, line: "faint" },
          { n: UP, lines: [[p(BAY0, -BAY_W, SILL), p(BAY1, -BAY_W, SILL), p(BAY1, BAY_W, SILL), p(BAY0, BAY_W, SILL)]], line: "thin", close: true },
        ],
      }),
    );
  }

  // Aft fuselage: it widens to the base, and its front face stands above the bay.
  {
    const v = (x: number, w: number): V3[] => [B(x, -w, BELLY), B(x, w, BELLY), B(x, w, 2.55), B(x, -w, 2.55)];
    scene.add("aft", poly(cam, [...v(27.2, HALF), ...v(32.74, 3.35)], [[0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]], { tone: flatTone(cam) }));
  }

  // Three main engines and the two smaller engines of the pods: from in front only their rims clear the base.
  const bell = (name: string, x: number, y: number, z: number, length: number, r: number) =>
    scene.add(name, lathe(cam, frame(B(x, y, z), AFT, UP), [[0, r * 0.5], [length * 0.3, r * 0.76], [length * 0.65, r * 0.92], [length, r]], { smooth: [1, 2], crease: null }));
  bell("engine-top", 32.74, 0, 2.0, 2.1, 1.18);
  bell("engine-port", 32.74, -1.61, -0.9, 2.75, 1.18);
  bell("engine-star", 32.74, 1.61, -0.9, 2.75, 1.18);

  // The pods on the shoulders of the aft fuselage, either side of the fin, each ending in an engine bell.
  for (const [side, s] of [["star", 1], ["port", -1]] as const) {
    scene.add(`pod-${side}`, lathe(cam, frame(B(27.3, s * 2.3, 2.62), AFT, UP), [[0, 0.3], [0.5, 0.72], [1.5, 1.0], [3.0, 1.14], [6.6, 1.2]], { smooth: [1, 2, 3], ghost: true }), { after: ["aft", "engine*"] });
    scene.add(`pod-bell-${side}`, lathe(cam, frame(B(33.9, s * 2.24, 2.4), AFT, UP), [[0, 0.3], [0.7, 0.6]], { outline: "thin", crease: null }), { before: [`pod-${side}`] });
  }

  // The fin, with the hinge line of the rudder.
  scene.add(
    "fin",
    prism(cam, frame(B(0, 0, 0), STAR, UP), [[2.54, 27.25], [2.54, 33.28], [10.56, 37.24], [10.56, 34.48], [3.33, 27.25]], -0.3, 0.3, {
      decor: [{ n: mul(STAR, -1), lines: [[B(30.6, -0.31, 2.6), B(36.14, -0.31, 10.5)]], line: "thin" }],
    }),
    { after: ["pod-star", "aft"], before: ["pod-port"] },
  );

  // Wings: the long glove and the wing proper, each a thin wedge; the elevons' hinge line on top.
  for (const [side, s] of [["star", 1], ["port", -1]] as const) {
    const top = (y: number) => -1.95 + (-2.26 + 1.95) * ((y - HALF) / 9.23);
    const bottom = (y: number) => BELLY + 0.72 * ((y - HALF) / 9.23);
    const wedge = (name: string, plan: Array<[number, number, number?]>, decor?: Decor[]) => {
      const n = plan.length;
      const verts = [...plan.map(([x, y, zt]) => B(x, s * y, zt ?? top(y))), ...plan.map(([x, y]) => B(x, s * y, bottom(y)))];
      const faces = [plan.map((_, i) => i), plan.map((_, i) => n + i), ...plan.map((_, i) => [i, (i + 1) % n, n + ((i + 1) % n), n + i])];
      scene.add(name, poly(cam, verts, faces, { decor, tone: flatTone(cam) }));
    };
    wedge(`glove-${side}`, [[6.71, HALF, -2.75], [20.02, 4.78], [20.02, HALF]]);
    wedge(`wing-${side}`, [[20.02, HALF], [20.02, 4.78], [27.13, 11.9], [30.64, 11.9], [32.27, HALF]], [
      { n: UP, lines: [[B(29.24, s * (HALF + 0.05), top(HALF) + 0.01), B(29.24, s * 11.85, top(11.9) + 0.01)]], line: "thin" },
      { n: UP, lines: [[B(29.24, s * 7.94, top(7.94) + 0.01), B(31.34, s * 7.94, top(7.94) + 0.01)]], line: "faint" },
    ]);
  }

  // Payload bay doors, open: each a quarter of a pipe hanging beside the fuselage, hollow side up, four radiator
  // panels along its length.
  for (const [side, s] of [["star", 1], ["port", -1]] as const) {
    const at = (deg: number): [number, number] => [5.29 + 2.67 * Math.cos(rad(deg)), 1.22 + 2.67 * Math.sin(rad(deg))];
    const arc = [195, 221.5, 248, 274].map(at);
    for (let i = 0; i < 3; i++) {
      const [y0, z0] = arc[i]!;
      const [y1, z1] = arc[i + 1]!;
      const q: [V3, V3, V3, V3] = [B(8.9, s * y0, z0), B(8.9, s * y1, z1), B(27.1, s * y1, z1), B(27.1, s * y0, z0)];
      scene.add(`door-${side}${i}`, panel(cam, q, { outline: "thin", thick: 0.12, decor: [{ lines: rungs([q[0], q[3], q[2], q[1]], 3), line: "faint" }] }));
    }
  }
  return scene;
}
