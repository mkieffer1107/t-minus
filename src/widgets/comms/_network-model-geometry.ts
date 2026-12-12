/**
 * The tabletop model of a satellite internet system, built once at module load: a long base board with a
 * strip of landscape, a house with a flat user terminal on its roof, a gateway on a sliding sled (dish on a
 * pedestal, equipment rack, fiber), and an arched rail from horizon to horizon on which small satellites hang.
 *
 * World units are about 1 px of the model; x runs along the board, y across it (toward the viewer), z up.
 * Position along the board stands for the orbit's central angle: K units per degree, the terminal at x = 0,
 * so a satellite hangs straight above its sub-satellite point. Heights are not to scale.
 */
import {
  G,
  TUBE,
  boxCorners,
  circleRing,
  cylinder,
  dotGrid,
  dotsSvg,
  fitProjection,
  insetPlan,
  iso,
  lineSvg,
  onTop,
  pathOf,
  planOutline,
  ring,
  segment,
  sideArc,
  sideSeam,
  slabOf,
  solidSvg,
  topTicks,
  type Flat,
  type Plan,
  type Point3,
  type SolidPaths,
  type Tone,
} from "../lib/iso";
import { LAMBDA_C, degOfKm } from "./_network-model-truth";

export const WIDTH = 660;
export const HEIGHT = 372;
export const AZIMUTH = 62;
export const ELEVATION = 27;

/** Board units per degree of orbit (and of ground central angle). */
export const K = 7;
/** The rail covers these orbit angles, degrees from the terminal's zenith. */
export const TH_A = -16;
export const TH_B = 34;
/** Satellites fade in and out over this many degrees at each end of the rail. */
export const FADE_DEG = 3.2;

const RAIL_Y = -20;
const RAIL_D = 7;
const RAIL_FRONT = RAIL_Y + RAIL_D / 2;
const RAIL_BACK = RAIL_Y - RAIL_D / 2;
const RAIL_T = 3.2;
const Z_END = 42;
const Z_TOP = 120;
const X_A = K * TH_A;
const X_B = K * TH_B;
const HALF = (X_B - X_A) / 2;
const SAG = Z_TOP - Z_END;
const RC = (HALF * HALF + SAG * SAG) / (2 * SAG);
const CX = (X_A + X_B) / 2;
const CZ = Z_TOP - RC;

/** Height of the rail's centerline above the board at x. */
export const railZ = (x: number) => CZ + Math.sqrt(Math.max(0, RC * RC - (x - CX) * (x - CX)));

/** The gateway sled travels along this track; its home (x offset 0) is the near position. */
export const GATE_Y = 6;
export const gateX = (km: number) => K * degOfKm(km);

const BOARD: Plan = { x: -134, y: -36, w: 394, d: 84, r: 6 };
const BOARD_H = 9;
const FOOT_H = 5;

const fit = (() => {
  const points: Point3[] = [...boxCorners(BOARD, -BOARD_H - FOOT_H, 0)];
  for (let x = X_A; x <= X_B; x += 10) points.push([x, RAIL_Y, railZ(x) + RAIL_T + 2], [x, -6, railZ(x) - 26]);
  points.push([X_B + 26, 6, -16], [X_A - 6, RAIL_Y, Z_END + 8]);
  return fitProjection(points, WIDTH, HEIGHT, { pad: 14, azimuth: AZIMUTH, elevation: ELEVATION });
})();
export const P = fit;
export const at = (point: Point3): Flat => iso(point, P);
const V = G.viewOf(P) as Point3;
const L = G.lightOf(P) as Point3;

/** Screen offset of a world translation (for transforms on prebuilt groups). */
export function shiftOf([dx, dy, dz]: Point3): Flat {
  const a = at([0, 0, 0]);
  const b = at([dx, dy, dz]);
  return [b[0] - a[0], b[1] - a[1]];
}

// --- small helpers -------------------------------------------------------------------------------

type Parts = string[];
const S = (paths: SolidPaths, tone: Tone = "mid", extra: { crease?: Tone | "none"; inner?: string; lit?: boolean } = {}) =>
  solidSvg(paths, { tone, crease: extra.crease ?? "faint", inner: extra.inner ?? "", lit: extra.lit });
const Ln = (d: string, tone: "hi" | "mid" | "lo" | "faint" | "lit" = "lo", free?: boolean) => lineSvg(d, { tone, free });
const Dt = (points: Flat[], size = 0.5, tone: Tone = "mid") => dotsSvg(points, { size, tone });
const slab = (plan: Plan, z: number, h: number, steps = 4, bevel = 0) => slabOf(plan, z, h, P, steps, bevel);
const cyl = (cx: number, cy: number, r: number, z: number, h: number, steps = 28, bevel = 0) => cylinder(cx, cy, r, z, h, P, steps, bevel);
const seg = (a: Point3, b: Point3) => segment(a, b, P);
const add = (a: Point3, b: Point3): Point3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const scale3 = (a: Point3, k: number): Point3 => [a[0] * k, a[1] * k, a[2] * k];
const X: Point3 = [1, 0, 0];
const Y: Point3 = [0, 1, 0];
const Z: Point3 = [0, 0, 1];
/** A short cylinder along any axis (pins, lenses, collars). */
const discAlong = (o: Point3, axis: Point3, s0: number, s1: number, r: number) => G.disc(s0, s1, r, G.frameAlong(o, axis), P) as SolidPaths;
/** A closed outline in a vertical face (constant y): a slot, a window, a vent. */
function faceRect(x0: number, x1: number, y: number, z0: number, z1: number, r = 0.6) {
  const plan = circleRingPlan(x0, x1, z0, z1, r);
  return pathOf(plan.map(([u, w]) => at([u, y, w])), true);
}
/** The same on a face of constant x. */
function sideRect(x: number, y0: number, y1: number, z0: number, z1: number, r = 0.6) {
  const plan = circleRingPlan(y0, y1, z0, z1, r);
  return pathOf(plan.map(([u, w]) => at([x, u, w])), true);
}
function circleRingPlan(u0: number, u1: number, w0: number, w1: number, r: number): Flat[] {
  const out: Flat[] = [];
  const rr = Math.min(r, (u1 - u0) / 2, (w1 - w0) / 2);
  const corners: [number, number, number][] = [
    [u1 - rr, w0 + rr, -90],
    [u1 - rr, w1 - rr, 0],
    [u0 + rr, w1 - rr, 90],
    [u0 + rr, w0 + rr, 180],
  ];
  for (const [cu, cw, a0] of corners) for (let k = 0; k <= 3; k++) {
    const a = ((a0 + (90 * k) / 3) * Math.PI) / 180;
    out.push([cu + rr * Math.cos(a), cw + rr * Math.sin(a)]);
  }
  return out;
}
const oriented = (points: Flat[]) => {
  let area = 0;
  for (let i = 0; i < points.length; i++) {
    const [ax, ay] = points[i]!;
    const [bx, by] = points[(i + 1) % points.length]!;
    area += ax * by - bx * ay;
  }
  return area < 0 ? [...points].reverse() : points;
};
function tube(points: Point3[], r: number, tone: Tone = "mid", bend = 2.6) {
  const fillet = G.fillet as unknown as (points: Point3[], radius: number, perArc: number, options: object) => Point3[];
  const route = fillet(points, Math.max(bend * r, 1.6), 7, { P, tube: r });
  return (TUBE.tubePieces(route, r, P, { maxLength: 400 }) as unknown[]).map((piece) => TUBE.tubeSvg(piece, { tone })).join("");
}
/** A pine on the landscape strip: trunk and three stacked cones. */
function tree(x: number, y: number, z: number, size = 1) {
  const s = size;
  const F = G.frameOf([x, y, z + 3 * s], Z, X, Y);
  const cone = (s0: number, s1: number, r: number) => S(G.solidOf([[s0, r], [s1, 0]], F, P, { steps: 28 }) as SolidPaths, "mid");
  return S(cyl(x, y, 0.75 * s, z, 3.4 * s, 14), "mid") + cone(0, 5.2 * s, 4.3 * s) + cone(2.8 * s, 7.8 * s, 3.4 * s) + cone(5.6 * s, 10.6 * s, 2.4 * s);
}

