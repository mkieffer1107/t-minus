/**
 * The launch vehicle on its transporter, as two prebuilt isometric drawings (looking at the engines,
 * looking at the nose). World units are metres: x runs along the vehicle from the nozzle exits (0)
 * to the tip of the fairing (70), y across the hangar floor, z up. Every item carries the part it
 * belongs to (for selecting), the assembly it moves with (for pulling apart) and whether it is on
 * the near half of the skin (for opening the vehicle up). Items come out in painter's order.
 */
import { G, TUBE, boxCorners, cylinder, dotsSvg, fadedSvg, fitProjection, insetPlan, iso, lineSvg, pathOf, planOutline, segment, slabOf, solidSvg, topTicks, type Flat, type LineTone, type Plan, type Point3, type Projection, type SolidPaths, type Tone } from "../lib/iso";
import type { PartId } from "./_anatomy-data";
import { DEG, TAU, arcOn, arcsIn, at, boxFaces, circleOn, cone, cyl, dome, dotsOn, facesPaths, flatPaths, fullWindow, fvOf, patch, prismFaces, ribsOn, rimOf, sectionOf, toneOf, turned, viewOf, type FV, type Face, type Frame, type Lv, type View } from "./_anatomy-kit";

export const WIDTH = 760;
export const HEIGHT = 414;

/** Assemblies the vehicle comes apart into, and what rides with each. */
export type Asm = "" | "s1" | "inter" | "s2" | "payload" | "fair" | "fairP" | "fairM";
export type SpringId = "s1" | "inter" | "s2" | "payload" | "fair";

/** How far each assembly travels when the vehicle is pulled apart: metres along the axis and across it. */
export const TRAVEL: Record<Exclude<Asm, "">, [number, number]> = {
  s1: [-3.2, 0],
  inter: [-0.8, 0],
  s2: [4.6, 0],
  payload: [6.2, 0],
  fair: [8.6, 0],
  fairP: [8.6, 2],
  fairM: [8.6, -2],
};
export const SPRING_OF: Record<Exclude<Asm, "">, SpringId> = { s1: "s1", inter: "inter", s2: "s2", payload: "payload", fair: "fair", fairP: "fair", fairM: "fair" };
/** The order the assemblies leave in: whatever encloses another goes first. Closing runs it backwards. */
export const STAGGER: SpringId[] = ["fair", "payload", "s2", "s1", "inter"];

export interface Item {
  svg: string;
  asm: Asm;
  part: PartId | "";
  /** On the near half of the skin: taken off when the vehicle is opened up. */
  near?: boolean;
  /** A fitting on the near skin (a leg, a fin) that is shown again while its part is selected. */
  keep?: boolean;
  /** Carbon composite or thermal protection, not bare or painted metal: drawn a tone deeper. */
  carbon?: boolean;
}

// ───────────────────────────── the vehicle, in metres ─────────────────────────────

const ZC = 4.1; // height of the axis above the floor
const R = 1.83; // 3.66 m tanks
const RF = 2.6; // 5.2 m fairing
const WALL = 0.14; // drawn skin thickness (the real wall is a few millimetres)
const X = {
  shield: 1.55, // base heat shield: the nozzles stick out aft of it
  rp1: 4.6, // aft dome ring of the kerosene tank
  common: 18.4, // common dome ring
  s1Top: 40.4, // forward dome ring, where the interstage begins
  sep: 47.7, // stage separation plane
  s2Common: 51.3,
  s2Dome: 55.6,
  s2Top: 56.6,
  fairBase: 56.9,
  fairBarrel: 58.5,
  ogive: 64.87,
  nose: 70,
};
const DOME = 1; // depth of every tank dome
const BELL = { length: 1.6, exit: 0.46, throat: 0.13 };
const VAC = { exit: 43.1, throat: 45.7, rExit: 1.5, rThroat: 0.17 };
const ENGINE_RING = 1.22;

const AXIS: Frame = { o: [0, 0, ZC], a: [1, 0, 0], u: [0, 1, 0], v: [0, 0, 1] };
const along = (y: number, z: number): Frame => ({ o: [0, y, z], a: [1, 0, 0], u: [0, 1, 0], v: [0, 0, 1] });
const upright = (x: number, y: number): Frame => ({ o: [x, y, 0], a: [0, 0, 1], u: [1, 0, 0], v: [0, 1, 0] });

const bellRadius = (d: number, length: number, exit: number, throat: number) => throat + (exit - throat) * (1 - Math.pow(Math.max(0, d) / length, 1.6));
const bellSlope = (d: number, length: number, exit: number, throat: number) => (-(exit - throat) * 1.6 * Math.pow(Math.max(0, d) / length, 0.6)) / length;

/** The fairing: boat tail, barrel, ogive and a rounded cap, as one profile. */
function fairingLevels(): Lv[] {
  const tail = (RF - R) / (X.fairBarrel - X.fairBase);
  const virtual = 5.4;
  const rho = (RF * RF + virtual * virtual) / (2 * RF);
  const ogive = (d: number) => Math.sqrt(rho * rho - d * d) + RF - rho;
  const ogiveSlope = (d: number) => -d / Math.sqrt(rho * rho - d * d);
  const join = 4.9;
  const rJoin = ogive(join);
  const gJoin = ogiveSlope(join);
  const cap = rJoin * Math.hypot(1, gJoin);
  const centre = join + cap * (gJoin / Math.hypot(1, gJoin));
  const start = Math.atan2(rJoin, join - centre);
  const levels: Lv[] = [
    [X.fairBase, R, tail],
    [X.fairBarrel, RF, tail],
    [X.fairBarrel, RF, 0],
  ];
  for (let index = 0; index <= 16; index++) {
    const d = (join * index) / 16;
    levels.push([X.ogive + d, ogive(d), ogiveSlope(d)]);
  }
  for (let index = 1; index <= 6; index++) {
    const t = start * (1 - index / 6);
    levels.push([X.ogive + centre + cap * Math.cos(t), index === 6 ? 0 : cap * Math.sin(t), index === 6 ? -1e4 : -1 / Math.tan(t)]);
  }
  return levels;
}

const inset = (levels: Lv[], by: number): Lv[] =>
  levels.map(([s, r, g]) => {
    const n = Math.hypot(1, g);
    return [s + (by * g) / n, Math.max(0, r - by / n), g] as Lv;
  });

/** A pressure bottle: a cylinder with round ends, along x. */
function capsule(x0: number, x1: number, r: number, steps = 5): Lv[] {
  const levels: Lv[] = [];
  for (let index = 0; index <= steps; index++) {
    const t = (Math.PI / 2) * (1 - index / steps);
    levels.push([x0 + r - r * Math.sin(t), index === 0 ? 0 : r * Math.cos(t), index === 0 ? 1e4 : Math.tan(t)]);
  }
  for (let index = 0; index <= steps; index++) {
    const t = (Math.PI / 2) * (index / steps);
    levels.push([x1 - r + r * Math.sin(t), index === steps ? 0 : r * Math.cos(t), index === steps ? -1e4 : -Math.tan(t)]);
  }
  return levels;
}

// ───────────────────────────── the floor and the transporter ─────────────────────────────

const FLOOR: Plan = { x: -6, y: -5.2, w: 87.5, d: 10.4, r: 0.6 };
const BEAM_Y = 2.3;
const BEAM_W = 0.4;
const BEAM_Z = [0.62, 1.08] as const;
const DECK_Z = 1.12;

interface Cart {
  x: number;
  asm: Exclude<Asm, "">;
  kind: "saddle" | "narrow" | "ring" | "fairing";
}
const CARTS: Cart[] = [
  { x: 2.9, asm: "s1", kind: "narrow" },
  { x: 20, asm: "s1", kind: "saddle" },
  { x: 38.6, asm: "s1", kind: "saddle" },
  { x: 43.2, asm: "inter", kind: "saddle" },
  { x: 49.4, asm: "s2", kind: "saddle" },
  { x: 54.9, asm: "s2", kind: "saddle" },
  { x: 56.75, asm: "payload", kind: "ring" },
  { x: 59.9, asm: "fair", kind: "fairing" },
  { x: 63.7, asm: "fair", kind: "fairing" },
];

/** Carbon parts take their five face tones from the figure's deeper set (defined on the figure's wrapper). */
const CARBON = ["top", "shade-3", "shade-2", "shade-1", "shade-0"].map((name, index) => `--anatomy-${name}:var(--rk-carbon-${4 - index})`).join(";");

// ───────────────────────────── painter's order ─────────────────────────────

/**
 * The order is a small tree. A `seq` lists things from the engines to the nose, none reaching past
 * the next along the axis, so whichever end is nearer the viewer is painted last. A `wrap` is a shell
 * round its contents: what lies behind them, the contents, what lies in front. A `depth` group holds
 * things side by side at one station, sorted by distance from the viewer.
 */
type Node = Item | { seq: Node[] } | { wrap: [Node[], Node[], Node[]] } | { depth: Array<{ at: Point3; node: Node }> } | null | undefined | false;

