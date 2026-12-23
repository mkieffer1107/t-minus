/**
 * Regression tests for bugs found in a review of src/core (expression engine, answer checking,
 * learning engine, report). Each describes what used to go wrong.
 */
import { describe, expect, test } from "bun:test";
import { referencedNames, resolveUses } from "../src/core/codelab";
import { computePace } from "../src/core/engine/plan";
import { DAY } from "../src/core/engine/srs";
import { dayKey, liveStreak, reduce } from "../src/core/engine/state";
import { CONSTANTS, evalExpr, evaluate, ExprError, FUNCTIONS, parse } from "../src/core/expr";
import { formatNumber, roundSig } from "../src/core/format";
import { badPlaceholders, checkNumeric, evalLearnerNumber, interpolate } from "../src/core/problem";
import { buildReport, renderReport } from "../src/core/report";
import type { Course, LessonMeta, ProblemInstance, ProgressEvent } from "../src/core/types";

/** Run `fn` with the process in another time zone (Bun reads TZ when it changes). */
function inZone<T>(tz: string, fn: () => T): T {
  const before = process.env.TZ;
  process.env.TZ = tz;
  try {
    return fn();
  } finally {
    if (before === undefined) delete process.env.TZ;
    else process.env.TZ = before;
  }
}

const numericInst = (value: number): ProblemInstance => ({
  lesson: "l", id: "p", seed: 1, type: "numeric", level: 1, section: "s",
  prompt: [], hints: [], solution: [], rubric: [], tolerance: 0.02, value, scope: {},
});

