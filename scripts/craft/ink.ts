/**
 * Makes nothing by itself: the small inking kit behind the craft drawings on Home
 * (src/app/home/craft/<id>.svg). A craft is modelled in metres out of turned bodies, boxes and flat
 * panels; this file projects them in a fixed orthographic camera, shades them in flat tones, works out
 * which part is in front of which, and writes one static SVG that uses only the book's figure classes
 * (ink, thin, faint; paper, tone1, tone2, solid). See scripts/craft/README.md for the conventions and
 * scripts/craft/iss.ts for a model.
 *
 * The conventions every craft shares, so that the cast reads as one hand:
 *  - View: orthographic and isometric, azimuth 45°, elevation 35.264°, so verticals stay vertical and the two
 *    horizontal axes lie at 30° on the page. Turn the model, not the camera, to show a craft's best side.
 *  - Light: from the upper left and a little toward the reader. A face is `paper` where it faces the light,
 *    `tone1` where it is turned aside, `tone2` where it is turned away; in this view that is tops, left-hand
 *    faces and right-hand faces. A turned body has a paper back, a tone1 band and a narrow tone2 band along
 *    the edge away from the light. Tone can also name a material: solar cells are tone2.
 *  - Line: `ink` for the outline of each part, `thin` for its edges and creases and for the whole of a small
 *    part (anything under about 2 m), `faint` for what is drawn on a surface (seams, fold lines, lattice).
 *    The page gives the three weights in screen pixels, so detail must be sparse enough for a phone.
 *  - `solid` for openings and windows. No accent: `c1` and `f1` are not used (the owner wants no highlights).
 *  - Every part is a closed, filled shape, painted back to front, so the craft hides what is behind it. A
 *    part of which nothing, or only a sliver, would show is left out (Scene.sliver).
 *  - Scale: 8 drawing units to the metre for a craft the size of the station; coordinates to 0.1.
 */

export type V3 = [number, number, number];
export type V2 = [number, number];
export type Tone = "paper" | "tone1" | "tone2" | "solid" | "f1";

export const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
export const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
export const mul = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k];
export const dot = (a: V3, b: V3): number => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const len = (a: V3): number => Math.hypot(a[0], a[1], a[2]);
export const unit = (a: V3): V3 => {
  const l = len(a) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};
export const lerp = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
/** a + b·k */
export const along = (a: V3, b: V3, k: number): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
export const rad = (deg: number): number => (deg * Math.PI) / 180;
const TAU = Math.PI * 2;

/** Turn `p` about the unit axis `k` by `angle` radians. */
export function turn(p: V3, k: V3, angle: number): V3 {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  const kxp = cross(k, p);
  const kp = dot(k, p) * (1 - c);
  return [p[0] * c + kxp[0] * s + k[0] * kp, p[1] * c + kxp[1] * s + k[1] * kp, p[2] * c + kxp[2] * s + k[2] * kp];
}

// ───────── camera ─────────

export interface Camera {
  /** Screen right, screen up and the direction to the viewer, as unit vectors in the model. */
  R: V3;
  U: V3;
  V: V3;
  /** Direction to the light. */
  L: V3;
  /** Drawing units per metre. */
  scale: number;
  /** Added to every projected point (set once the extent is known, so the viewBox starts at 0 0). */
  shift: V2;
  /** Light thresholds: a turned surface is laid in tone1 below the first and tone2 below the second… */
  round: [number, number];
  /** …and a flat face likewise. */
  flat: [number, number];
}

/**
 * An orthographic camera. `azimuth` turns the viewer round the vertical (z) from +y toward −x,
 * `elevation` lifts it above the horizontal. `light` is the direction to the light in screen terms:
 * [right, up, toward the viewer].
 */
export function camera(azimuth: number, elevation: number, scale: number, light: V3 = [-0.52, 0.62, 0.58]): Camera {
  const a = rad(azimuth);
  const e = rad(elevation);
  const V: V3 = [-Math.sin(a) * Math.cos(e), Math.cos(a) * Math.cos(e), Math.sin(e)];
  const R: V3 = [-Math.cos(a), -Math.sin(a), 0];
  const U = cross(V, R);
  const L = unit(add(add(mul(R, light[0]), mul(U, light[1])), mul(V, light[2])));
  return { R, U, V, L, scale, shift: [0, 0], round: [0.3, -0.22], flat: [0.6, 0.12] };
}

export const project = (cam: Camera, p: V3): V2 => [dot(p, cam.R) * cam.scale + cam.shift[0], -dot(p, cam.U) * cam.scale + cam.shift[1]];

// ───────── paths ─────────

const num = (x: number): string => {
  const v = Math.round(x * 10) / 10;
  return Object.is(v, -0) ? "0" : String(v);
};
const pt = (p: V2): string => `${num(p[0])} ${num(p[1])}`;
export const polyline = (points: V2[], close = false): string => (points.length ? `M${points.map(pt).join("L")}${close ? "Z" : ""}` : "");

/** One drawn element: its classes and its path. */
export interface El {
  cls: string;
  d: string;
}
interface Plane {
  n: V3;
  d: number;
}
/** What a primitive hands back: what to draw, the screen points it covers, and convex solids for the depth test. */
export interface Part {
  els: El[];
  pts: V2[];
  solids: Plane[][];
  centre: V3;
}

const el = (cls: string, d: string): El[] => (d ? [{ cls, d }] : []);

// ───────── turned bodies ─────────

export interface Frame {
  o: V3;
  a: V3;
  u: V3;
  v: V3;
}
/** A frame on axis `a` through `o`; angle 0 points as nearly along `up` as the axis allows, and angles run from `u` toward `a × u`. */
export function frame(o: V3, a: V3, up: V3 = [0, 0, 1]): Frame {
  const A = unit(a);
  let u = sub(up, mul(A, dot(up, A)));
  if (len(u) < 1e-6) u = sub([0, 1, 0], mul(A, A[1]));
  if (len(u) < 1e-6) u = sub([1, 0, 0], mul(A, A[0]));
  u = unit(u);
  return { o, a: A, u, v: cross(A, u) };
}
export const ringPoint = (F: Frame, s: number, r: number, t: number): V3 => {
  const c = Math.cos(t) * r;
  const q = Math.sin(t) * r;
  return [F.o[0] + F.a[0] * s + F.u[0] * c + F.v[0] * q, F.o[1] + F.a[1] * s + F.u[1] * c + F.v[1] * q, F.o[2] + F.a[2] * s + F.u[2] * c + F.v[2] * q];
};

