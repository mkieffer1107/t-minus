import katex from "katex";
import { Fragment, memo, useLayoutEffect, useRef, type ReactNode } from "react";
import { settings } from "./formula";
import { typeset } from "./typeset";

const cache = new Map<string, string>();

export function renderTex(tex: string, display: boolean): string {
  const key = (display ? "D" : "I") + tex;
  let html = cache.get(key);
  if (html === undefined) {
    try {
      // In a sentence a long formula may break after an operator, but never inside a number: "6.26 × 10⁷" stays whole.
      const whole = display ? tex : tex.replace(/\\times\s*(?=10\s*\^)/g, "\\times\\nobreak ");
      html = katex.renderToString(whole, { displayMode: display, throwOnError: false, strict: false, output: "htmlAndMathml" });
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

const piecesOf = (el: HTMLElement) => el.querySelectorAll<HTMLElement>(".katex-html > .katex-base");

/** Has the comma or full stop after a formula that wraps gone to the next line by itself? */
function markAlone(el: HTMLElement): boolean {
  const next = el.nextSibling;
  const pieces = piecesOf(el);
  if (pieces.length < 2 || !(next instanceof Text) || !/^[,.;:!?)\]”’%°]/.test(next.data)) return false;
  const mark = document.createRange();
  mark.setStart(next, 0);
  mark.setEnd(next, 1);
  return mark.getBoundingClientRect().top > pieces[pieces.length - 1]!.getBoundingClientRect().bottom - 4;
}

function checkLines(entries: ResizeObserverEntry[]) {
  // Read everything first, then write, so that the reads never wait on a layout.
  const changes: [HTMLElement, boolean][] = [];
  const wrapped: HTMLElement[] = [];
  for (const entry of entries) {
    // The width inside the line's borders: a table cell's padding counts as room, so a formula that sets
    // the width of its cell never wraps (which would narrow the cell, and so on).
    const room = (entry.target as HTMLElement).clientWidth;
    if (room <= 0) continue; // not displayed: still observed, so checked when it appears
    observer?.unobserve(entry.target);
    for (const el of lines.get(entry.target) ?? []) {
      const wraps = formulaWraps(oneLineWidth(el), room);
      if (wraps) wrapped.push(el);
      if (wraps !== el.hasAttribute("data-wraps")) changes.push([el, wraps]);
    }
  }
  for (const [el, wraps] of changes) el.toggleAttribute("data-wraps", wraps);
  // The browser holds a comma to a formula in one piece, but not to one that wraps. Where the comma would begin a line,
  // the formula's last piece goes down with it.
  for (const el of wrapped) el.querySelector(".katex-html > br")?.remove();
  for (const el of wrapped.filter(markAlone)) [...piecesOf(el)].at(-1)!.before(document.createElement("br"));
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

// ───────────────────────────── formulas on a line of their own, and tables, wider than the page ─────────────────────────────
//
// A displayed formula that is too wide for its column (a long one, on a phone) is set a little smaller. If that
// is not enough it goes on several lines, broken at its relations (formula.ts), and only when nothing makes it fit
// does it scroll sideways. A wide table scrolls. What scrolls fades out at the edge that has more to show.
//
// The check is shared and runs in a ResizeObserver callback, for the reasons given above.

/** The smallest a formula is set before it goes on more lines, and the smallest at all. */
const COMFORTABLE = 0.8;
const SMALLEST = 0.7;

/** What is watched: a formula's box with its TeX, or a table's with null. */
const boxes = new Map<HTMLElement, string | null>();
let boxObserver: ResizeObserver | null = null;
let boxWindow = -1;

/** The formula's width as it stands: its widest line, each the sum of its unbreakable pieces. */
function widestLine(box: HTMLElement): number {
  const html = box.querySelector(".katex-html");
  if (!html) return 0;
  let widest = 0;
  let line = 0;
  for (const part of html.children) {
    if (part.classList.contains("katex-newline")) line = 0;
    else if (part.classList.contains("katex-base")) widest = Math.max(widest, (line += part.getBoundingClientRect().width));
  }
  return widest;
}

/** Fade the edge of a box that has more to show than fits. */
function markMore(box: HTMLElement) {
  const left = box.scrollLeft > 1;
  const right = box.scrollLeft + box.clientWidth < box.scrollWidth - 1;
  const more = left && right ? "both" : left ? "left" : right ? "right" : "";
  if (more) box.dataset.more = more;
  else delete box.dataset.more;
}

function fitBoxes(entries: ResizeObserverEntry[]) {
  // Reads and writes take turns, all boxes together, so that the page is laid out once for each way of setting.
  let open: { box: HTMLElement; tex: string; room: number; ways: string[]; tried: number; best: number; scale: number }[] = [];
  const tables: HTMLElement[] = [];
  for (const { target } of entries) {
    const box = target as HTMLElement;
    const room = box.clientWidth;
    if (room <= 0) continue; // not displayed: still observed, so checked when it appears
    boxObserver?.unobserve(box);
    const tex = boxes.get(box);
    if (tex === null) tables.push(box);
    else if (tex !== undefined) open.push({ box, tex, room, ways: [], tried: 0, best: 0, scale: 0 });
  }
  for (const { box, tex } of open) {
    if (box.dataset.lines) box.innerHTML = renderTex(tex, true);
    delete box.dataset.lines;
    delete box.dataset.more;
    box.style.removeProperty("--fit");
  }
  const settled: typeof open = [];
  while (open.length) {
    const scales = open.map((o) => o.room / (widestLine(o.box) + 2));
    const next: typeof open = [];
    open.forEach((o, i) => {
      if (scales[i]! > o.scale) { o.scale = scales[i]!; o.best = o.tried; }
      if (scales[i]! >= COMFORTABLE) return void settled.push(o);
      if (!o.tried) o.ways = settings(o.tex);
      const way = o.ways[o.tried++];
      if (way === undefined) return void settled.push(o);
      o.box.innerHTML = renderTex(way, true);
      o.box.dataset.lines = String(o.tried);
      next.push(o);
    });
    open = next;
  }
  for (const o of settled) {
    if (Number(o.box.dataset.lines ?? 0) !== o.best) {
      o.box.innerHTML = renderTex(o.best ? o.ways[o.best - 1]! : o.tex, true);
      if (o.best) o.box.dataset.lines = String(o.best);
      else delete o.box.dataset.lines;
    }
    if (o.scale < 1) o.box.style.setProperty("--fit", (o.scale < SMALLEST ? COMFORTABLE : o.scale).toFixed(3));
  }
  for (const o of settled) if (o.scale < SMALLEST) markMore(o.box);
  tables.forEach(markMore);
}

function watchBox(box: HTMLElement, tex: string | null): () => void {
  if (typeof ResizeObserver === "undefined") return () => {};
  if (!boxObserver) {
    boxObserver = new ResizeObserver(fitBoxes);
    boxWindow = window.innerWidth;
    const again = () => {
      for (const b of boxes.keys()) {
        boxObserver!.unobserve(b);
        boxObserver!.observe(b);
      }
    };
    window.addEventListener("resize", () => {
      if (window.innerWidth === boxWindow) return;
      boxWindow = window.innerWidth;
      again();
    });
    document.fonts?.addEventListener?.("loadingdone", again);
  }
  boxes.set(box, tex);
  boxObserver.observe(box);
  return () => {
    boxes.delete(box);
    boxObserver?.unobserve(box);
  };
}

function BlockTex({ v, html }: { v: string; html: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => (ref.current ? watchBox(ref.current, v) : undefined), [v, html]);
  return <div ref={ref} className="math-block" onScroll={(e) => markMore(e.currentTarget)} dangerouslySetInnerHTML={{ __html: html }} />;
}

/** A table, in a box of its own that scrolls sideways when the table is wider than the page. */
export function TableBox({ className = "table-wrap", children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => (ref.current ? watchBox(ref.current, null) : undefined), []);
  return <div ref={ref} className={className} onScroll={(e) => markMore(e.currentTarget)}>{children}</div>;
}

/** A piece of code, likewise. */
export function CodeBox({ lang, children }: { lang?: string; children: ReactNode }) {
  const ref = useRef<HTMLPreElement>(null);
  useLayoutEffect(() => (ref.current ? watchBox(ref.current, null) : undefined), []);
  return <pre ref={ref} className="code-block" data-lang={lang} onScroll={(e) => markMore(e.currentTarget)}><code>{children}</code></pre>;
}

export const Tex = memo(function Tex({ v, display = false }: { v: string; display?: boolean }) {
  const html = renderTex(v, display);
  return display ? <BlockTex v={v} html={html} /> : <InlineTex html={html} />;
});

/**
 * A section's title. A heading with a formula in it ("Choosing ζ") carries `titleTex`, the title with each
 * formula between dollar signs; those are typeset, where the plain `title` would print the formula's code.
 */
export function SectionTitle({ s }: { s: { title: string; titleTex?: string } }) {
  if (!s.titleTex) return <>{typeset(s.title)}</>;
  return <>{s.titleTex.split(/(\$[^$]+\$)/).map((part, i) => (part.startsWith("$") && part.length > 2 ? <Tex key={i} v={part.slice(1, -1)} /> : typeset(part)))}</>;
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

const NAME = /([\p{L}]+_[\p{L}\p{N}]+)/u;

/** A remark on an answer, which is written as plain text, with its symbols ("ω_n", "c_p") typeset. */
export function Remark({ v }: { v: string }) {
  return <>{v.split(NAME).map((part, i) => (i % 2 ? <Tex key={i} v={aliasTex(part)!} /> : typeset(part)))}</>;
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

/** A glossary entry's formula on its own line (hover popover and glossary page). */
export function FormulaLine({ v, className }: { v: string; className?: string }) {
  return (
    <div className={`term-formula${className ? ` ${className}` : ""}`}>
      <Tex v={v} display />
    </div>
  );
}
