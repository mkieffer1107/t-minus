/**
 * Figures (#/figures): every drawing and interactive figure in the book, in reading order, grouped by
 * part and lesson. A card opens the lesson on its figure (#/lesson/<id>?fig=<ord>).
 *
 * The page holds 488 figures, so it only draws what is near the window: the index (figures.json) is
 * metadata, a part's drawings are fetched when the page first comes near the part, and a card mounts its
 * drawing or its live interactive figure only while it is within about a screen of the window, and
 * unmounts it again further away. A card keeps its size meanwhile (a drawing's viewBox gives its shape,
 * an interactive figure's last measured height is remembered), so nothing jumps.
 */
import { useEffect, useMemo, useRef, useState, type CSSProperties, type RefObject } from "react";
import { figureNumber } from "../../core/figures";
import type { FigureEntry, PartMeta } from "../../core/types";
import { ContentProvider, Inlines, WidgetHost, type ContentCtx } from "../content/Blocks";
import { course, getPart, lessonNumber, loadFigureBundle, partNumber, peekFigureBundle, sectionLabel, useFigures } from "../course";
import { Link, navigate, useRoute } from "../router";
import { Icon } from "../ui/Icon";
import { Empty, Spinner } from "../ui/primitives";

type Kind = "all" | "drawing" | "interactive";
const KINDS: { id: Kind; label: string }[] = [
  { id: "all", label: "Both" },
  { id: "drawing", label: "Drawings" },
  { id: "interactive", label: "Interactive" },
];

/** Plain text of a figure for the filter: caption or title, lesson number and title. */
function haystack(f: FigureEntry): string {
  const words: string[] = [];
  const walk = (nodes: NonNullable<FigureEntry["caption"]>) => {
    for (const n of nodes) {
      if (n.t === "text" || n.t === "code" || n.t === "math") words.push(n.v);
      else if (n.t !== "br") walk(n.c);
    }
  };
  if (f.caption) walk(f.caption);
  if (f.title) words.push(f.title);
  if (f.label) words.push(f.label);
  words.push(course.lessons[f.lesson]?.title ?? "", lessonNumber(f.lesson));
  return words.join(" ").toLowerCase();
}

const QUIET: ContentCtx = { terms: {}, termMode: "plain" };

