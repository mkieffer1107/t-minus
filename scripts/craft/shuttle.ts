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
import { add, ball, camera, frame, lathe, mul, panel, project, rad, rungs, Scene, tube, unit, type Camera, type LatheOptions, type V3 } from "./ink";
import { buildOrbiter } from "./orbiter";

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

/** Where the telescope stands: its axis, and the height of its lowest point. */
const HX = 21.6;
const HZ = 3.9;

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
  const build = (cam: Camera) => ({ orbiter: buildOrbiter(cam, { origin: [0, 0, 0], aft: AFT, star: STAR, up: UP }, { cut: CUT > 0, contour: CONTOUR > 0 }), hubble: buildHubble(cam), arm: buildArm(cam) });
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
