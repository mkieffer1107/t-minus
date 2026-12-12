#!/usr/bin/env bun
/**
 * Makes src/app/home/craft/apollo.svg: an Apollo command and service module and the Saturn V's third stage
 * (S-IVB) a few minutes after leaving Earth orbit for the Moon, in the manoeuvre called transposition,
 * docking and extraction. An ink drawing for Home, with one looping motion.
 *
 *   bun scripts/craft/apollo.ts                    # writes the drawing
 *   bun scripts/craft/apollo.ts --out x.svg        # a trial somewhere else (see the flags below)
 *
 * The model is in metres. y runs forward along the stack (the direction of flight at separation), from the
 * aft end of the stage's skirt at y = 0; z is up on the page, x away from the reader. The view is the kit's
 * standard one (scripts/craft/ink.ts), so the stack lies along one of the two 30° directions, like the
 * station's modules, with its forward end and the spacecraft nearest the reader.
 *
 * What is drawn, with the published sizes (Saturn V Flight Manual; Apollo News Reference, Grumman and North
 * American Rockwell; Apollo Flight Journal for the manoeuvre):
 *  - The S-IVB: 6.6 m across; aft skirt, tank and forward skirt 12.1 m long; the instrument unit (0.9 m) on
 *    top of it; the bell of its one J-2 engine (2 m across) 5 m behind; an auxiliary propulsion module on each
 *    side of the aft skirt; the long cable tunnel; the stringers of the two skirts.
 *  - The fixed lower 2.1 m of the spacecraft-lunar module adapter. Its four upper panels are gone: from
 *    Apollo 8 on they were thrown clear at about 2.5 m/s when the spacecraft separated, so by the time of the
 *    turn they were hundreds of metres away.
 *  - The lunar module standing in the adapter on the four knees of its folded landing gear: the octagonal
 *    descent stage down inside the ring, the ascent stage above it with its docking tunnel pointing forward.
 *  - The command and service module: the conical command module (3.9 m across) with the docking probe at its
 *    apex, the service module with its four quads of thrusters, the high-gain antenna (four dishes on a boom)
 *    and the bell of the service propulsion engine (2.5 m across).
 *
 * The motion (all CSS in the file's own <style>, inside prefers-reduced-motion: no-preference): the
 * spacecraft, a little way ahead of the stage and still facing away from it, pitches end over end through
 * 180°, drifts to a stop, closes and docks nose to nose with the lunar module, and holds; then it fades out
 * and fades in again where it began. The stage and the lunar module never move.
 *  - The turn is about the model's x axis, out of the drawing plane, so it is a run of pre-drawn frames of
 *    the spacecraft alone, each a group shown in its turn by a stepped opacity animation.
 *  - The drift and the closing are a slide along y: under this parallel projection, an exact 2D translation
 *    of the group that holds the frames.
 * With motion off, the last frame shows where it is drawn: turned round, a few metres short of docking.
 *
 * Left out on purpose: the adapter panels (see above); the 60° roll that lined the two craft up before
 * docking; the engine's pumps and the helium bottles round the thrust structure (hidden behind the stage from
 * here); the lunar module's ladder, porch, foot pads and probes; windows and hatch of the command module;
 * the radiators and markings of the service module; every aerial but the dishes.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { add, along, box, camera, cross, dot, frame, lathe, marks, mul, panel, poly, prism, project, rad, Scene, tube, turn, unit, type Camera, type El, type Frame, type LatheOptions, type Part, type PolyOptions, type V2, type V3 } from "./ink";

const args = process.argv.slice(2);
const flag = (name: string, fallback: number): number => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? Number(args[i + 1]) : fallback;
};
const outFlag = args.indexOf("--out");
const OUT = outFlag >= 0 ? resolve(args[outFlag + 1]!) : resolve(import.meta.dirname, "../../src/app/home/craft/apollo.svg");

const AZ = flag("az", 45);
const EL = flag("el", 35.264);
/** Drawing units per metre: the drawing comes out about 1000 units wide, like the rest of the cast. */
const SCALE = flag("scale", 31);
/** Frames of the turn after the first (so 18 is a frame every 10° on average). */
const STEPS = flag("steps", 14);
/** Where round the stage the nearer auxiliary propulsion module sits, degrees from the top toward the far side. */
const APS = flag("aps", -118);
/** The same for the cable tunnel. */
const TUNNEL = flag("tunnel", -58);
/** How far the lunar module is rolled about the stack's axis, degrees (0: its front face is up on the page). */
const LMROLL = flag("lmroll", 0);
/** Where round the service module the first quad sits, and the antenna boom, degrees. */
const QUAD = flag("quad", 0);
const BOOM = flag("boom", 135);
/** Hidden lines taken out of the file, and an ink line round each craft (see ink.ts). */
const CUT = flag("cut", 1);
const CONTOUR = flag("contour", 1);
/** 1 writes the groups with their item names (for looking, not for shipping); --still <deg> draws one frame only. */
const NAMES = args.includes("--names");
const ONLY = flag("still", NaN);

