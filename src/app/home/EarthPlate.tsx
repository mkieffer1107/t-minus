import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Icon } from "../ui/Icon";
import { loadDrawing, pickCraft, pickTreatment, type Craft, type Placement } from "./craft";
import { useEffectiveTheme, type Theme } from "../ui/primitives";
import type { EarthScene, Palette } from "./earth/scene";
import { limbLine } from "./earth/shot";

/** The page and ink of the Home picture in each theme; home.css has the same four colours. */
const PALETTE: Record<Theme, Palette> = {
  paper: { paper: [0xf7 / 255, 0xf5 / 255, 0xf0 / 255], ink: [0x1c / 255, 0x1b / 255, 0x18 / 255], night: false },
  night: { paper: [0x0e / 255, 0x0f / 255, 0x10 / 255], ink: [0xe9 / 255, 0xe6 / 255, 0xdf / 255], night: true },
};

const STILL = "(prefers-reduced-motion: reduce)";

/** Development only: ?earth=ink (no WebGL); ?name=straight (the name set straight). */
function devParam(name: string): string | null {
  if (!import.meta.env.DEV || typeof location === "undefined") return null;
  return new URLSearchParams(location.search).get(name);
}

function useWindowSize(): [number, number] {
  const [size, setSize] = useState<[number, number]>(() => (typeof window === "undefined" ? [1440, 900] : [window.innerWidth, window.innerHeight]));
  useEffect(() => {
    const on = () => setSize([window.innerWidth, window.innerHeight]);
    window.addEventListener("resize", on);
    // The window may have changed size between the first render and now.
    on();
    return () => window.removeEventListener("resize", on);
  }, []);
  return size;
}

/**
 * Home: the whole window is the picture. The Earth from low orbit (WebGL, a separate chunk loaded after
 * the page has painted), one spacecraft drawn in ink over it, the name set along the Earth's limb, and
 * the way in (`actions`). Without WebGL the Earth is drawn plainly in SVG.
 */
