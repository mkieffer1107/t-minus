/**
 * Coding labs: the ```code-step parser, dependency resolution between steps, the Python runner
 * (MicroPython, the same WebAssembly build the site ships, in a Bun worker with a time limit), and
 * the `bun run check` validation of reference solutions and starters.
 */
import { describe, expect, test } from "bun:test";
import { OutputSink, parseTraceback, providedNames, referencedNames, resolveUses } from "../src/core/codelab";
import type { Block, CodeStepBlock } from "../src/core/types";
import { checkCodeSteps } from "../src/build/codelab-check";
import { runIsolated } from "../src/build/codelab-run";
import { Diagnostics } from "../src/build/diagnostics";
import { lessonBody, newContext } from "../src/build/markdown";

function parse(md: string) {
  const diag = new Diagnostics("/");
  const ctx = newContext({ file: "/lab.md", diag, mode: "lesson", lessonId: "lab" });
  const sections = lessonBody(md, ctx, "Intro");
  return { diag, ctx, sections, blocks: sections.flatMap((s) => s.blocks) };
}

const fence = "```";
const step = (title: string, yaml: string, attrs = "") => `::::step[${title}]${attrs}\nDo it.\n\n${fence}code-step\n${yaml}\n${fence}\n::::\n`;

const SQUARE = `id: square
starter: |
  def square(x):
      return 0
solution: |
  def square(x):
      return x * x
checks:
  - name: "\`square(3)\` is 9"
    code: |
      assert square(3) == 9, "got %r" % square(3)
hints:
  - Multiply.`;

const CUBE = `id: cube
starter: |
  def cube(x):
      return square(x)
solution: |
  def cube(x):
      return square(x) * x
checks:
  - name: cube
    code: |
      assert cube(2) == 8`;

describe("code-step parser", () => {
  test("parses a step with its fields and ticks the enclosing step", () => {
    const { diag, blocks } = parse(step("Square", SQUARE));
    expect(diag.errors).toEqual([]);
    const s = blocks[0] as Extract<Block, { t: "step" }>;
    expect(s.t).toBe("step");
    expect(s.auto).toBe("code-square");
    const cs = s.c.find((b) => b.t === "code-step") as CodeStepBlock;
    expect(cs.id).toBe("square");
    expect(cs.step).toBe(1);
    expect(cs.report).toBe("code-square");
    expect(cs.starter).toBe("def square(x):\n    return 0\n");
    expect(cs.checks).toHaveLength(1);
    expect(cs.checks[0]!.name[0]).toEqual({ t: "code", v: "square(3)" });
    expect(cs.hints).toHaveLength(1);
    expect(cs.defines).toEqual(["square"]);
    expect(cs.uses).toEqual([]);
  });

  test("an explicit auto key on the step is kept and reported", () => {
    const { blocks } = parse(step("Square", SQUARE, '{auto="sq-done"}'));
    const s = blocks[0] as Extract<Block, { t: "step" }>;
    expect(s.auto).toBe("sq-done");
    expect((s.c.find((b) => b.t === "code-step") as CodeStepBlock).report).toBe("sq-done");
  });

  test("a later step records the earlier steps it builds on", () => {
    const { diag, ctx } = parse(step("Square", SQUARE) + "\n" + step("Cube", CUBE));
    expect(diag.errors).toEqual([]);
    const cube = ctx.codeSteps[1]!.block;
    expect(cube.step).toBe(2);
    expect(cube.uses.map((u) => [u.id, u.step, u.names])).toEqual([["square", 1, ["square"]]]);
    expect(cube.uses[0]!.solution).toContain("return x * x");
  });

  test("reports errors with the field that is wrong", () => {
    const cases: [string, RegExp][] = [
      ["id: Bad Id\nstarter: x\nsolution: x\nchecks: [{name: a, code: b}]", /kebab-case/],
      ["id: a\nsolution: x\nchecks: [{name: a, code: b}]", /needs `starter`/],
      ["id: a\nstarter: x\nsolution: x", /needs `checks`/],
      ["id: a\nstarter: x\nsolution: x\nchecks: [{name: a}]", /check 1 needs/],
      ["id: a\nstarter: x\nsolution: x\nchecks: [{name: a, code: b}]\nwhatever: 1", /unknown field "whatever"/],
      ["id: a\nstarter: x\nsolution: x\nchecks: [{name: a, code: b}]\ntimeout: 100", /timeout/],
      ["id: a\nstarter: [1]\nsolution: x\nchecks: [{name: a, code: b}]", /must be text/],
    ];
    for (const [yaml, re] of cases) {
      const { diag } = parse(step("S", yaml));
      expect(diag.errors.map((d) => d.message).join("\n")).toMatch(re);
    }
  });

  test("must sit inside a step, one per step, with unique ids", () => {
    expect(parse(`${fence}code-step\n${SQUARE}\n${fence}\n`).diag.errors[0]!.message).toMatch(/inside a ::::step/);
    const two = `::::step[Two]\n${fence}code-step\n${SQUARE}\n${fence}\n\n${fence}code-step\n${CUBE}\n${fence}\n::::\n`;
    expect(parse(two).diag.errors.map((d) => d.message).join()).toMatch(/at most one code-step/);
    expect(parse(step("A", SQUARE) + "\n" + step("B", SQUARE)).diag.errors.map((d) => d.message).join()).toMatch(/duplicate code-step id/);
  });
});

