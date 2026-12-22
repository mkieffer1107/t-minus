import { useEffect, useId, useMemo, useRef, useState, type ReactNode } from "react";
import { formatNumber } from "../../core/format";
import { useElementSize } from "./hooks";

export type ColorRef = number | string | undefined;

/** 1–6 → theme series colour; a string → that CSS colour; undefined → cycle by index. */
export function seriesColor(c: ColorRef, index = 0): string {
  if (typeof c === "number") return `var(--w-${((c - 1) % 6) + 1})`;
  if (typeof c === "string") return c;
  return `var(--w-${(index % 6) + 1})`;
}

export interface Series {
  /** [x, y] pairs. A non-finite y breaks the line. */
  points: readonly (readonly [number, number])[];
  label?: string;
  color?: ColorRef;
  dashed?: boolean;
  width?: number;
  /** Shade the area between the curve and y = 0 (or the bottom of the plot). */
  fill?: boolean;
  /** Draw dots instead of a line. */
  scatter?: boolean;
}

export interface Axis {
  label?: string;
  /** Fixed [min, max]; otherwise fitted to the data. */
  domain?: readonly [number, number];
  log?: boolean;
  /** Approximate number of ticks (default 6). */
  ticks?: number;
  format?: (v: number) => string;
  /** How the box under the pointer writes a value of y (default: four figures), when the axis is in another unit. */
  read?: (v: number) => string;
}

export interface Marker {
  x: number;
  y: number;
  label?: string;
  color?: ColorRef;
}

export interface RefLine {
  /** Vertical line at x, or horizontal line at y. */
  x?: number;
  y?: number;
  label?: string;
  color?: ColorRef;
  dashed?: boolean;
  /** Which end of the line the label sits at: "end" (default: right for a horizontal line, right side of a vertical one) or "start". */
  labelAt?: "start" | "end";
}

export interface Band {
  x0?: number;
  x1?: number;
  y0?: number;
  y1?: number;
  color?: ColorRef;
  label?: string;
  /** Which corner of the band the label sits in (default "top-left"); pick one clear of the curves. */
  labelAt?: "top-left" | "top-right" | "bottom-left" | "bottom-right";
}

export interface PlotProps {
  series: readonly Series[];
  x?: Axis;
  y?: Axis;
  height?: number;
  markers?: readonly Marker[];
  lines?: readonly RefLine[];
  bands?: readonly Band[];
  /** Crosshair + value tooltip on hover (default true). */
  hover?: boolean;
  legend?: boolean;
  /** Extra SVG drawn in data space: receives the scale functions. */
  overlay?: (s: { sx: (x: number) => number; sy: (y: number) => number; plot: { x: number; y: number; w: number; h: number } }) => ReactNode;
}

function niceStep(span: number, count: number): number {
  const raw = span / Math.max(1, count);
  const mag = Math.pow(10, Math.floor(Math.log10(raw)));
  const norm = raw / mag;
  return (norm < 1.5 ? 1 : norm < 3 ? 2 : norm < 7 ? 5 : 10) * mag;
}

function linearTicks(lo: number, hi: number, count: number): number[] {
  if (!(hi > lo)) return [lo];
  const step = niceStep(hi - lo, count);
  const out: number[] = [];
  // A span of a few rounding errors gives a step too small to move v at all: stop rather than loop for ever.
  for (let v = Math.ceil(lo / step - 1e-9) * step; v <= hi + step * 1e-9 && out.length < 200; v += step) {
    out.push(Math.abs(v) < step * 1e-9 ? 0 : Number(v.toPrecision(12)));
    if (v + step === v) break;
  }
  return out;
}

function logTicks(lo: number, hi: number): number[] {
  const out: number[] = [];
  const a = Math.floor(Math.log10(lo) + 1e-9);
  const b = Math.ceil(Math.log10(hi) - 1e-9);
  const sub = b - a <= 2 ? [1, 2, 5] : [1];
  // A long axis is labelled every second or third decade so the labels do not run together.
  const stride = Math.max(1, Math.ceil((b - a) / 7));
  for (let e = a; e <= b; e += stride) for (const m of sub) {
    const v = m * Math.pow(10, e);
    if (v >= lo * (1 - 1e-9) && v <= hi * (1 + 1e-9)) out.push(v);
  }
  return out;
}