describe("learner input", () => {
  test("a comma between the arguments of max(), hypot()… is not a thousands separator", () => {
    // Used to read hypot(300,400) as hypot(300400) = 300400, and max(100,200) as 100200.
    expect(evalLearnerNumber("hypot(300,400)")).toBe(500);
    expect(evalLearnerNumber("max(100,200)")).toBe(200);
    expect(evalLearnerNumber("max (100,200)")).toBe(200);
    expect(evalLearnerNumber("atan2(1,100)")).toBeCloseTo(Math.atan2(1, 100), 15);
    expect(evalLearnerNumber("2*max(3,400) + 1,000")).toBe(1800);
    // Thousands separators still work everywhere else.
    expect(evalLearnerNumber("12,345.5 + 1")).toBe(12346.5);
    expect(evalLearnerNumber("(1,000)*2")).toBe(2000);
    expect(evalLearnerNumber("sqrt(1,000,000)")).toBe(1000);
    expect(evalLearnerNumber("log10(1,000)")).toBe(3);
  });

  test("two numbers side by side are an error, not a product", () => {
    // Used to read "1 234" as 1 × 234 = 234 (graded right if the answer was 234), "1.2.3" as 0.36.
    for (const s of ["1 234", "12 345", "1 000 000", "1.2.3", "4 2", "3.0 10^8"]) {
      expect(() => evalLearnerNumber(s)).toThrow(ExprError);
    }
    const r = checkNumeric("1 234", numericInst(234));
    expect(r.ok).toBe(false);
    expect(r.error).toMatch(/Two numbers/);
    // Implicit products that do mean something are unchanged.
    const ev = (s: string, scope = {}) => evaluate(parse(s, { implicit: true }), scope);
    expect(ev("2(3)")).toBe(6);
    expect(ev("(1+2)3")).toBe(9);
    expect(ev("2 pi")).toBeCloseTo(2 * Math.PI, 12);
    expect(ev("m g h", { m: 2, g: 10, h: 3 })).toBe(60);
    expect(ev("1/2 m v^2", { m: 2, v: 3 })).toBe(9);
  });

  test("numbers as the app prints them can be typed back in", () => {
    // formatNumber writes 10⁻⁴; the parser used to stop at the superscript minus.
    expect(evalLearnerNumber("−4.2 × 10⁻⁴")).toBeCloseTo(-4.2e-4, 18);
    expect(evalLearnerNumber("3.986 × 10¹⁴")).toBe(3.986e14);
    expect(evalLearnerNumber("10⁺³")).toBe(1000);
    for (const x of [-0.00042, 3.986e14, 549000, -12345.678, 6.02214076e23, 1.602e-19, 0.5, 7812.4567]) {
      expect(evalLearnerNumber(formatNumber(x))).toBeCloseTo(roundSig(x, 4), 12 - Math.floor(Math.log10(Math.abs(x))));
    }
    // ² and ³ as before, and a run of superscript digits is one exponent.
    const ev = (s: string, scope = {}) => evaluate(parse(s, { implicit: true }), scope);
    expect(ev("x²", { x: 4 })).toBe(16);
    expect(ev("(1+2)³")).toBe(27);
    expect(ev("2¹⁰")).toBe(1024);
  });

  test("a root sign takes the number or symbol after it", () => {
    // "√2" used to become the unknown name "sqrt2".
    expect(evalLearnerNumber("√2")).toBe(Math.SQRT2);
    expect(evalLearnerNumber("3√2")).toBe(3 * Math.SQRT2);
    expect(evalLearnerNumber("√ 2.5")).toBe(Math.sqrt(2.5));
    expect(evalLearnerNumber("√16/2")).toBe(2);
    expect(evalLearnerNumber("√π")).toBe(Math.sqrt(Math.PI));
    expect(evalLearnerNumber("√(2*9.81*10)")).toBe(Math.sqrt(196.2));
    const ev = (s: string, scope = {}) => evaluate(parse(s, { implicit: true }), scope);
    expect(ev("2√x", { x: 4 })).toBe(4);
    expect(ev("√(2 g h)", { g: 2, h: 4 })).toBe(4);
    expect(() => ev("√sin(x)", { x: 1 })).toThrow(/parentheses/);
  });

  test("an x between two numbers is times", () => {
    // Used to answer "x10" isn't something I can evaluate.
    expect(evalLearnerNumber("3x10^8")).toBe(3e8);
    expect(evalLearnerNumber("1.2 X 10^-3")).toBeCloseTo(1.2e-3, 18);
    expect(evalLearnerNumber("1.2 x 10³")).toBe(1200);
    expect(evalLearnerNumber("2x(3)")).toBe(6);
    expect(evalLearnerNumber("exp(1)")).toBeCloseTo(Math.E, 15);
    expect(() => evalLearnerNumber("2x")).toThrow(ExprError);
  });

  test("names inherited by every JavaScript object are not functions or constants", () => {
    // `constructor(2)` used to parse as a call and then crash with a TypeError; `toString` was a "constant".
    expect(FUNCTIONS.constructor).toBeUndefined();
    expect(CONSTANTS.toString).toBeUndefined();
    expect(() => parse("constructor(2)")).toThrow(/Unknown function/);
    expect(() => evalExpr("toString + 1")).toThrow(/Unknown variable "toString"/);
    for (const s of ["constructor(2)", "valueOf(1)", "hasOwnProperty(1)", "toString", "__proto__"]) {
      expect(() => evalLearnerNumber(s)).toThrow(ExprError);
    }
    expect(checkNumeric("toString(1)", numericInst(1)).error).toBeTruthy();
    // The real ones are all still there.
    expect(evalExpr("sqrt(16) + hypot(3, 4)")).toBe(9);
    expect(evalExpr("g0 * pi")).toBe(9.80665 * Math.PI);
    expect(Object.keys(FUNCTIONS)).toContain("atan2");
  });
});

describe("coding labs", () => {
  test("a # inside a string does not hide the rest of the line", () => {
    // Comments used to be stripped before strings, so `f("#") + g(y)` mentioned only f: a later code step
    // would not be given the earlier step that defines g.
    expect([...referencedNames('x = f("#") + g(y)')].sort()).toEqual(["f", "g", "x", "y"]);
    expect([...referencedNames('s = "a # b"; h(1)  # mentions k')].sort()).toEqual(["h", "s"]);
    expect([...referencedNames("print(\"it's\")  # it's z")].sort()).toEqual(["print"]);
    const earlier = [{ id: "one", solution: "def g(y):\n    return 2 * y", provides: ["g"] }];
    expect(resolveUses(earlier, { code: ['print("#", g(3))'], provides: [] }).map((u) => u.step.id)).toEqual(["one"]);
  });
});

describe("problem templates", () => {
  test("{{x:0}} is reported as an unknown format", () => {
    // It used to pass validation and then crash formatting ("toFixed() argument must be between 0 and 100").
    expect(() => formatNumber(123.456, "0")).toThrow();
    const bad = badPlaceholders([{ t: "p", c: [{ t: "text", v: "{{x:0}} and {{y:3}} and {{z:.0f}}" }] }]);
    expect(bad).toEqual([{ raw: "{{x:0}}", why: "format" }]);
  });
});

