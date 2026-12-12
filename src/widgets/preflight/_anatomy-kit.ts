/**
 * Drawing helpers for the launch-vehicle figure that the isometric kit does not have: a surface of
 * revolution drawn over part of its circumference and from either side (the kit's lathe always turns
 * a full circle and shows the outside), flat faces, and cut faces. Everything returns the kit's own
 * SolidPaths or path strings, so it is painted and themed by the kit's stylesheet.
 */
import { G, iso, pathOf, type Flat, type Point3, type Projection, type SolidPaths } from "../lib/iso";

export const TAU = Math.PI * 2;
export const DEG = Math.PI / 180;
/** The kit's tone thresholds (lathe.mjs): a normal's dot product with the light picks one of five tones. */
const BANDS = [0, 0.2, 0.42, 0.62];

export interface Frame {
  o: Point3;
  a: Point3;
  u: Point3;
  v: Point3;
}

export interface View {
  id: "engines" | "nose";
  P: Projection;
  V: Point3;
  L: Point3;
  /** Screen units per metre. */
  k: number;
}

/** A frame seen in a view: the axial and radial parts of the view and light directions. */
export interface FV {
  view: View;
  F: Frame;
  aV: number;
  fV: number;
  pV: number;
  aL: number;
  fL: number;
  pL: number;
}

/** One ring of a profile: station along the axis, radius, slope dr/ds. */
export type Lv = [s: number, r: number, g: number];

export const viewOf = (id: View["id"], P: Projection): View => ({ id, P, V: G.viewOf(P) as Point3, L: G.lightOf(P) as Point3, k: G.scaleOf(P) });

export function fvOf(view: View, F: Frame): FV {
  const uV = G.dot3(F.u, view.V);
  const vV = G.dot3(F.v, view.V);
  const uL = G.dot3(F.u, view.L);
  const vL = G.dot3(F.v, view.L);
  return {
    view,
    F,
    aV: G.dot3(F.a, view.V),
    fV: Math.hypot(uV, vV) || 1e-9,
    pV: Math.atan2(vV, uV),
    aL: G.dot3(F.a, view.L),
    fL: Math.hypot(uL, vL) || 1e-9,
    pL: Math.atan2(vL, uL),
  };
}

export const toneOf = (normal: Point3, view: View): number => G.bandOf(G.dot3(G.unit3(normal), view.L));

const clampUnit = (x: number) => Math.max(-1, Math.min(1, x));

export const at = (fv: FV, s: number, r: number, angle: number): Flat => iso(G.pointOf(fv.F, s, r, angle) as Point3, fv.view.P);

interface Span {
  a: number;
  b: number;
  /** True where the end is the place the surface turns away, false where it is the window's edge. */
  la: boolean;
  lb: boolean;
}

function cut(spans: Span[], centre: number, half: number): Span[] {
  if (half <= 1e-9) return [];
  if (half >= Math.PI - 1e-9) return spans;
  const out: Span[] = [];
  for (const span of spans) {
    for (let turn = -2; turn <= 2; turn++) {
      const lo = centre - half + turn * TAU;
      const hi = centre + half + turn * TAU;
      const a = Math.max(span.a, lo);
      const b = Math.min(span.b, hi);
      if (b - a > 1e-6) out.push({ a, b, la: a > span.a + 1e-9 ? true : span.la, lb: b < span.b - 1e-9 ? true : span.lb });
    }
  }
  return out.sort((p, q) => p.a - q.a);
}

/** The visible part of one ring inside a window, then that part cut down to each tone and lighter. */
function spansAt(fv: FV, [, , g]: Lv, from: number, to: number, inside: boolean, coarse = false): Span[][] {
  const n = Math.hypot(1, g);
  const cv = clampUnit((g * fv.aV) / fv.fV);
  const base = cut([{ a: from, b: to, la: false, lb: false }], inside ? fv.pV + Math.PI : fv.pV, Math.acos(inside ? -cv : cv));
  const sets = [base];
  for (const [index, threshold] of BANDS.entries()) {
    if (coarse && index % 2 === 0) sets.push([]);
    else if (inside) sets.push(cut(base, fv.pL + Math.PI, Math.acos(-clampUnit((g * fv.aL - threshold * n) / fv.fL))));
    else sets.push(cut(base, fv.pL, Math.acos(clampUnit((threshold * n + g * fv.aL) / fv.fL))));
  }
  return sets;
}

