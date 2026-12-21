import { describe, expect, test } from "bun:test";
import { evalExpr, evaluate, ExprError, freeNames, parse, toTex } from "../src/core/expr";
import { formatNumber, roundSig } from "../src/core/format";
import { checkExpression, checkNumeric, instantiate } from "../src/core/problem";
import { makeRng } from "../src/core/rng";
import type { Block, ProblemTemplate } from "../src/core/types";

const p = (text: string): Block[] => [{ t: "p", c: [{ t: "text", v: text }] }];

describe("expr", () => {
  test("arithmetic and precedence", () => {
    expect(evalExpr("1 + 2 * 3")).toBe(7);
    expect(evalExpr("(1 + 2) * 3")).toBe(9);
    expect(evalExpr("-2^2")).toBe(-4);
    expect(evalExpr("2^3^2")).toBe(512);
    expect(evalExpr("2^-1")).toBe(0.5);
    expect(evalExpr("10 - 4 - 3")).toBe(3);
    expect(evalExpr("1e3 + 2.5e-1")).toBe(1000.25);
    expect(evalExpr("7 % 4")).toBe(3);
  });
  test("functions, constants, scope", () => {
    expect(evalExpr("ln(e)")).toBeCloseTo(1, 12);
    expect(evalExpr("sqrt(16) + abs(-3)")).toBe(7);
    expect(evalExpr("sind(30)")).toBeCloseTo(0.5, 12);
    expect(evalExpr("isp * g0 * ln(mr)", { isp: 311, mr: 8.2 })).toBeCloseTo(311 * 9.80665 * Math.log(8.2), 9);
    expect(evalExpr("e * 2", { e: 0.5 })).toBe(1); // variables shadow constants
    expect(evalExpr("if(x > 2, 10, 20)", { x: 3 })).toBe(10);
    expect(evalExpr("x > 2 && x < 5 ? 1 : 0", { x: 3 })).toBe(1);
    expect(evalExpr("sig(123456, 2)")).toBe(120000);
    expect(evalExpr("max(1, 5, 3) + min(4, 2)")).toBe(7);
  });
  test("implicit multiplication for learner input", () => {
    const ev = (s: string, scope = {}) => evaluate(parse(s, { implicit: true }), scope);
    expect(ev("2x", { x: 3 })).toBe(6);
    expect(ev("2(x+1)", { x: 3 })).toBe(8);
    expect(ev("m g h", { m: 2, g: 10, h: 3 })).toBe(60);
    expect(ev("2x^2", { x: 3 })).toBe(18);
    expect(ev("(a)(b)", { a: 2, b: 5 })).toBe(10);
    expect(ev("2 pi")).toBeCloseTo(2 * Math.PI, 12);
    expect(ev("3×10^8")).toBe(3e8);
    expect(ev("12,345.5 + 1")).toBe(12346.5);
    expect(ev("2π")).toBeCloseTo(2 * Math.PI, 12);
    expect(ev("x²", { x: 4 })).toBe(16);
    expect(ev("2e3")).toBe(2000);
    expect(ev("2e", {})).toBeCloseTo(2 * Math.E, 12);
  });
  test("errors are friendly", () => {
    expect(() => parse("2 +")).toThrow(ExprError);
    expect(() => parse("sin x", { implicit: true })).toThrow(/parentheses/);
    expect(() => evalExpr("foo + 1")).toThrow(/Unknown variable "foo"/);
    expect(() => parse("x = 3")).toThrow(/no "="/);
    expect(() => parse("foo(2)")).toThrow(/Unknown function/);
    expect(() => parse("sqrt(1, 2)")).toThrow(/argument/);
  });
  test("freeNames", () => {
    expect([...freeNames(parse("a*sin(b) + c^2"))].sort()).toEqual(["a", "b", "c"]);
  });
  test("toTex", () => {
    expect(toTex(parse("m0/mf"))).toBe("\\frac{m_{0}}{m_{f}}".replace("m_{f}", "\\mathrm{mf}"));
    expect(toTex(parse("sqrt(2*g*h)"))).toBe("\\sqrt{2\\,g\\,h}");
    expect(toTex(parse("v_e*ln(m0/m1)"))).toBe("v_{e}\\,\\ln\\left(\\frac{m_{0}}{m_{1}}\\right)");
    expect(toTex(parse("(a+b)^2"))).toBe("\\left(a + b\\right)^{2}");
    expect(toTex(parse("a - (b - c)"))).toBe("a - \\left(b - c\\right)");
    expect(toTex(parse("theta_max * 2"))).toBe("\\theta_{\\mathrm{max}} \\cdot 2");
    expect(toTex(parse("1.5e3"))).toBe("1.5 \\times 10^{3}");
  });
});

describe("format", () => {
  test("default formatting", () => {
    expect(formatNumber(549000)).toBe("549,000");
    expect(formatNumber(311)).toBe("311");
    expect(formatNumber(3.14159)).toBe("3.142");
    expect(formatNumber(0.5)).toBe("0.5");
    expect(formatNumber(7812.4567)).toBe("7,812");
    expect(formatNumber(5000)).toBe("5,000");
    expect(formatNumber(999.6, "3")).toBe("1,000");
    expect(formatNumber(12345.678)).toBe("12,350");
    expect(formatNumber(-0.00042)).toBe("−4.2 × 10⁻⁴");
    expect(formatNumber(3.986e14)).toBe("3.986 × 10¹⁴");
    expect(formatNumber(0)).toBe("0");
  });
  test("math mode", () => {
    expect(formatNumber(549000, undefined, { math: true })).toBe("549{,}000");
    expect(formatNumber(3.986e14, undefined, { math: true })).toBe("3.986 \\times 10^{14}");
    expect(formatNumber(-2.5, undefined, { math: true })).toBe("-2.5");
  });
  test("specs", () => {
    expect(formatNumber(3.14159, "3")).toBe("3.14");
    expect(formatNumber(2, "3")).toBe("2.00");
    expect(formatNumber(1234.5, ".1f")).toBe("1,234.5");
    expect(formatNumber(0.000123, "e2", { math: true })).toBe("1.23 \\times 10^{-4}");
    expect(formatNumber(99.6, "int")).toBe("100");
    expect(formatNumber(9.996, "3")).toBe("10.0");
    expect(roundSig(123456, 2)).toBe(120000);
  });
});

