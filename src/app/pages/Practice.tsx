/**
 * Practice sessions: lesson mastery practice, spaced reviews,
 * part reviews and free drills all run through one SessionRunner.
 */
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import {
  advanceQueue, buildDrillItem, buildFrrQueue, buildLessonQueue, buildReviewItem, isStruggling, passed, sessionScore, weakSections,
  type ItemResult, type QueueItem, type SessionMode,
} from "../../core/engine/practice";
import { buildMixQueue, mixCounts, mixPool } from "../../core/engine/mix";
import { partProgress } from "../../core/engine/plan";
import { lessonStatus, prereqsMet } from "../../core/engine/state";
import { instantiate } from "../../core/problem";
import { makeRng, randomSeed, uid } from "../../core/rng";
import type { AttemptContext, LessonContent, ProblemInstance, TermIndex } from "../../core/types";
import { ContentProvider, type ContentCtx } from "../content/Blocks";
import { ProblemCard, type ProblemOutcome } from "../content/ProblemCard";
import { capitalize } from "../content/Term";
import { SectionTitle } from "../content/Tex";
import { makeTermCard, TermChoice } from "../content/TermChoice";
import { course, getPart, lessonNumber, loadLesson, loadTermIndex, partNumber, getLesson } from "../course";
import { Link, navigate, useRoute } from "../router";
import { store, useActiveTime, useLearner, usePlan } from "../store";
import { Icon } from "../ui/Icon";
import { Button, Empty, Spinner } from "../ui/primitives";

// ───────────────────────────── runner ─────────────────────────────

interface RunnerProps {
  mode: SessionMode;
  title: string;
  subtitle: string;
  initialQueue: QueueItem[];
  /** Repairs and fast-tracking (lesson practice only). */
  adaptive?: boolean;
  /** Keep serving problems until the learner stops. */
  endless?: (results: ItemResult[]) => QueueItem | null;
  exitTo: string;
  /** Called after every answer. */
  onAnswer?: (result: ItemResult, results: ItemResult[]) => void;
  /** Called once when the queue is exhausted; returns the summary screen. */
  summary: (results: ItemResult[], sessionId: string) => ReactNode;
}

