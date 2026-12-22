/**
 * Schematic symbols for the circuit lab. Every symbol is drawn in local pixel
 * coordinates with its first terminal at (0, 0) and its axis along +x, then
 * placed with translate · rotate · flip. Text is never drawn inside the
 * rotated group, so labels stay upright.
 */
import type { ReactNode } from "react";
import { C } from "../lib";
import { rotate } from "./sim/parts";
import type { LedColor, PartSpec } from "./sim/types";

/** Pixels per grid cell. */
export const G = 40;

export const LED_FILL: Record<LedColor, string> = {
  red: C.bad,
  orange: C.accent,
  // the theme's own yellow is a brown on paper
  yellow: `color-mix(in oklab, ${C.warn} 35%, gold)`,
  green: C.good,
  blue: C.accent2,
  // a cool white, the same on both pages: plain white cannot be seen on paper, and the color of the text is black there
  white: `color-mix(in oklab, ${C.accent2} 25%, white)`,
};

export function partTransform(p: PartSpec): string {
  return `translate(${p.x * G} ${p.y * G}) rotate(${p.rot ?? 0}) scale(1 ${p.flip ? -1 : 1})`;
}

/** Local pixel point → global pixel point. */
export function toGlobal(p: PartSpec, lx: number, ly: number): [number, number] {
  const [rx, ry] = rotate(lx, p.flip ? -ly : ly, p.rot ?? 0);
  return [p.x * G + rx, p.y * G + ry];
}

/** Arrowhead polygon at (x2, y2) pointing along (x1,y1)→(x2,y2). */
function head(x1: number, y1: number, x2: number, y2: number, size = 7): string {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const l = Math.hypot(dx, dy) || 1;
  const ux = dx / l;
  const uy = dy / l;
  const bx = x2 - ux * size;
  const by = y2 - uy * size;
  const w = size * 0.5;
  return `${x2},${y2} ${bx - uy * w},${by + ux * w} ${bx + uy * w},${by - ux * w}`;
}

export interface SymbolProps {
  spec: PartSpec;
  color: string;
  /** LED brightness 0–1. */
  glow?: number;
  /** LED is overloaded. */
  overload?: boolean;
}

const RES_PATH = "M0,0 H22 L25,-7 L31,7 L37,-7 L43,7 L49,-7 L55,7 L58,0 H80";
const IND_PATH = "M0,0 H20 a5,5 0 0 1 10,0 a5,5 0 0 1 10,0 a5,5 0 0 1 10,0 a5,5 0 0 1 10,0 H80";
const PLUS = (x: number, y: number) => `M${x - 4},${y} H${x + 4} M${x},${y - 4} V${y + 4}`;