/** `top`: the largest number on the same axis, so that one axis reads "5k, 10k, 15k" and not "5,000, 10k, 15k". */
export function tickLabel(v: number, top = 0): string {
  const a = Math.abs(v);
  if (a === 0) return "0";
  if (a < 1e-3) return formatNumber(v, "2");
  const s =
    a >= 1e9 ? `${Number((v / 1e9).toPrecision(3))}G`
    : a >= 1e6 ? `${Number((v / 1e6).toPrecision(3))}M`
    : a >= 1e4 || (a >= 1e3 && top >= 1e4) ? `${Number((v / 1e3).toPrecision(3))}k`
    : String(Number(v.toPrecision(4))).replace(/^(-?\d)(\d{3})$/, "$1,$2");
  // A real minus sign, as in the text and the readouts: "−40", not "-40".
  return s.replace("-", "\u2212");
}

/**
 * What the box under the pointer reads off each series at `x`, or null for a curve that does not reach that far.
 *
 * A line is read where it is drawn, between its points too: a straight one may be given by its two ends, and a staircase
 * by its corners. Dots are read at the nearest one. So is a line that only joins dots (it has the very same `points`),
 * and the pair is then read once.
 */
export function readAt(
  series: readonly Series[], x: number, domain: readonly [number, number], logX = false, logY = false,
): ({ p: readonly [number, number]; dots: boolean } | null)[] {
  const along = (v: number) => (logX ? Math.log(v) : v);
  const at = along(x);
  const slack = 0.01 * Math.abs(along(domain[1]) - along(domain[0]));
  return series.map((s) => {
    if (s.scatter && series.some((q) => !q.scatter && q.points === s.points)) return null;
    const dots = series.some((q) => q.scatter && q.points === s.points);
    let nearest: readonly [number, number] | null = null;
    let nearestD = Infinity;
    let from = Infinity;
    let to = -Infinity;
    // The straight piece of the line that passes the pointer; where a curve turns back, the one with the nearest end.
    let prev: readonly [number, number] | null = null;
    let piece: readonly [readonly [number, number], readonly [number, number]] | null = null;
    let pieceD = Infinity;
    for (const p of s.points) {
      // Skip what the curve skips: a point a log axis cannot show would put the dot at NaN.
      if (!Number.isFinite(p[0]) || !Number.isFinite(p[1]) || (logX && p[0] <= 0) || (logY && p[1] <= 0)) {
        prev = null;
        continue;
      }
      const u = along(p[0]);
      const d = Math.abs(u - at);
      from = Math.min(from, u);
      to = Math.max(to, u);
      if (d < nearestD) {
        nearestD = d;
        nearest = p;
      }
      if (prev && !dots) {
        const w = along(prev[0]);
        const near = Math.min(d, Math.abs(w - at));
        if (w !== u && (w - at) * (u - at) <= 0 && near < pieceD) {
          pieceD = near;
          piece = [prev, p];
        }
      }
      prev = p;
    }
    if (!nearest || at < from - slack || at > to + slack) return null;
    if (!piece) return { p: nearest, dots };
    const [a, b] = piece;
    const w = (at - along(a[0])) / (along(b[0]) - along(a[0]));
    return { p: [x, logY ? a[1] * (b[1] / a[1]) ** w : a[1] + w * (b[1] - a[1])] as const, dots };
  });
}

