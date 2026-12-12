#!/usr/bin/env bun
/**
 * Makes src/app/home/craft/iss.svg: the International Space Station with a Crew Dragon docked at the
 * forward end of Harmony, as an ink drawing for Home.
 *
 *   bun scripts/craft/iss.ts                               # writes the drawing
 *   bun scripts/craft/iss.ts --out x.svg --az 40 --el 30   # a trial view somewhere else
 *   bun scripts/craft/iss.ts --out x.svg --pose 1          # the Dragon standing off (--pose 2: the Shuttle docked)
 *
 * The model is in metres: x to starboard along the truss, y forward (the direction of flight, toward
 * Harmony and the Dragon), z to the zenith. Sizes follow the published ones (see the notes by each part).
 * The station is as it flew in November 2026: a roll-out array in front of all eight solar wings, a Crew
 * Dragon at Harmony's forward port, a Progress at Zvezda's aft port and a Soyuz on Poisk.
 *
 * The view is the kit's standard one (scripts/craft/README.md): from forward, port and above, so the Dragon
 * is nearest the reader and the truss runs from upper left (starboard) to lower right (port).
 *
 * The motion, only for a reader who has not asked for reduced motion (a 150 s loop, in the file's own style):
 * the Dragon backs off its port and leaves; a Space Shuttle orbiter (scripts/craft/orbiter.ts) comes in to the
 * same port, stays a while and leaves; the Soyuz leaves Poisk and comes back; the Dragon returns. Each moves
 * straight along its docking axis. The owner asked for this parade of craft that have docked with the station,
 * and it is not one moment in history: the Shuttle last flew in 2011, before the Dragon and these arrays. (The
 * still drawing, the Dragon and the Soyuz docked, is a real configuration.) The solar wings turning on their
 * rotary joints was the other candidate. It was not used: each wing
 * would pass in front of and then behind its own piece of truss, the boxy outer truss turns with them and would
 * have to be redrawn frame by frame, and from here the wings would sweep far outside the frame.
 *
 * Left out on purpose: handrails, cables, antennas other than the one dish, the cameras and spare parts on
 * the truss beyond a few boxes, the four small radiators of the solar array modules (--pvr 1 draws them: from
 * here they are scraps of white behind the forward wings), and whatever this view hides (Quest, the Cupola,
 * Bishop and BEAM under the truss; Rassvet, Nauka, Prichal and its Soyuz under the Russian segment).
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { buildOrbiter } from "./orbiter";
import { add, along, ball, block, box, camera, dot, frame, lathe, marks, mul, panel, prism, project, rad, rungs, Scene, sub, tube, turn, unit, type Camera, type Decor, type LatheOptions, type Part, type PolyOptions, type Tone, type V2, type V3 } from "./ink";

const args = process.argv.slice(2);
const flag = (name: string, fallback: number): number => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? Number(args[i + 1]) : fallback;
};
const outFlag = args.indexOf("--out");
const OUT = outFlag >= 0 ? resolve(args[outFlag + 1]!) : resolve(import.meta.dirname, "../../src/app/home/craft/iss.svg");

const AZ = flag("az", 45);
const EL = flag("el", 35.264);
const SCALE = flag("scale", 8);
/** How far the rotary joints have turned the solar wings out of the horizontal, degrees (negative dips the forward wings). */
const ALPHA = flag("alpha", -12);
/** How far the big radiators are lifted from pointing straight aft, degrees. */
const RHO = flag("rho", 8);
/** 1 adds the four small radiators of the solar array modules. */
const PVR = flag("pvr", 0);
/** Fold lines across each solar blanket, and how far the radiator panels zig-zag out of their plane (m). */
const FOLDS = flag("folds", 11);
const ZIG = flag("zig", 0.13);
/** Hidden lines taken out of the file, and an ink line round the whole craft (see ink.ts). */
const CUT = flag("cut", 1);
const CONTOUR = flag("contour", 1);
/** 1 draws the modules on the nadir side of the Russian segment, which this view hides almost entirely. */
const NADIR = flag("nadir", 0);
/** Tone of the solar blankets (1 or 2), and of the cells of the roll-out arrays in front of them (0 paper, 1 or 2). */
const BLANKET: Tone = flag("blanket", 2) === 1 ? "tone1" : "tone2";
const ROSA: Tone = (["paper", "tone1", "tone2"] as const)[flag("rosa", 1)] ?? "tone1";
/** How far the Dragon backs away from its port in the motion, metres (and --pose 1 draws it there, to look at). */
const AWAY = flag("away", 12);
const POSE = flag("pose", 0);
/** Where round the Dragon its nose cone is hinged (degrees from the zenith toward starboard), and how far it is swung open. */
const NOSE = flag("nose", -180);
const SWING = flag("swing", 100);

const X: V3 = [1, 0, 0];
const Y: V3 = [0, 1, 0];
const Z: V3 = [0, 0, 1];
const neg = (v: V3): V3 => mul(v, -1);

/** Height of the truss centre above the line of modules, and half its depth. */
const TY = 5.3;
const TH = 2.2;