export function EarthStage({ actions }: { actions: ReactNode }) {
  const picture = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<EarthScene | null>(null);
  const [mode, setMode] = useState<"pending" | "gl" | "ink">("pending");
  const [reduced, setReduced] = useState(() => typeof window !== "undefined" && window.matchMedia(STILL).matches);
  const [w, h] = useWindowSize();
  // One craft per visit, kept while the page is open.
  const craft = useMemo(pickCraft, []);
  const theme = useEffectiveTheme();
  // The craft is drawn in the same ink as the Earth: dark lines on paper, or light lines on the dark page.
  const forced = useMemo(() => (devParam("treatment") ? pickTreatment() : null), []);
  const treatment = forced ?? (theme === "night" ? "engraving" : "paper");
  useEffect(() => {
    scene.current?.setPalette(PALETTE[theme]);
  }, [theme, mode]);

  useEffect(() => {
    // "Hold still" is gone; forget the choice it stored.
    try {
      localStorage.removeItem("tminus.earth.still");
    } catch {
      /* ignore */
    }
    const q = window.matchMedia(STILL);
    const on = () => setReduced(q.matches);
    q.addEventListener("change", on);
    return () => q.removeEventListener("change", on);
  }, []);

  useEffect(() => {
    let cancelled = false;
    let made: EarthScene | null = null;
    // After first paint: the next frame, then a macrotask.
    const raf = requestAnimationFrame(() => {
      setTimeout(async () => {
        if (cancelled || !canvas.current || !picture.current) return;
        const dev = devParam("earth");
        if (dev === "ink") {
          setMode("ink");
          return;
        }
        try {
          const { createEarthScene } = await import("./earth/scene");
          if (cancelled || !canvas.current || !picture.current) return;
          made = createEarthScene(canvas.current, {
            target: picture.current,
            reduced: window.matchMedia(STILL).matches,
            palette: PALETTE[document.documentElement.dataset.theme === "night" ? "night" : "paper"],
            // Development only: ?at=lat,lon fixes the starting view, for comparing screenshots.
            start: (() => {
              const at = devParam("at")?.split(",").map(Number);
              return at && at.length === 2 && at.every(Number.isFinite) ? { lat: at[0]!, lon: at[1]! } : undefined;
            })(),
            onLost: () => {
              made?.dispose();
              scene.current = null;
              if (!cancelled) setMode("ink");
            },
          });
          if (!made) {
            setMode("ink");
            return;
          }
          scene.current = made;
          if (import.meta.env.DEV) (window as unknown as { __earth?: EarthScene }).__earth = made;
          setMode("gl");
        } catch (e) {
          console.warn("Earth picture:", e);
          if (!cancelled) setMode("ink");
        }
      }, 0);
    });
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      made?.dispose();
      scene.current = null;
    };
  }, []);

  useEffect(() => scene.current?.setReduced(reduced), [reduced, mode]);

  const limb = useMemo(() => limbLine(w, h, 32).filter(([, y]) => Number.isFinite(y)), [w, h]);

  const alt = `The Earth seen from low orbit, its curved edge and thin blue line of air across the picture, with ${craft.caption.replace(/^The /, "the ").replace(/\.$/, "")} drawn in ink in the foreground.${mode === "gl" ? " Drag the globe, or use the arrow keys, to turn it." : ""}`;

  const openMenu = () => window.dispatchEvent(new CustomEvent("tminus:menu"));

  return (
    <div className="stage" data-mode={mode}>
      <div ref={picture} className="stage-picture" tabIndex={mode === "gl" ? 0 : -1} role="img" aria-label={alt}>
        {mode !== "ink" && <canvas ref={canvas} className="stage-canvas" aria-hidden="true" />}
        {mode === "ink" && <PlainEarth w={w} h={h} limb={limb} />}
      </div>
      <CraftDrawing craft={craft} treatment={treatment} w={w} h={h} />
      <h1 className="sr-only">T-MINUS</h1>
      {/* Keyed on the window size: a browser can keep painting the lettering at its old size after only the font size changes. */}
      <Name key={`${w}x${h}`} w={w} h={h} limb={limb} straight={devParam("name") === "straight"} still={reduced} />
      <button type="button" className="stage-menu" onClick={openMenu} aria-label="Menu">
        <Icon name="menu" size={18} />
      </button>
      <p className="stage-credit">
        <span>{craft.caption}</span>
      </p>
      <nav className="stage-actions" aria-label="Start">
        {actions}
      </nav>
    </div>
  );
}

/** The spacecraft: its SVG inlined, so that the treatment's colours reach its classes. */
function CraftDrawing({ craft, treatment, w, h }: { craft: Craft; treatment: string; w: number; h: number }) {
  const [svg, setSvg] = useState<string | null>(null);
  useEffect(() => {
    let live = true;
    void loadDrawing(craft.id).then((s) => live && setSvg(s));
    return () => {
      live = false;
    };
  }, [craft.id]);
  const ratio = useMemo(() => {
    const m = svg && /viewBox\s*=\s*"([^"]+)"/.exec(svg);
    const v = m ? m[1]!.trim().split(/[\s,]+/).map(Number) : [];
    return v.length === 4 && v[3]! > 0 ? v[2]! / v[3]! : 2;
  }, [svg]);
  if (!svg) return null;
  const p: Placement = w >= h * 1.15 ? craft.wide : craft.tall;
  const width = Math.min(p.w * w, p.h * h * ratio);
  return (
    <div
      className="home-craft"
      data-treatment={treatment}
      aria-hidden="true"
      style={{ width: `${width}px`, left: `${p.x * w - width / 2}px`, top: `${p.y * h - width / ratio / 2}px`, transform: p.rot ? `rotate(${p.rot}deg)` : undefined }}
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}