function flatten(view: View, node: Node, out: Item[]) {
  if (!node) return;
  if ("svg" in node) {
    if (node.svg) out.push(node);
    return;
  }
  const aftNear = view.V[0] < 0;
  if ("seq" in node) {
    for (const child of aftNear ? [...node.seq].reverse() : node.seq) flatten(view, child, out);
    return;
  }
  if ("wrap" in node) {
    for (const child of node.wrap[0]) flatten(view, child, out);
    flatten(view, { seq: node.wrap[1] }, out);
    for (const child of node.wrap[2]) flatten(view, child, out);
    return;
  }
  for (const { node: child } of [...node.depth].sort((p, q) => G.dot3(p.at, view.V) - G.dot3(q.at, view.V))) flatten(view, child, out);
}

// ───────────────────────────── one view ─────────────────────────────

export interface Built {
  id: View["id"];
  /** The whole drawing as SVG markup, in painter's order. */
  svg: string;
  /** Screen vector of one metre along x and along y. */
  ex: Flat;
  ey: Flat;
  items: number;
}

function build(view: View): Built {
  const P = view.P;
  const ax = fvOf(view, AXIS);
  const sign = view.V[1] > 0 ? 1 : -1;
  const aftNear = view.V[0] < 0;
  const NEAR: [number, number] = sign > 0 ? [-90 * DEG, 90 * DEG] : [90 * DEG, 270 * DEG];
  const FAR: [number, number] = sign > 0 ? [90 * DEG, 270 * DEG] : [-90 * DEG, 90 * DEG];
  const TOP = 90 * DEG;
  const BOTTOM = -90 * DEG;
  /** Mirror an angle given for the engines view into this view, so "far side, up" stays far side, up. */
  const side = (deg: number) => (sign > 0 ? deg : 180 - deg) * DEG;
  const isNear = (angle: number) => Math.cos(angle) * sign > 0;
  const S = (paths: SolidPaths, tone: Tone = "hi", inner = "", crease: Tone | "none" = "faint") => solidSvg(paths, { tone, inner, crease });
  const Ln = (d: string, tone: LineTone = "lo", free?: boolean) => lineSvg(d, { tone, free });
  /** A cut face: only there while the near half of the skin is off (the live figure shows and hides `data-cut`). */
  const cutFace = (d: string) => (d ? `<path class="iso-line" data-cut="" data-tone="hi" style="fill:var(--rk-cut)" d="${d}"/>` : "");
  const seg = (a: Point3, b: Point3) => segment(a, b, P);
  const pt = (s: number, r: number, angle: number): Point3 => [s, r * Math.cos(angle), ZC + r * Math.sin(angle)];
  const it = (svg: string, asm: Asm, part: PartId | "" = "", flags: { near?: boolean; keep?: boolean; carbon?: boolean } = {}): Item => ({ svg, asm, part, ...flags });
  const halfAsm = (near: boolean): Asm => ((near ? sign > 0 : sign < 0) ? "fairP" : "fairM");
  /** A round service port on the skin: a bolted plate with a coupling in the middle. */
  const port = (s: number, deg: number, size: number, r = R) => {
    const angle = side(deg);
    const on = (q: number, k: number, n: number) => at(ax, s + q * Math.cos((k / n) * TAU), r, angle + (q * Math.sin((k / n) * TAU)) / r);
    const ring = (q: number) => pathOf(Array.from({ length: 16 }, (_, k) => on(q, k, 16)), true);
    return Ln(ring(size) + ring(size * 0.45), "lo") + dotsSvg(Array.from({ length: 6 }, (_, k) => on(size * 0.74, k, 6)), { size: 0.28 });
  };

  // ── shells: a tank barrel, the interstage, the fairing ──
  interface ShellOptions {
    levels: Lv[];
    part: PartId;
    asm: Asm | "halves";
    thick?: number;
    /** Stations of weld seams on the outside. */
    seams?: number[];
    /** Stations of ring frames or baffles on the inside. */
    frames?: number[];
    /** Stringers on the inside: how many round the full circle, and between which stations. */
    stringers?: number;
    stringerSpan?: [number, number];
    /** An end that is open when the vehicle is apart: its end face and the inside seen through it. */
    openFirst?: boolean;
    openLast?: boolean;
    /** The line where the two halves meet. */
    split?: LineTone;
    /** More line work on the near skin and on the far strip, under their outlines. */
    onNear?: string;
    onStrip?: string;
    onInner?: string;
    carbon?: boolean;
  }
  function shell(o: ShellOptions): { back: Item[]; front: Item[] } {
    const thick = o.thick ?? WALL;
    const farAsm = o.asm === "halves" ? halfAsm(false) : o.asm;
    const nearAsm = o.asm === "halves" ? halfAsm(true) : o.asm;
    const inner = inset(o.levels, thick);
    const first = o.levels[0]!;
    const last = o.levels[o.levels.length - 1]!;
    const firstSeen = aftNear;
    // the fairing really is two halves, so its split faces are always there; a tank's cut faces only while it is open
    const face = (d: string) => (o.asm === "halves" ? cutFace(d).replace(' data-cut=""', "") : cutFace(d));
    const seam = (levels: Lv[], window: [number, number], inside: boolean, stations: number[] = []) =>
      stations
        .map((s) => {
          const level = levelAt(levels, s);
          return level ? arcOn(ax, level, window[0], window[1], inside) : "";
        })
        .join("");
    const rim = (level: Lv, window: [number, number], front: boolean) => {
      const arcs = front ? arcsIn(window[0], window[1], ax.pV, Math.PI / 2) : arcsIn(window[0], window[1], ax.pV + Math.PI, Math.PI / 2);
      const tone = toneOf([level === first ? -1 : 1, 0, 0], view);
      return arcs.map(([a, b]) => S(flatPaths(rimOf(ax, level, thick, a, b), tone), "hi")).join("");
    };
    const ends = (window: [number, number], front: boolean) => (o.openFirst && firstSeen ? rim(first, window, front) : "") + (o.openLast && !firstSeen ? rim(last, window, front) : "");

    // behind the contents: the inside of the far half, its lower cut face, and the sliver of the near half's inside seen through an open end
    const farIn = patch(ax, inner, FAR[0], FAR[1], true);
    const ribbed = o.stringerSpan ? inner.filter(([s]) => s >= o.stringerSpan![0] - 1e-6 && s <= o.stringerSpan![1] + 1e-6) : inner;
    const inFar = (angle: number) => {
      const turn = (((angle - FAR[0]) % TAU) + TAU) % TAU;
      return turn > 0.04 && turn < FAR[1] - FAR[0] - 0.04;
    };
    const ribs = o.stringers ? ribsOn(ax, ribbed, Array.from({ length: o.stringers }, (_, index) => (index / o.stringers!) * TAU + 0.02).filter(inFar), true) : [];
    const farInSvg =
      S({ ...farIn.paths, outline: (o.openFirst ? farIn.first : "") + (o.openLast ? farIn.last : "") }, "hi", fadedSvg(ribs, { tone: "lo" }) + Ln(seam(inner, FAR, true, o.frames), "lo") + (o.onInner ?? "")) +
      ends(FAR, false) +
      face(sectionOf(ax, o.levels, BOTTOM, thick));
    const carbon = o.carbon ? { carbon: true } : {};
    const back: Item[] = [it(farInSvg, farAsm, o.part, carbon)];
    if (o.openFirst || o.openLast) {
      const nearIn = patch(ax, inner, NEAR[0], NEAR[1], true);
      if (!nearIn.empty) back.push(it(S({ ...nearIn.paths, outline: (o.openFirst ? nearIn.first : "") + (o.openLast ? nearIn.last : "") }, "hi") + ends(NEAR, false), nearAsm, o.part, { near: true, ...carbon }));
    }

    // in front of the contents: the strip of the far half that shows over the top, its cut face, then the near half
    const strip = patch(ax, o.levels, FAR[0], FAR[1]);
    const stripSvg =
      S({ ...strip.paths, outline: strip.limb + (o.openFirst ? strip.first : "") + (o.openLast ? strip.last : "") }, "hi", Ln(seam(o.levels, FAR, false, o.seams), "faint") + (o.onStrip ?? "")) +
      ends(FAR, true) +
      face(sectionOf(ax, o.levels, TOP, thick));
    const near = patch(ax, o.levels, NEAR[0], NEAR[1]);
    const nearSvg =
      S({ ...near.paths, outline: near.limb + (o.openFirst ? near.first : "") + (o.openLast ? near.last : "") }, "hi", Ln(seam(o.levels, NEAR, false, o.seams), "faint") + (o.onNear ?? "") + Ln(near.edgeA + near.edgeB, o.split ?? "faint")) +
      ends(NEAR, true);
    return { back, front: [it(stripSvg, farAsm, o.part, carbon), it(nearSvg, nearAsm, o.part, { near: true, ...carbon })] };
  }

  /** A raised band round the skin (a joint ring, a strap), drawn on both halves, with bolts. */
  function band(s0: number, s1: number, r: number, asm: Asm, part: PartId | "", { bolts = 0, tone = "hi" as Tone } = {}): Item[] {
    const levels = cyl(s0, s1, r);
    const mid: Lv = [(s0 + s1) / 2, r, 0];
    const angles = Array.from({ length: bolts }, (_, index) => ((index + 0.5) / bolts) * TAU);
    return ([FAR, NEAR] as const).map((window, index) => {
      const p = patch(ax, levels, window[0], window[1]);
      const dots = bolts ? dotsSvg(dotsOn(ax, mid, angles.filter((angle) => isNear(angle) === (index === 1))), { size: 0.34, tone: "mid" }) : "";
      return it(p.empty ? "" : S({ ...p.paths, outline: p.limb + p.first + p.last }, tone) + dots, asm, part, index ? { near: true } : {});
    });
  }

  /** A dome or cone that closes or sits inside a shell, cut in half like the skin. */
  function halves(levels: Lv[], asm: Asm, part: PartId, thick = 0.1): [Item, Item] {
    const make = (window: [number, number]) => {
      const out = patch(ax, levels, window[0], window[1]);
      const inn = patch(ax, inset(levels, thick), window[0], window[1], true);
      return (inn.empty ? "" : S({ ...inn.paths, outline: inn.first + inn.last }, "hi")) + (out.empty ? "" : S({ ...out.paths, outline: out.limb + out.first + out.last }, "hi"));
    };
    const top = sectionOf(ax, levels, TOP, thick);
    const bottom = sectionOf(ax, levels, BOTTOM, thick);
    return [it(make(FAR) + cutFace(top) + cutFace(bottom), asm, part), it(make(NEAR), asm, part, { near: true })];
  }

  /** The two halves of a dome in their own order (far, then near), whichever way the vehicle is seen. */
  const pair = ([far, near]: [Item, Item]): Node => ({ wrap: [[far], [], [near]] });

  /** A whole turned body on any axis. */
  const body = (fv: FV, levels: Lv[], tone: Tone = "hi", inner = "", options?: { rims?: [boolean, boolean]; caps?: boolean; coarse?: boolean }) => S(turned(fv, levels, options), tone, inner);

  // ── the floor ──
  const floor: Item[] = [];
  {
    const parts: string[] = [];
    parts.push(`<path class="iso-halo" d="${slabOf(insetPlan(FLOOR, 0.3), -0.3, 0.3, P, 6).fill}"/>`);
    parts.push(S(slabOf(FLOOR, -0.3, 0.3, P, 6, 0.14), "lo"));
    parts.push(Ln(planOutline(insetPlan(FLOOR, 0.5), 0, P, 6), "faint"));
    for (const y of [-2.75, 2.75]) parts.push(S(slabOf({ x: FLOOR.x + 1, y: y - 0.09, w: FLOOR.w - 2, d: 0.18, r: 0.04 }, 0, 0.1, P, 2), "lo", "", "none"));
    // a measuring strip along the near edge of the floor: a tick every metre, a longer one every ten
    const strip: Plan = { x: -1, y: sign > 0 ? 4.25 : -4.6, w: 73, d: 0.35, r: 0.05 };
    parts.push(S(slabOf(strip, 0, 0.04, P, 2), "lo", "", "none"));
    const ticks = topTicks(0, 70, 1, 10, strip.y + 0.03, 0.04, [0.12, 0.26], P);
    parts.push(Ln(ticks.minor, "lo"), Ln(ticks.major, "hi"));
    parts.push(dotsSvg([iso([strip.x + 0.3, strip.y + 0.17, 0.04], P), iso([strip.x + strip.w - 0.3, strip.y + 0.17, 0.04], P)], { size: 0.4 }));
    // tie-down points along both sides
    const ties: Flat[] = [];
    const rings: string[] = [];
    for (let x = 0; x <= 75; x += 7.5)
      for (const y of [-3.75, 3.75]) {
        ties.push(iso([x, y, 0], P));
        rings.push(circleOn(fvOf(view, upright(x, y)), 0, 0.16));
      }
    parts.push(Ln(rings.join(""), "lo"), dotsSvg(ties, { size: 0.42 }));
    // the bay's data plate by the aft end of the strip
    const plate: Plan = { x: -4.9, y: sign > 0 ? 4.05 : -4.75, w: 3.1, d: 0.7, r: 0.06 };
    parts.push(S(slabOf(plate, 0, 0.05, P, 2), "lo", "", "none"), Ln(planOutline(insetPlan(plate, 0.09), 0.05, P, 2), "faint"));
    parts.push(Ln([0.2, 0.35, 0.5].map((dy, row) => seg([plate.x + 0.45, plate.y + dy, 0.05], [plate.x + (row === 1 ? 1.9 : 2.6), plate.y + dy, 0.05])).join(""), "lo", true));
    parts.push(dotsSvg([iso([plate.x + 0.2, plate.y + 0.35, 0.05], P), iso([plate.x + plate.w - 0.2, plate.y + 0.35, 0.05], P)], { size: 0.38 }));
    floor.push(it(parts.join(""), ""));
  }

  // ── technicians and their work stands, on both sides of the transporter: they give the scale ──
  const plain = (paths: SolidPaths) => S(paths, "mid", "", "none");
  /** Outline and paper only, for members too thin to show a tone. */
  const thin = (paths: SolidPaths) => solidSvg(paths, { tone: "mid", flat: true, crease: "none" });
  const personSvg = (x: number, y: number, z = 0): string => {
    const limb = (dx: number, from: number, h: number, wide: number) => thin(slabOf({ x: x + dx - wide / 2, y: y - 0.075, w: wide, d: 0.15, r: 0.04 }, z + from, h, P, 2));
    const farFirst = (aftNear ? [1, -1] : [-1, 1]) as [number, number];
    const torso = plain(slabOf({ x: x - 0.19, y: y - 0.11, w: 0.38, d: 0.22, r: 0.07 }, z + 0.84, 0.62, P, 3));
    const head = S(G.sphereOf([x, y, z + 1.6], 0.115, P) as SolidPaths, "mid");
    const hat = thin(cylinder(x, y, 0.14, z + 1.645, 0.03, P, 12)) + plain(cylinder(x, y, 0.105, z + 1.675, 0.065, P, 12));
    return limb(farFirst[0] * 0.245, 0.88, 0.56, 0.1) + limb(farFirst[0] * 0.09, 0, 0.86, 0.15) + limb(farFirst[1] * 0.09, 0, 0.86, 0.15) + torso + limb(farFirst[1] * 0.245, 0.88, 0.56, 0.1) + thin(cylinder(x, y, 0.055, z + 1.46, 0.06, P, 8)) + head + hat;
  };
  /** A rolling work stand beside the stage joint: a deck on four legs, steps at one end, a rail on the side away from the vehicle. */
  const standSvg = (x0: number, sideOf: 1 | -1): string => {
    const long = 2.6;
    const deep = 1.2;
    const y0 = sideOf > 0 ? 3.05 : -3.05 - deep;
    const outer = sideOf > 0 ? y0 + deep : y0;
    const deck = 1.9;
    const pieces: Array<{ at: Point3; svg: string }> = [];
    const post = (x: number, y: number, from: number, h: number, wide = 0.09) => pieces.push({ at: [x, y, from + h / 2], svg: thin(slabOf({ x: x - wide / 2, y: y - wide / 2, w: wide, d: wide, r: 0, }, from, h, P, 2)) });
    for (const x of [x0 + 0.09, x0 + long - 0.09])
      for (const y of [y0 + 0.09, y0 + deep - 0.09]) {
        pieces.push({ at: [x, y, 0.05], svg: thin(cylinder(x, y, 0.1, 0, 0.12, P, 10)) });
        post(x, y, 0.12, deck - 0.12);
      }
    for (const y of [y0 + 0.09, y0 + deep - 0.09]) pieces.push({ at: [x0 + long / 2, y, 0.55], svg: thin(slabOf({ x: x0 + 0.09, y: y - 0.03, w: long - 0.18, d: 0.06, r: 0 }, 0.52, 0.06, P, 2)) });
    const top: Plan = { x: x0, y: y0, w: long, d: deep, r: 0.03 };
    pieces.push({ at: [x0 + long / 2, y0 + deep / 2, deck + 0.06], svg: S(slabOf(top, deck, 0.1, P, 2, 0.03), "mid") + Ln(planOutline(insetPlan(top, 0.1), deck + 0.1, P, 2), "faint") });
    // steps down from the forward end
    const run = 1.86;
    const drop = deck + 0.05;
    const slope = Math.hypot(run, drop);
    const dir: Point3 = [run / slope, 0, -drop / slope];
    for (const y of [y0 + 0.06, y0 + deep - 0.06]) pieces.push({ at: [x0 + long + run / 2, y, drop / 2], svg: thin(facesPaths(view, boxFaces([x0 + long + run / 2, y, drop / 2 + 0.03], dir, [0, 1, 0], [-dir[2], 0, dir[0]], slope / 2, 0.03, 0.07))) });
    for (let k = 1; k <= 6; k++) pieces.push({ at: [x0 + long + (k - 0.5) * 0.29, y0 + deep / 2, drop - k * 0.285], svg: thin(slabOf({ x: x0 + long + (k - 1) * 0.29 + 0.02, y: y0 + 0.1, w: 0.27, d: deep - 0.2, r: 0 }, drop - k * 0.285, 0.04, P, 2)) });
    // rail along the outer side and across the aft end
    const railY = outer - sideOf * 0.05;
    for (const x of [x0 + 0.05, x0 + long / 2, x0 + long - 0.05]) post(x, railY, deck + 0.1, 1.05, 0.06);
    post(x0 + 0.05, railY - sideOf * (deep - 0.1), deck + 0.1, 1.05, 0.06);
    for (const z of [deck + 0.6, deck + 1.1]) {
      pieces.push({ at: [x0 + long / 2, railY, z], svg: thin(slabOf({ x: x0 + 0.02, y: railY - 0.03, w: long - 0.04, d: 0.06, r: 0 }, z, 0.05, P, 2)) });
      pieces.push({ at: [x0 + 0.05, y0 + deep / 2, z], svg: thin(slabOf({ x: x0 + 0.02, y: y0 + 0.05, w: 0.06, d: deep - 0.1, r: 0 }, z, 0.05, P, 2)) });
    }
    pieces.push({ at: [x0 + 1.1, y0 + deep / 2 - sideOf * 0.15, deck + 0.9], svg: personSvg(x0 + 1.1, y0 + deep / 2 - sideOf * 0.15, deck + 0.1) });
    return pieces
      .sort((p, q) => G.dot3(p.at, view.V) - G.dot3(q.at, view.V))
      .map((piece) => piece.svg)
      .join("");
  };
  const PEOPLE: Array<[number, number]> = [[4.3, 3.5], [57.6, -3.5]];
  const bySide = (near: boolean): Item[] => {
    const which = near ? sign : -sign;
    return [it(standSvg(45.6, which > 0 ? 1 : -1), ""), ...PEOPLE.filter(([, y]) => y * which > 0).map(([x, y]) => it(personSvg(x, y), ""))];
  };
  const farPeople = bySide(false);
  const nearPeople = bySide(true);

  // ── the transporter frame: side beams on wheels, cross members, the strongback down the middle ──
  const frame: Item[] = [];
  {
    const x0 = -4.2;
    const x1 = 80;
    const beam = (y: number) => {
      const plan: Plan = { x: x0, y: y - BEAM_W / 2, w: x1 - x0, d: BEAM_W, r: 0.05 };
      const rail: Plan = { x: x0 + 0.4, y: y - 0.07, w: x1 - x0 - 0.8, d: 0.14, r: 0.03 };
      const stops = [x0 + 0.5, x1 - 0.5].map((x) => S(slabOf({ x: x - 0.14, y: y - 0.16, w: 0.28, d: 0.32, r: 0.04 }, BEAM_Z[1], 0.26, P, 2), "mid")).join("");
      return S(slabOf(plan, BEAM_Z[0], BEAM_Z[1] - BEAM_Z[0], P, 2, 0.05), "mid") + S(slabOf(rail, BEAM_Z[1], 0.04, P, 2), "mid", "", "none") + stops;
    };
    const wheel = (x: number, y: number) => {
      const out = Math.sign(y);
      const near = out * view.V[1] > 0;
      const fv = fvOf(view, { o: [x, y, 0.5], a: [0, out, 0], u: [1, 0, 0], v: [0, 0, 1] });
      const drum = turned(fv, cyl(-0.11, 0.11, 0.4), { coarse: true });
      if (!near) return solidSvg(drum, { tone: "mid", flat: true });
      const tyre = S(drum, "mid");
      const face = Ln(circleOn(fv, 0.11, 0.27) + circleOn(fv, 0.11, 0.1), "lo") + dotsSvg(dotsOn(fv, [0.11, 0.185, 0], [0, 1, 2, 3, 4, 5].map((n) => (n / 6) * TAU), false, [-2, -1]), { size: 0.3 });
      const box = S(slabOf({ x: x - 0.3, y: Math.min(y - out * 0.36, y - out * 0.13), w: 0.6, d: 0.23, r: 0.04 }, 0.42, 0.3, P, 2), "mid");
      return box + tyre + face;
    };
    const wheels = (y: number) => {
      const xs: number[] = [];
      for (let x = -2.6; x <= 78; x += 11.3) xs.push(x, x + 1.1);
      return (aftNear ? xs.reverse() : xs).map((x) => wheel(x, y)).join("");
    };
    const members = (ySide: number) => {
      const xs: number[] = [];
      for (let x = -3.6; x <= 80; x += 4.1) xs.push(x);
      const each = (aftNear ? xs.reverse() : xs).map((x) => slabOf({ x: x - 0.14, y: ySide > 0 ? 0.55 : -(BEAM_Y - BEAM_W / 2), w: 0.28, d: BEAM_Y - BEAM_W / 2 - 0.55, r: 0.03 }, 0.66, 0.3, P, 2));
      const join = (pick: (paths: SolidPaths) => string) => each.map(pick).join("");
      return S({ fill: join((p) => p.fill), outline: join((p) => p.outline), crease: join((p) => p.crease), top: join((p) => p.top), shades: [0, 1, 2, 3].map((n) => join((p) => p.shades[n] ?? "")) }, "mid");
    };
    const spine: Plan = { x: x0 - 0.6, y: -0.55, w: x1 - x0 + 1.2, d: 1.1, r: 0.08 };
    const spineTop = 1.0;
    const splice: string[] = [];
    const bolts: Flat[] = [];
    for (let x = 2; x < 80; x += 10.25) {
      splice.push(S(slabOf({ x: x - 0.5, y: -0.58, w: 1, d: 1.16, r: 0.04 }, 0.5, spineTop - 0.5 + 0.03, P, 2), "mid"));
      for (const dx of [-0.3, 0, 0.3]) for (const y of [-0.38, 0.38]) bolts.push(iso([x + dx, y, spineTop + 0.03], P));
    }
    const strongback =
      S(slabOf(spine, 0.42, spineTop - 0.42, P, 3, 0.07), "mid") +
      Ln(planOutline(insetPlan(spine, 0.2), spineTop, P, 3), "faint") +
      (aftNear ? splice.reverse() : splice).join("") +
      dotsSvg(bolts, { size: 0.32 });
    // a tow bar on the aft end
    const eye = fvOf(view, upright(x0 - 1.45, 0));
    const tow = S(slabOf({ x: x0 - 1.45, y: -0.11, w: 0.9, d: 0.22, r: 0.05 }, 0.52, 0.18, P, 2), "mid") + body(eye, cyl(0.48, 0.74, 0.22), "mid", Ln(circleOn(eye, 0.74, 0.1), "lo"));
    const far = -sign * BEAM_Y;
    const nearY = sign * BEAM_Y;
    const farSide = wheels(-sign * (BEAM_Y + BEAM_W / 2 + 0.25)) + beam(far) + members(-sign);
    const nearSide = members(sign) + beam(nearY) + wheels(sign * (BEAM_Y + BEAM_W / 2 + 0.25));
    frame.push(it((aftNear ? "" : tow) + farSide + strongback + nearSide + (aftNear ? tow : ""), ""));
  }

  // ── cradle carts ──
  const carts: Item[] = [];
  {
    const arc = (r: number, from: number, to: number, steps = 10): Array<[number, number]> =>
      Array.from({ length: steps + 1 }, (_, index) => {
        const angle = (from + ((to - from) * index) / steps) * DEG;
        return [r * Math.cos(angle), ZC + r * Math.sin(angle)] as [number, number];
      });
    const prismX = (polygon: Array<[number, number]>, x0: number, x1: number, tone: Tone = "mid") => S(facesPaths(view, prismFaces([0, 0, 0], [1, 0, 0], [0, 1, 0], [0, 0, 1], polygon, x0, x1), 0.93), tone);
    const cart = ({ x, asm, kind }: Cart) => {
      const parts: string[] = [];
      if (kind === "fairing") {
        const deck: Plan = { x: x - 0.55, y: -4.3, w: 1.1, d: 8.6, r: 0.06 };
        parts.push(S(slabOf(deck, DECK_Z, 0.16, P, 2, 0.04), "mid"));
        for (const dx of [-0.32, 0.32]) parts.push(S(slabOf({ x: x + dx - 0.05, y: -4.2, w: 0.1, d: 8.4, r: 0.02 }, DECK_Z + 0.16, 0.05, P, 2), "mid", "", "none"));
        parts.push(dotsSvg([-4.1, 4.1].flatMap((y) => [-0.42, 0.42].map((dx) => iso([x + dx, y, DECK_Z + 0.16], P))), { size: 0.36 }));
        const base = DECK_Z + 0.21;
        const seat = RF + 0.04;
        const half = (sideOf: 1 | -1) => {
          const curve = sideOf > 0 ? arc(seat, 270, 306) : arc(seat, 234, 270);
          const outer = sideOf > 0 ? 2.25 : -2.25;
          const top = sideOf > 0 ? curve[curve.length - 1]![1] : curve[0]![1];
          const polygon: Array<[number, number]> = sideOf > 0 ? [[0.04, base], ...curve.map(([y, z]) => [Math.max(y, 0.04), z] as [number, number]), [outer, top], [outer, base]] : [[outer, base], [outer, top], ...curve.map(([y, z]) => [Math.min(y, -0.04), z] as [number, number]), [-0.04, base]];
          return it(prismX(polygon, x - 0.36, x + 0.36) + dotsSvg([iso([x - 0.2, outer - sideOf * 0.14, top], P), iso([x + 0.2, outer - sideOf * 0.14, top], P)], { size: 0.34 }), sideOf > 0 ? "fairP" : "fairM");
        };
        const far = half(sign > 0 ? -1 : 1);
        const near = half(sign > 0 ? 1 : -1);
        return [it(parts.join(""), asm), far, near];
      }
      const seat = R + 0.04;
      const reach = kind === "narrow" ? 23 : 37;
      const outer = kind === "narrow" ? 1.0 : 1.42;
      const width = kind === "ring" ? 0.15 : 0.42;
      const deckLong = kind === "ring" ? 0.5 : 0.75;
      const deck: Plan = { x: x - deckLong, y: -(BEAM_Y + 0.42), w: deckLong * 2, d: (BEAM_Y + 0.42) * 2, r: 0.07 };
      parts.push(S(slabOf(deck, DECK_Z, 0.2, P, 2, 0.05), "mid"));
      parts.push(dotsSvg([-1, 1].flatMap((sy) => [-1, 1].map((sx) => iso([x + sx * (deckLong - 0.16), sy * BEAM_Y, DECK_Z + 0.2], P))), { size: 0.36 }));
      parts.push(Ln(planOutline(insetPlan(deck, 0.12), DECK_Z + 0.2, P, 2), "faint"));
      const base = DECK_Z + 0.2;
      const pedestal: Plan = { x: x - width - 0.1, y: -outer - 0.12, w: (width + 0.1) * 2, d: (outer + 0.12) * 2, r: 0.05 };
      parts.push(S(slabOf(pedestal, base, 0.3, P, 2, 0.04), "mid"));
      const curve = arc(seat, 270 - reach, 270 + reach, 14);
      const top = curve[0]![1];
      parts.push(prismX([[-outer, base + 0.3], [-outer, top], ...curve, [outer, top], [outer, base + 0.3]], x - width, x + width));
      // the pad the skin rests on, seen on the end of the saddle
      const padR = seat + 0.07;
      const padReach = 90 - Math.asin((ZC - top) / padR) / DEG;
      const face = aftNear ? x - width : x + width;
      parts.push(Ln(pathOf(arc(padR, 270 - padReach, 270 + padReach, 14).map(([y, z]) => iso([face, y, z], P))), "lo"));
      // strap tensioners on the horns
      if (kind !== "narrow") for (const sy of [-1, 1]) parts.push(S(slabOf({ x: x - 0.12, y: sy * (outer - 0.14) - 0.1, w: 0.24, d: 0.2, r: 0.03 }, top, 0.14, P, 2), "mid"));
      return [it(parts.join(""), asm)];
    };
    for (const entry of aftNear ? [...CARTS].reverse() : CARTS) carts.push(...cart(entry));
  }

  // ── first stage ──
  /** Things on the skin at the four diagonals: far side first, then the near ones; none where the body hides it. */
  const clocked = <T>(make: (deg: number) => T | null): T[] =>
    [45, 135, 225, 315]
      .filter((deg) => Math.cos(deg * DEG - ax.pV) > -0.2)
      .sort((p, q) => Math.cos(p * DEG - ax.pV) - Math.cos(q * DEG - ax.pV))
      .map(make)
      .filter((entry): entry is T => entry !== null);

  const leg = (deg: number): Item | null => {
    const angle = deg * DEG;
    const er: Point3 = [0, Math.cos(angle), Math.sin(angle)];
    const et: Point3 = [0, -Math.sin(angle), Math.cos(angle)];
    const p = (x: number, t: number, h: number): Point3 => [x, (R + h) * er[1] + t * et[1], ZC + (R + h) * er[2] + t * et[2]];
    const x0 = 1.7;
    const x1 = 11.6;
    const w0 = 0.78;
    const w1 = 0.2;
    const h0 = 0.46;
    const h1 = 0.14;
    const sink = -0.18;
    const faces: Face[] = [
      { pts: [p(x0, -w0 * 0.5, h0), p(x0, w0 * 0.5, h0), p(x1, w1 * 0.5, h1), p(x1, -w1 * 0.5, h1)] },
      { pts: [p(x0, w0 * 0.5, h0), p(x0, w0, sink), p(x1, w1, sink), p(x1, w1 * 0.5, h1)] },
      { pts: [p(x0, -w0, sink), p(x0, -w0 * 0.5, h0), p(x1, -w1 * 0.5, h1), p(x1, -w1, sink)] },
      { pts: [p(x0, -w0, sink), p(x0, w0, sink), p(x0, w0 * 0.5, h0), p(x0, -w0 * 0.5, h0)] },
      { pts: [p(x1, w1, sink), p(x1, -w1, sink), p(x1, -w1 * 0.5, h1), p(x1, w1 * 0.5, h1)] },
    ];
    const paths = facesPaths(view, faces);
    if (!paths.fill) return null;
    const topSeen = G.dot3(er, view.V) > 0.02;
    const lines = topSeen ? Ln(seg(p(x0, 0, h0), p(x1, 0, h1)), "faint") + dotsSvg([iso(p(x0 + 0.25, -0.2, h0), P), iso(p(x0 + 0.25, 0.2, h0), P), iso(p(x1 - 0.3, 0, h1), P)], { size: 0.36 }) : "";
    const hinge = S(facesPaths(view, boxFaces(p(x0 - 0.1, 0, 0.06), [1, 0, 0], et, er, 0.1, 0.36, 0.1)), "hi") + S(facesPaths(view, boxFaces(p(x1 + 0.12, 0, 0.05), [1, 0, 0], et, er, 0.12, 0.13, 0.08)), "hi");
    return it(hinge + S(paths, "hi") + lines, "s1", "legs", { carbon: true, ...(isNear(angle) ? { near: true, keep: true } : {}) });
  };
  const legs = clocked(leg);
  // hold-down fittings on the base ring, between the legs: where the launch mount grips the vehicle
  const holdDowns: Item[] = [0, 90, 180, 270]
    .filter((deg) => Math.cos(deg * DEG - ax.pV) > 0.1)
    .map((deg) => {
      const angle = deg * DEG;
      const er: Point3 = [0, Math.cos(angle), Math.sin(angle)];
      const et: Point3 = [0, -Math.sin(angle), Math.cos(angle)];
      const p = (x: number, t: number, h: number): Point3 => [x, (R + h) * er[1] + t * et[1], ZC + (R + h) * er[2] + t * et[2]];
      const block = S(facesPaths(view, boxFaces(p(1.86, 0, 0.05), [1, 0, 0], et, er, 0.24, 0.2, 0.09)), "hi");
      return it(block + dotsSvg([p(1.74, 0, 0.14), p(1.98, 0, 0.14)].map((q) => iso(q, P)), { size: 0.32 }), "s1", "engines", { carbon: true, ...(isNear(angle) && deg !== 90 ? { near: true } : {}) });
    });

  const engineAt = (index: number): [number, number] => (index === 0 ? [0, 0] : [ENGINE_RING * Math.cos(((index - 1) * 45) * DEG), ENGINE_RING * Math.sin(((index - 1) * 45) * DEG)]);
  const bellLevels = (exit: number, length: number, rExit: number, rThroat: number, steps = 12): Lv[] =>
    Array.from({ length: steps + 1 }, (_, index) => {
      const d = (length * index) / steps;
      return [exit + d, bellRadius(d, length, rExit, rThroat), bellSlope(d, length, rExit, rThroat)] as Lv;
    });
  /** A nozzle whose exit points aft: the outside, and the inside where the viewer looks up the exit. */
  const nozzle = (fv: FV, levels: Lv[], thick: number, inner = "", coarse = false) => {
    const outside = S(turned(fv, levels, { rims: [true, false], caps: false, coarse }), "hi", inner);
    if (fv.aV >= 0) return outside;
    const [from, to] = fullWindow(fv, true);
    const inside = patch(fv, inset(levels, thick), from, to, true, coarse);
    return (inside.empty ? "" : S({ ...inside.paths, outline: inside.first }, "hi")) + outside;
  };

  const engineBells: Array<{ at: Point3; node: Node }> = [];
  const engineTops: Array<{ at: Point3; node: Node }> = [];
  for (let index = 0; index < 9; index++) {
    const [ey, ez] = engineAt(index);
    const fv = fvOf(view, along(ey, ZC + ez));
    const levels = bellLevels(0, BELL.length, BELL.exit, BELL.throat, 8);
    const bell = nozzle(fv, levels, 0.03, Ln(arcOn(fv, [0.05, BELL.exit + 0.012, 0], ...fullWindow(fv)) + arcOn(fv, levelAt(levels, 0.75)!, ...fullWindow(fv)), "faint"), true);
    // the gas-generator exhaust duct beside the nozzle
    const out = index === 0 ? 45 * DEG : Math.atan2(ez, ey) + 62 * DEG;
    const dy = Math.cos(out);
    const dz = Math.sin(out);
    const duct: Point3[] = [
      [0.5, ey + dy * 0.53, ZC + ez + dz * 0.53],
      [0.95, ey + dy * 0.45, ZC + ez + dz * 0.45],
      [X.shield - 0.06, ey + dy * 0.34, ZC + ez + dz * 0.34],
    ];
    const pipe = TUBE.tubePieces(duct, 0.085, P, { maxLength: 4, spacing: 0.1 })
      .map((piece: unknown) => TUBE.tubeSvg(piece, { tone: "hi" }))
      .join("");
    const ductNear = G.dot3([0, dy, dz], view.V) > 0;
    engineBells.push({ at: [0, ey, ez], node: it(ductNear ? bell + pipe : pipe + bell, "s1", "engines") });
    if (index === 0) continue; // the centre engine's head is inside the hub
    // above the heat shield: chamber, injector head, turbopump, the strut up to the thrust frame
    const chamber =
      body(fv, [[BELL.length, BELL.throat, 0.5], [BELL.length + 0.16, 0.2, 0.2], [BELL.length + 0.5, 0.2, 0], [BELL.length + 0.5, 0.25, 0], [BELL.length + 0.6, 0.25, 0]], "hi", "", { caps: false, coarse: true }) + body(fv, dome(BELL.length + 0.6, 0.16, 0.2, 1, 4), "hi", "", { coarse: true });
    const pump = body(fvOf(view, along(ey + dy * 0.36, ZC + ez + dz * 0.36)), capsule(1.72, 2.5, 0.13, 3), "hi", "", { coarse: true });
    const mount = body(fv, cyl(BELL.length + 0.76, 2.95, 0.07), "hi", "", { caps: false, coarse: true });
    engineTops.push({ at: [0, ey, ez], node: it(ductNear ? chamber + mount + pump : pump + chamber + mount, "s1", "engines") });
  }

  // octaweb: a hub, radial webs between the outer engines, a thrust frame over them
  const webs: Array<{ at: Point3; node: Node }> = [];
  for (let index = 0; index < 8; index++) {
    const angle = (22.5 + index * 45) * DEG;
    const er: Point3 = [0, Math.cos(angle), Math.sin(angle)];
    const et: Point3 = [0, -Math.sin(angle), Math.cos(angle)];
    const mid = (0.56 + R - WALL) / 2;
    const centre: Point3 = [(X.shield + 2.95) / 2, mid * er[1], ZC + mid * er[2]];
    const plate = facesPaths(view, boxFaces(centre, [1, 0, 0], er, et, (2.95 - X.shield) / 2, (R - WALL - 0.56) / 2, 0.025));
    const hole = (x: number) => pathOf(Array.from({ length: 14 }, (_, k) => iso([x + 0.16 * Math.cos((k / 14) * TAU), (mid + 0.22 * Math.sin((k / 14) * TAU)) * er[1], ZC + (mid + 0.22 * Math.sin((k / 14) * TAU)) * er[2]] as Point3, P)), true);
    const holes = Math.abs(G.dot3(et, view.V)) > 0.12 ? hole(2.0) + hole(2.55) : "";
    webs.push({ at: [0, mid * er[1], mid * er[2]], node: it(S(plate, "hi") + Ln(holes, "lo"), "s1", "engines") });
  }
  const hub = it(body(ax, cyl(X.shield, 2.95, 0.56), "hi", Ln(arcOn(ax, [2.25, 0.56, 0], ...fullWindow(ax)), "faint")), "s1", "engines");
  const thrustFrame = it(body(ax, cyl(2.95, 3.08, R - WALL - 0.02), "hi", dotsSvg(dotsOn(ax, [aftNear ? 2.95 : 3.08, 1.5, 0], Array.from({ length: 24 }, (_, k) => (k / 24) * TAU), false, [-2, -1]), { size: 0.3 })), "s1", "engines");
  const shield = (() => {
    const disc = turned(ax, cyl(X.shield - 0.06, X.shield, R - 0.02));
    const rings = aftNear ? Array.from({ length: 9 }, (_, index) => circleOn(fvOf(view, along(engineAt(index)[0], ZC + engineAt(index)[1])), X.shield - 0.06, 0.3)).join("") : "";
    return it(S(disc, "hi", Ln(rings, "lo")), "s1", "engines", { carbon: true });
  })();

  const feedLine = (x0: number, x1: number, asm: Asm, part: PartId, r = 0.3, marks: number[] = []) =>
    it(body(ax, cyl(x0, x1, r), "hi", Ln(marks.map((s) => arcOn(ax, [s, r, 0], ...fullWindow(ax))).join(""), "faint"), { caps: false, rims: [false, false] }), asm, part);

  /** Helium bottles on the far wall of an oxygen tank, each on two brackets. */
  const bottles = (stations: number[], length: number, r: number, asm: Asm, part: PartId): Node => ({
    depth: stations.flatMap((x) =>
      [163, 204].map((deg) => {
        const angle = side(deg);
        const radial = R - WALL - r - 0.12;
        const cy = radial * Math.cos(angle);
        const cz = radial * Math.sin(angle);
        const fv = fvOf(view, along(cy, ZC + cz));
        const er: Point3 = [0, Math.cos(angle), Math.sin(angle)];
        const et: Point3 = [0, -Math.sin(angle), Math.cos(angle)];
        const bracket = (bx: number) => S(facesPaths(view, boxFaces([bx, (radial + r + 0.03) * er[1], ZC + (radial + r + 0.03) * er[2]], [1, 0, 0], er, et, 0.07, 0.1, 0.16)), "hi");
        const levels = capsule(x, x + length, r);
        const wrap = Ln([x + r + 0.12, x + length - r - 0.12].map((s) => arcOn(fv, [s, r, 0], ...fullWindow(fv))).join(""), "faint");
        return { at: [-x * (aftNear ? -1 : 1) * 1e-3, cy, cz] as Point3, node: it(bracket(x + length * 0.28) + bracket(x + length * 0.72) + body(fv, levels, "hi", wrap, { coarse: true }), asm, part) };
      }),
    ),
  });

  const seamsEvery = (from: number, to: number, step: number) => {
    const out: number[] = [];
    for (let s = from + step; s < to - step * 0.4; s += step) out.push(s);
    return out;
  };

  // the raceway: a cable cover down one side of each stage
  const raceway = (x0: number, x1: number, asm: Asm, part: PartId): Item => {
    const angle = 78 * DEG;
    const er: Point3 = [0, Math.cos(angle), Math.sin(angle)];
    const et: Point3 = [0, -Math.sin(angle), Math.cos(angle)];
    const p = (x: number, t: number, h: number): Point3 => [x, (R + h) * er[1] + t * et[1], ZC + (R + h) * er[2] + t * et[2]];
    if (G.dot3(er, view.V) <= 0) return it("", asm, part);
    const cover = S(facesPaths(view, boxFaces(p((x0 + x1) / 2, 0, 0.045), [1, 0, 0], er, et, (x1 - x0) / 2, 0.055, 0.11)), "hi");
    // a clamp band over the cover every few metres
    const clamps: string[] = [];
    for (let x = x0 + 1.2; x < x1 - 0.6; x += 2.4) clamps.push(seg(p(x - 0.07, -0.11, 0.1), p(x - 0.07, 0.11, 0.1)) + seg(p(x + 0.07, -0.11, 0.1), p(x + 0.07, 0.11, 0.1)));
    return it(cover + Ln(clamps.join(""), "mid"), asm, part, { carbon: true, ...(isNear(angle) ? { near: true } : {}) });
  };
  /** A hold-down strap over the vehicle at a cradle. */
  const strap = (x: number, asm: Asm) => band(x - 0.14, x + 0.14, R + 0.03, asm, "", { tone: "mid" });

  const s1Skirt = shell({ levels: cyl(X.shield, X.rp1, R), part: "engines", asm: "s1", seams: [2.95], carbon: true, onNear: port(2.3, 0, 0.26) + port(3.7, 0, 0.17) });
  const s1Rp1 = shell({ levels: cyl(X.rp1, X.common, R), part: "rp1", asm: "s1", seams: seamsEvery(X.rp1, X.common, 3.45), frames: seamsEvery(X.rp1, X.common, 2.76), stringers: 40, onNear: port(16.9, 18, 0.16) });
  const s1Lox = shell({ levels: cyl(X.common, X.s1Top, R), part: "lox", asm: "s1", seams: seamsEvery(X.common, X.s1Top, 3.67), frames: seamsEvery(X.common, X.s1Top, 2.2), onNear: port(39.4, 22, 0.17) + port(22.3, -20, 0.17), openLast: true });
  const aftDome = halves(dome(X.rp1, DOME, R - WALL, -1), "s1", "rp1");
  const commonDome = halves(dome(X.common, DOME, R - WALL, -1), "s1", "lox");
  const fwdDome = halves(dome(X.s1Top, DOME, R - WALL, 1), "s1", "lox");
  const struts = (x: number, asm: Asm, part: PartId, r = 0.3): Item =>
    it(Ln([side(150), side(270)].map((angle) => seg(pt(x, r, angle), pt(x, R - WALL, angle))).join(""), "mid") + S(turned(ax, cyl(x - 0.07, x + 0.07, r + 0.035), { caps: false }), "hi"), asm, part);
  const manifold = it(body(ax, cyl(3.08, 3.34, 0.62), "hi", dotsSvg(dotsOn(ax, [aftNear ? 3.08 : 3.34, 0.48, 0], Array.from({ length: 9 }, (_, k) => (k / 9) * TAU), false, [-2, -1]), { size: 0.3 })), "s1", "lox");
  const raceway1 = raceway(X.rp1 + 0.3, X.s1Top - 0.3, "s1", "lox");
  const raceway2 = raceway(X.sep + 0.5, X.s2Top - 0.3, "s2", "stage2");

  const stage1: Node = {
    seq: [
      { depth: engineBells },
      shield,
      {
        wrap: [
          s1Skirt.back,
          [{ depth: [...engineTops, ...webs, { at: [0, 0, 0] as Point3, node: hub }] }, thrustFrame, manifold, { wrap: [[aftDome[0]], [feedLine(3.34, X.rp1 + 0.02, "s1", "lox")], [aftDome[1]]] }],
          [...s1Skirt.front, ...holdDowns, ...(aftNear ? legs : [])],
        ],
      },
      {
        wrap: [
          s1Rp1.back,
          [feedLine(X.rp1, 8.4, "s1", "lox"), struts(8.4, "s1", "lox"), feedLine(8.4, 13.2, "s1", "lox"), struts(13.2, "s1", "lox"), feedLine(13.2, X.common - DOME, "s1", "lox", 0.3, [16.6, 16.75, 16.9, 17.05]), pair(commonDome)],
          [...s1Rp1.front, ...band(X.rp1 - 0.13, X.rp1 + 0.13, R + 0.045, "s1", "rp1", { bolts: 72 }), ...(aftNear ? [raceway1] : legs), ...band(X.common - 0.1, X.common + 0.1, R + 0.03, "s1", "lox")],
        ],
      },
      { wrap: [s1Lox.back, [bottles([20.6, 23.6, 26.6, 29.6], 2.2, 0.3, "s1", "lox")], [...s1Lox.front, ...(aftNear ? [] : [raceway1]), ...strap(20, "s1"), ...strap(38.6, "s1")]] },
    ],
  };

  // ── interstage, with the vacuum engine inside it ──
  const interShell = shell({ levels: cyl(X.s1Top, X.sep, R), part: "interstage", asm: "inter", frames: [42.2, 44, 45.8], openFirst: true, openLast: true, carbon: true });
  const fin = (deg: number): Item | null => {
    const angle = deg * DEG;
    const er: Point3 = [0, Math.cos(angle), Math.sin(angle)];
    const et: Point3 = [0, -Math.sin(angle), Math.cos(angle)];
    const x0 = 44.85;
    const x1 = 46.45;
    const half = 0.62;
    const lift = 0.13;
    const p = (x: number, t: number, h = lift + 0.07): Point3 => [x, (R + h) * er[1] + t * et[1], ZC + (R + h) * er[2] + t * et[2]];
    const slab = facesPaths(view, boxFaces(p((x0 + x1) / 2, 0, lift), [1, 0, 0], et, er, (x1 - x0) / 2, half, 0.07));
    const lattice: string[] = [];
    if (G.dot3(er, view.V) > 0.05) {
      const n = 6;
      for (let index = 1; index < n * 2; index++) {
        const u = index / n;
        const a: [number, number] = u <= 1 ? [0, u] : [u - 1, 1];
        const b: [number, number] = u <= 1 ? [u, 0] : [1, u - 1];
        const q = ([fx, ft]: [number, number], flip: boolean) => p(x0 + (x1 - x0) * fx, (flip ? 1 - ft : ft) * half * 2 - half);
        lattice.push(seg(q(a, false), q(b, false)), seg(q(a, true), q(b, true)));
      }
    }
    const yoke = S(facesPaths(view, boxFaces(p(x1 + 0.2, 0, 0.1), [1, 0, 0], et, er, 0.2, 0.3, 0.12)), "hi");
    return it(yoke + S(slab, "hi", Ln(lattice.join(""), "lo")), "inter", "gridfins", isNear(angle) ? { near: true, keep: true } : {});
  };

  // a cold-gas thruster pod near the top of the interstage: it turns the booster round after separation
  const pod = (() => {
    const angle = side(3);
    const er: Point3 = [0, Math.cos(angle), Math.sin(angle)];
    const et: Point3 = [0, -Math.sin(angle), Math.cos(angle)];
    const p = (x: number, t: number, h: number): Point3 => [x, (R + h) * er[1] + t * et[1], ZC + (R + h) * er[2] + t * et[2]];
    const boxSvg = S(facesPaths(view, boxFaces(p(47.1, 0, 0.08), [1, 0, 0], et, er, 0.26, 0.17, 0.08)), "hi");
    return it(boxSvg + dotsSvg([p(46.98, 0, 0.16), p(47.22, 0, 0.16)].map((q) => iso(q, P)), { size: 0.34 }), "inter", "interstage", { near: true, carbon: true });
  })();

  const vacLevels = bellLevels(VAC.exit, VAC.throat - VAC.exit, VAC.rExit, VAC.rThroat, 18);
  const vacJoint = levelAt(vacLevels, 44.93)!;
  const vacBell = it(
    nozzle(ax, vacLevels, 0.04, Ln([43.16, 44.3].map((s) => arcOn(ax, levelAt(vacLevels, s)!, ...fullWindow(ax))).join(""), "faint")) + S(turned(ax, cyl(44.86, 45.0, vacJoint[1] + 0.05), { caps: false }), "hi"),
    "s2",
    "mvac",
  );
  const pumpAt: [number, number] = [0, 0.5];
  const vacPumpFv = fvOf(view, along(pumpAt[0], ZC + pumpAt[1]));
  // stage-separation pushers on the interstage wall: a cylinder, its rod and the pad that bears on the stage above
  const pushers: Item[] = [150, 210].map((deg) => {
    const angle = side(deg);
    const radial = R - WALL - 0.09;
    const fv = fvOf(view, along(radial * Math.cos(angle), ZC + radial * Math.sin(angle)));
    return it(body(fv, cyl(45.9, 46.9, 0.08), "hi", "", { coarse: true }) + body(fv, cyl(46.9, 47.24, 0.03), "hi", "", { caps: false, coarse: true }) + body(fv, cyl(47.24, 47.3, 0.07), "hi", "", { coarse: true }), "inter", "interstage");
  });
  const vacTop: Node = {
    depth: [
      {
        at: [0, 0, 0] as Point3,
        node: it(
          body(ax, [[VAC.throat, VAC.rThroat, 0.6], [VAC.throat + 0.2, 0.3, 0.3], [VAC.throat + 0.62, 0.3, 0], [VAC.throat + 0.62, 0.36, 0], [VAC.throat + 0.72, 0.36, 0]], "hi", "", { caps: false }) + body(ax, dome(VAC.throat + 0.72, 0.18, 0.28, 1, 5)),
          "s2",
          "mvac",
        ),
      },
      { at: [0, pumpAt[0], pumpAt[1]] as Point3, node: it(body(vacPumpFv, capsule(45.72, 46.5, 0.17, 4), "hi", Ln(arcOn(vacPumpFv, [46.1, 0.17, 0], ...fullWindow(vacPumpFv)), "faint")), "s2", "mvac") },
    ],
  };
  const vacMount = it(body(ax, cone(VAC.throat + 0.9, 0.16, X.sep - DOME + 0.02, 0.46), "hi", "", { caps: false }), "s2", "mvac");
  const s2AftDome = halves(dome(X.sep, DOME, R - WALL, -1), "s2", "stage2");

  const interstage: Node = {
    wrap: [
      [...interShell.back, ...pushers],
      [pair(fwdDome), vacBell, vacTop, vacMount, { wrap: [[s2AftDome[0]], [feedLine(X.sep - DOME + 0.02, X.sep + 0.02, "s2", "stage2", 0.22)], [s2AftDome[1]]] }],
      [...interShell.front, ...band(X.s1Top, X.s1Top + 0.24, R + 0.045, "inter", "interstage", { bolts: 72 }), ...strap(43.2, "inter"), pod, ...clocked(fin)],
    ],
  };

  // ── second stage ──
  const s2Rp1 = shell({ levels: cyl(X.sep, X.s2Common, R), part: "stage2", asm: "s2", stringers: 40, frames: [49.5], onNear: port(48.55, 4, 0.2) + port(50.6, 4, 0.14), openFirst: true });
  const s2Lox = shell({ levels: cyl(X.s2Common, X.s2Dome, R), part: "stage2", asm: "s2", seams: [53.5], frames: [52.7, 54.2], onNear: port(52.2, 4, 0.17) });
  const s2TopShell = shell({ levels: cyl(X.s2Dome, X.s2Top, R), part: "avionics", asm: "s2", openLast: true });
  const s2Common = halves(dome(X.s2Common, DOME, R - WALL, -1), "s2", "stage2");
  const s2Fwd = halves(dome(X.s2Dome, DOME, R - WALL, 1), "s2", "stage2");
  // avionics boxes on a shelf round the forward dome
  const boxes: Node = {
    depth: [118, 150, 182, 214, 246].map((deg) => {
      const angle = side(deg);
      const er: Point3 = [0, Math.cos(angle), Math.sin(angle)];
      const et: Point3 = [0, -Math.sin(angle), Math.cos(angle)];
      const radial = 1.53;
      const faces = boxFaces([56.36, radial * er[1], ZC + radial * er[2]], [1, 0, 0], er, et, 0.2, 0.13, 0.27);
      const plugs = aftNear ? "" : dotsSvg([-0.12, 0.12].map((t) => iso([56.56, radial * er[1] + t * et[1], ZC + radial * er[2] + t * et[2]], P)), { size: 0.3 });
      return { at: [0, radial * er[1], radial * er[2]] as Point3, node: it(S(facesPaths(view, faces), "hi") + plugs, "s2", "avionics") };
    }),
  };
  const stage2: Node = {
    seq: [
      {
        wrap: [
          s2Rp1.back,
          [feedLine(X.sep, X.s2Common - DOME, "s2", "stage2", 0.22, [49.7, 49.82, 49.94]), pair(s2Common)],
          [...s2Rp1.front, ...band(X.sep, X.sep + 0.24, R + 0.045, "s2", "stage2", { bolts: 72 }), ...strap(49.4, "s2"), ...(aftNear ? [raceway2] : [])],
        ],
      },
      { wrap: [s2Lox.back, [bottles([51.9], 1.7, 0.27, "s2", "stage2")], [...s2Lox.front, ...strap(54.9, "s2")]] },
      { wrap: [s2TopShell.back, [pair(s2Fwd), boxes], [...s2TopShell.front, ...(aftNear ? [] : [raceway2])]] },
    ],
  };

  // ── payload on its adapter ──
  const adapter = halves(cone(X.fairBase, R - 0.02, 58.4, 0.83), "payload", "payload", 0.08);
  const adapterRing = shell({ levels: cyl(X.s2Top, X.fairBase, R), part: "payload", asm: "payload", carbon: true, openFirst: true, openLast: true });
  const clampBand = it(body(ax, cyl(58.34, 58.5, 0.87), "hi", dotsSvg(dotsOn(ax, [58.42, 0.87, 0], Array.from({ length: 16 }, (_, k) => (k / 16) * TAU)), { size: 0.3 })), "payload", "payload");
  const satellite: Node = (() => {
    const bus: Plan = { x: 58.5, y: -1, w: 3.7, d: 2, r: 0.06 };
    const z0 = ZC - 1;
    const busSvg =
      S(slabOf(bus, z0, 2, P, 2, 0.05), "hi") +
      Ln([59.7, 60.95].map((x) => seg([x, sign * 1, z0], [x, sign * 1, z0 + 2])).join(""), "faint") +
      Ln(planOutline(insetPlan(bus, 0.14), z0 + 2, P, 2), "faint");
    const panel = (sy: number) => {
      const plan: Plan = { x: 58.8, y: sy > 0 ? 1.02 : -1.2, w: 3.1, d: 0.18, r: 0.02 };
      const face = sy * sign > 0 ? Ln([59.83, 60.87].map((x) => seg([x, sy * 1.2, ZC - 0.86], [x, sy * 1.2, ZC + 0.86])).join(""), "lo") + dotsSvg([59.0, 60.35, 61.7].map((x) => iso([x, sy * 1.2, ZC], P)), { size: 0.34 }) : "";
      return S(slabOf(plan, ZC - 0.86, 1.72, P, 2), "hi") + face + Ln([1.08, 1.14].map((y) => seg([58.8, sy * y, ZC + 0.86], [61.9, sy * y, ZC + 0.86])).join(""), "faint");
    };
    // a stowed reflector on top, a feed tower and a horn on the forward deck
    const dishFv = fvOf(view, upright(60.3, 0));
    const dish = body(dishFv, [[ZC + 1.0, 0.12, 0], [ZC + 1.1, 0.12, 0], [ZC + 1.1, 0.8, 4], [ZC + 1.22, 0.92, 1.2]], "hi", Ln(circleOn(dishFv, ZC + 1.22, 0.6) + circleOn(dishFv, ZC + 1.22, 0.14), "faint"));
    const tower = body(ax, [[62.2, 0.5, 0], [62.32, 0.5, 0], [62.32, 0.34, 0], [63.0, 0.34, 0], [63.0, 0.2, 0], [63.5, 0.12, -0.16]]);
    const horn = body(fvOf(view, along(-sign * 0.55, ZC + 0.5)), cone(62.2, 0.1, 62.75, 0.24), "hi");
    return {
      seq: [
        {
          depth: [
            { at: [0, -sign * 1.1, 0] as Point3, node: it(panel(-sign), "payload", "payload") },
            { at: [0, 0, 0] as Point3, node: it(busSvg + dish, "payload", "payload") },
            { at: [0, sign * 1.1, 0] as Point3, node: it(panel(sign), "payload", "payload") },
          ],
        },
        it(horn + tower, "payload", "payload"),
      ],
    };
  })();

  // ── fairing ──
  const fairLevels = fairingLevels();
  const door = (() => {
    const a0 = side(18);
    const a1 = side(-8);
    const points: Flat[] = [];
    const n = 8;
    for (let k = 0; k <= n; k++) points.push(at(ax, 59.4, RF, a0 + ((a1 - a0) * k) / n));
    for (let k = 0; k <= n; k++) points.push(at(ax, 60.5, RF, a1 + ((a0 - a1) * k) / n));
    return pathOf(points, true);
  })();
  const tailRadius = (s: number) => R + ((RF - R) * (s - X.fairBase)) / (X.fairBarrel - X.fairBase);
  const vents = [side(40), side(-30)].map((angle) => pathOf(Array.from({ length: 12 }, (_, k) => at(ax, 58.05 + 0.1 * Math.cos((k / 12) * TAU), tailRadius(58.05 + 0.1 * Math.cos((k / 12) * TAU)), angle + (0.1 * Math.sin((k / 12) * TAU)) / 2.3)), true)).join("");
  const latches = dotsSvg(seamsEvery(X.fairBarrel - 0.9, X.ogive + 3.2, 0.9).map((s) => at(ax, s, (levelAt(fairLevels, s)?.[1] ?? RF) - 0.08, TOP)), { size: 0.34 });
  const fairing = shell({
    levels: fairLevels,
    part: "fairing",
    asm: "halves",
    thick: 0.16,
    seams: [60.6, 62.7, X.ogive, 67.2],
    frames: [X.fairBarrel + 0.01, 59.8, 61.1, 62.4, 63.7, X.ogive + 0.01, 66.2, 67.5],
    stringers: 24,
    stringerSpan: [X.fairBarrel, X.ogive],
    openFirst: true,
    split: "mid",
    onNear: Ln(door + vents, "lo"),
  });
  fairing.front[0]!.svg += latches;

  const payloadBay: Node = {
    seq: [
      { wrap: [adapterRing.back, [], [...adapterRing.front, ...band(X.s2Top + 0.04, X.fairBase - 0.04, R + 0.045, "payload", "payload", { bolts: 72 })]] },
      { wrap: [fairing.back, [{ wrap: [[adapter[0]], [], [adapter[1]]] }, clampBand, satellite], fairing.front] },
    ],
  };

  const order: Item[] = [...floor, ...farPeople, ...frame, ...carts];
  flatten(view, { seq: [stage1, interstage, stage2, payloadBay] }, order);
  order.push(...nearPeople);

  // group runs of one assembly so the live figure moves a handful of groups, not hundreds of items
  const out: string[] = [];
  let open: Asm | null = null;
  for (const item of order) {
    if (item.asm !== open) {
      if (open !== null) out.push("</g>");
      out.push(item.asm ? `<g data-asm="${item.asm}">` : "<g>");
      open = item.asm;
    }
    out.push(`<g class="it"${item.part ? ` data-part="${item.part}"` : ""}${item.near ? ' data-near=""' : ""}${item.keep ? ' data-keep=""' : ""}${item.carbon ? ` style="${CARBON}"` : ""}>${item.svg}</g>`);
  }
  if (open !== null) out.push("</g>");
  const origin = iso([0, 0, 0], P);
  const px = iso([1, 0, 0], P);
  const py = iso([0, 1, 0], P);
  return { id: view.id, svg: out.join(""), ex: [px[0] - origin[0], px[1] - origin[1]], ey: [py[0] - origin[0], py[1] - origin[1]], items: order.length };
}