function arcPoints(fv: FV, [s, r]: Lv, a: number, b: number): Flat[] {
  const span = Math.abs(b - a);
  const count = Math.max(1, Math.ceil((span * Math.max(r, 1e-6) * fv.view.k) / 2.2), r > 1e-3 ? Math.ceil((span * 18) / TAU) : 1);
  return Array.from({ length: count + 1 }, (_, index) => at(fv, s, r, a + ((b - a) * index) / count));
}

const areaOf = (points: Flat[]) => points.reduce((sum, [x, y], index) => {
  const [nx, ny] = points[(index + 1) % points.length]!;
  return sum + x * ny - nx * y;
}, 0);
const oriented = (points: Flat[]) => (areaOf(points) < 0 ? [...points].reverse() : points);
const closed = (points: Flat[]) => pathOf(oriented(points), true);

function sheets(fv: FV, levels: Lv[], spans: Span[][]): string {
  const out: string[] = [];
  const run = (first: number, last: number) => {
    const count = spans[first]!.length;
    if (!count || last <= first) return;
    for (let j = 0; j < count; j++) {
      const points = arcPoints(fv, levels[first]!, spans[first]![j]!.a, spans[first]![j]!.b);
      for (let i = first + 1; i < last; i++) points.push(at(fv, levels[i]![0], levels[i]![1], spans[i]![j]!.b));
      points.push(...arcPoints(fv, levels[last]!, spans[last]![j]!.a, spans[last]![j]!.b).reverse());
      for (let i = last - 1; i > first; i--) points.push(at(fv, levels[i]![0], levels[i]![1], spans[i]![j]!.a));
      out.push(closed(points));
    }
  };
  const bridge = (i: number, j: number) => {
    const low = spans[i]!;
    const high = spans[j]!;
    const used = new Set<number>();
    for (const span of low) {
      let best = -1;
      let score = 0;
      high.forEach((other, index) => {
        if (used.has(index)) return;
        const overlap = Math.min(span.b, other.b) - Math.max(span.a, other.a);
        if (overlap > score) (score = overlap), (best = index);
      });
      const mid = (span.a + span.b) / 2;
      const match = best >= 0 ? high[best]! : { a: mid, b: mid };
      if (best >= 0) used.add(best);
      out.push(closed([...arcPoints(fv, levels[i]!, span.a, span.b), ...arcPoints(fv, levels[j]!, match.a, match.b).reverse()]));
    }
    high.forEach((span, index) => {
      if (used.has(index)) return;
      const mid = (span.a + span.b) / 2;
      out.push(closed([at(fv, levels[i]![0], levels[i]![1], mid), ...arcPoints(fv, levels[j]!, span.a, span.b)]));
    });
  };
  let start = 0;
  for (let i = 1; i <= levels.length; i++) {
    if (i < levels.length && spans[i]!.length === spans[i - 1]!.length) continue;
    run(start, i - 1);
    if (i < levels.length) bridge(i - 1, i);
    start = i;
  }
  return out.join("");
}

export interface Patch {
  /** Fill and tones; no outline. */
  paths: SolidPaths;
  /** Edges where the surface turns away from the viewer. */
  limb: string;
  /** Edges on the window's own two sides (`from` and `to`). */
  edgeA: string;
  edgeB: string;
  /** The rings at the first and last level. */
  first: string;
  last: string;
  empty: boolean;
}

/**
 * Part of a surface of revolution: the rings `levels` turned about the frame's axis, kept between the
 * angles `from` and `to`, and drawn where its outside (or, with `inside`, its inside) faces the viewer.
 * Tones are the kit's, cut along the true lines of equal light, so two patches that share an edge
 * (the two halves of a tank) shade as one surface.
 */