export function FiguresPage() {
  const route = useRoute();
  const index = useFigures();
  const part = route.query.get("part") ?? "all";
  const kindParam = route.query.get("kind");
  const kind: Kind = kindParam === "drawing" || kindParam === "interactive" ? kindParam : "all";
  const qUrl = route.query.get("q") ?? "";

  // The filter lives in the address, so Back returns to the same view. Typing is debounced into it.
  const [q, setQ] = useState(qUrl);
  const typed = useRef(qUrl);
  useEffect(() => {
    if (qUrl !== typed.current) {
      typed.current = qUrl;
      setQ(qUrl);
    }
  }, [qUrl]);
  const top = useRef<HTMLDivElement>(null);
  const setParams = (patch: Record<string, string>) => {
    const next = new URLSearchParams(route.query);
    for (const [k, v] of Object.entries(patch)) {
      if (!v || v === "all") next.delete(k);
      else next.set(k, v);
    }
    const qs = next.toString();
    navigate(`/figures${qs ? `?${qs}` : ""}`, { replace: true });
    // A new filter starts at the top of the list, with the filters still in view.
    const el = top.current;
    if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ block: "start", behavior: "instant" });
  };
  useEffect(() => {
    if (q === qUrl) return;
    const t = setTimeout(() => {
      typed.current = q;
      setParams({ q: q.trim() ? q : "" });
    }, 250);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q]);

  const all = index.status === "ready" ? index.data.figures : [];
  const hay = useMemo(() => new Map(all.map((f) => [f, haystack(f)])), [all]);
  const needle = qUrl.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const matching = all.filter((f) => (kind === "all" || f.kind === kind) && needle.every((w) => hay.get(f)!.includes(w)));
  const shown = matching.filter((f) => part === "all" || course.lessons[f.lesson]?.part === part);

  // Group by part, then lesson, in the book's order (the index is already in that order).
  const groups = useMemo(() => {
    const out: { part: PartMeta; lessons: { id: string; figures: FigureEntry[] }[] }[] = [];
    for (const f of shown) {
      const p = getPart(course.lessons[f.lesson]?.part ?? "");
      if (!p) continue;
      let g = out[out.length - 1];
      if (!g || g.part.id !== p.id) out.push((g = { part: p, lessons: [] }));
      let l = g.lessons[g.lessons.length - 1];
      if (!l || l.id !== f.lesson) g.lessons.push((l = { id: f.lesson, figures: [] }));
      l.figures.push(f);
    }
    return out;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [all, part, kind, qUrl]);

  const perPart = useMemo(() => {
    const m = new Map<string, number>();
    for (const f of matching) {
      const p = course.lessons[f.lesson]?.part ?? "";
      m.set(p, (m.get(p) ?? 0) + 1);
    }
    return m;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [all, kind, qUrl]);

  if (index.status === "loading") return <Spinner label="Loading the figures" />;
  if (index.status === "error") return <div className="page"><Empty title="Could not load the figures" icon="alert">{index.error}</Empty></div>;

  const drawings = all.filter((f) => f.kind === "drawing").length;
  return (
    <ContentProvider value={QUIET}>
      <div className="page figures-page">
        <header className="page-head">
          <h1>Figures</h1>
          <p>
            Every drawing and interactive figure in the book, in reading order: {drawings} drawings and {all.length - drawings} interactive figures.
            Open one to read it in its lesson.
          </p>
        </header>

        <div className="fig-top" ref={top} />
        <div className="fig-tools">
          <nav className="fig-parts" aria-label="Part">
            <button data-active={part === "all" || undefined} aria-pressed={part === "all"} onClick={() => setParams({ part: "all" })}>
              All <span className="num">{matching.length}</span>
            </button>
            {course.parts.map((p) => {
              const n = perPart.get(p.id) ?? 0;
              return (
                <button
                  key={p.id}
                  data-active={part === p.id || undefined}
                  aria-pressed={part === p.id}
                  disabled={n === 0 && part !== p.id}
                  title={`Part ${partNumber(p.id)}: ${p.title}`}
                  onClick={() => setParams({ part: p.id })}
                >
                  {p.short} <span className="num">{n}</span>
                </button>
              );
            })}
          </nav>
          <div className="fig-tools-row">
            <div className="seg seg-sm" role="group" aria-label="Kind of figure">
              {KINDS.map((k) => (
                <button key={k.id} data-active={kind === k.id || undefined} aria-pressed={kind === k.id} onClick={() => setParams({ kind: k.id })}>
                  {k.label}
                </button>
              ))}
            </div>
            <label className="fig-search">
              <Icon name="search" size={14} />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Find in captions and lesson titles" aria-label="Find in captions and lesson titles" />
              {q && <button className="fig-clear" onClick={() => setQ("")} aria-label="Clear"><Icon name="x" size={13} /></button>}
            </label>
          </div>
        </div>

        {shown.length === 0 && (
          <p className="fig-none">
            No figures match{qUrl.trim() ? ` “${qUrl.trim()}”` : ""}{part !== "all" ? ` in ${getPart(part)?.title ?? "this part"}` : ""}.
          </p>
        )}

        {groups.map((g) => (
          <section key={g.part.id} id={`fig-${g.part.id}`} className="fig-part">
            <header className="fig-part-head">
              <span className="kicker">Part {partNumber(g.part.id)}</span>
              <h2>{g.part.title}</h2>
            </header>
            {g.lessons.map((l) => (
              <section key={l.id} id={`fig-l-${l.id}`} className="fig-lesson">
                <h3 className="fig-lesson-head">
                  <span className="fig-lesson-num">{lessonNumber(l.id)}</span>
                  <Link to={`/lesson/${l.id}`} className="fig-lesson-title">{course.lessons[l.id]?.title ?? l.id}</Link>
                </h3>
                <div className="fig-grid">
                  {l.figures.map((f) => <FigureCard key={f.ord} f={f} part={g.part.id} />)}
                </div>
              </section>
            ))}
          </section>
        ))}
      </div>
    </ContentProvider>
  );
}

// ───────────────────────────── near the window ─────────────────────────────

/**
 * Whether an element is near the window: true within `enter` of it, false again only beyond `leave`
 * (a wider margin, so a card at the edge does not mount and unmount as the reader scrolls back and forth).
 */
function useNear(ref: RefObject<Element | null>, enter = "700px 0px", leave = "1800px 0px"): boolean {
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setNear(true);
      return;
    }
    const inner = new IntersectionObserver((es) => es.some((e) => e.isIntersecting) && setNear(true), { rootMargin: enter });
    const outer = new IntersectionObserver((es) => es.every((e) => !e.isIntersecting) && setNear(false), { rootMargin: leave });
    inner.observe(el);
    outer.observe(el);
    return () => {
      inner.disconnect();
      outer.disconnect();
    };
  }, [ref, enter, leave]);
  return near;
}

