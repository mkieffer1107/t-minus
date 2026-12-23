import { useEffect, useMemo, useRef, useState } from "react";
import type { SearchItem } from "../../core/types";
import { course, getPart, lessonNumber, loadSearch, partNumber } from "../course";
import { navigate } from "../router";
import { preloadText, searchText, type TextResults } from "../textSearch";
import { Icon } from "./Icon";

/** Names show at once; the text search waits for a pause in typing. */
const TEXT_DEBOUNCE_MS = 140;
const MAX_NAMES = 8;

const GO: { title: string; to: string }[] = [
  { title: "Home", to: "/" },
  { title: "Contents", to: "/contents" },
  { title: "Map", to: "/map" },
  { title: "Review", to: "/review" },
  { title: "Practice", to: "/practice" },
  { title: "Labs", to: "/labs" },
  { title: "Figures", to: "/figures" },
  { title: "Glossary", to: "/glossary" },
  { title: "Progress", to: "/progress" },
  { title: "Settings", to: "/settings" },
];

/** The small pixel label at the left of a row: "4.2", "PART 4", "TERM". */
function numFor(i: SearchItem): string {
  if (i.k === "lesson") return lessonNumber(i.id);
  if (i.k === "part") return `Part ${partNumber(i.id)}`;
  return "Term";
}

function score(item: SearchItem, tokens: string[]): number {
  const title = item.title.toLowerCase();
  const hay = `${title} ${item.sub.toLowerCase()} ${(item.x ?? "").toLowerCase()} ${item.id}`;
  let s = 0;
  for (const t of tokens) {
    if (!hay.includes(t)) return -1;
    if (title.startsWith(t)) s += 6;
    else if (title.includes(` ${t}`)) s += 4;
    else if (title.includes(t)) s += 3;
    else s += 1;
  }
  if (item.k === "lesson") s += 0.5;
  return s - title.length * 0.005;
}