describe("problems", () => {
  const tpl: ProblemTemplate = {
    id: "dv",
    type: "numeric",
    level: 1,
    section: "s",
    quick: false,
    params: { isp: { range: [280, 450], step: 10 }, mr: { range: [3, 10], step: 0.5 } },
    derived: [["ve", "isp * g0"], ["dv", "ve * ln(mr)"]],
    prompts: [p("Isp {{isp}} s, mass ratio {{mr}}. Find Δv.")],
    solution: [{ t: "p", c: [{ t: "math", v: "v_e = {{ve:4}}" }, { t: "text", v: " so Δv = {{dv:4}} m/s" }] }],
    answer: "dv",
    unit: "m/s",
  };

  test("deterministic per seed, varies across seeds", () => {
    const a = instantiate(tpl, "lesson", 1);
    const b = instantiate(tpl, "lesson", 1);
    const c = instantiate(tpl, "lesson", 2);
    expect(a.value).toBe(b.value!);
    expect(a.scope).toEqual(b.scope);
    const values = new Set(Array.from({ length: 30 }, (_, i) => instantiate(tpl, "lesson", i).value));
    expect(values.size).toBeGreaterThan(10);
    expect(c.value).toBeGreaterThan(0);
  });

  test("placeholders are filled in text and math", () => {
    const inst = instantiate(tpl, "lesson", 5);
    const text = JSON.stringify([inst.prompt, inst.solution]);
    expect(text).not.toContain("{{");
    expect(text).toContain(String(inst.scope.isp));
  });

  test("numeric checking: tolerance, expressions, diagnostics", () => {
    const inst = instantiate(tpl, "lesson", 3);
    const v = inst.value!;
    expect(checkNumeric(String(v), inst).ok).toBe(true);
    expect(checkNumeric(String(v * 1.015), inst).ok).toBe(true);
    expect(checkNumeric(String(v * 1.05), inst).ok).toBe(false);
    expect(checkNumeric(String(v * 1.05), inst).feedback).toMatch(/Close/);
    expect(checkNumeric(String(-v), inst).feedback).toMatch(/sign/);
    expect(checkNumeric(String(v / 1000), inst).feedback).toMatch(/factor of 10/);
    expect(checkNumeric(`${inst.scope.isp} * 9.80665 * ln(${inst.scope.mr})`, inst).ok).toBe(true);
    expect(checkNumeric("7800 m/s", inst).error).toMatch(/unit/);
    expect(checkNumeric("", inst).error).toBeTruthy();
    expect(checkNumeric("1/0", inst).error).toMatch(/infinite/);
  });

  test("expression checking by sampling", () => {
    const e: ProblemTemplate = {
      id: "ex", type: "expression", level: 1, section: "s", quick: false,
      prompts: [p("Speed after falling h?")], solution: p("energy"),
      answer: "sqrt(2*g*h)", vars: { g: [1, 20], h: [1, 50] },
    };
    const inst = instantiate(e, "lesson", 1);
    expect(checkExpression("sqrt(2 g h)", inst).ok).toBe(true);
    expect(checkExpression("(2*g*h)^(1/2)", inst).ok).toBe(true);
    expect(checkExpression("√(2gh)", inst).error).toMatch(/isn't one of the symbols/);
    expect(checkExpression("sqrt(g*h)", inst).ok).toBe(false);
    expect(checkExpression("-sqrt(2*g*h)", inst).feedback).toMatch(/sign/);
    expect(checkExpression("sqrt(2*g*h*m)", inst).error).toMatch(/isn't one of the symbols/);
    expect(inst.answerTex).toBe("\\sqrt{2\\,g\\,h}");
  });

  test("cases and require", () => {
    const t: ProblemTemplate = {
      id: "c", type: "numeric", level: 1, section: "s", quick: false,
      cases: [{ body: "Earth", g: 9.81 }, { body: "Mars", g: 3.71 }],
      params: { a: { int: [1, 10] }, b: { int: [1, 10] } },
      require: ["a > b"],
      prompts: [p("On {{body}}, a={{a}}, b={{b}}")], solution: p("x"), answer: "(a - b) * g",
    };
    for (let s = 0; s < 40; s++) {
      const inst = instantiate(t, "l", s);
      expect(inst.scope.a as number).toBeGreaterThan(inst.scope.b as number);
      expect(["Earth", "Mars"]).toContain(inst.scope.body as string);
      expect(JSON.stringify(inst.prompt)).toContain(inst.scope.body as string);
    }
  });

  test("rng is uniform enough", () => {
    const r = makeRng(42);
    let sum = 0;
    for (let i = 0; i < 10000; i++) sum += r.next();
    expect(sum / 10000).toBeGreaterThan(0.48);
    expect(sum / 10000).toBeLessThan(0.52);
  });
});