// --- the rail: a bent bar of rectangular section in the plane y = RAIL_Y ---------------------------

interface Station {
  c: [number, number];
  n: [number, number];
}

/** Stations along the rail's centerline from x0 to x1 (outward normals point away from the arc's center). */
function stations(x0: number, x1: number, count: number): Station[] {
  const b0 = Math.asin((x0 - CX) / RC);
  const b1 = Math.asin((x1 - CX) / RC);
  return Array.from({ length: count + 1 }, (_, i) => {
    const b = b0 + ((b1 - b0) * i) / count;
    const n: [number, number] = [Math.sin(b), Math.cos(b)];
    return { c: [CX + RC * n[0], CZ + RC * n[1]], n };
  });
}

/**
 * The bent bar as kit SolidPaths: fill, four shades plus the top bucket, creases where its front face meets a
 * visible side, and an outline along every edge between a visible and a hidden face.
 */
function bentBar(list: Station[], t: number, y0: number, y1: number): SolidPaths {
  const P3 = (s: Station, side: number, y: number): Point3 => [s.c[0] + side * t * s.n[0], y, s.c[1] + side * t * s.n[1]];
  const n = list.length - 1;
  const buckets: string[][] = [[], [], [], [], []];
  const fills: string[] = [];
  const outline: Flat[][] = [];
  const crease: Flat[][] = [];
  const push = (into: Flat[][], a: Point3, b: Point3) => into.push([at(a), at(b)]);
  const dot = (a: Point3, b: Point3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const front: Flat[] = [];
  for (const s of list) front.push(at(P3(s, 1, y1)));
  for (let i = n; i >= 0; i--) front.push(at(P3(list[i]!, -1, y1)));
  const frontPath = pathOf(oriented(front), true);
  fills.push(frontPath);
  buckets[G.bandOf(dot(Y, L))]!.push(frontPath);
  for (const side of [1, -1]) {
    const seen: boolean[] = [];
    const tones: number[] = [];
    for (let i = 0; i < n; i++) {
      const a = list[i]!;
      const b = list[i + 1]!;
      const normal: Point3 = [(side * (a.n[0] + b.n[0])) / 2, 0, (side * (a.n[1] + b.n[1])) / 2];
      seen.push(dot(normal, V) > 1e-6);
      tones.push(G.bandOf(dot(G.unit3(normal) as Point3, L)));
    }
    for (let i = 0; i < n; ) {
      if (!seen[i]) {
        i++;
        continue;
      }
      let j = i;
      while (j + 1 < n && seen[j + 1] && tones[j + 1] === tones[i]) j++;
      const lo: Flat[] = [];
      const hi: Flat[] = [];
      for (let k = i; k <= j + 1; k++) {
        lo.push(at(P3(list[k]!, side, y0)));
        hi.push(at(P3(list[k]!, side, y1)));
      }
      const d = pathOf(oriented([...lo, ...hi.reverse()]), true);
      buckets[tones[i]!]!.push(d);
      fills.push(d);
      i = j + 1;
    }
    for (let i = 0; i < n; i++) {
      const a = list[i]!;
      const b = list[i + 1]!;
      if (seen[i]) {
        push(outline, P3(a, side, y0), P3(b, side, y0));
        push(crease, P3(a, side, y1), P3(b, side, y1));
      } else push(outline, P3(a, side, y1), P3(b, side, y1));
      if (i > 0 && seen[i] !== seen[i - 1]) push(outline, P3(a, side, y0), P3(a, side, y1));
    }
    // End caps: the bar's two radial end faces.
    for (const [index, sign] of [[0, -1], [n, 1]] as const) {
      const s = list[index]!;
      const other = list[index === 0 ? 1 : n - 1]!;
      const tangent = G.unit3([(s.c[0] - other.c[0]) * 1, 0, (s.c[1] - other.c[1]) * 1]) as Point3;
      void sign;
      const capSeen = dot(tangent, V) > 1e-6;
      const sideSeen = seen[index === 0 ? 0 : n - 1]!;
      if (side === 1) {
        if (capSeen) {
          const quad = [P3(s, 1, y0), P3(s, 1, y1), P3(s, -1, y1), P3(s, -1, y0)].map(at);
          const d = pathOf(oriented(quad), true);
          buckets[G.bandOf(dot(tangent, L))]!.push(d);
          fills.push(d);
          push(outline, P3(s, 1, y0), P3(s, -1, y0));
          push(crease, P3(s, 1, y1), P3(s, -1, y1));
        } else push(outline, P3(s, 1, y1), P3(s, -1, y1));
      }
      if (capSeen !== sideSeen) push(outline, P3(s, side, y0), P3(s, side, y1));
    }
  }
  return {
    fill: fills.join(""),
    outline: chain(outline),
    crease: chain(crease),
    top: buckets[4]!.join(""),
    shades: buckets.slice(0, 4).map((list2) => list2.join("")),
  };
}

/** Joins short segments that share end points into polylines. */
function chain(segments: Flat[][]) {
  const key = ([x, y]: Flat) => `${Math.round(x * 20)},${Math.round(y * 20)}`;
  const left = segments.map((s) => [...s]);
  const lines: Flat[][] = [];
  while (left.length) {
    const line = left.pop()!;
    let grown = true;
    while (grown) {
      grown = false;
      for (let i = 0; i < left.length; i++) {
        const s = left[i]!;
        const head = key(line[0]!);
        const tail = key(line[line.length - 1]!);
        if (key(s[0]!) === tail) line.push(s[1]!);
        else if (key(s[1]!) === tail) line.push(s[0]!);
        else if (key(s[1]!) === head) line.unshift(s[0]!);
        else if (key(s[0]!) === head) line.unshift(s[1]!);
        else continue;
        left.splice(i, 1);
        grown = true;
        break;
      }
    }
    lines.push(line);
  }
  return lines.map((line) => pathOf(line)).join("");
}

/** A block aligned with the rail at orbit angle theta: `along` and `out` are spans in the tangent and normal directions. */
function railBlock(x: number, along: [number, number], out: [number, number], y0: number, y1: number) {
  const b = Math.asin((x - CX) / RC);
  const nrm: Point3 = [Math.sin(b), 0, Math.cos(b)];
  const tan: Point3 = [Math.cos(b), 0, -Math.sin(b)];
  const c: Point3 = [CX + RC * nrm[0], 0, CZ + RC * nrm[2]];
  const F = G.frameOf([c[0], y0, c[2]], Y, tan, nrm);
  const poly = [
    [along[0], out[0]],
    [along[1], out[0]],
    [along[1], out[1]],
    [along[0], out[1]],
  ];
  return { paths: G.prismOf(F, poly, 0, y1 - y0, P) as SolidPaths, point: (u: number, v: number, y: number): Point3 => add(add([c[0], y, c[2]], scale3(tan, u)), scale3(nrm, v)) };
}

// --- static art ---------------------------------------------------------------------------------

function boardArt(): Parts {
  const out: Parts = [];
  out.push(`<path class="iso-halo" d="${slab(BOARD, -BOARD_H - FOOT_H, BOARD_H, 8).fill}"/>`);
  const feet: [number, number][] = [];
  for (const fx of [BOARD.x + 18, BOARD.x + BOARD.w / 2, BOARD.x + BOARD.w - 18]) for (const fy of [BOARD.y + 15, BOARD.y + BOARD.d - 15]) feet.push([fx, fy]);
  feet.sort((a, b) => G.dot3([a[0], a[1], 0], V) - G.dot3([b[0], b[1], 0], V));
  for (const [x, y] of feet) out.push(S(cyl(x, y, 7, -BOARD_H - FOOT_H, 1.6), "lo") + S(cyl(x, y, 5.4, -BOARD_H - FOOT_H + 1.6, FOOT_H - 1.6), "mid"));
  out.push(S(slab(BOARD, -BOARD_H, BOARD_H, 8, 1.6), "mid", { inner: Ln(sideSeam(BOARD, -BOARD_H + 3, P, 8), "faint") }));
  out.push(Ln(planOutline(insetPlan(BOARD, 4.5), 0, P), "lo"));
  const screws: [number, number][] = [
    [BOARD.x + 9, BOARD.y + 9],
    [BOARD.x + BOARD.w - 9, BOARD.y + 9],
    [BOARD.x + 9, BOARD.y + BOARD.d - 9],
    [BOARD.x + BOARD.w - 9, BOARD.y + BOARD.d - 9],
  ];
  out.push(Ln(screws.map(([x, y]) => ring(x, y, 2.2, 0, P, 16)).join(""), "lo"), Dt(screws.map(([x, y]) => at([x, y, 0])), 0.5));
  return out;
}

/** The landscape strip along the front, with pines. Returns the strip and the trees separately (trees sort by depth). */
const STRIP: Plan = { x: BOARD.x + 8, y: 35.5, w: BOARD.w - 16, d: 8.5, r: 2 };
function stripArt(): Parts {
  const out: Parts = [];
  out.push(S(slab(STRIP, 0, 1.4, 4, 0.5), "lo"));
  // Hedgerows across the strip between fields, from edge to edge.
  for (const x of HEDGES) out.push(S(slab({ x, y: STRIP.y + 0.5, w: 1.4, d: STRIP.d - 1, r: 0.5 }, 1.4, 1.3, 2), "mid"));
  return out;
}
const HEDGES = [-110, -86, -24, 22, 80, 128, 164, 214, 246];
const TREES: [number, number, number][] = [
  [-78, 40.6, 0.75],
  [-60, 39.6, 1.1],
  [-50, 41.4, 0.7],
  [-40, 39.4, 0.8],
  [58, 40.2, 0.9],
  [100, 39.4, 1.05],
  [109, 41.4, 0.7],
  [150, 40.4, 0.8],
  [178, 41.2, 0.75],
  [190, 39.6, 1.1],
];
const BACK_TREES: [number, number, number][] = [
  [-84, -29, 1],
  [-14, -30, 0.9],
  [104, -29.5, 1.1],
  [212, -30, 0.95],
];

/** The ground ruler: kilometers from the terminal, ticks every 100 km, a major every 500. */
const RULER: Plan = { x: -5, y: 28.4, w: K * degOfKm(2400) + 9, d: 5, r: 0.8 };
/** The ground track: an inlay straight under the satellites' path, marked every 5 degrees like the rail. */
const TRACK_LINE: Plan = { x: X_A + 10, y: -7.6, w: X_B - X_A - 20, d: 3, r: 1.5 };
function groundTrackArt(): Parts {
  const ticks = topTicks(K * -10, K * 30 + 0.01, K * 5, 2, TRACK_LINE.y + TRACK_LINE.d, 0.3, [1.4, 2.4], P);
  return [S(slab(TRACK_LINE, 0, 0.3, 4), "lo", { crease: "none" }), Ln(ticks.minor, "lo"), Ln(ticks.major, "mid")];
}

function rulerArt(): Parts {
  const step = K * degOfKm(100);
  const ticks = topTicks(0, K * degOfKm(2400) + 0.01, step, 5, RULER.y, 0.8, [1.6, 3.2], P);
  return [
    S(slab(RULER, 0, 0.8, 3), "lo", { crease: "none" }),
    Ln(ticks.minor, "lo"),
    Ln(ticks.major, "mid"),
    Ln(onTop([[0, RULER.y], [0, RULER.y + 4.2]], 0.8, P), "hi"),
  ];
}

/** A label plate with three rule lines that stand for printed text. */
const PLATE: Plan = { x: 204, y: 27.4, w: 40, d: 6.6, r: 1.2 };
function plateArt(): Parts {
  const rows = [0, 1, 2]
    .map((row) => onTop([[PLATE.x + 6, PLATE.y + 1.8 + row * 1.5], [PLATE.x + (row === 1 ? 24 : row === 2 ? 30 : 34), PLATE.y + 1.8 + row * 1.5]], 0.8, P))
    .join("");
  return [
    S(slab(PLATE, 0, 0.8, 4), "lo", { crease: "none" }),
    Ln(planOutline(insetPlan(PLATE, 1.1), 0.8, P), "faint"),
    Ln(rows, "lo", true),
    Dt([at([PLATE.x + 2.6, PLATE.y + PLATE.d / 2, 0.8]), at([PLATE.x + PLATE.w - 2.6, PLATE.y + PLATE.d / 2, 0.8])], 0.45),
  ];
}

/** The slot the gateway sled runs in, its end stops, and the junction box and fiber at its far end. */
const TRACK: Plan = { x: 12, y: GATE_Y - 2.6, w: 168, d: 5.2, r: 2.6 };
const JBOX: Plan = { x: 186, y: GATE_Y - 5, w: 11, d: 10, r: 1 };
function trackArt(): Parts {
  const out: Parts = [];
  out.push(S(slab(TRACK, -0.01, 0.02, 6), "lo", { crease: "none" }));
  out.push(Ln(planOutline(insetPlan(TRACK, 1.2), 0, P, 6), "faint"));
  for (const x of [TRACK.x - 3.4, TRACK.x + TRACK.w + 0.6]) {
    const plan: Plan = { x, y: GATE_Y - 4.4, w: 2.8, d: 8.8, r: 0.6 };
    out.push(S(slab(plan, 0, 3, 3, 0.4), "mid"), Dt([at([x + 1.4, GATE_Y - 2.4, 3]), at([x + 1.4, GATE_Y + 2.4, 3])], 0.42));
  }
  // Junction box at the track's far end, where the fiber from the sled comes up out of the board.
  out.push(S(slab(JBOX, 0, 6.5, 3, 0.5), "mid", { inner: Ln(sideSeam(JBOX, 5, P, 3), "faint") }));
  out.push(Ln(planOutline(insetPlan(JBOX, 1.4), 6.5, P, 3), "faint"));
  out.push(Dt([at([JBOX.x + 1.8, JBOX.y + 1.8, 6.5]), at([JBOX.x + JBOX.w - 1.8, JBOX.y + JBOX.d - 1.8, 6.5])], 0.42));
  // The backbone fiber: out of the box's +x face, along the board to a gland on its end, then off the board.
  const edge = BOARD.x + BOARD.w;
  const run: Point3[] = [
    [JBOX.x + JBOX.w, GATE_Y, 3],
    [JBOX.x + JBOX.w + 10, GATE_Y, 3],
    [JBOX.x + JBOX.w + 18, GATE_Y, 1.0],
    [edge - 3.4, GATE_Y, 1.0],
  ];
  out.push(S(discAlong([JBOX.x + JBOX.w, GATE_Y, 3], X, 0, 1.4, 1.5), "mid"));
  out.push(tube([[JBOX.x + JBOX.w + 1.4, GATE_Y, 3], ...run.slice(1)], 0.6, "mid"));
  // Gland block on the board's end face, and the tail that leaves the board with its plug.
  out.push(S(slab({ x: edge - 3.4, y: GATE_Y - 3, w: 3.4, d: 6, r: 0.6 }, 0, 2.4, 3, 0.3), "mid"));
  out.push(S(slab({ x: edge, y: GATE_Y - 2.4, w: 1.4, d: 4.8, r: 0.5 }, -4.4, 5.4, 3), "mid"));
  out.push(tube([[edge + 1.4, GATE_Y, -1.8], [edge + 4.6, GATE_Y, -1.8], [edge + 4.6, GATE_Y, -13]], 0.6, "mid"));
  out.push(S(discAlong([edge + 4.6, GATE_Y, -13], [0, 0, -1], 0, 3, 1.25), "mid"));
  out.push(S(discAlong([edge + 4.6, GATE_Y, -16], [0, 0, -1], 0, 1.6, 0.8), "mid"));
  return out;
}

/** End posts at both horizons, with clamps; two slender posts under the arch. */
function postArt(): { posts: Parts; clamps: Parts } {
  const posts: Parts = [];
  const clamps: Parts = [];
  const ends: [number, number][] = [
    [X_A, 1],
    [X_B, -1],
  ];
  for (const [x, dir] of ends) {
    // The clamp is a block aligned with the rail end; it runs 9 units up the rail.
    const block = railBlock(x, dir > 0 ? [-2.2, 9] : [-9, 2.2], [-RAIL_T - 1.4, RAIL_T + 1.4], RAIL_BACK - 1, RAIL_FRONT + 1);
    const low = Math.min(block.point(dir > 0 ? -2.2 : 2.2, -RAIL_T - 1.4, 0)[2], block.point(dir > 0 ? 9 : -9, -RAIL_T - 1.4, 0)[2]);
    const px = block.point(dir > 0 ? 2.5 : -2.5, -RAIL_T - 1.4, 0)[0];
    const foot: Plan = { x: px - 9, y: RAIL_Y - 9, w: 18, d: 18, r: 2 };
    posts.push(S(slab(foot, 0, 2, 4, 0.5), "lo"), Dt(G.dot3([1, 0, 0], V) > 0 ? [at([foot.x + 3, foot.y + 3, 2]), at([foot.x + 15, foot.y + 15, 2]), at([foot.x + 15, foot.y + 3, 2]), at([foot.x + 3, foot.y + 15, 2])] : [], 0.45));
    const column: Plan = { x: px - 3.6, y: RAIL_Y - 3.6, w: 7.2, d: 7.2, r: 1.2 };
    const top = Z_END;
    void low;
    posts.push(S(slab(column, 2, top - 2, 3, 0.5), "mid", { inner: Ln(sideSeam(column, 8, P, 3) + sideSeam(column, top - 6, P, 3), "faint") }));
    clamps.push(S(block.paths, "mid"));
    const bolts = [block.point(dir > 0 ? 1 : -1, RAIL_T + 0.1, RAIL_FRONT + 1), block.point(dir > 0 ? 6 : -6, RAIL_T + 0.1, RAIL_FRONT + 1)];
    void bolts;
    clamps.push(Dt([at(block.point(dir > 0 ? 1.2 : -1.2, 0, RAIL_FRONT + 1)), at(block.point(dir > 0 ? 6.6 : -6.6, 0, RAIL_FRONT + 1))], 0.5));
  }
  return { posts, clamps };
}

/** The rail with its scale of degrees (ticks every degree, a major every five, the zenith mark) and the two mask stops. */
const RAIL_STATIONS = stations(X_A, X_B, 220);
function railArt(): Parts {
  const out: Parts = [];
  const bar = bentBar(RAIL_STATIONS, RAIL_T, RAIL_BACK, RAIL_FRONT);
  const minor: string[] = [];
  const major: string[] = [];
  let zero = "";
  for (let th = Math.ceil(TH_A); th <= TH_B; th++) {
    if (th === TH_A || th === TH_B) continue;
    const x = K * th;
    const b = Math.asin((x - CX) / RC);
    const n: [number, number] = [Math.sin(b), Math.cos(b)];
    const c: [number, number] = [CX + RC * n[0], CZ + RC * n[1]];
    const big = th % 5 === 0;
    const len = th === 0 ? 3.6 : big ? 2.6 : 1.4;
    const d = seg([c[0] + RAIL_T * n[0], RAIL_FRONT, c[1] + RAIL_T * n[1]], [c[0] + (RAIL_T - len) * n[0], RAIL_FRONT, c[1] + (RAIL_T - len) * n[1]]);
    if (th === 0) zero = d;
    else (big ? major : minor).push(d);
  }
  out.push(S(bar, "mid", { inner: Ln(minor.join(""), "lo") + Ln(major.join(""), "mid") + Ln(zero, "hi") }));
  // Mask stops: riders on the rail's outer face at +/- lambda_c, where the terminal's 25 deg mask cuts the orbit.
  for (const th of [-LAMBDA_C, LAMBDA_C]) {
    const block = railBlock(K * th, [-1.6, 1.6], [RAIL_T, RAIL_T + 1.8], RAIL_BACK - 0.6, RAIL_FRONT + 0.6);
    out.push(S(block.paths, "hi"));
    out.push(Ln(seg(block.point(0, RAIL_T + 1.8, RAIL_FRONT + 0.6), block.point(0, RAIL_T - 2.4, RAIL_FRONT + 0.6)), "hi"));
  }
  return out;
}

// --- the operator's console at the front left: a play button, a knob that sets the satellites' position,
// and a lever that slides the gateway. The live code turns the knob's pointer and throws the lever.

const DESK: Plan = { x: -126, y: 12.5, w: 35, d: 17, r: 1.6 };
const DESK_TOP = 7;
const BUTTON: [number, number] = [-119, 21];
const KNOB: [number, number] = [-107.6, 21];
const KNOB_TOP = DESK_TOP + 1 + 3.2;
const LEVER: [number, number] = [-97.4, 21];
export const LAMP: Flat = at([BUTTON[0], DESK.y + 3.2, DESK_TOP + 0.6]);
/** Knob angle (radians, 0 toward -y, clockwise from above) for a position u in [0, 1]. */
export const knobAngle = (u: number) => ((-135 + 270 * Math.max(0, Math.min(1, u))) * Math.PI) / 180;
export function knobPointer(u: number) {
  const a = knobAngle(u);
  return onTop([[KNOB[0] - 0.8 * Math.sin(a), KNOB[1] + 0.8 * Math.cos(a)], [KNOB[0] + 2.5 * Math.sin(a), KNOB[1] - 2.5 * Math.cos(a)]], KNOB_TOP, P);
}
function leverSvg(dir: number) {
  const pivot: Point3 = [LEVER[0], LEVER[1], DESK_TOP + 1.8];
  const axis = G.unit3([dir * 0.62, 0, 0.78]) as Point3;
  const tip = add(pivot, scale3(axis, 5.4));
  return S(discAlong(pivot, axis, 0, 5.4, 0.45), "mid", { crease: "none" }) + S(G.sphereOf(tip, 1.1, P, { steps: 24 }) as SolidPaths, "hi");
}
export const LEVERS = { near: leverSvg(-1), far: leverSvg(1) };
function consoleArt(): Parts {
  const out: Parts = [];
  out.push(S(slab(DESK, 0, DESK_TOP, 4, 0.6), "mid", { inner: Ln(sideSeam(DESK, 1.4, P, 4), "faint") }));
  const panel = insetPlan(DESK, 2);
  out.push(Ln(planOutline(panel, DESK_TOP, P, 4), "faint"));
  out.push(Dt([[panel.x + 1.4, panel.y + 1.4], [panel.x + panel.w - 1.4, panel.y + 1.4], [panel.x + 1.4, panel.y + panel.d - 1.4], [panel.x + panel.w - 1.4, panel.y + panel.d - 1.4]].map(([x, y]) => at([x, y, DESK_TOP])), 0.42));
  // Play button: bezel and cap, with its pilot lamp's bezel.
  out.push(S(cyl(BUTTON[0], BUTTON[1], 3.4, DESK_TOP, 0.8, 32, 0.3), "mid"));
  out.push(S(cyl(BUTTON[0], BUTTON[1], 2.4, DESK_TOP + 0.8, 1.4, 28, 0.3), "hi", { crease: "lo" }));
  out.push(S(cyl(BUTTON[0], DESK.y + 3.2, 1.1, DESK_TOP, 0.6, 18), "mid"));
  // Knob: a dial ring with ticks over 270 degrees, a skirt, and a knurled body.
  const ticks = topTicksRadial(KNOB[0], KNOB[1], 6.2, 16, 4, DESK_TOP, [0.8, 1.5]);
  out.push(Ln(ring(KNOB[0], KNOB[1], 6.2, DESK_TOP, P, 48) + ticks.minor, "lo"), Ln(ticks.major, "mid"));
  out.push(S(cyl(KNOB[0], KNOB[1], 4.2, DESK_TOP, 1, 36, 0.3), "mid"));
  out.push(S(cyl(KNOB[0], KNOB[1], 3, DESK_TOP + 1, 3.2, 32, 0.3), "mid", { inner: Ln(knurlLines(KNOB[0], KNOB[1], 3, DESK_TOP + 1, KNOB_TOP, 30), "lo") }));
  // Lever switch: a plate with two screws and a pivot boss (the lever itself is drawn live).
  const plate: Plan = { x: LEVER[0] - 2.4, y: LEVER[1] - 3.6, w: 4.8, d: 7.2, r: 0.8 };
  out.push(S(slab(plate, DESK_TOP, 0.6, 3, 0.2), "mid"));
  out.push(Dt([at([LEVER[0], plate.y + 1.1, DESK_TOP + 0.6]), at([LEVER[0], plate.y + plate.d - 1.1, DESK_TOP + 0.6])], 0.4));
  out.push(S(cyl(LEVER[0], LEVER[1], 1.3, DESK_TOP + 0.6, 1.2, 18), "mid"));
  // The console's cable: out of its +x face and down into a grommet in the board.
  const cx = DESK.x + DESK.w;
  out.push(S(discAlong([cx, DESK.y + 5, 3], X, 0, 1, 1.2), "mid"));
  out.push(tube([[cx + 1, DESK.y + 5, 3], [cx + 4.6, DESK.y + 5, 3], [cx + 4.6, DESK.y + 5, 0.7]], 0.5, "mid", 2.4));
  out.push(S(cyl(cx + 4.6, DESK.y + 5, 1.5, 0, 0.7, 18), "mid"));
  return out;
}
function topTicksRadial(cx: number, cy: number, radius: number, count: number, every: number, z: number, lengths: [number, number]) {
  const minor: string[] = [];
  const major: string[] = [];
  for (let i = 0; i <= count; i++) {
    const a = knobAngle(i / count);
    const len = i % every === 0 ? lengths[1] : lengths[0];
    const d = onTop([[cx + radius * Math.sin(a), cy - radius * Math.cos(a)], [cx + (radius + len) * Math.sin(a), cy - (radius + len) * Math.cos(a)]], z, P);
    (i % every === 0 ? major : minor).push(d);
  }
  return { minor: minor.join(""), major: major.join("") };
}
function knurlLines(cx: number, cy: number, r: number, z0: number, z1: number, count: number) {
  const out: string[] = [];
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2;
    const nx = Math.cos(a);
    const ny = Math.sin(a);
    const f = nx * V[0] + ny * V[1];
    if (f < 0.25) continue;
    out.push(seg([cx + r * nx, cy + r * ny, z0 + 0.4], [cx + r * nx, cy + r * ny, z1 - 0.4]));
  }
  return out.join("");
}