describe("names and dependencies", () => {
  test("providedNames counts top-level functions and classes only", () => {
    expect(providedNames("import math\nX = 1\ndef f(x):\n    def g(): pass\n    return x\nclass Body:\n    pass\nfor dt in [1]:\n    pass\n")).toEqual(["f", "Body"]);
  });

  test("referencedNames ignores comments and strings", () => {
    const r = referencedNames('x = f(1)  # uses g\nprint("h is here", \'k\')\n"""doc mentions m"""\n');
    expect(r.has("f")).toBe(true);
    expect(r.has("x")).toBe(true);
    for (const n of ["g", "h", "k", "m"]) expect(r.has(n)).toBe(false);
  });

  test("resolveUses follows the chain and lets a step shadow earlier definitions", () => {
    const earlier = [
      { id: "a", solution: "def a(): return 1", provides: ["a"] },
      { id: "b", solution: "def b(): return a()", provides: ["b"] },
      { id: "c", solution: "def c(): return 3", provides: ["c"] },
    ];
    expect(resolveUses(earlier, { code: ["b()"], provides: [] }).map((u) => u.step.id)).toEqual(["a", "b"]);
    expect(resolveUses(earlier, { code: ["def b(): pass\nb()"], provides: ["b"] }).map((u) => u.step.id)).toEqual([]);
    expect(resolveUses(earlier, { code: ["c()"], provides: [] }).map((u) => u.step.id)).toEqual(["c"]);
  });
});

describe("output and tracebacks", () => {
  test("the sink splits lines, mutes, and caps", () => {
    const got: string[] = [];
    const sink = new OutputSink((ls) => got.push(...ls.map((l) => l.text)), 0);
    const enc = new TextEncoder();
    sink.write(enc.encode("a\nb"));
    sink.muted = true;
    sink.write(enc.encode("hidden\n"));
    sink.muted = false;
    sink.write(enc.encode("c\n"));
    sink.end();
    expect(got).toEqual(["a", "bc"]);
    for (let i = 0; i < 1000; i++) sink.write(enc.encode(`${i}\n`));
    sink.end();
    expect(sink.truncated).toBe(true);
    expect(got.length).toBeLessThanOrEqual(400);
  });

  test("tracebacks lose the runner's frame and keep the reader's line", () => {
    const tb = parseTraceback('Traceback (most recent call last):\n  File "<stdin>", line 1, in <module>\n  File "your code", line 5, in <module>\n  File "your code", line 2, in f\nZeroDivisionError: divide by zero\n');
    expect(tb.line).toBe(2);
    expect(tb.type).toBe("ZeroDivisionError");
    expect(tb.message).toBe("ZeroDivisionError: divide by zero");
    expect(tb.traceback).not.toContain("<stdin>");
  });
});

