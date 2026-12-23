import { describe, expect, test } from "bun:test";
import { computePlan } from "../src/core/engine/plan";
import { advanceQueue, buildLessonQueue, sessionScore, type ItemResult } from "../src/core/engine/practice";
import { buildMixQueue, mixCounts, mixPool } from "../src/core/engine/mix";
import { DAY, applyImplicit, applyReview, initSrs } from "../src/core/engine/srs";
import { isDue, lessonStatus, reduce } from "../src/core/engine/state";
import { buildReport, renderReport } from "../src/core/report";
import { makeRng } from "../src/core/rng";
import type { Course, LessonMeta, ProgressEvent } from "../src/core/types";

const lesson = (id: string, part: string, prereqs: string[], extra: Partial<LessonMeta> = {}): LessonMeta => ({
  id, title: id.toUpperCase(), summary: "", part, kind: "lesson", tier: "core", minutes: 30, prereqs,
  exercises: [], dependents: [], ready: true, order: 0, x: 0, y: 0, layer: 0,
  sections: [{ id: "s1", title: "One" }, { id: "s2", title: "Two" }],
  problems: [
    { id: "p1", level: 1, section: "s1", type: "numeric", quick: false },
    { id: "p2", level: 1, section: "s1", type: "numeric", quick: false },
    { id: "p3", level: 2, section: "s2", type: "numeric", quick: false },
    { id: "p4", level: 2, section: "s2", type: "numeric", quick: false },
    { id: "p5", level: 3, section: "s2", type: "numeric", quick: false },
  ],
  ...extra,
});

function makeCourse(): Course {
  const lessons: Record<string, LessonMeta> = {
    a: lesson("a", "p1", []),
    b: lesson("b", "p1", ["a"], { exercises: [{ id: "a", w: 0.5 }] }),
    c: lesson("c", "p2", ["a"]),
    d: lesson("d", "p2", ["b", "c"], { exercises: [{ id: "b", w: 0.6 }, { id: "c", w: 0.6 }] }),
  };
  for (const l of Object.values(lessons)) for (const p of l.prereqs) lessons[p]!.dependents.push(l.id);
  const order = ["a", "b", "c", "d"];
  order.forEach((id, i) => (lessons[id]!.order = i));
  return {
    id: "t", title: "Test", tagline: "", version: "v", totalMinutes: 120,
    parts: [
      { id: "p1", title: "One", short: "One", blurb: "", hue: 10, lessons: ["a", "b"] },
      { id: "p2", title: "Two", short: "Two", blurb: "", hue: 200, lessons: ["c", "d"] },
    ],
    lessons, order,
    graph: { width: 100, height: 100 },
  };
}

let n = 0;
const T0 = new Date("2026-12-01T10:00:00").getTime();
const ev = (t: number, e: Record<string, unknown>): ProgressEvent => ({ id: `e${n++}`, t, ...e }) as ProgressEvent;
const pass = (t: number, lessonId: string, score = 1) => ev(t, { type: "practice_done", lesson: lessonId, session: "s", score, passed: score >= 0.8, n: 5, mode: "practice" });

