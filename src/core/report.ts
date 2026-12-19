/**
 * Progress report — the agent-facing view of a learner.
 *
 * Built from the raw event log by the same reducer the app uses. Available as
 *   bun run report            (Markdown, from data/tminus.db)
 *   bun run report --json
 *   bun run report --file export.json   (from an in-app export)
 *   GET /api/report  ·  GET /api/report.json
 *
 * The point is to let a tutor (human or AI) answer: where is this learner, are
 * they on pace, what are they struggling with, what did they ask, and what in
 * the course should change because of it?
 */
import { computePlan, partProgress, recentDays, type Pace } from "./engine/plan";
import { intervalDays } from "./engine/srs";
import { dayKey, liveStreak, readableEvent, reduce, type DayStats, type LearnerState } from "./engine/state";
import { formatDuration, formatMinutes } from "./format";
import type { Course, ProgressEvent } from "./types";

/** The engine's internal part states, in the words shown to people. */
const STATUS_WORDS: Record<string, string> = { STANDBY: "not started", "IN WORK": "in progress", FRR: "ready for review", GO: "complete" };

export interface LessonReport {
  id: string;
  title: string;
  part: string;
  status: string;
  attempts: number;
  /** Mean credit over all problem attempts (null if none). */
  accuracy: number | null;
  practiceTries: number;
  practiceFails: number;
  lastScore: number | null;
  reviews: number;
  lapses: number;
  timeMin: number;
  estimateMin: number;
  /** Next review in days from now (negative = overdue); null if not scheduled. */
  dueInDays: number | null;
  intervalDays: number | null;
  weakest: { problem: string; attempts: number; accuracy: number }[];
  /** Glossary terms last answered wrongly in mixed practice (the Practice page). */
  missedTerms: string[];
}

export interface Report {
  generatedAt: string;
  course: { title: string; version: string; lessons: number; hours: number };
  summary: {
    lessonsMastered: number;
    lessonsTotal: number;
    coreMastered: number;
    coreTotal: number;
    /** Minutes of lesson material mastered, and in the whole course. */
    minutesMastered: number;
    minutesTotal: number;
    pagesRead: number;
    problemsAttempted: number;
    accuracy: number | null;
    reviewsDone: number;
    studyTime: string;
    streakDays: number;
    activeDays: number;
    firstActivity: string | null;
    lastActivity: string | null;
    freeRoam: boolean;
  };
  pace: Pace;
  parts: { id: string; title: string; short: string; poll: string; mastered: number; total: number; accuracy: number | null; timeMin: number; frrScore: number | null; frrPassed: boolean }[];
  queue: { reviewsDue: string[]; retryReady: string[]; coolingDown: string[]; inProgress: string[]; suggestedNext: string[]; frrReady: string[] };
  struggles: (LessonReport & { why: string[] })[];
  slowLessons: { id: string; title: string; timeMin: number; estimateMin: number }[];
  notes: { lesson: string; title: string; kind: string; text: string; when: string; resolved: boolean }[];
  thinkJots: { lesson: string; block: string; text: string; when: string }[];
  measurements: { lesson: string; measure: string; value: string }[];
  days: DayStats[];
  recent: { when: string; what: string; lesson: string; score: number | null; passed: boolean | null }[];
  lessons: LessonReport[];
  observations: string[];
}

const iso = (t: number | null) => (t ? new Date(t).toISOString() : null);
const pct = (x: number | null) => (x === null ? "—" : `${Math.round(x * 100)}%`);

