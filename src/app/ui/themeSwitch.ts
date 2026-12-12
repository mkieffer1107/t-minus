/**
 * Switching between the light and dark themes from the sidebar: the new theme spreads from the button
 * as a growing circle (View Transitions API: the new view is clipped to a circle that grows from the
 * button to the farthest corner; the default cross-fade is off, see `html[data-theme-switching]` in
 * base.css). Without the API, or under reduced motion, the theme changes at once.
 */
import { flushSync } from "react-dom";

/** The radius from (x, y) that reaches the farthest corner of a w × h window. */
export function circleRadius(x: number, y: number, w: number, h: number): number {
  return Math.hypot(Math.max(x, w - x), Math.max(y, h - y));
}

type VT = { ready: Promise<void>; finished: Promise<void> };
type DocVT = Document & { startViewTransition?: (cb: () => void | Promise<void>) => VT };

const DURATION = 360;

/** Apply a theme change (`apply` sets it; it may update React state, which is flushed) spreading from (x, y). */
export function spreadTheme(apply: () => void, x: number, y: number) {
  const doc = document as DocVT;
  const reduced = typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!doc.startViewTransition || reduced) {
    apply();
    return;
  }
  const root = document.documentElement;
  root.setAttribute("data-theme-switching", "");
  let t: VT;
  try {
    t = doc.startViewTransition(async () => {
      flushSync(apply);
      // Let canvas figures, which re-read their colours when the theme attribute changes, repaint.
      await new Promise((r) => setTimeout(r, 0));
    });
  } catch {
    root.removeAttribute("data-theme-switching");
    apply();
    return;
  }
  const r = circleRadius(x, y, window.innerWidth, window.innerHeight);
  t.ready
    .then(() => {
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        { duration: DURATION, easing: "cubic-bezier(0.4, 0, 0.2, 1)", pseudoElement: "::view-transition-new(root)" },
      );
    })
    .catch(() => {});
  t.finished.finally(() => root.removeAttribute("data-theme-switching")).catch(() => {});
}
