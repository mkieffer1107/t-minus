#!/usr/bin/env bun
/**
 * Makes src/app/home/craft/orion.svg: an Orion spacecraft, the crew module on its European Service Module with
 * the four solar wings out in an X. An ink drawing for Home.
 *
 *   bun scripts/craft/orion.ts                 # writes the drawing
 *   bun scripts/craft/orion.ts --out x.svg     # a trial somewhere else
 *
 * Metres. `s` runs aft along the craft's axis from the face of the docking mechanism. Sizes: crew module 5.02 m
 * across its base and 3.3 m tall with a 32.5° side wall; service module 4.1 m across and about 4 m long below
 * the wider adapter ring; four wings of three panels, each wing about 7 × 2 m, 19 m from tip to tip.
 *
 * Nothing moves in this one: the craft's own motions (a slow roll for even heating, the wings turning to the
 * Sun) are rotations, which this kit could only show frame by frame, and the drawing reads without them.
 *
 * Left out on purpose: thruster pods, handrails, antennas, the engine bells (hidden from this side), lettering.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { add, camera, frame, lathe, mul, panel, ringPoint, rungs, rad, Scene, tube, unit, type Camera, type Tone, type V3 } from "./ink";

const args = process.argv.slice(2);
const flag = (name: string, fallback: number): number => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? Number(args[i + 1]) : fallback;
};
const outFlag = args.indexOf("--out");
const OUT = outFlag >= 0 ? resolve(args[outFlag + 1]!) : resolve(import.meta.dirname, "../../src/app/home/craft/orion.svg");
const SCALE = flag("scale", 46);
/** How far the wings are swept aft of square to the axis, degrees. */
const SWEEP = flag("sweep", 12);

function build(cam: Camera): Scene {
  const scene = new Scene(cam);
  scene.sliver = 0.03;
  scene.cut = true;
  scene.contour = true;
  // The nose points down the page and toward the reader; s runs aft.
  const fwd = unit([0.12, 1, 0.08]);
  const aft = mul(fwd, -1);
  const F = frame([0, 0, 0], aft, [0, 0, 1]);
  const at = (s: number): V3 => mul(aft, s);

  // Crew module: docking mechanism, the cone with its four windows, and the lip of the heat shield.
  const windows = [-52, -16, 16, 52].map((a) => ({ s0: Math.abs(a) > 30 ? 1.75 : 1.25, s1: Math.abs(a) > 30 ? 2.35 : 1.95, from: a - 6, to: a + 6, tone: "solid" as Tone }));
  scene.add("dock", lathe(cam, F, [[0, 0.5], [0.4, 0.58]], { cap: { rings: [{ r: 0.34 }] } }));
  scene.add("crew", lathe(cam, frame(at(0.4), aft, [0, 0, 1]), [[0, 0.9], [0.15, 1.02], [2.95, 2.45], [3.2, 2.51]], { rings: [{ s: 0.15, line: "thin" }, { s: 2.95, line: "thin" }], patches: windows }), { after: ["dock"] });

  // Service module: the wider adapter ring under the capsule, then the body with its radiator bands.
  scene.add("adapter", lathe(cam, frame(at(3.6), aft, [0, 0, 1]), [[0, 2.6], [0.75, 2.6], [0.95, 2.08]], { rings: [0.4] }));
  scene.add("service", lathe(cam, frame(at(4.55), aft, [0, 0, 1]), [[0, 2.05], [3.0, 2.05], [3.2, 1.7]], { rings: [{ s: 0.5, line: "thin" }, 1.3, 2.1, { s: 2.6, line: "thin" }] }));

  // Four solar wings in an X, three panels each, on short booms near the aft end; swept a little aft.
  const HUB = frame(at(6.95), aft, [0, 0, 1]);
  for (let i = 0; i < 4; i++) {
    const deg = 23 + 90 * i; // turned a little, so that no wing hides exactly behind the body
    const radial = unit(add(ringPoint(HUB, 0, 1, rad(deg)), mul(at(6.95), -1)));
    const tangent = unit(add(ringPoint(HUB, 0, 1, rad(deg + 90)), mul(at(6.95), -1)));
    const along = unit(add(mul(radial, Math.cos(rad(SWEEP))), mul(aft, Math.sin(rad(SWEEP)))));
    const root = add(at(6.95), mul(radial, 2.1));
    const p = (d: number, w: number): V3 => add(add(root, mul(along, d)), mul(tangent, w));
    const q: [V3, V3, V3, V3] = [p(0.7, -1.0), p(0.7, 1.0), p(7.6, 1.0), p(7.6, -1.0)];
    scene.add(`boom${i}`, tube(cam, root, p(0.75, 0), 0.09, { outline: "thin", shade: null }));
    scene.add(`wing${i}`, panel(cam, q, { front: "tone2", back: "tone1", outline: "ink", thick: 0.06, decor: [{ lines: rungs([q[0], q[3], q[2], q[1]], 3) }, { lines: [[p(0.7, 0), p(7.6, 0)]], line: "faint" }] }));
  }
  return scene;
}

const PAD = 6;
const first = build(camera(45, 35.264, SCALE));
const [x0, y0, x1, y1] = first.extent();
const cam = camera(45, 35.264, SCALE);
cam.shift = [PAD - x0, PAD - y0];
const scene = build(cam);
const svg = scene
  .svg(x1 - x0 + 2 * PAD, y1 - y0 + 2 * PAD, args.includes("--names"))
  .replace(/(<svg[^>]*>\n)/, `$1<!-- An Orion spacecraft on its European Service Module. Drawn by scripts/craft/orion.ts: change the model there, not this file. -->\n`);
mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, svg);
console.log(`${OUT}\n${(svg.length / 1024).toFixed(1)} KB, ${(svg.match(/<path/g) ?? []).length} paths, viewBox ${(x1 - x0 + 2 * PAD).toFixed(0)} × ${(y1 - y0 + 2 * PAD).toFixed(0)}, ${scene.items.length} items`);
for (const note of new Set(scene.notes)) console.log("  " + note);