// --- the house with the user terminal on its roof --------------------------------------------------

const HOUSE: Plan = { x: -13, y: 6, w: 26, d: 20, r: 0.4 };
const WALL_H = 20;
const ROOF: Plan = { x: -14.6, y: 4.4, w: 29.2, d: 23.2, r: 0.6 };
const ROOF_TOP = WALL_H + 1.8;
const PANEL: Plan = { x: -6, y: 10.5, w: 12, d: 9, r: 1.2 };
const PANEL_Z = ROOF_TOP + 4.2;
const PANEL_TOP = PANEL_Z + 1.4;
/** Center of the terminal's phased-array aperture: where the user beam starts. */
export const TERMINAL_AP: Point3 = [0, PANEL.y + PANEL.d / 2, PANEL_TOP];

function houseArt(): Parts {
  const out: Parts = [];
  const plinth: Plan = { x: -13.8, y: 5.2, w: 27.6, d: 21.6, r: 0.5 };
  out.push(S(slab(plinth, 0, 1.6, 3, 0.4), "lo"));
  const walls = slab(HOUSE, 1.6, WALL_H - 1.6, 3);
  out.push(S(walls, "mid", { inner: Ln(sideSeam(HOUSE, WALL_H - 2.2, P, 3), "faint") }));
  // Front (+y) face: door with a step and knob, two windows with mullions.
  const fy = HOUSE.y + HOUSE.d;
  out.push(S(slab({ x: -4.6, y: fy, w: 9.2, d: 2.6, r: 0.4 }, 0, 1.6, 3), "lo"));
  out.push(S(slab({ x: -3.2, y: fy, w: 6.4, d: 0.5, r: 0.2 }, 1.6, 10.4, 2), "mid", { inner: Ln(faceRect(-2.2, 2.2, fy + 0.5, 6.6, 10.8, 0.4) + faceRect(-2.2, 2.2, fy + 0.5, 2.6, 5.8, 0.4), "faint") }));
  out.push(Dt([at([2.2, fy + 0.5, 6.2])], 0.5, "hi"));
  for (const wx of [-10.6, 5.6]) {
    out.push(S(slab({ x: wx, y: fy, w: 5, d: 0.5, r: 0.2 }, 8.2, 6.6, 2), "mid", { inner: Ln(seg([wx + 2.5, fy + 0.5, 8.2], [wx + 2.5, fy + 0.5, 14.8]) + seg([wx, fy + 0.5, 11.5], [wx + 5, fy + 0.5, 11.5]), "lo") }));
    out.push(S(slab({ x: wx - 0.5, y: fy, w: 6, d: 1.2, r: 0.2 }, 7.4, 0.8, 2), "mid"));
  }
  // Right (+x) face: a window, and the router box with the terminal's cable.
  const rx = HOUSE.x + HOUSE.w;
  out.push(S(slab({ x: rx, y: 18.4, w: 0.5, d: 5, r: 0.2 }, 8.2, 6.6, 2), "mid", { inner: Ln(seg([rx + 0.5, 20.9, 8.2], [rx + 0.5, 20.9, 14.8]) + seg([rx + 0.5, 18.4, 11.5], [rx + 0.5, 23.4, 11.5]), "lo") }));
  out.push(S(slab({ x: rx, y: 17.9, w: 1.2, d: 6, r: 0.2 }, 7.4, 0.8, 2), "mid"));
  const router: Plan = { x: rx, y: 9, w: 2.2, d: 5, r: 0.5 };
  out.push(S(slab(router, 6, 4.4, 2, 0.3), "mid"));
  out.push(Dt([at([rx + 2.2, 10.4, 7.6]), at([rx + 2.2, 11.6, 7.6]), at([rx + 2.2, 12.8, 7.6])], 0.36, "hi"));
  // Roof slab with a coping groove, and the terminal on a mast on a base plate.
  out.push(S(slab(ROOF, WALL_H, ROOF_TOP - WALL_H, 3, 0.5), "mid"));
  out.push(Ln(planOutline(insetPlan(ROOF, 1.8), ROOF_TOP, P, 3), "faint"));
  const vent: Plan = { x: -11.4, y: 6.6, w: 4.4, d: 3.4, r: 0.6 };
  out.push(S(slab(vent, ROOF_TOP, 2.2, 3, 0.3), "mid"));
  out.push(Ln(planOutline(insetPlan(vent, 0.9), ROOF_TOP + 2.2, P, 3), "faint"));
  const base: Plan = { x: -3.6, y: 12.6, w: 7.2, d: 5, r: 0.8 };
  out.push(S(slab(base, ROOF_TOP, 0.8, 3, 0.3), "mid"));
  out.push(Dt([at([base.x + 1.2, base.y + 1.2, ROOF_TOP + 0.8]), at([base.x + base.w - 1.2, base.y + base.d - 1.2, ROOF_TOP + 0.8])], 0.4));
  out.push(S(cyl(0, 15.1, 0.9, ROOF_TOP + 0.8, PANEL_Z - ROOF_TOP - 1.6, 16), "mid"));
  out.push(S(cyl(0, 15.1, 1.8, PANEL_Z - 0.8, 0.8, 18), "mid"));
  // Cable: from the base plate's +x face along the roof, over its edge, down the wall to the router.
  out.push(S(discAlong([base.x + base.w, 15.1, ROOF_TOP + 0.45], X, 0, 0.9, 0.75), "mid"));
  out.push(
    tube(
      [
        [base.x + base.w + 0.9, 15.1, ROOF_TOP + 0.45],
        [ROOF.x + ROOF.w - 1.4, 15.1, ROOF_TOP + 0.45],
        [ROOF.x + ROOF.w + 0.7, 15.1, ROOF_TOP - 1],
        [ROOF.x + ROOF.w + 0.7, 15.1, WALL_H - 1.4],
        [rx + 0.7, 13.4, WALL_H - 3.2],
        [rx + 0.7, 11.5, 10.4],
      ],
      0.45,
      "mid",
      2.2,
    ),
  );
  out.push(S(discAlong([rx + 0.7, 11.5, 10.4], [0, 0, 1], 0, 0.9, 0.8), "mid"));
  // The flat terminal: the one user antenna in the figure, its array elements as a dot grid.
  out.push(S(slab(PANEL, PANEL_Z, PANEL_TOP - PANEL_Z, 3, 0.4), "hi", { crease: "lo" }));
  out.push(Ln(planOutline(insetPlan(PANEL, 0.9), PANEL_TOP, P, 3), "lo"));
  out.push(Dt(dotGrid(PANEL.x + 1.8, PANEL.y + 1.8, 7, 5, 1.4, PANEL_TOP, P), 0.28, "mid"));
  return out;
}

