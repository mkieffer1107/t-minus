// Not used: the 3D station and name that Home drew before the ink drawings (kept so the work is not lost; nothing imports this folder).
/**
 * The name as solid letters: the embedded outlines of "T-MINUS" extruded, with a small chamfer on the
 * front edges to catch the light, and set along a gentle arc so that the word bends like lettering
 * around a globe. Built in metres, centred on the origin, letters facing +z.
 */
import { Builder, MAT, type V3 } from "./geometry";
import { GLYPHS } from "./wordmark";

export interface LetterOptions {
  /** Cap height in metres. */
  height: number;
  /** Depth of the letters in metres. */
  depth: number;
  /** Radius of the arc the word follows (0: straight). */
  arc: number;
  /** "arch": the baseline bends in the plane of the letters, like lettering round a globe; "ring": the word wraps round a circle in depth. */
  mode: "arch" | "ring";
  /** Extra space between letters, in ems. */
  tracking: number;
}

const COLOR: V3 = [0.9, 0.9, 0.88];

export function buildLetters(b: Builder, o: LetterOptions) {
  const cap = 700; // the face's cap height, in font units
  const s = o.height / cap;
  const track = o.tracking * 1000;
  const total = GLYPHS.reduce((n, g) => n + g.adv + track, -track);
  const bevel = Math.min(14, o.depth / s / 6) * s;
  const zf = o.depth / 2;
  const zb = -o.depth / 2;
  let pen = -total / 2;
  for (const g of GLYPHS) {
    const n = g.pts.length / 2;
    const P = (i: number): [number, number] => [g.pts[((i % n) + n) % n * 2]!, g.pts[((i % n) + n) % n * 2 + 1]!];
    // Outward edge normals (the outline runs counter-clockwise).
    const en: [number, number][] = [];
    for (let i = 0; i < n; i++) {
      const [x0, y0] = P(i);
      const [x1, y1] = P(i + 1);
      const l = Math.hypot(x1 - x0, y1 - y0) || 1;
      en.push([(y1 - y0) / l, -(x1 - x0) / l]);
    }
    // The front face is inset by the chamfer (a mitred offset, clamped at sharp corners).
    const inset: [number, number][] = [];
    for (let i = 0; i < n; i++) {
      const a = en[(i - 1 + n) % n]!;
      const c = en[i]!;
      const k = 1 + a[0] * c[0] + a[1] * c[1];
      let mx = (a[0] + c[0]) / Math.max(k, 0.25);
      let my = (a[1] + c[1]) / Math.max(k, 0.25);
      const ml = Math.hypot(mx, my);
      if (ml > 2.5) {
        mx *= 2.5 / ml;
        my *= 2.5 / ml;
      }
      const [x, y] = P(i);
      inset.push([x - (mx * bevel) / s, y - (my * bevel) / s]);
    }
    // Place a point of this glyph (font units) on the arc, in metres, and turn normals to match.
    const place = (x: number, y: number, z: number): V3 => {
      const px = (pen + x) * s;
      const py = (y - cap / 2) * s;
      if (!o.arc) return [px, py, z];
      const a = px / o.arc;
      if (o.mode === "ring") return [Math.sin(a) * (o.arc + z), py, Math.cos(a) * (o.arc + z) - o.arc];
      const r = o.arc + py;
      return [Math.sin(a) * r, Math.cos(a) * r - o.arc, z];
    };
    const tilt = (x: number, nx: number, ny: number, nz = 0): V3 => {
      if (!o.arc) return [nx, ny, nz];
      const a = ((pen + x) * s) / o.arc;
      const c = Math.cos(a), sn = Math.sin(a);
      if (o.mode === "ring") return [nx * c + nz * sn, ny, -nx * sn + nz * c];
      return [nx * c + ny * sn, -nx * sn + ny * c, nz];
    };
    // Front (inset) and back faces.
    for (let t = 0; t < g.tris.length; t += 3) {
      for (const k of [g.tris[t]!, g.tris[t + 1]!, g.tris[t + 2]!]) {
        const [x, y] = inset[k]!;
        b.vert(place(x, y, zf), tilt(x, 0, 0, 1), COLOR, MAT.letter, x * s, y * s, 0, 0);
      }
      for (const k of [g.tris[t + 2]!, g.tris[t + 1]!, g.tris[t]!]) {
        const [x, y] = P(k);
        b.vert(place(x, y, zb), tilt(x, 0, 0, -1), COLOR, MAT.letter, x * s, y * s, 0, 0);
      }
    }
    // Sides, with normals smoothed across the gentle bends of the rounded corners; and the chamfer.
    const smooth = (i: number, end: 0 | 1): [number, number] => {
      const e = en[i]!;
      const j = end ? (i + 1) % n : (i - 1 + n) % n;
      const f = en[j]!;
      if (e[0] * f[0] + e[1] * f[1] < 0.75) return e;
      const l = Math.hypot(e[0] + f[0], e[1] + f[1]);
      return [(e[0] + f[0]) / l, (e[1] + f[1]) / l];
    };
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      const [x0, y0] = P(i);
      const [x1, y1] = P(j);
      const n0 = smooth(i, 0);
      const n1 = smooth(i, 1);
      const zc = zf - bevel;
      const side: [number, number, number, [number, number]][] = [
        [x0, y0, zb, n0],
        [x1, y1, zb, n1],
        [x1, y1, zc, n1],
        [x0, y0, zb, n0],
        [x1, y1, zc, n1],
        [x0, y0, zc, n0],
      ];
      for (const [x, y, z, nn] of side) b.vert(place(x, y, z), tilt(x, nn[0], nn[1]), COLOR, MAT.letter, 0, z, 1, 0);
      // Chamfer: from the outer outline at zc to the inset outline at the front.
      const [ix0, iy0] = inset[i]!;
      const [ix1, iy1] = inset[j]!;
      const cn = (nn: [number, number]): V3 => tilt(x0, nn[0] * 0.7071, nn[1] * 0.7071, 0.7071);
      const ch: [number, number, number, [number, number]][] = [
        [x0, y0, zc, n0],
        [x1, y1, zc, n1],
        [ix1, iy1, zf, n1],
        [x0, y0, zc, n0],
        [ix1, iy1, zf, n1],
        [ix0, iy0, zf, n0],
      ];
      for (const [x, y, z, nn] of ch) b.vert(place(x, y, z), cn(nn), COLOR, MAT.letter, 0, 0, 2, 0);
    }
    pen += g.adv + track;
  }
}

/** The word's width in cap heights, before any arc. */
export function wordWidth(tracking: number): number {
  return GLYPHS.reduce((n, g) => n + g.adv + tracking * 1000, -tracking * 1000) / 700;
}
