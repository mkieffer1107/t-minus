/**
 * Spaced repetition ("station-keeping").
 *
 * Knowledge decays like a low orbit: left alone it comes down. Each successful
 * review is a reboost that lasts longer than the one before. Intervals climb a
 * fixed ladder, stretched or shrunk per lesson by an ease factor.
 *
 * Following Math Academy's FIRe idea (fractional implicit repetition), solving
 * an advanced problem also counts as partial practice of the lessons it
 * exercises: credit trickles down the knowledge graph, and when a lesson has
 * collected a full repetition's worth it is treated as reviewed.
 */

export const DAY = 24 * 3600 * 1000;

/** Review intervals in days. */
export const LADDER = [1, 3, 7, 16, 35, 75];

export interface Srs {
  /** Rung on the interval ladder. */
  step: number;
  /** Per-lesson multiplier on intervals (0.6 – 1.5). */
  ease: number;
  /** When the next review is due (ms epoch). */
  due: number;
  /** Last review (explicit or implicit). */
  last: number;
  reps: number;
  lapses: number;
  /** Fractional implicit repetitions accumulated since the last review. */
  credit: number;
}

export function intervalDays(srs: Pick<Srs, "step" | "ease">): number {
  return LADDER[Math.min(srs.step, LADDER.length - 1)]! * srs.ease;
}

/** First schedule after mastering a lesson. An aced practice earns a longer first interval. */
export function initSrs(t: number, score: number): Srs {
  const ease = score >= 0.95 ? 1.15 : score >= 0.9 ? 1 : 0.9;
  return { step: 0, ease, due: t + LADDER[0]! * (score >= 0.95 ? 2 : 1) * DAY, last: t, reps: 0, lapses: 0, credit: 0 };
}

/** Apply an explicit review with quality q ∈ [0, 1]. */
export function applyReview(srs: Srs, t: number, q: number): Srs {
  const next: Srs = { ...srs, last: t, credit: 0 };
  if (q >= 0.8) {
    // How far through the interval were we? Reviewing very early earns less growth.
    const planned = Math.max(1, srs.due - srs.last);
    const elapsed = Math.max(0, t - srs.last) / planned;
    if (elapsed >= 0.5) next.step = Math.min(srs.step + 1, LADDER.length - 1);
    if (q >= 0.99) next.ease = Math.min(1.5, srs.ease * 1.06);
    next.reps = srs.reps + 1;
    next.due = Math.max(srs.due, t + intervalDays(next) * DAY);
  } else if (q >= 0.5) {
    // Shaky: hold the rung, come back in half the time.
    next.ease = Math.max(0.6, srs.ease * 0.95);
    next.reps = srs.reps + 1;
    next.due = t + Math.max(1, intervalDays(next) * 0.5) * DAY;
  } else {
    next.lapses = srs.lapses + 1;
    next.step = Math.max(0, srs.step - 2);
    next.ease = Math.max(0.6, srs.ease * 0.85);
    next.due = t + DAY;
  }
  return next;
}

/** Trickle-down credit from practising a more advanced lesson. */
export function applyImplicit(srs: Srs, t: number, weight: number): Srs {
  const credit = srs.credit + weight;
  if (credit < 1) return { ...srs, credit };
  const reviewed = applyReview(srs, t, 0.9);
  return { ...reviewed, credit: credit - 1 };
}

/** A miss upstream suggests this lesson may be shakier than scheduled: check it within a day. */
export function applyPenalty(srs: Srs, t: number): Srs {
  return { ...srs, due: Math.min(srs.due, t + DAY) };
}

/** 1 = just reviewed, 0 = due now, negative = overdue. Drives the "orbit decay" indicator. */
export function freshness(srs: Srs, now: number): number {
  const span = Math.max(1, srs.due - srs.last);
  return 1 - (now - srs.last) / span;
}
