/**
 * Where the reader was, kept per history entry so that Back and Forward (and a reload) return to it.
 *
 * Each entry's place lives in `history.state.tminus`: the scroll offset, an anchor (a stable way to find
 * an element again, with its distance from the top of the window) and small bits of page state (which
 * sections of a lesson are shown, which worked solutions are open…; see `useHistoryState`). It is
 * written with `replaceState` just before the reader leaves (any click, `navigate()`, unload) and when a
 * scroll ends. On a traversal the router calls `restore()`, which waits for the page to render and keeps
 * the anchor pinned at its old place while late content (figures, fonts, maths) settles, and stops at once
 * if the reader scrolls. The anchor is the thing the reader clicked (a term whose popover they used, a
 * link) or, after plain scrolling, the first block at the top of the window.
 *
 * The browser's own history is the only history: nothing here is a parallel stack.
 */
import { useCallback, useEffect, useState } from "react";

export interface Anchor {
  /** id of the nearest `section[id]` / `article[id]` around the element ("" = the whole page). */
  scope: string;
  /** Which kind of element: a selector from KINDS or AUTO_KINDS. */
  sel: string;
  /** Its index among the elements of that kind in the scope. */
  n: number;
  /** The start of its text, to recognise it if the content changed. */
  text: string;
  /** Its distance from the top of the window, px. */
  top: number;
  /** The reader clicked it (it is marked for a moment on return). */
  clicked?: boolean;
}

export interface Saved {
  v: 1;
  y: number;
  anchor?: Anchor;
  page?: Record<string, unknown>;
}

// ───────────────────────────── pure helpers (tested in tests/scroll-memory.test.ts) ─────────────────────────────

const KEY = "tminus";

/** Our record in a history state, if it is one. */
export function readSaved(state: unknown): Saved | null {
  const s = (state as Record<string, unknown> | null)?.[KEY] as Saved | undefined;
  if (!s || typeof s !== "object" || s.v !== 1 || typeof s.y !== "number" || !Number.isFinite(s.y)) return null;
  const a = s.anchor;
  const anchor = a && typeof a.sel === "string" && typeof a.n === "number" && typeof a.top === "number" && typeof a.scope === "string" ? a : undefined;
  const page = s.page && typeof s.page === "object" ? s.page : undefined;
  return { v: 1, y: Math.max(0, s.y), anchor, page };
}

/** A history state with our record merged in (other keys in the state are kept). */
export function writeSaved(state: unknown, patch: Partial<Omit<Saved, "v">>): Record<string, unknown> {
  const base = state && typeof state === "object" ? (state as Record<string, unknown>) : {};
  const prev = readSaved(base) ?? { v: 1 as const, y: 0 };
  const next: Saved = { ...prev, ...patch, v: 1 };
  if ("anchor" in patch && !patch.anchor) delete next.anchor;
  return { ...base, [KEY]: next };
}

export const snippet = (s: string | null | undefined) => (s ?? "").replace(/\s+/g, " ").trim().slice(0, 48);

/**
 * Which of `texts` (the snippets of the candidates of the anchor's kind, in order) is the anchor:
 * the one at its index if the text still matches, else the matching one nearest that index, else the
 * one at the index (the content changed under it), else -1.
 */
export function pickCandidate(texts: string[], n: number, text: string): number {
  if (!texts.length) return -1;
  if (texts[n] === text) return n;
  let best = -1;
  for (let i = 0; i < texts.length; i++) if (texts[i] === text && (best < 0 || Math.abs(i - n) < Math.abs(best - n))) best = i;
  if (best >= 0) return best;
  return n < texts.length ? n : -1;
}

/** The first box that reaches below `minTop` (the top of the reading area): the block at the top of the window. */
export function pickTopmost(boxes: { top: number; bottom: number }[], minTop: number): number {
  return boxes.findIndex((b) => b.bottom > minTop + 1 && b.bottom - b.top > 0);
}

/** Whether a restore is finished: aligned and nothing has changed size for a while, or given up. */
export function restoreDone(o: { elapsed: number; quiet: number; found: boolean; aligned: boolean }): boolean {
  if (o.elapsed > 8000) return true;
  if (o.found) return o.aligned && o.elapsed > 300 && o.quiet > 500;
  return o.elapsed > 1500 && o.quiet > 1500;
}

// ───────────────────────────── the DOM side ─────────────────────────────

/** Things a reader clicks to leave a page, most specific first. */
const KINDS = [".term", "a", "button", "summary", "[role=button]"];
/** Blocks that can stand for "where the reader was" after plain scrolling. */
const AUTO_KINDS = ["h1", "h2", "h3", "h4", "p", "li", "figure", ".widget-host", "pre", "table", ".katex-display", ".entry-head", ".continue", ".lesson-foot"];
const AUTO = AUTO_KINDS.join(",");
const SCOPE = "section[id], article[id]";

