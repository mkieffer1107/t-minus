#!/usr/bin/env bun
/**
 * Makes src/app/home/craft/shuttle.svg: Space Shuttle Discovery, payload bay doors open, letting go of the
 * Hubble Space Telescope. An ink drawing for Home, with one looping motion.
 *
 *   bun scripts/craft/shuttle.ts                    # writes the drawing
 *   bun scripts/craft/shuttle.ts --out x.svg        # a trial somewhere else (see the flags below)
 *
 * Everything is modelled in the orbiter's own frame, in metres: x aft from the nose tip, y to starboard, z up
 * from the centreline of the payload bay (docs/handoff/craft-shuttle/geometry.md has the numbers and where each
 * came from). `B` carries a body point into the kit's model so that the nose points to the lower left of the
 * page: the reader sees the windshield, the port side, the top and into the open bay.
 *
 * The moment is the release after a servicing flight, as on Discovery's own in December 1999: the telescope
 * stands upright over the back of the bay with its aperture door open and its two long flexible solar wings out,
 * and the arm has just let go of it. (At the first release, in April 1990, the telescope lay along the orbiter
 * above the cabin and its aperture door was still shut; --door 0 draws the door shut.)
 *
 * The motion (CSS in the file's own <style>, inside prefers-reduced-motion: no-preference): the telescope
 * eases straight up and away from the arm, fades, and comes back. A straight line in space is an exact 2D
 * translation under this projection. The orbiter and the arm do not move.
 *
 * Left out on purpose: the tile pattern, lettering and flags, thrusters, the body flap (hidden from here), the
 * Ku-band dish, cargo fittings in the bay, the telescope's handrails and small aerials.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { add, ball, box, camera, cross, dot, frame, lathe, lerp, mul, panel, poly, prism, project, rad, rungs, Scene, sub, tube, unit, type Camera, type Decor, type El, type LatheOptions, type Part, type PolyOptions, type Tone, type V2, type V3 } from "./ink";

const args = process.argv.slice(2);
const flag = (name: string, fallback: number): number => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? Number(args[i + 1]) : fallback;
};
const outFlag = args.indexOf("--out");
const OUT = outFlag >= 0 ? resolve(args[outFlag + 1]!) : resolve(import.meta.dirname, "../../src/app/home/craft/shuttle.svg");

/** Drawing units per metre: the drawing comes out about 1000 units wide, like the rest of the cast. */
const SCALE = flag("scale", 35);
/** 0 draws the telescope's aperture door shut. */
const DOOR = flag("door", 1);
/** How far the telescope rises in the motion, metres. */
const RISE = flag("rise", 5);
const CUT = flag("cut", 1);
const CONTOUR = flag("contour", 1);
const NAMES = args.includes("--names");

/** A body point (x aft, y starboard, z up) in the kit's model. */
const B = (x: number, y: number, z: number): V3 => [y, -x, z];
const AFT: V3 = [0, -1, 0];
const STAR: V3 = [1, 0, 0];
const UP: V3 = [0, 0, 1];
const thinTurned: LatheOptions = { outline: "thin", shade: null };

// ───────── lofted bodies: the kit has turned and flat-faced solids, the fuselage is neither ─────────
interface Section {
  x: number;
  /** Half-width, top, bottom, and the height at which it is widest. */
  w: number;
  zt: number;
  zb: number;
  zm: number;
}
const SIDES = 20;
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
    const l = dot(n, cam.L);
    return l >= 0.3 ? "paper" : l >= -0.22 ? "tone1" : "tone2";
  };
  return merged(poly(cam, verts, faces, { crease: null, tone, ...options }));
}