export function buildReport(course: Course, events: readonly ProgressEvent[], now: number): Report {
  const state: LearnerState = reduce(course, events);
  const plan = computePlan(course, state, now);
  const all = Object.values(course.lessons).filter((l) => l.ready);
  const core = all.filter((l) => l.tier === "core");

  const lessonReports: LessonReport[] = [];
  for (const id of course.order) {
    const meta = course.lessons[id]!;
    const ls = state.lessons[id];
    if (!ls || !ls.lastActivity) continue;
    const stats = Object.entries(ls.templates);
    const n = stats.reduce((a, [, s]) => a + s.n, 0);
    const credit = stats.reduce((a, [, s]) => a + s.credit, 0);
    lessonReports.push({
      id, title: meta.title, part: meta.part,
      status: ls.masteredAt ? "mastered" : ls.failedAt ? "needs-retry" : "in-progress",
      attempts: n,
      accuracy: n ? credit / n : null,
      practiceTries: ls.practice.tries,
      practiceFails: ls.practice.fails,
      lastScore: ls.practice.lastScore,
      reviews: ls.reviews,
      lapses: ls.srs?.lapses ?? 0,
      timeMin: Math.round(ls.timeMs / 60000),
      estimateMin: meta.minutes,
      dueInDays: ls.srs ? Math.round(((ls.srs.due - now) / 86_400_000) * 10) / 10 : null,
      intervalDays: ls.srs ? Math.round(intervalDays(ls.srs) * 10) / 10 : null,
      weakest: stats
        .filter(([, s]) => s.n >= 1 && s.credit / s.n < 0.75)
        .map(([problem, s]) => ({ problem, attempts: s.n, accuracy: s.credit / s.n }))
        .sort((a, b) => a.accuracy - b.accuracy)
        .slice(0, 4),
      missedTerms: Object.entries(ls.recalls).filter(([, s]) => s.n > 0 && s.run === 0).map(([term]) => term),
    });
  }

  const struggles = lessonReports
    .map((l) => {
      const why: string[] = [];
      if (l.practiceFails > 0) why.push(`failed mastery practice ${l.practiceFails}×`);
      if (l.lapses > 0) why.push(`${l.lapses} review lapse${l.lapses > 1 ? "s" : ""}`);
      if (l.accuracy !== null && l.attempts >= 4 && l.accuracy < 0.7) why.push(`${pct(l.accuracy)} accuracy over ${l.attempts} attempts`);
      if (l.timeMin > l.estimateMin * 2 && l.timeMin >= 20) why.push(`took ${l.timeMin} min vs ${l.estimateMin} estimated`);
      const score = l.practiceFails * 3 + l.lapses * 2 + (l.accuracy !== null && l.attempts >= 4 ? (1 - l.accuracy) * 4 : 0);
      return { ...l, why, score };
    })
    .filter((l) => l.why.length > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 12)
    .map(({ score: _score, ...rest }) => rest);

  const notes: Report["notes"] = [];
  const measurements: Report["measurements"] = [];
  for (const ls of Object.values(state.lessons)) {
    for (const n of ls.notes) {
      notes.push({ lesson: ls.id, title: course.lessons[ls.id]?.title ?? ls.id, kind: n.kind, text: n.text, when: iso(n.t)!, resolved: n.resolved });
    }
    for (const [measure, value] of Object.entries(ls.measures)) if (value) measurements.push({ lesson: ls.id, measure, value });
  }
  notes.sort((a, b) => (a.when < b.when ? 1 : -1));

  const thinkJots: Report["thinkJots"] = [];
  const recent: Report["recent"] = [];
  for (const e of events) {
    if (!readableEvent(e)) continue; // as the reducer does
    if (e.type === "think_reveal" && e.note) thinkJots.push({ lesson: e.lesson, block: e.block, text: e.note, when: iso(e.t)! });
    if (e.type === "practice_done") recent.push({ when: iso(e.t)!, what: e.mode, lesson: e.lesson, score: e.score, passed: e.passed });
    if (e.type === "review_done") recent.push({ when: iso(e.t)!, what: "review", lesson: e.lesson, score: e.score, passed: e.score >= 0.8 });
    if (e.type === "frr_done") recent.push({ when: iso(e.t)!, what: "frr", lesson: e.part, score: e.score, passed: e.passed });
    if (e.type === "lab_done") recent.push({ when: iso(e.t)!, what: "lab", lesson: e.lesson, score: null, passed: true });
  }
  recent.sort((a, b) => (a.when < b.when ? 1 : -1));

  const parts = course.parts.map((p) => {
    const pp = partProgress(course, state, p.id, now);
    let n = 0;
    let credit = 0;
    let ms = 0;
    for (const id of p.lessons) {
      const ls = state.lessons[id];
      if (!ls) continue;
      ms += ls.timeMs;
      for (const s of Object.values(ls.templates)) {
        n += s.n;
        credit += s.credit;
      }
    }
    const frr = state.parts[p.id]?.frr;
    return {
      id: p.id, title: p.title, short: p.short, poll: pp.poll, mastered: pp.mastered, total: pp.total,
      accuracy: n ? credit / n : null, timeMin: Math.round(ms / 60000), frrScore: frr?.lastScore ?? null, frrPassed: pp.frrPassed,
    };
  });

  // The same test of an active day as the streak's (state.ts), so the streak can never exceed the active days.
  const activeDays = Object.values(state.days).filter((d) => d.pages + d.problems + d.reviews + d.lessons > 0).length;

  // Plain-language pointers for whoever is tutoring.
  const observations: string[] = [];
  const pace = plan.pace;
  if (state.events === 0) observations.push("No activity recorded yet.");
  if (pace.status === "behind" && pace.neededPerDay !== null) {
    observations.push(
      `Behind pace: needs ${formatMinutes(pace.neededPerDay)}/day of new content to hit ${pace.goalDate}, recent pace is ${formatMinutes(pace.recentPerDay)}/day. Options: move the goal date, defer deep-tier lessons, or test out of familiar material.`,
    );
  }
  if (pace.status === "ahead") observations.push(`Ahead of pace by about ${pace.slackDays} day(s).`);
  if (plan.reviews.length >= 12) observations.push(`${plan.reviews.length} reviews are overdue — the backlog itself may be discouraging; suggest a review-only session.`);
  for (const s of struggles.slice(0, 5)) {
    const meta = course.lessons[s.id]!;
    const prereqs = meta.prereqs.map((p) => course.lessons[p]?.title ?? p).join(", ");
    observations.push(
      `Struggling with "${s.title}" (${s.why.join("; ")}).` +
        (s.weakest.length ? ` Weakest problems: ${s.weakest.map((w) => `${w.problem} (${pct(w.accuracy)})`).join(", ")}.` : "") +
        (prereqs ? ` Check prerequisites: ${prereqs}.` : ""),
    );
  }
  const open = notes.filter((n) => n.kind === "question" && !n.resolved);
  if (open.length) observations.push(`${open.length} unanswered learner question(s) — see Notes.`);
  const overall = state.totals.problems ? state.totals.credit / state.totals.problems : null;
  if (overall !== null && state.totals.problems >= 30 && overall > 0.93) {
    observations.push(`Overall accuracy is ${pct(overall)} — the material may be too easy; consider raising problem levels or encouraging test-outs.`);
  }
  if (overall !== null && state.totals.problems >= 30 && overall < 0.65) {
    observations.push(`Overall accuracy is ${pct(overall)} — consider adding scaffolding (more level-1 problems, more worked examples) in the weak lessons.`);
  }

  return {
    generatedAt: new Date(now).toISOString(),
    course: { title: course.title, version: course.version, lessons: all.length, hours: Math.round(course.totalMinutes / 6) / 10 },
    summary: {
      lessonsMastered: state.totals.mastered,
      lessonsTotal: all.length,
      coreMastered: core.filter((l) => state.lessons[l.id]?.masteredAt).length,
      coreTotal: core.length,
      minutesMastered: all.filter((l) => state.lessons[l.id]?.masteredAt).reduce((n, l) => n + l.minutes, 0),
      minutesTotal: course.totalMinutes,
      pagesRead: state.totals.pages,
      problemsAttempted: state.totals.problems,
      accuracy: overall,
      reviewsDone: state.totals.reviews,
      studyTime: formatDuration(state.totals.ms),
      streakDays: liveStreak(state, now),
      activeDays,
      firstActivity: iso(state.firstAt),
      lastActivity: iso(state.lastAt),
      freeRoam: !!state.settings.freeRoam,
    },
    pace,
    parts,
    queue: {
      reviewsDue: plan.reviews, retryReady: plan.retries, coolingDown: plan.cooling, inProgress: plan.inProgress,
      suggestedNext: plan.suggested, frrReady: plan.frrReady,
    },
    struggles,
    slowLessons: lessonReports
      .filter((l) => l.timeMin >= 15 && l.timeMin > l.estimateMin * 1.6)
      .map((l) => ({ id: l.id, title: l.title, timeMin: l.timeMin, estimateMin: l.estimateMin }))
      .slice(0, 10),
    notes,
    thinkJots: thinkJots.slice(-30),
    measurements,
    days: recentDays(state, 14, now),
    recent: recent.slice(0, 20),
    lessons: lessonReports,
    observations,
  };
}