function build(cam: Camera): Scene {
  const scene = new Scene(cam);
  scene.sliver = 0.03;
  scene.cut = CUT > 0;
  scene.contour = CONTOUR > 0;
  const depthOf = (p: V3) => dot(p, cam.V);
  const backToFront = (parts: Part[]) => parts.slice().sort((a, b) => depthOf(a.centre) - depthOf(b.centre));
  /** The corners of a plate, wound so that its front is the side `n` points out of. */
  const facing = (corners: V3[], n: V3): V3[] => {
    let m: V3 = [0, 0, 0];
    for (let i = 0; i < corners.length; i++) {
      const a = corners[i]!;
      const b = corners[(i + 1) % corners.length]!;
      m = add(m, [(a[1] - b[1]) * (a[2] + b[2]), (a[2] - b[2]) * (a[0] + b[0]), (a[0] - b[0]) * (a[1] + b[1])]);
    }
    return dot(m, n) >= 0 ? corners : corners.slice().reverse();
  };
  const small: PolyOptions = { outline: "thin", crease: "faint" };

  // ───────── pressurized modules ─────────
  /** A module: a cylinder with a short cone to a berthing ring at each end. */
  const can = (o: V3, a: V3, length: number, r: number, o2: LatheOptions & { neck?: [number, number]; cone?: [number, number]; seams?: number[] } = {}): Part => {
    const neck = o2.neck ?? [1.15, 1.15];
    const cone = o2.cone ?? [0.7, 0.7];
    const seams = o2.seams ?? [0.36, 0.68];
    const body = length - cone[0] - cone[1];
    return lathe(cam, frame(o, a), [[0, neck[0]], [cone[0], r], [length - cone[1], r], [length, neck[1]]], {
      rings: seams.map((t) => cone[0] + body * t),
      ...o2,
    });
  };

  // Destiny 8.5 × 4.3 m, Harmony 7.2 × 4.4, Unity 5.5 × 4.3 along the line of flight.
  scene.add("destiny", can([0, -4.25, 0], Y, 8.5, 2.15, { seams: [0.33, 0.67] }));
  scene.add("cradle", block(cam, [-1.9, -1.7, 1.8], [1.9, 1.7, TY - TH + 0.05], small));
  scene.add("harmony", can([0, 4.25, 0], Y, 7.2, 2.2, { seams: [0.4] }));
  scene.add("unity", can([0, -9.75, 0], Y, 5.5, 2.15, { seams: [0.5] }));

  // Harmony's side ports sit toward its forward end: Columbus (7 × 4.5 m) to starboard, Kibo (11.2 × 4.4 m) to port.
  const HY = 9.3;
  scene.add("columbus", can([2.05, HY, 0], X, 6.9, 2.24, { cone: [0.7, 0.45], neck: [1.15, 1.75], seams: [0.5] }));
  scene.add(
    "kibo",
    can([-2.05, HY, 0], neg(X), 11.2, 2.2, {
      seams: [0.25, 0.5, 0.75],
      cone: [0.7, 0.6],
      neck: [1.15, 1.5],
      cap: { rings: [{ r: 0.8 }] },
    }),
  );
  // Kibo's logistics module (4.2 × 4.4 m) stands on its zenith port, near the Harmony end.
  scene.add("kibo-store", lathe(cam, frame([-5.2, HY, 1.95], Z), [[0, 1.3], [0.45, 2.2], [3.55, 2.2], [4.05, 1.6]], { rings: [2.0], cap: { rings: [{ r: 0.75, line: "faint" }] } }));
  // Kibo's outside platform, with experiments bolted round it.
  scene.add("kibo-porch", block(cam, [-19.3, HY - 2.5, -1.5], [-13.7, HY + 2.5, 0.35], { decor: [{ n: Z, lines: [[[-16.5, HY - 2.5, 0.35], [-16.5, HY + 2.5, 0.35]]] }] }));
  for (const [i, xc] of [-14.9, -16.6, -18.3].entries()) scene.add(`kibo-box-f${i}`, block(cam, [xc - 0.62, HY + 2.5, -1.3 + (i % 2) * 0.25], [xc + 0.62, HY + 3.55, 0.25 - (i % 2) * 0.3], small));
  scene.add("kibo-box-p0", block(cam, [-20.35, HY - 1.9, -1.25], [-19.3, HY - 0.45, 0.1], small));
  scene.add("kibo-box-p1", block(cam, [-20.2, HY + 0.4, -1.1], [-19.3, HY + 1.9, 0.25], small));
  scene.add("kibo-box-t0", block(cam, [-18.4, HY - 1.7, 0.35], [-17.0, HY - 0.5, 1.05], small));
  scene.add("kibo-box-t1", block(cam, [-15.9, HY + 0.4, 0.35], [-14.6, HY + 1.6, 0.85], small));
  // Kibo's own arm, folded over the platform.
  {
    const a: V3 = [-13.1, HY - 0.9, 1.75];
    const b: V3 = [-17.2, HY - 1.3, 3.3];
    const c: V3 = [-20.6, HY + 0.2, 1.9];
    const thin: LatheOptions = { outline: "thin", shade: null };
    scene.add("kibo-arm", [tube(cam, a, b, 0.2, thin), tube(cam, b, c, 0.2, thin), tube(cam, c, add(c, [-0.15, 0.1, -0.9]), 0.27, thin), ball(cam, a, 0.34, thin), ball(cam, b, 0.34, thin), ball(cam, c, 0.34, thin)]);
  }

  // The docking adapters: one between Harmony and the Dragon, one standing on Harmony's zenith.
  const adapter = (o: V3, a: V3, o2: LatheOptions = {}): Part[] => [lathe(cam, frame(o, a), [[0, 1.2], [0.3, 1.2], [1.6, 0.8]]), lathe(cam, frame(along(o, a, 1.6), a), [[0, 0.8], [0.7, 0.8]], { rings: [0.35], ...o2 })];
  // The forward one ends in the docking ring the Dragon uses: its face shows when the Dragon stands off.
  scene.add("pma2", adapter([0, 11.45, 0], Y, { cap: { rings: [{ r: 0.62 }, { r: 0.4, fill: "solid" }] } }));
  scene.add("pma3", adapter([0, HY, 2.05], Z, { cap: { tone: "tone1", rings: [{ r: 0.5 }] } }));

  // Unity's side ports: the Quest airlock (5.5 × 4 m) to starboard, Tranquility (6.7 × 4.5 m) to port.
  const UY = -7;
  scene.add("quest", [
    lathe(cam, frame([2.0, UY, 0], X), [[0, 1.15], [0.5, 2.0], [2.9, 2.0], [3.1, 1.6]], { rings: [1.7] }),
    lathe(cam, frame([5.1, UY, 0], X), [[0, 1.0], [2.5, 1.0]], { rings: [1.25] }),
  ]);
  scene.add("tranquility", can([-2.0, UY, 0], neg(X), 6.7, 2.24, { seams: [0.5] }));
  // Tranquility's outer ports: Leonardo (6.6 × 4.6 m) forward, the inflatable BEAM aft, the Cupola below, the Bishop airlock on the end.
  const TX = -6.6;
  scene.add("leonardo", can([TX, UY + 2.1, 0], Y, 6.6, 2.28, { seams: [0.33, 0.67], cone: [0.7, 0.55], neck: [1.15, 1.6] }));
  scene.add("beam", lathe(cam, frame([TX, UY - 2.1, 0], neg(Y)), [[0, 0.9], [0.4, 1.5], [0.8, 1.61], [3.4, 1.61], [3.85, 1.3], [4.0, 0.7]], { smooth: [1, 2, 3, 4], rings: [1.4, 2.1, 2.8] }));
  scene.add("bishop", lathe(cam, frame([-8.7, UY, 0], neg(X)), [[0, 1.0], [1.1, 1.0], [1.6, 0.75], [1.8, 0.4]], { smooth: [2] }));
  {
    // The Cupola: six windows round a seventh.
    const F = frame([TX, UY, -2.1], neg(Z), Y);
    const windows = [0, 1, 2, 3, 4, 5].map((i) => ({ s0: 0.5, s1: 1.4, from: i * 60 + 8, to: i * 60 + 52, tone: "solid" as Tone }));
    scene.add("cupola", lathe(cam, F, [[0, 1.48], [0.4, 1.48], [1.5, 1.0]], { patches: windows }));
  }
  // The Z1 truss on Unity's zenith, with the dish of the high-rate antenna.
  scene.add("z1", block(cam, [-1.8, UY - 2.1, 2.0], [1.8, UY + 2.1, 5.9], { decor: [{ n: Z, lines: [[[-1.8, UY, 5.9], [1.8, UY, 5.9]]] }, { n: Y, lines: [[[-1.8, UY + 2.1, 2.0], [1.8, UY + 2.1, 5.9]]] }] }));
  {
    const foot: V3 = [-1.1, UY - 1.2, 5.9];
    const head: V3 = [-1.1, UY - 1.2, 8.7];
    const aim = unit([-0.25, 0.45, 0.85]);
    scene.add("dish-mast", tube(cam, foot, head, 0.17, { outline: "thin" }));
    scene.add("dish", lathe(cam, frame(along(head, aim, -0.1), aim), [[0, 0.2], [0.4, 1.05]], { outline: "thin", cap: { tone: "tone1", rings: [{ r: 0.2 }] } }), { after: ["dish-mast"] });
  }

  // ───────── Crew Dragon: 4 m across; nose cone open, about 7.6 m from docking ring to the end of its trunk ─────────
  {
    const ink = "ink";
    const thin = "thin";
    // The Dragon is one group, painted over the rest, so that the drawing's style can ease it off its port and back.
    const MOVES = { group: "iss-dragon" };
    const D0 = 13.75 + (POSE ? AWAY : 0); // the docking plane; the capsule's nose points aft, its trunk forward
    const body = frame([0, D0 + 0.4, 0], Y); // angle 0 is the zenith, 90° starboard, −90° port
    // Four thruster pods a quarter turn apart, with the trunk's fins in line with them; two windows between pods.
    const QUARTERS = [0, -90, 90, 180];
    const pods = QUARTERS.map((at) => ({ s0: 1.35, s1: 3.15, from: at - 11, to: at + 11, tone: "paper" as Tone, line: "thin" }));
    const windows = [-37, -53].map((at) => ({ s0: 0.85, s1: 1.4, from: at - 5.5, to: at + 5.5, tone: "solid" as Tone }));
    scene.add("dragon", [
      lathe(cam, frame([0, D0 - 0.02, 0], Y), [[0, 0.75], [0.44, 0.75]], { outline: ink, crease: thin }),
      // The capsule: sides at 15° to the axis, out to the rim of the heat shield.
      lathe(cam, body, [[0, 1.12], [0.12, 1.18], [3.15, 1.95], [3.3, 1.985]], { smooth: [1], outline: ink, crease: thin, patches: [...pods, ...windows] }),
      lathe(cam, frame([0, D0 + 3.7, 0], Y), [[0, 2.0], [0.2, 2.0]], { outline: ink, crease: null, base: "solid", shade: null }),
      // The trunk: half solar cells, half radiator, open at the back.
      lathe(cam, frame([0, D0 + 3.9, 0], Y), [[0, 1.83], [3.7, 1.83]], {
        outline: ink,
        crease: thin,
        patches: [{ s0: 0.1, s1: 3.6, from: -176, to: -4, tone: "tone2", line: "thin" }],
        rings: [1.27, 2.43],
        ribs: [-135, -45].map((at) => ({ at, s0: 0.1, s1: 3.6 })),
        // Looking into the open trunk: its lit near wall, and the dark beyond.
        cap: { tone: "paper", bore: { r: 1.66, depth: 1.25, wall: "tone2", floor: "solid", line: thin } },
      }),
    ], MOVES);
    // Four fins on the back half of the trunk.
    for (const [i, at] of QUARTERS.entries()) {
      const t = rad(at);
      const out: V3 = [Math.sin(t), 0, Math.cos(t)];
      const foot = (s: number, lift: number): V3 => add([0, D0 + 3.9 + s, 0], mul(out, 1.83 + lift));
      scene.add(`dragon-fin${i}`, panel(cam, [foot(0.9, 0), foot(2.7, 0.44), foot(3.35, 0.44), foot(3.35, 0)], { outline: thin, front: "paper", back: "paper", thick: 0.12 }), MOVES);
    }
    // The nose cone, hinged open on the nadir side: it hangs under the docking ring like a lid, its hollow toward the reader.
    const at = rad(NOSE); // where round the capsule the hinge sits
    const out: V3 = [Math.sin(at), 0, Math.cos(at)];
    const swing = rad(SWING);
    const hinge = add([0, D0 + 0.42, 0], mul(out, 1.12));
    const apex = unit(add(mul(Y, -Math.cos(swing)), mul(out, Math.sin(swing))));
    const base = add(hinge, mul(add(mul(out, -Math.cos(swing)), mul(Y, -Math.sin(swing))), 1.12));
    scene.add("dragon-nose", lathe(cam, frame(base, apex, Y), [[0, 1.12], [0.3, 1.02], [0.6, 0.79], [0.86, 0.45], [1.0, 0.0]], { smooth: [1, 2, 3], outline: ink, crease: thin, cap: { tone: "tone2" } }), MOVES);
  }

  // ───────── the Russian segment ─────────
  scene.add("pma1", lathe(cam, frame([0, -9.75, 0], neg(Y)), [[0, 1.2], [0.3, 1.2], [1.95, 0.8]]));
  // Zarya, 12.6 × 4.1 m, its own solar arrays folded away.
  scene.add("zarya", [
    lathe(cam, frame([0, -11.7, 0], neg(Y)), [[0, 0.8], [0.3, 1.15], [1.6, 1.15]]),
    lathe(cam, frame([0, -13.3, 0], neg(Y)), [[0, 1.15], [0.8, 2.05], [10.2, 2.05], [11.0, 1.35]], { rings: [3.8, 7.0] }),
  ]);
  for (const s of [-1, 1]) scene.add(`zarya-stub${s}`, block(cam, [s > 0 ? 2.0 : -3.5, -18.1, -0.2], [s > 0 ? 3.5 : -2.0, -15.2, 0.2], small));
  // Zvezda, 13.1 × 4.2 m: a ball of ports, a narrow part that carries the arrays, a wide part.
  scene.add("zvezda", [
    ball(cam, [0, -25.5, 0], 1.25),
    lathe(cam, frame([0, -26.5, 0], neg(Y)), [[0, 1.45], [3.4, 1.45]], { rings: [1.7] }),
    lathe(cam, frame([0, -29.9, 0], neg(Y)), [[0, 1.45], [0.8, 2.07], [5.4, 2.07], [6.3, 1.1]], { rings: [3.1] }),
    lathe(cam, frame([0, -36.2, 0], neg(Y)), [[0, 1.1], [1.2, 1.1]]),
  ]);
  for (const s of [-1, 1]) {
    const tilt = rad(-18);
    const wide = turn(Y, X, tilt);
    const nrm = turn(Z, X, tilt);
    const at = (x: number, w: number): V3 => add([s * x, -28.2, 0], mul(wide, w));
    // Each wing reaches 14.8 m from the axis. The port one lies behind the big radiators, all but its last few
    // metres, which would show as a stray corner past their far end: it is modelled only as far as it is hidden.
    const tip = s < 0 ? 10.6 : 14.8;
    const q = facing([at(2.0, -1.45), at(2.0, 1.45), at(tip, 1.45), at(tip, -1.45)], nrm) as [V3, V3, V3, V3];
    scene.add(`zvezda-wing${s}`, [
      tube(cam, [s * 1.4, -28.2, 0], [s * 2.0, -28.2, 0], 0.16, { outline: "thin" }),
      panel(cam, q, { front: "tone2", back: "tone1", decor: [{ lines: rungs([at(2.0, -1.45), at(tip, -1.45), at(tip, 1.45), at(2.0, 1.45)], 7) }, { lines: [[at(2.0, 0), at(tip, 0)]], line: "thin" }] }),
    ]);
  }
  // Poisk on Zvezda's zenith port, with a Progress docked to it; another Progress at the aft port.
  scene.add("poisk", can([0, -25.5, 1.1], Z, 4.05, 1.27, { neck: [0.9, 0.75], cone: [0.4, 0.5], seams: [0.5] }));
  const progress = (name: string, o: V3, a: V3, span: V3, flat: V3) => {
    const F = frame(o, a);
    // Cargo module, tanks and service module in one line, then the flared skirt at the engine end.
    scene.add(name, [
      lathe(cam, F, [[0, 0.5], [0.25, 0.85], [0.6, 1.1], [6.5, 1.1]], { smooth: [1, 2], rings: [{ s: 3.0, line: "thin" }, 1.8, 4.6] }),
      lathe(cam, frame(along(o, a, 6.5), a), [[0, 1.1], [0.45, 1.36], [0.7, 1.36]], { cap: { tone: "tone1", rings: [{ r: 0.55 }] } }),
    ]);
    for (const s of [-1, 1]) {
      const root = along(o, a, 5.9);
      const at = (d: number, w: number): V3 => add(add(root, mul(span, s * d)), mul(a, w));
      const q = facing([at(1.1, -0.7), at(1.1, 0.7), at(5.2, 0.7), at(5.2, -0.7)], flat);
      scene.add(`${name}-wing${s}`, panel(cam, q, { front: "tone2", back: "tone2", outline: "thin", decor: [{ lines: rungs([at(1.1, -0.7), at(5.2, -0.7), at(5.2, 0.7), at(1.1, 0.7)], 3) }] }));
    }
  };
  // A Soyuz on Poisk, one group painted over the rest so that the drawing's style can take it away and bring it
  // back: orbital module (the docking end), the bell of the descent module, the service module and its skirt.
  {
    const MOVES = { group: "iss-soyuz" };
    const o: V3 = [0, -25.5, 5.15];
    const F = frame(o, Z);
    scene.add("soyuz", [
      lathe(cam, F, [[0, 0.45], [0.3, 0.9], [0.85, 1.13], [1.75, 1.13], [2.3, 0.9], [2.55, 0.6]], { smooth: [1, 2, 3, 4] }),
      lathe(cam, frame(along(o, Z, 2.55), Z), [[0, 0.6], [0.2, 0.98], [2.1, 1.1]], { rings: [{ s: 0.2, line: "thin" }] }),
      lathe(cam, frame(along(o, Z, 4.65), Z), [[0, 1.1], [2.3, 1.1]], { rings: [1.1] }),
      lathe(cam, frame(along(o, Z, 6.95), Z), [[0, 1.1], [0.4, 1.36], [0.6, 1.36]], { cap: { tone: "tone1", rings: [{ r: 0.55 }] } }),
    ], MOVES);
    for (const s of [-1, 1]) {
      const root = along(o, Z, 6.2);
      const at = (d: number, w: number): V3 => add(add(root, mul(X, s * d)), mul(Z, w));
      const q = facing([at(1.1, -0.7), at(1.1, 0.7), at(5.2, 0.7), at(5.2, -0.7)], Y);
      scene.add(`soyuz-wing${s}`, panel(cam, q, { front: "tone2", back: "tone2", outline: "thin", decor: [{ lines: rungs([at(1.1, -0.7), at(5.2, -0.7), at(5.2, 0.7), at(1.1, 0.7)], 3) }] }), MOVES);
    }
  }
  progress("progress-aft", [0, -37.4, 0], neg(Y), X, Z);
  // Under the line of modules, and so behind the truss and the port radiators from this side: Rassvet below Zarya,
  // Nauka (13 × 4.3 m) below Zvezda with the Prichal node and a Soyuz. All that would show of them here is a lump
  // of Prichal between the radiators and the truss and two slivers, so they are left out (--nadir 1 draws them).
  if (NADIR) {
    scene.add("rassvet", can([0, -12.6, -1.0], neg(Z), 6.0, 1.17, { neck: [0.9, 0.7], cone: [0.4, 0.5], seams: [0.5] }));
    scene.add("nauka", can([0, -25.5, -1.1], neg(Z), 13.0, 2.1, { neck: [0.9, 1.2], seams: [0.3, 0.6] }));
    scene.add("prichal", ball(cam, [0, -25.5, -15.7], 1.65));
    scene.add("soyuz", [
      lathe(cam, frame([0, -25.5, -17.3], neg(Z)), [[0, 0.5], [0.3, 0.9], [0.9, 1.1], [1.8, 1.1], [2.4, 0.8]], { smooth: [1, 2, 3] }),
      lathe(cam, frame([0, -25.5, -19.7], neg(Z)), [[0, 0.8], [1.9, 1.1], [4.3, 1.1]], { rings: [3.0] }),
      lathe(cam, frame([0, -25.5, -24.0], neg(Z)), [[0, 1.1], [0.45, 1.36], [0.7, 1.36]]),
    ]);
  }

  // ───────── the truss ─────────
  // The pieces outboard of each rotary joint turn with the solar wings.
  const ey = turn(Y, X, rad(ALPHA));
  const ez = turn(Z, X, rad(ALPHA));
  /** A point given along the truss, then forward and up in the frame of the piece (turned or not). */
  const at3 = (x: number, y: number, z: number, turned: boolean): V3 => (turned ? add(add([x, 0, TY], mul(ey, y)), mul(ez, z)) : [x, y, TY + z]);
  interface Girder {
    h?: number;
    /** Corners cut off the top, as on the inner pieces. */
    hex?: boolean;
    turned?: boolean;
    bays?: number;
    lattice?: "zig" | "cross" | "panels" | "none";
  }
  const girder = (x0: number, x1: number, g: Girder = {}): Part => {
    const { h = TH, hex = true, turned = false, lattice = "zig" } = g;
    const zt = hex ? 0.42 * h : h; // top of the front face
    const wt = hex ? 0.5 * h : h; // half-width of the top face
    const shape: V2[] = hex ? [[-h, h], [-h, -h], [zt, -h], [h, -wt], [h, wt], [zt, h]] : [[-h, h], [-h, -h], [h, -h], [h, h]];
    const F = frame([x0, 0, TY], X, turned ? ez : Z);
    const n = g.bays ?? Math.max(1, Math.round((x1 - x0) / 3.3));
    const xs = Array.from({ length: n + 1 }, (_, i) => x0 + ((x1 - x0) * i) / n);
    const p = (x: number, y: number, z: number) => at3(x, y, z, turned);
    const front: V3[][] = [];
    const top: V3[][] = [];
    if (lattice === "zig" || lattice === "cross") {
      for (let i = 0; i < n; i++) {
        if (i > 0) front.push([p(xs[i]!, h, -h), p(xs[i]!, h, zt)]);
        const up = i % 2 === 0;
        front.push([p(xs[i]!, h, up ? -h : zt), p(xs[i + 1]!, h, up ? zt : -h)]);
        if (lattice === "cross") front.push([p(xs[i]!, h, up ? zt : -h), p(xs[i + 1]!, h, up ? -h : zt)]);
        if (i > 0) top.push([p(xs[i]!, -wt, h), p(xs[i]!, wt, h)]);
        if (lattice === "cross") top.push([p(xs[i]!, -wt, h), p(xs[i + 1]!, wt, h)], [p(xs[i]!, wt, h), p(xs[i + 1]!, -wt, h)]);
      }
    } else if (lattice === "panels") {
      for (let i = 1; i < n; i++) {
        front.push([p(xs[i]!, h, -h), p(xs[i]!, h, zt)]);
        top.push([p(xs[i]!, -wt, h), p(xs[i]!, wt, h)]);
      }
      front.push([p(x0, h, (zt - h) / 2), p(x1, h, (zt - h) / 2)]);
      top.push([p(x0, 0, h), p(x1, 0, h)]);
    }
    return prism(cam, F, shape, 0, x1 - x0, { decor: [{ n: turned ? ey : Y, lines: front }, { n: turned ? ez : Z, lines: top }] });
  };
  /** A box of equipment on a piece of the truss: centre along the truss, forward and up, then half-sizes. */
  const crate = (c: V3, half: V3, turned: boolean, o: PolyOptions = small): Part => box(cam, at3(c[0], c[1], c[2], turned), [X, turned ? ey : Y, turned ? ez : Z], half, o);

  scene.add("truss-s0", girder(-6.7, 6.7, { bays: 4 }));
  scene.add("s0-crate", crate([-1.2, 0, TH + 0.3], [1.3, 0.8, 0.3], false));
  for (const s of [-1, 1]) {
    const side = s < 0 ? "p" : "s";
    const span = (a: number, b: number): [number, number] => (s > 0 ? [a, b] : [-b, -a]);
    scene.add(`truss-${side}1`, girder(...span(6.7, 19.6), { bays: 4 }));
    scene.add(`truss-${side}3`, girder(...span(19.6, 25.3), { bays: 2 }));
    scene.add(`${side}1-crate`, crate([s * 11.4, 0.1, TH + 0.32], [1.6, 0.85, 0.32], false));
    // The rotary joint: a drum between the fixed truss and the part that follows the Sun.
    scene.add(`joint-${side}`, lathe(cam, frame([s > 0 ? 25.3 : -26.5, 0, TY], X), [[0, 1.7], [1.2, 1.7]], { rings: [0.4, 0.8] }));
    // The solar array modules: an equipment box with the wing roots, a spacer, a long open spacer, a second box.
    scene.add(`truss-${side}4`, girder(...span(26.5, 34.0), { h: 2.0, hex: false, turned: true, lattice: "panels", bays: 3 }));
    scene.add(`truss-${side}5`, girder(...span(34.0, 37.4), { h: 1.55, hex: false, turned: true, lattice: "cross", bays: 1 }));
    scene.add(`truss-${side}6a`, girder(...span(37.4, 44.4), { h: 1.7, hex: false, turned: true, lattice: "cross", bays: 2 }));
    scene.add(`truss-${side}6b`, girder(...span(44.4, 50.2), { h: 2.0, hex: false, turned: true, lattice: "panels", bays: 2 }));

    // Solar array wings, 35 × 12 m: two blankets either side of a mast, one wing each way from each box.
    for (const [mast, tag] of [[32.0, "4"], [48.5, "6"]] as const) {
      for (const way of [1, -1]) {
        const name = `wing-${side}${tag}${way > 0 ? "f" : "a"}`;
        const dir = mul(ey, way);
        const root: V3 = [s * mast, 0, TY];
        const at = (d: number, w: number, lift = 0): V3 => add(add(along(root, dir, d), mul(X, w)), mul(ez, lift));
        const rect = (d0: number, d1: number, w0: number, w1: number, lift = 0): [V3, V3, V3, V3] => [at(d0, w0, lift), at(d1, w0, lift), at(d1, w1, lift), at(d0, w1, lift)];
        const D = [4.9, 36.3] as const;
        const blankets = [rect(D[0], D[1], 0.72, 5.8), rect(D[0], D[1], -0.72, -5.8)];
        const decor: Decor[] = [
          { lines: blankets, fill: BLANKET, close: true },
          ...blankets.map((q) => ({ lines: rungs(q, FOLDS) })),
          // The mast: its rungs, then its two rails.
          { lines: rungs(rect(D[0], D[1], -0.34, 0.34), FOLDS - 2) },
          { lines: [[at(D[0], -0.34), at(D[1], -0.34)], [at(D[0], 0.34), at(D[1], 0.34)]], line: "thin" },
          { lines: [rect(D[1], D[1] + 0.34, -5.8, 5.8)], fill: "paper", line: "thin", close: true },
          { lines: blankets, line: "ink", close: true },
        ];
        scene.add(
          name,
          backToFront([
            tube(cam, along(root, dir, 1.9), along(root, dir, 4.35), 0.55, { outline: "thin" }),
            box(cam, at(4.62, 0), [X, dir, ez], [5.8, 0.28, 0.26], small),
            panel(cam, facing(rect(D[0], D[1] + 0.34, -5.8, 5.8), ez), { front: "paper", back: "tone1", outline: null, decor }),
          ]),
        );
        // The roll-out array mounted in front of it: a second, smaller array, 18.3 × 6 m, held off the old one on a
        // bracket at its root and canted 10° toward the Sun. It has no mast: two booms along its edges carry the
        // blanket from a canister at the root to a bar at the tip. It is drawn as an array in its own right (frame,
        // blanket, fold lines), so that it reads as one standing in front and not as a patch on the old wing.
        const cant = rad(10);
        const up = (t: number, w: number): V3 => at(3.7 + t * Math.cos(cant), w, 0.75 + t * Math.sin(cant));
        const strip = (t0: number, t1: number, w0: number, w1: number): [V3, V3, V3, V3] => [up(t0, w0), up(t1, w0), up(t1, w1), up(t0, w1)];
        const L = 18.3;
        const boom = 0.34;
        const nrm = turn(ez, X, way * -cant);
        const run = unit(sub(up(1, 0), up(0, 0)));
        const cells = strip(0.55, L - 0.4, -3 + boom, 3 - boom);
        scene.add(
          `rosa-${side}${tag}${way > 0 ? "f" : "a"}`,
          backToFront([
            box(cam, add(up(0.1, 0), mul(nrm, -0.05)), [X, run, nrm], [3.0, 0.42, 0.3], small),
            panel(cam, facing(strip(0.5, L, -3, 3), nrm), {
              front: "paper",
              back: "tone1",
              decor: [
                { lines: [cells], fill: ROSA, close: true },
                { lines: rungs(cells, 9) },
                { lines: [cells], line: "thin", close: true },
                { lines: [strip(L - 0.4, L, -3, 3)], line: "thin", close: true },
              ],
            }),
          ]),
          dot(ez, cam.V) > 0 ? { after: [name] } : { before: [name] },
        );
      }
    }

    // Heat-rejection radiators: three on the first piece out from the middle, eight panels each, 23 × 3.4 m.
    for (const [i, xr] of [9.1, 13.0, 16.9].entries()) {
      const dir = turn(neg(Y), X, rad(-RHO));
      const nrm = turn(Z, X, rad(-RHO));
      const root: V3 = [s * xr, -TH + 0.1, TY - 1.5];
      const joint = (j: number, w: number): V3 => add(add(along(root, dir, 0.7 + j * 2.8), mul(X, w)), mul(nrm, j % 2 ? ZIG : -ZIG));
      const panels: Part[] = [];
      for (let j = 0; j < 8; j++) {
        const q = facing([joint(j, -1.68), joint(j, 1.68), joint(j + 1, 1.68), joint(j + 1, -1.68)], nrm);
        panels.push(panel(cam, q, { front: j % 2 ? "tone1" : "paper", back: j % 2 ? "tone2" : "tone1", outline: "thin", ghost: true }));
      }
      const outline: V3[] = [];
      for (let j = 0; j <= 8; j++) outline.push(joint(j, -1.68));
      for (let j = 8; j >= 0; j--) outline.push(joint(j, 1.68));
      scene.add(`radiator-${side}${i}`, [
        box(cam, along(root, dir, 0.3), [X, dir, nrm], [1.75, 0.42, 0.3], small),
        ...backToFront(panels),
        marks(cam, [{ lines: [outline], line: "ink", close: true }]),
        panel(cam, [joint(0, -1.68), joint(0, 1.68), joint(8, 1.68), joint(8, -1.68)], { thick: 0.5, unseen: true }),
      ]);
    }
  }

  // Loads on the truss beside the joints: the Alpha Magnetic Spectrometer to starboard, a pallet of spares to port.
  scene.add("ams-foot", crate([21.4, 0, TH + 0.3], [1.5, 1.45, 0.3], false));
  scene.add("ams", lathe(cam, frame([21.4, 0, TY + TH + 0.6], Z), [[0, 1.35], [1.7, 1.35], [2.0, 1.05]], { rings: [0.85], outline: "ink", cap: { rings: [{ r: 0.6, line: "faint" }] } }), { after: ["ams-foot"] });
  scene.add("pallet-s", crate([23.9, 0, TH + 0.2], [0.9, 1.5, 0.2], false));
  scene.add("pallet-p", crate([-22.4, 0, TH + 0.22], [2.2, 1.6, 0.22], false));
  scene.add("pallet-p-a", crate([-21.3, 0.5, TH + 0.9], [0.75, 0.7, 0.46], false), { after: ["pallet-p"] });
  scene.add("pallet-p-b", crate([-23.4, -0.4, TH + 0.78], [0.6, 0.8, 0.34], false), { after: ["pallet-p"] });

  // Canadarm2 on its mobile base, on the forward face of the truss to starboard.
  {
    scene.add("arm-base", block(cam, [6.3, TH, TY - 1.5], [9.5, TH + 1.0, TY + 1.1], small));
    // The arm is posed in a plane that faces the viewer, so that its two booms read as an open elbow.
    const s0: V3 = [7.9, TH + 1.0, TY + 0.5];
    const s1: V3 = [7.9, TH + 1.9, TY + 0.5];
    const across = unit([1, 1, 0]);
    const reach = (from: V3, angle: number, length: number): V3 => add(from, add(mul(across, Math.cos(rad(angle)) * length), mul(Z, Math.sin(rad(angle)) * length)));
    const e = reach(s1, 62, 7.1);
    const w = reach(e, -34, 7.1);
    const tip = add(w, [0.1, 0.25, -1.25]);
    const thin: LatheOptions = { outline: "thin", shade: null };
    scene.add("arm", [tube(cam, s0, s1, 0.32, thin), tube(cam, s1, e, 0.23, thin), tube(cam, e, w, 0.23, thin), tube(cam, w, tip, 0.3, thin), ball(cam, s1, 0.42, thin), ball(cam, e, 0.42, thin), ball(cam, w, 0.42, thin)]);
  }

  // The small radiators of the solar array modules, hanging from the turned part of the truss (off by default).
  if (PVR) {
    for (const s of [-1, 1]) {
      for (const [i, xr] of [29.0, 46.4].entries()) {
        const dir = neg(ez);
        const root = at3(s * xr, 0, -2.0, true);
        const joint = (j: number, w: number): V3 => add(add(along(root, dir, 0.4 + j * 1.9), mul(X, w)), mul(ey, j % 2 ? 0.15 : -0.15));
        const panels: Part[] = [];
        for (let j = 0; j < 7; j++) panels.push(panel(cam, [joint(j, -1.55), joint(j, 1.55), joint(j + 1, 1.55), joint(j + 1, -1.55)], { front: j % 2 ? "tone1" : "paper", back: j % 2 ? "tone1" : "paper", outline: "thin" }));
        scene.add(`pvr-${s}-${i}`, backToFront(panels));
      }
    }
  }
  return scene;
}