function extent(series: readonly Series[], idx: 0 | 1, log: boolean): [number, number] {
  let lo = Infinity;
  let hi = -Infinity;
  for (const s of series) for (const p of s.points) {
    const v = p[idx];
    if (!Number.isFinite(v) || (log && v <= 0)) continue;
    if (v < lo) lo = v;
    if (v > hi) hi = v;
  }
  if (lo === Infinity) return log ? [1, 10] : [0, 1];
  // A quantity that is constant up to rounding (an orbit's energy, say) is drawn flat, not as magnified noise.
  if (hi - lo <= Math.max(Math.abs(lo), Math.abs(hi)) * 1e-12) return log ? [lo / 2, hi * 2] : [lo - 1, hi + 1];
  return [lo, hi];
}

/**
 * A small, themeable SVG line plot: axes, grid, legend, hover read-out,
 * reference lines, shaded bands and labelled markers. Fills its container's width.
 */
/**
 * Move a plot's labels apart. Each label is drawn where its author asked for it; on a narrow screen two of
 * them can then land on the same spot, or one can run off the side. After every draw this slides such a
 * label back inside the drawing and, if it still sits on another, up or down by a line. Labels on points
 * keep their places first, then those on reference lines, then those naming a shaded band.
 */
function plotLabels(svg: SVGSVGElement): SVGTextElement[] {
  return [
    ...svg.querySelectorAll<SVGTextElement>("text.w-marker-label"),
    ...svg.querySelectorAll<SVGTextElement>("text.w-line-note"),
    ...svg.querySelectorAll<SVGTextElement>("text.w-band-note"),
  ];
}

/**
 * Everything the label boxes depend on, read from attributes alone (no layout): where each label was drawn,
 * how it is anchored, what it says, and the plot area. Equal keys give equal results, so the measuring can be skipped.
 */
function labelKey(texts: readonly SVGTextElement[], width: number, plot: { x: number; y: number; w: number; h: number }): string {
  let key = `${width} ${plot.x} ${plot.y} ${plot.w} ${plot.h}`;
  for (const t of texts) key += `|${t.getAttribute("class")} ${t.getAttribute("x")} ${t.getAttribute("y")} ${t.getAttribute("text-anchor")} ${t.textContent}`;
  return key;
}

function spreadLabels(texts: readonly SVGTextElement[], width: number, plot: { x: number; y: number; w: number; h: number }) {
  const top = plot.y;
  const bottom = plot.y + plot.h;
  if (texts.length === 0 || typeof texts[0]!.getBBox !== "function") return;
  const placed: { x: number; y: number; w: number; h: number }[] = [];
  const hits = (b: { x: number; y: number; w: number; h: number }) =>
    placed.some((p) => b.x < p.x + p.w - 1 && p.x < b.x + b.w - 1 && b.y < p.y + p.h - 2 && p.y < b.y + b.h - 2);
  for (const t of texts) {
    t.removeAttribute("transform");
    let box: DOMRect;
    try {
      box = t.getBBox();
    } catch {
      continue;
    }
    if (box.width === 0) continue;
    // Notes on lines and bands are drawn inside the plot area and are cut off at its edges; labels on points are not.
    const onPoint = t.classList.contains("w-marker-label");
    const lo = onPoint ? 2 : plot.x + 3;
    const hi = onPoint ? width - 2 : plot.x + plot.w - 3;
    let dx = 0;
    if (box.x + box.width > hi) dx = hi - (box.x + box.width);
    if (box.x + dx < lo) dx = lo - box.x;
    const line = box.height + 1;
    let dy = 0;
    for (const step of [0, 1, -1, 2, -2, 3, -3]) {
      const y = box.y + step * line;
      if (y < top - 2 || y + box.height > bottom + 2) continue;
      if (!hits({ x: box.x + dx, y, w: box.width, h: box.height })) {
        dy = step * line;
        break;
      }
    }
    if (dx !== 0 || dy !== 0) t.setAttribute("transform", `translate(${dx.toFixed(1)} ${dy.toFixed(1)})`);
    placed.push({ x: box.x + dx, y: box.y + dy, w: box.width, h: box.height });
  }
}