/** The screen ellipse of a ring, and arcs along it. */
class Ring {
  c: V2;
  su: V2;
  sv: V2;
  rx: number;
  ry: number;
  rot: number;
  det: number;
  constructor(
    public cam: Camera,
    public F: Frame,
    public s: number,
    public r: number,
  ) {
    this.c = project(cam, along(F.o, F.a, s));
    const k = cam.scale * r;
    this.su = [dot(F.u, cam.R) * k, -dot(F.u, cam.U) * k];
    this.sv = [dot(F.v, cam.R) * k, -dot(F.v, cam.U) * k];
    this.rx = k;
    this.ry = k * Math.abs(dot(F.a, cam.V));
    const sa: V2 = [dot(F.a, cam.R), -dot(F.a, cam.U)];
    this.rot = Math.hypot(sa[0], sa[1]) < 1e-9 ? 0 : (Math.atan2(sa[1], sa[0]) * 180) / Math.PI + 90;
    this.det = this.su[0] * this.sv[1] - this.su[1] * this.sv[0];
  }
  at(t: number): V2 {
    const c = Math.cos(t);
    const q = Math.sin(t);
    return [this.c[0] + this.su[0] * c + this.sv[0] * q, this.c[1] + this.su[1] * c + this.sv[1] * q];
  }
  /** Path commands that continue from at(t0) round to at(t1). */
  arc(t0: number, t1: number): string {
    const span = t1 - t0;
    if (Math.abs(span) < 1e-6 || this.rx < 0.05) return "";
    if (this.ry < 0.08) return `L${pt(this.at(t1))}`;
    const pieces = Math.max(1, Math.ceil(Math.abs(span) / (Math.PI * 0.8)));
    const sweep = span > 0 === this.det > 0 ? 1 : 0;
    const head = `A${num(this.rx)} ${num(this.ry)} ${num(this.rot)} 0 ${sweep} `;
    let d = "";
    for (let i = 1; i <= pieces; i++) d += head + pt(this.at(t0 + (span * i) / pieces));
    return d;
  }
  /** The whole ellipse as a closed path. */
  full(): string {
    if (this.rx < 0.05) return "";
    return `M${pt(this.at(0))}${this.arc(0, TAU)}Z`;
  }
}

/** An arc of angles: centre and half-width. */
type Span = [number, number] | null;
const wrap = (t: number): number => {
  let x = t % TAU;
  if (x > Math.PI) x -= TAU;
  if (x <= -Math.PI) x += TAU;
  return x;
};
/** Where A·cos t + B·sin t + C > 0. */
function positive(A: number, B: number, C: number): Span {
  const M = Math.hypot(A, B);
  if (M < 1e-9) return C > 0 ? [0, Math.PI] : null;
  const q = -C / M;
  if (q >= 1) return null;
  return [Math.atan2(B, A), q <= -1 ? Math.PI : Math.acos(q)];
}
/** The part of span `a` inside span `b` (the longest piece, if there are two). */
function both(a: Span, b: Span): [number, number] | null {
  if (!a || !b) return null;
  const delta = wrap(b[0] - a[0]);
  let best: [number, number] | null = null;
  for (const k of [-1, 0, 1]) {
    const lo = Math.max(-a[1], delta + k * TAU - b[1]);
    const hi = Math.min(a[1], delta + k * TAU + b[1]);
    if (hi - lo > 1e-4 && (!best || hi - lo > best[1] - best[0])) best = [lo, hi];
  }
  return best ? [a[0] + best[0], a[0] + best[1]] : null;
}

/** A patch of another tone on a turned surface, between two rings and two angles (degrees). */
export interface Patch {
  s0: number;
  s1: number;
  from: number;
  to: number;
  tone?: Tone;
  line?: string;
}
export interface LatheOptions {
  /** Class of the outline (default "ink"); null for none. */
  outline?: string | null;
  /** Class of the lines where the profile turns a corner (default "thin"); null for none. */
  crease?: string | null;
  base?: Tone;
  /** Light thresholds for the two tones, or null for a body left unshaded. */
  shade?: [number, number] | null;
  /** Profile corners (by index) that are part of a curve: no line is drawn there. */
  smooth?: number[] | "all";
  /** Seam rings, at `s` along the axis. */
  rings?: Array<number | { s: number; line?: string }>;
  /** Lines along the surface at an angle (degrees), between two rings. */
  ribs?: Array<{ at: number; s0: number; s1: number; line?: string }>;
  patches?: Patch[];
  /** The end face that shows: its tone, circles drawn on it, and a hole bored into it (seen as its far wall and its floor). */
  cap?: { tone?: Tone; rings?: Array<{ r: number; line?: string; fill?: Tone }>; bore?: { r: number; depth: number; wall?: Tone; floor?: Tone; line?: string; edge?: string } };
  /** Leave the shape out of the depth test (a decoration that rides on another part). */
  ghost?: boolean;
}