// Build once to find the extent, then again with the drawing moved so that its viewBox starts at 0 0.
const PAD = 6;
const first = build(camera(AZ, EL, SCALE));
const [x0, y0, x1, y1] = first.extent();
const cam = camera(AZ, EL, SCALE);
cam.shift = [PAD - x0, PAD - y0];
const scene = build(cam);
// A Shuttle orbiter for the forward port, a layer of its own over the station (it is the nearest thing to the
// reader). Docked as the orbiters were: payload bay to the station, nose to the zenith, tail to the Earth, so
// that from ahead of the station it is the tiled belly that shows. Its docking ring is 10.5 m aft of the nose
// tip and 2.4 m above the centreline of the bay.
const orbiter = buildOrbiter(cam, { origin: [0, 13.75 + 2.4, 10.5], aft: [0, 0, -1], star: X, up: [0, -1, 0] }, { cut: CUT > 0, contour: CONTOUR > 0, belly: "tone2" });
const orbiterLayer = orbiter.svg(1, 1, args.includes("--names")).replace(/^<svg[^>]*>\n/, "").replace(/\n<\/svg>\n$/, "");

// The Shuttle is painted over the station, but one thing stands nearer the reader than it does: the tip of a
// forward solar array wing, which its wing passes behind as it docks. Those parts' outlines are cut out of it.
const orbiterBox = orbiter.extent();
const orbiterNear = Math.max(...orbiter.items.map((item) => item.depth));
const nearer = scene.items.filter((it) => !it.group && it.depth > orbiterNear && !(it.box[0] > orbiterBox[2] || orbiterBox[0] > it.box[2] || it.box[1] > orbiterBox[3] || orbiterBox[1] > it.box[3]));
const behind = `<clipPath id="iss-behind"><path clip-rule="evenodd" d="M-4000 -4000H6000V6000H-4000Z${nearer.map((it) => "M" + it.hull.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join("L") + "Z").join("")}"/></clipPath>`;