describe("state reducer", () => {
  const course = makeCourse();

  test("empty log: only roots are available", () => {
    const s = reduce(course, []);
    expect(lessonStatus(course, s, "a", T0)).toBe("available");
    expect(lessonStatus(course, s, "b", T0)).toBe("locked");
    expect(s.totals.mastered).toBe(0);
  });

  test("time on a lesson's page counts only on a day the learner did something in it", () => {
    const MIN = 60_000;
    // Day 1: ten minutes looking through lesson a, nothing else. Day 2: five minutes, and a section read.
    const s = reduce(course, [
      ev(T0, { type: "time", scope: "read", lesson: "a", ms: 10 * MIN }),
      ev(T0 + DAY, { type: "time", scope: "read", lesson: "a", ms: 3 * MIN }),
      ev(T0 + DAY + 1000, { type: "section_read", lesson: "a", section: "s1" }),
      ev(T0 + DAY + 2000, { type: "time", scope: "read", lesson: "a", ms: 2 * MIN }),
      ev(T0 + DAY + 3000, { type: "time", scope: "read", lesson: "c", ms: 4 * MIN }),
      ev(T0 + DAY + 4000, { type: "time", scope: "practice", lesson: "c", ms: 1 * MIN }),
    ]);
    expect(s.lessons.a!.timeMs).toBe(5 * MIN);
    expect(s.lessons.c?.timeMs ?? 0).toBe(1 * MIN);
    expect(s.totals.ms).toBe(6 * MIN);
    expect(lessonStatus(course, s, "c", T0 + DAY)).not.toBe("in-progress");
  });

  test("reading marks pages; passing practice masters and unlocks", () => {
    const events = [
      ev(T0, { type: "section_read", lesson: "a", section: "s1" }),
      ev(T0 + 1, { type: "section_read", lesson: "a", section: "s1" }), // duplicate does not count twice
      ev(T0 + 2, { type: "section_read", lesson: "a", section: "s2" }),
      pass(T0 + 3, "a"),
    ];
    const s = reduce(course, events);
    expect(s.totals.pages).toBe(2);
    expect(s.lessons.a!.readAt).toBe(T0 + 2);
    expect(lessonStatus(course, s, "a", T0 + 4)).toBe("mastered");
    expect(lessonStatus(course, s, "b", T0 + 4)).toBe("available");
    expect(lessonStatus(course, s, "d", T0 + 4)).toBe("locked");
    expect(s.totals.mastered).toBe(1);
    expect(s.days["2026-12-01"]!.lessons).toBe(1);
    expect(s.lessons.a!.srs!.due).toBe(T0 + 3 + 2 * DAY); // aced → first review in two days
  });

  test("a failed practice cools down, then becomes a retry after two other tasks", () => {
    const base = [pass(T0, "a"), pass(T0 + 10, "b", 0.4)];
    let s = reduce(course, base);
    expect(lessonStatus(course, s, "b", T0 + 20)).toBe("cooldown");
    expect(s.totals.mastered).toBe(1);
    s = reduce(course, [...base, pass(T0 + 30, "c"), ev(T0 + 40, { type: "review_done", lesson: "a", session: "r", score: 1 })]);
    expect(lessonStatus(course, s, "b", T0 + 50)).toBe("retry");
    // ...or simply after enough time
    s = reduce(course, base);
    expect(lessonStatus(course, s, "b", T0 + 9 * 3600 * 1000)).toBe("retry");
    // passing the retry masters it
    s = reduce(course, [...base, pass(T0 + 60, "b", 0.9)]);
    expect(lessonStatus(course, s, "b", T0 + 70)).toBe("mastered");
  });

  test("free-roam unlocks everything", () => {
    const s = reduce(course, [ev(T0, { type: "setting", key: "freeRoam", value: true })]);
    expect(lessonStatus(course, s, "d", T0)).toBe("available");
  });

  test("events are order-independent and idempotent by id", () => {
    const events = [pass(T0, "a"), pass(T0 + 5, "c"), ev(T0 + 9, { type: "attempt", lesson: "a", problem: "p1", seed: 1, ctx: "practice", credit: 0.5, tries: 2, ms: 1000 })];
    const a = reduce(course, events);
    const b = reduce(course, events.slice().reverse());
    expect(b).toEqual(a);
  });

  test("labs need their checklist; practice alone is not enough", () => {
    const labCourse = makeCourse();
    labCourse.lessons.a!.kind = "lab";
    let s = reduce(labCourse, [pass(T0, "a")]);
    expect(lessonStatus(labCourse, s, "a", T0 + 1)).not.toBe("mastered");
    s = reduce(labCourse, [pass(T0, "a"), ev(T0 + 5, { type: "lab_done", lesson: "a" })]);
    expect(lessonStatus(labCourse, s, "a", T0 + 6)).toBe("mastered");
  });

  test("notes can be added, resolved and deleted", () => {
    const add = ev(T0, { type: "note", lesson: "a", kind: "question", text: "why?" });
    let s = reduce(course, [add]);
    expect(s.lessons.a!.notes).toHaveLength(1);
    s = reduce(course, [add, ev(T0 + 1, { type: "note", lesson: "a", kind: "question", text: "", ref: add.id, resolved: true })]);
    expect(s.lessons.a!.notes[0]!.resolved).toBe(true);
    s = reduce(course, [add, ev(T0 + 2, { type: "note", lesson: "a", kind: "question", text: "", ref: add.id })]);
    expect(s.lessons.a!.notes).toHaveLength(0);
  });
});

