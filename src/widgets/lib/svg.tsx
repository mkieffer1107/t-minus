import { useRef, type CSSProperties, type ReactNode } from "react";
import { useIsoLayoutEffect } from "./hooks";
import { seriesColor, type ColorRef } from "./Plot";

/** Theme colours as CSS variables, for use in SVG attributes: stroke={C.fg} */
export const C = {
  fg: "var(--text)",
  muted: "var(--text-2)",
  faint: "var(--text-3)",
  grid: "var(--w-grid)",
  bg: "var(--bg)",
  surface: "var(--surface)",
  surface2: "var(--surface-2)",
  // A figure's primary colour is the first series colour, not the UI accent (which is ink blue).
  accent: "var(--w-1)",
  accent2: "var(--w-2)",
  good: "var(--good)",
  warn: "var(--warn)",
  bad: "var(--bad)",
  s1: "var(--w-1)",
  s2: "var(--w-2)",
  s3: "var(--w-3)",
  s4: "var(--w-4)",
  s5: "var(--w-5)",
  s6: "var(--w-6)",
} as const;

export interface SvgProps {
  /** Logical drawing size; the SVG scales to its container's width. */
  width: number;
  height: number;
  children: ReactNode;
  /** Max rendered width in px (default: fill the container). */
  maxWidth?: number;
  label?: string;
  style?: CSSProperties;
  /**
   * Set when something in the drawing can be dragged. Touches on the drawing then go to the
   * figure; without it a finger on the drawing scrolls (and pinch-zooms) the page as usual.
   */
  interactive?: boolean;
  /** Pointer handlers etc. */
  svgProps?: React.SVGProps<SVGSVGElement>;
}

/**
 * A label's font size, in drawing units, that never renders smaller than the figure's smallest readable
 * lettering (--w-floor in widgets.css). A drawing 680 units wide is shown at about half size on a phone,
 * where 11-unit lettering would come out under 6 px; `Svg` keeps --w-k, the number of drawing units to a
 * screen pixel, up to date, and this turns the floor into drawing units. Use it for any raw <text>.
 */
export const labelSize = (size: number): string => `max(${size}px, calc(var(--w-floor, 0px) * var(--w-k, 1)))`;

/** Responsive SVG canvas: draw in a fixed coordinate system, it scales to fit. */
export function Svg({ width, height, children, maxWidth, label, style, interactive, svgProps }: SvgProps) {
  const ref = useRef<SVGSVGElement | null>(null);
  // Before the first paint, so a phone never shows a frame of lettering at the drawing's own (too small) size.
  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const measure = () => {
      const shown = el.getBoundingClientRect().width;
      // Only ever enlarges: at full size and above, k is 1 and every label keeps the size it was given.
      el.style.setProperty("--w-k", shown > 0 ? String(Math.max(1, width / shown)) : "1");
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [width]);
  return (
    <svg
      ref={ref}
      viewBox={`0 0 ${width} ${height}`}
      className="w-svg"
      role="img"
      aria-label={label}
      data-interactive={interactive || undefined}
      style={{ maxWidth: maxWidth ?? undefined, ...style }}
      {...svgProps}
    >
      {children}
    </svg>
  );
}

export interface ArrowProps {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color?: ColorRef;
  width?: number;
  /** Arrowhead length in px. */
  head?: number;
  dashed?: boolean;
  /** Text placed near the tip (use unicode: "F", "v₀", "Δv", "θ"). */
  label?: string;
  /** Where the label sits relative to the arrow: fraction along it (default 1 = tip). */
  labelAt?: number;
  /** Perpendicular label offset in px (positive = left of travel direction). */
  labelOffset?: number;
  opacity?: number;
}