export function patch(fv: FV, given: Lv[], from: number, to: number, inside = false, coarse = false): Patch {
  // Where a tone band or the visible part itself comes or goes between two rings, put rings in between,
  // so the band is born in a sliver a fraction of a pixel long instead of a visible wedge.
  let levels = given;
  let sets = levels.map((level) => spansAt(fv, level, from, to, inside, coarse));
  for (let pass = 0; pass < 3; pass++) {
    const next: Lv[] = [levels[0]!];
    for (let i = 1; i < levels.length; i++) {
      const a = levels[i - 1]!;
      const b = levels[i]!;
      const differs = sets[i]!.some((set, tone) => set.length !== sets[i - 1]![tone]!.length);
      const apart = Math.hypot(b[0] - a[0], b[1] - a[1]) * fv.view.k > 0.7;
      if (differs && apart && Math.abs(a[2]) < 40 && Math.abs(b[2]) < 40) next.push([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]);
      next.push(b);
    }
    if (next.length === levels.length) break;
    levels = next;
    sets = levels.map((level) => spansAt(fv, level, from, to, inside, coarse));
  }
  const tones = [0, 1, 2, 3, 4].map((tone) => sheets(fv, levels, sets.map((set) => set[tone]!)));
  const base = sets.map((set) => set[0]!);
  const limb: string[] = [];
  const edgeA: string[] = [];
  const edgeB: string[] = [];
  let start = 0;
  // One side of a visible piece, ring by ring. A stretch is a limb if the surface turns away at either of
  // its ends: the stretch on which a limb runs into the window's edge is still the body's outline.
  const side = (first: number, last: number, j: number, end: "a" | "b") => {
    const points: Flat[] = [];
    const flags: boolean[] = [];
    for (let i = first; i <= last; i++) {
      const span = base[i]![j]!;
      points.push(at(fv, levels[i]![0], levels[i]![1], span[end]));
      flags.push(end === "a" ? span.la : span.lb);
    }
    let run: Flat[] = [points[0]!];
    let kind: boolean | null = null;
    const flush = () => {
      if (run.length > 1 && kind !== null) (kind ? limb : end === "a" ? edgeA : edgeB).push(pathOf(run));
    };
    for (let i = 1; i < points.length; i++) {
      const here = flags[i - 1]! || flags[i]!;
      if (kind !== null && here !== kind) {
        flush();
        run = [points[i - 1]!];
      }
      kind = here;
      run.push(points[i]!);
    }
    flush();
  };
  const limbEnds = (index: number) => base[index]!.flatMap((span) => [...(span.la ? [span.a] : []), ...(span.lb ? [span.b] : [])]);
  for (let i = 1; i <= levels.length; i++) {
    if (i < levels.length && base[i]!.length === base[i - 1]!.length) continue;
    for (let j = 0; j < base[start]!.length; j++) {
      if (i - 1 > start) {
        side(start, i - 1, j, "a");
        side(start, i - 1, j, "b");
      }
    }
    // where the number of visible pieces changes, carry each limb across to its continuation on the next ring
    if (i < levels.length) {
      const here = limbEnds(i - 1);
      const there = limbEnds(i);
      for (const angle of here) {
        const match = there.reduce<number | null>((best, other) => (Math.abs(other - angle) < Math.abs((best ?? Infinity) - angle) ? other : best), null);
        if (match !== null && Math.abs(match - angle) < 0.6) limb.push(pathOf([at(fv, levels[i - 1]![0], levels[i - 1]![1], angle), at(fv, levels[i]![0], levels[i]![1], match)]));
      }
    }
    start = i;
  }
  // Where the surface faces the viewer squarely (a blunt nose seen from ahead) the two limbs run round and meet:
  // close the outline across the last ring on which they are still apart, and likewise round a patch that ends.
  const covered = (index: number, angle: number) => base[index]!.some((span) => span.a - 1e-9 <= angle && angle <= span.b + 1e-9);
  const beside = (index: number, angle: number, want: boolean) => (index > 0 && covered(index - 1, angle) === want) || (index < levels.length - 1 && covered(index + 1, angle) === want);
  base.forEach((spans, index) => {
    spans.forEach((span, j) => {
      const next = spans[j + 1];
      if (next && span.lb && next.la && beside(index, (span.b + next.a) / 2, true)) limb.push(pathOf(arcPoints(fv, levels[index]!, span.b, next.a)));
      if (span.la && span.lb && beside(index, (span.a + span.b) / 2, false)) limb.push(pathOf(arcPoints(fv, levels[index]!, span.a, span.b)));
    });
  });
  const ring = (index: number) => base[index]!.map((span) => pathOf(arcPoints(fv, levels[index]!, span.a, span.b))).join("");
  return {
    paths: { fill: tones[0]!, outline: "", crease: "", top: tones[4]!, shades: [tones[0]!, tones[1]!, tones[2]!, tones[3]!], seamless: true },
    limb: limb.join(""),
    edgeA: edgeA.join(""),
    edgeB: edgeB.join(""),
    first: ring(0),
    last: ring(levels.length - 1),
    empty: !tones[0],
  };
}

