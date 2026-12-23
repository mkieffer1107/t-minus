import { memo, useEffect, useMemo, useRef, useState } from "react";
import { RETRY_MS, RETRY_TASKS, isDue, lessonStatus, missingPrereqs, needsLab, needsPractice, type LessonState } from "../../core/engine/state";
import { formatMinutes } from "../../core/format";
import { instantiate } from "../../core/problem";
import { randomSeed } from "../../core/rng";
import { figureName, figureNumber, lessonFigures } from "../../core/figures";
import type { Block, LessonContent, LessonMeta, ProblemTemplate } from "../../core/types";
import { BlockPath, ContentProvider, Inlines, SectionBlocks, type ContentCtx } from "../content/Blocks";
import { ProblemCard } from "../content/ProblemCard";
import { SectionTitle } from "../content/Tex";
import { course, getLesson, getPart, lessonNumber, neighbours, partNumber, useLesson } from "../course";
import { Link, useRoute } from "../router";
import { isReturning, landOn, useHistoryState } from "../scrollMemory";
import { landOnWords } from "../searchLanding";
import { store, useActiveTime, useLearner, useNow } from "../store";
import { Icon } from "../ui/Icon";
import { Button, Empty, Spinner } from "../ui/primitives";

const KIND_LABEL = { lesson: "Lesson", lab: "Lab", project: "Project" } as const;

/** On a narrow screen a title may not break at the hyphen of a single letter: "How T-Minus Works", "Max-Q", "the s-Plane". */
const keepTogether = (title: string) => title.replace(/\b(\w)-(?=\w)/g, "$1\u2011").replace(/-(?=\w\b)/g, "\u2011");

function collectSteps(blocks: Block[], out: Extract<Block, { t: "step" }>[] = []) {
  for (const b of blocks) {
    if (b.t === "step") out.push(b);
    if ("c" in b && Array.isArray(b.c) && b.t !== "p" && b.t !== "h") collectSteps(b.c as Block[], out);
  }
  return out;
}

/**
 * A section's text and figures. Memoised: the lesson page re-renders on every progress event (a section
 * read, an answer, the minute tick), and the blocks depend only on the content. Blocks that show progress
 * (lab steps, figures) subscribe to the store themselves.
 */
const SectionBody = memo(function SectionBody({ id, blocks, wait }: { id: string; blocks: Block[]; wait: boolean }) {
  return (
    <BlockPath value={`s-${id}`}>
      <SectionBlocks blocks={blocks} wait={wait} />
    </BlockPath>
  );
});

/** "a", "a and b", "a, b and c" as React nodes. */
function joinNodes(items: React.ReactNode[]) {
  return items.map((x, i) => (
    <span key={i}>
      {i > 0 && (i === items.length - 1 ? " and " : ", ")}
      {x}
    </span>
  ));
}

export function LessonPage({ id }: { id: string }) {
  const meta = getLesson(id);
  const content = useLesson(id);
  if (!meta) {
    return (
      <div className="page">
        <Empty title="No such lesson" icon="compass">
          <Link to="/map" className="lesson-link">Back to the map</Link>
        </Empty>
      </div>
    );
  }
  if (content.status === "loading") return <Spinner label="Loading lesson…" />;
  if (content.status === "error") {
    return (
      <div className="page">
        <Empty title="Could not load this lesson" icon="alert">{content.error}</Empty>
      </div>
    );
  }
  return <LessonView key={id} meta={meta} content={content.data} />;
}

