/**
 * The text a reader can read, cut into search records: one per lesson section and one per
 * glossary entry. Pure (no file system, no Pagefind) so it is easy to test; the index itself is
 * written by `search-index.ts`.
 *
 * A record's `url` is the in-app path a hit opens (`/lesson/<id>?s=<section id>` or
 * `/glossary/<id>`); the palette derives the lesson number and the section title from the bundled
 * course graph, so the records carry only what the index needs.
 */
import type { Block, GlossaryEntry, Inline } from "../core/types";

export interface TextRecord {
  url: string;
  /** Searchable body text. */
  content: string;
  /** Pagefind metadata, searched along with the text: the section title or the term (shown), and a
   * term's other names. */
  meta: { title: string; aka?: string };
}

const GREEK: Record<string, string> = {
  alpha: "α", beta: "β", gamma: "γ", delta: "δ", epsilon: "ε", varepsilon: "ε", zeta: "ζ", eta: "η", theta: "θ",
  lambda: "λ", mu: "μ", nu: "ν", xi: "ξ", pi: "π", rho: "ρ", sigma: "σ", tau: "τ", phi: "φ", varphi: "φ", omega: "ω",
  Gamma: "Γ", Delta: "Δ", Theta: "Θ", Lambda: "Λ", Sigma: "Σ", Phi: "Φ", Omega: "Ω", Psi: "Ψ", psi: "ψ", chi: "χ",
};
const SYMBOL: Record<string, string> = { cdot: "·", times: "×", approx: "≈", le: "≤", leq: "≤", ge: "≥", geq: "≥", ne: "≠", neq: "≠", to: "→", infty: "∞", propto: "∝", pm: "±", sqrt: "√" };

/** A TeX fragment as a reader might type it: words inside `\text{…}` kept, Greek letters and a
 * few operators as symbols, other commands and braces dropped ("I_{sp} = \frac{F}{\dot m g_0}"
 * becomes "Isp = F m g0"). Short, so excerpts stay readable and the index is not flooded. */
export function mathPlain(tex: string): string {
  return tex
    .replace(/\\(?:text|mathrm|textbf|textit|operatorname|mathit|mathsf|mathbf|boldsymbol|vec|hat|bar|dot|ddot|tilde)\s*\{([^{}]*)\}/g, " $1 ")
    .replace(/\\([A-Za-z]+)/g, (_, c: string) => GREEK[c] ?? (SYMBOL[c] ? ` ${SYMBOL[c]} ` : " "))
    .replace(/\\./g, " ")
    .replace(/[_^]\{([^{}]*)\}/g, "$1")
    .replace(/[{}]/g, " ")
    .replace(/[_^&$]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function inlinePlain(nodes: Inline[] | undefined): string {
  if (!nodes) return "";
  let s = "";
  for (const n of nodes) {
    switch (n.t) {
      case "text": s += n.v; break;
      case "code": s += n.v; break;
      case "math": s += mathPlain(n.v); break;
      case "br": s += " "; break;
      default: s += inlinePlain(n.c);
    }
  }
  return s;
}

/** Every readable line of a block tree, in reading order. Think answers, worked solutions,
 * callouts, captions, derivations and lab steps are all included; figures contribute their
 * caption and alt text, widgets and practice problems nothing. */
export function blocksPlain(blocks: Block[] | undefined, out: string[] = []): string[] {
  if (!blocks) return out;
  const line = (s: string) => {
    const t = s.replace(/\s+/g, " ").trim();
    if (t) out.push(t);
  };
  for (const b of blocks) {
    switch (b.t) {
      case "p": case "h": line(inlinePlain(b.c)); break;
      case "math": line(mathPlain(b.v)); break;
      case "code": line(b.v); break;
      case "list": for (const it of b.items) blocksPlain(it, out); break;
      case "quote": blocksPlain(b.c, out); break;
      case "table": for (const r of [b.head, ...b.rows]) line(r.map(inlinePlain).join(" · ")); break;
      case "think": blocksPlain(b.q, out); blocksPlain(b.a, out); break;
      case "example": line(inlinePlain(b.title)); blocksPlain(b.c, out); blocksPlain(b.solution, out); break;
      case "callout": line(inlinePlain(b.title)); blocksPlain(b.c, out); break;
      case "details": case "step": line(inlinePlain(b.title)); blocksPlain(b.c, out); break;
      case "figure": line(inlinePlain(b.caption)); if (b.alt) line(b.alt); break;
      case "measure": line(b.label); break;
      // The starter (signatures and docstrings) and the check names; never the solution.
      case "code-step": line(b.starter); for (const c of b.checks) line(inlinePlain(c.name)); break;
      default: break;
    }
  }
  return out;
}

export interface SearchSource {
  lessons: { id: string; sections: { id: string; title: string; blocks: Block[] }[] }[];
  glossary: GlossaryEntry[];
}

export function textRecords(src: SearchSource): TextRecord[] {
  const out: TextRecord[] = [];
  for (const l of src.lessons) {
    for (const s of l.sections) {
      const content = blocksPlain(s.blocks).join("\n");
      if (!content) continue;
      out.push({ url: `/lesson/${l.id}?s=${encodeURIComponent(s.id)}`, content, meta: { title: s.id === "intro" ? "Introduction" : s.title } });
    }
  }
  for (const g of src.glossary) {
    const content = [...blocksPlain(g.short), ...blocksPlain(g.long)].join("\n");
    out.push({ url: `/glossary/${g.id}`, content, meta: g.aka?.length ? { title: g.term, aka: g.aka.join(", ") } : { title: g.term } });
  }
  return out;
}

/**
 * The index vocabulary for the typo layer (`src/core/fuzzy.ts`): every word of three or more
 * letters, lowercased, most frequent first, one per line.
 */
export function vocabulary(records: TextRecord[]): string {
  const counts = new Map<string, number>();
  for (const r of records) {
    for (const w of `${r.meta.title}\n${r.meta.aka ?? ""}\n${r.content}`.toLowerCase().match(/[a-zÀ-ɏ]{3,}/g) ?? []) {
      if (w.length > 24) continue;
      counts.set(w, (counts.get(w) ?? 0) + 1);
    }
  }
  return [...counts].sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1)).map(([w]) => w).join("\n");
}