describe("spaced repetition", () => {
  test("successful reviews climb the ladder; lapses fall back", () => {
    let s = initSrs(T0, 0.85);
    expect(s.due).toBe(T0 + DAY);
    s = applyReview(s, s.due, 1);
    const first = s.due - s.last;
    expect(first).toBeGreaterThanOrEqual(2.5 * DAY);
    s = applyReview(s, s.due, 1);
    expect(s.due - s.last).toBeGreaterThan(first);
    const before = s.step;
    s = applyReview(s, s.due, 0);
    expect(s.step).toBeLessThan(before);
    expect(s.due - s.last).toBe(DAY);
    expect(s.lapses).toBe(1);
  });

  test("reviewing far too early refreshes without climbing", () => {
    const s0 = initSrs(T0, 1);
    const s1 = applyReview(s0, T0 + 60_000, 1);
    expect(s1.step).toBe(s0.step);
    expect(s1.due).toBeGreaterThanOrEqual(s0.due);
  });

  test("implicit credit accumulates into a review", () => {
    let s = initSrs(T0, 0.9);
    s = applyImplicit(s, T0 + 0.9 * DAY, 0.5);
    expect(s.reps).toBe(0);
    expect(s.credit).toBe(0.5);
    s = applyImplicit(s, T0 + 0.95 * DAY, 0.6);
    expect(s.reps).toBe(1);
    expect(s.credit).toBeCloseTo(0.1, 9);
    expect(s.due).toBeGreaterThan(T0 + 2 * DAY);
  });

  test("practising an advanced lesson pushes back reviews of what it exercises", () => {
    const course = makeCourse();
    const events = [pass(T0, "a", 0.85), pass(T0 + 0.2 * DAY, "b", 0.85), pass(T0 + 0.4 * DAY, "c", 0.85)];
    const before = reduce(course, events);
    const dueB = before.lessons.b!.srs!.due;
    // d exercises b and c with weight 0.6 each: two passes make a full implicit repetition
    const after = reduce(course, [...events, pass(T0 + 0.9 * DAY, "d", 0.85), ev(T0 + 0.95 * DAY, { type: "review_done", lesson: "d", session: "r", score: 1 })]);
    expect(after.lessons.b!.srs!.due).toBeGreaterThan(dueB);
    expect(isDue(after, "b", T0 + 1.3 * DAY)).toBe(false);
    expect(isDue(before, "b", T0 + 1.3 * DAY)).toBe(true);
  });
});

describe("planner", () => {
  const course = makeCourse();

  test("suggests the frontier, offering more than one part", () => {
    const s = reduce(course, [pass(T0, "a")]);
    const plan = computePlan(course, s, T0 + 1000);
    expect(plan.frontier).toEqual(["b", "c"]);
    expect(plan.suggested).toEqual(["b", "c"]);
    expect(plan.reviews).toEqual([]);
  });

  test("due reviews are listed; a review that covers others goes first", () => {
    const events = [pass(T0, "a", 0.85), pass(T0 + 1, "b", 0.85), pass(T0 + 2, "c", 0.85), pass(T0 + 3, "d", 0.85)];
    const s = reduce(course, events);
    const plan = computePlan(course, s, T0 + 5 * DAY);
    expect(plan.reviews[0]).toBe("d");
    expect(plan.reviews.length).toBeGreaterThanOrEqual(2);
  });

  test("pace against a goal date", () => {
    const goal = ev(T0, { type: "setting", key: "goalDate", value: "2026-12-04" });
    let plan = computePlan(course, reduce(course, [goal]), T0);
    expect(plan.pace.daysLeft).toBe(4);
    expect(plan.pace.remainingMinutes).toBe(120);
    expect(plan.pace.neededPerDay).toBe(30);
    expect(plan.pace.status).toBe("not-started");
    plan = computePlan(course, reduce(course, [goal, pass(T0, "a"), pass(T0 + 10, "c")]), T0 + 20);
    expect(plan.pace.status).toBe("ahead");
    expect(plan.today.doneMinutes).toBe(60);
    plan = computePlan(course, reduce(course, [goal, pass(T0, "a"), pass(T0 + 1, "b"), pass(T0 + 2, "c"), pass(T0 + 3, "d")]), T0 + 10);
    expect(plan.pace.status).toBe("done");
  });
});

