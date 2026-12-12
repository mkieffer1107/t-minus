/**
 * The figure index: every drawing and interactive figure of the book in reading order, for the
 * Figures page (#/figures).
 *
 *   public/content/figures.json        the index (metadata only, small)
 *   public/content/figures/<part>.json the part's drawings and their alt texts (a FigureBundle), fetched when
 *                                      the page comes near the part
 */
import { figureName, lessonFigures, svgAspect } from "../core/figures";
import type { Block, FigureBundle, FigureEntry, FigureIndex, Inline } from "../core/types";

export interface IndexLesson {
  id: string;
  partId: string;
  title: string;
  sections: { id: string; title: string; blocks: Block[] }[];
}

export interface WidgetInfo {
  label?: string;
  title?: string;
}

/** Links inside a caption become plain text: on the Figures page the whole card is the link. */
export function flattenLinks(nodes: Inline[]): Inline[] {
  const out: Inline[] = [];
  for (const n of nodes) {
    if (n.t === "link" || n.t === "lesson") out.push(...flattenLinks(n.c));
    else if (n.t === "em" || n.t === "strong" || n.t === "del" || n.t === "term") out.push({ ...n, c: flattenLinks(n.c) });
    else out.push(n);
  }
  return out;
}

export function buildFigureIndex(
  lessons: IndexLesson[],
  widgets: Map<string, WidgetInfo>,
  version: string,
): { index: FigureIndex; drawings: Map<string, FigureBundle> } {
  const figures: FigureEntry[] = [];
  const drawings = new Map<string, FigureBundle>();
  for (const l of lessons) {
    const bundle = drawings.get(l.partId) ?? { svg: {}, alt: {} };
    drawings.set(l.partId, bundle);
    for (const use of lessonFigures(l.sections)) {
      const b = use.block;
      const base = { lesson: l.id, section: use.section, ord: use.ord, n: use.n, name: figureName(b) };
      if (b.t === "figure") {
        const caption = b.caption?.length ? flattenLinks(b.caption) : undefined;
        const e: FigureEntry = { ...base, kind: "drawing", caption };
        if (b.alt) bundle.alt[`${l.id}/${use.ord}`] = b.alt;
        if (b.svg) {
          // The same drawing used twice in a part is stored once; two different drawings that happen to share a file name are not merged.
          let key = base.name || `fig-${l.id}-${use.ord}`;
          for (let i = 2; bundle.svg[key] !== undefined && bundle.svg[key] !== b.svg; i++) key = `${base.name}~${i}`;
          bundle.svg[key] = b.svg;
          e.key = key;
          e.ar = svgAspect(b.svg);
        } else if (b.src) e.src = b.src;
        figures.push(e);
      } else {
        const info = widgets.get(b.name) ?? {};
        figures.push({
          ...base,
          kind: "interactive",
          props: Object.keys(b.props).length ? b.props : undefined,
          title: info.title,
          label: b.label,
        });
      }
    }
  }
  for (const [part, bundle] of drawings) if (!Object.keys(bundle.svg).length) drawings.delete(part);
  return { index: { version, figures }, drawings };
}