const X: V3 = [1, 0, 0];
const Y: V3 = [0, 1, 0];
const Z: V3 = [0, 0, 1];
const neg = (v: V3): V3 => mul(v, -1);
/** Four thruster nozzles round a block at `c`: flat trapezoids pointing along ±a and ±b, as one drawn element. */
const nozzles = (cam: Camera, c: V3, a: V3, b: V3, from: number, to: number, w0: number, w1: number): Part =>
  marks(cam, [
    {
      lines: ([[a, b], [neg(a), b], [b, a], [neg(b), a]] as Array<[V3, V3]>).map(([d, w]) => [add(along(c, d, from), mul(w, -w0)), add(along(c, d, from), mul(w, w0)), add(along(c, d, to), mul(w, w1)), add(along(c, d, to), mul(w, -w1))]),
      fill: "paper",
      line: "thin",
      close: true,
    },
  ]);
const small: PolyOptions = { outline: "thin", crease: "faint" };
const smallTurned: LatheOptions = { outline: "thin", crease: "faint" };

// ───────── the stack, along y ─────────
/** S-IVB radius (260 in). */
const R4 = 3.302;
/** Aft skirt 85.5 in, tank cylinder to 8.99, forward skirt 122 in, instrument unit 36 in, fixed adapter section 84 in. */
const TANK0 = 2.17;
const TANK1 = 8.99;
const UNIT = 12.09;
const ADAPTER = 13.0;
const RIM = 15.14;
/** The adapter narrows from 260 in to 154 in across over its 336 in; this is its radius at the hinge line. */
const R_RIM = 2.965;
/** The lunar module's descent stage has its top deck a little above the knees it stands on; its docking face is 2.85 m above the deck. */
const DECK = RIM + 0.3;
const DOCK = DECK + 2.85;

// ───────── the spacecraft, along its own axis s (0 at the base of the service module, rising to the nose) ─────────
const R_SM = 1.956;
const SM_TOP = 4.52;
const CONE_TOP = 6.95;
const R_NOSE = 0.41;
/** The face of the docking ring, and the tip of the probe. */
const RING = 7.17;
const PROBE = 7.45;
/** The bell reaches this far behind the base. */
const BELL = 2.9;
/** The centre of mass, about which it turns. */
const PIVOT = 2.45;

/** Distance between the two docking faces: in the still drawing, when the turn begins, and when it ends. */
const GAP_STILL = flag("gap", 4.5);
const GAP_BEGIN = flag("begin", 7.0);
const GAP_TURNED = flag("turned", 8.6);

// ───────── a few things the kit does not have ─────────
const num = (x: number): string => {
  const v = Math.round(x * 10) / 10;
  return Object.is(v, -0) ? "0" : String(v);
};
const pt = (p: V2): string => `${num(p[0])} ${num(p[1])}`;

