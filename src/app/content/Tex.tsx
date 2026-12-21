import katex from "katex";
import { Fragment, memo, useLayoutEffect, useRef, useState } from "react";

const cache = new Map<string, string>();

export function renderTex(tex: string, display: boolean): string {
  const key = (display ? "D" : "I") + tex;
  let html = cache.get(key);
  if (html === undefined) {
    try {
      html = katex.renderToString(tex, { displayMode: display, throwOnError: false, strict: false, output: "htmlAndMathml" });
    } catch {
      html = `<code>${tex.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]!)}</code>`;
    }
    if (cache.size > 4000) cache.clear();
    cache.set(key, html);
  }
  return html;
}

// ───────────────────────────── inline formulas wider than their line ─────────────────────────────
//
// A formula in a sentence stays in one piece, so that "F = ma" is never split over two lines. One that is
// wider than the whole line (a long one, on a phone) would then run off the side of the page, so that one
// alone is allowed to break at its relations and operators (`data-wraps`, see prose.css).
//
// A lesson has hundreds of formulas, so they share one check. It runs in a ResizeObserver callback, which
// comes after the browser has laid the page out and before it paints: the widths it reads are already
// known (no extra layout), and a formula that has to wrap is drawn wrapped in the very first frame (no
// flicker). Each line (the paragraph, list item… a formula sits in) is observed only until it has been
// checked, since wrapping changes its height. It is checked again when the window changes width, and when
// fonts finish loading: until KaTeX's fonts arrive every formula is measured in a stand-in font. A line
// that is not displayed (in a closed derivation, in Safari) has no width; it is checked once it appears.

const LINE = "p, li, td, th, dd, figcaption, blockquote, div";
/** Each observed line, with the formulas in it. */
const lines = new Map<Element, Set<HTMLElement>>();
let observer: ResizeObserver | null = null;
let windowWidth = -1;

/**
 * Whether a formula `width` px wide on one line may break, in a line `room` px wide. The few pixels spare
 * are for punctuation that sticks to the formula ("$…$." cannot break before the full stop).
 */
export function formulaWraps(width: number, room: number): boolean {
  return room > 0 && width > room - 4;
}

/** A formula's width set on one line, whether or not it is wrapped now: the sum of its unbreakable pieces. */
function oneLineWidth(el: HTMLElement): number {
  const html = el.querySelector(".katex-html");
  if (!html) return el.hasAttribute("data-wraps") ? Infinity : el.getBoundingClientRect().width;
  let width = el.parentElement?.className === "held" ? 8 : 0; // the bracket set with it (typeset.tsx)
  for (const part of html.children) if (part.classList.contains("katex-base")) width += part.getBoundingClientRect().width;
  return width;
}

function checkLines(entries: ResizeObserverEntry[]) {
  // Read everything first, then write, so that the reads never wait on a layout.
  const changes: [HTMLElement, boolean][] = [];
  for (const entry of entries) {
    // The width inside the line's borders: a table cell's padding counts as room, so a formula that sets
    // the width of its cell never wraps (which would narrow the cell, and so on).
    const room = (entry.target as HTMLElement).clientWidth;
    if (room <= 0) continue; // not displayed: still observed, so checked when it appears
    observer?.unobserve(entry.target);
    for (const el of lines.get(entry.target) ?? []) {
      const wraps = formulaWraps(oneLineWidth(el), room);
      if (wraps !== el.hasAttribute("data-wraps")) changes.push([el, wraps]);
    }
  }
  for (const [el, wraps] of changes) el.toggleAttribute("data-wraps", wraps);
}

/** Check every line again after the next layout. */
function recheckAll() {
  for (const line of lines.keys()) {
    // observe() does nothing for a line already observed; unobserving first makes it report afresh.
    observer?.unobserve(line);
    observer?.observe(line);
  }
}

