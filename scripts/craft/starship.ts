#!/usr/bin/env bun
/**
 * Makes src/app/home/craft/starship.svg: a Starship upper stage in orbit, pushing Starlink satellites out of
 * the slot door in its payload bay. An ink drawing for Home, with one looping motion.
 *
 *   bun scripts/craft/starship.ts                    # writes the drawing
 *   bun scripts/craft/starship.ts --out x.svg        # a trial somewhere else (see the flags below)
 *
 * The model is in metres. x runs along the ship from the lower edge of the engine skirt (x = 0) to the nose;
 * the bare-steel (leeward) side faces +y and the tiled (windward) side −y. The ship stands on its tail in the
 * kit's standard view (scripts/craft/README.md), so the reader looks down on it from the nose side: the slot is
 * a level mouth in the hull and a satellite is a flat board sliding out of it, the way a drawer leaves a
 * cabinet. (Lying along the page, as the first version had it, the same boards read as doors standing on end.)
 * The engines are under the skirt, out of sight. Home leans the whole drawing (craft/index.ts, `rot`).
 *
 * Sizes (docs/handoff/craft-starship.md has the sources and how sure each one is): 9 m across; a cylinder of
 * 38.4 m and an ogive nose of 13.7 m; two aft flaps at the sides, two forward flaps hinged 70° round from the
 * leeward centreline; black tiles on the windward half, coming further round on the nose and covering its tip;
 * three sea-level and three vacuum engines; the payload door a slot 0.8 m tall and 108° of the hull round,
 * 3.7 m below the nose's base.
 *
 * The motion (CSS in the file's own <style>, inside prefers-reduced-motion: no-preference): a satellite, a
 * folded slab 6 m long, 2.5 m wide and a quarter of a metre thick, slides out of the slot long edge first and
 * drifts straight away from the leeward side at a steady speed; the next follows a while later. A few are in
 * flight at once and the farthest fades. Under this parallel projection the slide is an exact 2D translation.
 *
 * The file is three layers, which is what makes that work with no clipping. Seen from the nose side, anything
 * nearer the nose is nearer the reader, and every satellite sits at the slot's station. So: first the ship aft
 * of the slot's upper edge (with the dark slot on it), then the satellites, then the ship forward of the slot,
 * which hides the part of a satellite still inside the bay.
 *
 * Left out on purpose: lettering, the hexagons of the tiles, raceways and vents, the catch points, the docking
 * hardware of the latest ships, and the dispenser inside the bay.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { add, box, camera, dot, frame, lathe, marks, mul, panel, project, rad, ringPoint, Scene, XYZ, type Camera, type Part, type V2, type V3 } from "./ink";

const args = process.argv.slice(2);
const flag = (name: string, fallback: number): number => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? Number(args[i + 1]) : fallback;
};
const outFlag = args.indexOf("--out");
const OUT = outFlag >= 0 ? resolve(args[outFlag + 1]!) : resolve(import.meta.dirname, "../../src/app/home/craft/starship.svg");

/** Drawing units per metre: the drawing comes out about 1000 units wide, like the rest of the cast. */
const SCALE = flag("scale", 21);
/** How far the flaps are folded toward the leeward side from straight out, degrees. */
const FOLD = flag("fold", 0);
/** Satellites in flight at once, seconds between them, and the speed they leave at (m/s of drawing time). */
const SATS = flag("sats", 3);
const EVERY = flag("every", 14);
const SPEED = flag("speed", 0.62);
/** Where in its flight the first satellite stands in the still drawing, seconds. */
const STILL = flag("still", 9);
const CUT = flag("cut", 1);
const CONTOUR = flag("contour", 1);
const NAMES = args.includes("--names");

/**
 * The kit's standard view of a ship standing on its tail: the ship's x is the world's up, its leeward side (y)
 * the world's y, which runs down and to the left on the page.
 */
function shipCamera(scale: number): Camera {
  const w = camera(45, 35.264, scale);
  const m = (v: V3): V3 => [v[2], v[1], -v[0]];
  return { ...w, R: m(w.R), U: m(w.U), V: m(w.V), L: m(w.L) };
}

const X: V3 = [1, 0, 0];
const Y: V3 = [0, 1, 0];
const Z: V3 = [0, 0, 1];
const DEG = Math.PI / 180;