/** The name, flat, in the pixel face, on an arc just above the Earth's limb (or straight, to compare). */
function Name({ w, h, limb, straight, still }: { w: number; h: number; limb: [number, number][]; straight: boolean; still: boolean }) {
  if (limb.length < 2) return null;
  const tall = w < h * 1.15;
  // In a short window the limb is steep where there is room for the word: set it smaller and straight.
  const short = !tall && h < 480;
  if (short) straight = true;
  const size = short ? Math.max(24, Math.min(w * 0.06, h * 0.085)) : Math.max(30, Math.min(w * (tall ? 0.13 : 0.068), h * 0.105, 112));
  const gap = size * 0.55;
  // Centre the word over the crest of the limb, as lettering sits round a globe in an atlas; on a short
  // window keep it clear of the credit in the top right corner (about 22rem wide, three lines).
  let crest = limb[0]!;
  for (const p of limb) if (p[1] < crest[1]) crest = p;
  let cx = tall ? w * 0.5 : Math.max(w * 0.3, Math.min(w * 0.68, crest[0]));
  const wordW = size * 4.8;
  const creditW = Math.min(352, w - 70);
  if (!tall && crest[1] - gap - size < 70) cx = Math.min(cx, w - creditW - 24 - wordW / 2);
  cx = Math.max(cx, wordW / 2 + 12);
  // The limb's height at cx, by interpolation.
  let ly = limb[0]![1];
  for (let i = 0; i < limb.length - 1; i++) {
    const [x0, y0] = limb[i]!, [x1, y1] = limb[i + 1]!;
    if (cx >= x0 && cx <= x1) ly = y0 + ((y1 - y0) * (cx - x0)) / (x1 - x0 || 1);
  }
  // Keep the word clear of the menu button and the credit at the top (about 56 px).
  const baseline = Math.max(ly - gap, 56 + size * 0.75);
  if (straight) {
    return (
      <svg className="stage-name-svg" viewBox={`0 0 ${w} ${h}`} aria-hidden="true">
        <text x={cx} y={baseline} textAnchor="middle" style={{ fontSize: size }}>
          T-MINUS
        </text>
      </svg>
    );
  }
  // The baseline: the limb, raised by the gap; the text's centre sits over cx. The line runs on past both
  // edges of the window, so that lettering leaving the picture slides out of it whole.
  const over = Math.min(0.7, wordW / w);
  const pts = limbLine(w, h, 48, over).filter(([, y]) => Number.isFinite(y)).map(([x, y]) => [x, y - gap] as const);
  const d = "M" + pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L");
  /** Distance along the baseline to the point above x. */
  const alongTo = (x: number) => {
    let s = 0;
    for (let i = 0; i < pts.length - 1; i++) {
      const [x0, y0] = pts[i]!, [x1, y1] = pts[i + 1]!;
      const seg = Math.hypot(x1 - x0, y1 - y0);
      if (x >= x1) s += seg;
      else if (x > x0) s += seg * ((x - x0) / (x1 - x0));
    }
    return s;
  };
  const along = alongTo(cx);
  // The name goes slowly round the limb, as if in orbit: out at one edge of the window while its twin comes
  // in at the other, one window's width behind. Only where the window is wide enough to hold the word a few
  // times over (on a phone the word nearly fills the width, and would be cut by an edge most of the time).
  const lap = alongTo(w) - alongTo(0);
  const orbit = !still && lap > wordW * 2.6;
  const dur = `${(lap / 9).toFixed(1)}s`; // nine pixels a second
  return (
    <svg className="stage-name-svg" viewBox={`0 0 ${w} ${h}`} aria-hidden="true">
      <path id="stage-name-arc" d={d} fill="none" />
      <text style={{ fontSize: size }}>
        <textPath href="#stage-name-arc" startOffset={along} textAnchor="middle">
          T-MINUS
          {orbit && <animate attributeName="startOffset" from={along} to={along + lap} dur={dur} repeatCount="indefinite" />}
        </textPath>
      </text>
      {orbit && (
        <text style={{ fontSize: size }}>
          <textPath href="#stage-name-arc" startOffset={along - lap} textAnchor="middle">
            T-MINUS
            <animate attributeName="startOffset" from={along - lap} to={along} dur={dur} repeatCount="indefinite" />
          </textPath>
        </text>
      )}
    </svg>
  );
}

/** Without WebGL: the Earth as a plain dark shape under the same limb, with the thin line of air. */
function PlainEarth({ w, h, limb }: { w: number; h: number; limb: [number, number][] }) {
  if (limb.length < 2) return null;
  const line = limb.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L");
  return (
    <svg className="stage-plain" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" aria-hidden="true">
      <path d={`M${line}`} fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