/** A solid of revolution: `profile` is [s, r] pairs with s rising along the frame's axis. It must be convex. */
export function lathe(cam: Camera, F: Frame, profile: Array<[number, number]>, options: LatheOptions = {}): Part {
  const { outline = "ink", crease = "thin", base = "paper", smooth = [], rings = [], ribs = [], patches = [], cap = {} } = options;
  const shade = options.shade === undefined ? cam.round : options.shade;
  const N = 96;
  const aV = dot(F.a, cam.V);
  const uV = dot(F.u, cam.V);
  const vV = dot(F.v, cam.V);
  const aL = dot(F.a, cam.L);
  const uL = dot(F.u, cam.L);
  const vL = dot(F.v, cam.L);
  for (let i = 1; i < profile.length - 1; i++) {
    const [a, b, c] = [profile[i - 1]!, profile[i]!, profile[i + 1]!];
    if ((b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0]) > 1e-6) console.warn(`lathe: profile is not convex at [${b}] (split it into two bodies)`);
  }
  const R = profile.map(([s, r]) => new Ring(cam, F, s, r));
  const isSmooth = (i: number) => smooth === "all" || smooth.includes(i);

  // Slope of each segment as (cos, sin) of the outward normal against the radial direction.
  const seg = profile.slice(0, -1).map(([s0, r0], i) => {
    const [s1, r1] = profile[i + 1]!;
    const l = Math.hypot(s1 - s0, r1 - r0) || 1;
    return { c: (s1 - s0) / l, s: -(r1 - r0) / l };
  });
  const seen = (n: { c: number; s: number }): Span => positive(n.c * uV, n.c * vV, n.s * aV);
  const dark = (n: { c: number; s: number }, t: number): Span => positive(-n.c * uL, -n.c * vL, t - n.s * aL);
  /** The normal used at ring i for the segment on side `k` (i − 1 or i): averaged over a smooth corner. */
  const normalAt = (i: number, k: number) => {
    const here = seg[k]!;
    if (!isSmooth(i)) return here;
    const other = seg[k === i ? i - 1 : i];
    if (!other) return here;
    const c = here.c + other.c;
    const s = here.s + other.s;
    const l = Math.hypot(c, s) || 1;
    return { c: c / l, s: s / l };
  };

  const els: El[] = [];
  const pts: V2[] = [];

  // The outline: the hull of every ring, written as arcs and the straight lines between them.
  type Tag = { p: V2; k: number; j: number };
  const cloud: Tag[] = [];
  R.forEach((ring, k) => {
    if (ring.rx < 0.05) cloud.push({ p: ring.c, k, j: -1 });
    else for (let j = 0; j < N; j++) cloud.push({ p: ring.at((j * TAU) / N), k, j });
  });
  const hull = hullOf(cloud.map((t) => t.p)).map((i) => cloud[i]!);
  for (const h of hull) pts.push(h.p);
  const joined = (a: Tag, b: Tag) => a.k === b.k && a.j >= 0 && b.j >= 0 && (Math.abs(a.j - b.j) === 1 || Math.abs(a.j - b.j) === N - 1);
  let start = 0;
  for (let i = 0; i < hull.length; i++) {
    if (!joined(hull[(i + hull.length - 1) % hull.length]!, hull[i]!)) {
      start = i;
      break;
    }
  }
  let d = "";
  if (hull.length > 2) {
    const H = hull.map((_, i) => hull[(i + start) % hull.length]!);
    d = `M${pt(H[0]!.p)}`;
    let i = 0;
    while (i < H.length) {
      const a = H[i]!;
      let j = i;
      let steps = 0;
      let dir = 0;
      while (true) {
        const b = H[j % H.length]!;
        const c = H[(j + 1) % H.length]!;
        if (j + 1 > H.length || !joined(b, c)) break;
        const step = (c.j - b.j + N + N / 2) % N - N / 2;
        if (dir && step !== dir) break;
        dir = step;
        steps += step;
        j++;
      }
      if (j > i) {
        const t0 = (a.j * TAU) / N;
        d += R[a.k]!.arc(t0, t0 + (steps * TAU) / N);
        i = j;
      } else {
        i++;
        if (i < H.length) d += `L${pt(H[i]!.p)}`;
      }
    }
    d += "Z";
  }
  els.push(...el(base, d));

  // Tone bands on the side away from the light.
  if (shade) {
    const tones: Tone[] = base === "paper" ? ["tone1", "tone2"] : base === "tone1" ? ["tone2"] : [];
    tones.forEach((tone, level) => {
      const t = shade[level]!;
      let band = "";
      seg.forEach((_, k) => {
        const r0 = R[k]!;
        const r1 = R[k + 1]!;
        const n0 = normalAt(k, k);
        const n1 = normalAt(k + 1, k);
        let a = both(seen(n0), dark(n0, t));
        let b = both(seen(n1), dark(n1, t));
        if (!a && !b) return;
        if (!a) a = [(b![0] + b![1]) / 2, (b![0] + b![1]) / 2];
        if (!b) b = [(a[0] + a[1]) / 2, (a[0] + a[1]) / 2];
        const turns = Math.round((a[0] + a[1] - b[0] - b[1]) / 2 / TAU) * TAU;
        b = [b[0] + turns, b[1] + turns];
        band += `M${pt(r0.at(a[0]))}${r0.arc(a[0], a[1])}L${pt(r1.at(b[1]))}${r1.arc(b[1], b[0])}Z`;
      });
      els.push(...el(tone, band));
    });
  }

  const radiusAt = (s: number): { r: number; k: number } => {
    for (let k = 0; k < seg.length; k++) {
      const [s0, r0] = profile[k]!;
      const [s1, r1] = profile[k + 1]!;
      if (s >= s0 - 1e-9 && s <= s1 + 1e-9 && s1 > s0) return { r: r0 + ((r1 - r0) * (s - s0)) / (s1 - s0), k };
    }
    return { r: profile[profile.length - 1]![1], k: seg.length - 1 };
  };

  // Patches of another tone (solar cells, windows, hatches).
  for (const p of patches) {
    const a = radiusAt(p.s0 + 1e-6);
    const b = radiusAt(p.s1 - 1e-6);
    const mid = rad((p.from + p.to) / 2);
    const half = rad(Math.abs(p.to - p.from) / 2);
    const lim = both(seen(seg[a.k]!), [mid, half]);
    if (!lim) continue;
    const r0 = new Ring(cam, F, p.s0, a.r);
    const r1 = new Ring(cam, F, p.s1, b.r);
    const path = `M${pt(r0.at(lim[0]))}${r0.arc(lim[0], lim[1])}L${pt(r1.at(lim[1]))}${r1.arc(lim[1], lim[0])}Z`;
    els.push({ cls: [p.tone ?? "tone2", p.line ?? ""].join(" ").trim(), d: path });
  }

  // The end face that shows.
  const near = aV > 1e-6 ? R.length - 1 : aV < -1e-6 ? 0 : -1;
  if (near >= 0 && R[near]!.rx > 0.05) {
    const ring = R[near]!;
    const nL = aV > 0 ? aL : -aL;
    const tone = cap.tone ?? (nL >= cam.flat[0] ? "paper" : nL >= cam.flat[1] ? "tone1" : "tone2");
    els.push({ cls: `${tone} ${crease ?? ""}`.trim(), d: ring.full() });
    for (const c of cap.rings ?? []) {
      const inner = new Ring(cam, F, ring.s, c.r);
      els.push({ cls: `${c.fill ?? ""} ${c.line ?? "thin"}`.trim(), d: inner.full() });
    }
    if (cap.bore) {
      const b = cap.bore;
      const mouth = new Ring(cam, F, ring.s, b.r);
      const floor = new Ring(cam, F, ring.s + (aV > 0 ? -b.depth : b.depth), b.r);
      const sample = (r: Ring): V2[] => Array.from({ length: 72 }, (_, i) => r.at((i * TAU) / 72));
      let rim = sample(mouth);
      if (area(rim) < 0) rim = rim.reverse();
      const inside = (p: V2) => rim.every((a, i) => {
        const c = rim[(i + 1) % rim.length]!;
        return (c[0] - a[0]) * (p[1] - a[1]) - (c[1] - a[1]) * (p[0] - a[0]) >= -1e-6;
      });
      els.push({ cls: b.wall ?? "tone1", d: mouth.full() });
      const bottom = clip(sample(floor), rim);
      if (bottom.length > 2) els.push({ cls: b.floor ?? "tone2", d: polyline(bottom, true) });
      // The floor's edge, where it shows through the mouth.
      const edge = sample(floor);
      let from = edge.findIndex((p, i) => inside(p) && !inside(edge[(i + edge.length - 1) % edge.length]!));
      if (from < 0 && edge.every(inside)) from = 0;
      if (from >= 0 && b.edge) {
        const run: V2[] = [];
        for (let i = 0; i <= edge.length; i++) {
          const p = edge[(from + i) % edge.length]!;
          if (!inside(p)) break;
          run.push(p);
        }
        els.push(...el(b.edge, polyline(run)));
      }
      els.push({ cls: b.line ?? "thin", d: mouth.full() });
    }
  }

  // Corners of the profile, seams and ribs, where the surface faces the viewer.
  const lines: Record<string, string> = {};
  const draw = (cls: string, path: string) => {
    if (path) lines[cls] = (lines[cls] ?? "") + path;
  };
  const arcOn = (ring: Ring, span: Span, trim: number): string => {
    if (!span || ring.rx < 0.05) return "";
    const w = Math.min(span[1], Math.PI) - trim;
    if (w <= 0.02) return "";
    if (span[1] >= Math.PI) return ring.full();
    return `M${pt(ring.at(span[0] - w))}${ring.arc(span[0] - w, span[0] + w)}`;
  };
  if (crease) {
    for (let i = 1; i < R.length - 1; i++) {
      if (isSmooth(i)) continue;
      const a = seen(seg[i - 1]!);
      const b = seen(seg[i]!);
      const span: Span = a && b ? (a[1] > b[1] ? a : b) : (a ?? b);
      draw(crease, arcOn(R[i]!, span, 0));
    }
  }
  for (const item of rings) {
    const s = typeof item === "number" ? item : item.s;
    const cls = typeof item === "number" ? "faint" : (item.line ?? "faint");
    const at = radiusAt(s);
    draw(cls, arcOn(new Ring(cam, F, s, at.r), seen(seg[at.k]!), 0.06));
  }
  for (const rib of ribs) {
    const a = radiusAt(rib.s0 + 1e-6);
    const b = radiusAt(rib.s1 - 1e-6);
    const span = seen(seg[a.k]!);
    const t = rad(rib.at);
    if (!span || Math.abs(wrap(t - span[0])) > span[1] - 0.12) continue;
    draw(rib.line ?? "faint", `M${pt(project(cam, ringPoint(F, rib.s0, a.r, t)))}L${pt(project(cam, ringPoint(F, rib.s1, b.r, t)))}`);
  }
  for (const cls of ["faint", "thin", "ink"]) if (lines[cls]) els.push({ cls, d: lines[cls]! });
  for (const cls of Object.keys(lines)) if (!["faint", "thin", "ink"].includes(cls)) els.push({ cls, d: lines[cls]! });
  if (outline) els.push({ cls: outline, d });

  // A convex solid for the depth test: tangent planes round each segment, and the two ends.
  const solid: Plane[] = [];
  const K = 20;
  seg.forEach((n, k) => {
    const [s0, r0] = profile[k]!;
    for (let j = 0; j < K; j++) {
      const t = ((j + 0.5) * TAU) / K;
      const radial = add(mul(F.u, Math.cos(t)), mul(F.v, Math.sin(t)));
      const normal = add(mul(radial, n.c), mul(F.a, n.s));
      solid.push({ n: normal, d: dot(normal, ringPoint(F, s0, r0, t)) });
    }
  });
  const s0 = profile[0]![0];
  const s1 = profile[profile.length - 1]![0];
  solid.push({ n: F.a, d: dot(F.a, F.o) + s1 }, { n: mul(F.a, -1), d: -dot(F.a, F.o) - s0 });
  return { els, pts, solids: options.ghost ? [] : [solid], centre: along(F.o, F.a, (s0 + s1) / 2) };
}

