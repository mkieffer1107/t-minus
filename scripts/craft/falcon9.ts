#!/usr/bin/env bun
/**
 * Makes src/app/home/craft/falcon9.svg: a Falcon 9 second stage in space, the two halves of its payload fairing
 * coming away from the satellite it carries. An ink drawing for Home, with one looping motion.
 *
 *   bun scripts/craft/falcon9.ts                 # writes the drawing
 *   bun scripts/craft/falcon9.ts --out x.svg     # a trial somewhere else
 *
 * Metres. `s` runs along the stage's axis from the base of the fairing toward the nose. Sizes: stage 3.66 m
 * across; fairing 5.2 m across and 13.1 m tall, a cylinder under an ogive, splitting along its length into two
 * halves; vacuum engine bell about 2.6 m across at its exit. The satellite is a generic one (a box bus, two
 * folded solar panels, a dish): no particular payload.
 *
 * The motion (CSS in the file's own <style>, inside prefers-reduced-motion: no-preference): the halves start
 * shut, part sideways and fall a little behind as they go, fade, and the loop begins again. Each is a straight
 * line in space, so an exact 2D translation. The still drawing shows them just parted.
 *
 * Left out on purpose: lettering, the grid of the fairing's inner acoustic panels, thrusters, raceways.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { add, box, camera, cross, dot, frame, lathe, mul, panel, poly, project, rad, Scene, sub, unit, type Camera, type Decor, type Tone, type V3 } from "./ink";
import { merged } from "./orbiter";

const args = process.argv.slice(2);
const flag = (name: string, fallback: number): number => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? Number(args[i + 1]) : fallback;
};
const outFlag = args.indexOf("--out");
const OUT = outFlag >= 0 ? resolve(args[outFlag + 1]!) : resolve(import.meta.dirname, "../../src/app/home/craft/falcon9.svg");
const SCALE = flag("scale", 30);
/** How far each half stands off in the still drawing, and how far it goes in the motion, metres. */
const GAP = flag("gap", 1.7);
const FAR = flag("far", 11);
const NAMES = args.includes("--names");

/** The stage's axis (nose up and to the right of the page), and the direction the halves part along. */
const A = unit([0, -0.62, 1]);
const VIEW: V3 = [-0.577, 0.577, 0.577];
const SIDE = unit(cross(A, VIEW));
const TOWARD = unit(sub(VIEW, mul(A, dot(VIEW, A))));
const N = unit(add(mul(SIDE, Math.cos(rad(32))), mul(TOWARD, Math.sin(rad(32)))));
const M = cross(A, N);
const at = (s: number): V3 => mul(A, s);
const around = (s: number, r: number, phi: number): V3 => add(at(s), add(mul(N, r * Math.cos(phi)), mul(M, r * Math.sin(phi))));

/** The fairing's outline: radius against height above its base. */
const OGIVE = (s: number): number => 2.6 * Math.sqrt(Math.max(0, 1 - ((s - 6.7) / 6.6) ** 2.3));
const SHELL: Array<[number, number]> = [[0, 1.86], [1.5, 2.6], [6.7, 2.6], ...Array.from({ length: 12 }, (_, i): [number, number] => [6.7 + ((i + 1) / 12) * 6.4, OGIVE(6.7 + ((i + 1) / 12) * 6.4)])];

