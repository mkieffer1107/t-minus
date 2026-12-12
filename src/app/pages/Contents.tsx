import type { ReactNode } from "react";
import { partProgress, type PartProgress } from "../../core/engine/plan";
import { isDue, lessonStatus, type LearnerState, type LessonStatus } from "../../core/engine/state";
import type { LessonMeta, PartMeta } from "../../core/types";
import { course, lessonNumber, partNumber } from "../course";
import { Link } from "../router";
import { useLearner, useNow, usePlan } from "../store";
import { Badge } from "../ui/primitives";
import { FirstTarget, hoursShort, plural, readyLessons, Standing } from "./Home";

const PART_STATUS: Record<PartProgress["poll"], string> = {
  STANDBY: "Not started",
  "IN WORK": "In progress",
  FRR: "Ready for review",
  GO: "Complete",
};

/** The book's table of contents: every part with its lessons, each marked with where the reader stands. */
export function ContentsPage() {
  const learner = useLearner();
  const plan = usePlan();
  const now = useNow();
  const lessons = readyLessons();
  const totalMinutes = lessons.reduce((n, l) => n + l.minutes, 0);
  const next = plan.reviews.length ? null : (plan.retries[0] ?? plan.inProgress[0] ?? plan.suggested[0] ?? plan.frontier[0] ?? null);
  return (
    <div className="page contents-page">
      <header className="page-head">
        <h1>Contents</h1>
        <p>
          {lessons.length} lessons in {course.parts.length} parts, about {Math.round(totalMinutes / 60)} hours of reading and practice. Any unlocked lesson may be
          taken in any order; the <Link to="/map" className="text-link">map</Link> shows what each one builds on.
        </p>
      </header>
      {learner.events === 0 ? (
        <FirstTarget pace={plan.pace} totalMinutes={totalMinutes} />
      ) : (
        <Standing learner={learner} plan={plan} now={now} totalMinutes={totalMinutes} total={lessons.length} />
      )}
      <section className="contents" aria-label="Parts and lessons">
        <div className="contents-head">
          <span className="contents-key">
            <span><i className="tmark tmark-done">✓</i> mastered</span>
            <span><i className="tmark tmark-going" /> in progress</span>
            <span><i className="tmark tmark-due">due</i> review due</span>
            <span><i className="tmark-locked-key">Aa</i> not yet unlocked</span>
          </span>
        </div>
        <div className="contents-cols">
          {course.parts.map((p) => (
            <PartEntry key={p.id} part={p} learner={learner} now={now} next={next} />
          ))}
        </div>
      </section>

      <footer className="home-colophon">
        <p>
          Set in Source Serif 4, with Inter for the controls, JetBrains Mono for numbers and WDXL Lubrifont for labels.
          Your progress is kept on this device and can be exported from <Link to="/progress" className="text-link">Progress</Link>.
        </p>
      </footer>
    </div>
  );
}

function PartEntry({ part, learner, now, next }: { part: PartMeta; learner: LearnerState; now: number; next: string | null }) {
  const pp = partProgress(course, learner, part.id, now);
  const lessons = part.lessons.map((id) => course.lessons[id]!).filter((l) => l.ready);
  return (
    <section className="toc-part" data-status={pp.poll}>
      <Link to={`/part/${part.id}`} className="toc-part-head">
        <span className="kicker toc-part-num">Part {partNumber(part.id)}</span>
        <h3>{part.title}</h3>
      </Link>
      <div className="toc-part-meta">
        <span>{plural(lessons.length, "lesson")}</span>
        <span>{hoursShort(pp.minutes)}</span>
        {pp.poll === "FRR" ? (
          <Link to={`/part/${part.id}/review`} className="text-link">Ready for review</Link>
        ) : (
          <span data-status={pp.poll}>{PART_STATUS[pp.poll]}</span>
        )}
        {pp.mastered > 0 && pp.poll !== "GO" && <span className="num">{pp.mastered}/{pp.total}</span>}
      </div>
      <ol className="toc-lessons">
        {lessons.map((l) => (
          <LessonEntry key={l.id} meta={l} status={lessonStatus(course, learner, l.id, now)} due={isDue(learner, l.id, now)} next={l.id === next} />
        ))}
      </ol>
    </section>
  );
}

const STATUS_TITLE: Record<LessonStatus, string> = {
  locked: "Not yet unlocked: master its prerequisites first",
  available: "",
  "in-progress": "In progress",
  cooldown: "Resting before a retry",
  retry: "Ready to retry",
  mastered: "Mastered",
};

function LessonEntry({ meta, status, due, next }: { meta: LessonMeta; status: LessonStatus; due: boolean; next: boolean }) {
  let mark: ReactNode = null;
  if (status === "mastered" && due) mark = <i className="tmark tmark-due">due</i>;
  else if (status === "mastered") mark = <i className="tmark tmark-done">✓</i>;
  else if (status === "in-progress") mark = <i className="tmark tmark-going" />;
  else if (status === "retry") mark = <i className="tmark tmark-retry">retry</i>;
  else if (status === "cooldown") mark = <i className="tmark tmark-rest">resting</i>;
  const title = [STATUS_TITLE[status], due ? "review due" : ""].filter(Boolean).join(", ");
  return (
    <li className="toc-lesson" data-status={status} data-next={next || undefined} title={title || undefined}>
      <span className="toc-lesson-num">{lessonNumber(meta.id)}</span>
      <span className="toc-lesson-title">
        <Link to={`/lesson/${meta.id}`}>{meta.title}</Link>
        {meta.kind !== "lesson" && <Badge>{meta.kind === "lab" ? "Lab" : "Project"}</Badge>}
        {next && <span className="toc-next">next</span>}
      </span>
      <span className="toc-lesson-mark" aria-label={title || undefined}>{mark}</span>
    </li>
  );
}