/** A round bar from `a` to `b`. */
export function tube(cam: Camera, a: V3, b: V3, r: number, options: LatheOptions = {}): Part {
  const axis = sub(b, a);
  return lathe(cam, frame(a, axis), [[0, r], [len(axis), r]], { crease: null, ...options });
}

/** A ball, as a turned body about the light's own axis so that its shade is a clean crescent. */
export function ball(cam: Camera, centre: V3, r: number, options: LatheOptions = {}): Part {
  const steps = 14;
  const profile: Array<[number, number]> = [];
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * Math.PI;
    profile.push([-Math.cos(t) * r, Math.max(Math.sin(t) * r, 0)]);
  }
  return lathe(cam, frame(centre, cam.L), profile, { smooth: "all", crease: null, ...options });
}

// ───────── flat-faced bodies ─────────

function hullOf(points: V2[]): number[] {
  const order = points.map((_, i) => i).sort((a, b) => points[a]![0] - points[b]![0] || points[a]![1] - points[b]![1]);
  if (order.length < 3) return order;
  const turnOf = (o: number, a: number, b: number) => (points[a]![0] - points[o]![0]) * (points[b]![1] - points[o]![1]) - (points[a]![1] - points[o]![1]) * (points[b]![0] - points[o]![0]);
  const lower: number[] = [];
  for (const i of order) {
    while (lower.length >= 2 && turnOf(lower[lower.length - 2]!, lower[lower.length - 1]!, i) <= 1e-9) lower.pop();
    lower.push(i);
  }
  const upper: number[] = [];
  for (let k = order.length - 1; k >= 0; k--) {
    const i = order[k]!;
    while (upper.length >= 2 && turnOf(upper[upper.length - 2]!, upper[upper.length - 1]!, i) <= 1e-9) upper.pop();
    upper.push(i);
  }
  lower.pop();
  upper.pop();
  return lower.concat(upper);
}

export interface Decor {
  /** The lines lie on a face with this outward normal: they are drawn only when it faces the viewer. */
  n?: V3;
  lines: V3[][];
  line?: string;
  close?: boolean;
  fill?: Tone;
}
export interface PolyOptions {
  outline?: string | null;
  crease?: string | null;
  /** The tone of a face, from its outward normal and its index; default is by the light. */
  tone?: (n: V3, face: number) => Tone | undefined;
  decor?: Decor[];
  ghost?: boolean;
  /** Draw nothing: the shape only takes part in the depth test (it stands in for a group of thin parts). */
  unseen?: boolean;
}

const faceTone = (cam: Camera, n: V3): Tone => {
  const l = dot(n, cam.L);
  return l >= cam.flat[0] ? "paper" : l >= cam.flat[1] ? "tone1" : "tone2";
};

function decorEls(cam: Camera, decor: Decor[] | undefined): El[] {
  const out: El[] = [];
  for (const dec of decor ?? []) {
    if (dec.n && dot(dec.n, cam.V) <= 1e-6) continue;
    const path = dec.lines.map((l) => polyline(l.map((p) => project(cam, p)), dec.close)).join("");
    out.push({ cls: `${dec.fill ?? ""} ${dec.line ?? (dec.fill ? "" : "faint")}`.trim(), d: path });
  }
  return out;
}