// --- the gateway sled (built at the near position; the live code moves it) ---------------------------

export const GATE_NEAR = gateX(667);
const gx = GATE_NEAR;
const SLED: Plan = { x: gx - 23, y: GATE_Y - 15, w: 50, d: 30, r: 2 };
const SLED_TOP = 3;
const PED: [number, number] = [gx - 8, GATE_Y + 5];
const PED_TOP = 22;
/** The dish turns about this point (the elevation axle on top of the pedestal). */
export const DISH_HUB: Point3 = [PED[0], PED[1], 26.4];
const RACK: Plan = { x: gx + 8, y: GATE_Y - 12, w: 13, d: 11, r: 0.6 };
const RACK_TOP = 31;
const RACK_FRONT = RACK.y + RACK.d;
/** Where the waveguide from the pedestal lands on the rack, and the points of its run (for the packet). */
export const GATE_CABLE: Point3[] = [
  [PED[0] + 4.2, PED[1], 6.6],
  [gx + 0.4, PED[1], 6.6],
  [gx + 9.6, RACK_FRONT + 3.6, 6.6],
  [gx + 9.6, RACK_FRONT, 6.6],
];

function sledArt(): Parts {
  const out: Parts = [];
  out.push(`<path class="iso-halo" d="${slab(SLED, 0, SLED_TOP, 4).fill}"/>`);
  out.push(S(slab(SLED, 0, SLED_TOP, 4, 0.7), "mid", { inner: Ln(sideSeam(SLED, 1.1, P, 4), "faint") }));
  out.push(Ln(planOutline(insetPlan(SLED, 2.2), SLED_TOP, P, 4), "faint"));
  const corners: Flat[] = [
    [SLED.x + 4, SLED.y + 4],
    [SLED.x + SLED.w - 4, SLED.y + 4],
    [SLED.x + 4, SLED.y + SLED.d - 4],
    [SLED.x + SLED.w - 4, SLED.y + SLED.d - 4],
  ];
  out.push(Dt(corners.map(([x, y]) => at([x, y, SLED_TOP])), 0.5));
  // Pointer: a tongue from the sled's front edge to the ground ruler, with its index line.
  const tongue: Plan = { x: gx - 1.4, y: SLED.y + SLED.d, w: 2.8, d: RULER.y - (SLED.y + SLED.d) + 0.6, r: 0.5 };
  out.push(S(slab(tongue, 1.2, 0.8, 2), "mid"));
  out.push(Ln(onTop([[gx, SLED.y + SLED.d + 0.6], [gx, RULER.y + 0.6]], 2, P), "hi"));
  // Equipment rack: door with vent slots, status lights and a handle; seams on its side.
  out.push(S(slab(RACK, SLED_TOP, RACK_TOP - SLED_TOP, 3, 0.5), "mid", { inner: Ln(sideSeam(RACK, SLED_TOP + 1.6, P, 3) + sideSeam(RACK, RACK_TOP - 2.4, P, 3), "faint") }));
  out.push(Ln(planOutline(insetPlan(RACK, 1.6), RACK_TOP, P, 3), "faint"));
  const door = { x0: RACK.x + 1.2, x1: RACK.x + RACK.w - 1.2, z0: SLED_TOP + 2.4, z1: RACK_TOP - 3.2 };
  out.push(S(slab({ x: door.x0, y: RACK_FRONT, w: door.x1 - door.x0, d: 0.4, r: 0.3 }, door.z0, door.z1 - door.z0, 2), "mid"));
  const vents = [0, 1, 2, 3, 4, 5].map((i) => faceRect(door.x0 + 1.6, door.x1 - 4.2, RACK_FRONT + 0.4, door.z0 + 2 + i * 1.6, door.z0 + 2.7 + i * 1.6, 0.3)).join("");
  out.push(Ln(vents, "lo"));
  out.push(Ln(faceRect(door.x0 + 1.6, door.x1 - 4.2, RACK_FRONT + 0.4, door.z1 - 6.2, door.z1 - 1.6, 0.4), "faint"));
  out.push(Dt([0, 1, 2].map((i) => at([door.x0 + 2.6 + i * 1.6, RACK_FRONT + 0.4, door.z1 - 3.9])), 0.36, "hi"));
  out.push(S(slab({ x: door.x1 - 2.6, y: RACK_FRONT + 0.4, w: 1, d: 0.8, r: 0.3 }, door.z0 + 6, 9, 2), "mid"));
  const sx = RACK.x + RACK.w;
  out.push(Ln(seg([sx, RACK.y + RACK.d / 2, SLED_TOP], [sx, RACK.y + RACK.d / 2, RACK_TOP]), "faint"));
  out.push(Ln(sideRect(sx, RACK.y + 1.6, RACK.y + 4.4, RACK_TOP - 9, RACK_TOP - 4, 0.3), "faint"));
  // Fiber from the rack's side to a grommet in the sled deck (it runs under the board to the junction box).
  const grom: Point3 = [sx + 3.2, RACK.y + 3, SLED_TOP];
  out.push(S(discAlong([sx, RACK.y + 3, 8], X, 0, 1.1, 1.3), "mid"));
  out.push(tube([[sx + 1.1, RACK.y + 3, 8], [grom[0], RACK.y + 3, 8], [grom[0], RACK.y + 3, SLED_TOP + 0.9]], 0.6, "mid", 2.4));
  out.push(S(cyl(grom[0], grom[1], 1.6, SLED_TOP, 0.9, 18), "mid"));
  // Pedestal: flange with bolts, column with seams, azimuth bearing, head.
  out.push(S(cyl(PED[0], PED[1], 7.2, SLED_TOP, 1.6, 36, 0.4), "mid"));
  out.push(Dt(Array.from({ length: 8 }, (_, i) => (i * Math.PI) / 4).filter((a) => Math.cos(a) * V[0] + Math.sin(a) * V[1] > -0.3).map((a) => at([PED[0] + 6 * Math.cos(a), PED[1] + 6 * Math.sin(a), SLED_TOP + 1.6])), 0.42));
  out.push(S(cyl(PED[0], PED[1], 4.2, SLED_TOP + 1.6, PED_TOP - SLED_TOP - 1.6, 32), "mid", { inner: Ln(sideArc(PED[0], PED[1], 4.2, 12, P, 20), "faint") }));
  out.push(S(cyl(PED[0], PED[1], 5.2, PED_TOP, 2.2, 32, 0.4), "mid", { inner: Ln(sideArc(PED[0], PED[1], 5.2, PED_TOP + 1.1, P, 20), "faint") }));
  out.push(S(cyl(PED[0], PED[1], 3.4, PED_TOP + 2.2, 1.8, 24), "mid"));
  // Waveguide from the pedestal to the rack, with connectors at both ends.
  out.push(S(discAlong(GATE_CABLE[0]!, X, 0, 1.2, 1.2), "mid"));
  out.push(tube([[GATE_CABLE[0]![0] + 1.2, PED[1], 6.6], ...GATE_CABLE.slice(1, 3), [gx + 9.6, RACK_FRONT + 1.2, 6.6]], 0.75, "mid", 3));
  out.push(S(discAlong([gx + 9.6, RACK_FRONT + 1.2, 6.6], [0, -1, 0], 0, 1.2, 1.25), "mid"));
  return out;
}