function SessionRunner({ mode, title, subtitle, initialQueue, adaptive = false, endless, exitTo, onAnswer, summary }: RunnerProps) {
  const sessionId = useRef(uid("s")).current;
  const rng = useRef(makeRng(randomSeed())).current;
  const [queue, setQueue] = useState(initialQueue);
  const [index, setIndex] = useState(0);
  const [results, setResults] = useState<ItemResult[]>([]);
  const [fast, setFast] = useState(false);
  /** How many problems had been answered when the fast track kicked in (the notice shows once, on the next problem). */
  const [fastAt, setFastAt] = useState(-1);
  const [contents, setContents] = useState<Map<string, LessonContent> | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [finished, setFinished] = useState<ReactNode | null>(null);
  useActiveTime(mode === "review" ? "review" : "practice", queue[index]?.lesson);

  // Load every lesson the queue touches.
  const lessonIds = useMemo(() => [...new Set(queue.map((q) => q.lesson))].sort().join(","), [queue]);
  useEffect(() => {
    let live = true;
    Promise.all(lessonIds.split(",").filter(Boolean).map((id) => loadLesson(id))).then(
      (all) => live && setContents(new Map(all.map((c) => [c.id, c]))),
      (e) => live && setError(String(e?.message ?? e)),
    );
    return () => {
      live = false;
    };
  }, [lessonIds]);

  const item = queue[index];
  const content = item ? contents?.get(item.lesson) : undefined;
  const inst = useMemo<ProblemInstance | null>(() => {
    if (!item || !content || item.term) return null;
    const tpl = content.problems.find((p) => p.id === item.problem);
    if (!tpl) return null;
    try {
      return instantiate(tpl, item.lesson, item.seed);
    } catch {
      return null;
    }
  }, [item, content]);

  const termCard = useMemo(() => (item?.term && content ? makeTermCard(content, item.term, item.seed) : null), [item, content]);

  const ctx = useMemo<ContentCtx>(
    () => ({ lessonId: item?.lesson, terms: content?.terms ?? {}, termMode: "popover" }),
    [item?.lesson, content],
  );

  const answered = results.length > index;

  const handleDone = (o: ProblemOutcome) => {
    if (!item) return;
    const result: ItemResult = { item, credit: o.credit, tries: o.tries, ms: o.ms, ...(termCard ? { label: capitalize(termCard.term.term) } : {}) };
    const next = [...results, result];
    setResults(next);
    const attemptCtx: AttemptContext = item.repair ? "repair" : mode === "retry" || mode === "testout" ? "practice" : (mode as AttemptContext);
    if (item.term) store.log({ type: "recall", lesson: item.lesson, term: item.term, correct: o.credit === 1, ms: o.ms, session: sessionId });
    else
      store.log({
        type: "attempt", lesson: item.lesson, problem: item.problem, seed: item.seed, ctx: attemptCtx,
        credit: o.credit, tries: o.tries, ms: o.ms, given: o.given, session: sessionId,
      });
    onAnswer?.(result, next);
    let q = queue;
    if (adaptive) {
      // Fast-tracking skips the rest of a lesson practice's warm-ups. A review has none: each item is a lesson
      // that is due, and skipping it would leave it due.
      const canFast = mode !== "review";
      const adv = advanceQueue(queue, index, next, rng, course, { adaptive: true, alreadyFast: fast || !canFast });
      q = adv.queue;
      if (canFast && adv.fastTracked && !fast) {
        setFast(true);
        setFastAt(next.length);
      }
    }
    if (endless && index + 1 >= q.length) {
      const more = endless(next);
      if (more) q = [...q, more];
    }
    if (q !== queue) setQueue(q);
  };

  const handleNext = () => {
    if (index + 1 < queue.length) setIndex(index + 1);
    else setFinished(summary(results, sessionId));
  };

  // A problem that cannot be generated is skipped rather than blocking the session.
  useEffect(() => {
    if (contents && item && !inst && !termCard && !answered) handleNext();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [contents, item, inst, termCard]);

  if (error) return <div className="page"><Empty title="Could not load the problems" icon="alert">{error}</Empty></div>;
  if (!initialQueue.length) return <div className="page"><Empty title="Nothing to practice here yet" icon="compass" /></div>;

  const struggling = adaptive && isStruggling(results) && !answered;
  const lastMiss = results[results.length - 1];
  const sectionOf = (lesson: string, section: string) => course.lessons[lesson]?.sections.find((s) => s.id === section);

  return (
    <div className="session">
      <header className="session-bar">
        <div className="session-bar-row">
          <Link to={exitTo} className="session-leave" title="Your answers so far are saved">
            <Icon name="arrow-left" size={14} /> Leave
          </Link>
          <div className="session-title">
            <span className="kicker">{subtitle}</span>
            <strong>{title}</strong>
          </div>
          <span className="session-count">
            {finished ? "Done" : endless ? `Problem ${index + 1}` : `${Math.min(index + 1, queue.length)} of ${queue.length}`}
          </span>
        </div>
        <div className="session-rule" role="progressbar" aria-valuenow={results.length} aria-valuemin={0} aria-valuemax={queue.length} aria-label={`${results.length} of ${queue.length} answered`}>
          {queue.map((q, i) => {
            const r = results[i];
            const state = r ? (r.credit === 1 ? "right" : r.credit > 0 ? "partial" : "wrong") : i === index && !finished ? "current" : "todo";
            return <span key={i} className="session-seg" data-state={state} data-repair={q.repair || undefined} />;
          })}
        </div>
      </header>

      <div className="session-body">
        {finished ? (
          finished
        ) : !contents || (!inst && !termCard) ? (
          <Spinner label="Preparing problems…" />
        ) : (
          <ContentProvider value={ctx}>
            {fast && index === results.length && results.length === fastAt && (
              <p className="session-line">The first three right first time, so the remaining warm-ups are skipped.</p>
            )}
            {struggling && lastMiss && (
              <p className="session-line">
                Two misses in a row. It may be worth re-reading{" "}
                <a className="lesson-link" href={`#/lesson/${lastMiss.item.lesson}?s=${lastMiss.item.section}`} target="_blank" rel="noreferrer">
                  {(() => { const sec = sectionOf(lastMiss.item.lesson, lastMiss.item.section); return sec ? <SectionTitle s={sec} /> : "the section"; })()}
                </a>{" "}
                (opens in a new tab) before going on.
              </p>
            )}
            {termCard ? (
              <TermChoice
                key={`${index}-${item!.seed}`}
                card={termCard}
                kicker={`${lessonNumber(item!.lesson)} ${course.lessons[item!.lesson]?.title ?? ""}`}
                onDone={handleDone}
                onNext={handleNext}
                nextLabel={index + 1 < queue.length ? "Next" : "See results"}
              />
            ) : (
            <ProblemCard
              key={`${index}-${item!.seed}`}
              inst={inst!}
              kicker={
                item!.repair
                  ? "Second look: a fresh version of one you missed"
                  : mode === "review" || mode === "frr" || mode === "mix"
                    ? `${lessonNumber(item!.lesson)} ${course.lessons[item!.lesson]?.title ?? ""}`
                    : endless
                      ? `Problem ${index + 1}`
                      : `Problem ${index + 1} of ${queue.length}`
              }
              autoFocus
              onDone={handleDone}
              onNext={handleNext}
              nextLabel={index + 1 < queue.length ? "Next problem" : endless ? "Finish" : "See results"}
            />
            )}
            {answered && endless && (
              <div className="session-end-link">
                <button className="link-btn" onClick={() => setFinished(summary(results, sessionId))}>End this drill</button>
              </div>
            )}
          </ContentProvider>
        )}
      </div>
    </div>
  );
}

// ───────────────────────────── summaries ─────────────────────────────

const creditState = (c: number) => (c === 1 ? "right" : c > 0 ? "partial" : "wrong");

function ResultList({ results }: { results: ItemResult[] }) {
  return (
    <ol className="result-list">
      {results.map((r, i) => {
        const meta = course.lessons[r.item.lesson];
        const sec = meta?.sections.find((s) => s.id === r.item.section);
        return (
          <li key={i} data-state={creditState(r.credit)}>
            <span className="result-n">{i + 1}</span>
            <span className="result-name">
              {r.item.repair ? "Second look: " : ""}
              {r.label ?? (sec ? <SectionTitle s={sec} /> : meta?.title)}
              <span className="dim"> · {r.item.term ? "vocabulary" : `level ${r.item.level}`}</span>
            </span>
            <span className="result-state">{r.credit === 1 ? (r.item.term ? "right" : "first try") : r.credit > 0 ? "second try" : "missed"}</span>
            {r.credit < 1 && sec ? (
              <Link to={`/lesson/${r.item.lesson}?s=${sec.id}`} className="lesson-link result-link">Re-read</Link>
            ) : <span className="result-link" />}
          </li>
        );
      })}
    </ol>
  );
}

/** "Score 58%: 3 of 6 right first time, 1 more on the second try." (A second try counts half.) */
function scoreLine(results: ItemResult[]) {
  const first = results.filter((r) => !r.item.repair);
  const right = first.filter((r) => r.credit === 1).length;
  const second = first.filter((r) => r.credit > 0 && r.credit < 1).length;
  return `Score ${Math.round(sessionScore(results) * 100)}%: ${right} of ${first.length} right first time${second ? `, ${second} more on the second try` : ""}.`;
}

function LessonList({ ids }: { ids: string[] }) {
  return (
    <ul className="summary-lessons">
      {ids.map((id) => (
        <li key={id}>
          <span className="summary-num">{lessonNumber(id)}</span>
          <Link to={`/lesson/${id}`} className="lesson-link">{course.lessons[id]?.title ?? id}</Link>
        </li>
      ))}
    </ul>
  );
}

function SummaryHead({ kicker, title, tone, children }: { kicker: string; title: string; tone?: "good" | "retry"; children?: ReactNode }) {
  return (
    <header className="summary-head" data-tone={tone}>
      <span className="kicker">{kicker}</span>
      <h1>{title}</h1>
      {children}
    </header>
  );
}

function PracticeSummary({ lessonId, results, mode, wasMastered }: { lessonId: string; results: ItemResult[]; mode: SessionMode; wasMastered: boolean }) {
  const learner = useLearner();
  const plan = usePlan();
  const meta = course.lessons[lessonId]!;
  const score = sessionScore(results);
  const ok = passed(score);
  const ls = learner.lessons[lessonId];
  const nowMastered = !!ls?.masteredAt;
  const justMastered = nowMastered && !wasMastered;
  const unlocked = justMastered ? meta.dependents.filter((d) => course.lessons[d]?.ready && prereqsMet(course, learner, d) && !learner.lessons[d]?.masteredAt) : [];
  const weak = weakSections(results);
  const nextId = plan.suggested.find((id) => id !== lessonId);
  const labPending = ok && meta.kind !== "lesson" && !ls?.labDoneAt;
  const kind = meta.kind === "lesson" ? "lesson" : meta.kind;
  const minutes = meta.minutes;

  return (
    <div className="summary">
      <SummaryHead
        kicker={`${mode === "testout" ? "Test out" : mode === "retry" ? "Retry" : "Practice"} · ${lessonNumber(lessonId)} ${meta.title}`}
        title={ok ? (justMastered ? "Mastered" : labPending ? "Practice passed" : "Still solid") : "Not yet"}
        tone={ok ? "good" : "retry"}
      >
        <p className="summary-score">{scoreLine(results)}</p>
        <p>
          {ok && justMastered && <>{minutes} minutes of material done. A short review will come around in a day or two to make it stick.</>}
          {ok && labPending && <>Finish the remaining lab steps to complete this {kind}.</>}
          {ok && !justMastered && !labPending && <>Already mastered, so this counted as a review.</>}
          {!ok && (
            <>
              Mastery needs a score of 80%. This {kind} will rest for a little while and come back with fresh numbers once you have
              done a couple of other things. Spacing the retry is what makes it stick.
            </>
          )}
        </p>
      </SummaryHead>

      {unlocked.length > 0 && (
        <section className="summary-block">
          <span className="kicker">Now open</span>
          <LessonList ids={unlocked} />
        </section>
      )}

      {!ok && weak.length > 0 && (
        <section className="summary-block">
          <span className="kicker">Worth re-reading before the retry</span>
          <ul className="summary-lessons">
            {weak.map((s) => (
              <li key={s}>
                <Link to={`/lesson/${lessonId}?s=${s}`} className="lesson-link">{(() => { const sec = meta.sections.find((x) => x.id === s); return sec ? <SectionTitle s={sec} /> : s; })()}</Link>
              </li>
            ))}
          </ul>
        </section>
      )}
      {!ok && (ls?.practice.fails ?? 0) >= 2 && meta.prereqs.length > 0 && (
        <p className="summary-note">
          This is the second miss. The trouble is often one layer down, so a quick look at{" "}
          {meta.prereqs.map((p, i) => (
            <span key={p}>
              {i > 0 && (i === meta.prereqs.length - 1 ? " or " : ", ")}
              <Link to={`/lesson/${p}`} className="lesson-link">{course.lessons[p]?.title}</Link>
            </span>
          ))}{" "}
          may be the fastest way forward.
        </p>
      )}

      <section className="summary-block">
        <span className="kicker">Problem by problem</span>
        <ResultList results={results} />
      </section>

      <div className="summary-actions">
        <Button to={`/lesson/${lessonId}`}>Back to the lesson</Button>
        {plan.reviews.length > 0 && <Button to="/review">{plan.reviews.length} review{plan.reviews.length === 1 ? "" : "s"} due</Button>}
        {nextId ? (
          <Button variant="primary" to={`/lesson/${nextId}`} iconRight="arrow-right">Next: {lessonNumber(nextId)} {course.lessons[nextId]!.title}</Button>
        ) : (
          <Button variant="primary" to="/">Home</Button>
        )}
      </div>
    </div>
  );
}

// ───────────────────────────── pages ─────────────────────────────

export function PracticePage({ id }: { id: string }) {
  const route = useRoute();
  const learner = useLearner();
  const meta = getLesson(id);
  const start = useRef<{ queue: QueueItem[]; mode: SessionMode; wasMastered: boolean } | null>(null);
  if (!meta) return <div className="page"><Empty title="No such lesson" /></div>;
  const status = lessonStatus(course, learner, id, Date.now());

  if (!start.current) {
    if (status === "locked" || status === "cooldown") {
      return (
        <div className="page page-narrow">
          <Empty title={status === "locked" ? "Practice is locked" : "This one is resting"} icon={status === "locked" ? "lock" : "hourglass"}>
            {status === "locked"
              ? "Master the lessons this builds on first, or switch on free roam in Settings."
              : "It will be ready again after a couple of other tasks. Spaced retries beat immediate ones."}
            <div style={{ marginTop: "1rem" }}><Button to={`/lesson/${id}`}>Back to the lesson</Button></div>
          </Empty>
        </div>
      );
    }
    const ls = learner.lessons[id];
    const mode: SessionMode = ls?.failedAt ? "retry" : route.query.get("mode") === "testout" || !ls?.readAt ? "testout" : "practice";
    start.current = {
      queue: buildLessonQueue(meta, ls, makeRng(randomSeed())),
      mode,
      wasMastered: !!ls?.masteredAt,
    };
  }
  const { queue, mode, wasMastered } = start.current;

  return (
    <SessionRunner
      mode={mode}
      title={meta.title}
      subtitle={`${mode === "testout" ? "Test out" : mode === "retry" ? "Retry" : "Practice"} · ${lessonNumber(id)}`}
      initialQueue={queue}
      adaptive
      exitTo={`/lesson/${id}`}
      summary={(results, session) => {
        const score = sessionScore(results);
        store.log({
          type: "practice_done", lesson: id, session, score, passed: passed(score),
          n: results.filter((r) => !r.item.repair).length, mode: mode === "retry" ? "retry" : mode === "testout" ? "testout" : "practice",
        });
        return <PracticeSummary lessonId={id} results={results} mode={mode} wasMastered={wasMastered} />;
      }}
    />
  );
}

export function ReviewPage() {
  const learner = useLearner();
  const plan = usePlan();
  const [session, setSession] = useState<QueueItem[] | null>(null);

  if (session) {
    const reviewed = new Set<string>();
    return (
      <SessionRunner
        mode="review"
        title="Review"
        subtitle={`${session.length} lesson${session.length === 1 ? "" : "s"}`}
        initialQueue={session}
        adaptive
        exitTo="/review"
        onAnswer={(r, all) => {
          // The first look at each lesson decides its review outcome.
          if (r.item.repair || reviewed.has(r.item.lesson)) return;
          reviewed.add(r.item.lesson);
          store.log({ type: "review_done", lesson: r.item.lesson, session: uid("r"), score: r.credit });
          void all;
        }}
        summary={(results) => <ReviewSummary results={results} onAgain={() => setSession(null)} />}
      />
    );
  }

  const start = (ids: string[]) => {
    const rng = makeRng(randomSeed());
    const now = Date.now();
    const q = ids.map((id) => buildReviewItem(course.lessons[id]!, learner.lessons[id], rng, now)).filter((x): x is QueueItem => !!x);
    if (q.length) setSession(q);
  };
  const due = plan.reviews;
  const mastered = course.order.filter((id) => learner.lessons[id]?.masteredAt && course.lessons[id]!.problems.length > 0);
  const upcoming = mastered
    .filter((id) => !due.includes(id) && learner.lessons[id]?.srs)
    .sort((a, b) => learner.lessons[a]!.srs!.due - learner.lessons[b]!.srs!.due)
    .slice(0, 8);

  return (
    <div className="page page-narrow review-page">
      <header className="page-head">
        <span className="kicker">Spaced repetition</span>
        <h1>Review</h1>
        <p>
          What you have mastered fades unless you use it now and then. Each review is one fresh problem from a lesson you have mastered,
          and each one you get right pushes the next review further away.
        </p>
      </header>

      <section className="review-now">
        <p>
          {due.length > 0 ? (
            <>
              <strong>{due.length === 1 ? "One lesson is" : `${due.length} lessons are`} due.</strong> About {Math.max(2, Math.round(due.length * 2.5))} minutes.
              Reviews that also refresh other due lessons come first.
            </>
          ) : mastered.length ? (
            <><strong>Nothing is due.</strong> New lessons are the best use of your time right now.</>
          ) : (
            <><strong>Nothing to review yet.</strong> Master a lesson and it will appear here when it is time to review it.</>
          )}
        </p>
        {due.length > 0 && (
          <Button variant="primary" onClick={() => start(due.slice(0, 15))}>
            {due.length > 15 ? "Review the first 15" : "Start reviewing"}
          </Button>
        )}
      </section>

      {due.length > 0 && (
        <section className="review-list">
          <span className="kicker">Due</span>
          <ul>
            {due.map((id) => <ReviewRow key={id} id={id} due />)}
          </ul>
        </section>
      )}
      {upcoming.length > 0 && (
        <section className="review-list">
          <span className="kicker">Coming up</span>
          <ul>
            {upcoming.map((id) => <ReviewRow key={id} id={id} />)}
          </ul>
        </section>
      )}
      {mastered.length > 0 && (
        <section className="review-list">
          <span className="kicker">Free practice</span>
          <p className="review-note">
            Drill any mastered lesson with endless fresh variants. Drills are for you; they do not change the review schedule.
          </p>
          <ul>
            {mastered.slice(-24).reverse().map((id) => (
              <li key={id}>
                <span className="row-num">{lessonNumber(id)}</span>
                <Link to={`/drill/${id}`} className="row-title">{course.lessons[id]!.title}</Link>
                <span className="row-when">Drill</span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

function ReviewRow({ id, due }: { id: string; due?: boolean }) {
  const learner = useLearner();
  const meta = course.lessons[id]!;
  const srs = learner.lessons[id]!.srs!;
  const part = getPart(meta.part);
  const days = (srs.due - Date.now()) / 86_400_000;
  return (
    <li>
      <span className="row-num">{lessonNumber(id)}</span>
      <Link to={`/lesson/${id}`} className="row-title">{meta.title}</Link>
      <span className="dim row-sub">{part ? `Part ${partNumber(part.id)} · ${part.title}` : ""}</span>
      <span className="row-when" data-due={due || undefined}>
        {due ? (days < -1 ? `${Math.round(-days)} days overdue` : "due") : days < 1 ? "within a day" : `in ${Math.round(days)} day${Math.round(days) === 1 ? "" : "s"}`}
      </span>
    </li>
  );
}

function ReviewSummary({ results, onAgain }: { results: ItemResult[]; onAgain: () => void }) {
  const plan = usePlan();
  const first = results.filter((r) => !r.item.repair);
  const solid = first.filter((r) => r.credit === 1).length;
  const shaky = first.length - solid;
  return (
    <div className="summary">
      <SummaryHead kicker="Review" title={shaky === 0 ? "All solid" : "Review done"} tone="good">
        <p>
          {solid} of {first.length} solid{shaky > 0 ? `; ${shaky} shaky, and ${shaky === 1 ? "that one" : "those"} will come back sooner` : ""}.
          Solid reviews now wait longer than last time before they come around again.
        </p>
      </SummaryHead>
      <section className="summary-block">
        <span className="kicker">Reviewed</span>
        <ol className="result-list">
          {first.map((r, i) => (
            <li key={i} data-state={creditState(r.credit)}>
              <span className="result-n">{lessonNumber(r.item.lesson)}</span>
              <Link to={`/lesson/${r.item.lesson}`} className="result-name">{course.lessons[r.item.lesson]?.title}</Link>
              <span className="result-state">{r.credit === 1 ? "solid" : r.credit > 0 ? "shaky" : "forgotten"}</span>
              <span className="result-link" />
            </li>
          ))}
        </ol>
      </section>
      <div className="summary-actions">
        {plan.reviews.length > 0 && <Button onClick={onAgain}>{plan.reviews.length} more due</Button>}
        <Button variant="primary" to="/">Home</Button>
      </div>
    </div>
  );
}

export function DrillPage({ id }: { id: string }) {
  const meta = getLesson(id);
  const rng = useRef(makeRng(randomSeed())).current;
  const first = useRef<QueueItem | null>(null);
  if (!meta || !meta.problems.length) return <div className="page"><Empty title="Nothing to drill here" icon="compass" /></div>;
  first.current ??= buildDrillItem(meta, rng);
  return (
    <SessionRunner
      mode="drill"
      title={meta.title}
      subtitle={`Free practice · ${lessonNumber(id)}`}
      initialQueue={[first.current!]}
      endless={(results) => buildDrillItem(meta, rng, results[results.length - 1]?.item.problem)}
      exitTo={`/lesson/${id}`}
      summary={(results) => (
        <div className="summary">
          <SummaryHead kicker={`Free practice · ${lessonNumber(id)} ${meta.title}`} title={`${results.length} problem${results.length === 1 ? "" : "s"} worked`}>
            <p className="summary-score">{scoreLine(results)}</p>
            <p>Free practice does not change your review schedule; it is just for getting fluent.</p>
          </SummaryHead>
          <section className="summary-block">
            <span className="kicker">Problem by problem</span>
            <ResultList results={results} />
          </section>
          <div className="summary-actions">
            <Button to={`/lesson/${id}`}>Back to the lesson</Button>
            <Button variant="primary" to="/">Home</Button>
          </div>
        </div>
      )}
    />
  );
}

export function FrrPage({ id }: { id: string }) {
  const part = getPart(id);
  const learner = useLearner();
  const queue = useRef<QueueItem[] | null>(null);
  if (!part) return <div className="page"><Empty title="No such part" /></div>;
  if (!queue.current) {
    // Open once every core lesson is mastered (as on the part's page); a pass taken earlier would complete the part.
    const poll = partProgress(course, learner, id, Date.now()).poll;
    if (poll !== "FRR" && poll !== "GO") {
      return (
        <div className="page page-narrow">
          <Empty title="The part review is locked" icon="lock">
            It opens once every core lesson in this part is mastered.
            <div style={{ marginTop: "1rem" }}><Button to={`/part/${id}`}>Back to the part</Button></div>
          </Empty>
        </div>
      );
    }
  }
  queue.current ??= buildFrrQueue(course, id, makeRng(randomSeed()));
  return (
    <SessionRunner
      mode="frr"
      title={part.title}
      subtitle={`Part review · Part ${partNumber(id)}`}
      initialQueue={queue.current}
      exitTo={`/part/${id}`}
      summary={(results, session) => {
        const score = sessionScore(results);
        const ok = passed(score);
        const missed = [...new Set(results.filter((r) => r.credit < 1).map((r) => r.item.lesson))];
        store.log({ type: "frr_done", part: id, session, score, passed: ok, missed });
        return (
          <div className="summary">
            <SummaryHead kicker={`Part review · Part ${partNumber(id)} ${part.title}`} title={ok ? `Part ${partNumber(id)} passed` : "Not yet"} tone={ok ? "good" : "retry"}>
              <p className="summary-score">{scoreLine(results)}</p>
              <p>
                {ok
                  ? `${part.title} is signed off.`
                  : "The part review needs 80%. The lessons you missed have been added to your reviews; take the part review again after those."}
              </p>
            </SummaryHead>
            {missed.length > 0 && (
              <section className="summary-block">
                <span className="kicker">Added to your reviews</span>
                <LessonList ids={missed} />
              </section>
            )}
            <section className="summary-block">
              <span className="kicker">Problem by problem</span>
              <ResultList results={results} />
            </section>
            <div className="summary-actions">
              {missed.length > 0 && <Button to="/review">Go to reviews</Button>}
              <Button variant="primary" onClick={() => navigate("/")}>Home</Button>
            </div>
          </div>
        );
      }}
    />
  );
}

// ───────────────────────────── mixed practice ─────────────────────────────

/** Practice on anything already studied: problems and vocabulary, chosen by how each has gone before. */
export function MixPage() {
  const learner = useLearner();
  const [terms, setTerms] = useState<TermIndex | null>(null);
  const [session, setSession] = useState<QueueItem[] | null>(null);
  const [round, setRound] = useState(0);
  useEffect(() => {
    let live = true;
    loadTermIndex().then((t) => live && setTerms(t), () => live && setTerms([]));
    return () => {
      live = false;
    };
  }, []);
  const withTerms = learner.settings.practiceTerms !== false;
  const pool = useMemo(() => mixPool(course, learner, terms ?? [], Date.now(), withTerms), [learner, terms, withTerms]);
  const counts = mixCounts(pool);
  const start = () => {
    const q = buildMixQueue(mixPool(course, store.getSnapshot().state, terms ?? [], Date.now(), withTerms), makeRng(randomSeed()), MIX_LENGTH);
    if (!q.length) return;
    setRound((r) => r + 1);
    setSession(q);
  };

  if (session) {
    return (
      <SessionRunner
        key={round}
        mode="mix"
        title="Practice"
        subtitle={`${session.length} question${session.length === 1 ? "" : "s"} from what you have studied`}
        initialQueue={session}
        exitTo="/practice"
        summary={(results) => (
          <div className="summary">
            <SummaryHead kicker="Practice" title={`${results.length} question${results.length === 1 ? "" : "s"} done`}>
              <p className="summary-score">{scoreLine(results)}</p>
              <p>What you got right will come around again after a longer gap; what you missed comes back in the next session.</p>
            </SummaryHead>
            <section className="summary-block">
              <span className="kicker">Question by question</span>
              <ResultList results={results} />
            </section>
            <div className="summary-actions">
              <Button onClick={() => setSession(null)}>Done</Button>
              <Button variant="primary" onClick={() => start()}>Another {MIX_LENGTH}</Button>
            </div>
          </div>
        )}
      />
    );
  }

  const waiting = counts.missed + counts.due;

  return (
    <div className="page page-narrow review-page">
      <header className="page-head">
        <span className="kicker">Spaced repetition</span>
        <h1>Practice</h1>
        <p>
          Questions from everything you have read so far, mastered or not: problems with fresh numbers, and some multiple choice on
          the vocabulary. What you get right comes around again after a longer gap each time (a day, then 3, 7, 16, 35 and 75 days);
          what you miss comes straight back.
        </p>
      </header>

      <section className="review-now">
        {terms === null ? (
          <Spinner />
        ) : pool.length === 0 ? (
          <p>
            <strong>Nothing to practice yet.</strong> Read a section of a lesson through and its problems and terms will appear here.{" "}
            <Link to="/contents" className="text-link">Contents</Link>
          </p>
        ) : (
          <>
            <p>
              <strong>
                {waiting > 0 ? `${waiting} ${waiting === 1 ? "question is" : "questions are"} due.` : counts.new > 0 ? "Nothing is due." : "Nothing is due, and you have tried everything."}
              </strong>{" "}
              {waiting === 0 && counts.new > 0 && `${counts.new} you have not tried yet. `}
              {waiting === 0 && counts.new === 0 && "A session now would repeat what comes around soonest. "}
              The pool is {counts.problems} kind{counts.problems === 1 ? "" : "s"} of problem{counts.terms > 0 && ` and ${counts.terms} term${counts.terms === 1 ? "" : "s"}`} from{" "}
              {counts.lessons} lesson{counts.lessons === 1 ? "" : "s"}.
            </p>
            <Button variant="primary" onClick={start}>
              Start {Math.min(MIX_LENGTH, pool.length)} question{Math.min(MIX_LENGTH, pool.length) === 1 ? "" : "s"}
            </Button>
          </>
        )}
      </section>

      <section className="mix-options">
        <label className="mix-toggle">
          <input type="checkbox" checked={withTerms} onChange={(e) => store.log({ type: "setting", key: "practiceTerms", value: e.target.checked })} />
          <span>Include multiple choice on vocabulary (at most 3 questions in 10)</span>
        </label>
        <p className="dim">
          This is separate from <Link to="/review" className="text-link">Review</Link>, which keeps mastered lessons from fading and decides when they come up again.
          Practice does not change that schedule.
        </p>
      </section>
    </div>
  );
}

const MIX_LENGTH = 10;