/** A convex body with flat faces: `faces` index into `verts`, in any winding. */
export function poly(cam: Camera, verts: V3[], faces: number[][], options: PolyOptions = {}): Part {
  const { outline = "ink", crease = "thin" } = options;
  const centre = mul(verts.reduce((a, b) => add(a, b), [0, 0, 0] as V3), 1 / verts.length);
  const P = verts.map((v) => project(cam, v));
  const normals = faces.map((f) => {
    let n: V3 = [0, 0, 0];
    for (let i = 0; i < f.length; i++) {
      const a = verts[f[i]!]!;
      const b = verts[f[(i + 1) % f.length]!]!;
      n = add(n, [(a[1] - b[1]) * (a[2] + b[2]), (a[2] - b[2]) * (a[0] + b[0]), (a[0] - b[0]) * (a[1] + b[1])]);
    }
    n = unit(n);
    return dot(n, sub(verts[f[0]!]!, centre)) < 0 ? mul(n, -1) : n;
  });
  const shows = normals.map((n) => dot(n, cam.V) > 1e-6);
  const edges = new Map<string, { a: number; b: number; faces: number[] }>();
  faces.forEach((f, fi) => {
    for (let i = 0; i < f.length; i++) {
      const a = f[i]!;
      const b = f[(i + 1) % f.length]!;
      const key = a < b ? `${a}-${b}` : `${b}-${a}`;
      const e = edges.get(key) ?? { a, b, faces: [] };
      e.faces.push(fi);
      edges.set(key, e);
    }
  });
  const rim: Array<[number, number]> = [];
  let folds = "";
  for (const e of edges.values()) {
    const count = e.faces.filter((f) => shows[f]).length;
    if (count === 1) rim.push([e.a, e.b]);
    else if (count === 2) folds += `M${pt(P[e.a]!)}L${pt(P[e.b]!)}`;
  }
  // Chain the rim into one loop.
  const loop: number[] = [];
  if (rim.length) {
    const left = rim.slice();
    const first = left.pop()!;
    loop.push(first[0], first[1]);
    while (left.length) {
      const tail = loop[loop.length - 1]!;
      const i = left.findIndex((e) => e[0] === tail || e[1] === tail);
      if (i < 0) break;
      const [e] = left.splice(i, 1);
      loop.push(e![0] === tail ? e![1] : e![0]);
    }
    if (loop[0] === loop[loop.length - 1]) loop.pop();
  }
  const rimPath = polyline(loop.map((i) => P[i]!), true);
  const tones = faces.map((_, i) => options.tone?.(normals[i]!, i) ?? faceTone(cam, normals[i]!));
  const visible = faces.map((_, i) => i).filter((i) => shows[i]);
  const count: Record<string, number> = {};
  for (const i of visible) count[tones[i]!] = (count[tones[i]!] ?? 0) + 1;
  const base = (Object.keys(count).sort((a, b) => count[b]! - count[a]!)[0] ?? "paper") as Tone;
  const els: El[] = [...el(base, rimPath)];
  for (const i of visible) if (tones[i] !== base) els.push({ cls: tones[i]!, d: polyline(faces[i]!.map((v) => P[v]!), true) });
  els.push(...decorEls(cam, options.decor));
  if (crease) els.push(...el(crease, folds));
  if (outline) els.push(...el(outline, rimPath));
  const solid = faces.map((f, i) => ({ n: normals[i]!, d: dot(normals[i]!, verts[f[0]!]!) }));
  return { els: options.unseen ? [] : els, pts: loop.map((i) => P[i]!), solids: options.ghost ? [] : [solid], centre };
}

/** A box from its centre, three unit axes and three half-sizes. */
export function box(cam: Camera, c: V3, axes: [V3, V3, V3], half: V3, options: PolyOptions = {}): Part {
  const verts: V3[] = [];
  for (const k of [-1, 1]) for (const j of [-1, 1]) for (const i of [-1, 1]) verts.push(add(add(along(c, axes[0], i * half[0]), mul(axes[1], j * half[1])), mul(axes[2], k * half[2])));
  return poly(cam, verts, [[0, 1, 3, 2], [4, 5, 7, 6], [0, 1, 5, 4], [2, 3, 7, 6], [0, 2, 6, 4], [1, 3, 7, 5]], options);
}
export const XYZ: [V3, V3, V3] = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
/** A box with its sides along the model's axes, from two opposite corners. */
export function block(cam: Camera, lo: V3, hi: V3, options: PolyOptions = {}): Part {
  return box(cam, mul(add(lo, hi), 0.5), XYZ, mul(sub(hi, lo), 0.5), options);
}

/** A prism: the polygon `shape` ([across, up] pairs in the frame's u, v plane) carried from s0 to s1 along the axis. */
export function prism(cam: Camera, F: Frame, shape: V2[], s0: number, s1: number, options: PolyOptions = {}): Part {
  const n = shape.length;
  const at = (s: number, p: V2): V3 => add(along(along(F.o, F.a, s), F.u, p[0]), mul(F.v, p[1]));
  const verts = [...shape.map((p) => at(s0, p)), ...shape.map((p) => at(s1, p))];
  const faces: number[][] = [shape.map((_, i) => i), shape.map((_, i) => n + i)];
  for (let i = 0; i < n; i++) faces.push([i, (i + 1) % n, n + ((i + 1) % n), n + i]);
  return poly(cam, verts, faces, options);
}

export interface PanelOptions {
  /** Tone of the side the corners wind counter-clockwise on, and of the other side. */
  front?: Tone;
  back?: Tone;
  outline?: string | null;
  /** Lines and filled shapes drawn on the panel, whichever side shows. */
  decor?: Decor[];
  /** Thickness given to the panel in the depth test. */
  thick?: number;
  ghost?: boolean;
  /** Draw nothing: the panel only takes part in the depth test. */
  unseen?: boolean;
}
/** A flat plate (any convex outline) seen from either side. */
export function panel(cam: Camera, corners: V3[], options: PanelOptions = {}): Part {
  const { outline = "ink", thick = 0.08 } = options;
  let n: V3 = [0, 0, 0];
  for (let i = 0; i < corners.length; i++) {
    const a = corners[i]!;
    const b = corners[(i + 1) % corners.length]!;
    n = add(n, [(a[1] - b[1]) * (a[2] + b[2]), (a[2] - b[2]) * (a[0] + b[0]), (a[0] - b[0]) * (a[1] + b[1])]);
  }
  n = unit(n);
  const front = dot(n, cam.V) > 0;
  const lit = front ? n : mul(n, -1);
  const tone = (front ? options.front : (options.back ?? options.front)) ?? faceTone(cam, lit);
  const P = corners.map((c) => project(cam, c));
  const path = polyline(P, true);
  const els: El[] = [...el(tone, path), ...decorEls(cam, options.decor?.map((dec) => ({ ...dec, n: undefined })))];
  if (outline) els.push(...el(outline, path));
  const centre = mul(corners.reduce((a, b) => add(a, b), [0, 0, 0] as V3), 1 / corners.length);
  const d = dot(n, corners[0]!);
  const solid: Plane[] = [{ n, d: d + thick / 2 }, { n: mul(n, -1), d: -d + thick / 2 }];
  for (let i = 0; i < corners.length; i++) {
    const a = corners[i]!;
    const b = corners[(i + 1) % corners.length]!;
    let side = unit(cross(sub(b, a), n));
    if (dot(side, sub(centre, a)) > 0) side = mul(side, -1);
    solid.push({ n: side, d: dot(side, a) });
  }
  return { els: options.unseen ? [] : els, pts: P, solids: options.ghost ? [] : [solid], centre };
}

/** Lines across a four-cornered panel: `count` evenly spaced lines joining side a→b to side d→c (so at count = 1, the middle). */
export function rungs(q: [V3, V3, V3, V3], count: number, inset = 0): V3[][] {
  const out: V3[][] = [];
  for (let i = 1; i <= count; i++) {
    const t = i / (count + 1);
    const a = lerp(q[0], q[1], t);
    const b = lerp(q[3], q[2], t);
    out.push([lerp(a, b, inset), lerp(a, b, 1 - inset)]);
  }
  return out;
}