/** A window centred on the side that is seen, so a full turn has its seam at the back. */
export const fullWindow = (fv: FV, inside = false): [number, number] => {
  const centre = inside ? fv.pV + Math.PI : fv.pV;
  return [centre - Math.PI, centre + Math.PI];
};

/** The parts of the arc `centre ± half` that lie between `from` and `to`. */
export function arcsIn(from: number, to: number, centre: number, half: number): Array<[number, number]> {
  return cut([{ a: from, b: to, la: false, lb: false }], centre, half).map((span) => [span.a, span.b]);
}

/** A full circle at one station, closed. */
export function circleOn(fv: FV, s: number, r: number): string {
  return pathOf(arcPoints(fv, [s, r, 0], 0, TAU).slice(0, -1), true);
}

/**
 * A whole body of revolution seen from outside: tones plus its outline. An end that is not closed to
 * the axis gets a flat cap when it faces the viewer (`caps`), so a short cylinder is a solid drum.
 * `coarse` shades in three tones instead of five, for parts a few pixels across.
 */
export function turned(fv: FV, levels: Lv[], { rims = [true, true] as [boolean, boolean], caps = true, coarse = false } = {}): SolidPaths {
  const [from, to] = fullWindow(fv);
  const p = patch(fv, levels, from, to, false, coarse);
  const paths: SolidPaths = { ...p.paths, shades: [...p.paths.shades], outline: p.limb };
  const lastIndex = levels.length - 1;
  const rising = levels[lastIndex]![0] >= levels[0]![0];
  [0, lastIndex].forEach((index, end) => {
    const [s, r] = levels[index]!;
    const out = (end === 0) === rising ? -1 : 1;
    if (caps && r > 1e-3 && out * fv.aV > 1e-6) {
      const d = circleOn(fv, s, r);
      const tone = toneOf([fv.F.a[0] * out, fv.F.a[1] * out, fv.F.a[2] * out], fv.view);
      paths.fill += d;
      if (tone === 4) paths.top += d;
      else paths.shades[tone] += d;
      paths.outline += d;
    } else if (rims[end]) paths.outline += end ? p.last : p.first;
  });
  return paths;
}

/** The visible arc of one ring inside a window, as a line: weld seams, bands, rims. */
export function arcOn(fv: FV, level: Lv, from: number, to: number, inside = false, trim = 0.35): string {
  const spans = spansAt(fv, level, from, to, inside)[0]!;
  const [s, r] = level;
  const perRadian = Math.max(r, 1e-6) * fv.view.k;
  return spans
    .map((span) => {
      const a = span.a + (span.la ? Math.min((span.b - span.a) * 0.2, trim / perRadian) : 0);
      const b = span.b - (span.lb ? Math.min((span.b - span.a) * 0.2, trim / perRadian) : 0);
      return pathOf(arcPoints(fv, [s, r, 0], a, b));
    })
    .join("");
}

/** How squarely the surface at one ring and angle faces the viewer (positive: seen). */
export function facing(fv: FV, [, , g]: Lv, angle: number, inside = false): number {
  const value = (fv.fV * Math.cos(angle - fv.pV) - g * fv.aV) / Math.hypot(1, g);
  return inside ? -value : value;
}

const fade = (value: number, lo: number, hi: number) => {
  const t = Math.max(0, Math.min(1, (value - lo) / (hi - lo)));
  return t * t * (3 - 2 * t);
};

/** Lines along the surface at fixed angles (stringers, ribs), each with an opacity that falls toward the limb. */
export function ribsOn(fv: FV, levels: Lv[], angles: number[], inside = false, range: [number, number] = [0.06, 0.4]): Array<{ d: string; alpha: number }> {
  const out: Array<{ d: string; alpha: number }> = [];
  for (const angle of angles) {
    const least = Math.min(...levels.map((level) => facing(fv, level, angle, inside)));
    const alpha = fade(least, range[0], range[1]);
    if (alpha <= 0.02) continue;
    out.push({ d: pathOf(levels.map(([s, r]) => at(fv, s, r, angle))), alpha });
  }
  return out;
}