/** The screen ellipse of a circle of radius r about the axis of frame F, at s along it (the kit keeps its own to itself). */
function ellipse(cam: Camera, F: Frame, s: number, r: number) {
  const c = project(cam, along(F.o, F.a, s));
  const k = cam.scale * r;
  const su: V2 = [dot(F.u, cam.R) * k, -dot(F.u, cam.U) * k];
  const sv: V2 = [dot(F.v, cam.R) * k, -dot(F.v, cam.U) * k];
  const ry = k * Math.abs(dot(F.a, cam.V));
  const sa: V2 = [dot(F.a, cam.R), -dot(F.a, cam.U)];
  const rot = Math.hypot(sa[0], sa[1]) < 1e-9 ? 0 : (Math.atan2(sa[1], sa[0]) * 180) / Math.PI + 90;
  const det = su[0] * sv[1] - su[1] * sv[0];
  const at = (t: number): V2 => [c[0] + su[0] * Math.cos(t) + sv[0] * Math.sin(t), c[1] + su[1] * Math.cos(t) + sv[1] * Math.sin(t)];
  /** Path commands from at(t0) round to at(t1). */
  const arc = (t0: number, t1: number): string => {
    const span = t1 - t0;
    const pieces = Math.max(1, Math.ceil(Math.abs(span) / (Math.PI * 0.8)));
    const sweep = span > 0 === det > 0 ? 1 : 0;
    let d = "";
    for (let i = 1; i <= pieces; i++) d += `A${num(k)} ${num(ry)} ${num(rot)} 0 ${sweep} ${pt(at(t0 + (span * i) / pieces))}`;
    return d;
  };
  return { at, arc, full: (): string => `M${pt(at(0))}${arc(0, Math.PI * 2)}Z` };
}

/** A thin round plate (an antenna dish seen as a disc): one filled, outlined ellipse. */
function disc(cam: Camera, centre: V3, normal: V3, r: number, cls = "paper thin"): Part {
  const F = frame(centre, normal);
  const e = ellipse(cam, F, 0, r);
  const solid = [
    { n: F.a, d: dot(F.a, centre) + 0.03 },
    { n: neg(F.a), d: -dot(F.a, centre) + 0.03 },
  ];
  for (let i = 0; i < 8; i++) {
    const t = (i * Math.PI) / 4;
    const n = add(mul(F.u, Math.cos(t)), mul(F.v, Math.sin(t)));
    solid.push({ n, d: dot(n, centre) + r });
  }
  return { els: [{ cls, d: e.full() }], pts: Array.from({ length: 12 }, (_, i) => e.at((i * Math.PI) / 6)), solids: [solid], centre };
}

