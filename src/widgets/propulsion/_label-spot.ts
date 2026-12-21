/** A box in the plot's own pixels, such as the inner area that `Plot` hands to an overlay. */
export type Box = { x: number; y: number; w: number; h: number };

/** Places beside a marker for a line of text: offsets of its near end and its baseline, the nearest places first. */
const SPOTS = [
  { dx: 10, dy: -9 },
  { dx: -10, dy: -9 },
  { dx: 10, dy: 18 },
  { dx: -10, dy: 18 },
  { dx: 10, dy: -24 },
  { dx: -10, dy: -24 },
  { dx: 10, dy: 30 },
  { dx: -10, dy: 30 },
];

/** What a marker's label must keep clear of, all in pixels. */
export interface Around {
  curve: readonly (readonly [number, number])[];
  /** Heights of horizontal lines and positions of vertical ones. */
  across?: readonly number[];
  down?: readonly number[];
  /** Boxes of other labels. */
  texts?: readonly Box[];
}

/**
 * The first place beside a marker at (X, Y) where a label `width` wide lies inside the plot and clear of everything
 * around it, or the least bad one. For markers that a slider moves along a curve no one side of which is always free.
 */
export function labelSpot(X: number, Y: number, width: number, plot: Box, { curve, across = [], down = [], texts = [] }: Around) {
  const clashes = ({ dx, dy }: { dx: number; dy: number }) => {
    const x0 = dx > 0 ? X + dx : X + dx - width;
    const x1 = x0 + width;
    const y1 = Y + dy + 2;
    const y0 = y1 - 13;
    const meets = (ax: number, bx: number, ay: number, by: number) => bx > x0 && ax < x1 && by > y0 && ay < y1;
    let n = x0 < plot.x || x1 > plot.x + plot.w || y0 < plot.y || y1 > plot.y + plot.h ? 1000 : 0;
    for (const y of across) if (meets(x0, x1, y, y)) n += 20;
    for (const x of down) if (meets(x, x, y0, y1)) n += 20;
    for (const t of texts) if (meets(t.x, t.x + t.w, t.y, t.y + t.h)) n += 100;
    for (let i = 1; i < curve.length; i++) {
      const [ax, ay] = curve[i - 1]!;
      const [bx, by] = curve[i]!;
      if (meets(Math.min(ax, bx), Math.max(ax, bx), Math.min(ay, by), Math.max(ay, by))) n++;
    }
    return n;
  };
  return SPOTS.reduce((best, spot) => (clashes(spot) < clashes(best) ? spot : best));
}