function LessonView({ meta, content }: { meta: LessonMeta; content: LessonContent }) {
  const learner = useLearner();
  const now = useNow();
  const route = useRoute();
  const ls = learner.lessons[meta.id];
  const part = getPart(meta.part)!;
  const status = lessonStatus(course, learner, meta.id, now);
  const num = lessonNumber(meta.id);

  // Figures are numbered through the lesson (FIG 4.2.1; the rule is in src/core/figures.ts). Sections are
  // style-contained, so CSS counters cannot run across them: number in the DOM instead, and again whenever
  // a section or a lazy figure appears. An interactive figure counts from the start, before its code has
  // loaded, so the numbers after it do not shift; a lab's bench or simulator (data-label) keeps its own label.
  const lessonRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const root = lessonRef.current;
    if (!root) return;
    const number = () => {
      let n = 0;
      for (const el of root.querySelectorAll<HTMLElement>("figure.figure, .widget-host")) {
        const figure = el.matches("figure.figure");
        if (!figure && el.hasAttribute("data-label")) continue;
        const label = figureNumber(num, ++n);
        const tag = figure ? (el.querySelector("figcaption") ?? el) : el.querySelector(".w-kicker[data-fig]");
        if (tag && tag.getAttribute("data-num") !== label) tag.setAttribute("data-num", label);
      }
    };
    number();
    const watcher = new MutationObserver(number);
    watcher.observe(root, { childList: true, subtree: true });
    return () => watcher.disconnect();
  }, [num]);
  useActiveTime(meta.kind === "lesson" ? "read" : "lab", meta.id);
  useEffect(() => {
    document.title = `${num} ${meta.title} · T-Minus`;
    return () => {
      document.title = "T-Minus";
    };
  }, [meta.title, num]);

  const total = content.sections.length;
  const firstUnread = content.sections.findIndex((s) => ls?.sections[s.id] === undefined);
  const allRead = total > 0 && firstUnread === -1;
  // On a first visit reveal one section at a time; afterwards show everything. How many are shown is
  // part of the history entry, so Back returns to the same sections (and the same place in them).
  const [shown, setShown] = useHistoryState(
    "shown",
    () => (allRead || route.query.get("all") ? total : Math.max(1, firstUnread + 1)),
    (v): v is number => typeof v === "number" && v >= 1 && v <= total,
  );
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);
  const [scrollTo, setScrollTo] = useState<number | null>(null);

  useEffect(() => {
    if (scrollTo === null) return;
    const el = sectionRefs.current[scrollTo];
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    setScrollTo(null);
  }, [scrollTo]);

  // Deep link: #/lesson/<id>?s=<section>, and from a text search hit &hl=<words> (the words to
  // mark). Revealing the section here records nothing: reading progress still comes from Continue.
  const linkSection = route.query.get("s");
  const linkWords = route.query.get("hl");
  const [landing, setLanding] = useState<{ i: number; words: string[] } | null>(null);
  useEffect(() => {
    // Back to a deep link: the reader's own place wins over the link's target.
    if (!linkSection || isReturning()) return;
    const i = content.sections.findIndex((s) => s.id === linkSection);
    if (i >= 0) {
      setShown((n) => Math.max(n, i + 1));
      if (linkWords) setLanding({ i, words: linkWords.split(/\s+/).filter(Boolean) });
      else setScrollTo(i);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [linkSection, linkWords]);
  useEffect(() => {
    const el = landing && sectionRefs.current[landing.i];
    return el ? landOnWords(el, landing.words) : undefined;
  }, [landing]);

  // Deep link to a figure (from the Figures page): #/lesson/<id>?fig=<ord>, its place among the lesson's
  // figures (src/core/figures.ts). Its section is revealed, then the figure is brought into view and held
  // there while the figures above it load, and marked for a moment.
  const linkFig = Number(route.query.get("fig")) || 0;
  const [figTarget, setFigTarget] = useState<{ i: number; sel: string; n: number; text: string } | null>(null);
  useEffect(() => {
    if (!linkFig || isReturning()) return;
    const use = lessonFigures(content.sections).find((f) => f.ord === linkFig);
    if (!use) return;
    const name = figureName(use.block);
    setShown((n) => Math.max(n, use.sectionIndex + 1));
    setFigTarget({
      i: use.sectionIndex,
      sel: use.block.t === "figure" ? `figure.figure[data-figure="${CSS.escape(name)}"]` : `.widget-host[data-widget="${CSS.escape(name)}"]`,
      n: use.occurrence,
      text: use.block.t === "widget" ? name : "",
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [linkFig]);
  useEffect(() => {
    if (!figTarget) return;
    const section = sectionRefs.current[figTarget.i];
    if (!section) return;
    // A figure inside a closed stop-and-think answer is not on the page: land on its section instead.
    if (section.querySelectorAll(figTarget.sel).length > figTarget.n) landOn(section.id, figTarget.sel, figTarget.n, figTarget.text);
    else section.scrollIntoView({ block: "start", behavior: "instant" });
  }, [figTarget]);

  const markRead = (index: number) => {
    const s = content.sections[index]!;
    if (ls?.sections[s.id] === undefined) store.log({ type: "section_read", lesson: meta.id, section: s.id });
  };
  const markAllRead = () => content.sections.forEach((_, i) => markRead(i));
  const advance = (index: number) => {
    if (index + 1 < total) {
      markRead(index);
      setShown(index + 2);
      setScrollTo(index + 1);
    } else markAllRead(); // finishing the last section finishes the lesson, however you got here
  };

  const problems = useMemo(() => new Map(content.problems.map((p) => [p.id, p])), [content]);
  const deriving = !route.query.get("all") && content.sections.some((s) => ls?.sections[s.id] === undefined && s.blocks.some((b) => b.t === "think" && b.ask));
  const ctx = useMemo<ContentCtx>(
    () => ({
      lessonId: meta.id,
      terms: content.terms,
      termMode: "popover",
      deriving,
      quick: (pid) => {
        const tpl = problems.get(pid);
        return tpl ? <QuickCheck key={pid} lesson={meta.id} tpl={tpl} /> : null;
      },
    }),
    [meta.id, content, problems, deriving],
  );

  const steps = useMemo(() => content.sections.flatMap((s) => collectSteps(s.blocks)), [content]);
  const stepDone = (s: Extract<Block, { t: "step" }>) => !!ls?.steps[s.id] || (!!s.auto && !!ls?.steps[`auto:${s.auto}`]);
  const stepsDone = steps.filter(stepDone).length;
  const readCount = content.sections.filter((s) => ls?.sections[s.id] !== undefined).length;
  const { prev, next } = neighbours(meta.id);
  const missing = missingPrereqs(course, learner, meta.id);

  // An untitled "intro" section is the chapter's opening and carries no number.
  const hasIntro = content.sections[0]?.id === "intro";
  const secNum = (i: number) => (hasIntro && i === 0 ? null : `${num}.${hasIntro ? i : i + 1}`);

  return (
    <ContentProvider value={ctx}>
      <div className="lesson" ref={lessonRef}>
        <div className="reading-progress" style={{ transform: `scaleX(${total ? readCount / total : 0})` }} />

        <header className="lesson-head">
          <div className="lesson-kicker kicker">
            <Link to={`/part/${part.id}`}>Part {partNumber(part.id)} · {part.title}</Link>
            {meta.kind !== "lesson" && <span className="lesson-kind">{KIND_LABEL[meta.kind]}</span>}
          </div>
          <div className="lesson-titlerow">
            <h1 className="lesson-title">{keepTogether(meta.title)}</h1>
            <span className="lesson-number" aria-label={`Lesson ${num}`}>{num}</span>
          </div>
          <p className="lesson-summary">{meta.summary}</p>

          <p className="lesson-meta">
            <span>{formatMinutes(meta.minutes)}</span>
            {meta.tier === "deep" && <span title="Not required to finish the core course">Optional</span>}
            {status === "mastered" && <span className="lesson-meta-good">Mastered</span>}
            {ls?.masteredAt && isDue(learner, meta.id, now) && (
              <span><Link to="/review" className="lesson-link">Review due</Link></span>
            )}
          </p>
          {meta.prereqs.length > 0 && (
            <p className="lesson-prereqs">
              Builds on {joinNodes(meta.prereqs.map((p) => <Link key={p} to={`/lesson/${p}`} className="lesson-link">{course.lessons[p]?.title ?? p}</Link>))}
              {missing.length === 0
                ? meta.prereqs.length === 1 ? ", which you have mastered." : ", all mastered."
                : learner.settings.freeRoam ? "."
                : missing.length === meta.prereqs.length
                  ? `, not yet mastered. Read freely; practice opens once ${missing.length === 1 ? "it is" : "they are"} mastered.`
                  : <>. Practice opens once {joinNodes(missing.map((p) => course.lessons[p]?.title ?? p))} {missing.length === 1 ? "is" : "are"} mastered; read freely meanwhile.</>}
            </p>
          )}

          {content.objectives.length > 0 && (
            <div className="objectives">
              <span className="kicker">In this {KIND_LABEL[meta.kind].toLowerCase()}</span>
              <ul>
                {content.objectives.map((o, i) => (
                  <li key={i}><Inlines nodes={o} /></li>
                ))}
              </ul>
            </div>
          )}

          {status !== "mastered" && status !== "locked" && needsPractice(meta) && readCount === 0 && (
            <p className="testout">
              Know this already? <Link to={`/lesson/${meta.id}/practice?mode=testout`} className="lesson-link">Test out</Link> and go straight to the practice.
            </p>
          )}
        </header>

        <div className="lesson-body">
          <article className="prose lesson-article">
            {total === 0 && (
              <Empty title="This lesson has not been written yet" icon="pencil">
                Its place in the course is fixed; the text is still to come.
              </Empty>
            )}
            {content.sections.slice(0, shown).map((s, i) => {
              const isLastShown = i === shown - 1;
              const read = ls?.sections[s.id] !== undefined;
              const n = secNum(i);
              const nextSec = content.sections[i + 1];
              return (
                <section
                  key={s.id}
                  id={`s-${s.id}`}
                  className="lesson-section"
                  data-intro={n === null || undefined}
                  ref={(el) => {
                    sectionRefs.current[i] = el;
                  }}
                >
                  {n !== null && (
                    <h2 className="section-title">
                      <span className="section-num">{n}</span>
                      <span className="section-name"><SectionTitle s={s} /></span>
                    </h2>
                  )}
                  {/* Only on a first reading, and never in the way of someone who followed a link into the section. */}
                  <SectionBody id={s.id} blocks={s.blocks} wait={isLastShown && !read && !linkSection && !linkFig && !route.query.get("all")} />
                  {isLastShown && (shown < total || !read) && (
                    <div className="continue">
                      {nextSec ? (
                        <button className="continue-btn" onClick={() => advance(i)}>
                          <span className="continue-label">Continue</span>
                          <span className="continue-target">
                            <span className="continue-num">{secNum(i + 1)}</span>
                            <span className="continue-title"><SectionTitle s={nextSec} /></span>
                          </span>
                          <Icon name="arrow-right" size={16} />
                        </button>
                      ) : (
                        <button className="continue-btn continue-finish" onClick={() => advance(i)}>
                          <span className="continue-title">Finish reading</span>
                        </button>
                      )}
                      <span className="continue-meta">Section {i + 1} of {total}</span>
                      {/* Looking through a lesson is not reading it: this shows the rest and records nothing. */}
                      {nextSec && (
                        <button className="link-btn continue-browse" onClick={() => setShown(total)}>
                          Just looking? Show the whole lesson
                        </button>
                      )}
                    </div>
                  )}
                </section>
              );
            })}

            {total > 0 && shown >= total && (allRead || readCount === total) && (
              <LessonEnd meta={meta} ls={ls} status={status} steps={steps.length} stepsDone={stepsDone} missing={learner.settings.freeRoam ? [] : missing} now={now} />
            )}
            {total > 0 && (
              <div className="notes-inline">
                <NotesPanel lesson={meta.id} ls={ls} />
              </div>
            )}
            <footer className="lesson-foot">
              {prev ? (
                <Link to={`/lesson/${prev.id}`} className="foot-link">
                  <span className="kicker">Previous</span>
                  <span className="foot-title"><span className="foot-num">{lessonNumber(prev.id)}</span> {prev.title}</span>
                </Link>
              ) : <span />}
              {next ? (
                <Link to={`/lesson/${next.id}`} className="foot-link foot-next">
                  <span className="kicker">Next</span>
                  <span className="foot-title"><span className="foot-num">{lessonNumber(next.id)}</span> {next.title}</span>
                </Link>
              ) : <span />}
            </footer>
          </article>

          <aside className="outline">
            <div className="outline-inner">
              <span className="kicker">On this page</span>
              <ol>
                {content.sections.map((s, i) => {
                  const read = ls?.sections[s.id] !== undefined;
                  const n = secNum(i);
                  return (
                    <li key={s.id} data-read={read || undefined} data-hidden={i >= shown || undefined}>
                      <button
                        onClick={() => {
                          setShown((k) => Math.max(k, i + 1));
                          setScrollTo(i);
                        }}
                      >
                        <span className="outline-num">{n ?? ""}</span>
                        <span className="outline-title">{n === null && s.id === "intro" ? "Introduction" : <SectionTitle s={s} />}</span>
                        {read && <Icon name="check" size={11} strokeWidth={2.4} className="outline-check" />}
                      </button>
                    </li>
                  );
                })}
              </ol>
              {shown < total && (
                <button className="link-btn" onClick={() => setShown(total)}>Show all sections</button>
              )}
              {shown >= total && !allRead && total > 0 && (
                <button className="link-btn" onClick={markAllRead}>Mark all as read</button>
              )}
              {needsPractice(meta) && (
                <div className="outline-practice">
                  <span className="kicker">Practice</span>
                  <div className="outline-practice-row">
                    {meta.problems.length} kinds of problem
                    {ls?.practice.lastScore != null && <> · last score {Math.round(ls.practice.lastScore * 100)}%</>}
                  </div>
                </div>
              )}
              <NotesPanel lesson={meta.id} ls={ls} />
            </div>
          </aside>
        </div>
      </div>
    </ContentProvider>
  );
}

// ───────────────────────────── end of the lesson ─────────────────────────────

function LessonEnd({
  meta, ls, status, steps, stepsDone, missing, now,
}: { meta: LessonMeta; ls: LessonState | undefined; status: string; steps: number; stepsDone: number; missing: string[]; now: number }) {
  const lab = needsLab(meta);
  const practice = needsPractice(meta);
  const labDone = !!ls?.labDoneAt;
  const practicePassed = (ls?.practice.lastScore ?? 0) >= 0.8 || !!ls?.masteredAt;
  const n = meta.practice?.length || Math.min(7, meta.problems.length);
  const kind = KIND_LABEL[meta.kind].toLowerCase();

  if (status === "mastered") {
    const srs = ls?.srs;
    const dueIn = srs ? Math.ceil((srs.due - now) / 86_400_000) : null;
    return (
      <section className="lesson-end" data-tone="good">
        <span className="kicker">End of {kind} {lessonNumber(meta.id)}</span>
        <h3>Mastered</h3>
        <p>
          {srs
            ? dueIn !== null && dueIn <= 0
              ? "A short review is due now."
              : `The next short review comes around in about ${dueIn} day${dueIn === 1 ? "" : "s"}.`
            : "Nothing more to do here."}
        </p>
        <div className="lesson-end-actions">
          {dueIn !== null && dueIn <= 0 && <Button variant="primary" to="/review">Review now</Button>}
          {practice && <Button to={`/drill/${meta.id}`}>Practice more</Button>}
        </div>
      </section>
    );
  }

  const tasksLeft = Math.max(1, RETRY_TASKS - (ls?.tasksSinceFail ?? 0));
  return (
    <section className="lesson-end">
      <span className="kicker">End of {kind} {lessonNumber(meta.id)}</span>
      <h3>{lab && !labDone ? "Finish the lab" : status === "cooldown" ? "Let this one rest" : status === "retry" ? "Ready for another attempt" : "Now practice it"}</h3>
      {lab && (
        <p>
          {steps > 0 ? `${stepsDone} of ${steps} steps done. ` : ""}
          {labDone ? "Lab marked complete." : stepsDone >= steps ? "All steps are done, so you can mark the lab complete." : "Check off each step as you finish it."}
        </p>
      )}
      {practice && status === "cooldown" && (
        <p>
          The last attempt came in under 80%. It will be ready again after {tasksLeft} more task{tasksLeft === 1 ? "" : "s"} elsewhere (or in about{" "}
          {Math.max(1, Math.ceil((RETRY_MS - (now - (ls?.failedAt ?? now))) / 3_600_000))} h). Spacing the retry is what makes it work.
        </p>
      )}
      {practice && status !== "cooldown" && missing.length === 0 && !practicePassed && (
        <p>
          {n} problems. Score 80% to master the {kind}; a second try earns half.
          {ls?.practice.lastScore != null && ` Last attempt: ${Math.round(ls.practice.lastScore * 100)}%.`}
        </p>
      )}
      {practice && practicePassed && lab && !labDone && <p>Practice passed. Complete the lab steps to finish.</p>}
      {missing.length > 0 && <p>Practice opens once the lessons this builds on are mastered.</p>}
      <div className="lesson-end-actions">
        {lab && !labDone && (
          <Button
            variant={stepsDone >= steps ? "primary" : "default"}
            disabled={stepsDone < steps}
            onClick={() => store.log({ type: "lab_done", lesson: meta.id })}
          >
            Mark lab complete
          </Button>
        )}
        {practice && !practicePassed && (
          <Button
            variant="primary"
            iconRight="arrow-right"
            to={`/lesson/${meta.id}/practice`}
            disabled={status === "cooldown" || status === "locked"}
          >
            {status === "retry" ? "Retry practice" : "Start practice"}
          </Button>
        )}
      </div>
    </section>
  );
}

// ───────────────────────────── inline quick check ─────────────────────────────

function QuickCheck({ lesson, tpl }: { lesson: string; tpl: ProblemTemplate }) {
  const [seed, setSeed] = useState(() => randomSeed());
  const [done, setDone] = useState(false);
  const inst = useMemo(() => {
    try {
      return instantiate(tpl, lesson, seed);
    } catch {
      return null;
    }
  }, [tpl, lesson, seed]);
  if (!inst) return null;
  return (
    <div className="quick">
      <ProblemCard
        key={seed}
        inst={inst}
        kicker="Quick check"
        compact
        onDone={(o) => {
          setDone(true);
          store.log({ type: "attempt", lesson, problem: tpl.id, seed, ctx: "quick", credit: o.credit, tries: o.tries, ms: o.ms, given: o.given });
        }}
      />
      {done && (
        <button
          className="link-btn quick-again"
          onClick={() => {
            setSeed(randomSeed());
            setDone(false);
          }}
        >
          Try another version
        </button>
      )}
    </div>
  );
}

// ───────────────────────────── notes ─────────────────────────────

function NotesPanel({ lesson, ls }: { lesson: string; ls: LessonState | undefined }) {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const notes = ls?.notes ?? [];
  const add = (kind: "note" | "question") => {
    if (!text.trim()) return;
    store.log({ type: "note", lesson, kind, text: text.trim() });
    setText("");
  };
  return (
    <div className="notes">
      <button className="notes-toggle" aria-expanded={open} onClick={() => setOpen(!open)}>
        <Icon name="chevron-right" size={13} className="notes-chevron" />
        <span>Notes and questions</span>
        {notes.length > 0 && <span className="notes-count">{notes.length}</span>}
      </button>
      {open && (
        <div className="notes-body">
          {notes.map((n) => (
            <div key={n.id} className="note" data-kind={n.kind} data-resolved={n.resolved || undefined}>
              <span className="note-kind">{n.kind === "question" ? (n.resolved ? "Question · answered" : "Question") : "Note"}</span>
              <p>{n.text}</p>
              <div className="note-actions">
                {n.kind === "question" && (
                  <button className="link-btn" onClick={() => store.log({ type: "note", lesson, kind: n.kind, text: "", ref: n.id, resolved: !n.resolved })}>
                    {n.resolved ? "Reopen" : "Mark answered"}
                  </button>
                )}
                <button className="link-btn" onClick={() => store.log({ type: "note", lesson, kind: n.kind, text: "", ref: n.id })}>Delete</button>
              </div>
            </div>
          ))}
          <textarea
            className="think-jot"
            rows={3}
            placeholder="Something unclear? Write it down. Questions appear in your progress report, so a tutor (or an AI agent) can answer them."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <div className="notes-buttons">
            <Button size="sm" onClick={() => add("question")} disabled={!text.trim()}>Ask</Button>
            <Button size="sm" variant="ghost" onClick={() => add("note")} disabled={!text.trim()}>Save as a note</Button>
          </div>
        </div>
      )}
    </div>
  );
}
