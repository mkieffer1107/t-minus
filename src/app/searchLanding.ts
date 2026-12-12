/**
 * Arriving on a lesson from a text search hit: bring the passage into view and mark the matched
 * words for a moment. The marks use the CSS Custom Highlight API (`::highlight(search-hit)` in
 * palette.css), so React's DOM is never touched; where the API is missing the passage is still
 * scrolled into view.
 */

const HIGHLIGHT = "search-hit";
const HOLD_MS = 2600;

function escape(s: string) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/** Ranges over the visible text of `root` where one of `words` stands as a whole word. */
export function findWords(root: HTMLElement, words: string[]): Range[] {
  const list = words.map((w) => w.trim()).filter(Boolean).sort((a, b) => b.length - a.length);
  if (!list.length) return [];
  const re = new RegExp(`(?<![\\p{L}\\p{N}])(?:${list.map(escape).join("|")})(?![\\p{L}\\p{N}])`, "giu");
  const out: Range[] = [];
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode: (n) =>
      n.parentElement?.closest(".katex, textarea, script, style, svg") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT,
  });
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const text = node.nodeValue ?? "";
    re.lastIndex = 0;
    for (let m = re.exec(text); m; m = re.exec(text)) {
      const r = document.createRange();
      r.setStart(node, m.index);
      r.setEnd(node, m.index + m[0].length);
      if (r.getClientRects().length) out.push(r);
    }
  }
  return out;
}

/** The first match in the paragraph (or list item, cell, caption) where the most of the different
 * words appear together: for "chamber pressure", a passage with both rather than an early lone "pressure". */
function densest(ranges: Range[]): Range | undefined {
  const blockOf = (r: Range) => (r.startContainer.parentElement?.closest("p, li, td, th, figcaption, h2, h3, h4, pre, .callout, .think") ?? r.startContainer.parentElement) as Element | null;
  const words = new Map<Element | null, Set<string>>();
  for (const r of ranges) {
    const b = blockOf(r);
    if (!words.has(b)) words.set(b, new Set());
    words.get(b)!.add(r.toString().toLowerCase());
  }
  let best: Range | undefined;
  let most = 0;
  for (const r of ranges) {
    const n = words.get(blockOf(r))!.size;
    if (n > most) {
      most = n;
      best = r;
    }
  }
  return best;
}

function bringIntoView(target: Range | HTMLElement, smooth: boolean) {
  const rect = target.getBoundingClientRect();
  const top = rect.top + window.scrollY - window.innerHeight * 0.3;
  window.scrollTo({ top: Math.max(0, top), behavior: smooth ? "smooth" : "auto" });
}

/** Scroll to the first of `words` in `section` and mark them; returns a cleanup function. */
export function landOnWords(section: HTMLElement, words: string[]): () => void {
  const ranges = findWords(section, words);
  const first = densest(ranges);
  if (!first) {
    section.scrollIntoView({ block: "start" });
    return () => {};
  }
  bringIntoView(first, false);
  const highlights = (globalThis.CSS as unknown as { highlights?: Map<string, unknown> } | undefined)?.highlights;
  const Highlight = (globalThis as unknown as { Highlight?: new (...r: Range[]) => unknown }).Highlight;
  if (highlights && Highlight) highlights.set(HIGHLIGHT, new Highlight(...ranges));
  // Figures above the passage may finish drawing and push it down: look again once they have.
  const settle = setTimeout(() => {
    const r = first.getBoundingClientRect();
    if (r.top < 0 || r.bottom > window.innerHeight) bringIntoView(first, true);
  }, 450);
  const clear = setTimeout(() => highlights?.delete(HIGHLIGHT), HOLD_MS);
  return () => {
    clearTimeout(settle);
    clearTimeout(clear);
    highlights?.delete(HIGHLIGHT);
  };
}