/** Loose drawn elements with no body of their own (lines that ride on another part). */
export function marks(cam: Camera, decor: Decor[]): Part {
  const els = decorEls(cam, decor);
  const pts = decor.flatMap((d) => d.lines.flat().map((p) => project(cam, p)));
  const all = decor.flatMap((d) => d.lines.flat());
  const centre = all.length ? mul(all.reduce((a, b) => add(a, b), [0, 0, 0] as V3), 1 / all.length) : ([0, 0, 0] as V3);
  return { els, pts, solids: [], centre };
}

// ───────── the scene: order and output ─────────

/** One part as it is painted: its elements, and the outline of what its fill covers (null if it has no fill). */
interface Painted {
  els: El[];
  mask: V2[] | null;
}
interface Item {
  name: string;
  parts: Painted[];
  hull: V2[];
  box: [number, number, number, number];
  solids: Plane[][];
  depth: number;
  after: string[];
  before: string[];
  group?: string;
}
export interface ItemOptions {
  /** Names (or prefixes ending in *) of items this one is drawn after, or before, whatever the depth test says. */
  after?: string[];
  before?: string[];
  /**
   * Items that share a group are painted together, on top of everything else, inside one `<g class="…">`: a part
   * of the craft that the drawing's own style moves as one (give the class the craft's id as a prefix). Nothing
   * outside the group counts as hidden by it, since it may move away.
   */
  group?: string;
}

function clip(subject: V2[], against: V2[]): V2[] {
  let out = subject;
  for (let i = 0; i < against.length && out.length; i++) {
    const a = against[i]!;
    const b = against[(i + 1) % against.length]!;
    const side = (p: V2) => (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]);
    const next: V2[] = [];
    for (let j = 0; j < out.length; j++) {
      const p = out[j]!;
      const q = out[(j + 1) % out.length]!;
      const sp = side(p);
      const sq = side(q);
      if (sp >= 0) next.push(p);
      if (sp >= 0 !== sq >= 0) {
        const t = sp / (sp - sq);
        next.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]);
      }
    }
    out = next;
  }
  return out;
}
const area = (p: V2[]): number => {
  let s = 0;
  for (let i = 0; i < p.length; i++) s += p[i]![0] * p[(i + 1) % p.length]![1] - p[(i + 1) % p.length]![0] * p[i]![1];
  return s / 2;
};

// ───────── hidden lines ─────────

const FILL = /^(paper|tone1|tone2|solid|f1)$/;
const STROKE = /^(ink|thin|faint|c1)$/;

/** An arc as the browser draws it from an "A" command, walked in short chords from p0 (not included) to p1. */
function chords(p0: V2, rx: number, ry: number, turned: number, large: number, sweep: number, p1: V2): V2[] {
  rx = Math.abs(rx);
  ry = Math.abs(ry);
  if (rx < 1e-9 || ry < 1e-9) return [p1];
  const c = Math.cos(rad(turned));
  const s = Math.sin(rad(turned));
  const dx = (p0[0] - p1[0]) / 2;
  const dy = (p0[1] - p1[1]) / 2;
  const x = c * dx + s * dy;
  const y = -s * dx + c * dy;
  const stretch = (x * x) / (rx * rx) + (y * y) / (ry * ry);
  if (stretch > 1) {
    rx *= Math.sqrt(stretch);
    ry *= Math.sqrt(stretch);
  }
  const under = rx * rx * y * y + ry * ry * x * x;
  let k = under < 1e-12 ? 0 : Math.sqrt(Math.max(0, (rx * rx * ry * ry - under) / under));
  if (large === sweep) k = -k;
  const cx = (k * rx * y) / ry;
  const cy = (-k * ry * x) / rx;
  const ox = c * cx - s * cy + (p0[0] + p1[0]) / 2;
  const oy = s * cx + c * cy + (p0[1] + p1[1]) / 2;
  const t0 = Math.atan2((y - cy) / ry, (x - cx) / rx);
  let span = Math.atan2((-y - cy) / ry, (-x - cx) / rx) - t0;
  if (sweep && span < 0) span += TAU;
  if (!sweep && span > 0) span -= TAU;
  const n = Math.max(3, Math.ceil((Math.abs(span) * Math.max(rx, ry)) / 1.6));
  const out: V2[] = [];
  for (let i = 1; i < n; i++) {
    const t = t0 + (span * i) / n;
    const ex = rx * Math.cos(t);
    const ey = ry * Math.sin(t);
    out.push([c * ex - s * ey + ox, s * ex + c * ey + oy]);
  }
  out.push(p1);
  return out;
}

/** One subpath of a path written by this file (M, L, A and Z only): its text, and its points with the arcs walked. */
interface Sub {
  src: string;
  pts: V2[];
  closed: boolean;
}
function subpathsOf(d: string): Sub[] {
  const out: Sub[] = [];
  let cur: Sub | null = null;
  for (const m of d.matchAll(/([MLAZ])([^MLAZ]*)/g)) {
    const n = (m[2]!.match(/-?\d*\.?\d+(?:e-?\d+)?/g) ?? []).map(Number);
    if (m[1] === "M") {
      cur = { src: m[0], pts: [[n[0]!, n[1]!]], closed: false };
      out.push(cur);
    } else if (cur) {
      cur.src += m[0];
      if (m[1] === "L") cur.pts.push([n[0]!, n[1]!]);
      else if (m[1] === "A") cur.pts.push(...chords(cur.pts[cur.pts.length - 1]!, n[0]!, n[1]!, n[2]!, n[3]!, n[4]!, [n[5]!, n[6]!]));
      else cur.closed = true;
    }
  }
  return out;
}

/** What is left of some polylines outside a convex polygon; `inset` shrinks the polygon first. */
function outside(lines: V2[][], polygon: V2[], inset: number): { lines: V2[][]; cut: boolean } {
  const sign = area(polygon) > 0 ? 1 : -1;
  const edges = polygon.map((a, i) => {
    const b = polygon[(i + 1) % polygon.length]!;
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const nx = (sign * (b[1] - a[1])) / l;
    const ny = (-sign * (b[0] - a[0])) / l;
    return { nx, ny, d: nx * a[0] + ny * a[1] - inset };
  });
  const out: V2[][] = [];
  let cut = false;
  for (const line of lines) {
    let cur: V2[] = [];
    const flush = () => {
      if (cur.length > 1) out.push(cur);
      cur = [];
    };
    for (let i = 0; i < line.length - 1; i++) {
      const p = line[i]!;
      const q = line[i + 1]!;
      let from = 0;
      let to = 1;
      for (const e of edges) {
        const fp = e.nx * p[0] + e.ny * p[1] - e.d;
        const fq = e.nx * q[0] + e.ny * q[1] - e.d;
        if (fp > 0 && fq > 0) {
          to = -1;
          break;
        }
        if (fp > 0) from = Math.max(from, fp / (fp - fq));
        else if (fq > 0) to = Math.min(to, fp / (fp - fq));
      }
      if (to - from < 1e-6) {
        if (!cur.length) cur.push(p);
        cur.push(q);
        continue;
      }
      cut = true;
      const at = (t: number): V2 => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
      if (from > 1e-6) {
        if (!cur.length) cur.push(p);
        cur.push(at(from));
      }
      flush();
      if (to < 1 - 1e-6) cur = [at(to), q];
    }
    flush();
  }
  return { lines: out, cut };
}
const boxOf = (points: V2[]): [number, number, number, number] => {
  const b: [number, number, number, number] = [Infinity, Infinity, -Infinity, -Infinity];
  for (const p of points) {
    b[0] = Math.min(b[0], p[0]);
    b[1] = Math.min(b[1], p[1]);
    b[2] = Math.max(b[2], p[0]);
    b[3] = Math.max(b[3], p[1]);
  }
  return b;
};
interface Cover {
  polygon: V2[];
  box: [number, number, number, number];
}
/**
 * An element with the lines that later parts cover taken out, so that no stroke lies under a fill (a page may
 * make the fills a little transparent, and a hidden line would then show through as a ghost). A cut line stops a
 * hair inside the part that hides it, under that part's own outline.
 */
