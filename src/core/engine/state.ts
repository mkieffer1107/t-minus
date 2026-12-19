/**
 * Learner state = a pure function of the event log.
 *
 * The app never stores "progress"; it stores what happened (events) and derives
 * everything else here. That keeps the browser, the server and the report CLI
 * in agreement, makes export/import a simple union of events, and lets an agent
 * re-interpret history if the model changes.
 */
import type { Course, LessonMeta, ProgressEvent } from "../types";
import { DAY, applyImplicit, applyPenalty, applyReview, initSrs, type Srs } from "./srs";

export const PASS_SCORE = 0.8;

export interface TemplateStat {
  /** Times seen. */
  n: number;
  /** Sum of credit earned. */
  credit: number;
  misses: number;
  last: number;
  lastCredit: number;
  /** Right first time, this many times running (0 after a miss). */
  run: number;
}

/** How the learner has done on one glossary term in mixed practice. */
export interface RecallStat {
  n: number;
  run: number;
  last: number;
}

export interface Note {
  id: string;
  t: number;
  kind: "note" | "question";
  text: string;
  resolved: boolean;
}

export interface LessonState {
  id: string;
  /** section id → time first read */
  sections: Record<string, number>;
  readAt: number | null;
  practice: { tries: number; fails: number; lastScore: number | null; bestScore: number; lastAt: number | null };
  masteredAt: number | null;
  /** How mastery was first earned. */
  masteredBy: "practice" | "testout" | "retry" | "lab" | null;
  failedAt: number | null;
  /** Other tasks finished since the last failed attempt (for the retry cooldown). */
  tasksSinceFail: number;
  srs: Srs | null;
  reviews: number;
  templates: Record<string, TemplateStat>;
  /** term id → mixed-practice record */
  recalls: Record<string, RecallStat>;
  thinks: Record<string, number>;
  steps: Record<string, boolean>;
  measures: Record<string, string>;
  labDoneAt: number | null;
  timeMs: number;
  notes: Note[];
  lastActivity: number | null;
}

export interface DayStats {
  day: string;
  /** Lesson sections ("pages") read for the first time. */
  pages: number;
  /** Lessons mastered. */
  lessons: number;
  problems: number;
  /** Sum of credit (first-try right = 1, second try = 0.5). */
  credit: number;
  reviews: number;
  ms: number;
  /** Minutes of course content mastered (the pacing unit). */
  minutes: number;
}

export interface PartState {
  frr: { tries: number; lastScore: number | null; lastAt: number | null; passedAt: number | null; missed: string[] };
}

export interface Settings {
  /** Target completion date, YYYY-MM-DD. */
  goalDate?: string;
  /** Read and practise any lesson regardless of prerequisites. */
  freeRoam?: boolean;
  [key: string]: unknown;
}

export interface LearnerState {
  lessons: Record<string, LessonState>;
  parts: Record<string, PartState>;
  settings: Settings;
  days: Record<string, DayStats>;
  totals: { mastered: number; pages: number; problems: number; credit: number; reviews: number; ms: number; minutes: number };
  streak: { current: number; best: number };
  firstAt: number | null;
  lastAt: number | null;
  events: number;
}