/** The ring of a profile at station `s` (interpolated), or null outside it. */
function levelAt(levels: Lv[], s: number): Lv | null {
  for (let index = 1; index < levels.length; index++) {
    const a = levels[index - 1]!;
    const b = levels[index]!;
    const lo = Math.min(a[0], b[0]);
    const hi = Math.max(a[0], b[0]);
    if (s < lo - 1e-9 || s > hi + 1e-9 || hi - lo < 1e-9) continue;
    const t = (s - a[0]) / (b[0] - a[0]);
    return [s, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  }
  return null;
}

// ───────────────────────────── the two cameras ─────────────────────────────

const ELEVATION = 30;
const FIT: Point3[] = [...boxCorners(FLOOR, -0.3, 0), [73.5, -2, ZC + RF], [73.5, 2, ZC + RF], [67.1, -2, ZC + RF]];
const P_ENGINES: Projection = fitProjection(FIT, WIDTH, HEIGHT, { pad: 12, azimuth: 135, elevation: ELEVATION });
/** The same floor seen from the other end: the camera goes half way round the middle of the floor. */
const P_NOSE: Projection = (() => {
  const centre: Point3 = [FLOOR.x + FLOOR.w / 2, 0, 0];
  const turned: Projection = { origin: [0, 0], scale: P_ENGINES.scale, azimuth: 315, elevation: ELEVATION };
  const want = iso(centre, P_ENGINES);
  const got = iso(centre, turned);
  return { ...turned, origin: [want[0] - got[0], want[1] - got[1]] };
})();

const cache: Partial<Record<View["id"], Built>> = {};

/** One of the two drawings, built on first use. */
export function scene(id: View["id"]): Built {
  return (cache[id] ??= build(viewOf(id, id === "engines" ? P_ENGINES : P_NOSE)));
}
