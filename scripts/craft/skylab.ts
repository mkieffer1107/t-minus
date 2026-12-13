#!/usr/bin/env bun
/**
 * Makes src/app/home/craft/skylab.svg: Skylab as it flew after its first crew repaired it (one workshop solar
 * wing, the parasol sunshade), with an Apollo command and service module coming in to dock. An ink drawing for
 * Home, with one looping motion.
 *
 *   bun scripts/craft/skylab.ts                 # writes the drawing
 *   bun scripts/craft/skylab.ts --out x.svg     # a trial somewhere else
 *
 * Metres. `s` runs along the station's axis from the aft end of the workshop to the docking port. Sizes:
 * workshop 6.6 m across and 14.7 m long (a Saturn S-IVB stage); airlock and docking adapter about 3 m across;
 * the telescope mount's four wings about 13 × 2.6 m each, 31 m from tip to tip, in an X; the workshop's one
 * remaining wing about 9 × 8 m (the other was torn off at launch, with the meteoroid shield); the parasol about
 * 6.7 × 7.3 m. Telescope mount, wings and parasol all face the Sun, which is up and toward the reader here.
 *
 * The motion (CSS in the file's own <style>, inside prefers-reduced-motion: no-preference): the Apollo craft
 * fades in a way off, eases straight in along the docking axis, stays docked, backs away and fades. A straight
 * line in space is an exact 2D translation. The still drawing shows it standing a few metres off.
 *
 * Left out on purpose: the second (radial) docking port, handrails, antennas, thruster quads, the truss's
 * diagonals, the deployment struts of the telescope mount.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { add, box, camera, cross, dot, frame, lathe, mul, panel, project, rungs, Scene, sub, tube, unit, type Camera, type LatheOptions, type V3 } from "./ink";

const args = process.argv.slice(2);
const flag = (name: string, fallback: number): number => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? Number(args[i + 1]) : fallback;
};
const outFlag = args.indexOf("--out");
const OUT = outFlag >= 0 ? resolve(args[outFlag + 1]!) : resolve(import.meta.dirname, "../../src/app/home/craft/skylab.svg");
const SCALE = flag("scale", 21);
/** How far off the Apollo craft stands in the still drawing, and where the motion brings it in from, metres. */
const STAND = flag("stand", 5);
const FAR = flag("far", 17);

/** The station's axis (toward the docking port: down the page and to the left), the Sun's side, and across. */
const A = unit([-0.08, 1, 0.04]);
const SUN = unit(sub([0, 0, 1], mul(A, dot([0, 0, 1] as V3, A))));
const T = cross(SUN, A);
const at = (s: number, sun = 0, across = 0): V3 => add(mul(A, s), add(mul(SUN, sun), mul(T, across)));
const thin: LatheOptions = { outline: "thin", shade: null };
const PORT = 23.9;

