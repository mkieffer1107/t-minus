/**
 * The course itself is under test: the whole content tree must build with no
 * errors, the prerequisite graph must be sound, and every problem template must
 * generate and grade correctly across many seeds.
 */
import { describe, expect, test } from "bun:test";
import { resolve } from "node:path";
import { buildContent } from "../src/build/pipeline";
import { check, instantiate } from "../src/core/problem";

const result = buildContent(resolve(import.meta.dirname, ".."));

describe("course content", () => {
  test("builds without errors", () => {
    const errors = result.diag.errors;
    if (errors.length) console.error(result.diag.format({ warnings: false }));
    expect(errors.length).toBe(0);
    expect(result.course).not.toBeNull();
  });

  test("the prerequisite graph is a DAG in which every lesson is reachable", () => {
    const course = result.course!;
    const position = new Map(course.order.map((id, i) => [id, i]));
    expect(course.order.length).toBe(Object.keys(course.lessons).length);
    for (const l of Object.values(course.lessons)) {
      for (const p of l.prereqs) expect(position.get(p)!).toBeLessThan(position.get(l.id)!);
    }
    const minutes = Object.values(course.lessons).reduce((n, l) => n + l.minutes, 0);
    expect(minutes).toBe(course.totalMinutes);
  });

  test("every authored lesson has practice and structure", () => {
    for (const l of result.lessons) {
      if (!l.ready) continue;
      expect(l.sections.length).toBeGreaterThan(0);
      if (l.kind === "lesson") expect(l.problems.length).toBeGreaterThanOrEqual(3);
    }
  });

  test("every problem generates 40 variants whose reference answer is accepted", () => {
    let count = 0;
    for (const l of result.lessons) {
      for (const p of l.problems) {
        for (let seed = 0; seed < 40; seed++) {
          const inst = instantiate(p, l.id, seed * 104729 + 17);
          count++;
          if (inst.type === "numeric") {
            expect(Number.isFinite(inst.value!)).toBe(true);
            const r = check(String(inst.value), inst);
            if (!r.ok) throw new Error(`${l.id}/${p.id} seed ${seed}: reference answer ${inst.value} rejected`);
          } else if (inst.type === "expression") {
            const r = check(inst.expr!, inst);
            if (!r.ok) throw new Error(`${l.id}/${p.id} seed ${seed}: reference expression rejected (${r.error ?? "mismatch"})`);
          }
          expect(JSON.stringify([inst.prompt, inst.solution, inst.hints])).not.toContain("{{");
        }
      }
    }
    expect(count).toBeGreaterThan(0);
  });

  test("glossary formulas reach the glossary and the lesson popovers", () => {
    const g = new Map(result.glossary.map((e) => [e.id, e]));
    expect(g.get("kirchhoffs-current-law")!.formula).toStartWith("\\sum_k I_k = 0"); // fallback from `long`
    expect(g.get("diffraction-limit")!.formula).toBe("\\theta = \\frac{\\lambda}{\\pi w_0}"); // explicit
    expect(g.get("superposition-principle")!.formula).toBeUndefined(); // formula: none
    expect(g.get("rocket-equation")!.formula).toBeUndefined(); // the math is in `short`
    const cw = [...result.contents.values()].find((c) => c.terms["clohessy-wiltshire-equations"]);
    expect(cw?.terms["clohessy-wiltshire-equations"]!.formula).toBe(g.get("clohessy-wiltshire-equations")!.formula);
    expect(result.diag.warnings.filter((w) => w.message.includes("shows no formula on hover"))).toEqual([]);
  });

  test("every glossary term a lesson introduces is defined", () => {
    const defined = new Set(result.glossary.map((g) => g.id));
    for (const l of result.lessons) {
      if (!l.ready) continue;
      for (const t of l.terms) expect(defined.has(t)).toBe(true);
    }
  });
});