function watchFormula(el: HTMLElement): () => void {
  const line = el.parentElement?.closest(LINE);
  if (!line || typeof ResizeObserver === "undefined") return () => {};
  if (!observer) {
    observer = new ResizeObserver(checkLines);
    windowWidth = window.innerWidth;
    // Only a change of width matters: on a phone the height changes whenever the address bar or the keyboard comes and goes.
    window.addEventListener("resize", () => {
      if (window.innerWidth === windowWidth) return;
      windowWidth = window.innerWidth;
      recheckAll();
    });
    document.fonts?.addEventListener?.("loadingdone", recheckAll);
  }
  let set = lines.get(line);
  if (!set) lines.set(line, (set = new Set()));
  set.add(el);
  observer.unobserve(line);
  observer.observe(line);
  return () => {
    set.delete(el);
    if (set.size) return;
    lines.delete(line);
    observer?.unobserve(line);
  };
}

function InlineTex({ html }: { html: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.removeAttribute("data-wraps"); // new html: measured afresh
    return watchFormula(el);
  }, [html]);
  return <span ref={ref} className="math-inline" dangerouslySetInnerHTML={{ __html: html }} />;
}

export const Tex = memo(function Tex({ v, display = false }: { v: string; display?: boolean }) {
  const html = renderTex(v, display);
  return display ? <div className="math-block" dangerouslySetInnerHTML={{ __html: html }} /> : <InlineTex html={html} />;
});

/**
 * A section's title. A heading with a formula in it ("Choosing ζ") carries `titleTex`, the title with each
 * formula between dollar signs; those are typeset, where the plain `title` would print the formula's code.
 */
export function SectionTitle({ s }: { s: { title: string; titleTex?: string } }) {
  if (!s.titleTex) return <>{s.title}</>;
  return <>{s.titleTex.split(/(\$[^$]+\$)/).map((part, i) => (part.startsWith("$") && part.length > 2 ? <Tex key={i} v={part.slice(1, -1)} /> : part))}</>;
}

const GREEK_NAME = /(?<![A-Za-z\\])(alpha|beta|gamma|delta|epsilon|zeta|eta|theta|lambda|mu|nu|rho|sigma|tau|phi|psi|omega)(?![A-Za-z])/g;

/**
 * A glossary alias that is a symbol typed as plain text ("I_sp", "A_e/A_t", "omega_n"), as a formula; null for
 * an ordinary name. Aliases stay plain in the glossary files so that typing "I_sp" in the search box finds them.
 */
export function aliasTex(alias: string): string | null {
  if (!/[_^]/.test(alias) || alias.includes("$")) return null;
  return alias
    .replace(GREEK_NAME, "\\$1")
    .replace(/([_^])([A-Za-z0-9α-ωΑ-Ω(),]+)/g, (_m, op: string, sub: string) => `${op}{${/^[a-z]{3,}$/.test(sub) ? `\\text{${sub}}` : sub}}`);
}

/** A glossary entry's other names, with the ones that are symbols typeset. */
export function Aliases({ aka }: { aka: string[] }) {
  return (
    <>
      {aka.map((a, i) => {
        const tex = aliasTex(a);
        return <Fragment key={i}>{i ? ", " : ""}{tex ? <Tex v={tex} /> : a}</Fragment>;
      })}
    </>
  );
}

/**
 * A glossary entry's formula on its own line (hover popover and glossary page).
 * A formula wider than the line scrolls sideways inside it, and the edge that has
 * more to show fades out so the reader can tell there is more.
 */
export function FormulaLine({ v, className }: { v: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [more, setMore] = useState<"" | "right" | "left" | "both">("");
  useLayoutEffect(() => {
    const box = ref.current?.querySelector<HTMLElement>(".math-block");
    if (!box) return;
    const update = () => {
      const left = box.scrollLeft > 1;
      const right = box.scrollLeft + box.clientWidth < box.scrollWidth - 1;
      setMore(left && right ? "both" : left ? "left" : right ? "right" : "");
    };
    update();
    box.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      box.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [v]);
  return (
    <div ref={ref} className={`term-formula${className ? ` ${className}` : ""}`} data-more={more || undefined}>
      <Tex v={v} display />
    </div>
  );
}
