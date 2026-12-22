/**
 * A tiny 3-D renderer for SVG, shared by the attitude figures. Not a widget.
 *
 * There is no 3-D library in the project, so this does the minimum by hand:
 * a camera (azimuth / elevation, mild perspective), flat-shaded faces with
 * back-face culling, and the painter's algorithm (draw far things first).
 * Lines are chopped into short pieces so that they sort correctly against faces.
 */
import { useRef, useState, type ReactNode } from "react";
import { C, clamp, labelSize, linspace, useElementSize, useSvgDrag } from "../lib";
import { add, cross, dot, mv, norm, scale, sub, unit, type M3, type V3 } from "./_rot3d";

// ───────────────────────────── camera ─────────────────────────────

export interface ViewOpts {
  /** Camera azimuth, degrees, measured in the world x–y plane from +x towards +y. */
  az: number;
  /** Camera elevation above that plane (towards `up`), degrees. */
  el: number;
  /** World "up": +z by default; north-east-down scenes pass [0, 0, -1]. */
  up?: V3;
  /** Screen position of the world origin and pixels per world unit there. */
  cx: number;
  cy: number;
  scale: number;
  /** Camera distance in world units. Larger = flatter perspective. */
  dist?: number;
}

export interface Projected {
  x: number;
  y: number;
  /** Depth towards the viewer (larger = nearer). */
  z: number;
}

export interface View {
  project(p: V3): Projected;
  /** World → camera axes (x right, y up, z towards the viewer). */
  toCam(p: V3): V3;
  eye: V3;
}

export function makeView(o: ViewOpts): View {
  const up = unit(o.up ?? [0, 0, 1]);
  const az = (o.az * Math.PI) / 180;
  const el = (clamp(o.el, -89, 89) * Math.PI) / 180;
  const back = unit(add(scale([Math.cos(az), Math.sin(az), 0], Math.cos(el)), scale(up, Math.sin(el))));
  const right = unit(cross(up, back));
  const upc = cross(back, right);
  const D = o.dist ?? 9;
  const toCam = (p: V3): V3 => [dot(p, right), dot(p, upc), dot(p, back)];
  return {
    toCam,
    eye: [0, 0, D],
    project(p) {
      const c = toCam(p);
      const k = D / Math.max(0.5, D - c[2]);
      return { x: o.cx + o.scale * c[0] * k, y: o.cy - o.scale * c[1] * k, z: c[2] };
    },
  };
}

/**
 * Drag-to-orbit state for a scene. `flip` should be true for z-down (NED) scenes so that
 * dragging right always swings the near side of the scene to the right.
 */
export function useOrbit(az0: number, el0: number, flip = false) {
  const [cam, setCam] = useState({ az: az0, el: el0 });
  const camRef = useRef(cam);
  camRef.current = cam;
  const start = useRef({ x: 0, y: 0, az: az0, el: el0 });
  const onPointerDown = useSvgDrag((p, phase) => {
    if (phase === "start") {
      start.current = { x: p.x, y: p.y, az: camRef.current.az, el: camRef.current.el };
      return;
    }
    const dx = p.x - start.current.x;
    const dy = p.y - start.current.y;
    setCam({ az: start.current.az + (flip ? 1 : -1) * dx * 0.5, el: clamp(start.current.el + dy * 0.4, -80, 80) });
  });
  return { cam, onPointerDown, moved: cam.az !== az0 || cam.el !== el0, reset: () => setCam({ az: az0, el: el0 }) };
}

// ───────────────────────────── scene items ─────────────────────────────

export type Item =
  | {
      t: "face";
      pts: readonly V3[];
      /** Base CSS colour; shaded by the light unless `flat`. */
      fill: string;
      stroke?: string;
      strokeWidth?: number;
      /** Visible from both sides (fins, plates). Closed solids leave this off and get culled. */
      twoSided?: boolean;
      flat?: boolean;
      opacity?: number;
      bias?: number;
    }
  | { t: "seg"; a: V3; b: V3; color: string; width?: number; dash?: string; opacity?: number; bias?: number }
  | { t: "head"; tip: V3; from: V3; color: string; size?: number; opacity?: number; bias?: number }
  | {
      t: "text";
      at: V3;
      text: string;
      color?: string;
      size?: number;
      bold?: boolean;
      dx?: number;
      dy?: number;
      /** Moved this many pixels to the side of the line from the world origin to `at`, as seen on screen. */
      side?: number;
      opacity?: number;
      bias?: number;
    }
  | { t: "dot"; at: V3; r: number; color: string; stroke?: string; opacity?: number; bias?: number };

