import katex from "katex";
import { memo, useLayoutEffect, useRef, useState } from "react";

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

/**
 * A formula in a sentence stays in one piece, so that "F = ma" is never split over two lines. One that is
 * wider than the whole line (a long one, on a phone) would then run off the side of the page, so that one
 * alone is allowed to break at its relations and operators.
 */
function InlineTex({ html }: { html: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    const line = el?.closest<HTMLElement>("p, li, td, th, dd, figcaption, blockquote, div");
    if (!el || !line) return;
    const check = () => {
      el.removeAttribute("data-wraps");
      const room = line.clientWidth - 4;
      if (room > 0 && el.getBoundingClientRect().width > room) el.setAttribute("data-wraps", "");
    };
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, [html]);
  return <span ref={ref} className="math-inline" dangerouslySetInnerHTML={{ __html: html }} />;
}

export const Tex = memo(function Tex({ v, display = false }: { v: string; display?: boolean }) {
  const html = renderTex(v, display);
  return display ? <div className="math-block" dangerouslySetInnerHTML={{ __html: html }} /> : <InlineTex html={html} />;
});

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
