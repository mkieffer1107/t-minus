import { useEffect, useMemo, useRef } from "react";
import type { GlossaryEntry, TermKind, TermShort } from "../../core/types";
import { BlockPath, Blocks, ContentProvider, type ContentCtx } from "../content/Blocks";
import { capitalize } from "../content/Term";
import { Aliases, FormulaLine } from "../content/Tex";
import { course, lessonNumber, useGlossary } from "../course";
import { Link } from "../router";
import { isReturning, useHistoryState } from "../scrollMemory";
import { Icon } from "../ui/Icon";
import { Empty, Spinner } from "../ui/primitives";

const KINDS: { id: TermKind | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "term", label: "Terms" },
  { id: "equation", label: "Equations" },
  { id: "law", label: "Laws" },
  { id: "theorem", label: "Theorems" },
  { id: "method", label: "Methods" },
  { id: "device", label: "Devices" },
  { id: "unit", label: "Units" },
];

const sortKey = (e: GlossaryEntry) => e.term.replace(/^[^a-z0-9]+/i, "").toLowerCase();

export function GlossaryPage({ id }: { id?: string }) {
  const glossary = useGlossary();
  // The filter and the opened entries belong to the history entry: Back returns to the same list.
  const [q, setQ] = useHistoryState("q", () => "", (v): v is string => typeof v === "string");
  const [kind, setKind] = useHistoryState<TermKind | "all">("kind", () => "all", (v): v is TermKind | "all" => typeof v === "string");
  const search = useRef<HTMLInputElement>(null);
  useEffect(() => {
    // Focus the search on arrival, but not when coming Back (and never by scrolling to it).
    if (!id && !isReturning() && glossary.status === "ready") search.current?.focus({ preventScroll: true });
  }, [id, glossary.status]);

  const entries = glossary.status === "ready" ? glossary.data : [];
  const terms = useMemo(() => {
    const m: Record<string, TermShort> = {};
    for (const e of entries) m[e.id] = e;
    return m;
  }, [entries]);
  const ctx = useMemo<ContentCtx>(() => ({ terms, termMode: "link" }), [terms]);

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return entries
      .filter((e) => kind === "all" || e.kind === kind)
      .filter((e) => !needle || e.term.toLowerCase().includes(needle) || e.id.includes(needle) || (e.aka ?? []).some((a) => a.toLowerCase().includes(needle)))
      .sort((a, b) => sortKey(a).localeCompare(sortKey(b)));
  }, [entries, q, kind]);

  const groups = useMemo(() => {
    const g = new Map<string, GlossaryEntry[]>();
    for (const e of filtered) {
      const letter = /[a-z]/i.test(sortKey(e)[0] ?? "") ? sortKey(e)[0]!.toUpperCase() : "#";
      if (!g.has(letter)) g.set(letter, []);
      g.get(letter)!.push(e);
    }
    return [...g.entries()].sort(([a], [b]) => a.localeCompare(b));
  }, [filtered]);

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: entries.length };
    for (const e of entries) c[e.kind] = (c[e.kind] ?? 0) + 1;
    return c;
  }, [entries]);

  if (glossary.status === "loading") return <Spinner label="Loading the glossary" />;
  if (glossary.status === "error") return <div className="page"><Empty title="Could not load the glossary" icon="alert">{glossary.error}</Empty></div>;

  return (
    <ContentProvider value={ctx}>
      <div className="page page-narrow glossary">
        <header className="page-head">
          <h1>Glossary</h1>
          <p>
            {entries.length.toLocaleString()} terms, laws and equations. Every word with a dotted underline in a lesson is explained here, with the lessons that use it.
          </p>
        </header>

        <div className="glossary-tools">
          <label className="glossary-search">
            <Icon name="search" size={15} />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Find a term" aria-label="Find a term" ref={search} />
            {q && <button className="glossary-clear" onClick={() => setQ("")} aria-label="Clear"><Icon name="x" size={13} /></button>}
          </label>
          <div className="glossary-kinds" role="tablist" aria-label="Kind">
            {KINDS.filter((k) => k.id === "all" || counts[k.id]).map((k) => (
              <button key={k.id} role="tab" aria-selected={kind === k.id} data-active={kind === k.id || undefined} onClick={() => setKind(k.id)}>
                {k.label} <span className="num">{(counts[k.id] ?? 0).toLocaleString()}</span>
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 && <p className="glossary-none">Nothing matches {q.trim() ? `\u201c${q.trim()}\u201d` : "that"}.</p>}

        {groups.map(([letter, list]) => (
          <section key={letter} className="glossary-group">
            <h2 className="glossary-letter">{letter}</h2>
            <div className="glossary-entries">
              {list.map((e) => <Entry key={e.id} entry={e} open={e.id === id} terms={terms} />)}
            </div>
          </section>
        ))}
      </div>
    </ContentProvider>
  );
}

function Entry({ entry, open, terms }: { entry: GlossaryEntry; open: boolean; terms: Record<string, TermShort> }) {
  const ref = useRef<HTMLElement>(null);
  const [expanded, setExpanded] = useHistoryState(`open:${entry.id}`, () => open, (v): v is boolean => typeof v === "boolean");
  useEffect(() => {
    if (open && !isReturning()) {
      setExpanded(true);
      ref.current?.scrollIntoView({ block: "center", behavior: "instant" });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);
  const intro = entry.lesson ? course.lessons[entry.lesson] : undefined;
  const used = entry.usedIn.filter((l) => l !== entry.lesson && course.lessons[l]);
  // The formula is shown at the top; don't repeat it if `long` opens with the same equation.
  const first = entry.long?.[0];
  const longAfterFormula = first?.t === "math" && entry.formula && first.v.trim() === entry.formula.trim() ? entry.long!.slice(1) : entry.long ?? [];
  const hasMore = longAfterFormula.length > 0 || used.length > 0 || (entry.see?.length ?? 0) > 0;
  return (
    <article ref={ref} id={`g-${entry.id}`} className="entry" data-open={expanded || undefined} data-target={open || undefined} data-more={hasMore || undefined}>
      <button className="entry-head" onClick={() => hasMore && setExpanded(!expanded)} aria-expanded={hasMore ? expanded : undefined} disabled={!hasMore}>
        <span className="entry-name">{capitalize(entry.term)}</span>
        {entry.aka?.length ? <span className="entry-aka"><Aliases aka={entry.aka} /></span> : null}
        <span className="entry-side">
          {entry.kind !== "term" && <span className="tag">{entry.kind}</span>}
          {hasMore && <Icon name="chevron-down" size={13} className="entry-chevron" />}
        </span>
      </button>
      {entry.formula ? (
        <FormulaLine v={entry.formula} className="entry-formula" />
      ) : null}
      <div className="entry-short prose-compact">
        <Blocks blocks={entry.short} />
      </div>
      {expanded && hasMore && (
        <div className="entry-more">
          {longAfterFormula.length > 0 && (
            <div className="entry-long prose">
              <BlockPath value={`g-${entry.id}`}>
                <Blocks blocks={longAfterFormula} />
              </BlockPath>
            </div>
          )}
          {entry.see && entry.see.length > 0 && (
            <div className="entry-row">
              <span className="kicker">See also</span>
              <p className="entry-links">
                {entry.see.filter((s) => terms[s]).map((s, i) => (
                  <span key={s}>
                    {i > 0 && ", "}
                    <Link to={`/glossary/${s}`} className="lesson-link">{capitalize(terms[s]!.term)}</Link>
                  </span>
                ))}
              </p>
            </div>
          )}
          {(intro || used.length > 0) && (
            <div className="entry-row">
              <span className="kicker">In the course</span>
              <ul className="entry-lessons">
                {intro && (
                  <li>
                    <Link to={`/lesson/${intro.id}`}><span className="num">{lessonNumber(intro.id)}</span> {intro.title}</Link>
                    <span className="entry-taught">introduces it</span>
                  </li>
                )}
                {used.slice(0, 8).map((l) => (
                  <li key={l}><Link to={`/lesson/${l}`}><span className="num">{lessonNumber(l)}</span> {course.lessons[l]!.title}</Link></li>
                ))}
                {used.length > 8 && <li className="entry-taught">and {used.length - 8} more</li>}
              </ul>
            </div>
          )}
        </div>
      )}
    </article>
  );
}