describe("practice sessions", () => {
  const course = makeCourse();
  const meta = course.lessons.a!;

  test("queue covers every section, easiest first", () => {
    const q = buildLessonQueue(meta, undefined, makeRng(1));
    expect(q.map((i) => i.problem)).toEqual(["p1", "p2", "p3", "p4", "p5"]);
    expect(new Set(q.map((i) => i.seed)).size).toBe(5);
  });

  test("a lesson that lists its practice gets exactly that, in that order", () => {
    const own = { ...meta, practice: ["p5", "p2", "p3"] };
    expect(buildLessonQueue(own, undefined, makeRng(1)).map((i) => i.problem)).toEqual(["p5", "p2", "p3"]);
  });

  test("a miss schedules one repair a couple of problems later; repairs do not change the score", () => {
    const rng = makeRng(2);
    let q = buildLessonQueue(meta, undefined, rng);
    const results: ItemResult[] = [{ item: q[0]!, credit: 0, tries: 2, ms: 1 }];
    const adv = advanceQueue(q, 0, results, rng, course, { adaptive: true, alreadyFast: false });
    q = adv.queue;
    expect(q).toHaveLength(6);
    expect(q[3]!.repair).toBe(true);
    expect(q[3]!.problem).toBe("p1");
    expect(q[3]!.seed).not.toBe(q[0]!.seed);
    // missing the repair does not add another
    const r2: ItemResult[] = [...results, { item: q[1]!, credit: 1, tries: 1, ms: 1 }, { item: q[2]!, credit: 1, tries: 1, ms: 1 }, { item: q[3]!, credit: 0, tries: 2, ms: 1 }];
    expect(advanceQueue(q, 3, r2, rng, course, { adaptive: true, alreadyFast: false }).queue).toHaveLength(6);
    expect(sessionScore(r2)).toBeCloseTo(2 / 3, 9);
  });

  test("three straight first-try answers skip remaining warm-ups", () => {
    const big = lesson("big", "p1", [], {
      problems: Array.from({ length: 7 }, (_, i) => ({ id: `q${i}`, level: (i < 5 ? 1 : 2) as 1 | 2, section: "s1", type: "numeric" as const, quick: false })),
    });
    const c2 = { ...course, lessons: { ...course.lessons, big } };
    const rng = makeRng(3);
    const q = buildLessonQueue(big, undefined, rng);
    const results: ItemResult[] = q.slice(0, 3).map((item) => ({ item, credit: 1, tries: 1, ms: 1 }));
    const adv = advanceQueue(q, 2, results, rng, c2, { adaptive: true, alreadyFast: false });
    expect(adv.fastTracked).toBe(true);
    expect(adv.queue.length).toBeLessThan(q.length);
    expect(adv.queue.filter((x) => x.level === 2)).toHaveLength(2);
    expect(adv.queue.length).toBeGreaterThanOrEqual(4);
  });
});

describe("report", () => {
  test("builds and renders from an event log", () => {
    const course = makeCourse();
    const events = [
      ev(T0, { type: "setting", key: "goalDate", value: "2026-12-20" }),
      pass(T0, "a"),
      pass(T0 + 100, "b", 0.4),
      ev(T0 + 150, { type: "attempt", lesson: "b", problem: "p3", seed: 3, ctx: "practice", credit: 0, tries: 2, ms: 4000 }),
      ev(T0 + 200, { type: "note", lesson: "b", kind: "question", text: "Why does the sign flip?" }),
    ];
    const r = buildReport(course, events, T0 + 1000);
    expect(r.summary.lessonsMastered).toBe(1);
    expect(r.struggles.map((s) => s.id)).toContain("b");
    expect(r.notes[0]!.text).toMatch(/sign flip/);
    expect(r.queue.coolingDown).toEqual(["b"]);
    const md = renderReport(r);
    expect(md).toContain("# Test — learner progress report");
    expect(md).toContain("Why does the sign flip?");
  });
});