// ───────── the stage and the lunar module: they never move ─────────
function buildStage(cam: Camera): Scene {
  const scene = new Scene(cam);
  scene.sliver = 0.03;
  scene.cut = CUT > 0;
  scene.contour = CONTOUR > 0;
  const axis = frame([0, 0, 0], Y); // angle 0 is up on the page, 90° the far side, −90° the side toward the reader
  const round = (deg: number): V3 => add(mul(Z, Math.cos(rad(deg))), mul(X, Math.sin(rad(deg))));

  // The body is one turned shape from the aft skirt to the rim of the adapter, open at the front. It takes no part
  // in the depth test (it is hollow, and the lunar module stands inside it), so what goes behind and in front of it is said outright.
  const stringers = [];
  for (let at = 0; at < 360; at += 12) stringers.push({ at, s0: 0.06, s1: TANK0 - 0.06 }, { at, s0: TANK1 + 0.06, s1: UNIT - 0.06 });
  scene.add(
    "body",
    lathe(cam, axis, [[0, R4], [ADAPTER, R4], [RIM, R_RIM]], {
      ghost: true,
      rings: [TANK0, TANK1, { s: UNIT, line: "thin" }],
      ribs: stringers,
      cap: { bore: { r: R_RIM - 0.02, depth: 3.0, wall: "tone2", floor: "solid", line: "thin" } },
    }),
  );

  // The J-2: only its bell and the neck above it clear the stage from this side.
  scene.add("j2-neck", lathe(cam, frame([0, -1.8, 0], neg(Y)), [[0, 0.5], [0.95, 0.5]], { outline: "thin", crease: null }), { before: ["body"] });
  scene.add("j2", lathe(cam, frame([0, -2.6, 0], neg(Y)), [[0, 0.22], [0.35, 0.42], [1.0, 0.68], [1.9, 0.88], [2.7, 0.98]], { smooth: [1, 2, 3], rings: [{ s: 1.0, line: "thin" }] }), { before: ["body"], after: ["j2-neck"] });

  // Auxiliary propulsion modules: a pod with a faired nose on each side of the aft skirt.
  for (const [i, at] of [APS, APS + 180].entries()) {
    const out = round(at);
    const side = cross(Y, out);
    const p = (y: number, t: number, r: number): V3 => add(add([0, y, 0], mul(side, t)), mul(out, r));
    const verts = [p(0.2, -0.55, 3.25), p(0.2, 0.55, 3.25), p(0.2, -0.5, 4.02), p(0.2, 0.5, 4.02), p(1.75, -0.5, 4.02), p(1.75, 0.5, 4.02), p(2.55, -0.55, 3.25), p(2.55, 0.55, 3.25)];
    // Corners: aft inner, aft outer, fore outer (where the fairing begins), fore inner (where it meets the skin).
    const pod = poly(cam, verts, [[0, 1, 3, 2], [2, 3, 5, 4], [4, 5, 7, 6], [6, 7, 1, 0], [0, 2, 4, 6], [1, 3, 5, 7]]);
    scene.add(`aps${i}`, pod, dot(out, cam.V) > 0 ? { after: ["body"] } : { before: ["body"] });
  }

  // The cable tunnel along the tank.
  {
    const out = round(TUNNEL);
    const side = cross(Y, out);
    scene.add("tunnel", box(cam, add([0, 5.75, 0], mul(out, R4 + 0.06)), [Y, side, out], [4.75, 0.3, 0.1], small), { after: ["body"] });
  }

  // ───────── the lunar module, in its own axes: x up through the docking tunnel, z out of its front face, y to its right ─────────
  const AX = Y;
  const AZ = turn(Z, Y, rad(LMROLL));
  const AY = cross(AZ, AX);
  const lm = (x: number, y: number, z: number): V3 => add(add(add([0, DECK, 0], mul(AX, x)), mul(AY, y)), mul(AZ, z));
  const inside: string[] = [];
  const above: string[] = [];
  const put = (list: string[], name: string, parts: Part | Part[]) => {
    list.push(name);
    scene.add(name, parts, { after: ["body", "aps*", "tunnel"] });
  };

  // Descent stage: an octagon 4.2 m across the flats, 1.65 m deep.
  const oct: V2[] = Array.from({ length: 8 }, (_, i) => {
    const t = rad(22.5 + i * 45);
    return [Math.cos(t) * 2.273, Math.sin(t) * 2.273] as V2;
  });
  put(inside, "lm-descent", prism(cam, frame(lm(0, 0, 0), AX, AZ), oct, -1.65, 0));
  // The four knees (the outriggers that carry the landing gear) reach the fittings on the adapter's rim; each leg hangs folded below its knee.
  for (const [i, [dy, dz]] of ([[0, 1], [0, -1], [1, 0], [-1, 0]] as const).entries()) {
    const d = (r: number, x: number, t = 0): V3 => lm(x, dy * r + dz * t, dz * r + dy * t);
    put(inside, `lm-knee${i}`, panel(cam, [d(2.1, 0, -0.87), d(2.1, 0, 0.87), d(2.8, -0.3)], { outline: "thin", thick: 0.12 }));
    put(inside, `lm-leg${i}`, tube(cam, d(2.8, -0.3), d(2.3, -2.9), 0.09, { outline: "thin", shade: null }));
  }

  // Ascent stage. The cabin is a drum 2.3 m across lying fore and aft; behind it the midsection with a propellant tank on each side
  // (the fuel tank, on the left, stands further out) and the equipment bay at the back.
  put(above, "lm-mid", box(cam, lm(1.4, 0, -0.1), [AX, AY, AZ], [1.1, 1.15, 0.65]));
  put(above, "lm-bay", box(cam, lm(1.3, 0, -1.15), [AX, AY, AZ], [0.85, 1.2, 0.4]));
  const fore = frame(lm(0, 0, -0.75), AZ, AX);
  put(above, "lm-tank-r", prism(cam, fore, [[0.55, 1.15], [0.55, 1.6], [0.9, 1.9], [1.5, 1.9], [1.85, 1.6], [1.85, 1.15]], 0.05, 1.2));
  put(above, "lm-tank-l", prism(cam, fore, [[0.5, -1.15], [0.5, -2.0], [0.9, -2.38], [1.5, -2.38], [1.9, -2.0], [1.9, -1.15]], 0, 1.25));
  // The cabin: flat-sided, with a brow that slopes back above the hatch. The two triangular windows are in the brow,
  // each with its lowest corner inboard.
  const face = 1.6;
  const brow = (t: number, y: number): V3 => add(lm(1.3 + 1.1 * t, y, face - 0.5 * t), mul(unit(add(mul(AZ, 1.1), mul(AX, 0.5))), 0.004));
  const on = (x: number, y: number): V3 => lm(x, y, face + 0.004);
  put(above, "lm-cabin", [
    prism(cam, frame(lm(0, 0, 0), AY, AX), [[0.3, -0.45], [0.3, -face], [1.3, -face], [2.4, -(face - 0.5)], [2.55, -0.45]], -1.17, 1.17),
    marks(cam, [
      { n: add(mul(AZ, 1.1), mul(AX, 0.5)), lines: [[brow(0.86, -0.2), brow(0.8, -0.98), brow(0.2, -0.3)], [brow(0.86, 0.2), brow(0.8, 0.98), brow(0.2, 0.3)]], fill: "solid", close: true },
      { n: AZ, lines: [[on(0.42, -0.4), on(1.14, -0.4), on(1.14, 0.4), on(0.42, 0.4)]], line: "thin", close: true },
    ]),
  ]);
  // The docking tunnel on the roof, with the drogue down inside it.
  put(above, "lm-tunnel", lathe(cam, frame(lm(2.56, 0, 0.3), AX, AZ), [[0, 0.52], [0.32, 0.52]], { outline: "thin", crease: null, cap: { bore: { r: 0.4, depth: 0.3, wall: "tone2", floor: "solid", line: "thin" } } }));
  // Four clusters of thrusters on booms at the corners.
  for (const [i, [sy, sz]] of ([[1, 1], [-1, 1], [1, -1], [-1, -1]] as const).entries()) {
    const c = lm(1.5, sy * 1.68, sz * 1.68);
    put(above, `lm-quad${i}`, [
      tube(cam, lm(1.5, sy * 1.24, sz * 1.3), c, 0.06, { outline: "thin", shade: null }),
      nozzles(cam, c, AX, mul(AY, sy), 0.2, 0.52, 0.06, 0.13),
      box(cam, c, [AX, AY, AZ], [0.22, 0.18, 0.18], small),
    ]);
  }
  // The rendezvous radar above the front face, and the steerable S-band dish on the right.
  {
    const aim = unit(add(mul(AX, 0.75), mul(AZ, 0.65)));
    put(above, "lm-radar", [tube(cam, lm(2.3, 0, 1.2), lm(2.72, 0, 1.2), 0.07, { outline: "thin", shade: null }), disc(cam, add(lm(2.75, 0, 1.2), mul(aim, 0.06)), aim, 0.26)]);
    const aim2 = unit(add(mul(AX, 0.8), mul(AY, 0.6)));
    put(above, "lm-sband", [tube(cam, lm(1.9, 1.2, -0.35), lm(2.85, 1.55, -0.35), 0.05, { outline: "thin", shade: null }), disc(cam, add(lm(2.85, 1.55, -0.35), mul(aim2, 0.05)), aim2, 0.26)]);
  }

  // The near side of the adapter ring, drawn again over what stands inside it: the lathe above painted the whole
  // mouth, and the descent stage and the legs go down behind this wall.
  {
    const cone = frame([0, ADAPTER, 0], Y);
    const length = RIM - ADAPTER;
    const l = Math.hypot(length, R4 - R_RIM);
    const n = { c: length / l, s: (R4 - R_RIM) / l };
    // Where the cone's surface faces the reader: centre and half-width of the arc, as in the kit.
    const A = n.c * dot(cone.u, cam.V);
    const B = n.c * dot(cone.v, cam.V);
    const C = n.s * dot(cone.a, cam.V);
    const mid = Math.atan2(B, A);
    const half = Math.acos(Math.max(-1, Math.min(1, -C / Math.hypot(A, B))));
    const r0 = ellipse(cam, cone, 0, R4);
    const r1 = ellipse(cam, cone, length, R_RIM);
    const [a0, a1] = [mid - half, mid + half];
    const region = `M${pt(r0.at(a0))}${r0.arc(a0, a1)}L${pt(r1.at(a1))}${r1.arc(a1, a0)}Z`;
    const bands = lathe(cam, cone, [[0, R4], [length, R_RIM]], { cap: { tone: "solid" } }).els.filter((e) => e.cls === "tone1" || e.cls === "tone2");
    const els: El[] = [
      { cls: "paper", d: region },
      ...bands,
      { cls: "thin", d: `M${pt(r0.at(a0))}${r0.arc(a0, a1)}M${pt(r1.at(a0))}${r1.arc(a0, a1)}` },
      { cls: "ink", d: `M${pt(r0.at(a0))}L${pt(r1.at(a0))}M${pt(r0.at(a1))}L${pt(r1.at(a1))}` },
    ];
    scene.add("wall", { els, pts: [r0.at(a0), r0.at(mid), r0.at(a1), r1.at(a1), r1.at(mid), r1.at(a0)], solids: [], centre: [0, (ADAPTER + RIM) / 2, 0] }, { after: ["body", ...inside], before: above });
  }
  return scene;
}

