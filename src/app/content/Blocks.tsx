/** Renders the content AST produced by the build pipeline (see src/build/markdown.ts). */
import { Component, Suspense, createContext, useCallback, useContext, useMemo, useState, useSyncExternalStore, type ReactNode } from "react";
import type { LearnerState } from "../../core/engine/state";
import { serialize } from "../../core/mathfield";
import { checkExpression } from "../../core/problem";
import type { Ask, Block, CalloutKind, Inline, TermShort } from "../../core/types";
import { LabContext, type Lab } from "../../widgets/lib/lab";
import { widgets } from "../../widgets/registry";
import { course } from "../course";
import { href } from "../router";
import { useHistoryState } from "../scrollMemory";
import { store } from "../store";
import { Icon } from "../ui/Icon";
import { useSeen } from "../ui/primitives";
import { CodeStep } from "./CodeStep";
import { EMPTY, MathField, symbolTex, type Field } from "./MathField";
import { Term } from "./Term";
import { CodeBox, Remark, TableBox, Tex } from "./Tex";
import { lent, typeset } from "./typeset";
import { opensSentence, sentenceCase } from "./sentence";

export interface ContentCtx {
  lessonId?: string;
  terms: Record<string, TermShort>;
  /** How [[term]] references behave. */
  termMode: "popover" | "link" | "plain";
  /** The lesson still has a derivation the reader hasn't come to: cards for its own terms keep their formulas back. */
  deriving?: boolean;
  /** Renders an inline quick-check problem. */
  quick?: (problemId: string) => ReactNode;
  /** Outside a lesson (the QA gallery): called when a figure reports a lab achievement. */
  onLabReport?: (widget: string, key: string) => void;
}

const Ctx = createContext<ContentCtx>({ terms: {}, termMode: "plain" });
export const ContentProvider = Ctx.Provider;
export const useContent = () => useContext(Ctx);

// ───────────────────────────── inline ─────────────────────────────

/**
 * `lead`: the run begins where a sentence begins (a paragraph, a caption), the usual case. See sentence.ts.
 * A table cell is a label, not a sentence, and many tables write their labels small, so cells pass `false`.
 */
export function Inlines({ nodes, lead = true }: { nodes: Inline[]; lead?: boolean }) {
  const ctx = useContent();
  const opens = (i: number) => opensSentence(nodes, i, lead);
  return (
    <>
      {nodes.map((n, i) => {
        switch (n.t) {
          case "text": {
            const before = nodes[i - 1];
            const [start, end] = lent(nodes, i);
            return typeset(n.v.slice(start.length, n.v.length - end.length), before?.t === "math" && /\d$/.test(before.v));
          }
          case "em":
            return <em key={i}><Inlines nodes={n.c} lead={opens(i)} /></em>;
          case "strong":
            return <strong key={i}><Inlines nodes={n.c} lead={opens(i)} /></strong>;
          case "del":
            return <del key={i}><Inlines nodes={n.c} lead={opens(i)} /></del>;
          case "code":
            // A short piece of code ("FREQ = 5") stays on one line; a long one may break at its spaces.
            return <code key={i} className={n.v.length <= 18 ? "held" : undefined}>{n.v}</code>;
          case "math": {
            const open = lent(nodes, i - 1)[1];
            const close = lent(nodes, i + 1)[0];
            return open || close ? <span key={i} className="held">{typeset(open)}<Tex v={n.v} />{close}</span> : <Tex key={i} v={n.v} />;
          }
          case "br":
            return <br key={i} />;
          case "link":
            return (
              <a key={i} href={n.href} target="_blank" rel="noreferrer noopener" className="ext-link">
                <Inlines nodes={n.c} lead={opens(i)} />
              </a>
            );
          case "lesson": {
            const meta = course.lessons[n.id];
            return (
              <a key={i} href={href(`/lesson/${n.id}`)} className="lesson-link" title={meta ? meta.title : undefined}>
                <Inlines nodes={n.c} lead={opens(i)} />
              </a>
            );
          }
          case "term": {
            const entry = ctx.terms[n.id];
            const name = entry?.term ?? n.id.replace(/-/g, " ");
            const label = n.c.length ? <Inlines nodes={n.c} lead={opens(i)} /> : opens(i) ? sentenceCase(name) : name;
            if (!entry || ctx.termMode === "plain") return <span key={i}>{label}</span>;
            if (ctx.termMode === "link") {
              return (
                <a key={i} href={href(`/glossary/${n.id}`)} className="term-link">
                  {label}
                </a>
              );
            }
            return (
              <Term key={i} entry={entry} currentLesson={ctx.lessonId} holdFormula={ctx.deriving && entry.lesson === ctx.lessonId}>
                {label}
              </Term>
            );
          }
        }
      })}
    </>
  );
}