// ───────── the ship ─────────
const R = 4.5;
const CYL = 38.4;
const NOSE = 13.7;
/** The tangent ogive's radius of curvature. */
const RHO = (R * R + NOSE * NOSE) / (2 * R);
/** Hull radius at station x, and the slope of the skin there (tan of the angle between the skin and the axis). */
const radius = (x: number): number => (x <= CYL ? R : Math.max(0, Math.sqrt(RHO * RHO - (x - CYL) ** 2) - (RHO - R)));
const slope = (x: number): number => (x <= CYL ? 0 : (x - CYL) / Math.sqrt(RHO * RHO - (x - CYL) ** 2));
/** The slot: its aft and forward edges, and half the angle it takes up round the hull. */
const SLOT0 = 34.3;
const SLOT1 = 35.1;
const SLOT_HALF = 54;
/** The aft layer runs this far under the forward one, so that no hairline shows where they meet. */
const LAP = 0.5;
/** Angles round the hull, degrees: 0 is +z, and they run toward −y, so the leeward centreline is at −90. */
const AXIS = frame([0, 0, 0], X, Z);
const LEE = -90;
const on = (x: number, t: number, lift = 0): V3 => ringPoint(AXIS, x, radius(x) + lift, t * DEG);
const radial = (t: number): V3 => [0, -Math.sin(t * DEG), Math.cos(t * DEG)];

/** Half the angle of bare steel round the leeward centreline at station x: half the hull, less on the nose, none at the tip. */
function steel(x: number): number {
  if (x <= CYL) return 90;
  if (x <= 41.1) return 90 - (20 * (x - CYL)) / (41.1 - CYL);
  if (x <= 47.9) return 70;
  const k = (x - 47.9) / 1.5;
  return k >= 1 ? 0 : 70 * Math.sqrt(1 - k * k);
}

/** The tiles between two stations, as far as they show: filled strips on the hull's surface, each nearly convex. */
function tiles(cam: Camera, x0: number, x1: number, pieces: number): Part[] {
  const aV = dot(X, cam.V);
  const across = Math.hypot(dot(Y, cam.V), dot(Z, cam.V));
  const t0 = Math.atan2(-dot(Y, cam.V), dot(Z, cam.V)) / DEG;
  /** The angles between which the skin faces the reader at station x. */
  const shown = (x: number): [number, number] => {
    const c = Math.max(-1, Math.min(1, (-aV * slope(x)) / across));
    const half = Math.acos(c) / DEG;
    return [t0 - half, t0 + half];
  };
  const out: Part[] = [];
  const strip = (range: (x: number) => [number, number] | null) => {
    for (let i = 0; i < pieces; i++) {
      // Each piece runs a little into the next, so that no hairline shows between them.
      const a = x0 + ((x1 - x0) * i) / pieces;
      const b = Math.min(x1, x0 + ((x1 - x0) * (i + 1.08)) / pieces);
      const ra = range(a);
      const rb = range(b);
      if (!ra && !rb) continue;
      const [a0, a1] = ra ?? [rb![0], rb![0]];
      const [b0, b1] = rb ?? [ra![1], ra![1]];
      const arc = (x: number, from: number, to: number): V3[] => Array.from({ length: 6 }, (_, k) => on(x, from + ((to - from) * k) / 5, 0.004));
      out.push(marks(cam, [{ lines: [[...arc(a, a0, a1), ...arc(b, b1, b0)]], fill: "solid", line: "ink", close: true }]));
    }
  };
  // Above the steel (toward the top of the page), and near the tip below it too.
  strip((x) => {
    const [lo, hi] = shown(x);
    const from = Math.max(lo, LEE + steel(x));
    return from < hi ? [from, hi] : null;
  });
  strip((x) => {
    const [lo, hi] = shown(x);
    const to = Math.min(hi, LEE - steel(x));
    return to > lo + 0.5 ? [lo, to] : null;
  });
  return out;
}

/** A flap as a flat plate: `shape` is [station, distance from the axis] pairs, in the plane through the axis at angle t. */
const flap = (cam: Camera, t: number, shape: V2[], lean = 0): Part => {
  // Leaning toward the leeward side turns the plate about the axis; the root stays on the hull.
  const dir = radial(t + (Math.sin((t - LEE) * DEG) > 0 ? -lean : lean));
  const hinge = radial(t);
  const corners = shape.map(([x, d]): V3 => {
    const r = radius(x);
    return d <= r + 1e-6 ? add([x, 0, 0], mul(hinge, d)) : add(add([x, 0, 0], mul(hinge, Math.min(r, R))), mul(dir, d - Math.min(r, R)));
  });
  return panel(cam, corners, { ghost: true, thick: 0.2 });
};