// ───────── the spacecraft, pitched through `theta` about its centre of mass ─────────
function buildCraft(cam: Camera, pivot: V3, theta: number): Scene {
  const scene = new Scene(cam);
  scene.sliver = 0.03;
  scene.cut = CUT > 0;
  scene.contour = CONTOUR > 0;
  const a = turn(Y, X, theta); // the nose: forward at 0, up the page at 90°, back toward the stage at 180°
  const c = turn(Z, X, theta);
  const at = (s: number): V3 => along(pivot, a, s - PIVOT);
  const round = (deg: number): V3 => add(mul(c, Math.cos(rad(deg))), mul(X, Math.sin(rad(deg))));

  // Service module and command module as one turned body: a cylinder, then a cone with sides at 32.5° to the axis.
  scene.add("csm", lathe(cam, frame(at(0), a, c), [[0, R_SM], [SM_TOP, R_SM], [CONE_TOP, R_NOSE]], { rings: [SM_TOP - 0.58] }));
  // The docking ring and the probe.
  scene.add("nose", lathe(cam, frame(at(CONE_TOP), a, c), [[0, 0.36], [RING - CONE_TOP, 0.36], [PROBE - CONE_TOP, 0.07]], smallTurned));
  // The bell of the service propulsion engine.
  scene.add("bell", lathe(cam, frame(at(0.02), neg(a), c), [[0, 0.62], [0.7, 0.9], [1.7, 1.13], [BELL, 1.25]], { smooth: [1, 2], cap: { bore: { r: 1.19, depth: 0.8, wall: "tone2", floor: "solid", line: "thin" } } }));

  // Four quads of thrusters, 90° apart round the upper part of the service module.
  for (let i = 0; i < 4; i++) {
    const out = round(QUAD + i * 90);
    const side = cross(a, out);
    const p = (s: number, t: number, r: number): V3 => add(add(at(s), mul(side, t)), mul(out, r));
    const S = 3.3;
    const lift = R_SM + 0.3;
    scene.add(`quad${i}`, [
      // Two nozzles fore and aft, two across, on a block that stands off the skin.
      nozzles(cam, p(S, 0, lift), a, side, 0.3, 0.72, 0.07, 0.17),
      box(cam, p(S, 0, R_SM + 0.18), [a, side, out], [0.36, 0.3, 0.16], small),
    ]);
  }

  // The high-gain antenna: four dishes on a boom from the base, swung out at right angles to the axis.
  {
    const out = round(BOOM);
    const side = cross(a, out);
    const hub = add(at(-0.25), mul(out, 3.25));
    scene.add("boom", tube(cam, add(at(0.05), mul(out, R_SM + 0.03)), hub, 0.07, { outline: "thin", shade: null }));
    for (const [i, [u, v]] of ([[1, 1], [1, -1], [-1, 1], [-1, -1]] as const).entries()) scene.add(`dish${i}`, disc(cam, add(add(hub, mul(out, u * 0.44)), mul(side, v * 0.44)), neg(a), 0.39));
  }
  return scene;
}