// ───────────────────────────── blocks ─────────────────────────────

/**
 * One value from the learner's state. The component re-renders when that value changes, not on every
 * event the learner records (a figure would otherwise redraw each time anything on the page is logged).
 * `read` must return a plain value (string, number, boolean), compared with Object.is.
 */
function useLearnerValue<T extends string | number | boolean>(read: (s: LearnerState) => T): T {
  return useSyncExternalStore(store.subscribe, () => read(store.getSnapshot().state));
}

const CALLOUT: Record<CalloutKind, string> = {
  key: "Key idea",
  note: "Note",
  warning: "Watch out",
  aside: "Aside",
  intuition: "Intuition",
  rule: "Rule of thumb",
  recap: "Recap",
  sim: "In the simulator",
  bench: "On the bench",
};

/**
 * Where a block sits in the page ("s-<section>.3.0"): a stable key for state kept in the history entry
 * (an opened worked solution or derivation stays open when the reader comes Back).
 */
const PathCtx = createContext("");
export const BlockPath = PathCtx.Provider;

/** Open/closed state of a block, kept per history entry. */
function useOpen(kind: string) {
  const path = useContext(PathCtx);
  return useHistoryState(`${kind}:${path}`, () => false, (v): v is boolean => typeof v === "boolean");
}

export function Blocks({ blocks }: { blocks: Block[] }) {
  const path = useContext(PathCtx);
  return (
    <>
      {blocks.map((b, i) => (
        <PathCtx.Provider key={i} value={`${path}.${i}`}>
          <BlockView b={b} />
        </PathCtx.Provider>
      ))}
    </>
  );
}

/** Called when a derivation the text is waiting for has been done, or asked for. */
const GateCtx = createContext<(() => void) | null>(null);

/**
 * A section's text on a first reading (`wait`): it stops at each :::think that asks for a formula, because the
 * answer is usually in the next lines, and goes on once the reader has found it or asked to see it.
 */