/** Everything forward of the slot: it hides whatever of a satellite is still inside the bay. */
function buildForward(cam: Camera): Scene {
  const scene = new Scene(cam);
  scene.cut = CUT > 0;
  scene.contour = CONTOUR > 0;
  const from = SLOT1;
  const profile: Array<[number, number]> = [[from, R], [CYL, R]];
  for (let i = 1; i <= 11; i++) profile.push([CYL + (i * 13.0) / 11, radius(CYL + (i * 13.0) / 11)]);
  profile.push([CYL + 13.4, 0]);

  scene.add("hull", [
    lathe(cam, AXIS, profile, { ghost: true, smooth: profile.map((_, i) => i).slice(1), rings: [{ s: CYL, line: "faint" }] }),
    ...tiles(cam, from, CYL, 1),
    ...tiles(cam, CYL, CYL + 13.3, 9),
  ]);

  // Forward flaps: root from 2.7 to 10 m above the nose's base, outer edge 7.6 m from the axis.
  const shape: V2[] = [[41.1, radius(41.1)], [43.5, radius(43.5)], [46, radius(46)], [48.4, radius(48.4)], [42.6, 7.6], [40.4, 7.6]];
  scene.add("flap-upper", flap(cam, LEE + 70, shape, FOLD * 0.5), { after: ["hull"] });
  scene.add("flap-lower", flap(cam, LEE - 70, shape, FOLD * 0.5), { before: ["hull"] });
  return scene;
}

/** The slot: a dark opening with rounded ends. */
function slotOutline(): V3[] {
  const slot: V3[] = [];
  const mid = (SLOT0 + SLOT1) / 2;
  const h = (SLOT1 - SLOT0) / 2;
  const endAngle = (h / R) / DEG;
  const top = LEE + SLOT_HALF - endAngle;
  for (let k = 0; k <= 8; k++) {
    const a = Math.PI * (k / 8);
    slot.push(on(mid - h * Math.cos(a), top + endAngle * Math.sin(a), 0.006));
  }
  const bottom = LEE - SLOT_HALF + endAngle;
  for (let k = 0; k <= 8; k++) {
    const a = Math.PI * (k / 8);
    slot.push(on(mid + h * Math.cos(a), bottom - endAngle * Math.sin(a), 0.006));
  }
  // Between the two ends the edges follow the hull round.
  const edge = (x: number, t0: number, t1: number): V3[] => Array.from({ length: 13 }, (_, k) => on(x, t0 + ((t1 - t0) * (k + 1)) / 14, 0.006));
  return [...slot.slice(0, 9), ...edge(SLOT1, top, bottom), ...slot.slice(9), ...edge(SLOT0, bottom, top)];
}

/** Everything aft of the slot's upper edge, and the slot itself: the satellites are drawn over it. */
function buildAft(cam: Camera): Scene {
  const scene = new Scene(cam);
  scene.cut = CUT > 0;
  scene.contour = CONTOUR > 0;
  scene.add("hull", [
    lathe(cam, AXIS, [[0, R], [SLOT1 + LAP, R]], {
      ghost: true,
      rings: [{ s: 7.3, line: "faint" }, { s: 20.2, line: "faint" }, { s: 32.9, line: "faint" }],
    }),
    ...tiles(cam, 0, SLOT1 + LAP, 1),
    marks(cam, [{ n: Y, lines: [slotOutline()], fill: "solid", line: "thin", close: true }]),
  ]);

  // Aft flaps: root 13.5 m along the hull, outer edge 7.4 m long and 3.6 m out, the forward edge raked.
  const shape: V2[] = [[1, R - 0.1], [14.5, R - 0.1], [8.4, R + 3.6], [1, R + 3.6]];
  scene.add("flap-upper", flap(cam, LEE + 90, shape, FOLD), { after: ["hull"] });
  scene.add("flap-lower", flap(cam, LEE - 90, shape, FOLD), { before: ["hull"] });
  return scene;
}

/**
 * One satellite, folded, where it starts: wholly inside the bay, its leading edge just short of the skin.
 * A flat bus with the folded solar array lying on it, which is all the detail a board this size will carry.
 */
const SAT = { long: 6.0, wide: 2.5, thick: 0.26 };
const LEAD = 2.6;
function buildSatellite(cam: Camera): Scene {
  const scene = new Scene(cam);
  scene.cut = CUT > 0;
  scene.contour = CONTOUR > 0;
  const x = (SLOT0 + SLOT1) / 2;
  const hw = SAT.wide / 2;
  const hl = SAT.long / 2;
  const c: V3 = [x, LEAD - hw, 0];
  const top = (y: number, z: number): V3 => [x + SAT.thick / 2 + 0.004, c[1] + y, z];
  scene.add(
    "sat",
    box(cam, c, XYZ, [SAT.thick / 2, hw, hl], {
      decor: [
        // The folded array: a panel set in from the edges, leaving the bus's rim, and its one fold.
        { n: X, lines: [[top(-hw + 0.3, -hl + 0.3), top(hw - 0.55, -hl + 0.3), top(hw - 0.55, hl - 0.3), top(-hw + 0.3, hl - 0.3)]], line: "faint", close: true },
        { n: X, lines: [[top(-hw + 0.3, 0), top(hw - 0.55, 0)]], line: "faint" },
      ],
    }),
  );
  return scene;
}