const root = () => document.getElementById("content");
/** The top of the reading area: below the phone's sticky top bar. */
function readingTop(): number {
  const bar = document.querySelector<HTMLElement>(".topbar");
  if (!bar || getComputedStyle(bar).display === "none") return 0;
  return Math.max(0, bar.getBoundingClientRect().bottom);
}
const scopeOf = (el: Element) => {
  const s = el.parentElement?.closest(SCOPE);
  return s && root()?.contains(s) ? s : null;
};
const textOf = (el: Element) => (el.matches(".widget-host") ? (el.getAttribute("data-widget") ?? "") : snippet(el.textContent));

function describe(el: Element, clicked: boolean): Anchor | undefined {
  const sel = (clicked ? KINDS : AUTO_KINDS).find((k) => el.matches(k));
  const base = root();
  if (!sel || !base) return undefined;
  const scope = scopeOf(el);
  const list = [...(scope ?? base).querySelectorAll(sel)];
  const n = list.indexOf(el);
  if (n < 0) return undefined;
  const r = el.getClientRects()[0] ?? el.getBoundingClientRect();
  return { scope: scope?.id ?? "", sel, n, text: textOf(el), top: Math.round(r.top * 10) / 10, clicked: clicked || undefined };
}

function locate(a: Anchor): HTMLElement | null {
  const base = a.scope ? document.getElementById(a.scope) : root();
  if (!base || !root()?.contains(base)) return null;
  const list = [...base.querySelectorAll<HTMLElement>(a.sel)];
  const i = pickCandidate(list.map(textOf), a.n, a.text);
  return i >= 0 ? list[i]! : null;
}

function autoAnchor(): Anchor | undefined {
  const base = root();
  if (!base) return undefined;
  const list = [...base.querySelectorAll(AUTO)].filter((el) => !el.closest(".widget-host *, .katex-display *, .term-pop"));
  const top = readingTop();
  const i = pickTopmost(list.map((el) => el.getBoundingClientRect()), top);
  return i >= 0 ? describe(list[i]!, false) : undefined;
}

/** The element a click should be remembered by: inside a glossary popover, the term it belongs to. */
function originOf(target: Element | null): Element | null {
  if (!target) return null;
  const pop = target.closest(".term-pop");
  if (pop?.id) return document.querySelector(`[aria-controls="${CSS.escape(pop.id)}"]`);
  const el = target.closest(KINDS.join(","));
  return el && root()?.contains(el) ? el : null;
}

// The hash the page on screen was rendered for: never write one page's place into another's entry.
let renderedHash: string | null = null;
let restoring: (() => void) | null = null;
let returning = false;
let scrollTimer: ReturnType<typeof setTimeout> | undefined;
const traverseListeners = new Set<() => void>();

const canSave = () => typeof history !== "undefined" && renderedHash === location.hash && !restoring;

function put(patch: Partial<Omit<Saved, "v">>) {
  try {
    history.replaceState(writeSaved(history.state, patch), "");
  } catch {
    /* a sandboxed frame, or too many calls: the place is just not remembered */
  }
}

/** Remember the place on this entry now (before leaving it), anchored on `origin` if the reader clicked something. */
export function saveNow(origin?: Element | null) {
  if (!canSave()) return;
  clearTimeout(scrollTimer);
  const anchor = (origin && describe(origin, true)) || autoAnchor();
  put({ y: Math.round(window.scrollY), anchor });
}

/** The app has rendered the page for the current hash (App calls this after each route commit). */
export function pageRendered() {
  renderedHash = location.hash;
}

/** True while the current entry was reached by Back/Forward or a reload and its place is being (or was) restored: pages then skip their own "land on the target" scrolling. */
export const isReturning = () => returning;

/** Read one piece of page state stored on the current entry. */
export function readPageState(key: string): unknown {
  return readSaved(typeof history === "undefined" ? null : history.state)?.page?.[key];
}

function writePageState(key: string, value: unknown) {
  if (typeof history === "undefined" || renderedHash !== location.hash) return;
  const page = { ...(readSaved(history.state)?.page ?? {}), [key]: value };
  put({ page });
}

/**
 * State that belongs to this history entry: Back and Forward bring it back as it was (which sections
 * are shown, which solutions are open). Use for state that changes the page's height.
 */
