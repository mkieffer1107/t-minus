/**
 * Practice sessions: which problems to serve, in what order, and how a session adapts.
 *
 *  - A lesson's practice covers every section (knowledge point), easiest first.
 *  - Miss a problem and a fresh variant of it comes back a couple of problems
 *    later ("repair"). Repairs teach; they do not rescue the score.
 *  - Three straight first-try answers fast-track past remaining warm-ups.
 *  - Score = average credit on first exposures. 80% passes.
 */
import type { Rng } from "../rng";
import type { Course, LessonMeta, ProblemMeta } from "../types";
import { PASS_SCORE, type LearnerState, type LessonState } from "./state";

export type SessionMode = "practice" | "retry" | "testout" | "review" | "frr" | "drill" | "mix";

export interface QueueItem {
  lesson: string;
  problem: string;
  seed: number;
  level: number;
  section: string;
  /** A second look at a missed problem; excluded from the score. */
  repair: boolean;
  /** Mixed practice only: a multiple-choice question on this glossary term, not a problem (`problem` is then empty). */
  term?: string;
}

export interface ItemResult {
  item: QueueItem;
  /** 1, 0.5 or 0 */
  credit: number;
  tries: number;
  ms: number;
  /** What to call the item in the results, where the section title will not do (a glossary term). */
  label?: string;
}

export const MAX_LESSON_PROBLEMS = 7;
export const MAX_REPAIRS_PER_PROBLEM = 1;
/** Beyond this a session is no longer practice, it is punishment; the lesson will come back anyway. */
export const MAX_REPAIRS_PER_SESSION = 4;
export const FRR_MAX = 12;

const seedOf = (rng: Rng) => Math.floor(rng.next() * 0x7fffffff);

const item = (meta: LessonMeta, p: ProblemMeta, rng: Rng, repair = false): QueueItem => ({
  lesson: meta.id, problem: p.id, seed: seedOf(rng), level: p.level, section: p.section, repair,
});

/** Pick the problems for a lesson's mastery practice. */
export function buildLessonQueue(meta: LessonMeta, ls: LessonState | undefined, rng: Rng, max = MAX_LESSON_PROBLEMS): QueueItem[] {
  if (meta.practice?.length) {
    // The author chose the set and its order (support first, then less and less of it).
    const byId = new Map(meta.problems.map((p) => [p.id, p]));
    return meta.practice.flatMap((id) => byId.get(id) ?? []).slice(0, max).map((p) => item(meta, p, rng));
  }
  const sectionIndex = new Map(meta.sections.map((s, i) => [s.id, i]));
  const order = (a: ProblemMeta, b: ProblemMeta) =>
    (sectionIndex.get(a.section) ?? 0) - (sectionIndex.get(b.section) ?? 0) || a.level - b.level;
  let chosen: ProblemMeta[];
  if (meta.problems.length <= max) chosen = meta.problems.slice();
  else {
    // Round-robin across sections so every knowledge point is covered; within a
    // section prefer problems missed before, then lower levels.
    const groups = new Map<string, ProblemMeta[]>();
    for (const p of meta.problems) {
      if (!groups.has(p.section)) groups.set(p.section, []);
      groups.get(p.section)!.push(p);
    }
    const missed = (p: ProblemMeta) => ls?.templates[p.id]?.misses ?? 0;
    for (const g of groups.values()) g.sort((a, b) => missed(b) - missed(a) || a.level - b.level || rng.next() - 0.5);
    chosen = [];
    for (let round = 0; chosen.length < max; round++) {
      let any = false;
      for (const g of groups.values()) {
        if (g[round] && chosen.length < max) {
          chosen.push(g[round]!);
          any = true;
        }
      }
      if (!any) break;
    }
    // Make sure the set is not all warm-ups.
    const hardest = Math.max(...meta.problems.map((p) => p.level));
    if (!chosen.some((p) => p.level === hardest)) {
      const hard = meta.problems.filter((p) => p.level === hardest && !chosen.includes(p));
      const easyIdx = chosen.map((p, i) => [p, i] as const).filter(([p]) => p.level === 1).pop()?.[1];
      if (hard.length && easyIdx !== undefined) chosen[easyIdx] = rng.pick(hard);
    }
  }
  return chosen.sort(order).map((p) => item(meta, p, rng));
}