// --- the dish (rebuilt when it turns) ---------------------------------------------------------------

const FOCAL = 8.4;
const RIM = 13.5;
const DEPTH = (RIM * RIM) / (4 * FOCAL);
const HUB_OFF = 3.4;
const DISH_PROFILE: [number, number, number?][] = (() => {
  const out: [number, number, number?][] = [];
  for (let i = 0; i <= 6; i++) {
    const r = 1.4 + ((RIM - 1.4) * i) / 6;
    out.push([(r * r) / (4 * FOCAL), r, i > 0 && i < 6 ? 1 : 0]);
  }
  return out;
})();

/** World position of the feed horn (the dish's focus) for a dish pointing along `axis` at the near position. */
export const feedOf = (axis: Point3): Point3 => add(DISH_HUB, scale3(axis, HUB_OFF + FOCAL + 0.8));
export const vertexOf = (axis: Point3): Point3 => add(DISH_HUB, scale3(axis, HUB_OFF));

/** The dish, yoke, feed horn and struts for a pointing axis, as an SVG string at the near position. */
export function dishSvg(axis: Point3): string {
  const F = G.frameAlong(add(DISH_HUB, scale3(axis, HUB_OFF)), axis);
  const facing = G.dot3(axis, V) > 0;
  const reflector = G.solidOf(DISH_PROFILE, F, P, { steps: 44, smooth: { rows: 2 } }) as SolidPaths;
  const rings = facing ? G.circleOf(F, (7 * 7) / (4 * FOCAL), 7, P) + G.circleOf(F, (10.5 * 10.5) / (4 * FOCAL), 10.5, P) : "";
  const rim = facing ? G.circleOf(F, DEPTH, RIM - 0.9, P) : "";
  const back = G.disc(-HUB_OFF + 0.4, 0.2, 2.2, F, P) as SolidPaths;
  const hub = G.sphereOf(DISH_HUB, 2.6, P, { steps: 24 }) as SolidPaths;
  const horn = G.solidOf([[FOCAL - 0.6, 0.9], [FOCAL + 1.2, 1.7], [FOCAL + 1.6, 1.7]], F, P, { steps: 20, smooth: false }) as SolidPaths;
  const strutEnds = [90, 210, 330].map((deg) => {
    const a = (deg * Math.PI) / 180;
    return [G.pointOf(F, DEPTH, RIM - 0.4, a), G.pointOf(F, FOCAL, 1.2, a)] as [Point3, Point3];
  });
  const struts = Ln(strutEnds.map(([a, b]) => seg(a, b)).join(""), "mid");
  const feedParts = struts + S(horn, "mid");
  const dish = S(reflector, "hi", { inner: Ln(rings, "faint") + Ln(rim, "lo") });
  const yoke = S(hub, "mid") + S(back, "mid");
  return facing ? yoke + dish + feedParts : feedParts + dish + yoke;
}