function shown(e: El, later: Cover[]): El[] {
  const classes = e.cls.split(" ");
  const stroke = classes.filter((c) => STROKE.test(c));
  if (!stroke.length || !e.d || !later.length) return [e];
  let changed = false;
  let d = "";
  for (const sub of subpathsOf(e.d)) {
    let lines: V2[][] = [sub.closed ? [...sub.pts, sub.pts[0]!] : sub.pts];
    const box = boxOf(sub.pts);
    let cut = false;
    for (const cover of later) {
      if (cover.box[0] > box[2] || box[0] > cover.box[2] || cover.box[1] > box[3] || box[1] > cover.box[3]) continue;
      const left = outside(lines, cover.polygon, 0.1);
      if (!left.cut) continue;
      cut = true;
      lines = left.lines;
      if (!lines.length) break;
    }
    if (!cut) {
      d += sub.src;
      continue;
    }
    changed = true;
    for (const line of lines) {
      let length = 0;
      for (let i = 1; i < line.length; i++) length += Math.hypot(line[i]![0] - line[i - 1]![0], line[i]![1] - line[i - 1]![1]);
      if (length > 0.3) d += polyline(line);
    }
  }
  if (!changed) return [e];
  const out: El[] = [];
  const fill = classes.filter((c) => FILL.test(c));
  if (fill.length) out.push({ cls: fill.join(" "), d: e.d });
  if (d) out.push({ cls: stroke.join(" "), d });
  return out;
}

export class Scene {
  items: Item[] = [];
  notes: string[] = [];
  /** An item of which less than this fraction shows is left out, like one that is hidden altogether: it would only be a stray sliver. */
  sliver = 0;
  /**
   * Take out the lines that nearer parts hide, so that no stroke lies under a fill. Off by default (the drawing is
   * then a plain painter's stack, which looks the same wherever the page's fills are opaque).
   */
  cut = false;
  /**
   * Put an `ink` line round the outside of the craft: under everything else goes the outline of every part that
   * has no ink outline of its own, so that a small part drawn in `thin` still meets the background with a
   * full-weight edge (inside the craft, where it lies on another part, it keeps its thin line). Off by default.
   */
  contour = false;
  constructor(public cam: Camera) {}

