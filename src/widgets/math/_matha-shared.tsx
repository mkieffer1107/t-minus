import type { CSSProperties } from "react";
import { C, Label, seriesColor, type ColorRef } from "../lib";

/** The color of a drawing's ground: `C.surface2` at 35% on the page. */
export const GROUND = `color-mix(in srgb, ${C.surface2} 35%, ${C.bg})`;

/** For a group around a label that stands on a line: a rim in the color of the ground breaks the line behind the letters. */
export const overLines = (ground: string = GROUND): CSSProperties => ({ paintOrder: "stroke", stroke: ground, strokeWidth: 3.5, strokeLinejoin: "round" });

/** Fixed decimals with a typographic minus sign: −0.50 */
export const signed = (v: number, digits = 2) => {
  const s = v.toFixed(digits);
  return Number(s) === 0 ? s.replace("-", "") : s.replace("-", "−");
};

/** "(1.50, −0.50)" */
export const pair = (x: number, y: number, digits = 2) => `(${signed(x, digits)}, ${signed(y, digits)})`;

/** A complex number in rectangular form with the engineering j: "0.50 − 0.87j". */
export function complexText(re: number, im: number, digits = 2): string {
  const imAbs = Math.abs(im).toFixed(digits);
  return `${signed(re, digits)} ${im < 0 && Number(imAbs) !== 0 ? "−" : "+"} ${imAbs}j`;
}

/**
 * A 2×2 matrix drawn as SVG text, each column in its own colour so it can be
 * matched to the arrow that column describes.
 */
export function MatrixLabel({
  x, y, m, name = "A", colors = [1, 2], digits = 2,
}: {
  x: number;
  y: number;
  /** [[a, b], [c, d]] */
  m: readonly [readonly [number, number], readonly [number, number]];
  name?: string;
  colors?: readonly [ColorRef, ColorRef];
  digits?: number;
}) {
  const colW = 46;
  const rowH = 20;
  const left = x + 34;
  const right = left + 2 * colW + 8;
  const top = y - 6;
  const bottom = y + rowH + 16;
  const bracket = (bx: number, dir: 1 | -1) => `M${bx + 5 * dir},${top}H${bx}V${bottom}H${bx + 5 * dir}`;
  return (
    <g>
      <rect x={x - 8} y={top - 8} width={right - x + 18} height={bottom - top + 16} rx={8} fill={C.surface} opacity={0.82} />
      <Label x={x} y={y + rowH / 2 + 4} anchor="start" size={13} color={C.muted} italic>
        {`${name} =`}
      </Label>
      <path d={bracket(left, 1)} fill="none" stroke={C.muted} strokeWidth={1.4} />
      <path d={bracket(right, -1)} fill="none" stroke={C.muted} strokeWidth={1.4} />
      {[0, 1].map((r) =>
        [0, 1].map((c) => (
          <Label key={`${r}${c}`} x={left + 6 + colW * (c + 1) - 6} y={y + 5 + r * rowH} anchor="end" size={12.5} mono color={seriesColor(colors[c as 0 | 1])}>
            {signed(m[r as 0 | 1][c as 0 | 1], digits)}
          </Label>
        )),
      )}
    </g>
  );
}