// --- a satellite (built at its pin: x = 0, z = 0 on the rail's centerline) ---------------------------

const SAT_Y = -6;
const HANG = 18;
const BUS: Plan = { x: -6, y: SAT_Y - 4, w: 12, d: 8, r: 0.8 };
const BUS_TOP = -HANG;
const BUS_BOT = -HANG - 4;
/** Apertures in the satellite's own frame (add the pin's world position). */
export const SAT_USER: Point3 = [-1.4, SAT_Y, BUS_BOT - 1.2];
export const SAT_FEED: Point3 = [3.6, SAT_Y + 0.6, BUS_BOT - 1.8];
export const SAT_LASER_L: Point3 = [-8.6, SAT_Y + 5.4, BUS_BOT + 1.2];
export const SAT_LASER_R: Point3 = [8.6, SAT_Y + 5.4, BUS_BOT + 1.2];
export const satPin = (theta: number): Point3 => [K * theta, 0, railZ(K * theta)];

function satArt(): string {
  const out: Parts = [];
  // Clamp roller on the rail's front face, its pin, and the hanger arm and rod.
  out.push(S(discAlong([0, RAIL_FRONT, 0], Y, 0, 1.4, 3.1), "mid"));
  out.push(S(discAlong([0, RAIL_FRONT, 0], Y, 1.4, 2.4, 1.3), "mid"));
  out.push(S(slab({ x: -1.1, y: RAIL_FRONT + 2.4, w: 2.2, d: SAT_Y + 1.2 - (RAIL_FRONT + 2.4), r: 0.4 }, -1.1, 2.2, 2), "mid"));
  // Left wing and boom (farther than the bus).
  const wingZ = BUS_TOP - 1.8;
  const wing = (sign: number) => {
    const x0 = sign > 0 ? 8.6 : -20.6;
    const plan: Plan = { x: x0, y: SAT_Y - 4.6, w: 12, d: 8.6, r: 0.3 };
    const cells = [3, 6, 9].map((dx) => onTop([[x0 + dx, plan.y], [x0 + dx, plan.y + plan.d]], wingZ + 0.6, P)).join("") + onTop([[x0, plan.y + plan.d / 2], [x0 + 12, plan.y + plan.d / 2]], wingZ + 0.6, P);
    const boom = discAlong([sign * 6, SAT_Y, wingZ + 0.3], [sign, 0, 0], 0, 2.6, 0.55);
    const yoke = slab({ x: sign > 0 ? 8.6 : -9.4, y: SAT_Y - 1.6, w: 0.8, d: 3.2, r: 0.2 }, wingZ - 0.2, 1, 2);
    return S(boom, "mid") + S(yoke, "mid") + S(slab(plan, wingZ, 0.6, 2), "hi", { crease: "lo", inner: "" }) + Ln(cells, "lo");
  };
  out.push(wing(-1));
  // Under the bus: the user phased array and the gateway antenna (drawn first; the bus hides their tops).
  out.push(S(slab({ x: -5, y: SAT_Y - 3.4, w: 7.2, d: 6.8, r: 0.4 }, BUS_BOT - 1.2, 1.2, 2), "mid"));
  out.push(S(cyl(SAT_FEED[0], SAT_FEED[1], 1.6, BUS_BOT - 1.8, 1.8, 18), "mid"));
  // Bus: seam, deck outline, screws; the hanger rod stands on its top.
  out.push(S(slab(BUS, BUS_BOT, BUS_TOP - BUS_BOT, 3, 0.5), "hi", { crease: "lo", inner: Ln(sideSeam(BUS, BUS_BOT + 1.4, P, 3), "faint") }));
  out.push(Ln(planOutline(insetPlan(BUS, 1.2), BUS_TOP, P, 3), "faint"));
  out.push(Dt([at([BUS.x + 1.6, BUS.y + 1.6, BUS_TOP]), at([BUS.x + BUS.w - 1.6, BUS.y + BUS.d - 1.6, BUS_TOP]), at([BUS.x + BUS.w - 1.6, BUS.y + 1.6, BUS_TOP])], 0.4));
  out.push(S(cyl(0, SAT_Y, 1.5, BUS_TOP, 0.9, 16), "mid"));
  out.push(S(cyl(0, SAT_Y, 0.75, BUS_TOP + 0.9, -1.1 - BUS_TOP - 0.9, 14), "mid"));
  out.push(wing(1));
  // Laser terminals on brackets at the bus's front corners, lenses facing along the rail.
  for (const sign of [-1, 1]) {
    const lens = sign > 0 ? SAT_LASER_R : SAT_LASER_L;
    out.push(S(slab({ x: sign > 0 ? 3.4 : -5.6, y: SAT_Y + 4, w: 2.2, d: 1.6, r: 0.3 }, lens[2] - 1, 2, 2), "mid"));
    out.push(S(discAlong([sign * 4.4, lens[1], lens[2]], [sign, 0, 0], 0, 4.2, 1.2), "mid"));
    out.push(S(discAlong([sign * 8.6, lens[1], lens[2]], [-sign, 0, 0], 0, 0.6, 1.45), "mid"));
  }
  return out.join("");
}