/** Points on one ring at given angles (bolt circles, rivets), fading toward the limb. */
export function dotsOn(fv: FV, level: Lv, angles: number[], inside = false, range: [number, number] = [0.05, 0.4]): Array<[number, number, number]> {
  const out: Array<[number, number, number]> = [];
  for (const angle of angles) {
    const alpha = fade(facing(fv, level, angle, inside), range[0], range[1]);
    if (alpha <= 0.02) continue;
    const [x, y] = at(fv, level[0], level[1], angle);
    out.push([x, y, alpha]);
  }
  return out;
}

/** The cut face of a shell along one angle: the strip between the surface and the surface moved `thick` inward. */
export function sectionOf(fv: FV, levels: Lv[], angle: number, thick: number): string {
  const outer = levels.map(([s, r]) => at(fv, s, r, angle));
  const inner = levels.map(([s, r, g]) => {
    const n = Math.hypot(1, g);
    return at(fv, s + (thick * g) / n, Math.max(0, r - thick / n), angle);
  });
  return pathOf([...outer, ...inner.reverse()], true);
}

/** The end face of a shell: the flat ring between `r - thick` and `r` at one station, over a range of angles. */
export function rimOf(fv: FV, [s, r]: Lv, thick: number, from: number, to: number): string {
  return pathOf([...arcPoints(fv, [s, r, 0], from, to), ...arcPoints(fv, [s, r - thick, 0], from, to).reverse()], true);
}

/** A flat shape as SolidPaths in one tone, outlined. */
export const flatPaths = (d: string, tone: number, outline = d): SolidPaths => ({
  fill: d,
  outline,
  crease: "",
  top: tone === 4 ? d : "",
  shades: [0, 1, 2, 3].map((shade) => (shade === tone ? d : "")),
});

export interface Face {
  pts: Point3[];
  /** Outward normal; worked out from the points (counter-clockwise from outside) when left out. */
  n?: Point3;
}

const normalOf = (pts: Point3[]): Point3 => G.unit3(G.cross3(G.sub3(pts[1]!, pts[0]!), G.sub3(pts[2]!, pts[0]!))) as Point3;

/**
 * A solid from flat faces: the faces that look at the viewer are filled by tone, edges between two
 * of them become creases (left out where the faces are nearly in one plane) and the rest the outline.
 */
export function facesPaths(view: View, faces: Face[], smooth = 0.9): SolidPaths {
  const buckets: string[][] = [[], [], [], [], []];
  const fills: string[] = [];
  const edges = new Map<string, { a: Flat; b: Flat; normals: Point3[] }>();
  const key = ([x, y]: Flat) => `${Math.round(x * 10)},${Math.round(y * 10)}`;
  for (const face of faces) {
    const n = face.n ?? normalOf(face.pts);
    if (G.dot3(n, view.V) <= 1e-6) continue;
    const flat = face.pts.map((point) => iso(point, view.P));
    const d = closed(flat);
    fills.push(d);
    buckets[toneOf(n, view)]!.push(d);
    flat.forEach((a, index) => {
      const b = flat[(index + 1) % flat.length]!;
      const ka = key(a);
      const kb = key(b);
      if (ka === kb) return;
      const id = ka < kb ? `${ka}|${kb}` : `${kb}|${ka}`;
      const edge = edges.get(id) ?? { a, b, normals: [] };
      edge.normals.push(n);
      edges.set(id, edge);
    });
  }
  const outline: string[] = [];
  const crease: string[] = [];
  for (const { a, b, normals } of edges.values()) {
    if (normals.length === 1) outline.push(pathOf([a, b]));
    else if (G.dot3(normals[0]!, normals[1]!) < smooth) crease.push(pathOf([a, b]));
  }
  return { fill: fills.join(""), outline: outline.join(""), crease: crease.join(""), top: buckets[4]!.join(""), shades: buckets.slice(0, 4).map((list) => list.join("")) };
}