export function SectionBlocks({ blocks, wait }: { blocks: Block[]; wait: boolean }) {
  const path = useContext(PathCtx);
  const stops = blocks.flatMap((b, i) => (b.t === "think" && b.ask ? [i] : []));
  const [passed, setPassed] = useHistoryState(`gate:${path}`, () => 0, (v): v is number => typeof v === "number");
  const stop = wait ? stops[passed] : undefined;
  const next = useCallback(() => setPassed((n) => n + 1), [setPassed]);
  return (
    <>
      {blocks.slice(0, stop === undefined ? undefined : stop + 1).map((b, i) => (
        <PathCtx.Provider key={i} value={`${path}.${i}`}>
          <GateCtx.Provider value={i === stop ? next : null}>
            <BlockView b={b} />
          </GateCtx.Provider>
        </PathCtx.Provider>
      ))}
      {stop !== undefined && <p className="gate-note">The section goes on when you've worked this out, or asked to see it.</p>}
    </>
  );
}

function Details({ b }: { b: Extract<Block, { t: "details" }> }) {
  const [open, setOpen] = useOpen("details");
  return (
    <details className="details" open={open} onToggle={(e) => setOpen(e.currentTarget.open)}>
      <summary>
        <Icon name="chevron-right" size={14} className="details-chevron" />
        <span className="details-label">Derivation</span>
        {!(b.title.length === 1 && b.title[0]!.t === "text" && b.title[0]!.v === "Derivation") && (
          <span className="details-title"><Inlines nodes={b.title} /></span>
        )}
      </summary>
      <div className="details-body">
        <Blocks blocks={b.c} />
      </div>
    </details>
  );
}

function BlockView({ b }: { b: Block }) {
  const ctx = useContent();
  switch (b.t) {
    case "p":
      return <p><Inlines nodes={b.c} /></p>;
    case "h":
      return b.level === 3 ? <h3><Inlines nodes={b.c} /></h3> : <h4><Inlines nodes={b.c} /></h4>;
    case "list": {
      const items = b.items.map((it, i) => (
        <li key={i}>
          <Blocks blocks={it} />
        </li>
      ));
      return b.ordered ? <ol start={b.start}>{items}</ol> : <ul>{items}</ul>;
    }
    case "quote":
      return <blockquote><Blocks blocks={b.c} /></blockquote>;
    case "code":
      return (
        <CodeBox lang={b.lang === "cpp" ? "C++" : b.lang === "text" ? undefined : b.lang}>{b.v}</CodeBox>
      );
    case "math":
      return <Tex v={b.v} display />;
    case "hr":
      return <hr />;
    case "table":
      return (
        <TableBox>
          <table>
            <thead>
              <tr>
                {b.head.map((c, i) => (
                  <th key={i} style={{ textAlign: b.align[i] ?? undefined }}><Inlines nodes={c} /></th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.rows.map((r, i) => (
                <tr key={i}>
                  {r.map((c, j) => (
                    <td key={j} style={{ textAlign: b.align[j] ?? undefined }}><Inlines nodes={c} lead={false} /></td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </TableBox>
      );
    case "think":
      return <Think b={b} />;
    case "example":
      return <Example b={b} />;
    case "callout": {
      return (
        <aside className="callout" data-kind={b.kind}>
          <div className="callout-head">
            <span className="callout-label">{CALLOUT[b.kind]}</span>
            {b.title && <span className="callout-title"><Inlines nodes={b.title} /></span>}
          </div>
          <div className="callout-body">
            <Blocks blocks={b.c} />
          </div>
        </aside>
      );
    }
    case "details":
      return <Details b={b} />;
    case "widget":
      return <WidgetHost name={b.name} props={b.props} label={b.label} />;
    case "figure":
      return (
        <figure className="figure" data-figure={b.name}>
          {b.svg ? (
            <div className="figure-svg" role="img" aria-label={b.alt} dangerouslySetInnerHTML={{ __html: b.svg }} />
          ) : b.src ? (
            <img src={`${import.meta.env.BASE_URL}${b.src}`} alt={b.alt ?? ""} loading="lazy" />
          ) : null}
          {b.caption && <figcaption><Inlines nodes={b.caption} /></figcaption>}
        </figure>
      );
    case "problem":
      return <>{ctx.quick?.(b.id) ?? null}</>;
    case "step":
      return <LabStep b={b} />;
    case "measure":
      return <Measure b={b} />;
    case "code-step":
      return <CodeStep block={b} />;
  }
}

// ───────────────────────────── stop and think ─────────────────────────────

function Think({ b }: { b: Extract<Block, { t: "think" }> }) {
  const ctx = useContent();
  const [open, setOpen] = useOpen("think");
  const gate = useContext(GateCtx);
  const [jot, setJot] = useState("");
  const [jotting, setJotting] = useState(false);
  const [right, setRight] = useState(false);
  const reveal = (formula?: string, ok = false) => {
    setOpen(true);
    setRight(ok);
    gate?.();
    if (ctx.lessonId) store.log({ type: "think_reveal", lesson: ctx.lessonId, block: b.id, note: formula || jot.trim() || undefined });
  };
  return (
    <section className="think" data-open={open || undefined}>
      <div className="think-head">{b.ask ? "Work it out" : "Stop and think"}</div>
      <div className="think-q">
        <Blocks blocks={b.q} />
      </div>
      {!open && b.ask ? (
        <Derive ask={b.ask} onDone={reveal} />
      ) : !open ? (
        <div className="think-actions">
          {jotting ? (
            <textarea
              className="think-jot"
              autoFocus
              rows={2}
              placeholder="Your thinking, in a line or two"
              value={jot}
              onChange={(e) => setJot(e.target.value)}
            />
          ) : null}
          <div className="think-buttons">
            <button className="think-btn" onClick={() => reveal()}>
              {jot.trim() ? "Compare with the answer" : "Reveal the answer"}
            </button>
            {!jotting && (
              <button className="link-btn" onClick={() => setJotting(true)}>
                Write my answer first
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="think-a">
          {right && <p className="think-right">That's it.</p>}
          {jot.trim() && (
            <div className="think-mine">
              <span className="think-mine-label">You wrote</span>
              {jot}
            </div>
          )}
          <Blocks blocks={b.a} />
        </div>
      )}
    </section>
  );
}

/** A step of a derivation for the reader to do: any number of tries, and nothing is scored. */
function Derive({ ask, onDone }: { ask: Ask; onDone: (formula: string, ok: boolean) => void }) {
  const [field, setField] = useState<Field>(EMPTY);
  const [note, setNote] = useState("");
  const { text, gap } = serialize(field.row);
  const submit = () => {
    if (!text) return;
    if (gap) return setNote("There's an empty box left to fill in.");
    const r = checkExpression(text, { expr: ask.answer, exprVars: ask.vars, seed: 1, catches: ask.catches });
    if (r.ok) onDone(text, true);
    else setNote(r.error ?? r.feedback ?? "Not that. Try again, as often as you like.");
  };
  return (
    <form className="answer" onSubmit={(e) => { e.preventDefault(); submit(); }}>
      <MathField
        value={field}
        onChange={(f) => { setField(f); setNote(""); }}
        onEnter={submit}
        symbols={symbolTex(Object.keys(ask.vars), ask.symbols)}
        lhs={ask.lhs}
      >
        {note && <div className="answer-note" data-tone="warn" role="status"><Remark v={note} /></div>}
      </MathField>
      <div className="think-buttons think-derive">
        <button type="submit" className="think-btn" disabled={!text}>Check</button>
        <button type="button" className="link-btn" onClick={() => onDone(text, false)}>Show me how it goes</button>
      </div>
    </form>
  );
}

// ───────────────────────────── worked example ─────────────────────────────

function Example({ b }: { b: Extract<Block, { t: "example" }> }) {
  const [open, setOpen] = useOpen("example");
  return (
    <section className="example">
      <div className="example-head">
        <span className="example-label">Worked example</span>
        {b.title && <span className="example-title"><Inlines nodes={b.title} /></span>}
      </div>
      <div className="example-body">
        <Blocks blocks={b.c} />
        {b.solution &&
          (open ? (
            <div className="example-solution">
              <span className="example-sublabel">Solution</span>
              <Blocks blocks={b.solution} />
            </div>
          ) : (
            <div className="example-gate">
              <button className="link-btn" onClick={() => setOpen(true)}>
                <Icon name="chevron-right" size={13} /> Show the worked solution
              </button>
              <span>Try it on paper first; even a rough attempt makes the solution stick.</span>
            </div>
          ))}
      </div>
    </section>
  );
}

// ───────────────────────────── widgets ─────────────────────────────

class WidgetBoundary extends Component<{ name: string; children: ReactNode }, { error: Error | null }> {
  state = { error: null as Error | null };
  static getDerivedStateFromError(error: Error) {
    return { error };
  }
  render() {
    if (this.state.error) {
      // A figure's code is fetched when it is first shown. If the site was updated after this page was
      // opened, the old file is gone: that is not a fault in the figure, and a reload fixes it.
      const stale = /dynamically imported module|Importing a module script failed|error loading dynamically imported/i.test(this.state.error.message);
      return (
        <div className="widget-error">
          <span className="widget-error-label">Figure unavailable</span>
          {stale ? (
            <span>
              This figure could not be loaded. The site has probably been updated since you opened this page.{" "}
              <button type="button" className="widget-error-action" onClick={() => location.reload()}>
                Reload the page
              </button>
            </span>
          ) : (
            <span>
              The figure <code>{this.props.name}</code> hit an error and was stopped: {this.state.error.message}
            </span>
          )}
        </div>
      );
    }
    return this.props.children;
  }
}

export function WidgetHost({
  name, props, eager, label,
}: { name: string; props: Record<string, string | number | boolean>; eager?: boolean; label?: string }) {
  const ctx = useContent();
  const [ref, onScreen] = useSeen<HTMLDivElement>();
  // Figures normally load when scrolled into view; `eager` loads at once.
  const seen = onScreen || !!eager;
  const W = widgets[name];
  const lessonId = ctx.lessonId;
  const onLabReport = ctx.onLabReport;
  // The lab achievements already recorded in this lesson, one per line.
  const achieved = useLearnerValue((s) => {
    const steps = lessonId ? s.lessons[lessonId]?.steps : undefined;
    let keys = "";
    if (steps) for (const k in steps) if (steps[k] && k.startsWith("auto:")) keys += `${k.slice(5)}\n`;
    return keys;
  });
  const lab = useMemo<Lab>(() => {
    const got = new Set(achieved.split("\n"));
    return {
      report: (key) => {
        if (!lessonId) {
          onLabReport?.(name, key);
          return;
        }
        const done = store.getSnapshot().state.lessons[lessonId]?.steps[`auto:${key}`];
        if (!done) store.log({ type: "lab_step", lesson: lessonId, step: `auto:${key}`, done: true });
      },
      done: (key) => !!key && got.has(key),
    };
  }, [lessonId, achieved, onLabReport, name]);
  if (!W) {
    return (
      <div className="widget-error">
        <span className="widget-error-label">Figure unavailable</span>
        <span>Unknown figure <code>{name}</code>.</span>
      </div>
    );
  }
  return (
    // data-label: the figure keeps its own label (a lab's bench…) and takes no figure number.
    <div ref={ref} className="widget-host" data-widget={name} data-label={label}>
      {seen ? (
        <WidgetBoundary name={name}>
          <LabContext.Provider value={lab}>
            <Suspense fallback={<div className="widget-skeleton"><span>Loading figure</span></div>}>
              <W {...props} />
            </Suspense>
          </LabContext.Provider>
        </WidgetBoundary>
      ) : (
        <div className="widget-skeleton" />
      )}
    </div>
  );
}

// ───────────────────────────── labs ─────────────────────────────

function LabStep({ b }: { b: Extract<Block, { t: "step" }> }) {
  const ctx = useContent();
  const lessonId = ctx.lessonId;
  // 1: checked off by the simulator or the code's checks, 2: ticked by hand.
  const ticks = useLearnerValue((s) => {
    const steps = lessonId ? s.lessons[lessonId]?.steps : undefined;
    return (b.auto && steps?.[`auto:${b.auto}`] ? 1 : 0) + (steps?.[b.id] ? 2 : 0);
  });
  const auto = (ticks & 1) !== 0;
  const manual = (ticks & 2) !== 0;
  const done = auto || manual;
  const number = Number(b.id.replace("step-", ""));
  const coding = b.c.some((x) => x.t === "code-step");
  const by = coding ? "its checks" : "the simulator";
  return (
    <section className="lab-step" data-done={done || undefined}>
      <header className="lab-step-head">
        <button
          className="lab-check"
          role="checkbox"
          aria-checked={done}
          aria-label={done ? `Mark step ${number} as not done` : `Mark step ${number} as done`}
          disabled={auto}
          title={auto ? `Checked off by ${by}` : undefined}
          onClick={() => ctx.lessonId && store.log({ type: "lab_step", lesson: ctx.lessonId, step: b.id, done: !manual })}
        >
          {done && <Icon name="check" size={13} strokeWidth={2.4} />}
        </button>
        <span className="lab-step-num">Step {number}</span>
        <h3 className="lab-step-title"><Inlines nodes={b.title} /></h3>
        {b.auto && (
          <span
            className="lab-tag"
            data-done={auto || undefined}
            title={coding ? "This step is checked off automatically when your code passes every check." : "This step is checked off automatically when the simulator sees you do it."}
          >
            {auto ? (coding ? "Checks passed" : "Checked by the sim") : "Self-checking"}
          </span>
        )}
      </header>
      <div className="lab-step-body">
        <Blocks blocks={b.c} />
      </div>
    </section>
  );
}

function Measure({ b }: { b: Extract<Block, { t: "measure" }> }) {
  const ctx = useContent();
  const lessonId = ctx.lessonId;
  const saved = useLearnerValue((s) => (lessonId ? (s.lessons[lessonId]?.measures[b.id] ?? "") : ""));
  const [value, setValue] = useState(saved);
  const dirty = value !== saved;
  const save = () => {
    if (ctx.lessonId && dirty) store.log({ type: "lab_measure", lesson: ctx.lessonId, measure: b.id, value: value.trim() });
  };
  return (
    <label className="measure">
      <span className="measure-label">{typeset(b.label)}</span>
      <span className="measure-field">
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onBlur={save}
          onKeyDown={(e) => e.key === "Enter" && (e.target as HTMLInputElement).blur()}
          placeholder="your measurement"
          inputMode="decimal"
        />
        {b.unit && <span className="measure-unit">{b.unit}</span>}
      </span>
      <span className="measure-state">{saved && !dirty ? "Saved" : dirty ? "Press Enter to save" : ""}</span>
    </label>
  );
}