  add(name: string, parts: Part | Part[], options: ItemOptions = {}): void {
    const list = Array.isArray(parts) ? parts : [parts];
    const points = list.flatMap((p) => p.pts);
    let hull = hullOf(points).map((i) => points[i]!);
    if (area(hull) < 0) hull = hull.reverse();
    const xs = points.map((p) => p[0]);
    const ys = points.map((p) => p[1]);
    const centre = mul(list.reduce((a, p) => add(a, p.centre), [0, 0, 0] as V3), 1 / Math.max(1, list.length));
    const painted = list.map((p): Painted => {
      const filled = p.els.length > 0 && p.els[0]!.cls.split(" ").some((c) => FILL.test(c)) && p.pts.length > 2;
      return { els: p.els, mask: filled ? hullOf(p.pts).map((i) => p.pts[i]!) : null };
    });
    this.items.push({
      name,
      parts: painted,
      hull,
      box: [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)],
      solids: list.flatMap((p) => p.solids),
      depth: dot(centre, this.cam.V),
      after: options.after ?? [],
      before: options.before ?? [],
      group: options.group,
    });
  }

  /** The depth of the nearest surface of an item on the line of sight through a screen point, or null. */
  private front(item: Item, p: V2): number | null {
    const { R, U, V, scale, shift } = this.cam;
    const o = add(mul(R, (p[0] - shift[0]) / scale), mul(U, -(p[1] - shift[1]) / scale));
    let best: number | null = null;
    for (const solid of item.solids) {
      let lo = -Infinity;
      let hi = Infinity;
      for (const plane of solid) {
        const nv = dot(plane.n, V);
        const rest = plane.d - dot(plane.n, o);
        if (Math.abs(nv) < 1e-9) {
          if (rest < 0) {
            lo = 1;
            hi = 0;
            break;
          }
        } else if (nv > 0) hi = Math.min(hi, rest / nv);
        else lo = Math.max(lo, rest / nv);
      }
      if (lo <= hi && (best === null || hi > best)) best = hi;
    }
    return best;
  }

  /** Positive when `a` is in front of `b` where they overlap on screen, negative for the reverse, 0 when they do not meet. */
  private compare(a: Item, b: Item): number {
    if (a.box[0] > b.box[2] || b.box[0] > a.box[2] || a.box[1] > b.box[3] || b.box[1] > a.box[3]) return 0;
    if (!a.solids.length || !b.solids.length) return 0;
    const common = clip(a.hull, b.hull);
    if (common.length < 3 || Math.abs(area(common)) < 0.5) return 0;
    const xs = common.map((p) => p[0]);
    const ys = common.map((p) => p[1]);
    const x0 = Math.min(...xs);
    const x1 = Math.max(...xs);
    const y0 = Math.min(...ys);
    const y1 = Math.max(...ys);
    let forA = 0;
    let forB = 0;
    for (const G of [9, 28]) {
      let met = 0;
      for (let i = 0; i < G; i++) {
        for (let j = 0; j < G; j++) {
          const p: V2 = [x0 + ((i + 0.5) / G) * (x1 - x0), y0 + ((j + 0.5) / G) * (y1 - y0)];
          const da = this.front(a, p);
          if (da === null) continue;
          const db = this.front(b, p);
          if (db === null) continue;
          met++;
          const diff = da - db;
          if (diff > 0.02) forA += Math.min(diff, 3) + 0.2;
          else if (diff < -0.02) forB += Math.min(-diff, 3) + 0.2;
        }
      }
      if (met > 3) break;
    }
    if (forA && forB && Math.min(forA, forB) > 0.35 * Math.max(forA, forB)) this.notes.push(`interlocked: ${a.name} / ${b.name} (${forA.toFixed(1)} : ${forB.toFixed(1)})`);
    return forA - forB;
  }

  private order(): Item[] {
    const n = this.items.length;
    const edges = new Map<number, Map<number, number>>(); // from → (to → weight): `from` is drawn before `to`
    const set = (from: number, to: number, w: number) => {
      edges.get(to)?.delete(from);
      if (!edges.has(from)) edges.set(from, new Map());
      edges.get(from)!.set(to, w);
    };
    for (let i = 0; i < n; i++) {
      for (let j = i + 1; j < n; j++) {
        const c = this.compare(this.items[i]!, this.items[j]!);
        if (c > 0) set(j, i, c);
        else if (c < 0) set(i, j, -c);
      }
    }
    const match = (pattern: string, name: string) => (pattern.endsWith("*") ? name.startsWith(pattern.slice(0, -1)) : name === pattern);
    this.items.forEach((item, i) => {
      this.items.forEach((other, j) => {
        if (i === j) return;
        if (item.after.some((p) => match(p, other.name))) set(j, i, 1e6);
        if (item.before.some((p) => match(p, other.name))) set(i, j, 1e6);
      });
    });
    const incoming = new Array<number>(n).fill(0);
    for (const m of edges.values()) for (const to of m.keys()) incoming[to]!++;
    const done = new Array<boolean>(n).fill(false);
    const out: Item[] = [];
    while (out.length < n) {
      let pick = -1;
      for (let i = 0; i < n; i++) {
        if (done[i] || incoming[i]! > 0) continue;
        if (pick < 0 || this.items[i]!.depth < this.items[pick]!.depth) pick = i;
      }
      if (pick < 0) {
        // A loop: release the item held back by the least.
        let least = Infinity;
        for (let i = 0; i < n; i++) {
          if (done[i]) continue;
          let held = 0;
          for (const [from, m] of edges) if (!done[from] && m.has(i)) held += m.get(i)!;
          if (held < least) {
            least = held;
            pick = i;
          }
        }
        this.notes.push(`loop broken at ${this.items[pick]!.name} (held by ${least.toFixed(1)})`);
      }
      done[pick] = true;
      out.push(this.items[pick]!);
      for (const to of edges.get(pick)?.keys() ?? []) incoming[to]!--;
      incoming[pick] = 0;
    }
    return out;
  }

  /** The extent of everything drawn, in drawing units: [x0, y0, x1, y1]. */
  extent(): [number, number, number, number] {
    const b: [number, number, number, number] = [Infinity, Infinity, -Infinity, -Infinity];
    for (const item of this.items) {
      b[0] = Math.min(b[0], item.box[0]);
      b[1] = Math.min(b[1], item.box[1]);
      b[2] = Math.max(b[2], item.box[2]);
      b[3] = Math.max(b[3], item.box[3]);
    }
    return b;
  }

  /** Items that cannot be seen at all: every sight line that meets them meets something nearer first. */
  private hidden(): Set<Item> {
    const out = new Set<Item>();
    for (const item of this.items) {
      if (!item.solids.length) continue;
      const others = this.items.filter((o) => o !== item && o.group === item.group && o.solids.length && !(o.box[0] > item.box[2] || item.box[0] > o.box[2] || o.box[1] > item.box[3] || item.box[1] > o.box[3]));
      if (!others.length) continue;
      const G = 26;
      let met = 0;
      let shown = 0;
      for (let i = 0; i < G; i++) {
        for (let j = 0; j < G; j++) {
          const p: V2 = [item.box[0] + ((i + 0.5) / G) * (item.box[2] - item.box[0]), item.box[1] + ((j + 0.5) / G) * (item.box[3] - item.box[1])];
          const d = this.front(item, p);
          if (d === null) continue;
          met++;
          if (!others.some((o) => (this.front(o, p) ?? -Infinity) > d + 0.02)) shown++;
        }
      }
      if (met > 0 && shown / met <= this.sliver) {
        out.add(item);
        this.notes.push(shown ? `only a sliver shows (${Math.round((100 * shown) / met)}%), not drawn: ${item.name}` : `hidden, not drawn: ${item.name}`);
      } else if (met > 0 && shown / met < 0.2) this.notes.push(`mostly hidden (${Math.round((100 * shown) / met)}% shows): ${item.name}`);
    }
    return out;
  }

  /**
   * The drawing, back to front (and, with `cut`, with the lines that nearer parts hide taken out). `width` and
   * `height` are the viewBox. With `names`, each item is a group that carries its name (for looking, not for shipping).
   */
  svg(width: number, height: number, names = false): string {
    const hidden = this.hidden();
    const drawn = this.order().filter((item) => !hidden.has(item));
    // The fixed craft first, then each moving group on top of it.
    const groups: Array<string | undefined> = [undefined, ...new Set(drawn.map((item) => item.group).filter((g): g is string => g !== undefined))];
    const body = groups
      .map((group) => {
        const text = this.layer(drawn.filter((item) => item.group === group), names);
        return group && text ? `<g class="${group}">\n${text}\n</g>` : text;
      })
      .filter(Boolean)
      .join("\n");
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${num(width)} ${num(height)}">\n${body}\n</svg>\n`;
  }

  /** The items of one layer (the fixed craft, or one moving group), in the order given, as paths. */
  private layer(items: Item[], names: boolean): string {
    // Every part in the order it is painted, with what its fill covers.
    const parts = items.flatMap((item) => item.parts);
    const covers = parts.map((part): Cover | null => (part.mask ? { polygon: part.mask, box: boxOf(part.mask) } : null));
    const rows: string[] = [];
    if (this.contour) {
      // The outline of each part without an ink outline of its own, under everything; with `cut`, only where it shows.
      let d = "";
      parts.forEach((part, i) => {
        const base = part.els[0];
        if (!part.mask || !base || part.els.some((e) => e.d === base.d && e.cls.split(" ").includes("ink"))) return;
        const others = this.cut ? covers.filter((c, j): c is Cover => c !== null && j !== i) : [];
        for (const e of shown({ cls: "ink", d: base.d }, others)) d += e.d;
      });
      if (d) rows.push(`<path class="ink" d="${d}"/>`);
    }
    let painted = 0;
    for (const item of items) {
      const els: El[] = [];
      for (const part of item.parts) {
        painted++;
        const later = this.cut ? covers.slice(painted).filter((c): c is Cover => c !== null) : [];
        for (const e of part.els) els.push(...shown(e, later));
      }
      // Join neighbouring strokes of one class into one path; fills stay separate.
      const merged: El[] = [];
      for (const e of els) {
        if (!e.d) continue;
        const last = merged[merged.length - 1];
        const stroke = /^(ink|thin|faint)( c1)?$/.test(e.cls);
        if (last && stroke && last.cls === e.cls) last.d += e.d;
        else merged.push({ ...e });
      }
      const paths = merged.map((e) => `<path class="${e.cls}" d="${e.d}"/>`).join("");
      if (paths) rows.push(names ? `<g data-item="${item.name}">${paths}</g>` : paths);
    }
    return rows.join("\n");
  }
}