// The motion: visitors come and go, each straight along its docking axis. Under a parallel projection that is an
// exact translation of one group on the page, so it is CSS transforms and opacity on three groups and nothing
// else. The Dragon leaves the forward port; a Shuttle takes its place for a while; the Soyuz on Poisk leaves and
// comes back; the Dragon returns. A reader who asks for reduced motion gets the still drawing: the Dragon and the
// Soyuz docked, no Shuttle.
const CYCLE = 150;
const home = project(cam, [0, 0, 0]);
const shift = (to: V3): string => {
  const p = project(cam, to);
  return `translate(${(p[0] - home[0]).toFixed(1)}px,${(p[1] - home[1]).toFixed(1)}px)`;
};
const pct = (t: number): string => `${Math.round((t / CYCLE) * 10000) / 100}%`;
/** Keyframes from [seconds, value, easing to the next]. */
const frames = (name: string, prop: string, steps: Array<[number, string, string?]>): string =>
  `@keyframes ${name}{${steps.map(([t, v, ease]) => `${pct(t)}{${prop}:${v}${ease ? `;animation-timing-function:${ease}` : ""}}`).join("")}}`;
const LEAVE = "cubic-bezier(.45,0,.85,.65)";
const ARRIVE = "cubic-bezier(.15,.35,.35,1)";
const HERE = "translate(0,0)";
const dragonOut = shift([0, 40, 0]);
const shuttleOut = shift([0, 46, 0]);
const soyuzOut = shift([0, 0, 30]);
const STYLE = [
  `<style>`,
  `.iss-shuttle{opacity:0}`,
  `@media (prefers-reduced-motion:no-preference){`,
  `.iss-dragon{animation:iss-dragon-go ${CYCLE}s infinite,iss-dragon-show ${CYCLE}s linear infinite}`,
  `.iss-shuttle{animation:iss-shuttle-go ${CYCLE}s infinite,iss-shuttle-show ${CYCLE}s linear infinite}`,
  `.iss-soyuz{animation:iss-soyuz-go ${CYCLE}s infinite,iss-soyuz-show ${CYCLE}s linear infinite}`,
  frames("iss-dragon-go", "transform", [[0, HERE], [8, HERE, LEAVE], [30, dragonOut], [112, dragonOut, ARRIVE], [134, HERE], [CYCLE, HERE]]),
  frames("iss-dragon-show", "opacity", [[0, "1"], [22, "1"], [30, "0"], [112, "0"], [120, "1"], [CYCLE, "1"]]),
  frames("iss-shuttle-go", "transform", [[0, shuttleOut], [32, shuttleOut, ARRIVE], [56, HERE], [80, HERE, LEAVE], [100, shuttleOut], [CYCLE, shuttleOut]]),
  frames("iss-shuttle-show", "opacity", [[0, "0"], [32, "0"], [40, "1"], [92, "1"], [100, "0"], [CYCLE, "0"]]),
  frames("iss-soyuz-go", "transform", [[0, HERE], [60, HERE, LEAVE], [80, soyuzOut], [100, soyuzOut, ARRIVE], [120, HERE], [CYCLE, HERE]]),
  frames("iss-soyuz-show", "opacity", [[0, "1"], [72, "1"], [80, "0"], [100, "0"], [108, "1"], [CYCLE, "1"]]),
  `}`,
  `</style>`,
].join("\n");
// --pose 1 draws the Dragon standing off; --pose 2 the Shuttle docked in its place (both to look at, without motion).
const LOOK = POSE === 2 ? `<style>.iss-dragon{opacity:0}</style>` : POSE ? "" : STYLE;
const svg = scene
  .svg(x1 - x0 + 2 * PAD, y1 - y0 + 2 * PAD, args.includes("--names"))
  .replace(/(<svg[^>]*>\n)/, `$1<!-- The International Space Station and the craft that visit it. Drawn by scripts/craft/iss.ts: change the model there, not this file. -->\n${LOOK}\n`)
  .replace(/<\/svg>\n$/, `${behind}\n<g clip-path="url(#iss-behind)">\n<g class="iss-shuttle">\n${orbiterLayer}\n</g>\n</g>\n</svg>\n`);
mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, svg);
console.log(`${OUT}\n${(svg.length / 1024).toFixed(1)} KB, ${(svg.match(/<path/g) ?? []).length} paths, viewBox ${(x1 - x0 + 2 * PAD).toFixed(0)} × ${(y1 - y0 + 2 * PAD).toFixed(0)}, ${scene.items.length} items`);
for (const note of new Set(scene.notes)) console.log("  " + note);