// ───────── the frames of the turn ─────────
/** Eased: a fifth of the time to gather speed, a fifth to lose it. */
const ease = (t: number): number => {
  const k = 0.2;
  const v = 1 / (1 - k);
  if (t < k) return (v * t * t) / (2 * k);
  if (t > 1 - k) return 1 - (v * (1 - t) * (1 - t)) / (2 * k);
  return v * (t - k / 2);
};
const thetas = Number.isFinite(ONLY) ? [rad(ONLY)] : Array.from({ length: STEPS + 1 }, (_, i) => Math.PI * ease(i / STEPS));

// ───────── the timetable of one cycle, seconds ─────────
const T = { fadeIn: 2, turn0: 4, turn1: 12.5, settle: 13.6, close0: 15, dock: 31.5, fadeOut: 40.5, gone: 42.5, cycle: 44 };
const pct = (t: number): string => `${Math.round((t / T.cycle) * 10000) / 100}%`;

function draw(): { svg: string; note: string; notes: string[] } {
  const pivotAt = (gap: number): V3 => [0, DOCK + gap + (RING - PIVOT), 0];
  const build = (cam: Camera) => ({ stage: buildStage(cam), craft: thetas.map((t) => buildCraft(cam, pivotAt(GAP_STILL), t)) });
  /** The slide on the page, in drawing units, that carries the spacecraft `d` metres forward. */
  const slide = (cam: Camera, d: number): V2 => [dot(Y, cam.R) * d * cam.scale, -dot(Y, cam.U) * d * cam.scale];

  // Once to find the extent of everything, wherever the spacecraft goes; then again with the drawing moved so that the viewBox starts at 0 0.
  const cam0 = camera(AZ, EL, SCALE);
  const first = build(cam0);
  const ext: [number, number, number, number] = first.stage.extent();
  const grow = (e: [number, number, number, number], by: V2) => {
    ext[0] = Math.min(ext[0], e[0] + by[0]);
    ext[1] = Math.min(ext[1], e[1] + by[1]);
    ext[2] = Math.max(ext[2], e[2] + by[0]);
    ext[3] = Math.max(ext[3], e[3] + by[1]);
  };
  first.craft.forEach((scene, i) => {
    const last = i === first.craft.length - 1;
    for (const gap of last ? [GAP_TURNED, GAP_STILL, 0] : [GAP_BEGIN, GAP_TURNED]) grow(scene.extent(), slide(cam0, gap - GAP_STILL));
  });
  const PAD = 4;
  const cam = camera(AZ, EL, SCALE);
  cam.shift = [PAD - ext[0], PAD - ext[1]];
  const { stage, craft } = build(cam);
  const W = ext[2] - ext[0] + 2 * PAD;
  const H = ext[3] - ext[1] + 2 * PAD;
  const inner = (scene: Scene): string => squeeze(scene.svg(W, H, NAMES).replace(/^<svg[^>]*>\n/, "").replace(/\n<\/svg>\n$/, ""));

  const px = (v: V2): string => `translate(${num(v[0])}px,${num(v[1])}px)`;
  const begin = px(slide(cam, GAP_BEGIN - GAP_STILL));
  const turned = px(slide(cam, GAP_TURNED - GAP_STILL));
  const docked = px(slide(cam, -GAP_STILL));
  const N = craft.length - 1;
  const tick = (T.turn1 - T.turn0) / Math.max(1, N);
  // Each frame of the turn has its own keyframes; one frame's end and the next one's start are the same number,
  // so there is never a gap or two frames at once.
  const edge = (i: number): string => pct(T.turn0 + i * tick);
  const css = [
    `.apollo-f{opacity:0}`,
    `@media (prefers-reduced-motion:no-preference){`,
    `.apollo-csm{animation:apollo-go ${T.cycle}s linear infinite,apollo-fade ${T.cycle}s linear infinite}`,
    ...craft.map((_, i) => `.apollo-f${i}{animation:apollo-f${i} ${T.cycle}s step-end infinite}`),
    `@keyframes apollo-go{0%{transform:${begin};animation-timing-function:cubic-bezier(.3,.6,.6,1)}${pct(T.settle)},${pct(T.close0)}{transform:${turned};animation-timing-function:cubic-bezier(.45,0,.5,1)}${pct(T.dock)},to{transform:${docked}}}`,
    `@keyframes apollo-fade{0%{opacity:0}${pct(T.fadeIn)},${pct(T.fadeOut)}{opacity:1}${pct(T.gone)},to{opacity:0}}`,
    ...craft.map((_, i) => (i === 0 ? `@keyframes apollo-f0{0%{opacity:1}${edge(1)}{opacity:0}${pct(T.gone + 0.5)},to{opacity:1}}` : i === N ? `@keyframes apollo-f${N}{0%{opacity:0}${edge(N)}{opacity:1}${pct(T.gone + 0.5)},to{opacity:0}}` : `@keyframes apollo-f${i}{0%{opacity:0}${edge(i)}{opacity:1}${edge(i + 1)},to{opacity:0}}`)),
    `}`,
  ].join("\n");

  const groups = craft.map((scene, i) => {
    const cls = craft.length === 1 || i === N ? `apollo-f${N}` : `apollo-f apollo-f${i}`;
    return `<g class="${cls}">\n${inner(scene)}\n</g>`;
  });
  const svg = [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${num(W)} ${num(H)}">`,
    `<!-- Apollo: the command and service module turning to dock with the lunar module on the Saturn V's third stage. Drawn by scripts/craft/apollo.ts: change the model there, not this file. -->`,
    craft.length > 1 ? `<style>\n${css}\n</style>` : "",
    inner(stage),
    `<g class="apollo-csm">`,
    ...groups,
    `</g>`,
    `</svg>`,
    "",
  ]
    .filter((line, i, all) => line !== "" || i === all.length - 1)
    .join("\n");
  const notes = [...stage.notes, ...craft.flatMap((s, i) => s.notes.map((n) => `frame ${i}: ${n}`))];
  return { svg, note: `viewBox ${W.toFixed(0)} × ${H.toFixed(0)}, ${craft.length} frames, ${stage.items.length} + ${craft[0]!.items.length} items`, notes };
}

