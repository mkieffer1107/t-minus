/**
 * What should the learner do next, and are they on pace?
 *
 * Mirrors the Math Academy task mix: a few due reviews, anything that needs a
 * retry, then new lessons from the knowledge frontier — offered from different
 * parts of the course so there is always a choice of what to work on.
 */
import type { Course, LessonMeta } from "../types";
import { DAY } from "./srs";
import { dayKey, isDue, lessonStatus, type DayStats, type LearnerState } from "./state";

export type PaceStatus = "no-goal" | "not-started" | "ahead" | "on-track" | "behind" | "done" | "overdue";

export interface Pace {
  goalDate: string | null;
  /** Calendar days left including today (null without a goal). */
  daysLeft: number | null;
  /** Minutes of core content not yet mastered. */
  remainingMinutes: number;
  remainingLessons: number;
  /** Content-minutes per day needed to make the goal. */
  neededPerDay: number | null;
  /** Content-minutes mastered per day over the last week. */
  recentPerDay: number;
  /** Finish date at the recent pace. */
  projected: string | null;
  /** Projected finish relative to goal, in days (positive = early). */
  slackDays: number | null;
  status: PaceStatus;
}

export interface Plan {
  /** Mastered lessons due for review, best-first. */
  reviews: string[];
  /** Failed lessons that are ready for another attempt. */
  retries: string[];
  /** Failed lessons still cooling off. */
  cooling: string[];
  /** Started but not yet mastered. */
  inProgress: string[];
  /** Every unlocked, unmastered lesson in recommended order. */
  frontier: string[];
  /** A short, varied list to pick from (at most four, from different parts). */
  suggested: string[];
  /** Parts whose flight readiness review can be taken. */
  frrReady: string[];
  pace: Pace;
  today: { day: string; targetMinutes: number; doneMinutes: number; lessons: number; reviews: number; problems: number; ms: number };
}

export const DEFAULT_DAILY_MINUTES = 120;

const midnight = (t: number) => {
  const d = new Date(t);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
};
export const parseDay = (day: string) => new Date(`${day}T00:00:00`).getTime();

export function computePace(course: Course, state: LearnerState, now: number): Pace {
  const core = Object.values(course.lessons).filter((l) => l.ready && l.tier === "core");
  const remaining = core.filter((l) => !state.lessons[l.id]?.masteredAt);
  const remainingMinutes = remaining.reduce((n, l) => n + l.minutes, 0);
  const goalDate = typeof state.settings.goalDate === "string" && state.settings.goalDate ? state.settings.goalDate : null;

  const today = midnight(now);
  let recent = 0;
  for (let i = 0; i < 7; i++) recent += state.days[dayKey(today - i * DAY + DAY / 2)]?.minutes ?? 0;
  // Whole days between two midnights: round, since a day the clocks change is 23 or 25 hours long.
  const activeSpan = state.firstAt ? Math.min(7, Math.round((today - midnight(state.firstAt)) / DAY) + 1) : 0;
  const recentPerDay = activeSpan > 0 ? recent / activeSpan : 0;

  const projected = recentPerDay > 0 && remainingMinutes > 0 ? dayKey(today + Math.ceil(remainingMinutes / recentPerDay) * DAY + DAY / 2) : null;

  let daysLeft: number | null = null;
  let neededPerDay: number | null = null;
  let slackDays: number | null = null;
  let status: PaceStatus = "no-goal";
  if (remainingMinutes === 0 && core.length > 0) status = "done";
  else if (goalDate) {
    const goal = parseDay(goalDate);
    daysLeft = Math.round((goal - today) / DAY) + 1;
    if (daysLeft <= 0) {
      status = "overdue";
      daysLeft = 0;
    } else {
      neededPerDay = remainingMinutes / daysLeft;
      if (!state.firstAt || recentPerDay === 0) status = state.totals.mastered === 0 ? "not-started" : "behind";
      else {
        slackDays = Math.round((goal - parseDay(projected!)) / DAY);
        status = slackDays >= 2 ? "ahead" : slackDays >= -1 ? "on-track" : "behind";
      }
    }
  }
  return {
    goalDate, daysLeft, remainingMinutes, remainingLessons: remaining.length, neededPerDay, recentPerDay, projected, slackDays, status,
  };
}

