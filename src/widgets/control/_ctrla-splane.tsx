import { useId, type ReactNode } from "react";
import { C, Label, Svg } from "../lib";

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
  const { W, H, px, py, pad, sMin, sMax, wMax, scale } = geom;
  const innerW = W - pad.l - pad.r;
  const innerH = H - pad.t - pad.b;
  return (
    // Both figures that use this frame let the reader drag a pole. `interactive` stops a finger's drag from
    // scrolling the page; without it a phone scrolls and cancels the pointer, so the pole cannot be moved.
    <Svg interactive width={W} height={H} maxWidth={maxWidth} label={label}>
      <defs>
        <clipPath id={clipId}>
          <rect x={pad.l} y={pad.t} width={innerW} height={innerH} />
        </clipPath>
      </defs>
      <rect x={pad.l} y={pad.t} width={innerW} height={innerH} fill={C.surface2} opacity={0.35} rx={4} />
      {/* right half-plane: unstable */}
      <rect x={px(0)} y={pad.t} width={sMax * scale} height={innerH} fill={C.bad} opacity={0.09} />
      <Label x={px(sMax / 2)} y={pad.t + 12} size={10.5} color={C.bad} bold>
        unstable
      </Label>
      <Label x={px(sMin / 2)} y={pad.t + 12} size={10.5} color={C.good} bold>
        stable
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
      {zetas.map((z) => {
        // label each ray just inside the point where it leaves the frame (top edge or left edge)
        const ang = Math.acos(z);
        const tt = Math.min(wMax / Math.sin(ang), -sMin / Math.cos(ang)) * 0.88;
        return (
          <Label key={`zl${z}`} x={px(-tt * Math.cos(ang)) + 15} y={py(tt * Math.sin(ang)) + 6} size={9.5} color={C.accent2}>
            {`ζ=${z}`}
          </Label>
        );
      })}
      {radii.filter((r) => r < -sMin - 0.3).map((r) => (
        <Label key={`rl${r}`} x={px(-r) + 4} y={py(0) + 10} size={9.5} color={C.faint} anchor="start" mono>
          {r}
        </Label>
      ))}

      {/* axes */}
      <line x1={pad.l} x2={W - pad.r} y1={py(0)} y2={py(0)} stroke={C.muted} strokeWidth={1.1} />
      <line x1={px(0)} x2={px(0)} y1={pad.t} y2={H - pad.b} stroke={C.muted} strokeWidth={1.1} />
      <Label x={W - pad.r - 4} y={py(0) - 9} size={11} anchor="end" italic>
        Re s
      </Label>
      <Label x={px(0) + 6} y={H - pad.b - 8} size={11} anchor="start" italic>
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