// ───────── smaller path data ─────────
/** Rewrites the kit's absolute M/L/A/Z paths with relative coordinates and no spare characters. Nothing moves: every point is still a multiple of 0.1. */
function squeeze(body: string): string {
  return body.replace(/ d="([^"]*)"/g, (_, d: string) => {
    const out: string[] = [];
    let at: V2 = [0, 0];
    let start: V2 = [0, 0];
    let lastCmd = "";
    const f = (v: number): string => {
      const r = Math.round(v * 10) / 10;
      const s = String(Object.is(r, -0) ? 0 : r);
      return s.replace(/^(-?)0\./, "$1.");
    };
    /** Numbers joined with as few separators as the grammar allows. */
    const join = (cmd: string, values: string[]): string => {
      let s = (cmd === lastCmd && cmd !== "m") || (lastCmd === "m" && cmd === "l") ? (values[0]!.startsWith("-") ? "" : " ") : cmd;
      values.forEach((v, i) => {
        s += i > 0 && !v.startsWith("-") ? ` ${v}` : v;
      });
      lastCmd = cmd;
      return s;
    };
    for (const m of d.matchAll(/([MLAZ])([^MLAZ]*)/g)) {
      const cmd = m[1]!;
      const n = m[2]!.trim().split(/[\s,]+/).filter(Boolean).map(Number);
      if (cmd === "Z") {
        out.push("z");
        at = start;
        lastCmd = "z";
      } else if (cmd === "M") {
        out.push(join("m", [f(n[0]! - at[0]), f(n[1]! - at[1])]));
        at = [n[0]!, n[1]!];
        start = at;
      } else if (cmd === "L") {
        out.push(join("l", [f(n[0]! - at[0]), f(n[1]! - at[1])]));
        at = [n[0]!, n[1]!];
      } else {
        out.push(join("a", [f(n[0]!), f(n[1]!), f(n[2]!), String(n[3]), String(n[4]), f(n[5]! - at[0]), f(n[6]! - at[1])]));
        at = [n[5]!, n[6]!];
      }
    }
    return ` d="${out.join("")}"`;
  });
}

const { svg, note, notes } = draw();
mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, svg);
console.log(`${OUT}\n${(svg.length / 1024).toFixed(1)} KB, ${(svg.match(/<path/g) ?? []).length} paths, ${note}`);
for (const line of new Set(notes)) console.log("  " + line);