export function Plot({ series, x = {}, y = {}, height = 280, markers, lines, bands, hover = true, legend, overlay }: PlotProps) {
  const [ref, size] = useElementSize<HTMLDivElement>({ width: 680, height });
  const svgRef = useRef<SVGSVGElement | null>(null);
  const clipId = useId();
  const [hoverX, setHoverX] = useState<number | null>(null);
  const width = Math.max(220, size.width);
  const m = { l: y.label ? 62 : 48, r: 18, t: 10, b: x.label ? 44 : 28 };
  const pw = Math.max(10, width - m.l - m.r);
  const ph = Math.max(10, height - m.t - m.b);
  // No dependency list: the labels move whenever the curves, the markers or the width do. Measuring them forces a
  // layout, so it is done only when a label, its place or the plot area has changed (not on every hover move or
  // animation frame), or when the labels' DOM nodes are new; once more when the web fonts finish loading.
  const spread = useRef<{ key: string; texts: SVGTextElement[] } | null>(null);
  const placeLabels = () => {
    const svg = svgRef.current;
    if (!svg) return;
    const plot = { x: m.l, y: m.t, w: pw, h: ph };
    const texts = plotLabels(svg);
    const key = labelKey(texts, width, plot);
    const last = spread.current;
    if (last && last.key === key && last.texts.length === texts.length && last.texts.every((t, i) => t === texts[i])) return;
    spreadLabels(texts, width, plot);
    spread.current = { key, texts };
  };
  const placeRef = useRef(placeLabels);
  placeRef.current = placeLabels;
  useEffect(placeLabels);
  useEffect(() => {
    const fonts = typeof document === "undefined" ? undefined : document.fonts;
    if (!fonts || fonts.status === "loaded") return;
    let live = true;
    fonts.ready.then(() => {
      if (!live) return;
      spread.current = null;
      placeRef.current();
    });
    return () => {
      live = false;
    };
  }, []);

  const { xd, yd } = useMemo(() => {
    const xe = x.domain ?? extent(series, 0, !!x.log);
    let ye = y.domain ?? extent(series, 1, !!y.log);
    if (!y.domain) {
      if (y.log) ye = [ye[0] / 1.3, ye[1] * 1.3];
      else {
        const pad = (ye[1] - ye[0]) * 0.07;
        ye = [ye[0] - pad, ye[1] + pad];
        // Keep a zero baseline when the data is all-positive and near it.
        if (ye[0] < 0 && extent(series, 1, false)[0] >= 0) ye = [0, ye[1]];
      }
    }
    return { xd: xe as [number, number], yd: ye as [number, number] };
  }, [series, x.domain, x.log, y.domain, y.log]);

  const sx = (v: number) => m.l + (x.log ? Math.log(v / xd[0]) / Math.log(xd[1] / xd[0]) : (v - xd[0]) / (xd[1] - xd[0])) * pw;
  const sy = (v: number) => m.t + ph - (y.log ? Math.log(v / yd[0]) / Math.log(yd[1] / yd[0]) : (v - yd[0]) / (yd[1] - yd[0])) * ph;
  const invX = (px: number) => {
    const f = (px - m.l) / pw;
    return x.log ? xd[0] * Math.pow(xd[1] / xd[0], f) : xd[0] + f * (xd[1] - xd[0]);
  };

  const xt = x.log ? logTicks(xd[0], xd[1]) : linearTicks(xd[0], xd[1], x.ticks ?? Math.max(3, Math.round(pw / 90)));
  const yt = y.log ? logTicks(yd[0], yd[1]) : linearTicks(yd[0], yd[1], y.ticks ?? Math.max(3, Math.round(ph / 48)));
  const xf = x.format ?? tickLabel;
  const along = (ticks: number[], format?: (v: number) => string) => {
    const top = Math.max(0, ...ticks.map(Math.abs));
    return format ?? ((v: number) => tickLabel(v, top));
  };
  const xTick = along(xt, x.format);
  const yTick = along(yt, y.format);

  const paths = useMemo(
    () =>
      series.map((s) => {
        let d = "";
        let pen = false;
        let first: number | null = null;
        let last: number | null = null;
        for (const [px, py] of s.points) {
          const okv = Number.isFinite(px) && Number.isFinite(py) && (!x.log || px > 0) && (!y.log || py > 0);
          if (!okv) {
            pen = false;
            continue;
          }
          const X = sx(px);
          // Clamp far-off values so huge coordinates never reach the SVG renderer.
          const Y = Math.max(-1e4, Math.min(1e4, sy(py)));
          d += `${pen ? "L" : "M"}${X.toFixed(2)},${Y.toFixed(2)}`;
          pen = true;
          if (first === null) first = X;
          last = X;
        }
        return { d, first, last };
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [series, xd[0], xd[1], yd[0], yd[1], pw, ph, x.log, y.log],
  );

  const showLegend = legend ?? series.some((s) => s.label);
  const baseY = y.log ? m.t + ph : Math.min(m.t + ph, Math.max(m.t, sy(0)));

  // The box under the pointer: where each curve stands at the pointer's x, for the curves that reach that far.
  const hoverRows = useMemo(() => {
    if (hoverX === null) return [];
    return readAt(series, hoverX, xd, x.log, y.log).flatMap((r, i) => (r ? [{ ...r, color: seriesColor(series[i]!.color, i) }] : []));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hoverX, series, xd[0], xd[1], x.log, y.log]);
  // The crosshair and the heading go with a line, which is read at the pointer itself, before dots, read at the nearest one.
  const lead = hoverRows.find((r) => !r.dots) ?? hoverRows[0];

  return (
    <div className="w-plot" ref={ref}>
      {showLegend && (
        <div className="w-legend" style={{ paddingLeft: m.l }}>
          {series.map((s, i) =>
            s.label ? (
              <span key={i} className="w-legend-item">
                {s.scatter ? (
                  <svg className="w-legend-swatch" width={18} height={8} viewBox="0 0 18 8" aria-hidden="true" style={{ height: 8 }}>
                    <circle cx={9} cy={4} r={3} fill={seriesColor(s.color, i)} />
                  </svg>
                ) : (
                  <svg className="w-legend-swatch" width={18} height={8} viewBox="0 0 18 8" aria-hidden="true" style={{ height: 8 }}>
                    <line x1={0} x2={18} y1={4} y2={4} stroke={seriesColor(s.color, i)} strokeWidth={2} strokeDasharray={s.dashed ? "4 3" : undefined} />
                  </svg>
                )}
                {s.label}
              </span>
            ) : null,
          )}
        </div>
      )}
      <svg
        ref={svgRef}
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={`Plot${y.label ? ` of ${y.label}` : ""}${x.label ? ` versus ${x.label}` : ""}`}
        onPointerMove={
          hover
            ? (e) => {
                const r = e.currentTarget.getBoundingClientRect();
                const px = e.clientX - r.left;
                setHoverX(px >= m.l && px <= m.l + pw ? invX(px) : null);
              }
            : undefined
        }
        onPointerLeave={hover ? () => setHoverX(null) : undefined}
      >
        <defs>
          <clipPath id={clipId}>
            <rect x={m.l} y={m.t} width={pw} height={ph} />
          </clipPath>
        </defs>

        {bands?.map((b, i) => {
          const x0 = b.x0 === undefined ? m.l : Math.max(m.l, sx(b.x0));
          const x1 = b.x1 === undefined ? m.l + pw : Math.min(m.l + pw, sx(b.x1));
          const y0 = b.y1 === undefined ? m.t : Math.max(m.t, sy(b.y1));
          const y1 = b.y0 === undefined ? m.t + ph : Math.min(m.t + ph, sy(b.y0));
          if (x1 <= x0 || y1 <= y0) return null;
          // Place the label in the chosen corner, then keep the whole of it inside the plot area
          // (a narrow band near the right edge would otherwise push its label out of the figure).
          const at = b.labelAt ?? "top-left";
          const labelWidth = (b.label?.length ?? 0) * 6.3;
          const right = at.endsWith("right");
          let lx = right ? x1 - 6 : x0 + 6;
          let anchor: "start" | "end" = right ? "end" : "start";
          if (!right && lx + labelWidth > m.l + pw - 4) {
            lx = Math.min(x1 - 6, m.l + pw - 4);
            anchor = "end";
          }
          if (anchor === "end" && lx - labelWidth < m.l + 4) {
            lx = m.l + 4;
            anchor = "start";
          }
          const ly = at.startsWith("bottom") ? y1 - 7 : y0 + 14;
          return (
            <g key={`b${i}`}>
              <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill={seriesColor(b.color, 3)} opacity={0.1} />
              {b.label && (
                <text x={lx} y={ly} textAnchor={anchor} className="w-plot-note w-band-note" fill={seriesColor(b.color, 3)}>
                  {b.label}
                </text>
              )}
            </g>
          );
        })}

        {yt.map((v) => (
          <g key={`y${v}`}>
            <line x1={m.l} x2={m.l + pw} y1={sy(v)} y2={sy(v)} className="w-grid-line" />
            <line x1={m.l - 4} x2={m.l} y1={sy(v)} y2={sy(v)} className="w-plot-tick" />
            <text x={m.l - 8} y={sy(v)} dy="0.32em" textAnchor="end" className="w-tick">
              {yTick(v)}
            </text>
          </g>
        ))}
        {xt.map((v) => (
          <g key={`x${v}`}>
            <line x1={sx(v)} x2={sx(v)} y1={m.t} y2={m.t + ph} className="w-grid-line" />
            <line x1={sx(v)} x2={sx(v)} y1={m.t + ph} y2={m.t + ph + 4} className="w-plot-tick" />
            <text x={sx(v)} y={m.t + ph + 16} textAnchor="middle" className="w-tick">
              {xTick(v)}
            </text>
          </g>
        ))}
        {/* Two axis rules, left and bottom: a book plot, not a boxed chart. */}
        <path d={`M${m.l + 0.5},${m.t}V${m.t + ph + 0.5}H${m.l + pw}`} className="w-plot-frame" />
        {x.label && (
          <text x={m.l + pw / 2} y={height - 6} textAnchor="middle" className="w-axis-label">
            {x.label}
          </text>
        )}
        {y.label && (
          <text transform={`translate(14 ${m.t + ph / 2}) rotate(-90)`} textAnchor="middle" className="w-axis-label">
            {y.label}
          </text>
        )}

        <g clipPath={`url(#${clipId})`}>
          {series.map((s, i) => {
            const c = seriesColor(s.color, i);
            const path = paths[i]!;
            if (s.scatter) {
              return (
                <g key={i}>
                  {s.points.map(([px, py], k) => {
                    const X = sx(px);
                    const Y = sy(py);
                    return Number.isFinite(X) && Number.isFinite(Y) ? <circle key={k} cx={X} cy={Y} r={s.width ?? 3} fill={c} opacity={0.85} /> : null;
                  })}
                </g>
              );
            }
            return (
              <g key={i}>
                {s.fill && path.d && path.first !== null && (
                  <path d={`${path.d}L${path.last!.toFixed(2)},${baseY}L${path.first.toFixed(2)},${baseY}Z`} fill={c} opacity={0.14} />
                )}
                <path
                  d={path.d}
                  fill="none"
                  stroke={c}
                  strokeWidth={s.width ?? 2.2}
                  strokeDasharray={s.dashed ? "6 5" : undefined}
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
              </g>
            );
          })}
          {lines?.map((l, i) => {
            const c = seriesColor(l.color ?? "var(--text-3)");
            if (l.x !== undefined) {
              const X = sx(l.x);
              if (!Number.isFinite(X) || X < m.l - 1 || X > m.l + pw + 1) return null;
              return (
                <g key={`l${i}`}>
                  <line x1={X} x2={X} y1={m.t} y2={m.t + ph} stroke={c} strokeWidth={1.2} strokeDasharray={l.dashed === false ? undefined : "4 4"} />
                  {l.label &&
                    (() => {
                      // Right of the line unless that would leave the plot (or the author asked for the left).
                      const left = l.labelAt === "start" || X + 5 + l.label.length * 6.3 > m.l + pw;
                      return (
                        <text x={left ? X - 5 : X + 5} y={m.t + 13} textAnchor={left ? "end" : "start"} className="w-plot-note w-line-note" fill={c}>
                          {l.label}
                        </text>
                      );
                    })()}
                </g>
              );
            }
            if (l.y !== undefined) {
              const Y = sy(l.y);
              if (!Number.isFinite(Y) || Y < m.t - 1 || Y > m.t + ph + 1) return null;
              return (
                <g key={`l${i}`}>
                  <line x1={m.l} x2={m.l + pw} y1={Y} y2={Y} stroke={c} strokeWidth={1.2} strokeDasharray={l.dashed === false ? undefined : "4 4"} />
                  {l.label && (
                    <text x={l.labelAt === "start" ? m.l + 6 : m.l + pw - 6} y={Y - 5 < m.t + 10 ? Y + 13 : Y - 5} textAnchor={l.labelAt === "start" ? "start" : "end"} className="w-plot-note w-line-note" fill={c}>
                      {l.label}
                    </text>
                  )}
                </g>
              );
            }
            return null;
          })}
          {overlay?.({ sx, sy, plot: { x: m.l, y: m.t, w: pw, h: ph } })}
        </g>

        {markers?.map((mk, i) => {
          const X = sx(mk.x);
          const Y = sy(mk.y);
          if (!Number.isFinite(X) || !Number.isFinite(Y) || X < m.l - 1 || X > m.l + pw + 1 || Y < m.t - 1 || Y > m.t + ph + 1) return null;
          const c = seriesColor(mk.color ?? 1);
          const right = X > m.l + pw * 0.72;
          return (
            <g key={`m${i}`}>
              <circle cx={X} cy={Y} r={5} fill={c} stroke="var(--bg)" strokeWidth={2} />
              {mk.label && (
                <text x={X + (right ? -10 : 10)} y={Y - 9} textAnchor={right ? "end" : "start"} className="w-marker-label">
                  {mk.label}
                </text>
              )}
            </g>
          );
        })}

        {hover && hoverX !== null && lead && (
          <g pointerEvents="none">
            <line x1={sx(lead.p[0])} x2={sx(lead.p[0])} y1={m.t} y2={m.t + ph} className="w-crosshair" />
            {hoverRows.map((r, i) => (
              <circle key={i} cx={sx(r.p[0])} cy={Math.max(m.t, Math.min(m.t + ph, sy(r.p[1])))} r={3.5} fill={r.color} stroke="var(--bg)" strokeWidth={1.5} />
            ))}
            {(() => {
              const X = sx(lead.p[0]);
              const head = `${x.label ? `${x.label.split(" (")[0]} ` : ""}${xf(Number(lead.p[0].toPrecision(4)))}`;
              // As wide as its heading (10 px mono, 6 px a character), and never outside the drawing.
              const boxW = Math.min(width - 2, Math.max(150, head.length * 6 + 18));
              const boxH = 22 + hoverRows.length * 16;
              const bx = Math.max(1, X + 12 + boxW > m.l + pw ? X - 12 - boxW : X + 12);
              const by = m.t + 8;
              return (
                <g transform={`translate(${bx} ${by})`}>
                  <rect x={0.5} y={0.5} width={boxW} height={boxH} rx={2} className="w-tip" />
                  <text x={9} y={15} className="w-tip-head">
                    {head}
                  </text>
                  {hoverRows.map((r, i) => (
                    <g key={i} transform={`translate(9 ${30 + i * 16})`}>
                      <circle cx={3} cy={-4} r={3} fill={r.color} />
                      <text x={12} className="w-tip-row">
                        {(y.read ?? ((v: number) => formatNumber(v, "4")))(r.p[1])}
                      </text>
                    </g>
                  ))}
                </g>
              );
            })()}
          </g>
        )}
      </svg>
    </div>
  );
}
