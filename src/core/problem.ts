/**
 * Problem engine: turn a template + seed into a concrete problem, and check answers.
 *
 * A template is authored once; every seed gives different numbers (and sometimes
 * different wording), so a learner can retry a skill without memorising an answer.
 */
import { CONSTANTS, ExprError, evalExpr, evaluate, freeNames, parse, toTex, type Scope } from "./expr";
import { formatNumber, roundSig } from "./format";
import { hashString, makeRng, type Rng } from "./rng";
import type { Block, ParamSpec, ProblemInstance, ProblemTemplate } from "./types";

export const DEFAULT_TOLERANCE = 0.02;

/** `{{name}}` or `{{name:spec}}` */
export const PLACEHOLDER = /\{\{\s*([A-Za-z_][A-Za-z0-9_]*)\s*(?::\s*([A-Za-z0-9.]+)\s*)?\}\}/g;

const clean = (v: number) => Number(v.toPrecision(12));

export function sampleParam(spec: ParamSpec, rng: Rng): number | string {
  if ("value" in spec) return spec.value;
  if ("choice" in spec) return rng.pick(spec.choice);
  if ("int" in spec) return rng.int(spec.int[0], spec.int[1]);
  if ("log" in spec) {
    const [a, b] = spec.log;
    return roundSig(Math.exp(rng.uniform(Math.log(a), Math.log(b))), spec.sig ?? 2);
  }
  const [a, b] = spec.range;
  if (spec.step) {
    const n = Math.round((b - a) / spec.step);
    return clean(a + rng.int(0, n) * spec.step);
  }
  return roundSig(rng.uniform(a, b), 3);
}

export class ProblemError extends Error {}

/** Sample parameters and compute derived values. Deterministic in (lesson, template, seed). */
export function buildScope(tpl: ProblemTemplate, lesson: string, seed: number): { scope: Record<string, number | string>; rng: Rng } {
  const rng = makeRng((seed ^ hashString(`${lesson}/${tpl.id}`)) >>> 0);
  for (let attempt = 0; attempt < 300; attempt++) {
    const scope: Record<string, number | string> = {};
    if (tpl.cases?.length) Object.assign(scope, rng.pick(tpl.cases));
    if (tpl.params) for (const [name, spec] of Object.entries(tpl.params)) scope[name] = sampleParam(spec, rng);
    let ok = true;
    for (const [name, expr] of tpl.derived ?? []) {
      const v = evalExpr(expr, scope);
      if (!Number.isFinite(v)) {
        ok = false;
        break;
      }
      scope[name] = v;
    }
    if (!ok) continue;
    if ((tpl.require ?? []).every((r) => evalExpr(r, scope))) return { scope, rng };
  }
  throw new ProblemError(`Could not satisfy the constraints of problem "${tpl.id}" after 300 tries.`);
}

/** Around a formula that came with a value ("the gain $K_p$"), until interpolate() makes a node of it. */
const OPEN = "\u0001", CLOSE = "\u0002";