// --- assembled layers -----------------------------------------------------------------------------

const postsAndClamps = postArt();
export const ART = {
  board: [...boardArt(), ...groundTrackArt(), ...trackArt(), ...rulerArt(), ...plateArt(), ...consoleArt(), ...BACK_TREES.map(([x, y, s]) => tree(x, y, 0, s))].join(""),
  posts: postsAndClamps.posts.join(""),
  rail: railArt().join(""),
  clamps: postsAndClamps.clamps.join(""),
  house: houseArt().join(""),
  sled: sledArt().join(""),
  strip: [...stripArt(), ...[...TREES].sort((a, b) => a[1] - b[1]).map(([x, y, s]) => tree(x, y, 1.4, s))].join(""),
  satellite: satArt(),
};

/** The dish at rest, pointing straight up (the server render and reduced motion before any satellite is known). */
export const DISH_REST = dishSvg([0, 0, 1]);

/** Sub-path of a screen polyline between two arc lengths. */
export function subPath(points: Flat[], from: number, to: number) {
  const out: Flat[] = [];
  let walked = 0;
  for (let i = 0; i + 1 < points.length; i++) {
    const a = points[i]!;
    const b = points[i + 1]!;
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const s0 = walked;
    const s1 = walked + len;
    walked = s1;
    if (s1 < from || s0 > to || len === 0) continue;
    const t0 = Math.max(0, (from - s0) / len);
    const t1 = Math.min(1, (to - s0) / len);
    const p0: Flat = [a[0] + (b[0] - a[0]) * t0, a[1] + (b[1] - a[1]) * t0];
    const p1: Flat = [a[0] + (b[0] - a[0]) * t1, a[1] + (b[1] - a[1]) * t1];
    if (!out.length) out.push(p0);
    out.push(p1);
  }
  return out;
}

export const polyLength = (points: Flat[]) => points.reduce((sum, p, i) => (i ? sum + Math.hypot(p[0] - points[i - 1]![0], p[1] - points[i - 1]![1]) : 0), 0);