const target = (i: SearchItem) => (i.k === "lesson" ? `/lesson/${i.id}` : i.k === "term" ? `/glossary/${i.id}` : `/part/${i.id}`);

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [items, setItems] = useState<SearchItem[]>([]);
  const [sel, setSel] = useState(0);
  const [text, setText] = useState<TextResults | "error" | null>(null);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const seq = useRef(0);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      } else if (e.key === "/" && !e.defaultPrevented && !/input|textarea|select/i.test((e.target as HTMLElement)?.tagName ?? "") && !(e.target as HTMLElement)?.isContentEditable) {
        e.preventDefault();
        setOpen(true);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("tminus:search", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("tminus:search", onOpen);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    setQ("");
    setSel(0);
    setText(null);
    loadSearch().then(setItems, () => setItems([]));
    setTimeout(() => input.current?.focus(), 0);
  }, [open]);

  const results = useMemo(() => {
    const tokens = q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!tokens.length) return [];
    return items
      .map((i) => ({ i, s: score(i, tokens) }))
      .filter((x) => x.s >= 0)
      .sort((a, b) => b.s - a.s)
      .slice(0, MAX_NAMES)
      .map((x) => x.i);
  }, [q, items]);

  // Full-text search, debounced. Its results replace the previous ones only when they arrive, and
  // results for an unrelated earlier query are never shown.
  useEffect(() => {
    const query = q.trim();
    const n = ++seq.current;
    if (!open || !query) {
      setText(null);
      return;
    }
    preloadText(query);
    const timer = setTimeout(() => {
      searchText(query).then(
        (r) => n === seq.current && setText(r),
        () => n === seq.current && setText("error"),
      );
    }, TEXT_DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [q, open]);

  const query = q.trim().toLowerCase();
  const textReady = text !== null && text !== "error";
  // Typing on from an earlier query keeps its hits on screen until the new ones arrive.
  const textShown = textReady && (text.query.toLowerCase() === query || query.startsWith(text.query.toLowerCase())) ? text : null;
  const textCurrent = textReady && text.query.toLowerCase() === query;

  type Row = { key: string; num: string; title: string; sub: string; to: string; excerpt?: string };
  const names: Row[] = q.trim()
    ? results.map((r) => ({ key: `${r.k}:${r.id}`, num: numFor(r), title: r.title, sub: r.k === "lesson" ? (getPart(course.lessons[r.id]?.part ?? "")?.title ?? r.sub) : r.k === "term" && r.sub !== "term" ? r.sub : "", to: target(r) }))
    : GO.map((g) => ({ key: g.to, num: "", title: g.title, sub: "", to: g.to }));
  // A glossary entry already listed by name is not listed again for its text.
  const named = new Set(names.map((r) => r.to));
  const hits: Row[] = q.trim() && textShown ? textShown.hits.filter((h) => !named.has(h.to)) : [];
  const rows = [...names, ...hits];
  const textDone = textCurrent || text === "error";

  useEffect(() => {
    setSel((s) => Math.min(s, Math.max(0, rows.length - 1)));
  }, [rows.length]);

  useEffect(() => {
    list.current?.querySelector(`[data-i="${sel}"]`)?.scrollIntoView({ block: "nearest" });
  }, [sel]);

  if (!open) return null;
  const go = (to: string) => {
    setOpen(false);
    navigate(to);
  };
  return (
    <div className="modal-scrim" onMouseDown={(e) => e.target === e.currentTarget && setOpen(false)}>
      <div className="palette" role="dialog" aria-label="Search">
        <div className="palette-input">
          <Icon name="search" size={16} />
          <input
            ref={input}
            value={q}
            placeholder="Search lessons, terms and the text"
            aria-label="Search"
            onChange={(e) => {
              setQ(e.target.value);
              setSel(0);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setSel((s) => Math.min(rows.length - 1, s + 1));
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setSel((s) => Math.max(0, s - 1));
              } else if (e.key === "Enter" && rows[sel]) go(rows[sel]!.to);
              else if (e.key === "Escape") setOpen(false);
            }}
          />
          <kbd>esc</kbd>
        </div>
        {!q.trim() && <div className="kicker palette-label">Go to</div>}
        <div className="palette-list" ref={list}>
          {rows.length === 0 && textDone && <div className="palette-empty">Nothing matches “{q.trim()}”.</div>}
          {names.map((r, i) => (
            <button key={r.key} data-i={i} className="palette-row" data-sel={i === sel || undefined} onMouseEnter={() => setSel(i)} onClick={() => go(r.to)}>
              {q.trim() && <span className="palette-num">{r.num}</span>}
              <span className="palette-title">{r.title}</span>
              {r.sub && <span className="palette-sub">{r.sub}</span>}
            </button>
          ))}
          {q.trim() && (hits.length > 0 || (textCurrent && names.length > 0)) && (
            <div className="palette-group" aria-live="polite">
              <span className="kicker">In the text</span>
              {textShown?.corrected && hits.length > 0 && (
                <span className="palette-note">Showing results for <em>{textShown.corrected}</em></span>
              )}
            </div>
          )}
          {q.trim() && textCurrent && hits.length === 0 && names.length > 0 && (
            <div className="palette-quiet">No passages contain “{q.trim()}”.</div>
          )}
          {hits.map((r, j) => {
            const i = names.length + j;
            return (
              <button key={r.key} data-i={i} className="palette-row palette-hit" data-sel={i === sel || undefined} onMouseEnter={() => setSel(i)} onClick={() => go(r.to)}>
                <span className="palette-num">{r.num}</span>
                <span className="palette-hit-body">
                  <span className="palette-hit-head">
                    <span className="palette-title">{r.title}</span>
                    {r.sub && <span className="palette-sub">{r.sub}</span>}
                  </span>
                  {/* Pagefind escapes the text and adds only <mark>. */}
                  <span className="palette-excerpt" dangerouslySetInnerHTML={{ __html: r.excerpt ?? "" }} />
                </span>
              </button>
            );
          })}
        </div>
        <div className="palette-foot">
          <span><kbd>↑</kbd> <kbd>↓</kbd> to move</span>
          <span><kbd>↵</kbd> to open</span>
        </div>
      </div>
    </div>
  );
}