describe("the runner (MicroPython in a Bun worker)", () => {
  test("runs earlier steps silently, shows the reader's prints and plots, and reports each check", async () => {
    const r = await runIsolated({
      setup: [{ label: "step 1", code: "def sq(x):\n    return x * x\nprint('setup output is hidden')\n" }],
      code: "import math\nprint('sq(3) =', sq(3))\nplot([1, 2, 3], [1, 4, math.inf], label='squares')\nplot_axes(xlabel='x', logy=True)\n",
      checks: [
        { name: "passes", code: "assert sq(2) == 4\n" },
        { name: "message", code: "assert sq(2) == 5, 'sq(2) gave %d' % sq(2)\n" },
        { name: "bare", code: "assert False\n" },
        { name: "raises", code: "undefined_name\n" },
      ],
    });
    expect(r.ok).toBe(true);
    expect(r.output).toEqual(["sq(3) = 9"]);
    expect(r.plots).toHaveLength(1);
    expect(r.plots[0]!.label).toBe("squares");
    expect(r.plots[0]!.x).toEqual([1, 2, 3]);
    expect(r.plots[0]!.y.slice(0, 2)).toEqual([1, 4]);
    expect(Number.isNaN(r.plots[0]!.y[2])).toBe(true);
    expect(r.axes).toMatchObject({ xlabel: "x", logy: true, logx: false });
    expect(r.checks!.map((c) => c.ok)).toEqual([true, false, false, false]);
    expect(r.checks![1]!.message).toBe("sq(2) gave 4");
    expect(r.checks![2]!.message).toBe("This check failed.");
    expect(r.checks![3]!.message).toMatch(/NameError/);
  });

  test("an error in the reader's code gives its line, and the checks do not run", async () => {
    const r = await runIsolated({ setup: [], code: "x = 1\n\ndef f():\n    return 1 / 0\n\nf()\n", checks: [{ name: "c", code: "pass\n" }] });
    expect(r.ok).toBe(false);
    expect(r.error!.where).toBe("code");
    expect(r.error!.line).toBe(4);
    expect(r.error!.message).toMatch(/ZeroDivisionError/);
    expect(r.checks).toBeUndefined();
  });

  test("a syntax error points at its line", async () => {
    const r = await runIsolated({ setup: [], code: "def f(:\n    pass\n" });
    expect(r.error!.message).toMatch(/SyntaxError/);
    expect(r.error!.line).toBe(1);
  });

  test("an error in an earlier step's code is reported as such", async () => {
    const r = await runIsolated({ setup: [{ label: "step 2", code: "raise ValueError('broken')\n" }], code: "print(1)\n" });
    expect(r.error).toMatchObject({ where: "setup", label: "step 2" });
    expect(r.output).toEqual([]);
  });

  test("an endless loop is stopped at the time limit", async () => {
    const t0 = Date.now();
    const r = await runIsolated({ setup: [], code: "x = 0\nwhile True:\n    x += 1\n" }, 600);
    expect(r.timedOut).toBe(true);
    expect(Date.now() - t0).toBeLessThan(10000);
  });

  test("each run starts from a fresh interpreter", async () => {
    await runIsolated({ setup: [], code: "leftover = 1\n" });
    const r = await runIsolated({ setup: [], code: "print('leftover' in globals())\n" });
    expect(r.output).toEqual(["False"]);
  });
});

describe("bun run check on code steps", () => {
  test("a failing reference solution is an error; a starter that already passes is a warning", async () => {
    const bad = SQUARE.replace("return x * x", "return x + x");
    const lazy = SQUARE.replace("return 0", "return x * x");
    const broken = SQUARE.replace("    return 0", "    return (");
    const { ctx } = parse(step("Bad", bad) + "\n" + step("Lazy", lazy.replace("id: square", "id: lazy")) + "\n" + step("Broken", broken.replace("id: square", "id: broken")));
    const diag = new Diagnostics("/");
    await checkCodeSteps([{ file: "/lab.md", codeSteps: ctx.codeSteps }], diag);
    const errors = diag.errors.map((d) => d.message).join("\n");
    const warnings = diag.warnings.map((d) => d.message).join("\n");
    expect(errors).toMatch(/code-step "square": the reference solution fails the check "`?square\(3\)`? is 9": got 6/);
    expect(errors).toMatch(/code-step "broken": the starter does not parse/);
    expect(warnings).toMatch(/code-step "lazy": the untouched starter already passes every check/);
  });
});