/** A vector arrow with a proper head — for free-body diagrams, velocities, forces. */
export function Arrow({ x1, y1, x2, y2, color = 1, width = 2.2, head = 9, dashed, label, labelAt = 1, labelOffset = 12, opacity }: ArrowProps) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  const c = seriesColor(color);
  if (len < 0.5) return null;
  const ux = dx / len;
  const uy = dy / len;
  const h = Math.min(head, len * 0.6);
  const bx = x2 - ux * h;
  const by = y2 - uy * h;
  const w = h * 0.42;
  const lx = x1 + dx * labelAt - uy * labelOffset + (labelAt === 1 ? ux * 6 : 0);
  const ly = y1 + dy * labelAt + ux * labelOffset + (labelAt === 1 ? uy * 6 : 0);
  return (
    <g opacity={opacity}>
      <line x1={x1} y1={y1} x2={bx} y2={by} stroke={c} strokeWidth={width} strokeLinecap="round" strokeDasharray={dashed ? "5 4" : undefined} />
      <polygon points={`${x2},${y2} ${bx - uy * w},${by + ux * w} ${bx + uy * w},${by - ux * w}`} fill={c} />
      {label && (
        <text x={lx} y={ly} className="w-svg-label" fill={c} textAnchor="middle" dominantBaseline="middle">
          {label}
        </text>
      )}
    </g>
  );
}

export interface LabelProps {
  x: number;
  y: number;
  children: ReactNode;
  anchor?: "start" | "middle" | "end";
  color?: ColorRef;
  size?: number;
  /** Mono + tabular, for numbers. */
  mono?: boolean;
  bold?: boolean;
  italic?: boolean;
  opacity?: number;
}

/** SVG text in the figure's type style. Use unicode for symbols (θ, Δv, ω, ₀ ₁ ₂). */
export function Label({ x, y, children, anchor = "middle", color, size = 13, mono, bold, italic, opacity }: LabelProps) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      dominantBaseline="middle"
      className={mono ? "w-svg-label w-svg-mono" : "w-svg-label"}
      fill={color === undefined ? "var(--text-2)" : seriesColor(color)}
      style={{ fontSize: labelSize(size), fontWeight: bold ? 650 : undefined, fontStyle: italic ? "italic" : undefined }}
      opacity={opacity}
    >
      {children}
    </text>
  );
}

/** Light background grid in drawing coordinates. */
export function GridLines({ width, height, step = 40, x0 = 0, y0 = 0 }: { width: number; height: number; step?: number; x0?: number; y0?: number }) {
  const lines: ReactNode[] = [];
  for (let x = x0; x <= x0 + width + 0.5; x += step) lines.push(<line key={`v${x}`} x1={x} y1={y0} x2={x} y2={y0 + height} />);
  for (let y = y0; y <= y0 + height + 0.5; y += step) lines.push(<line key={`h${y}`} x1={x0} y1={y} x2={x0 + width} y2={y} />);
  return <g className="w-grid-lines">{lines}</g>;
}

/** SVG path `d` through points; `closed` closes it. Skips non-finite points. */
export function pathFrom(points: readonly (readonly [number, number])[], closed = false): string {
  let d = "";
  let pen = false;
  for (const [x, y] of points) {
    if (!Number.isFinite(x) || !Number.isFinite(y)) {
      pen = false;
      continue;
    }
    d += `${pen ? "L" : "M"}${x.toFixed(2)},${y.toFixed(2)}`;
    pen = true;
  }
  return closed && d ? `${d}Z` : d;
}

/** An arc of angle a0→a1 (radians, measured counter-clockwise from +x, y up) for angle markers. */
export function arcPath(cx: number, cy: number, r: number, a0: number, a1: number): string {
  const x0 = cx + r * Math.cos(a0);
  const y0 = cy - r * Math.sin(a0);
  const x1 = cx + r * Math.cos(a1);
  const y1 = cy - r * Math.sin(a1);
  const large = Math.abs(a1 - a0) > Math.PI ? 1 : 0;
  const sweep = a1 > a0 ? 0 : 1;
  return `M${x0.toFixed(2)},${y0.toFixed(2)}A${r},${r} 0 ${large} ${sweep} ${x1.toFixed(2)},${y1.toFixed(2)}`;
}