function stage(cam: Camera): Scene {
  const scene = new Scene(cam);
  scene.sliver = 0.03;
  scene.cut = true;
  scene.contour = true;
  const up = frame([0, 0, 0], A, [0, 0, 1]);
  const down = frame(at(-11.6), mul(A, -1), [0, 0, 1]);
  scene.add("tank", lathe(cam, frame(at(-11.6), A, [0, 0, 1]), [[0, 1.83], [11.6, 1.83]], { rings: [{ s: 0.5, line: "thin" }, 4.3, { s: 8.1, line: "thin" }, 11.1] }));
  scene.add("bell", lathe(cam, down, [[0, 0.32], [0.7, 0.72], [1.7, 1.08], [2.9, 1.3]], { smooth: [1, 2], crease: null, rings: [0.7] }), { before: ["tank"] });
  // Payload adapter, and the satellite on it.
  scene.add("adapter", lathe(cam, up, [[0, 1.83], [0.25, 1.83], [1.3, 0.8]], {}), { after: ["tank"] });
  const sat = at(4.2);
  scene.add("bus", box(cam, sat, [A, N, M], [2.9, 1.05, 1.05]), { after: ["adapter"] });
  for (const k of [-1, 1]) {
    const c = add(sat, mul(M, k * 1.22));
    const q: [V3, V3, V3, V3] = [add(c, add(mul(A, -2.6), mul(N, -0.95))), add(c, add(mul(A, 2.6), mul(N, -0.95))), add(c, add(mul(A, 2.6), mul(N, 0.95))), add(c, add(mul(A, -2.6), mul(N, 0.95)))];
    scene.add(`fold${k}`, panel(cam, q, { front: "tone2", back: "tone2", outline: "thin", thick: 0.1, decor: [{ lines: [[add(c, mul(N, -0.95)), add(c, mul(N, 0.95))], [add(c, add(mul(A, -1.3), mul(N, -0.95))), add(c, add(mul(A, -1.3), mul(N, 0.95)))], [add(c, add(mul(A, 1.3), mul(N, -0.95))), add(c, add(mul(A, 1.3), mul(N, 0.95)))]], line: "faint" }] }));
  }
  scene.add("dish", lathe(cam, frame(at(7.2), A, [0, 0, 1]), [[0, 0.25], [0.45, 0.95]], { outline: "thin", crease: null }), { after: ["bus"] });
  return scene;
}

/** One half of the fairing (side +1 or −1 along N), moved `off` metres out along its side. */
function half(cam: Camera, side: 1 | -1, off: number): Scene {
  const scene = new Scene(cam);
  scene.sliver = 0.03;
  const STEPS = 30;
  const shift = mul(N, side * off);
  const phi = (i: number) => (side > 0 ? -Math.PI / 2 : Math.PI / 2) + (i / STEPS) * Math.PI;
  const verts = SHELL.flatMap(([s, r]) => Array.from({ length: STEPS + 1 }, (_, i) => add(around(s, r, phi(i)), shift)));
  const K = SHELL.length;
  const W = STEPS + 1;
  const faces: number[][] = [];
  for (let k = 0; k < K - 1; k++) for (let i = 0; i < STEPS; i++) faces.push([k * W + i, k * W + i + 1, (k + 1) * W + i + 1, (k + 1) * W + i]);
  const cutFace = faces.length;
  faces.push([...SHELL.map((_, k) => k * W), ...SHELL.map((_, k) => (K - 1 - k) * W + STEPS)]);
  faces.push(Array.from({ length: W }, (_, i) => i), Array.from({ length: W }, (_, i) => (K - 1) * W + i));
  // The open side shows the shell's edge and its dark inside.
  const inner = (sign: number) => SHELL.map(([s, r]) => add(add(at(s), mul(M, sign * Math.max(0.05, r - 0.22))), shift));
  const decor: Decor[] = [{ n: mul(N, -side), lines: [[...inner(-1), ...inner(1).reverse()]], fill: "tone2", line: "thin", close: true }];
  const tone = (n: V3, face: number): Tone => {
    if (face === cutFace) return "paper";
    if (face > cutFace) return dot(n, cam.L) >= 0.3 ? "paper" : "tone1";
    // By the way the skin faces round the axis only, so that the tones run in clean bands from base to tip
    // (shaded facet by facet, the ogive's bands come out stepped).
    const mid = phi((face % STEPS) + 0.5);
    const l = dot(add(mul(N, Math.cos(mid)), mul(M, Math.sin(mid))), cam.L);
    return l >= 0.3 ? "paper" : l >= -0.22 ? "tone1" : "tone2";
  };
  scene.add(`half${side}`, merged(poly(cam, verts, faces, { crease: null, tone, decor })));
  return scene;
}