/** A straight line chopped into `n` pieces (so it depth-sorts against faces). */
export function line(a: V3, b: V3, color: string, o: { width?: number; dash?: string; opacity?: number; n?: number; bias?: number } = {}): Item[] {
  const n = Math.max(1, o.n ?? 8);
  const out: Item[] = [];
  for (let i = 0; i < n; i++) {
    out.push({
      t: "seg",
      a: add(a, scale(sub(b, a), i / n)),
      b: add(a, scale(sub(b, a), (i + 1) / n)),
      color,
      width: o.width,
      dash: o.dash,
      opacity: o.opacity,
      bias: o.bias,
    });
  }
  return out;
}

/** A polyline through the given points. */
export function polyline(pts: readonly V3[], color: string, o: { width?: number; dash?: string; opacity?: number; bias?: number } = {}): Item[] {
  const out: Item[] = [];
  for (let i = 0; i + 1 < pts.length; i++) out.push({ t: "seg", a: pts[i]!, b: pts[i + 1]!, color, ...o });
  return out;
}

/** A vector arrow from a to b with an optional label just beyond the tip. */
export function arrow3(
  a: V3,
  b: V3,
  color: string,
  o: { width?: number; label?: string; size?: number; head?: number; opacity?: number; n?: number; bold?: boolean; bias?: number; labelColor?: string; side?: number } = {},
): Item[] {
  const items = line(a, b, color, { width: o.width ?? 2.2, opacity: o.opacity, n: o.n ?? 8, bias: o.bias });
  items.push({ t: "head", tip: b, from: a, color, size: o.head ?? 9, opacity: o.opacity, bias: o.bias });
  if (o.label) {
    const d = unit(sub(b, a));
    items.push({ t: "text", at: add(b, scale(d, 0.16)), text: o.label, color: o.labelColor ?? color, size: o.size ?? 13, bold: o.bold ?? true, side: o.side, opacity: o.opacity, bias: o.bias });
  }
  return items;
}

/** A circle of radius r about `center` in the plane spanned by unit vectors u and v. */
export function ring(center: V3, u: V3, v: V3, r: number, color: string, o: { width?: number; opacity?: number; n?: number; dash?: string; bias?: number } = {}): Item[] {
  const n = o.n ?? 56;
  const pts: V3[] = [];
  for (let i = 0; i <= n; i++) {
    const t = (2 * Math.PI * i) / n;
    pts.push(add(center, add(scale(u, r * Math.cos(t)), scale(v, r * Math.sin(t)))));
  }
  return polyline(pts, color, { width: o.width ?? 2, opacity: o.opacity, dash: o.dash, bias: o.bias });
}

/** An arc: the path of point `p0` as it turns by `angle` about `axis` (through the origin). */
export function sweep(p0: V3, axis: V3, angle: number, color: string, o: { width?: number; opacity?: number; dash?: string; bias?: number } = {}): Item[] {
  const k = unit(axis);
  const n = Math.max(2, Math.ceil(Math.abs(angle) / 0.12));
  const pts: V3[] = [];
  for (let i = 0; i <= n; i++) {
    const t = (angle * i) / n;
    // Rodrigues' rotation formula.
    pts.push(add(add(scale(p0, Math.cos(t)), scale(cross(k, p0), Math.sin(t))), scale(k, dot(k, p0) * (1 - Math.cos(t)))));
  }
  return polyline(pts, color, o);
}

/** The color of a face, mixed toward the page: `lit` is 1 on a face turned to the light, the palest on paper and the strongest at night. */
export const shade = (color: string, lit: number): string => {
  const mix = (share: number) => `color-mix(in oklab, ${color} ${Math.round(share * 100)}%, var(--surface))`;
  const k = clamp(lit, 0, 1);
  return `light-dark(${mix(0.84 - 0.46 * k)}, ${mix(0.42 + 0.58 * k)})`;
};