function build(cam: Camera): Scene {
  const scene = new Scene(cam);
  scene.sliver = 0.03;
  scene.cut = true;
  scene.contour = true;
  const along = (s: number) => frame(at(s), A, [0, 0, 1]);

  // The workshop, its aft skirt, and forward of it the ring of the instrument unit and the shroud's cone.
  scene.add("skirt", lathe(cam, along(-1.3), [[0, 2.3], [1.3, 3.3]], { cap: { tone: "tone1", rings: [{ r: 1.2 }] } }));
  scene.add("workshop", lathe(cam, along(0), [[0, 3.3], [17.4, 3.3]], { rings: [{ s: 4.6, line: "thin" }, { s: 9.6, line: "thin" }, 14.7, 15.6] }), { after: ["skirt"] });
  scene.add("shroud", lathe(cam, along(17.4), [[0, 3.3], [1.1, 1.6]]), { after: ["workshop"] });
  // Airlock module and docking adapter, ending in the port the Apollo craft uses.
  scene.add("adapter", lathe(cam, along(18.5), [[0, 1.55], [4.9, 1.55], [5.4, 0.8]], { rings: [{ s: 1.8, line: "thin" }, 3.4], cap: { rings: [{ r: 0.5 }] } }), { after: ["shroud"] });

  // The parasol: a sheet stood off the workshop's sunward side.
  {
    const q: [V3, V3, V3, V3] = [at(4.6, 3.7, -3.6), at(11.4, 3.7, -3.6), at(11.4, 3.7, 3.6), at(4.6, 3.7, 3.6)];
    scene.add("parasol", panel(cam, q, { front: "tone1", back: "tone1", outline: "thin", decor: [{ lines: rungs(q, 3), line: "faint" }, { lines: rungs([q[1], q[2], q[3], q[0]], 3), line: "faint" }] }));
  }
  // The workshop's one solar wing: a beam out from the forward end, three sections of panels hanging aft of it.
  {
    const side = dot(T, cam.V ?? [-0.577, 0.577, 0.577]) >= 0 ? 1 : -1;
    scene.add("beam", tube(cam, at(13.9, 0, side * 3.3), at(13.9, 0, side * 12.9), 0.28, thin));
    const q: [V3, V3, V3, V3] = [at(13.5, 0, side * 4.0), at(5.3, 0, side * 4.0), at(5.3, 0, side * 12.7), at(13.5, 0, side * 12.7)];
    scene.add("wing", panel(cam, q, { front: "tone2", back: "tone1", outline: "ink", thick: 0.08, decor: [{ lines: rungs(q, 3), line: "thin" }, { lines: rungs([q[1], q[2], q[3], q[0]], 6), line: "faint" }] }));
  }

  // The telescope mount on its truss over the docking adapter: a rack, the canister of telescopes looking at the
  // Sun, and four wings in an X.
  {
    const c = at(20.4, 5.0);
    scene.add("rack", box(cam, c, [SUN, A, T], [1.7, 1.75, 1.75]));
    scene.add("canister", lathe(cam, frame(add(c, mul(SUN, 1.7)), SUN, A), [[0, 1.3], [0.9, 1.3]], { cap: { tone: "tone1", rings: [{ r: 1.05 }, { r: 0.45, fill: "solid" }] } }), { after: ["rack"] });
    for (const [i, [a, t]] of ([[1, 1], [1, -1], [-1, 1], [-1, -1]] as const).entries()) {
      scene.add(`strut${i}`, tube(cam, at(20.4 + a * 1.6, 3.3, t * 1.6), at(a > 0 ? 21.6 : 17.9, a > 0 ? 1.5 : 2.6, t * (a > 0 ? 0.6 : 1.9)), 0.09, thin));
      const d = unit(add(mul(A, a), mul(T, t)));
      const w = cross(SUN, d);
      const p = (r: number, k: number): V3 => add(add(c, mul(SUN, 0.9)), add(mul(d, r), mul(w, k)));
      const q: [V3, V3, V3, V3] = [p(3.0, -1.3), p(3.0, 1.3), p(15.7, 1.3), p(15.7, -1.3)];
      scene.add(`atm-arm${i}`, tube(cam, p(2.5, 0), p(2.95, 0), 0.12, thin));
      scene.add(`atm-wing${i}`, panel(cam, q, { front: "tone2", back: "tone1", outline: "ink", thick: 0.06, decor: [{ lines: rungs([q[0], q[3], q[2], q[1]], 5), line: "thin" }, { lines: [[p(3.0, 0), p(15.7, 0)]], line: "faint" }] }));
    }
  }

  // The Apollo craft, one group painted over the rest so that the style can move it: its nose at the port.
  {
    const MOVES = { group: "skylab-csm" };
    const nose = at(PORT + STAND);
    const out = (s: number) => frame(add(nose, mul(A, s)), A, [0, 0, 1]);
    scene.add("csm-probe", lathe(cam, out(0), [[0, 0.42], [0.45, 0.5]], { outline: "thin" }), MOVES);
    scene.add("csm-cone", lathe(cam, out(0.45), [[0, 0.62], [2.75, 1.95], [3.0, 1.95]], { rings: [{ s: 2.75, line: "thin" }], patches: [-20, 20].map((deg) => ({ s0: 1.1, s1: 1.6, from: deg - 7, to: deg + 7, tone: "solid" as const })) }), { ...MOVES, after: ["csm-probe"] });
    scene.add("csm-service", lathe(cam, out(3.45), [[0, 1.95], [3.9, 1.95]], { rings: [0.5, { s: 3.5, line: "thin" }] }), { ...MOVES, after: ["csm-cone"] });
    scene.add("csm-bell", lathe(cam, out(7.35), [[0, 0.45], [0.9, 0.9], [2.3, 1.25]], { smooth: [1], crease: null }), { ...MOVES, after: ["csm-service"] });
  }
  return scene;
}

const PAD = 6;
const first = build(camera(45, 35.264, SCALE));
const [x0, y0, x1, y1] = first.extent();
const cam = camera(45, 35.264, SCALE);
cam.shift = [PAD - x0, PAD - y0];
const scene = build(cam);
const home = project(cam, [0, 0, 0]);
const move = (d: number): string => {
  const p = project(cam, mul(A, d));
  return `translate(${(p[0] - home[0]).toFixed(1)}px,${(p[1] - home[1]).toFixed(1)}px)`;
};
const CYCLE = 60;
const pct = (t: number): string => `${Math.round((t / CYCLE) * 10000) / 100}%`;
const far = move(FAR - STAND);
const docked = move(-STAND);
const STYLE = [
  `<style>`,
  `@media (prefers-reduced-motion:no-preference){`,
  `.skylab-csm{animation:skylab-dock ${CYCLE}s infinite,skylab-show ${CYCLE}s linear infinite}`,
  `@keyframes skylab-dock{0%{transform:${far};animation-timing-function:cubic-bezier(.15,.35,.35,1)}${pct(24)},${pct(38)}{transform:${docked};animation-timing-function:cubic-bezier(.45,0,.85,.65)}${pct(56)},to{transform:${far}}}`,
  `@keyframes skylab-show{0%{opacity:0}${pct(6)},${pct(50)}{opacity:1}${pct(56)},to{opacity:0}}`,
  `}`,
  `</style>`,
].join("\n");
const svg = scene
  .svg(x1 - x0 + 2 * PAD, y1 - y0 + 2 * PAD, args.includes("--names"))
  .replace(/(<svg[^>]*>\n)/, `$1<!-- Skylab, and an Apollo command and service module coming in to dock. Drawn by scripts/craft/skylab.ts: change the model there, not this file. -->\n${STYLE}\n`);
mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, svg);
console.log(`${OUT}\n${(svg.length / 1024).toFixed(1)} KB, ${(svg.match(/<path/g) ?? []).length} paths, viewBox ${(x1 - x0 + 2 * PAD).toFixed(0)} × ${(y1 - y0 + 2 * PAD).toFixed(0)}, ${scene.items.length} items`);
for (const note of new Set(scene.notes)) console.log("  " + note);