/** A box with its own axes: centre, three unit axes, three half-sizes. */
export function boxFaces(c: Point3, ax: Point3, ay: Point3, az: Point3, hx: number, hy: number, hz: number): Face[] {
  const p = (i: number, j: number, k: number): Point3 => [
    c[0] + ax[0] * hx * i + ay[0] * hy * j + az[0] * hz * k,
    c[1] + ax[1] * hx * i + ay[1] * hy * j + az[1] * hz * k,
    c[2] + ax[2] * hx * i + ay[2] * hy * j + az[2] * hz * k,
  ];
  const neg = (v: Point3): Point3 => [-v[0], -v[1], -v[2]];
  return [
    { pts: [p(1, -1, -1), p(1, 1, -1), p(1, 1, 1), p(1, -1, 1)], n: ax },
    { pts: [p(-1, -1, -1), p(-1, -1, 1), p(-1, 1, 1), p(-1, 1, -1)], n: neg(ax) },
    { pts: [p(-1, 1, -1), p(-1, 1, 1), p(1, 1, 1), p(1, 1, -1)], n: ay },
    { pts: [p(-1, -1, -1), p(1, -1, -1), p(1, -1, 1), p(-1, -1, 1)], n: neg(ay) },
    { pts: [p(-1, -1, 1), p(1, -1, 1), p(1, 1, 1), p(-1, 1, 1)], n: az },
    { pts: [p(-1, -1, -1), p(-1, 1, -1), p(1, 1, -1), p(1, -1, -1)], n: neg(az) },
  ];
}

/** A prism: a polygon in the plane of two axes, swept between two stations along the third. */
export function prismFaces(o: Point3, a: Point3, u: Point3, v: Point3, polygon: Array<[number, number]>, s0: number, s1: number): Face[] {
  const p = (s: number, [x, y]: [number, number]): Point3 => [o[0] + a[0] * s + u[0] * x + v[0] * y, o[1] + a[1] * s + u[1] * x + v[1] * y, o[2] + a[2] * s + u[2] * x + v[2] * y];
  const area = polygon.reduce((sum, [x, y], index) => {
    const [nx, ny] = polygon[(index + 1) % polygon.length]!;
    return sum + x * ny - nx * y;
  }, 0);
  const ring = area < 0 ? [...polygon].reverse() : polygon;
  const faces: Face[] = [];
  ring.forEach((here, index) => {
    const next = ring[(index + 1) % ring.length]!;
    const dx = next[0] - here[0];
    const dy = next[1] - here[1];
    const length = Math.hypot(dx, dy) || 1;
    const n: Point3 = [(u[0] * dy - v[0] * dx) / length, (u[1] * dy - v[1] * dx) / length, (u[2] * dy - v[2] * dx) / length];
    faces.push({ pts: [p(s0, here), p(s0, next), p(s1, next), p(s1, here)], n });
  });
  faces.push({ pts: ring.map((point) => p(s1, point)), n: a });
  faces.push({ pts: [...ring].reverse().map((point) => p(s0, point)), n: [-a[0], -a[1], -a[2]] });
  return faces;
}

/** Ring levels of a straight cylinder, a cone, and an elliptical dome that closes a tank. */
export const cyl = (s0: number, s1: number, r: number): Lv[] => [
  [s0, r, 0],
  [s1, r, 0],
];
export const cone = (s0: number, r0: number, s1: number, r1: number): Lv[] => {
  const g = (r1 - r0) / (s1 - s0);
  return [
    [s0, r0, g],
    [s1, r1, g],
  ];
};
/** From the rim (radius R at station `rim`) to the apex `depth` further along `dir` (+1 or -1). */
export function dome(rim: number, depth: number, R: number, dir: 1 | -1, steps = 14): Lv[] {
  return Array.from({ length: steps + 1 }, (_, index) => {
    const t = (index / steps) * (Math.PI / 2);
    const g = index === steps ? -1e4 * dir : (-R * Math.tan(t)) / (dir * depth);
    return [rim + dir * depth * Math.sin(t), index === steps ? 0 : R * Math.cos(t), g] as Lv;
  });
}
/** Levels sampled from a radius function and its slope. */
export const curve = (s0: number, s1: number, steps: number, radius: (s: number) => number, slope: (s: number) => number): Lv[] =>
  Array.from({ length: steps + 1 }, (_, index) => {
    const s = s0 + ((s1 - s0) * index) / steps;
    return [s, radius(s), slope(s)] as Lv;
  });