/** Last measured height of each interactive card's figure, so a card unmounted far away keeps its size. */
const liveHeights = new Map<string, number>();
const ESTIMATE = 460;

// ───────────────────────────── cards ─────────────────────────────

function FigureCard({ f, part }: { f: FigureEntry; part: string }) {
  const num = f.n !== null ? figureNumber(lessonNumber(f.lesson), f.n) : null;
  const to = `/lesson/${f.lesson}?fig=${f.ord}`;
  const where = sectionLabel(f.lesson, f.section);
  if (f.kind === "interactive") return <LiveCard f={f} num={num} to={to} where={where} />;
  return (
    <Link to={to} className="fig-card" data-kind="drawing" aria-label={`${num ? `Figure ${num}` : "Figure"}, open in the lesson`}>
      <Drawing f={f} part={part} />
      <div className="fig-text">
        <p className="fig-cap">
          {num && <span className="fig-num">Fig {num}</span>}
          {f.caption ? <Inlines nodes={f.caption} /> : null}
        </p>
        {where && <p className="fig-where">{where}</p>}
      </div>
    </Link>
  );
}

function Drawing({ f, part }: { f: FigureEntry; part: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const near = useNear(ref);
  const [bundle, setBundle] = useState(() => peekFigureBundle(part));
  useEffect(() => {
    if (!near || bundle) return;
    let live = true;
    loadFigureBundle(part).then((b) => live && setBundle(b), () => {});
    return () => {
      live = false;
    };
  }, [near, bundle, part]);
  const svg = near && f.key ? bundle?.svg[f.key] : undefined;
  const alt = bundle?.alt[`${f.lesson}/${f.ord}`];
  const style = { "--ar": f.ar ?? 1.6 } as CSSProperties;
  return (
    <div className="fig-plate">
      <div className="fig-shape" ref={ref} style={style}>
        {svg ? (
          <div className="figure-svg" role="img" aria-label={alt} dangerouslySetInnerHTML={{ __html: svg }} />
        ) : f.src && near ? (
          <img src={`${import.meta.env.BASE_URL}${f.src}`} alt={alt ?? ""} loading="lazy" />
        ) : null}
      </div>
    </div>
  );
}

function LiveCard({ f, num, to, where }: { f: FigureEntry; num: string | null; to: string; where: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const near = useNear(ref);
  const id = `${f.lesson}/${f.ord}`;
  // Remember the live figure's height, and hold it while the figure is unmounted.
  useEffect(() => {
    const el = ref.current;
    if (!el || !near || typeof ResizeObserver === "undefined") return;
    const host = el.querySelector(".widget-host");
    if (!host) return;
    const ro = new ResizeObserver(() => {
      const h = host.getBoundingClientRect().height;
      // Not the skeleton's height while the figure's code loads.
      if (h > 0 && !host.querySelector(".widget-skeleton")) liveHeights.set(id, h);
    });
    ro.observe(host);
    return () => ro.disconnect();
  }, [near, id]);
  const label = f.label ?? (num ? `Fig ${num}` : "Fig");
  // The live figure's own label reads FIG 4.2.3, as in the lesson.
  const style = { "--fig-num": num ? JSON.stringify(num) : '""', minHeight: near ? undefined : (liveHeights.get(id) ?? ESTIMATE) } as CSSProperties;
  return (
    <div className="fig-card" data-kind="interactive">
      <div className="fig-plate fig-plate-live" ref={ref} style={style}>
        {near ? (
          <WidgetHost name={f.name} props={f.props ?? {}} label={f.label} eager />
        ) : (
          <div className="fig-idle">
            <span className="kicker">{label}</span>
            <span className="fig-idle-title">{f.title ?? f.name.replace(/-/g, " ")}</span>
          </div>
        )}
      </div>
      <Link to={to} className="fig-text fig-open" aria-label={`${f.label ?? (num ? `Figure ${num}` : "Figure")}, ${f.title ?? "interactive"}: open in the lesson`}>
        <p className="fig-where">
          <span className="fig-tag">Interactive</span>
          {where && <> · {where}</>}
        </p>
      </Link>
    </div>
  );
}