const T = { shut: 4, gone: 28, back: 33, cycle: 40 };

function draw(): { svg: string; note: string; notes: string[] } {
  const build = (cam: Camera) => ({ body: stage(cam), near: half(cam, 1, GAP), far: half(cam, -1, GAP) });
  const first = build(camera(45, 35.264, SCALE));
  const ext = first.body.extent();
  for (const e of [first.near.extent(), first.far.extent()]) {
    ext[0] = Math.min(ext[0], e[0]);
    ext[1] = Math.min(ext[1], e[1]);
    ext[2] = Math.max(ext[2], e[2]);
    ext[3] = Math.max(ext[3], e[3]);
  }
  const PAD = 6;
  const cam = camera(45, 35.264, SCALE);
  cam.shift = [PAD - ext[0], PAD - ext[1]];
  const { body, near, far } = build(cam);
  const W = ext[2] - ext[0] + 2 * PAD;
  const H = ext[3] - ext[1] + 2 * PAD;
  const inner = (scene: Scene): string => scene.svg(W, H, NAMES).replace(/^<svg[^>]*>\n/, "").replace(/\n<\/svg>\n$/, "");
  const home = project(cam, [0, 0, 0]);
  const move = (v: V3): string => {
    const p = project(cam, v);
    return `translate(${(p[0] - home[0]).toFixed(1)}px,${(p[1] - home[1]).toFixed(1)}px)`;
  };
  const pct = (t: number): string => `${Math.round((t / T.cycle) * 10000) / 100}%`;
  const go = (name: string, side: number) => {
    const shut = move(mul(N, -side * GAP));
    const out = move(add(mul(N, side * (FAR - GAP)), mul(A, -5)));
    return `@keyframes ${name}{0%,${pct(T.shut)}{transform:${shut};animation-timing-function:cubic-bezier(.3,0,.7,.6)}${pct(T.gone)}{transform:${out};animation-timing-function:step-end}${pct(T.back)},to{transform:${shut}}}`;
  };
  const css = [
    `@media (prefers-reduced-motion:no-preference){`,
    `.falcon9-near{animation:falcon9-near ${T.cycle}s infinite,falcon9-fade ${T.cycle}s linear infinite}`,
    `.falcon9-far{animation:falcon9-far ${T.cycle}s infinite,falcon9-fade ${T.cycle}s linear infinite}`,
    go("falcon9-near", 1),
    go("falcon9-far", -1),
    `@keyframes falcon9-fade{0%,${pct(T.gone - 7)}{opacity:1}${pct(T.gone)},${pct(T.back)}{opacity:0}to{opacity:1}}`,
    `}`,
  ].join("\n");
  const svg = [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W.toFixed(1)} ${H.toFixed(1)}">`,
    `<!-- A Falcon 9 second stage shedding its payload fairing. Drawn by scripts/craft/falcon9.ts: change the model there, not this file. -->`,
    `<style>\n${css}\n</style>`,
    `<g class="falcon9-far">\n${inner(far)}\n</g>`,
    inner(body),
    `<g class="falcon9-near">\n${inner(near)}\n</g>`,
    `</svg>`,
    "",
  ].join("\n");
  return { svg, note: `viewBox ${W.toFixed(0)} × ${H.toFixed(0)}`, notes: [...body.notes, ...near.notes, ...far.notes] };
}

const { svg, note, notes } = draw();
mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, svg);
console.log(`${OUT}\n${(svg.length / 1024).toFixed(1)} KB, ${(svg.match(/<path/g) ?? []).length} paths, ${note}`);
for (const line of new Set(notes)) console.log("  " + line);