/** Joins a part's separate facet fills of one tone into one path each, so that no hairline shows between facets. */
function merged(part: Part): Part {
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
const NOSE: Section[] = [...[0.12, 0.5, 1.2, 2.2, 3.2].map(noseAt), CABIN[0]!];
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

/** Where the telescope stands: its axis, and the height of its lowest point. */
const HX = 21.6;
const HZ = 3.9;

function buildOrbiter(cam: Camera): Scene {
  const scene = new Scene(cam);
  scene.sliver = 0.03;
  scene.cut = CUT > 0;
  scene.contour = CONTOUR > 0;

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
    scene.add("cabin", loft(cam, CABIN, { decor }));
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
    scene.add("aft", poly(cam, [...v(27.2, HALF), ...v(32.74, 3.35)], [[0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]]));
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
      scene.add(name, poly(cam, verts, faces, { decor }));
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

// ───────── the arm: shoulder on the port sill, elbow high, wrist a little short of the telescope ─────────
/** The grapple fixture: on the forward shell, toward the nose and a little to port. */
const GRIP_AT = rad(40);
const GRIP_OUT: V3 = [-Math.cos(GRIP_AT), -Math.sin(GRIP_AT), 0];
const GRIP: V3 = [HX + 1.53 * GRIP_OUT[0], 1.53 * GRIP_OUT[1], HZ + 6.3];
function buildArm(cam: Camera): Scene {
  const scene = new Scene(cam);
  scene.cut = CUT > 0;
  scene.contour = CONTOUR > 0;
  const base: V3 = [11.27, -2.74, 0.6];
  const s: V3 = [11.27, -2.74, 1.5];
  const tip = add(GRIP, mul(GRIP_OUT, 0.4));
  const w = add(GRIP, mul(GRIP_OUT, 2.0));
  // Two booms in the vertical plane through the shoulder and the wrist.
  const [l1, l2] = [6.38, 7.06];
  const flat = Math.hypot(w[0] - s[0], w[1] - s[1]);
  const rise = w[2] - s[2];
  const d = Math.hypot(flat, rise);
  const a = (l1 * l1 - l2 * l2 + d * d) / (2 * d);
  const h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
  const eFlat = (a * flat - h * rise) / d;
  const eRise = (a * rise + h * flat) / d;
  const e: V3 = [s[0] + ((w[0] - s[0]) / flat) * eFlat, s[1] + ((w[1] - s[1]) / flat) * eFlat, s[2] + eRise];
  const b = (p: V3) => B(p[0], p[1], p[2]);
  scene.add("arm", [
    tube(cam, b(base), b(s), 0.3, thinTurned),
    tube(cam, b(s), b(e), 0.19, thinTurned),
    tube(cam, b(e), b(w), 0.19, thinTurned),
    tube(cam, b(w), b(tip), 0.23, thinTurned),
    ball(cam, b(s), 0.36, thinTurned),
    ball(cam, b(e), 0.36, thinTurned),
    ball(cam, b(w), 0.34, thinTurned),
  ]);
  return scene;
}

// ───────── the telescope, upright: aperture to the zenith, solar wings to port and starboard ─────────
function buildHubble(cam: Camera): Scene {
  const scene = new Scene(cam);
  scene.sliver = 0.03;
  scene.cut = CUT > 0;
  scene.contour = CONTOUR > 0;
  const axis = frame(B(HX, 0, 0), UP, AFT);
  const top = HZ + 13.1;
  // Aft shroud and the ring of equipment bays (4.3 m across), then the forward shell and light shield (3 m).
  scene.add("hst-aft", lathe(cam, axis, [[HZ, 1.7], [HZ + 0.35, 2.14], [HZ + 5, 2.14]], { rings: [HZ + 3.5] }));
  scene.add("hst-tube", lathe(cam, axis, [[HZ + 5, 1.53], [top, 1.53]], { rings: [HZ + 9], cap: DOOR ? { bore: { r: 1.42, depth: 2.6, wall: "solid", floor: "solid", line: "thin" } } : {} }), { after: ["hst-aft"] });
  // The aperture door, hinged on the side away from the nose and open 105°.
  {
    const open = rad(DOOR ? 105 : 0);
    const hinge = B(HX + 1.53, 0, top + 0.06);
    const along = add(mul(B(-1, 0, 0), Math.cos(open)), mul(UP, Math.sin(open)));
    const normal = add(mul(UP, Math.cos(open)), mul(B(1, 0, 0), Math.sin(open)));
    scene.add("hst-door", lathe(cam, frame(add(hinge, mul(along, 1.53)), normal), [[-0.05, 1.53], [0.05, 1.53]], { crease: null }), { after: ["hst-tube"] });
  }
  // Two solar wings: flexible blankets 12.1 m long and 2.4 m wide, unrolled both ways from a drum on a mast.
  const mastZ = HZ + 5.7;
  for (const [side, s] of [["star", 1], ["port", -1]] as const) {
    const q: [V3, V3, V3, V3] = [B(HX, s * 3.3, mastZ - 6.05), B(HX, s * 5.7, mastZ - 6.05), B(HX, s * 5.7, mastZ + 6.05), B(HX, s * 3.3, mastZ + 6.05)];
    scene.add(`hst-mast-${side}`, tube(cam, B(HX, s * 1.5, mastZ), B(HX, s * 3.3, mastZ), 0.09, thinTurned));
    scene.add(`hst-wing-${side}`, [
      panel(cam, q, { front: "tone2", back: "tone2", thick: 0.1, decor: [{ lines: rungs([q[0], q[3], q[2], q[1]], 11), line: "faint" }] }),
      tube(cam, B(HX, s * 3.25, mastZ), B(HX, s * 5.75, mastZ), 0.13, thinTurned),
    ]);
  }
  // Two dish aerials on masts, fore and aft.
  for (const [side, s] of [["aft", 1], ["fore", -1]] as const) {
    const end = B(HX + s * 5.6, 0, HZ + 5.5);
    scene.add(`hst-dish-${side}`, [tube(cam, B(HX + s * 1.5, 0, HZ + 5.5), end, 0.06, thinTurned), lathe(cam, frame(add(end, mul(UP, 0.1)), unit(add(UP, B(s * 0.5, 0, 0)))), [[0, 0.2], [0.22, 0.66]], { outline: "thin", crease: null })]);
  }
  return scene;
}

// ───────── one cycle of the motion, seconds ─────────
const T = { hold: 5, faded: 31, back: 35, cycle: 40 };

function draw(): { svg: string; note: string; notes: string[] } {
  const build = (cam: Camera) => ({ orbiter: buildOrbiter(cam), hubble: buildHubble(cam), arm: buildArm(cam) });
  const cam0 = camera(45, 35.264, SCALE);
  const first = build(cam0);
  const ext: [number, number, number, number] = first.orbiter.extent();
  for (const e of [first.hubble.extent(), first.arm.extent()]) {
    ext[0] = Math.min(ext[0], e[0]);
    ext[1] = Math.min(ext[1], e[1]);
    ext[2] = Math.max(ext[2], e[2]);
    ext[3] = Math.max(ext[3], e[3]);
  }
  const PAD = 6;
  const cam = camera(45, 35.264, SCALE);
  cam.shift = [PAD - ext[0], PAD - ext[1]];
  const { orbiter, hubble, arm } = build(cam);
  const W = ext[2] - ext[0] + 2 * PAD;
  const H = ext[3] - ext[1] + 2 * PAD;
  const inner = (scene: Scene): string => scene.svg(W, H, NAMES).replace(/^<svg[^>]*>\n/, "").replace(/\n<\/svg>\n$/, "");
  const n1 = (v: number): string => String(Math.round(v * 10) / 10);
  const pct = (t: number): string => `${Math.round((t / T.cycle) * 10000) / 100}%`;
  const a = project(cam, [0, 0, 0]);
  const b = project(cam, [0, 0, RISE]);
  const up = `translate(${n1(b[0] - a[0])}px,${n1(b[1] - a[1])}px)`;
  // Held, then easing away at a steady drift, fading as it goes; back unseen, and in again on the arm.
  const css = [
    `@media (prefers-reduced-motion:no-preference){`,
    `.shuttle-hst{animation:shuttle-go ${T.cycle}s infinite,shuttle-fade ${T.cycle}s linear infinite}`,
    `@keyframes shuttle-go{0%,${pct(T.hold)}{transform:translate(0,0);animation-timing-function:cubic-bezier(.4,0,.75,.7)}${pct(T.faded)}{transform:${up};animation-timing-function:step-end}${pct(T.back)},to{transform:translate(0,0)}}`,
    `@keyframes shuttle-fade{0%,${pct(T.faded - 7)}{opacity:1}${pct(T.faded)},${pct(T.back)}{opacity:0}to{opacity:1}}`,
    `}`,
  ].join("\n");
  const svg = [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n1(W)} ${n1(H)}">`,
    `<!-- Space Shuttle Discovery releasing the Hubble Space Telescope. Drawn by scripts/craft/shuttle.ts: change the model there, not this file. -->`,
    `<style>\n${css}\n</style>`,
    inner(orbiter),
    `<g class="shuttle-hst">\n${inner(hubble)}\n</g>`,
    inner(arm),
    `</svg>`,
    "",
  ].join("\n");
  return { svg, note: `viewBox ${W.toFixed(0)} × ${H.toFixed(0)}, ${orbiter.items.length} + ${hubble.items.length} + ${arm.items.length} items`, notes: [...orbiter.notes, ...hubble.notes, ...arm.notes] };
}

const { svg, note, notes } = draw();
mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, svg);
console.log(`${OUT}\n${(svg.length / 1024).toFixed(1)} KB, ${(svg.match(/<path/g) ?? []).length} paths, ${note}`);
for (const line of new Set(notes)) console.log("  " + line);
void lerp;