export function dayKey(t: number): string {
  const d = new Date(t);
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${dd}`;
}

/**
 * `dayKey` that remembers the local day it last computed (from its midnight to the next): the reducer
 * walks the log in time order, so nearly every event falls on the same day as the one before. Made
 * fresh for each pass, so a change of time zone between passes is seen.
 */
function dayKeyCached(): (t: number) => string {
  let from = Infinity;
  let to = -Infinity;
  let key = "";
  return (t) => {
    if (t >= from && t < to) return key;
    const d = new Date(t);
    from = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
    to = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1).getTime();
    key = dayKey(t);
    return key;
  };
}

export function emptyLesson(id: string): LessonState {
  return {
    id, sections: {}, readAt: null,
    practice: { tries: 0, fails: 0, lastScore: null, bestScore: 0, lastAt: null },
    masteredAt: null, masteredBy: null, failedAt: null, tasksSinceFail: 0, srs: null, reviews: 0,
    templates: {}, recalls: {}, thinks: {}, steps: {}, measures: {}, labDoneAt: null, timeMs: 0, notes: [], lastActivity: null,
  };
}

function emptyDay(day: string): DayStats {
  return { day, pages: 0, lessons: 0, problems: 0, credit: 0, reviews: 0, ms: 0, minutes: 0 };
}

/** Lab/project lessons need their checklist done; lessons with problems need a passed practice. */
export function needsLab(meta: LessonMeta): boolean {
  return meta.kind !== "lesson";
}
export function needsPractice(meta: LessonMeta): boolean {
  return meta.problems.length > 0;
}

const isText = (v: unknown): v is string => typeof v === "string";
const isNum = (v: unknown): v is number => typeof v === "number" && Number.isFinite(v);
/** A moment a Date can hold, after 1970. */
const isTime = (v: unknown): v is number => isNum(v) && v > 0 && v <= 8.64e15;

/**
 * Does the event carry, with the right types, the fields the reducer reads? The log is append-only and
 * may hold an event written by hand or imported from a file; one the reducer cannot read (an `frr_done`
 * without `missed`, a `note` without `text`, an `attempt` whose credit is not a number) is skipped,
 * rather than breaking every figure derived from the log. Every event the app writes passes.
 */
export function readableEvent(e: ProgressEvent): boolean {
  if (!e || typeof e !== "object" || !isTime(e.t) || !isText(e.id)) return false;
  switch (e.type) {
    case "section_read": return isText(e.lesson) && isText(e.section);
    case "think_reveal": return isText(e.lesson) && isText(e.block) && (e.note === undefined || e.note === null || isText(e.note));
    case "attempt": return isText(e.lesson) && isText(e.problem) && isNum(e.credit);
    case "recall": return isText(e.lesson) && isText(e.term);
    case "practice_done": return isText(e.lesson) && isNum(e.score);
    case "review_done": return isText(e.lesson) && isNum(e.score);
    case "frr_done": return isText(e.part) && isNum(e.score) && Array.isArray(e.missed) && e.missed.every(isText);
    case "lab_step": return isText(e.lesson) && isText(e.step);
    case "lab_measure": return isText(e.lesson) && isText(e.measure);
    case "lab_done": return isText(e.lesson);
    case "time": return isNum(e.ms) && (e.lesson === undefined || e.lesson === null || isText(e.lesson));
    case "note": return isText(e.lesson) && isText(e.text) && (e.ref === undefined || e.ref === null || isText(e.ref));
    case "setting": return isText(e.key);
    default: return isText(e.type);
  }
}

export function reduce(course: Course, eventsIn: readonly ProgressEvent[]): LearnerState {
  const events = eventsIn.filter(readableEvent).sort((a, b) => a.t - b.t || (a.id < b.id ? -1 : 1));
  let resetAt = -Infinity;
  for (const e of events) if (e.type === "reset") resetAt = e.t;

  const state: LearnerState = {
    lessons: {}, parts: {}, settings: {}, days: {},
    totals: { mastered: 0, pages: 0, problems: 0, credit: 0, reviews: 0, ms: 0, minutes: 0 },
    streak: { current: 0, best: 0 }, firstAt: null, lastAt: null, events: 0,
  };
  const dayOf = dayKeyCached();
  const L = (id: string) => (state.lessons[id] ??= emptyLesson(id));
  const D = (t: number) => {
    const k = dayOf(t);
    return (state.days[k] ??= emptyDay(k));
  };
  const P = (id: string) => (state.parts[id] ??= { frr: { tries: 0, lastScore: null, lastAt: null, passedAt: null, missed: [] } });

  /** Something was completed: it counts toward other lessons' retry cooldown. */
  const taskDone = (except: string) => {
    for (const l of Object.values(state.lessons)) if (l.failedAt && l.id !== except) l.tasksSinceFail++;
  };

  const master = (ls: LessonState, meta: LessonMeta, t: number, by: LessonState["masteredBy"], score: number) => {
    if (ls.masteredAt) return;
    ls.masteredAt = t;
    ls.masteredBy = by;
    ls.failedAt = null;
    ls.srs = needsPractice(meta) ? initSrs(t, score) : null;
    const d = D(t);
    d.lessons++;
    d.minutes += meta.minutes;
    state.totals.mastered++;
    state.totals.minutes += meta.minutes;
  };

  /** Practising a lesson is partial practice of the lessons it builds on (and a miss is a warning sign for them). */
  const ripple = (meta: LessonMeta, t: number, good: boolean) => {
    for (const { id, w } of meta.exercises) {
      const target = state.lessons[id];
      if (!target?.srs) continue;
      target.srs = good ? applyImplicit(target.srs, t, w) : target.srs;
    }
    if (!good) {
      // Trouble with a lesson pulls reviews of what depends on it forward.
      for (const dep of meta.dependents) {
        const target = state.lessons[dep];
        if (target?.srs && course.lessons[dep]?.exercises.some((e) => e.id === meta.id)) target.srs = applyPenalty(target.srs, t);
      }
    }
  };

  // Looking through a lesson is not studying it. Time on a lesson's page counts only on a day when the
  // learner also did something in that lesson (read a section through, answered, revealed, ticked a lab
  // step, wrote a note); until then it waits here, and is dropped if nothing follows that day.
  const held = new Map<string, number>();
  const engaged = new Set<string>();
  const countTime = (lesson: string | undefined, t: number, ms: number) => {
    if (lesson && course.lessons[lesson]) L(lesson).timeMs += ms;
    D(t).ms += ms;
    state.totals.ms += ms;
  };
  const engage = (lesson: string, t: number) => {
    const key = `${lesson}|${dayOf(t)}`;
    if (engaged.has(key)) return;
    engaged.add(key);
    const ms = held.get(key);
    if (ms) countTime(lesson, t, ms);
    held.delete(key);
  };

  for (const e of events) {
    if (e.type === "setting") {
      state.settings[e.key] = e.value;
      continue;
    }
    if (e.t < resetAt || e.type === "reset") continue;
    state.events++;
    state.firstAt ??= e.t;
    state.lastAt = e.t;

    if (e.type !== "time" && e.type !== "frr_done" && e.lesson && course.lessons[e.lesson]) engage(e.lesson, e.t);

    switch (e.type) {
      case "section_read": {
        const meta = course.lessons[e.lesson];
        if (!meta) break;
        const ls = L(e.lesson);
        ls.lastActivity = e.t;
        if (ls.sections[e.section] === undefined) {
          ls.sections[e.section] = e.t;
          D(e.t).pages++;
          state.totals.pages++;
        }
        if (!ls.readAt && meta.sections.length > 0 && meta.sections.every((s) => ls.sections[s.id] !== undefined)) ls.readAt = e.t;
        break;
      }
      case "think_reveal":
        if (course.lessons[e.lesson]) L(e.lesson).thinks[e.block] ??= e.t;
        break;
      case "attempt": {
        if (!course.lessons[e.lesson]) break;
        const ls = L(e.lesson);
        ls.lastActivity = e.t;
        const s = (ls.templates[e.problem] ??= { n: 0, credit: 0, misses: 0, last: 0, lastCredit: 0, run: 0 });
        s.n++;
        s.run = e.credit === 1 ? s.run + 1 : 0;
        s.credit += e.credit;
        if (e.credit < 1) s.misses++;
        s.last = e.t;
        s.lastCredit = e.credit;
        const d = D(e.t);
        d.problems++;
        d.credit += e.credit;
        state.totals.problems++;
        state.totals.credit += e.credit;
        break;
      }
      case "recall": {
        if (!course.lessons[e.lesson]) break;
        const ls = L(e.lesson);
        ls.lastActivity = e.t;
        const s = (ls.recalls[e.term] ??= { n: 0, run: 0, last: 0 });
        s.n++;
        s.run = e.correct ? s.run + 1 : 0;
        s.last = e.t;
        const d = D(e.t);
        d.problems++;
        d.credit += e.correct ? 1 : 0;
        state.totals.problems++;
        state.totals.credit += e.correct ? 1 : 0;
        break;
      }
      case "practice_done": {
        const meta = course.lessons[e.lesson];
        if (!meta) break;
        const ls = L(e.lesson);
        ls.lastActivity = e.t;
        ls.practice.tries++;
        ls.practice.lastScore = e.score;
        ls.practice.bestScore = Math.max(ls.practice.bestScore, e.score);
        ls.practice.lastAt = e.t;
        taskDone(e.lesson);
        if (e.passed) {
          if (ls.masteredAt && ls.srs) {
            // Re-practising a mastered lesson counts as a review.
            ls.srs = applyReview(ls.srs, e.t, e.score);
          } else if (!needsLab(meta) || ls.labDoneAt) {
            master(ls, meta, e.t, e.mode, e.score);
          } else {
            ls.failedAt = null;
          }
          ripple(meta, e.t, true);
        } else {
          ls.practice.fails++;
          if (!ls.masteredAt) {
            ls.failedAt = e.t;
            ls.tasksSinceFail = 0;
          } else if (ls.srs) ls.srs = applyReview(ls.srs, e.t, e.score);
          ripple(meta, e.t, false);
        }
        break;
      }
      case "review_done": {
        const meta = course.lessons[e.lesson];
        if (!meta) break;
        const ls = L(e.lesson);
        ls.lastActivity = e.t;
        ls.reviews++;
        if (ls.srs) ls.srs = applyReview(ls.srs, e.t, e.score);
        D(e.t).reviews++;
        state.totals.reviews++;
        taskDone(e.lesson);
        ripple(meta, e.t, e.score >= PASS_SCORE);
        break;
      }
      case "frr_done": {
        if (!course.parts.some((p) => p.id === e.part)) break;
        const ps = P(e.part);
        ps.frr.tries++;
        ps.frr.lastScore = e.score;
        ps.frr.lastAt = e.t;
        ps.frr.missed = e.missed;
        if (e.passed) ps.frr.passedAt ??= e.t;
        // Anything missed on the readiness review comes straight back for review.
        for (const id of e.missed) {
          const ls = state.lessons[id];
          if (ls?.srs) ls.srs = { ...ls.srs, due: Math.min(ls.srs.due, e.t) };
        }
        taskDone("");
        break;
      }
      case "lab_step":
        if (course.lessons[e.lesson]) {
          const ls = L(e.lesson);
          ls.steps[e.step] = e.done;
          ls.lastActivity = e.t;
        }
        break;
      case "lab_measure":
        if (course.lessons[e.lesson]) L(e.lesson).measures[e.measure] = e.value;
        break;
      case "lab_done": {
        const meta = course.lessons[e.lesson];
        if (!meta) break;
        const ls = L(e.lesson);
        ls.labDoneAt ??= e.t;
        ls.lastActivity = e.t;
        taskDone(e.lesson);
        if (!ls.masteredAt && (!needsPractice(meta) || (ls.practice.lastScore ?? 0) >= PASS_SCORE)) {
          master(ls, meta, e.t, "lab", ls.practice.lastScore ?? 1);
        }
        break;
      }
      case "time": {
        const key = `${e.lesson}|${dayOf(e.t)}`;
        const page = (e.scope === "read" || e.scope === "lab") && e.lesson && course.lessons[e.lesson];
        if (page && !engaged.has(key)) held.set(key, (held.get(key) ?? 0) + e.ms);
        else countTime(e.lesson, e.t, e.ms);
        break;
      }
      case "note": {
        if (!course.lessons[e.lesson]) break;
        const ls = L(e.lesson);
        if (e.ref) {
          const n = ls.notes.find((x) => x.id === e.ref);
          if (n) {
            if (e.text) n.text = e.text;
            if (e.resolved !== undefined) n.resolved = e.resolved;
            if (e.text === "" && e.resolved === undefined) ls.notes = ls.notes.filter((x) => x.id !== e.ref);
          }
        } else if (e.text.trim()) ls.notes.push({ id: e.id, t: e.t, kind: e.kind, text: e.text, resolved: !!e.resolved });
        break;
      }
    }
  }

  // Streak: consecutive active days.
  const active = Object.values(state.days)
    .filter((d) => d.pages + d.problems + d.reviews + d.lessons > 0)
    .map((d) => d.day)
    .sort();
  let best = 0;
  let run = 0;
  let prev: number | null = null;
  for (const day of active) {
    const t = new Date(`${day}T12:00:00`).getTime();
    run = prev !== null && Math.round((t - prev) / DAY) === 1 ? run + 1 : 1;
    best = Math.max(best, run);
    prev = t;
  }
  state.streak.best = best;
  state.streak.current = run;
  return state;
}

/** The current streak only counts if it reaches today or yesterday. */
export function liveStreak(state: LearnerState, now: number): number {
  const today = dayKey(now);
  // Noon yesterday: 24 hours ago is not always yesterday, around a change of the clocks it can be today or the day before.
  const at = new Date(now);
  const yesterday = dayKey(new Date(at.getFullYear(), at.getMonth(), at.getDate() - 1, 12).getTime());
  const days = Object.values(state.days).filter((d) => d.pages + d.problems + d.reviews + d.lessons > 0).map((d) => d.day);
  if (!days.includes(today) && !days.includes(yesterday)) return 0;
  return state.streak.current;
}

// ───────────────────────────── status ─────────────────────────────

export type LessonStatus = "locked" | "available" | "in-progress" | "cooldown" | "retry" | "mastered";

/** After a failed practice the lesson returns once you have done two other things, or eight hours have passed. */
export const RETRY_TASKS = 2;
export const RETRY_MS = 8 * 3600 * 1000;

export function prereqsMet(course: Course, state: LearnerState, id: string): boolean {
  if (state.settings.freeRoam) return true;
  const meta = course.lessons[id];
  if (!meta) return false;
  return meta.prereqs.every((p) => !course.lessons[p]?.ready || !!state.lessons[p]?.masteredAt);
}

export function missingPrereqs(course: Course, state: LearnerState, id: string): string[] {
  const meta = course.lessons[id];
  if (!meta) return [];
  return meta.prereqs.filter((p) => course.lessons[p]?.ready && !state.lessons[p]?.masteredAt);
}

export function lessonStatus(course: Course, state: LearnerState, id: string, now: number): LessonStatus {
  const ls = state.lessons[id];
  if (ls?.masteredAt) return "mastered";
  if (!prereqsMet(course, state, id)) return "locked";
  if (ls?.failedAt) {
    return ls.tasksSinceFail >= RETRY_TASKS || now - ls.failedAt >= RETRY_MS ? "retry" : "cooldown";
  }
  if (ls && (Object.keys(ls.sections).length > 0 || ls.practice.tries > 0 || Object.keys(ls.steps).length > 0)) return "in-progress";
  return "available";
}

export function isDue(state: LearnerState, id: string, now: number): boolean {
  const srs = state.lessons[id]?.srs;
  return !!srs && srs.due <= now;
}

/** Fraction of a lesson's sections that have been read. */
export function readFraction(meta: LessonMeta, ls: LessonState | undefined): number {
  if (!meta.sections.length) return 0;
  if (!ls) return 0;
  return meta.sections.filter((s) => ls.sections[s.id] !== undefined).length / meta.sections.length;
}