export function computePlan(course: Course, state: LearnerState, now: number): Plan {
  const reviews: string[] = [];
  const retries: string[] = [];
  const cooling: string[] = [];
  const inProgress: string[] = [];
  const frontier: string[] = [];

  for (const id of course.order) {
    const meta = course.lessons[id]!;
    if (!meta.ready) continue;
    const status = lessonStatus(course, state, id, now);
    if (status === "mastered") {
      if (isDue(state, id, now)) reviews.push(id);
      continue;
    }
    if (status === "locked") continue;
    if (status === "cooldown") {
      cooling.push(id);
      continue;
    }
    if (status === "retry") retries.push(id);
    if (status === "in-progress") inProgress.push(id);
    frontier.push(id);
  }

  // Repetition compression: review first the lesson whose practice also refreshes other due lessons.
  const due = new Set(reviews);
  const coverage = (meta: LessonMeta) => meta.exercises.reduce((n, e) => n + (due.has(e.id) ? e.w : 0), 0);
  const overdue = (id: string) => {
    const s = state.lessons[id]!.srs!;
    return (now - s.due) / Math.max(DAY, s.due - s.last);
  };
  reviews.sort((a, b) => coverage(course.lessons[b]!) - coverage(course.lessons[a]!) || overdue(b) - overdue(a));

  // Suggested: retries and in-progress first, then the next lesson of up to three other parts.
  const suggested: string[] = [];
  const partsUsed = new Set<string>();
  const add = (id: string) => {
    if (suggested.length >= 4 || suggested.includes(id)) return;
    suggested.push(id);
    partsUsed.add(course.lessons[id]!.part);
  };
  retries.forEach(add);
  inProgress.forEach(add);
  const fresh = frontier.filter((id) => !suggested.includes(id));
  const coreFirst = [...fresh.filter((id) => course.lessons[id]!.tier === "core"), ...fresh.filter((id) => course.lessons[id]!.tier !== "core")];
  for (const id of coreFirst) if (!partsUsed.has(course.lessons[id]!.part)) add(id);
  for (const id of coreFirst) add(id);

  const frrReady = course.parts
    .filter((p) => {
      const core = p.lessons.map((id) => course.lessons[id]!).filter((l) => l.ready && l.tier === "core");
      if (core.length < 2 || !core.some((l) => l.problems.length > 0)) return false;
      return core.every((l) => state.lessons[l.id]?.masteredAt) && !state.parts[p.id]?.frr.passedAt;
    })
    .map((p) => p.id);

  const pace = computePace(course, state, now);
  const day = dayKey(now);
  const d: DayStats | undefined = state.days[day];
  return {
    reviews, retries, cooling, inProgress, frontier, suggested, frrReady, pace,
    today: {
      day,
      targetMinutes: Math.round(pace.neededPerDay ?? DEFAULT_DAILY_MINUTES),
      doneMinutes: d?.minutes ?? 0,
      lessons: d?.lessons ?? 0,
      reviews: d?.reviews ?? 0,
      problems: d?.problems ?? 0,
      ms: d?.ms ?? 0,
    },
  };
}

/** The last n days, oldest first, with empty days filled in. */
export function recentDays(state: LearnerState, n: number, now: number): DayStats[] {
  const out: DayStats[] = [];
  const today = midnight(now);
  for (let i = n - 1; i >= 0; i--) {
    const key = dayKey(today - i * DAY + DAY / 2);
    out.push(state.days[key] ?? { day: key, pages: 0, lessons: 0, problems: 0, credit: 0, reviews: 0, ms: 0, minutes: 0 });
  }
  return out;
}

export interface PartProgress {
  total: number;
  mastered: number;
  core: number;
  coreMastered: number;
  minutes: number;
  minutesMastered: number;
  due: number;
  frrPassed: boolean;
  /** STANDBY → IN WORK → FRR (ready for review) → GO */
  poll: "STANDBY" | "IN WORK" | "FRR" | "GO";
}

export function partProgress(course: Course, state: LearnerState, partId: string, now: number): PartProgress {
  const part = course.parts.find((p) => p.id === partId)!;
  const lessons = part.lessons.map((id) => course.lessons[id]!).filter((l) => l.ready);
  const m = (l: LessonMeta) => !!state.lessons[l.id]?.masteredAt;
  const core = lessons.filter((l) => l.tier === "core");
  const mastered = lessons.filter(m);
  const coreMastered = core.filter(m).length;
  const frrPassed = !!state.parts[partId]?.frr.passedAt;
  const started = lessons.some((l) => state.lessons[l.id]?.lastActivity);
  const needsFrr = core.length >= 2 && core.some((l) => l.problems.length > 0);
  const allCore = core.length > 0 && coreMastered === core.length;
  return {
    total: lessons.length,
    mastered: mastered.length,
    core: core.length,
    coreMastered,
    minutes: lessons.reduce((n, l) => n + l.minutes, 0),
    minutesMastered: mastered.reduce((n, l) => n + l.minutes, 0),
    due: lessons.filter((l) => isDue(state, l.id, now)).length,
    frrPassed,
    poll: allCore ? (frrPassed || !needsFrr ? "GO" : "FRR") : started ? "IN WORK" : "STANDBY",
  };
}
