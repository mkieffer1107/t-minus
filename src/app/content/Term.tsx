import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import type { TermShort } from "../../core/types";
import { course } from "../course";
import { href } from "../router";
import { Blocks } from "./Blocks";
import { hasEquation } from "./sentence";
import { Aliases, FormulaLine } from "./Tex";

const KIND_LABEL: Record<string, string> = {
  term: "Term", law: "Law", theorem: "Theorem", equation: "Equation", unit: "Unit", method: "Method", device: "Device",
};

export const capitalize = (s: string) => (s ? s[0]!.toUpperCase() + s.slice(1) : s);

/**
 * A glossary term in running text. Hover (or focus, or tap) shows a short
 * definition; the popover links through to the full glossary entry.
 */
export function Term({ entry, children, currentLesson, holdFormula }: { entry: TermShort; children?: ReactNode; currentLesson?: string; holdFormula?: boolean }) {
  const anchor = useRef<HTMLSpanElement>(null);
  const pop = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [pos, setPos] = useState<{ left: number; top: number; above: boolean } | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  // What pressed the term last: a mouse click pins the popover that hovering opened; a tap opens and closes it.
  const pointer = useRef({ type: "mouse", shown: false });
  // Ties the popover (portalled to <body>) to its term: Back returns to the term whose link was followed.
  const popId = `term-pop${useId()}`;

  const schedule = useCallback((next: boolean, delay: number) => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(next), delay);
  }, []);
  useEffect(() => () => void (timer.current && clearTimeout(timer.current)), []);

  const shown = open || pinned;

  useLayoutEffect(() => {
    if (!shown || !anchor.current) return;
    const place = () => {
      const a = anchor.current!.getBoundingClientRect();
      // The popover's own width (prose.css), so that it is centred under the term and kept 12 px inside the window.
      const w = pop.current?.offsetWidth || Math.min(360, window.innerWidth - 24);
      const h = pop.current?.offsetHeight ?? 160;
      const above = a.bottom + h + 16 > window.innerHeight && a.top - h - 12 > 0;
      setPos({
        left: Math.max(12, Math.min(window.innerWidth - w - 12, a.left + a.width / 2 - w / 2)),
        top: above ? a.top - h - 10 : a.bottom + 8,
        above,
      });
    };
    place();
    // Re-place once the popover has measured itself, and keep it attached while scrolling.
    const raf = requestAnimationFrame(place);
    window.addEventListener("scroll", place, true);
    window.addEventListener("resize", place);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", place, true);
      window.removeEventListener("resize", place);
    };
  }, [shown]);

  useEffect(() => {
    if (!pinned) return;
    const onDown = (e: PointerEvent) => {
      const t = e.target as Node;
      if (!anchor.current?.contains(t) && !pop.current?.contains(t)) {
        setPinned(false);
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPinned(false);
        setOpen(false);
      }
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [pinned]);

  const held = holdFormula && (!!entry.formula || hasEquation(entry.short));
  const intro = entry.lesson && entry.lesson !== currentLesson ? course.lessons[entry.lesson] : undefined;

  return (
    <>
      <span
        ref={anchor}
        className="term"
        data-open={shown || undefined}
        tabIndex={0}
        role="button"
        aria-expanded={shown}
        aria-controls={shown ? popId : undefined}
        onPointerEnter={(e) => e.pointerType === "mouse" && schedule(true, 160)}
        onPointerLeave={(e) => e.pointerType === "mouse" && schedule(false, 220)}
        onFocus={() => schedule(true, 0)}
        onBlur={() => !pinned && schedule(false, 150)}
        onPointerDown={(e) => (pointer.current = { type: e.pointerType, shown })}
        onClick={() => {
          // A tap focuses the term, which opens the popover too: a second tap on it has to close both.
          if (pointer.current.type !== "mouse" && pointer.current.shown) {
            if (timer.current) clearTimeout(timer.current);
            setPinned(false);
            setOpen(false);
          } else setPinned((p) => !p);
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setPinned((p) => !p);
          }
        }}
      >
        {children ?? entry.term}
      </span>
      {shown &&
        createPortal(
          <div
            ref={pop}
            id={popId}
            className="term-pop"
            data-above={pos?.above || undefined}
            style={{ left: pos?.left ?? -9999, top: pos?.top ?? -9999, visibility: pos ? "visible" : "hidden" }}
            role="tooltip"
            onPointerEnter={() => schedule(true, 0)}
            onPointerLeave={(e) => e.pointerType === "mouse" && !pinned && schedule(false, 220)}
          >
            <div className="term-pop-head">
              <span className="term-pop-name">{capitalize(entry.term)}</span>
              <span className="term-pop-kind">{KIND_LABEL[entry.kind] ?? entry.kind}</span>
            </div>
            {entry.aka?.length ? <div className="term-pop-aka">also: <Aliases aka={entry.aka} /></div> : null}
            {held ? (
              <p className="term-pop-held">This lesson works it out. The card fills in once you've read it.</p>
            ) : (
              <>
                {entry.formula ? <FormulaLine v={entry.formula} className="term-pop-formula" /> : null}
                <div className="term-pop-body prose-compact">
                  <Blocks blocks={entry.short} />
                </div>
              </>
            )}
            <div className="term-pop-foot">
              {intro ? (
                <a href={href(`/lesson/${intro.id}`)} className="term-pop-intro">
                  Taught in: {intro.title}
                </a>
              ) : (
                <span />
              )}
              <a href={href(`/glossary/${entry.id}`)} className="term-pop-more">
                Full entry
              </a>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