describe("mixed practice", () => {
  const course = makeCourse();
  const terms: [string, string, string][] = [["ta", "a", "s1"], ["tb", "a", "s2"], ["tc", "c", "s1"]];
  const attempt = (t: number, lessonId: string, problem: string, credit: number) => ev(t, { type: "attempt", lesson: lessonId, problem, seed: 1, ctx: "mix", credit, tries: 1, ms: 1000 });

  test("only what has been studied is open, section by section", () => {
    expect(mixPool(course, reduce(course, []), terms, T0)).toEqual([]);
    const s = reduce(course, [ev(T0, { type: "section_read", lesson: "a", section: "s1" })]);
    const pool = mixPool(course, s, terms, T0 + 1000);
    expect(pool.map((c) => `${c.kind}:${c.lesson}:${c.id}`).sort()).toEqual(["problem:a:p1", "problem:a:p2", "term:a:ta"]);
    expect(pool.every((c) => c.state === "new")).toBe(true);
    expect(mixPool(course, s, terms, T0 + 1000, false).some((c) => c.kind === "term")).toBe(false);
  });

  test("a right answer comes round at widening gaps; a miss comes straight back", () => {
    const base = [ev(T0, { type: "section_read", lesson: "a", section: "s1" })];
    const once = reduce(course, [...base, attempt(T0 + 1000, "a", "p1", 1)]);
    const p1 = (s: ReturnType<typeof reduce>, now: number) => mixPool(course, s, terms, now).find((c) => c.id === "p1")!;
    expect(p1(once, T0 + 0.5 * DAY).state).toBe("later");
    expect(p1(once, T0 + 1.5 * DAY).state).toBe("due");
    const twice = reduce(course, [...base, attempt(T0 + 1000, "a", "p1", 1), attempt(T0 + 2 * DAY, "a", "p1", 1)]);
    expect(p1(twice, T0 + 4 * DAY).state).toBe("later");
    expect(p1(twice, T0 + 5.5 * DAY).state).toBe("due");
    const missed = reduce(course, [...base, attempt(T0 + 1000, "a", "p1", 1), attempt(T0 + 2 * DAY, "a", "p1", 0.5)]);
    expect(p1(missed, T0 + 2 * DAY + 60_000).state).toBe("missed");
    const recalled = reduce(course, [...base, ev(T0 + 2000, { type: "recall", lesson: "a", term: "ta", correct: true, ms: 900 })]);
    expect(mixPool(course, recalled, terms, T0 + 3000).find((c) => c.id === "ta")!.state).toBe("later");
    expect(recalled.totals.problems).toBe(1);
  });

  test("a session puts missed and due items first and keeps multiple choice to a share", () => {
    const s = reduce(course, [
      pass(T0, "a"), pass(T0 + 1000, "c"),
      attempt(T0 + 2000, "a", "p3", 0), attempt(T0 + 3000, "c", "p2", 1),
    ]);
    const now = T0 + 2 * DAY;
    const pool = mixPool(course, s, terms, now);
    expect(mixCounts(pool)).toMatchObject({ missed: 1, due: 1, problems: 10, terms: 3, lessons: 2 });
    const q = buildMixQueue(pool, makeRng(7), 6);
    expect(q.length).toBe(6);
    expect(q.filter((i) => i.term).length).toBe(2);
    expect(q.some((i) => i.lesson === "a" && i.problem === "p3")).toBe(true);
    expect(q.some((i) => i.lesson === "c" && i.problem === "p2")).toBe(true);
    expect(new Set(q.map((i) => i.term ?? `${i.lesson}/${i.problem}`)).size).toBe(6);
  });
});