export function renderReport(r: Report): string {
  const L: string[] = [];
  const s = r.summary;
  L.push(`# ${r.course.title} — learner progress report`);
  L.push(`_Generated ${r.generatedAt} · course version ${r.course.version} · ${r.course.lessons} lessons, ~${r.course.hours} h_`);
  L.push("");
  L.push("## Summary");
  L.push(`- **Lessons mastered:** ${s.lessonsMastered} / ${s.lessonsTotal} (core: ${s.coreMastered} / ${s.coreTotal})`);
  L.push(`- **Material mastered:** ${formatMinutes(s.minutesMastered)} of ${formatMinutes(s.minutesTotal)}`);
  L.push(`- **Pages read:** ${s.pagesRead} · **problems attempted:** ${s.problemsAttempted} (accuracy ${pct(s.accuracy)}) · **reviews done:** ${s.reviewsDone}`);
  L.push(`- **Study time:** ${s.studyTime} over ${s.activeDays} active day(s) · current streak ${s.streakDays} day(s)`);
  L.push(`- **First / last activity:** ${s.firstActivity ?? "—"} / ${s.lastActivity ?? "—"}${s.freeRoam ? " · free-roam mode ON" : ""}`);
  L.push("");
  L.push("## Pace");
  const p = r.pace;
  L.push(`- Status: **${p.status}**${p.goalDate ? ` · goal ${p.goalDate} (${p.daysLeft} day(s) left)` : " · no goal date set"}`);
  L.push(`- Remaining core content: ${formatMinutes(p.remainingMinutes)} in ${p.remainingLessons} lesson(s)`);
  L.push(`- Needed: ${p.neededPerDay === null ? "—" : `${formatMinutes(p.neededPerDay)}/day`} · recent: ${formatMinutes(p.recentPerDay)}/day · projected finish: ${p.projected ?? "—"}`);
  L.push("");
  if (r.observations.length) {
    L.push("## Observations (for the tutor)");
    for (const o of r.observations) L.push(`- ${o}`);
    L.push("");
  }
  L.push("## Queue right now");
  const list = (xs: string[]) => (xs.length ? xs.join(", ") : "—");
  L.push(`- Reviews due (${r.queue.reviewsDue.length}): ${list(r.queue.reviewsDue.slice(0, 20))}`);
  L.push(`- Retry ready: ${list(r.queue.retryReady)} · cooling down: ${list(r.queue.coolingDown)}`);
  L.push(`- In progress: ${list(r.queue.inProgress)}`);
  L.push(`- Suggested next: ${list(r.queue.suggestedNext)}`);
  L.push(`- Part reviews available: ${list(r.queue.frrReady)}`);
  L.push("");
  L.push("## Parts");
  L.push("| Part | Status | Mastered | Accuracy | Time | Part review |");
  L.push("|---|---|---|---|---|---|");
  for (const part of r.parts) {
    L.push(`| ${part.title} (${part.id}) | ${STATUS_WORDS[part.poll] ?? part.poll} | ${part.mastered}/${part.total} | ${pct(part.accuracy)} | ${part.timeMin} min | ${part.frrPassed ? "passed" : part.frrScore !== null ? pct(part.frrScore) : "—"} |`);
  }
  L.push("");
  if (r.struggles.length) {
    L.push("## Struggles");
    for (const st of r.struggles) {
      L.push(`- **${st.title}** (\`${st.id}\`, ${st.status}): ${st.why.join("; ")}${st.weakest.length ? ` — weakest: ${st.weakest.map((w) => `\`${w.problem}\` ${pct(w.accuracy)} of ${w.attempts}`).join(", ")}` : ""}${st.missedTerms.length ? ` — terms missed: ${st.missedTerms.map((t) => `\`${t}\``).join(", ")}` : ""}`);
    }
    L.push("");
  }
  if (r.notes.length) {
    L.push("## Learner notes and questions");
    for (const n of r.notes) L.push(`- [${n.kind}${n.resolved ? ", resolved" : ""}] **${n.title}** (${n.when.slice(0, 10)}): ${n.text.replace(/\s+/g, " ")}`);
    L.push("");
  }
  if (r.thinkJots.length) {
    L.push("## What the learner wrote at stop-and-think prompts (latest)");
    for (const j of r.thinkJots.slice(-12)) L.push(`- \`${j.lesson}\` ${j.block}: ${j.text.replace(/\s+/g, " ")}`);
    L.push("");
  }
  if (r.measurements.length) {
    L.push("## Lab measurements");
    for (const m of r.measurements) L.push(`- \`${m.lesson}\` ${m.measure} = ${m.value}`);
    L.push("");
  }
  L.push("## Last 14 days");
  L.push("| Day | Pages | Lessons | Problems | Accuracy | Reviews | Time |");
  L.push("|---|---|---|---|---|---|---|");
  for (const d of r.days) {
    L.push(`| ${d.day} | ${d.pages} | ${d.lessons} | ${d.problems} | ${d.problems ? pct(d.credit / d.problems) : "—"} | ${d.reviews} | ${formatDuration(d.ms)} |`);
  }
  L.push("");
  if (r.recent.length) {
    L.push("## Recent sessions");
    for (const x of r.recent) L.push(`- ${x.when.slice(0, 16).replace("T", " ")} · ${x.what} · \`${x.lesson}\`${x.score !== null ? ` · ${pct(x.score)}` : ""}${x.passed === false ? " · not passed" : ""}`);
    L.push("");
  }
  if (r.lessons.length) {
    L.push("## Every lesson touched");
    L.push("| Lesson | Status | Attempts | Accuracy | Practice (tries/fails) | Reviews | Next review | Time / est. |");
    L.push("|---|---|---|---|---|---|---|---|");
    for (const l of r.lessons) {
      const due = l.dueInDays === null ? "—" : l.dueInDays <= 0 ? `due (${Math.abs(l.dueInDays)} d ago)` : `in ${l.dueInDays} d`;
      L.push(`| ${l.id} | ${l.status} | ${l.attempts} | ${pct(l.accuracy)} | ${l.practiceTries}/${l.practiceFails} | ${l.reviews} | ${due} | ${l.timeMin} / ${l.estimateMin} min |`);
    }
    L.push("");
  }
  return L.join("\n");
}

export { dayKey };