// ───────────────────────────── learning engine ─────────────────────────────

const lesson = (id: string, extra: Partial<LessonMeta> = {}): LessonMeta => ({
  id, title: id.toUpperCase(), summary: "", part: "p", kind: "lesson", tier: "core", minutes: 30, prereqs: [],
  exercises: [], dependents: [], ready: true, order: 0, x: 0, y: 0, layer: 0,
  sections: [{ id: "s1", title: "One" }],
  problems: [{ id: "p1", level: 1, section: "s1", type: "numeric", quick: false }],
  ...extra,
});
const course: Course = {
  id: "t", title: "Test", tagline: "", version: "v", totalMinutes: 90,
  parts: [{ id: "p", title: "P", short: "P", blurb: "", hue: 0, lessons: ["a", "b", "lab"] }],
  lessons: { a: lesson("a"), b: lesson("b"), lab: lesson("lab", { kind: "lab", problems: [] }) },
  order: ["a", "b", "lab"],
  graph: { width: 1, height: 1 },
};
let k = 0;
const ev = (t: number, e: Record<string, unknown>): ProgressEvent => ({ id: `q${k++}`, t, ...e }) as ProgressEvent;
const read = (t: number, l: string) => ev(t, { type: "section_read", lesson: l, section: "s1" });

describe("days and clocks", () => {
  test("the streak survives the night the clocks change", () => {
    inZone("America/New_York", () => {
      const at = (s: string) => new Date(s).getTime();
      // Clocks go forward on 8 March 2026: half past midnight on the 9th, 24 hours ago was the 7th.
      let s = reduce(course, [read(at("2026-03-08T10:00:00"), "a")]);
      expect(liveStreak(s, at("2026-03-09T00:30:00"))).toBe(1);
      // They go back on 1 November: half past eleven that night, 24 hours ago was still the 1st.
      s = reduce(course, [read(at("2026-10-31T10:00:00"), "a")]);
      expect(liveStreak(s, at("2026-11-01T23:30:00"))).toBe(1);
      expect(liveStreak(s, at("2026-11-02T00:30:00"))).toBe(0);
    });
  });

  test("the recent pace counts the days since the start across a change of the clocks", () => {
    inZone("America/New_York", () => {
      const at = (s: string) => new Date(s).getTime();
      const s = reduce(course, [
        ev(at("2026-03-07T09:00:00"), { type: "setting", key: "goalDate", value: "2026-04-30" }),
        ev(at("2026-03-07T10:00:00"), { type: "practice_done", lesson: "a", session: "s", score: 1, passed: true, n: 5, mode: "practice" }),
      ]);
      // 7, 8 and 9 March are three days (the 8th is 23 hours long): 30 minutes over three days, not two.
      expect(computePace(course, s, at("2026-03-09T12:00:00")).recentPerDay).toBe(10);
    });
  });

  test("events are filed under their own local day, across changes of the clocks", () => {
    // The reducer remembers the day of the event before; this checks it against dayKey for every event.
    for (const tz of ["America/New_York", "Australia/Lord_Howe", "America/Santiago", "UTC"]) {
      inZone(tz, () => {
        const events: ProgressEvent[] = [];
        const start = Date.UTC(2026, 2, 1);
        for (let t = start; t < start + 70 * DAY; t += 37 * 60_000) events.push(ev(t, { type: "time", scope: "practice", ms: 1000 }));
        const s = reduce(course, events);
        const want: Record<string, number> = {};
        for (const e of events) want[dayKey(e.t)] = (want[dayKey(e.t)] ?? 0) + 1000;
        expect(Object.fromEntries(Object.values(s.days).map((d) => [d.day, d.ms]))).toEqual(want);
      });
    }
  });
});

