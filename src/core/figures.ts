/**
 * The figures of a lesson, in reading order, and how the book numbers them.
 *
 * Figures are numbered through a lesson, as in a book: FIG 4.2.1 is the first figure of lesson 4.2.
 * A drawing (`::figure`) always takes a number; an interactive figure (`::widget`) takes one unless it
 * carries a label of its own (a lab's bench or simulator: "Lab", "Simulator", "Workbook"), which the
 * build records on the block as `label`. The lesson page (src/app/pages/Lesson.tsx) writes these numbers
 * on the page, and the figure gallery and its link into a lesson (`?fig=<ord>`) use this same list.
 */
import type { Block } from "./types";

export type FigureBlock = Extract<Block, { t: "figure" }> | Extract<Block, { t: "widget" }>;

export interface FigureUse {
  block: FigureBlock;
  /** The section it sits in (id and index in the lesson). */
  section: string;
  sectionIndex: number;
  /** Its place among all the figures and interactive figures of the lesson, from 1 (the link's `fig`). */
  ord: number;
  /** Its number in the lesson (the n of FIG 4.2.n), or null for a figure with its own label. */
  n: number | null;
  /** Its place among the figures of the same name in its section, from 0 (to find it on the page). */
  occurrence: number;
}

/** The children of a block, in the order the page shows them. */
function children(b: Block): Block[][] {
  switch (b.t) {
    case "list":
      return b.items;
    case "quote":
    case "callout":
    case "details":
    case "step":
      return [b.c];
    case "think":
      return [b.q, b.a];
    case "example":
      return b.solution ? [b.c, b.solution] : [b.c];
    default:
      return [];
  }
}

/** The name a figure is found by on the page: `data-figure` for a drawing, `data-widget` for an interactive one. */
export const figureName = (b: FigureBlock): string => (b.t === "figure" ? (b.name ?? "") : b.name);

/** Every figure of a lesson in reading order, numbered as the lesson numbers them. */
export function lessonFigures(sections: { id: string; blocks: Block[] }[]): FigureUse[] {
  const out: FigureUse[] = [];
  let n = 0;
  sections.forEach((s, sectionIndex) => {
    const seen = new Map<string, number>();
    const walk = (blocks: Block[]) => {
      for (const b of blocks) {
        if (b.t === "figure" || b.t === "widget") {
          const name = `${b.t}:${figureName(b)}`;
          const occurrence = seen.get(name) ?? 0;
          seen.set(name, occurrence + 1);
          const numbered = b.t === "figure" || !b.label;
          out.push({ block: b, section: s.id, sectionIndex, ord: out.length + 1, n: numbered ? ++n : null, occurrence });
        } else for (const c of children(b)) walk(c);
      }
    };
    walk(s.blocks);
  });
  return out;
}

/** A figure's number as the book prints it: "4.2.3" (after FIG). */
export const figureNumber = (lessonNumber: string, n: number): string => `${lessonNumber}.${n}`;

/**
 * The label an interactive figure gives itself, read from its source: the `kicker` of its `<Figure>`
 * frame when that is something other than the default "Interactive" (those figures are numbered).
 */
export function widgetLabel(source: string): string | undefined {
  for (const m of source.matchAll(/\bkicker\s*=\s*"([^"]*)"/g)) {
    const k = m[1]!.trim();
    if (k && k.toLowerCase() !== "interactive") return k;
  }
  return undefined;
}

/** An interactive figure's title, read from its source where it is written out plainly (else undefined). */
export function widgetTitle(source: string): string | undefined {
  const at = source.indexOf("<Figure");
  if (at < 0) return undefined;
  const rest = source.slice(at, at + 4000);
  const m = /\btitle\s*=\s*(?:"([^"]+)"|\{\s*"([^"]+)"\s*\}|\{\s*<>([\s\S]*?)<\/>\s*\}|\{\s*`([^`$]+)`\s*\})/.exec(rest);
  if (!m) return undefined;
  const raw = m[1] ?? m[2] ?? m[4] ?? (m[3] ?? "").replace(/<M>\s*\{\s*"([^"]*)"\s*\}\s*<\/M>/g, "$1").replace(/<[^>]+>/g, "").replace(/\{\s*"([^"]*)"\s*\}/g, "$1");
  const t = raw.replace(/\s+/g, " ").trim();
  return t || undefined;
}

/** A drawing's width / height, from the viewBox of its SVG (undefined if it has none). */
export function svgAspect(svg: string): number | undefined {
  const m = /<svg\b[^>]*\bviewBox\s*=\s*["']\s*[-\d.e]+[\s,]+[-\d.e]+[\s,]+([\d.e]+)[\s,]+([\d.e]+)\s*["']/i.exec(svg);
  if (!m) return undefined;
  const w = Number(m[1]);
  const h = Number(m[2]);
  return w > 0 && h > 0 ? Math.round((w / h) * 1e4) / 1e4 : undefined;
}
