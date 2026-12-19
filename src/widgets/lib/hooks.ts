import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

/** A layout effect in the browser (it runs before the first paint), a plain effect on the server. */
export const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/** Observe an element's content box. Returns a sensible default during SSR/tests. */
export function useElementSize<T extends HTMLElement = HTMLDivElement>(fallback = { width: 680, height: 320 }) {
  const ref = useRef<T | null>(null);
  const [size, setSize] = useState(fallback);
  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const measure = () => {
      const r = el.getBoundingClientRect();
      if (r.width > 0) setSize((s) => (Math.abs(s.width - r.width) < 0.5 && Math.abs(s.height - r.height) < 0.5 ? s : { width: r.width, height: r.height }));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, size] as const;
}

/**
 * Call `cb(dtSeconds, tSeconds)` every animation frame while `running`.
 * dt is clamped so a background tab does not produce a giant step.
 */
export function useAnimationFrame(cb: (dt: number, t: number) => void, running = true) {
  const cbRef = useRef(cb);
  cbRef.current = cb;
  useEffect(() => {
    if (!running) return;
    let raf = 0;
    let last = performance.now();
    const start = last;
    const tick = (now: number) => {
      // The first frame's timestamp can be slightly earlier than `last`: never step backwards in time.
      const dt = Math.max(0, Math.min(0.05, (now - last) / 1000));
      last = now;
      cbRef.current(dt, Math.max(0, (now - start) / 1000));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [running]);
}

export interface Playback {
  /** Simulation time in seconds. */
  t: number;
  playing: boolean;
  play(): void;
  pause(): void;
  toggle(): void;
  /** Back to t = 0 (keeps playing state unless `stop`). */
  reset(stop?: boolean): void;
  setT(t: number): void;
  /**
   * Whether the figure is on screen; `PlayControls` reports it. The clock does not tick while the figure is
   * scrolled out of view (`playing` stays as it was), so a looping animation left running costs nothing there.
   */
  setVisible?(visible: boolean): void;
}

/**
 * A clock for animated figures: play / pause / reset, optional looping and speed.
 * Figures should be a pure function of `t` wherever possible.
 */
export function usePlayback(opts: { duration?: number; loop?: boolean; speed?: number; autoplay?: boolean } = {}): Playback {
  const { duration, loop = false, speed = 1, autoplay = false } = opts;
  const [t, setT] = useState(0);
  const [playing, setPlaying] = useState(autoplay);
  const [visible, setVisible] = useState(true);
  useAnimationFrame((dt) => {
    setT((prev) => {
      let next = prev + dt * speed;
      if (duration !== undefined && next >= duration) {
        if (loop) next = next % duration;
        else {
          next = duration;
          setPlaying(false);
        }
      }
      return next;
    });
  }, playing && visible);
  const play = useCallback(() => {
    setT((prev) => (duration !== undefined && prev >= duration ? 0 : prev));
    setPlaying(true);
  }, [duration]);
  const pause = useCallback(() => setPlaying(false), []);
  const toggle = useCallback(() => (playing ? pause() : play()), [playing, play, pause]);
  const reset = useCallback((stop = true) => {
    setT(0);
    if (stop) setPlaying(false);
  }, []);
  return { t, playing, play, pause, toggle, reset, setT, setVisible };
}

/** Resolved theme colours for <canvas> drawing (SVG can use the CSS variables directly). */
export interface ThemeColors {
  fg: string;
  muted: string;
  faint: string;
  grid: string;
  bg: string;
  surface: string;
  accent: string;
  accent2: string;
  good: string;
  warn: string;
  bad: string;
  series: string[];
}

// The light ("paper") theme, used before the document's styles can be read (tests, first render).
const FALLBACK: ThemeColors = {
  fg: "#1c1b18", muted: "#4b4944", faint: "#85827a", grid: "rgba(28,27,24,0.1)", bg: "#f7f5f0",
  surface: "#f7f5f0", accent: "#d4480c", accent2: "#0a72b0", good: "#1d7a4f", warn: "#946200", bad: "#c2203f",
  series: ["#d4480c", "#0a72b0", "#1d8f5b", "#a96d0a", "#6a4bd0", "#c2255c"],
};

function readTheme(): ThemeColors {
  if (typeof document === "undefined") return FALLBACK;
  const cs = getComputedStyle(document.documentElement);
  const v = (name: string, fb: string) => cs.getPropertyValue(name).trim() || fb;
  return {
    fg: v("--text", FALLBACK.fg),
    muted: v("--text-2", FALLBACK.muted),
    faint: v("--text-3", FALLBACK.faint),
    grid: v("--w-grid", FALLBACK.grid),
    bg: v("--bg", FALLBACK.bg),
    // A figure sits on the page colour, and its "accent" is the first series colour, not the UI's
    // link colour (see DESIGN.md, Figures). Canvas figures read these, so they match the SVG ones.
    surface: v("--bg", FALLBACK.surface),
    accent: v("--w-1", FALLBACK.accent),
    accent2: v("--w-2", FALLBACK.accent2),
    good: v("--good", FALLBACK.good),
    warn: v("--warn", FALLBACK.warn),
    bad: v("--bad", FALLBACK.bad),
    series: [1, 2, 3, 4, 5, 6].map((i) => v(`--w-${i}`, FALLBACK.series[i - 1]!)),
  };
}

/** Theme colours as concrete strings; re-reads when the app theme changes. */
export function useThemeColors(): ThemeColors {
  // Read at once, so a canvas never paints a frame in the wrong theme.
  const [colors, setColors] = useState<ThemeColors>(readTheme);
  useEffect(() => {
    setColors(readTheme());
    const obs = new MutationObserver(() => setColors(readTheme()));
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => obs.disconnect();
  }, []);
  return colors;
}

export interface CanvasFrame {
  ctx: CanvasRenderingContext2D;
  /** CSS pixels. */
  width: number;
  height: number;
  colors: ThemeColors;
}

/**
 * A <canvas> that stays crisp on high-DPI screens and redraws when `deps`,
 * its size, or the theme change. `draw` receives CSS-pixel dimensions.
 *
 *   const canvas = useCanvas(({ ctx, width, height, colors }) => { … }, [t, params]);
 *   return <canvas ref={canvas.ref} style={{ width: "100%", height: 320 }} />;
 */
export function useCanvas(draw: (frame: CanvasFrame) => void, deps: unknown[]) {
  const ref = useRef<HTMLCanvasElement | null>(null);
  const colors = useThemeColors();
  const [size, setSize] = useState({ width: 0, height: 0 });
  const drawRef = useRef(draw);
  drawRef.current = draw;

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => {
      const r = el.getBoundingClientRect();
      setSize((s) => (s.width === r.width && s.height === r.height ? s : { width: r.width, height: r.height }));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || !size.width || !size.height) return;
    const dpr = Math.min(2.5, window.devicePixelRatio || 1);
    const w = Math.round(size.width * dpr);
    const h = Math.round(size.height * dpr);
    if (el.width !== w || el.height !== h) {
      el.width = w;
      el.height = h;
    }
    const ctx = el.getContext("2d");
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, size.width, size.height);
    drawRef.current({ ctx, width: size.width, height: size.height, colors });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [size, colors, ...deps]);

  return { ref, size };
}

/** Pointer drag inside an SVG, in viewBox coordinates. */
export function useSvgDrag(onDrag: (p: { x: number; y: number }, phase: "start" | "move" | "end") => void) {
  const cb = useRef(onDrag);
  cb.current = onDrag;
  return useCallback((e: React.PointerEvent<SVGElement>) => {
    const svg = (e.currentTarget.ownerSVGElement ?? e.currentTarget) as SVGSVGElement;
    const toLocal = (ev: { clientX: number; clientY: number }) => {
      const ctm = svg.getScreenCTM();
      if (!ctm) return { x: 0, y: 0 };
      const pt = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(ctm.inverse());
      return { x: pt.x, y: pt.y };
    };
    e.preventDefault();
    (e.target as Element).setPointerCapture?.(e.pointerId);
    cb.current(toLocal(e), "start");
    const move = (ev: PointerEvent) => cb.current(toLocal(ev), "move");
    const up = (ev: PointerEvent) => {
      cb.current(toLocal(ev), "end");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
  }, []);
}