describe("an event the engine cannot read", () => {
  const T = new Date("2026-12-01T10:00:00").getTime();
  const good = [
    read(T, "a"),
    ev(T + 1, { type: "attempt", lesson: "a", problem: "p1", seed: 1, ctx: "practice", credit: 1, tries: 1, ms: 1000 }),
    ev(T + 2, { type: "practice_done", lesson: "a", session: "s", score: 1, passed: true, n: 5, mode: "practice" }),
    ev(T + 3, { type: "frr_done", part: "p", session: "f", score: 0.5, passed: false, missed: ["a"] }),
    ev(T + 4, { type: "note", lesson: "a", kind: "question", text: "why?" }),
    ev(T + 5, { type: "think_reveal", lesson: "a", block: "t1", note: "a guess" }),
  ];
  const bad = [
    ev(T + 10, { type: "frr_done", part: "p", session: "f", score: 0.5, passed: false }), // no `missed`: threw
    ev(T + 11, { type: "note", lesson: "a", kind: "question" }), // no `text`: threw
    ev(T + 12, { type: "attempt", lesson: "a", problem: "p1", credit: "1" }), // credit as text: accuracy became NaN
    ev(T + 13, { type: "practice_done", lesson: "b", passed: true }), // no score: mastered with a NaN score
    ev(T + 14, { type: "time", scope: "read", lesson: "a" }), // no ms: study time became NaN
    ev(T + 15, { type: "think_reveal", lesson: "a", block: "t2", note: 42 }), // the report called .replace on 42
    ev(Number.NaN, { type: "section_read", lesson: "b", section: "s1" }),
    ev(1e20, { type: "section_read", lesson: "b", section: "s1" }), // the report's date formatting threw
    null as unknown as ProgressEvent,
  ];

  test("is skipped, and the rest of the log reads as it would without it", () => {
    expect(() => reduce(course, [...good, ...bad])).not.toThrow();
    const s = reduce(course, [...good, ...bad]);
    expect(s).toEqual(reduce(course, good));
    expect(s.lessons.a!.masteredAt).toBe(T + 2);
    expect(s.lessons.b).toBeUndefined();
    expect(s.totals.credit).toBe(1);
  });

  test("does not break the report", () => {
    const now = T + DAY;
    const r = buildReport(course, [...good, ...bad], now);
    expect(r).toEqual(buildReport(course, good, now));
    expect(r.thinkJots.map((j) => j.text)).toEqual(["a guess"]);
    expect(() => renderReport(r)).not.toThrow();
  });
});

describe("report", () => {
  test("a day on which a lab was finished counts as an active day, as it does for the streak", () => {
    const T = new Date("2026-12-01T10:00:00").getTime();
    const r = buildReport(course, [read(T, "a"), ev(T + DAY, { type: "lab_done", lesson: "lab" })], T + DAY + 1000);
    expect(r.summary.streakDays).toBe(2);
    expect(r.summary.activeDays).toBe(2);
  });
});

describe("numbers filled into a formula", () => {
  const filled = (v: string, scope: Record<string, number>) => interpolate({ t: "math", v }, scope).v;

  test("a number in scientific form gets brackets when it is raised to a power (TeX refuses a^b^c)", () => {
    expect(filled("1 - {{r:3}}^{1/6}", { r: 8.33e-4 })).toBe("1 - (8.33 \\times 10^{-4})^{1/6}");
    expect(filled("1 - {{r:3}}^{1/6}", { r: 0.0133 })).toBe("1 - 0.0133^{1/6}");
    expect(filled("{{r:3}} \\times 2", { r: 8.33e-4 })).toBe("8.33 \\times 10^{-4} \\times 2");
  });

  test("a negative number gets brackets too, except before a degree sign", () => {
    expect(filled("{{x}}^2 + {{y}}^2", { x: -3, y: 4 })).toBe("(-3)^2 + 4^2");
    expect(filled("({{x}})^2", { x: -3 })).toBe("(-3)^2");
    expect(filled("{{x}}^\\circ", { x: -30 })).toBe("-30^\\circ");
    expect(filled("{{x}}^{\\circ}", { x: -30 })).toBe("-30^{\\circ}");
  });

  test("a formula inside a value filled into a sentence is set as a formula, not shown as code", () => {
    const line = interpolate({ t: "p", c: [{ t: "text", v: "You turned {{what}}. {{why}}" }, { t: "em", c: [{ t: "text", v: "Done." }] }] }, { what: "$K_p$", why: "It takes $9.81\\,\\text{m/s}^2$ to hold." });
    expect(line.c as unknown[]).toEqual([
      { t: "text", v: "You turned " }, { t: "math", v: "K_p" }, { t: "text", v: ". It takes " }, { t: "math", v: "9.81\\,\\text{m/s}^2" }, { t: "text", v: " to hold." },
      { t: "em", c: [{ t: "text", v: "Done." }] },
    ]);
    // A dollar sign that the author wrote in the text itself stays a dollar sign.
    expect(interpolate([{ t: "text", v: "${{n}} or $5" }], { n: 3 }) as unknown[]).toEqual([{ t: "text", v: "$3 or $5" }]);
  });
});