// ───────── one satellite's flight ─────────
/** It gathers speed from rest for RAMP seconds, then keeps it: nothing brakes it. */
const RAMP = 3;
const CYCLE = SATS * EVERY;
const travelled = (t: number): number => (t < RAMP ? (SPEED * t * t) / (2 * RAMP) : SPEED * (t - RAMP / 2));
const FAR = travelled(CYCLE);

function draw(): { svg: string; note: string; notes: string[] } {
  const build = (cam: Camera) => ({ forward: buildForward(cam), aft: buildAft(cam), sat: buildSatellite(cam) });
  /** The slide on the page, in drawing units, that carries a satellite `d` metres out from the leeward side. */
  const slide = (cam: Camera, d: number): V2 => {
    const a = project(cam, [0, 0, 0]);
    const b = project(cam, [0, d, 0]);
    return [b[0] - a[0], b[1] - a[1]];
  };

  // Once to find the extent of everything, wherever the satellites go; then again with the viewBox starting at 0 0.
  const cam0 = shipCamera(SCALE);
  const first = build(cam0);
  const ext: [number, number, number, number] = first.forward.extent();
  const grow = (e: [number, number, number, number], by: V2 = [0, 0]) => {
    ext[0] = Math.min(ext[0], e[0] + by[0]);
    ext[1] = Math.min(ext[1], e[1] + by[1]);
    ext[2] = Math.max(ext[2], e[2] + by[0]);
    ext[3] = Math.max(ext[3], e[3] + by[1]);
  };
  grow(first.aft.extent());
  grow(first.sat.extent(), slide(cam0, FAR));
  const PAD = 6;
  const cam = shipCamera(SCALE);
  cam.shift = [PAD - ext[0], PAD - ext[1]];
  const { forward, aft, sat } = build(cam);
  const W = ext[2] - ext[0] + 2 * PAD;
  const H = ext[3] - ext[1] + 2 * PAD;
  const inner = (scene: Scene): string => scene.svg(W, H, NAMES).replace(/^<svg[^>]*>\n/, "").replace(/\n<\/svg>\n$/, "");

  const n1 = (v: number): string => String(Math.round(v * 10) / 10);
  const px = (v: V2): string => `translate(${n1(v[0])}px,${n1(v[1])}px)`;
  const pct = (t: number): string => `${Math.round((t / CYCLE) * 10000) / 100}%`;
  const css = [
    `@media (prefers-reduced-motion:no-preference){`,
    `.starship-sat{animation:starship-out ${CYCLE}s linear infinite,starship-fade ${CYCLE}s linear infinite}`,
    ...Array.from({ length: SATS }, (_, i) => `.starship-sat${i}{animation-delay:${n1(-(STILL + i * EVERY))}s}`),
    // Steady acceleration from rest, handing over to a straight line without a jerk.
    `@keyframes starship-out{0%{transform:translate(0,0);animation-timing-function:cubic-bezier(.33,0,.67,.33)}${pct(RAMP)}{transform:${px(slide(cam, travelled(RAMP)))}}to{transform:${px(slide(cam, FAR))}}}`,
    `@keyframes starship-fade{0%,82%{opacity:1}to{opacity:0}}`,
    `}`,
  ].join("\n");

  const body = inner(sat);
  const satellites = Array.from({ length: SATS }, (_, i) => {
    // With motion off each stands where it is at one moment of the loop. (A CSS animation of `transform` overrides this attribute while it runs.)
    const at = slide(cam, travelled(STILL + i * EVERY));
    return `<g class="starship-sat starship-sat${i}" transform="translate(${n1(at[0])} ${n1(at[1])})">\n${body}\n</g>`;
  });
  const svg = [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n1(W)} ${n1(H)}">`,
    `<!-- A Starship upper stage releasing Starlink satellites. Drawn by scripts/craft/starship.ts: change the model there, not this file. -->`,
    `<style>\n${css}\n</style>`,
    inner(aft),
    // The nearest to the ship first: one further out is nearer the reader, and is painted over it.
    ...satellites,
    inner(forward),
    `</svg>`,
    "",
  ].join("\n");
  return { svg, note: `viewBox ${W.toFixed(0)} × ${H.toFixed(0)}, ${forward.items.length} + ${aft.items.length} + ${SATS} items, satellites travel ${FAR.toFixed(1)} m`, notes: [...forward.notes, ...aft.notes, ...sat.notes] };
}

const { svg, note, notes } = draw();
mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, svg);
console.log(`${OUT}\n${(svg.length / 1024).toFixed(1)} KB, ${(svg.match(/<path/g) ?? []).length} paths, ${note}`);
for (const line of new Set(notes)) console.log("  " + line);