export function useHistoryState<T>(key: string, init: () => T, valid: (v: unknown) => v is T = (v): v is T => v !== undefined): [T, (next: T | ((prev: T) => T)) => void] {
  const [value, setValue] = useState<T>(() => {
    const s = readPageState(key);
    return valid(s) ? s : init();
  });
  useEffect(() => {
    const reread = () => {
      const s = readPageState(key);
      setValue(valid(s) ? s : init());
    };
    traverseListeners.add(reread);
    return () => void traverseListeners.delete(reread);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  const set = useCallback(
    (next: T | ((prev: T) => T)) =>
      setValue((prev) => {
        const v = typeof next === "function" ? (next as (p: T) => T)(prev) : next;
        if (v !== prev) writePageState(key, v);
        return v;
      }),
    [key],
  );
  return [value, set];
}

const reducedMotion = () => typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
const scrollToY = (top: number) => window.scrollTo({ top, behavior: "instant" });

/** Mark the element the reader left from, for a moment, so the eye finds it. */
function mark(el: HTMLElement) {
  if (reducedMotion()) return;
  el.removeAttribute("data-returned");
  void el.offsetWidth;
  el.setAttribute("data-returned", "");
  setTimeout(() => el.removeAttribute("data-returned"), 1700);
}

/** Bring the page back to a saved place, and hold it there while the page settles. */
export function restore(saved: Saved) {
  cancelRestore();
  const start = performance.now();
  let lastChange = start;
  let lastHeight = -1;
  let found: HTMLElement | null = null;
  let frame = 0;
  const content = root();
  const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(() => (lastChange = performance.now())) : null;
  ro?.observe(document.documentElement);
  if (content) ro?.observe(content);
  const stop = () => {
    cancelAnimationFrame(frame);
    ro?.disconnect();
    for (const e of INPUTS) window.removeEventListener(e, stop, true);
    if (restoring === stop) restoring = null;
  };
  // The reader taking over ends it at once.
  const INPUTS = ["wheel", "touchstart", "keydown", "pointerdown"] as const;
  for (const e of INPUTS) window.addEventListener(e, stop, { capture: true, passive: true });
  restoring = stop;

  const tick = () => {
    const now = performance.now();
    const height = document.documentElement.scrollHeight;
    if (height !== lastHeight) {
      lastHeight = height;
      lastChange = now;
    }
    const el = saved.anchor ? locate(saved.anchor) : null;
    if (el && el !== found) {
      found = el;
      lastChange = now;
    }
    let aligned = false;
    if (el && saved.anchor) {
      const r = el.getClientRects()[0] ?? el.getBoundingClientRect();
      const delta = r.top - saved.anchor.top;
      if (Math.abs(delta) > 1) scrollToY(window.scrollY + delta);
      const after = (el.getClientRects()[0] ?? el.getBoundingClientRect()).top - saved.anchor.top;
      aligned = Math.abs(after) <= 1 || Math.abs(after - delta) < 0.5; // aligned, or as close as the page allows
    } else if (Math.abs(window.scrollY - saved.y) > 1) {
      scrollToY(saved.y);
    }
    if (restoreDone({ elapsed: now - start, quiet: now - lastChange, found: !!el, aligned })) {
      stop();
      if (el && saved.anchor) {
        const r = el.getBoundingClientRect();
        // Could not be put back exactly (the page is shorter now): centre it instead.
        if (Math.abs(r.top - saved.anchor.top) > 4) el.scrollIntoView({ block: "center", behavior: "instant" });
        if (saved.anchor.clicked) mark(el);
      }
      return;
    }
    frame = requestAnimationFrame(tick);
  };
  frame = requestAnimationFrame(tick);
}

/**
 * A deep link's target: bring the element (the `n`th match of `sel` inside the element with id `scope`)
 * near the top of the reading area, hold it there while the page above it settles (figures load,
 * maths sets), and mark it for a moment. The reader scrolling ends the hold at once, as in `restore`.
 */
export function landOn(scope: string, sel: string, n: number, text = "") {
  const top = Math.round(readingTop() + Math.min(96, window.innerHeight * 0.1));
  restore({ v: 1, y: window.scrollY, anchor: { scope, sel, n, text, top, clicked: true } });
}

export function cancelRestore() {
  restoring?.();
}

/**
 * Called by the router when the hash changes, before the new page renders. Returns true if this entry
 * has a saved place (Back/Forward) and its restore has started; false for a fresh navigation.
 */
export function enterEntry(): boolean {
  clearTimeout(scrollTimer);
  cancelRestore();
  const saved = readSaved(history.state);
  returning = !!saved;
  for (const fn of traverseListeners) fn();
  if (saved) restore(saved);
  return !!saved;
}

let installed = false;
/** Start remembering: set up once, at startup. Restores the place on a reload. */
export function installScrollMemory() {
  if (installed || typeof window === "undefined") return;
  installed = true;
  try {
    history.scrollRestoration = "manual";
  } catch {
    /* ignore */
  }
  // Any click may leave the page (a link, a popover link, a button that navigates): remember first.
  document.addEventListener("click", (e) => saveNow(originOf(e.target as Element | null)), true);
  window.addEventListener("scroll", () => {
    if (restoring) return;
    clearTimeout(scrollTimer);
    const hash = location.hash;
    scrollTimer = setTimeout(() => location.hash === hash && saveNow(), 150);
  }, { passive: true });
  window.addEventListener("pagehide", () => saveNow());
  // A reload (in development the page reloads itself when content is rebuilt) comes back to the same place.
  const saved = readSaved(history.state);
  if (saved) {
    returning = true;
    restore(saved);
  }
}