/** The symbol of one part (inside its transform group). */
export function PartSymbol({ spec, color, glow = 0, overload = false }: SymbolProps): ReactNode {
  const sw = 2;
  const common = { fill: "none", stroke: color, strokeWidth: sw, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  switch (spec.type) {
    case "resistor":
      return <path d={RES_PATH} {...common} />;
    case "capacitor":
      return <path d="M0,0 H36 M36,-14 V14 M44,-14 V14 M44,0 H80" {...common} strokeWidth={sw} />;
    case "inductor":
      return <path d={IND_PATH} {...common} />;
    case "battery":
      return (
        <g {...common}>
          <path d="M0,0 H36 M44,0 H80 M44,-16 V16" />
          <path d="M36,-8 V8" strokeWidth={4} />
          <path d={PLUS(56, -14)} strokeWidth={1.5} />
        </g>
      );
    case "sine":
    case "square":
    case "step":
    case "isource": {
      const glyph =
        spec.type === "sine"
          ? "M30,0 C33,-11 37,-11 40,0 S47,11 50,0"
          : spec.type === "square"
            ? "M29,6 V-6 H40 V6 H51 V-6"
            : spec.type === "step"
              ? "M29,6 H39 V-6 H51"
              : "M30,0 H48";
      return (
        <g {...common}>
          <path d="M0,0 H24 M56,0 H80" />
          <circle cx={40} cy={0} r={16} />
          <path d={glyph} strokeWidth={1.6} />
          {spec.type === "isource" ? <polygon points={head(30, 0, 51, 0, 7)} fill={color} stroke="none" /> : <path d={PLUS(64, -13)} strokeWidth={1.5} />}
        </g>
      );
    }
    case "switch": {
      const closed = !!spec.closed;
      return (
        <g {...common}>
          <path d="M0,0 H21 M59,0 H80" />
          <path d={closed ? "M24,0 L54,-4" : "M24,0 L54,-18"} strokeWidth={2.4} />
          <circle cx={24} cy={0} r={3.2} fill={C.surface} strokeWidth={1.6} />
          <circle cx={56} cy={0} r={3.2} fill={C.surface} strokeWidth={1.6} />
        </g>
      );
    }
    case "spdt": {
      const to2 = !!spec.closed;
      return (
        <g {...common}>
          <path d="M0,0 H21 M67,-40 H80 M67,40 H80" />
          <path d={to2 ? "M24,0 L61,36" : "M24,0 L61,-36"} strokeWidth={2.4} />
          <circle cx={24} cy={0} r={3.2} fill={C.surface} strokeWidth={1.6} />
          <circle cx={64} cy={-40} r={3.2} fill={C.surface} strokeWidth={1.6} />
          <circle cx={64} cy={40} r={3.2} fill={C.surface} strokeWidth={1.6} />
        </g>
      );
    }
    case "diode":
    case "zener":
    case "led": {
      const bar = spec.type === "zener" ? "M45,-13 L50,-10 V10 L55,13" : "M50,-10 V10";
      const fill = spec.type === "led" ? (LED_FILL[spec.color ?? "red"] ?? C.bad) : color;
      return (
        <g>
          {spec.type === "led" && glow > 0.01 && (
            <g style={{ pointerEvents: "none" }}>
              <circle cx={40} cy={0} r={30} fill={fill} opacity={0.18 * glow} />
              <circle cx={40} cy={0} r={19} fill={fill} opacity={0.45 * glow} />
            </g>
          )}
          <g {...common}>
            <path d={`M0,0 H30 M50,0 H80 ${bar}`} />
            <polygon points="30,-10 30,10 50,0" fill={spec.type === "led" && glow > 0.05 ? fill : "none"} fillOpacity={spec.type === "led" ? Math.min(1, 0.25 + glow) : 1} />
            {spec.type === "led" && (
              <g stroke={overload ? C.bad : color} strokeWidth={1.4}>
                <path d="M40,-14 L47,-23 M48,-11 L55,-20" />
                <polygon points={head(40, -14, 48, -24, 5)} fill={overload ? C.bad : color} stroke="none" />
                <polygon points={head(48, -11, 56, -21, 5)} fill={overload ? C.bad : color} stroke="none" />
              </g>
            )}
          </g>
        </g>
      );
    }
    case "npn":
    case "pnp": {
      const pnp = spec.type === "pnp";
      return (
        <g {...common}>
          <circle cx={62} cy={0} r={27} strokeWidth={1.4} opacity={0.7} />
          <path d="M0,0 H48 M48,-7 L80,-24 V-40 M48,7 L80,24 V40" />
          <path d="M48,-15 V15" strokeWidth={3.2} />
          <polygon points={pnp ? head(80, -24, 55, -10.7, 8) : head(48, 7, 74, 20.8, 8)} fill={color} stroke="none" />
        </g>
      );
    }
    case "nmos":
    case "pmos": {
      const p = spec.type === "pmos";
      return (
        <g {...common}>
          <path d="M0,0 H38 M38,-16 V16" />
          <path d="M46,-18 V-8 M46,-5 V5 M46,8 V18" strokeWidth={2.6} />
          <path d={`M46,-13 H80 V-40 M46,13 H80 V40 M46,0 H80 V${p ? -13 : 13}`} />
          <polygon points={p ? head(52, 0, 66, 0, 7) : head(66, 0, 48, 0, 7)} fill={color} stroke="none" />
        </g>
      );
    }
    case "opamp":
      return (
        <g {...common}>
          <path d="M20,-56 L20,56 L104,0 Z" fill={C.surface} fillOpacity={0.35} />
          <path d="M0,-40 H20 M0,40 H20 M104,0 H120" />
          <path d={`M27,-40 H35 ${PLUS(31, 40)}`} strokeWidth={1.6} />
        </g>
      );
    case "ground":
      return <path d="M0,0 V10 M-12,10 H12 M-7.5,15.5 H7.5 M-3,21 H3" {...common} />;
    case "rail":
      return <path d="M0,0 V-14 M-11,-14 H11" {...common} strokeWidth={2.4} />;
  }
}

/** Where the value label goes, in local pixels (null = no label). */
export function labelAnchor(p: PartSpec): [number, number] | null {
  switch (p.type) {
    case "ground":
      return null;
    case "rail":
      return [0, -26];
    case "npn":
    case "pnp":
      return [96, 0];
    case "nmos":
    case "pmos":
      return [92, 0];
    case "spdt":
      // between the two contacts, where the lever never goes
      return [66, 0];
    case "opamp":
      return [62, 52];
    default:
      return [40, -25];
  }
}

/** Polylines (local px) along which current dots run, with the index of the terminal whose current drives them (+ = into the part at the polyline's first point). */
export function leadsOf(p: PartSpec): { pts: [number, number][]; term: number; sign: 1 | -1 }[] {
  switch (p.type) {
    case "ground":
    case "rail":
      return [];
    case "npn":
      return [
        { pts: [[0, 0], [48, 0]], term: 0, sign: 1 },
        { pts: [[80, -40], [80, -24], [48, -7]], term: 1, sign: 1 },
        { pts: [[80, 40], [80, 24], [48, 7]], term: 2, sign: 1 },
      ];
    case "pnp":
      return [
        { pts: [[0, 0], [48, 0]], term: 0, sign: 1 },
        { pts: [[80, -40], [80, -24], [48, -7]], term: 1, sign: 1 },
        { pts: [[80, 40], [80, 24], [48, 7]], term: 2, sign: 1 },
      ];
    case "nmos":
    case "pmos":
      return [
        { pts: [[80, -40], [80, -13], [46, -13]], term: 1, sign: 1 },
        { pts: [[80, 40], [80, 13], [46, 13]], term: 2, sign: 1 },
      ];
    case "opamp":
      return [{ pts: [[120, 0], [104, 0]], term: 2, sign: 1 }];
    case "spdt":
      return [
        { pts: [[0, 0], [24, 0]], term: 0, sign: 1 },
        p.closed ? { pts: [[80, 40], [64, 40], [24, 0]], term: 2, sign: 1 } : { pts: [[80, -40], [64, -40], [24, 0]], term: 1, sign: 1 },
      ];
    case "switch":
      return p.closed ? [{ pts: [[0, 0], [80, 0]], term: 0, sign: 1 }] : [];
    default:
      return [{ pts: [[0, 0], [80, 0]], term: 0, sign: 1 }];
  }
}

/** Segments (grid units) used for hit-testing a part. */
export function hitSegments(p: PartSpec, pts: { x: number; y: number }[]): [number, number, number, number][] {
  const t0 = pts[0];
  if (!t0) return [];
  if (p.type === "ground" || p.type === "rail") {
    const [ex, ey] = toGlobal(p, 0, p.type === "ground" ? 20 : -14);
    return [[t0.x, t0.y, ex / G, ey / G]];
  }
  if (pts.length === 2) return [[t0.x, t0.y, pts[1]!.x, pts[1]!.y]];
  if (p.type === "opamp") {
    const [a, b, c] = pts as [{ x: number; y: number }, { x: number; y: number }, { x: number; y: number }];
    return [
      [a.x, a.y, c.x, c.y],
      [b.x, b.y, c.x, c.y],
      [a.x, a.y, b.x, b.y],
    ];
  }
  // three-terminal: from the control terminal to each of the others, and between those two
  const [a, b, c] = pts as [{ x: number; y: number }, { x: number; y: number }, { x: number; y: number }];
  const [mx, my] = toGlobal(p, 62, 0);
  return [
    [a.x, a.y, mx / G, my / G],
    [b.x, b.y, c.x, c.y],
  ];
}

/** Distance from (px,py) to a segment. */
export function distToSeg(px: number, py: number, x1: number, y1: number, x2: number, y2: number): number {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const l2 = dx * dx + dy * dy;
  const u = l2 > 0 ? Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / l2)) : 0;
  return Math.hypot(px - (x1 + u * dx), py - (y1 + u * dy));
}

/** Points spaced `spacing` px apart along a polyline, offset by `phase` px. */
export function dotsAlong(pts: readonly (readonly [number, number])[], phase: number, spacing: number): [number, number][] {
  let total = 0;
  for (let i = 1; i < pts.length; i++) total += Math.hypot(pts[i]![0] - pts[i - 1]![0], pts[i]![1] - pts[i - 1]![1]);
  if (total < 1) return [];
  const out: [number, number][] = [];
  const start = ((phase % spacing) + spacing) % spacing;
  let seg = 1;
  let segStart = 0;
  for (let s = start; s < total && out.length < 200; s += spacing) {
    while (seg < pts.length) {
      const [x0, y0] = pts[seg - 1]!;
      const [x1, y1] = pts[seg]!;
      const len = Math.hypot(x1 - x0, y1 - y0);
      if (s <= segStart + len || seg === pts.length - 1) {
        const u = len > 0 ? (s - segStart) / len : 0;
        out.push([x0 + (x1 - x0) * u, y0 + (y1 - y0) * u]);
        break;
      }
      segStart += len;
      seg++;
    }
  }
  return out;
}