function fill(text: string, scope: Record<string, number | string>, math: boolean): string {
  return text.replace(PLACEHOLDER, (whole, name: string, spec: string | undefined, at: number) => {
    const v = scope[name];
    if (v === undefined) return whole;
    if (typeof v === "string") return math ? `\\text{${v}}` : v.replace(/\$([^$]+)\$/g, `${OPEN}$1${CLOSE}`);
    const s = formatNumber(v, spec, { math });
    if (!math) return s;
    // Raised to a power, 8.3×10⁻⁴ needs brackets (TeX refuses the double superscript), and so does −3 (−3² is −9).
    const after = /^\s*\^\{?\s*(\\circ)?/.exec(text.slice(at + whole.length));
    return after && (s.includes("^") || (s.startsWith("-") && !after[1])) ? `(${s})` : s;
  });
}

/** Deep-copy an AST fragment, resolving placeholders in text and math nodes. */
export function interpolate<T>(node: T, scope: Record<string, number | string>): T {
  const walk = (n: unknown): unknown => {
    // One piece of text becomes several where a value in it holds a formula.
    if (Array.isArray(n)) return n.flatMap((x) => {
      const y = walk(x);
      if (x?.t !== "text" || !(y as { v: string }).v.includes(OPEN)) return [y];
      return (y as { v: string }).v.split(new RegExp(`${OPEN}([^${CLOSE}]*)${CLOSE}`))
        .map((v, i) => (i % 2 ? { t: "math", v } : { ...x, v })).filter((p) => p.v);
    });
    if (n && typeof n === "object") {
      const o = n as Record<string, unknown>;
      if (o.t === "text") return { ...o, v: fill(o.v as string, scope, false) };
      if (o.t === "math") return { ...o, v: fill(o.v as string, scope, true) };
      if (o.t === "code") return o;
      const out: Record<string, unknown> = {};
      for (const k in o) out[k] = walk(o[k]);
      return out;
    }
    return n;
  };
  return walk(node) as T;
}

export function instantiate(tpl: ProblemTemplate, lesson: string, seed: number): ProblemInstance {
  const { scope, rng } = buildScope(tpl, lesson, seed);
  return fillIn(tpl, lesson, seed, scope, tpl.prompts[Math.floor(rng.next() * tpl.prompts.length)]!);
}

function fillIn(tpl: ProblemTemplate, lesson: string, seed: number, scope: Record<string, number | string>, promptAst: Block[]): ProblemInstance {
  const inst: ProblemInstance = {
    lesson,
    id: tpl.id,
    seed,
    type: tpl.type,
    level: tpl.level,
    section: tpl.section,
    prompt: interpolate(promptAst, scope),
    hints: (tpl.hints ?? []).map((h) => interpolate(h, scope)),
    solution: interpolate(tpl.solution, scope),
    rubric: (tpl.rubric ?? []).map((r) => interpolate(r, scope)),
    tolerance: tpl.tolerance ?? DEFAULT_TOLERANCE,
    abs: tpl.abs,
    unit: tpl.unit,
    scope,
  };
  if (tpl.type === "numeric") {
    const value = evalExpr(tpl.answer!, scope);
    if (!Number.isFinite(value)) throw new ProblemError(`Problem "${tpl.id}" produced a non-finite answer.`);
    inst.value = value;
  } else if (tpl.type === "expression") {
    inst.expr = tpl.answer!;
    inst.exprVars = tpl.vars ?? {};
    inst.answerTex = tpl.answerTex ?? toTex(parse(tpl.answer!), tpl.symbols);
    inst.catches = tpl.catches;
  } else if (tpl.type === "steps") {
    inst.steps = tpl.steps!.map((s) => fillIn(s, lesson, seed, scope, s.prompts[0]!));
  }
  inst.symbols = tpl.symbols;
  inst.lhs = tpl.lhs;
  return inst;
}

// ───────────────────────────── checking ─────────────────────────────

export interface CheckResult {
  ok: boolean;
  /** Input could not be understood. Does not count as a try. */
  error?: string;
  /** Wrong, but here is a nudge. */
  feedback?: string;
  /** The learner's value (numeric problems). */
  value?: number;
}

export function isClose(got: number, expected: number, tol: number, abs?: number): boolean {
  if (!Number.isFinite(got)) return false;
  if (abs !== undefined) return Math.abs(got - expected) <= abs + 1e-12;
  if (expected === 0) return Math.abs(got) <= 1e-9;
  return Math.abs(got - expected) <= tol * Math.abs(expected) * (1 + 1e-9);
}

function describeError(e: unknown): string {
  return e instanceof ExprError ? e.message : "Could not read that.";
}

/** Evaluate what a learner typed into a numeric box. Throws ExprError on bad input. */
export function evalLearnerNumber(input: string): number {
  const trimmed = input.trim();
  if (!trimmed) throw new ExprError("Type a number or an expression.");
  // "3x10^8", "1.2 X 10^-3": in a box that takes only numbers, an x between two numbers can only mean times.
  const ast = parse(trimmed.replace(/([\d)])\s*[xX]\s*(?=[\d(])/g, "$1*"), { implicit: true });
  for (const name of freeNames(ast)) {
    if (CONSTANTS[name] === undefined) {
      throw new ExprError(
        `"${name}" isn't something I can evaluate. Enter a number or an expression such as 9.81*3.2^2, and leave the unit off. It's shown beside the box.`,
      );
    }
  }
  const v = evaluate(ast, {});
  if (Number.isNaN(v)) throw new ExprError("That expression is undefined (e.g. the square root of a negative number).");
  if (!Number.isFinite(v)) throw new ExprError("That expression is infinite (dividing by zero?).");
  return v;
}

export function checkNumeric(input: string, inst: ProblemInstance): CheckResult {
  let got: number;
  try {
    got = evalLearnerNumber(input);
  } catch (e) {
    return { ok: false, error: describeError(e) };
  }
  const expected = inst.value!;
  const tol = inst.tolerance;
  if (isClose(got, expected, tol, inst.abs)) return { ok: true, value: got };

  let feedback: string | undefined;
  if (expected !== 0 && got !== 0) {
    const ratio = got / expected;
    const k = Math.round(Math.log10(Math.abs(ratio)));
    if (isClose(-got, expected, tol, inst.abs)) {
      feedback = "Right magnitude, wrong sign. Check your sign convention.";
    } else if (k !== 0 && isClose(got / 10 ** k, expected, tol)) {
      feedback = `You're off by a factor of 10${k === 1 ? "" : `^${k}`}. Check unit prefixes and conversions${inst.unit ? ` (answer in ${inst.unit})` : ""}.`;
    } else if (k !== 0 && isClose(-got / 10 ** k, expected, tol)) {
      feedback = "Check both the sign and the unit conversion.";
    } else if (Math.abs(ratio - 1) < 0.1) {
      feedback = `Close, within ${Math.max(1, Math.round(Math.abs(ratio - 1) * 100))}%. Carry more digits through the intermediate steps, or look for a small slip.`;
    }
  }
  return { ok: false, feedback, value: got };
}

/** Learner expression → TeX, for a live "this is how I read it" preview. Null if unparseable. */
export function previewTex(input: string): string | null {
  try {
    return toTex(parse(input, { implicit: true }));
  } catch {
    return null;
  }
}

/**
 * Compare a learner's symbolic answer with the reference by evaluating both at
 * random points. Two expressions that agree at 8 random points to 1 part in 10⁶
 * are, for our purposes, the same function.
 */
export function checkExpression(input: string, inst: Pick<ProblemInstance, "expr" | "exprVars" | "seed" | "catches">): CheckResult {
  const r = compareExpression(input, inst);
  if (r.ok || r.error) return r;
  const known = inst.catches?.find((c) => compareExpression(input, { ...inst, expr: c.expr }).ok);
  return known ? { ok: false, feedback: known.say } : r;
}

function compareExpression(input: string, inst: Pick<ProblemInstance, "expr" | "exprVars" | "seed">): CheckResult {
  const vars = inst.exprVars ?? {};
  const names = Object.keys(vars);
  let ast;
  try {
    if (!input.trim()) throw new ExprError("Type an expression.");
    ast = parse(input, { implicit: true });
    for (const name of freeNames(ast)) {
      if (!(name in vars) && name !== "pi" && name !== "e") {
        const allowed = names.length ? names.join(", ") : "numbers only";
        throw new ExprError(
          `"${name}" isn't one of the symbols in this problem (${allowed}). Separate symbols with * or a space: "m*g*h", not "mgh".`,
        );
      }
    }
  } catch (e) {
    return { ok: false, error: describeError(e) };
  }
  const ref = parse(inst.expr!);
  const rng = makeRng(hashString(inst.expr!) ^ inst.seed);
  let compared = 0;
  let signFlips = 0;
  for (let tries = 0; tries < 200 && compared < 8; tries++) {
    const scope: Scope = {};
    for (const n of names) scope[n] = rng.uniform(vars[n]![0], vars[n]![1]);
    let want: number;
    try {
      want = evaluate(ref, scope);
    } catch {
      continue;
    }
    if (!Number.isFinite(want)) continue;
    let got: number;
    try {
      got = evaluate(ast, scope);
    } catch (e) {
      return { ok: false, error: describeError(e) };
    }
    compared++;
    const scale = Math.max(Math.abs(want), 1e-12);
    if (!(Math.abs(got - want) <= 1e-6 * scale)) {
      if (Math.abs(got + want) <= 1e-6 * scale) {
        signFlips++;
        continue;
      }
      return { ok: false };
    }
  }
  if (compared === 0) return { ok: false, error: "Could not evaluate this problem's reference answer." };
  if (signFlips === compared) return { ok: false, feedback: "Right form, wrong overall sign." };
  if (signFlips > 0) return { ok: false };
  return { ok: true };
}

export function check(input: string, inst: ProblemInstance): CheckResult {
  if (inst.type === "numeric") return checkNumeric(input, inst);
  if (inst.type === "expression") return checkExpression(input, inst);
  return { ok: false, error: "This problem is self-graded." };
}

/** The reference answer, formatted for display. */
export function answerText(inst: ProblemInstance): { tex: string; unit?: string } {
  if (inst.type === "numeric") {
    // Whole numbers are shown as they are ("11 days", not "11.00"); everything else to four figures.
    const v = inst.value!;
    const whole = Number.isInteger(Number(v.toPrecision(12))) && Math.abs(v) < 1e7;
    return { tex: formatNumber(whole ? Math.round(v) : v, whole ? undefined : "4", { math: true }), unit: inst.unit };
  }
  if (inst.type === "expression") return { tex: inst.answerTex ?? "" };
  return { tex: "" };
}

const STRICT_PLACEHOLDER = new RegExp(`^${PLACEHOLDER.source}$`);
// Significant figures from 1: `{{x:0}}` (perhaps meant as "no decimals") cannot be formatted at all.
const VALID_FORMAT = /^([1-9]\d*|\.\d+f|e\d+|int)$/;

/**
 * `{{…}}` groups that would not be filled in the way the author meant (for validation).
 * Only `{{name}}` and `{{name:format}}` are placeholders: anything else — `{{a/2}}`,
 * `{{10*log10(x)}}` — is left in the text literally, and an unknown format silently falls
 * back to the default.
 */
export function badPlaceholders(node: unknown, out: { raw: string; why: "syntax" | "format" | "code" }[] = []): { raw: string; why: "syntax" | "format" | "code" }[] {
  if (Array.isArray(node)) node.forEach((n) => badPlaceholders(n, out));
  else if (node && typeof node === "object") {
    const o = node as Record<string, unknown>;
    if ((o.t === "text" || o.t === "math") && typeof o.v === "string") {
      for (const m of o.v.matchAll(/\{\{([^{}]*)\}\}/g)) {
        const strict = STRICT_PLACEHOLDER.exec(m[0]);
        if (!strict) out.push({ raw: m[0], why: "syntax" });
        else if (strict[2] !== undefined && !VALID_FORMAT.test(strict[2])) out.push({ raw: m[0], why: "format" });
      }
    } else if (o.t === "code" && typeof o.v === "string") {
      // Code is shown verbatim, so a placeholder inside it would reach the learner unfilled.
      for (const m of o.v.matchAll(/\{\{([^{}]*)\}\}/g)) if (STRICT_PLACEHOLDER.test(m[0])) out.push({ raw: m[0], why: "code" });
    } else for (const k in o) badPlaceholders(o[k], out);
  }
  return out;
}

/** Every placeholder name used in a fragment (for validation). */
export function placeholdersIn(node: unknown, out = new Set<string>()): Set<string> {
  if (Array.isArray(node)) node.forEach((n) => placeholdersIn(n, out));
  else if (node && typeof node === "object") {
    const o = node as Record<string, unknown>;
    if ((o.t === "text" || o.t === "math") && typeof o.v === "string") {
      for (const m of o.v.matchAll(PLACEHOLDER)) out.add(m[1]!);
    } else for (const k in o) placeholdersIn(o[k], out);
  }
  return out;
}

export type { Block };
