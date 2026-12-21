import { useId, type CSSProperties, type ReactNode } from "react";
import { C, Label, Svg } from "../lib";

/** Lettering that stands on a line: a rim in the color of the drawing's ground breaks the line behind it. */
const GROUND = `color-mix(in srgb, ${C.surface2} 35%, ${C.surface})`;
const OVER_LINES: CSSProperties = { paintOrder: "stroke", stroke: GROUND, strokeWidth: 4, strokeLinejoin: "round" };

/**
 * The s-plane as a drawing surface, shared by the pole figures of the Control part:
 * equal scales on both axes, the right half-plane shaded as unstable, optional rays of
 * constant damping ratio and arcs of constant natural frequency.
 * Not a widget: files starting with "_" are never registered.
 */

export interface SPlaneGeom {
  W: number;
  H: number;
  /** s-plane → pixels */
  px: (re: number) => number;
  py: (im: number) => number;
  /** pixels → s-plane */
  re: (x: number) => number;
  im: (y: number) => number;
  sMin: number;
  sMax: number;
  wMax: number;
  scale: number;
  pad: { l: number; r: number; t: number; b: number };
}

export function splaneGeom(sMin: number, sMax: number, wMax: number, scale: number): SPlaneGeom {
  const pad = { l: 14, r: 14, t: 14, b: 26 };
  const W = pad.l + (sMax - sMin) * scale + pad.r;
  const H = pad.t + 2 * wMax * scale + pad.b;
  const x0 = pad.l - sMin * scale;
  const y0 = pad.t + wMax * scale;
  return {
    W,
    H,
    px: (re) => x0 + re * scale,
    py: (im) => y0 - im * scale,
    re: (x) => (x - x0) / scale,
    im: (y) => (y0 - y) / scale,
    sMin,
    sMax,
    wMax,
    scale,
    pad,
  };
}

export function SPlaneFrame({
  geom, label, children, zetas = [0.2, 0.4, 0.6, 0.8], radii = [1, 2, 3, 4], maxWidth = 380, footnote,
}: {
  geom: SPlaneGeom;
  label: string;
  children?: ReactNode;
  /** Damping ratios to draw as rays from the origin (empty for none). */
  zetas?: readonly number[];
  /** Natural frequencies to draw as arcs in the left half-plane (empty for none). */
  radii?: readonly number[];
  maxWidth?: number;
  footnote?: string;
}) {
  const clipId = useId();
  const { W, H, px, py, im, pad, sMin, sMax, wMax, scale } = geom;
  const innerW = W - pad.l - pad.r;
  const innerH = H - pad.t - pad.b;
  // "stable" stands at the bottom, halfway between the rays of ζ = 0.6 and 0.8 (or the frame's edge)
  const low = H - pad.b - 12;
  const xStable = (Math.max(im(low) * (4 / 3), sMin) + im(low) * (3 / 4)) / 2;
  return (
    // Both figures that use this frame let the reader drag a pole. `interactive` stops a finger's drag from
    // scrolling the page; without it a phone scrolls and cancels the pointer, so the pole cannot be moved.
    <Svg interactive width={W} height={H} maxWidth={maxWidth} label={label}>
      <defs>
        <clipPath id={clipId}>
          <rect x={pad.l} y={pad.t} width={innerW} height={innerH} />
        </clipPath>
      </defs>
      <rect x={pad.l} y={pad.t} width={innerW} height={innerH} fill={GROUND} rx={4} />
      {/* right half-plane: unstable */}
      <rect x={px(0)} y={pad.t} width={sMax * scale} height={innerH} fill={C.bad} opacity={0.09} />
      <Label x={px(sMax / 2)} y={low} size={10.5} color={C.bad} bold>
        unstable
      </Label>

      <g clipPath={`url(#${clipId})`}>
        {radii.map((r) => (
          <path key={`r${r}`} d={`M${px(0)},${py(r)}A${r * scale},${r * scale} 0 0 0 ${px(0)},${py(-r)}`} fill="none" stroke={C.faint} strokeWidth={1} strokeDasharray="2 4" opacity={0.75} />
        ))}
        {zetas.map((z) => {
          const ang = Math.acos(z);
          const len = 2 * (wMax - sMin);
          return (
            <g key={`z${z}`}>
              <line x1={px(0)} y1={py(0)} x2={px(-len * Math.cos(ang))} y2={py(len * Math.sin(ang))} stroke={C.accent2} strokeWidth={1} opacity={0.45} />
              <line x1={px(0)} y1={py(0)} x2={px(-len * Math.cos(ang))} y2={py(-len * Math.sin(ang))} stroke={C.accent2} strokeWidth={1} opacity={0.45} />
            </g>
          );
        })}
      </g>
      <g style={OVER_LINES}>
        <Label x={px(xStable)} y={low} size={10.5} color={C.good} bold>
          stable
        </Label>
        {zetas.map((z) => {
          // label each ray just inside the point where it leaves the frame (top edge or left edge)
          const ang = Math.acos(z);
          const tt = Math.min(wMax / Math.sin(ang), -sMin / Math.cos(ang)) * 0.9;
          return (
            <Label key={`zl${z}`} x={px(-tt * Math.cos(ang))} y={py(tt * Math.sin(ang))} size={9.5} color={C.accent2}>
              {`ζ=${z}`}
            </Label>
          );
        })}
      </g>
      {radii.filter((r) => r < -sMin - 0.3).map((r) => (
        <Label key={`rl${r}`} x={px(-r) + 4} y={py(0) + 13} size={9.5} color={C.faint} anchor="start" mono>
          {r}
        </Label>
      ))}

      {/* axes */}
      <line x1={pad.l} x2={W - pad.r} y1={py(0)} y2={py(0)} stroke={C.muted} strokeWidth={1.1} />
      <line x1={px(0)} x2={px(0)} y1={pad.t} y2={H - pad.b} stroke={C.muted} strokeWidth={1.1} />
      <Label x={W - pad.r - 4} y={py(0) - 14} size={11} anchor="end" italic>
        Re s
      </Label>
      <Label x={px(0) + 6} y={pad.t + 10} size={11} anchor="start" italic>
        Im s
      </Label>
      {footnote && (
        <Label x={pad.l + innerW / 2} y={H - 9} size={10.5} color={C.faint}>
          {footnote}
        </Label>
      )}
      {children}
    </Svg>
  );
}

/** A pole marker (×) centred at pixel (x, y). */
export function PoleMark({ x, y, color = C.accent, size = 6, width = 3, opacity }: { x: number; y: number; color?: string; size?: number; width?: number; opacity?: number }) {
  return <path d={`M${x - size},${y - size}L${x + size},${y + size}M${x - size},${y + size}L${x + size},${y - size}`} stroke={color} strokeWidth={width} strokeLinecap="round" fill="none" opacity={opacity} />;
}

/** A readout's label, as wide as the readout ever gets: the row then does not re-wrap, and the sliders under it do not move, while a pole is dragged. */
export function Hold({ width, children }: { width: string; children: ReactNode }) {
  return <span style={{ display: "block", minWidth: width }}>{children}</span>;
}