/** One problem to check retention of a mastered lesson, leaning toward what was shaky. */
export function buildReviewItem(meta: LessonMeta, ls: LessonState | undefined, rng: Rng, now: number): QueueItem | null {
  if (!meta.problems.length) return null;
  const weights = meta.problems.map((p) => {
    const s = ls?.templates[p.id];
    const missRate = s && s.n ? s.misses / s.n : 0.3;
    const days = s?.last ? Math.min(30, (now - s.last) / 86_400_000) : 30;
    return 1 + 2.5 * missRate + 0.6 * (p.level - 1) + days / 15;
  });
  const total = weights.reduce((a, b) => a + b, 0);
  let r = rng.next() * total;
  let pick = meta.problems[meta.problems.length - 1]!;
  for (let i = 0; i < weights.length; i++) {
    r -= weights[i]!;
    if (r <= 0) {
      pick = meta.problems[i]!;
      break;
    }
  }
  return item(meta, pick, rng);
}

/** A flight readiness review: one problem from (up to twelve of) a part's core lessons. */
export function buildFrrQueue(course: Course, partId: string, rng: Rng): QueueItem[] {
  const part = course.parts.find((p) => p.id === partId);
  if (!part) return [];
  let lessons = part.lessons.map((id) => course.lessons[id]!).filter((l) => l.ready && l.tier === "core" && l.problems.length > 0);
  if (lessons.length > FRR_MAX) {
    const keep = new Set(rng.shuffle(lessons).slice(0, FRR_MAX).map((l) => l.id));
    lessons = lessons.filter((l) => keep.has(l.id));
  }
  return lessons.map((meta) => {
    const harder = meta.problems.filter((p) => p.level >= 2);
    return item(meta, rng.pick(harder.length ? harder : meta.problems), rng);
  });
}

/** Endless free practice on one lesson: a random problem each time. */
export function buildDrillItem(meta: LessonMeta, rng: Rng, avoid?: string): QueueItem | null {
  if (!meta.problems.length) return null;
  const pool = meta.problems.length > 1 ? meta.problems.filter((p) => p.id !== avoid) : meta.problems;
  return item(meta, rng.pick(pool), rng);
}

export interface Advance {
  queue: QueueItem[];
  /** Warm-ups were skipped because the learner is clearly past them. */
  fastTracked: boolean;
}

/**
 * Called after each answer: returns the (possibly modified) queue.
 * `index` is the position of the item just answered.
 */
export function advanceQueue(
  queue: QueueItem[], index: number, results: ItemResult[], rng: Rng, course: Course, opts: { adaptive: boolean; alreadyFast: boolean },
): Advance {
  const out = queue.slice();
  const last = results[results.length - 1]!;
  let fastTracked = opts.alreadyFast;
  if (!opts.adaptive) return { queue: out, fastTracked };

  if (last.credit < 1) {
    const key = `${last.item.lesson}/${last.item.problem}`;
    const repairs = out.filter((q) => q.repair && `${q.lesson}/${q.problem}` === key).length;
    const totalRepairs = out.filter((q) => q.repair).length;
    const meta = course.lessons[last.item.lesson];
    const p = meta?.problems.find((x) => x.id === last.item.problem);
    if (meta && p && !last.item.repair && repairs < MAX_REPAIRS_PER_PROBLEM && totalRepairs < MAX_REPAIRS_PER_SESSION) {
      out.splice(Math.min(out.length, index + 3), 0, item(meta, p, rng, true));
    }
  }

  const graded = results.filter((r) => !r.item.repair);
  if (!fastTracked && graded.length >= 3 && graded.every((r) => r.credit === 1)) {
    const totalGraded = out.filter((q) => !q.repair).length;
    let removable = totalGraded - Math.max(4, graded.length + 1);
    for (let i = out.length - 1; i > index && removable > 0; i--) {
      if (!out[i]!.repair && out[i]!.level === 1) {
        out.splice(i, 1);
        removable--;
        fastTracked = true;
      }
    }
  }
  return { queue: out, fastTracked };
}

/** Average credit over first exposures. */
export function sessionScore(results: ItemResult[]): number {
  const graded = results.filter((r) => !r.item.repair);
  if (!graded.length) return 0;
  return graded.reduce((n, r) => n + r.credit, 0) / graded.length;
}

export const passed = (score: number) => score >= PASS_SCORE - 1e-9;

/** Sections whose problems were missed — "re-read these". */
export function weakSections(results: ItemResult[]): string[] {
  const out: string[] = [];
  for (const r of results) if (r.credit < 1 && !out.includes(r.item.section)) out.push(r.item.section);
  return out;
}

/** Two misses in a row is the signal to suggest going back to the text. */
export function isStruggling(results: ItemResult[]): boolean {
  const n = results.length;
  return n >= 2 && results[n - 1]!.credit === 0 && results[n - 2]!.credit === 0;
}

export type { LearnerState };
