/**
 * Mixed practice (the Practice page): anything the learner has already studied, mastered or not, chosen by how
 * well each item has gone before. Two kinds of item: a problem from a section they have read, and a
 * multiple-choice question on a glossary term a section they have read introduces.
 *
 * Each item keeps its own record (how many times running it was right first time, and when it was last seen),
 * and comes round at the same widening gaps as lesson reviews: 1, 3, 7, 16, 35, 75 days. A miss brings it
 * straight back. None of this touches lesson mastery or the lesson review schedule.
 */
import type { Rng } from "../rng";
import type { Course, TermIndex } from "../types";
import type { QueueItem } from "./practice";
import { DAY } from "./srs";
import type { LearnerState, LessonState } from "./state";

export const MIX_LADDER = [1, 3, 7, 16, 35, 75];
export const MIX_SESSION = 10;
/** At most this share of a session is multiple choice. */
export const MIX_TERM_SHARE = 0.3;

export type MixState = "missed" | "due" | "new" | "later";
export interface MixCard {
  kind: "problem" | "term";
  lesson: string;
  /** Problem id, or term id. */
  id: string;
  section: string;
  level: number;
  state: MixState;
  /** When it comes round again (for "new", 0). */
  due: number;
  /** How overdue, in units of its own gap (for ordering "due"). */
  overdue: number;
  last: number;
}

/** A lesson counts as studied once a section is read through, its practice tried, or it is mastered. */
export const isStudied = (ls: LessonState | undefined): ls is LessonState =>
  !!ls && (Object.keys(ls.sections).length > 0 || ls.practice.tries > 0 || !!ls.masteredAt);

function card(kind: MixCard["kind"], lesson: string, id: string, section: string, level: number, stat: { n: number; run: number; last: number } | undefined, now: number): MixCard {
  if (!stat || stat.n === 0) return { kind, lesson, id, section, level, state: "new", due: 0, overdue: 0, last: 0 };
  if (stat.run === 0) return { kind, lesson, id, section, level, state: "missed", due: stat.last, overdue: 0, last: stat.last };
  const gap = MIX_LADDER[Math.min(stat.run, MIX_LADDER.length) - 1]! * DAY;
  const due = stat.last + gap;
  return { kind, lesson, id, section, level, state: now >= due ? "due" : "later", due, overdue: (now - due) / gap, last: stat.last };
}

/** Every item open to mixed practice now, in course order. */
export function mixPool(course: Course, state: LearnerState, terms: TermIndex, now: number, withTerms = true): MixCard[] {
  const out: MixCard[] = [];
  const all = (ls: LessonState) => !!ls.masteredAt || !!ls.readAt || ls.practice.tries > 0;
  for (const id of course.order) {
    const ls = state.lessons[id];
    const meta = course.lessons[id];
    if (!meta || !isStudied(ls)) continue;
    for (const p of meta.problems) {
      if (all(ls) || ls.sections[p.section] !== undefined || ls.templates[p.id]) out.push(card("problem", id, p.id, p.section, p.level, ls.templates[p.id], now));
    }
  }
  if (withTerms) {
    for (const [term, lesson, section] of terms) {
      const ls = state.lessons[lesson];
      if (!course.lessons[lesson] || !isStudied(ls)) continue;
      if (all(ls) || ls.sections[section] !== undefined || ls.recalls[term]) out.push(card("term", lesson, term, section, 1, ls.recalls[term], now));
    }
  }
  return out;
}

const RANK: Record<MixState, number> = { missed: 0, due: 1, new: 2, later: 3 };
/** Lower comes first among items of the same state. */
const within = (c: MixCard): number => (c.state === "missed" ? c.last : c.state === "due" ? -c.overdue : c.state === "later" ? c.due : 0);

/**
 * The next session: missed items first, then those that are due (most overdue first), then ones never tried,
 * then whatever comes round soonest. Lessons take turns, so that a session ranges over what has been studied,
 * and no two neighbours come from the same lesson where that can be avoided.
 */
export function buildMixQueue(pool: MixCard[], rng: Rng, n = MIX_SESSION): QueueItem[] {
  const problems = pool.filter((c) => c.kind === "problem");
  const terms = pool.filter((c) => c.kind === "term");
  let nTerms = Math.min(terms.length, Math.round(n * MIX_TERM_SHARE));
  const nProblems = Math.min(problems.length, n - nTerms);
  nTerms = Math.min(terms.length, n - nProblems);

  const take = (cards: MixCard[], count: number): MixCard[] => {
    const left = rng.shuffle(cards); // the shuffle settles ties, among them the order of new items
    const used = new Map<string, number>();
    const chosen: MixCard[] = [];
    while (chosen.length < count && left.length) {
      let best = 0;
      const key = (c: MixCard): [number, number, number] => [RANK[c.state], used.get(c.lesson) ?? 0, within(c)];
      let bestKey = key(left[0]!);
      for (let i = 1; i < left.length; i++) {
        const k = key(left[i]!);
        if (k[0] < bestKey[0] || (k[0] === bestKey[0] && (k[1] < bestKey[1] || (k[1] === bestKey[1] && k[2] < bestKey[2])))) {
          best = i;
          bestKey = k;
        }
      }
      const [c] = left.splice(best, 1);
      chosen.push(c!);
      used.set(c!.lesson, (used.get(c!.lesson) ?? 0) + 1);
    }
    return chosen;
  };
  const picked = rng.shuffle([...take(problems, nProblems), ...take(terms, nTerms)]);
  // Keep neighbours from different lessons where possible.
  const order: MixCard[] = [];
  while (picked.length) {
    const prev = order[order.length - 1]?.lesson;
    const i = Math.max(0, picked.findIndex((c) => c.lesson !== prev));
    order.push(picked.splice(i, 1)[0]!);
  }
  return order.map((c) => ({
    lesson: c.lesson, problem: c.kind === "problem" ? c.id : "", seed: Math.floor(rng.next() * 0x7fffffff), level: c.level, section: c.section, repair: false,
    ...(c.kind === "term" ? { term: c.id } : {}),
  }));
}

/** How many items of each state the pool holds. */
export function mixCounts(pool: MixCard[]): Record<MixState, number> & { problems: number; terms: number; lessons: number } {
  const out = { missed: 0, due: 0, new: 0, later: 0, problems: 0, terms: 0, lessons: new Set(pool.map((c) => c.lesson)).size };
  for (const c of pool) {
    out[c.state]++;
    if (c.kind === "problem") out.problems++;
    else out.terms++;
  }
  return out;
}