const LIGHT = unit([-0.45, 0.75, 0.6]);

/** Project, cull, shade, depth-sort and emit SVG elements. */
export function renderScene(view: View, items: readonly Item[]): ReactNode[] {
  const out: { z: number; el: ReactNode }[] = [];
  items.forEach((it, i) => {
    const bias = it.bias ?? 0;
    if (it.t === "face") {
      const cam = it.pts.map(view.toCam);
      let n: V3 = [0, 0, 0];
      // Newell's method: robust for slightly non-planar quads.
      for (let k = 0; k < cam.length; k++) {
        const p = cam[k]!;
        const q = cam[(k + 1) % cam.length]!;
        n = add(n, [(p[1] - q[1]) * (p[2] + q[2]), (p[2] - q[2]) * (p[0] + q[0]), (p[0] - q[0]) * (p[1] + q[1])]);
      }
      const len = norm(n);
      if (len < 1e-12) return;
      n = scale(n, 1 / len);
      const centre = scale(cam.reduce((s, p) => add(s, p), [0, 0, 0] as V3), 1 / cam.length);
      const facing = dot(n, sub(view.eye, centre));
      if (!it.twoSided && facing <= 0) return;
      const lit = it.twoSided ? Math.abs(dot(n, LIGHT)) : Math.max(0, dot(n, LIGHT));
      const fill = it.flat ? it.fill : shade(it.fill, lit);
      const pts = it.pts.map((p) => view.project(p));
      out.push({
        z: centre[2] + bias,
        el: (
          <polygon
            key={i}
            points={pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ")}
            style={{ fill, stroke: it.stroke ?? fill }}
            strokeWidth={it.strokeWidth ?? 0.7}
            strokeLinejoin="round"
            opacity={it.opacity}
          />
        ),
      });
    } else if (it.t === "seg") {
      const a = view.project(it.a);
      const b = view.project(it.b);
      out.push({
        z: (a.z + b.z) / 2 + bias,
        el: (
          <line
            key={i}
            x1={a.x.toFixed(1)}
            y1={a.y.toFixed(1)}
            x2={b.x.toFixed(1)}
            y2={b.y.toFixed(1)}
            stroke={it.color}
            strokeWidth={it.width ?? 1.6}
            strokeDasharray={it.dash}
            strokeLinecap="round"
            opacity={it.opacity}
          />
        ),
      });
    } else if (it.t === "head") {
      const tip = view.project(it.tip);
      const from = view.project(it.from);
      const dx = tip.x - from.x;
      const dy = tip.y - from.y;
      const len = Math.hypot(dx, dy);
      if (len < 1.5) {
        // Pointing straight at (or away from) the viewer: show a dot instead of a head.
        out.push({ z: tip.z + bias + 0.01, el: <circle key={i} cx={tip.x.toFixed(1)} cy={tip.y.toFixed(1)} r={3} fill={it.color} opacity={it.opacity} /> });
        return;
      }
      const ux = dx / len;
      const uy = dy / len;
      const h = Math.min(it.size ?? 9, len * 0.7);
      const w = h * 0.42;
      const tx = tip.x + ux * h * 0.35;
      const ty = tip.y + uy * h * 0.35;
      const bx = tx - ux * h;
      const by = ty - uy * h;
      out.push({
        z: tip.z + bias + 0.01,
        el: (
          <polygon
            key={i}
            points={`${tx.toFixed(1)},${ty.toFixed(1)} ${(bx - uy * w).toFixed(1)},${(by + ux * w).toFixed(1)} ${(bx + uy * w).toFixed(1)},${(by - ux * w).toFixed(1)}`}
            fill={it.color}
            opacity={it.opacity}
          />
        ),
      });
    } else if (it.t === "text") {
      const p = view.project(it.at);
      const o = view.project([0, 0, 0]);
      const away = (it.side ?? 0) / (Math.hypot(p.x - o.x, p.y - o.y) || 1);
      out.push({
        z: p.z + bias + 50,
        el: (
          <text
            key={i}
            x={(p.x + (it.dx ?? 0) - (p.y - o.y) * away).toFixed(1)}
            y={(p.y + (it.dy ?? 0) + (p.x - o.x) * away).toFixed(1)}
            textAnchor="middle"
            dominantBaseline="middle"
            className="w-svg-label"
            fill={it.color ?? C.muted}
            opacity={it.opacity}
            style={{ fontSize: labelSize(it.size ?? 12), fontWeight: it.bold ? 650 : undefined, paintOrder: "stroke", stroke: C.surface, strokeWidth: 3, strokeLinejoin: "round" }}
          >
            {it.text}
          </text>
        ),
      });
    } else {
      const p = view.project(it.at);
      out.push({
        z: p.z + bias + 0.02,
        el: <circle key={i} cx={p.x.toFixed(1)} cy={p.y.toFixed(1)} r={it.r} fill={it.color} stroke={it.stroke} strokeWidth={it.stroke ? 1.5 : undefined} opacity={it.opacity} />,
      });
    }
  });
  out.sort((a, b) => a.z - b.z);
  return out.map((o) => o.el);
}

// ───────────────────────────── models ─────────────────────────────

export interface ModelFace {
  pts: V3[];
  /** Which part of the model this face belongs to, for colouring. */
  part: string;
  twoSided?: boolean;
}

/** Flip the winding if needed so the face normal points away from `inside`. */
function outward(pts: V3[], inside: V3): V3[] {
  let n: V3 = [0, 0, 0];
  for (let k = 0; k < pts.length; k++) {
    const p = pts[k]!;
    const q = pts[(k + 1) % pts.length]!;
    n = add(n, [(p[1] - q[1]) * (p[2] + q[2]), (p[2] - q[2]) * (p[0] + q[0]), (p[0] - q[0]) * (p[1] + q[1])]);
  }
  const centre = scale(pts.reduce((s, p) => add(s, p), [0, 0, 0] as V3), 1 / pts.length);
  return dot(n, sub(centre, inside)) >= 0 ? pts : pts.slice().reverse();
}

/**
 * Surface of revolution about the x axis from a profile of [x, radius] points,
 * with `n` facets around. Each profile segment is tagged with a part name.
 */
export function revolve(profile: readonly (readonly [number, number])[], parts: readonly string[], n = 14): ModelFace[] {
  const faces: ModelFace[] = [];
  const P = (j: number, i: number): V3 => {
    const [x, r] = profile[j]!;
    const a = (2 * Math.PI * i) / n;
    return [x, r * Math.cos(a), r * Math.sin(a)];
  };
  for (let j = 0; j + 1 < profile.length; j++) {
    const xm = (profile[j]![0] + profile[j + 1]![0]) / 2;
    for (let i = 0; i < n; i++) {
      const quad = [P(j, i), P(j + 1, i), P(j + 1, i + 1), P(j, i + 1)].filter(
        (p, k, arr) => k === 0 || norm(sub(p, arr[k - 1]!)) > 1e-9,
      );
      if (quad.length >= 3 && norm(sub(quad[0]!, quad[quad.length - 1]!)) < 1e-9) quad.pop();
      if (quad.length < 3) continue;
      faces.push({ pts: outward(quad, [xm, 0, 0]), part: parts[j] ?? "body" });
    }
  }
  return faces;
}

/** A flat n-gon disc at x, facing along ±x. */
export function disc(x: number, r: number, facing: 1 | -1, part: string, n = 14): ModelFace {
  const pts: V3[] = [];
  for (let i = 0; i < n; i++) {
    const a = (2 * Math.PI * i) / n;
    pts.push([x, r * Math.cos(a), r * Math.sin(a)]);
  }
  return { pts: outward(pts, [x - facing, 0, 0]), part };
}

/**
 * A small rocket in body axes: x out of the nose, y to the right, z out of the belly.
 * About 2.3 units long. Parts: body, nose, bell, base, fin, fin-belly.
 */
export function rocketModel(): ModelFace[] {
  const R = 0.17;
  // The barrel is six short rings: faces are sorted by the depth of their centers, and the axes that run
  // through the rocket would show through one long face whenever it is tilted toward the viewer.
  const rings = 6;
  const faces: ModelFace[] = [
    ...revolve(
      [
        ...linspace(-0.92, 0.5, rings + 1).map((x): [number, number] => [x, R]),
        [0.76, R * 0.86],
        [0.98, R * 0.52],
        [1.15, 0],
      ],
      [...new Array<string>(rings).fill("body"), "nose", "nose", "nose"],
    ),
    ...revolve(
      [
        [-1.13, 0.125],
        [-0.92, 0.06],
      ],
      ["bell"],
    ),
    disc(-0.92, R, -1, "base"),
    disc(-1.13, 0.125, -1, "exit"),
  ];
  // Four fins: ±y and ±z. The +z ("belly") fin gets its own part name so roll is visible.
  const fin = (dir: V3, part: string): ModelFace => ({
    pts: [add([-0.5, 0, 0], scale(dir, R)), add([-0.92, 0, 0], scale(dir, R)), add([-1.0, 0, 0], scale(dir, 0.46)), add([-0.78, 0, 0], scale(dir, 0.46))],
    part,
    twoSided: true,
  });
  faces.push(fin([0, 1, 0], "fin"), fin([0, -1, 0], "fin"), fin([0, 0, 1], "fin-belly"), fin([0, 0, -1], "fin"));
  return faces;
}

/** A box with half-sizes (hx, hy, hz); the six faces are parts "+x", "-x", "+y", "-y", "+z", "-z". */
export function boxModel(hx: number, hy: number, hz: number): ModelFace[] {
  const f = (pts: V3[], part: string): ModelFace => ({ pts: outward(pts, [0, 0, 0]), part });
  return [
    f([[hx, -hy, -hz], [hx, hy, -hz], [hx, hy, hz], [hx, -hy, hz]], "+x"),
    f([[-hx, -hy, -hz], [-hx, hy, -hz], [-hx, hy, hz], [-hx, -hy, hz]], "-x"),
    f([[-hx, hy, -hz], [hx, hy, -hz], [hx, hy, hz], [-hx, hy, hz]], "+y"),
    f([[-hx, -hy, -hz], [hx, -hy, -hz], [hx, -hy, hz], [-hx, -hy, hz]], "-y"),
    f([[-hx, -hy, hz], [hx, -hy, hz], [hx, hy, hz], [-hx, hy, hz]], "+z"),
    f([[-hx, -hy, -hz], [hx, -hy, -hz], [hx, hy, -hz], [-hx, hy, -hz]], "-z"),
  ];
}

/** Place a model in the world: p_world = R · p_body (+ offset), coloured by part. */
export function place(
  model: readonly ModelFace[],
  R: M3,
  colors: Record<string, string>,
  o: { offset?: V3; opacity?: number; stroke?: string; strokeWidth?: number; flat?: boolean; bias?: number } = {},
): Item[] {
  return model.map((f) => ({
    t: "face" as const,
    pts: f.pts.map((p) => (o.offset ? add(mv(R, p), o.offset) : mv(R, p))),
    fill: colors[f.part] ?? colors.default ?? C.faint,
    twoSided: f.twoSided,
    opacity: o.opacity,
    stroke: o.stroke,
    strokeWidth: o.strokeWidth,
    flat: o.flat,
    bias: o.bias,
  }));
}

/** Standard colours for the rocket model. */
export const ROCKET_COLORS: Record<string, string> = {
  body: C.faint,
  nose: C.muted,
  bell: C.faint,
  base: C.faint,
  exit: `light-dark(${C.fg}, black)`, // the mouth of the nozzle: dark in both themes
  fin: C.muted,
  "fin-belly": C.accent,
};

/**
 * Measures its own width and hands it to a render function, so a figure can re-arrange its drawing
 * (e.g. move a side panel below the 3-D view) instead of shrinking everything on a phone.
 */
export function Sized({ children }: { children: (width: number) => ReactNode }) {
  const [ref, box] = useElementSize({ width: 680, height: 380 });
  return <div ref={ref}>{children(box.width)}</div>;
}
