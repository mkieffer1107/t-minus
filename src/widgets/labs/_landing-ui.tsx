/**
 * Small drawing and loading helpers shared by the landing-lab widgets.
 */
import { useEffect, useState, type ReactNode } from "react";
import { C, loadJax, useJax, type Jax } from "../lib";

/** jax-js, plus whether loading failed (stages 1–3 do not need it). */
export function useJaxStatus(enabled = true): { jax: Jax | null; failed: boolean } {
  const jax = useJax();
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    if (!enabled) return;
    let live = true;
    loadJax().catch(() => live && setFailed(true));
    return () => {
      live = false;
    };
  }, [enabled]);
  return { jax, failed };
}

/** A centred message laid over a drawing (loading, failure, prompts). */
export function Overlay({ children, tone = "muted" }: { children: ReactNode; tone?: "muted" | "bad" }) {
  return (
    <div
      role="status"
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        pointerEvents: "none",
        color: tone === "bad" ? C.bad : C.muted,
        fontSize: 14,
        textAlign: "center",
        padding: 16,
      }}
    >
      <span style={{ background: C.surface, padding: "6px 12px", borderRadius: 6, border: `1px solid ${C.grid}` }}>{children}</span>
    </div>
  );
}

/**
 * A booster glyph at (x, y) in drawing units, `h` tall, tilted by `tilt` radians
 * (positive leans the nose toward +x), with an exhaust flame of relative length `flame` (0–1).
 */
export function Booster({ x, y, h, tilt = 0, flame = 0, legs = true }: { x: number; y: number; h: number; tilt?: number; flame?: number; legs?: boolean }) {
  const w = h * 0.16;
  const deg = (tilt * 180) / Math.PI;
  const fl = Math.max(0, Math.min(1, flame));
  return (
    <g transform={`translate(${x.toFixed(2)},${y.toFixed(2)}) rotate(${deg.toFixed(2)})`}>
      {fl > 0.01 && (
        <path
          d={`M${-w * 0.35},0 Q0,${(h * 0.9 * fl + w).toFixed(2)} ${w * 0.35},0 Z`}
          fill={C.accent}
          opacity={0.85}
        />
      )}
      {legs && (
        <g stroke={C.muted} strokeWidth={1.2}>
          <line x1={-w / 2} y1={-h * 0.18} x2={-w * 1.2} y2={0} />
          <line x1={w / 2} y1={-h * 0.18} x2={w * 1.2} y2={0} />
        </g>
      )}
      <rect x={-w / 2} y={-h} width={w} height={h} rx={w * 0.3} fill={C.surface2} stroke={C.fg} strokeWidth={1.2} />
      <rect x={-w / 2} y={-h * 0.92} width={w} height={h * 0.08} fill={C.faint} />
    </g>
  );
}

/** Wraps an Svg so an Overlay can sit on top of it. */
export function Stage({ children }: { children: ReactNode }) {
  return <div style={{ position: "relative" }}>{children}</div>;
}

/** Two or three plots side by side, wrapping on narrow screens. */
export function PlotGrid({ children, min = 240 }: { children: ReactNode; min?: number }) {
  return <div style={{ display: "grid", gridTemplateColumns: `repeat(auto-fit, minmax(${min}px, 1fr))`, gap: 12 }}>{children}</div>;
}

/** Small heading over a plot. */
export function PlotTitle({ children }: { children: ReactNode }) {
  return <div style={{ fontSize: 12, color: C.muted, margin: "6px 0 2px" }}>{children}</div>;
}

/** Format a number or show a dash. */
export const fmt = (v: number | null | undefined, digits = 1) => (v === null || v === undefined || !Number.isFinite(v) ? "—" : v.toFixed(digits));
