/**
 * Compile and validate a ```problem block (YAML) into a ProblemTemplate.
 *
 * Validation is strict on purpose: content is written by many hands (human and
 * agent), and a typo in a template should fail the build with a precise
 * message rather than surface as a broken question a week into the course.
 */
import katex from "katex";
import { CONSTANTS, ExprError, FUNCTIONS, evalExpr, freeNames, parse } from "../core/expr";
import { badPlaceholders, buildScope, checkExpression, checkNumeric, instantiate, placeholdersIn } from "../core/problem";
import type { Ask, Block, Catch, ParamSpec, ProblemTemplate, ProblemType } from "../core/types";
import type { Diagnostics } from "./diagnostics";
import { fragmentBlocks, type MdContext } from "./markdown";

const KEYS = new Set([
  "id", "type", "level", "quick", "cases", "params", "derived", "require", "prompt", "prompts",
  "hint", "hints", "solution", "answer", "unit", "tolerance", "abs", "vars", "answerTex", "rubric", "symbols", "lhs", "catch", "steps",
]);
const NAME = /^[A-Za-z_][A-Za-z0-9_]*$/;
const ID = /^[a-z0-9][a-z0-9-]*$/;
/** Single-letter constants that are easy to use by accident. */
const SNEAKY = new Set(["e", "c", "G"]);

interface Opts {
  file: string;
  line: number;
  lessonId: string;
  section: string;
  diag: Diagnostics;
  parent: MdContext;
}

export function compileProblem(raw: unknown, o: Opts): ProblemTemplate | null {
  const { diag, file, line } = o;
  let failed = false;
  const fail = (msg: string) => {
    diag.error(file, `problem${id ? ` "${id}"` : ""}: ${msg}`, line);
    failed = true;
  };
  const warn = (msg: string) => diag.warn(file, `problem${id ? ` "${id}"` : ""}: ${msg}`, line);

  let id = "";
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    fail("the block must be a YAML mapping (key: value lines).");
    return null;
  }
  const r = raw as Record<string, unknown>;
  for (const k of Object.keys(r)) if (!KEYS.has(k)) fail(`unknown key "${k}". Allowed: ${[...KEYS].join(", ")}.`);

  if (typeof r.id !== "string" || !ID.test(r.id)) {
    fail('needs an `id` in kebab-case, e.g. id: delta-v-single-stage');
    return null;
  }
  id = r.id;

  // ── variables ──
  const scopeNames = new Set<string>();
  const stringNames = new Set<string>();
  const checkName = (name: string, what: string) => {
    if (!NAME.test(name)) fail(`${what} name "${name}" must be a simple identifier (letters, digits, underscore).`);
    else if (FUNCTIONS[name]) fail(`${what} name "${name}" collides with the function ${name}().`);
    else if (scopeNames.has(name)) fail(`"${name}" is defined twice.`);
    scopeNames.add(name);
  };

  let cases: Record<string, number | string>[] | undefined;
  if (r.cases !== undefined) {
    if (!Array.isArray(r.cases) || r.cases.length === 0 || r.cases.some((c) => !c || typeof c !== "object" || Array.isArray(c))) {
      fail("`cases` must be a list of mappings, e.g. - {body: Mars, g: 3.71}");
    } else {
      cases = r.cases as Record<string, number | string>[];
      const keys = Object.keys(cases[0]!);
      for (const c of cases) {
        if (Object.keys(c).sort().join() !== keys.slice().sort().join()) fail("every row in `cases` must have the same keys.");
        for (const [k, v] of Object.entries(c)) {
          if (typeof v !== "number" && typeof v !== "string") fail(`cases.${k} must be a number or text.`);
          if (typeof v === "string") stringNames.add(k);
        }
      }
      keys.forEach((k) => checkName(k, "case"));
    }
  }

  let params: Record<string, ParamSpec> | undefined;
  if (r.params !== undefined) {
    if (!r.params || typeof r.params !== "object" || Array.isArray(r.params)) fail("`params` must be a mapping of name → spec.");
    else {
      params = {};
      for (const [name, spec] of Object.entries(r.params as Record<string, unknown>)) {
        checkName(name, "param");
        const ps = paramSpec(spec);
        if (typeof ps === "string") fail(`param "${name}": ${ps}`);
        else {
          params[name] = ps;
          if (("choice" in ps && ps.choice.some((c) => typeof c === "string")) || ("value" in ps && typeof ps.value === "string")) {
            stringNames.add(name);
          }
        }
      }
    }
  }

  const exprOk = (src: unknown, what: string, extra: string[] = []): string | null => {
    const s = typeof src === "number" ? String(src) : src;
    if (typeof s !== "string" || !s.trim()) {
      fail(`${what} must be an expression.`);
      return null;
    }
    try {
      const ast = parse(s);
      for (const n of freeNames(ast)) {
        if (stringNames.has(n)) fail(`${what} uses "${n}", which is text, in a calculation.`);
        else if (!scopeNames.has(n) && !extra.includes(n)) {
          if (CONSTANTS[n] === undefined) fail(`${what} uses "${n}", which is not defined. (Define it in params/derived, or check the spelling.)`);
          else if (SNEAKY.has(n)) warn(`${what} uses the built-in constant ${n} = ${CONSTANTS[n]}. If you meant a variable, define it in params.`);
        }
      }
    } catch (e) {
      fail(`${what} does not parse: ${e instanceof ExprError ? e.message : String(e)} — in \`${s}\``);
      return null;
    }
    return s;
  };

  const derived: [string, string][] = [];
  if (r.derived !== undefined) {
    if (!r.derived || typeof r.derived !== "object" || Array.isArray(r.derived)) fail("`derived` must be a mapping of name → expression.");
    else {
      for (const [name, src] of Object.entries(r.derived as Record<string, unknown>)) {
        const s = exprOk(src, `derived "${name}"`);
        checkName(name, "derived");
        if (s) derived.push([name, s]);
      }
    }
  }

  const require: string[] = [];
  if (r.require !== undefined) {
    for (const src of Array.isArray(r.require) ? r.require : [r.require]) {
      const s = exprOk(src, "`require`");
      if (s) require.push(s);
    }
  }

  // ── type ──
  let type: ProblemType;
  if (r.type !== undefined) {
    if (r.type !== "numeric" && r.type !== "expression" && r.type !== "self" && r.type !== "steps") {
      fail('`type` must be numeric, expression, self or steps. (There is no multiple choice by design.)');
      return null;
    }
    type = r.type;
  } else type = r.steps !== undefined ? "steps" : r.vars !== undefined ? "expression" : r.answer !== undefined ? "numeric" : "self";

  const level = r.level === undefined ? 1 : r.level;
  if (level !== 1 && level !== 2 && level !== 3) fail("`level` must be 1, 2 or 3.");
  if (r.quick !== undefined && typeof r.quick !== "boolean") fail("`quick` must be true or false.");

  // ── text ──
  const md = (src: unknown, what: string): Block[] | null => {
    if (typeof src !== "string" || !src.trim()) {
      fail(`${what} must be non-empty text.`);
      return null;
    }
    if (/[\x00-\x08\x0b\x0c\x0e-\x1f]/.test(src)) {
      fail(`${what} contains control characters — a LaTeX backslash was probably eaten by a double-quoted YAML string. Use a block scalar (|) instead.`);
    }
    return fragmentBlocks(src, o.parent, line);
  };

  const prompts: Block[][] = [];
  if (r.prompt !== undefined && r.prompts !== undefined) fail("use either `prompt` or `prompts`, not both.");
  const rawPrompts = r.prompts !== undefined ? r.prompts : r.prompt !== undefined ? [r.prompt] : [];
  if (!Array.isArray(rawPrompts) || rawPrompts.length === 0) fail("needs a `prompt` (or a `prompts` list of alternative phrasings).");
  else for (const p of rawPrompts) {
    const b = md(p, "`prompt`");
    if (b) prompts.push(b);
  }

  const hints: Block[][] = [];
  const rawHints = r.hints ?? r.hint;
  if (rawHints !== undefined) {
    for (const h of Array.isArray(rawHints) ? rawHints : [rawHints]) {
      const b = md(h, "`hint`");
      if (b) hints.push(b);
    }
  }

  // A problem in steps has its solutions in the steps.
  if (type === "steps" && r.solution !== undefined) fail("a problem in steps has no `solution` of its own; each step has one.");
  const solution = type === "steps" ? [] : md(r.solution, "`solution`") ?? [];

  const tpl: ProblemTemplate = {
    id,
    type,
    level: (level as 1 | 2 | 3) ?? 1,
    section: o.section,
    quick: r.quick === true,
    cases,
    params,
    derived: derived.length ? derived : undefined,
    require: require.length ? require : undefined,
    prompts,
    hints: hints.length ? hints : undefined,
    solution,
  };

  // ── answers ──
  if (type === "numeric") {
    const a = exprOk(r.answer, "`answer`");
    if (a) tpl.answer = a;
    if (r.unit !== undefined) {
      if (typeof r.unit !== "string") fail("`unit` must be text, e.g. unit: m/s");
      else tpl.unit = r.unit;
    }
    if (r.tolerance !== undefined) {
      if (typeof r.tolerance !== "number" || r.tolerance <= 0 || r.tolerance > 0.25) fail("`tolerance` is a relative tolerance between 0 and 0.25 (default 0.02).");
      else tpl.tolerance = r.tolerance;
    }
    if (r.abs !== undefined) {
      if (typeof r.abs !== "number" || r.abs < 0) fail("`abs` is an absolute tolerance ≥ 0.");
      else tpl.abs = r.abs;
    }
    if (r.vars !== undefined || r.rubric !== undefined || r.answerTex !== undefined) fail("`vars`, `answerTex` and `rubric` do not apply to numeric problems.");
  } else if (type === "expression") {
    const vars = varRanges(r.vars, fail);
    tpl.vars = vars;
    if (typeof r.answer !== "string") fail("expression problems need `answer`: the reference expression, e.g. answer: sqrt(2*g*h)");
    else {
      const a = exprOk(r.answer, "`answer`", Object.keys(vars));
      if (a) tpl.answer = a;
    }
    if (r.answerTex !== undefined) {
      if (typeof r.answerTex !== "string") fail("`answerTex` must be LaTeX text.");
      else tpl.answerTex = r.answerTex;
    }
    if (r.unit !== undefined || r.tolerance !== undefined || r.abs !== undefined) fail("`unit`, `tolerance` and `abs` do not apply to expression problems.");
    Object.assign(tpl, fieldKeys(r, Object.keys(vars), fail));
  } else if (type === "steps") {
    if (r.answer !== undefined || r.rubric !== undefined || r.hints !== undefined || r.hint !== undefined) fail("a problem in steps has no `answer`, `rubric` or `hints` of its own; its steps have them.");
    if (!Array.isArray(r.steps) || r.steps.length < 2) fail("`steps` must be a list of at least two parts, each with an `ask`, an `answer` and a `solution`.");
    else {
      // Each part is compiled (and checked) as a problem that has the numbers of the whole.
      const parts = r.steps.map((s: unknown, i) => {
        const { ask, ...rest } = (s ?? {}) as Record<string, unknown>;
        for (const k of ["id", "cases", "params", "derived", "require", "level", "quick", "prompt", "prompts", "steps"]) if (k in rest) fail(`step ${i + 1}: \`${k}\` belongs to the whole problem.`);
        const part = compileProblem({
          ...rest, id: `${id}-${i + 1}`, prompt: ask, level: r.level,
          ...(r.cases ? { cases: r.cases } : {}), ...(r.params ? { params: r.params } : {}), ...(r.derived ? { derived: r.derived } : {}), ...(r.require ? { require: r.require } : {}),
        }, o);
        if (!part) failed = true;
        else if (part.type === "self") fail(`step ${i + 1} needs an \`answer\`: the parts of a problem in steps are checked.`);
        return part;
      });
      tpl.steps = parts.flatMap((p) => (p ? [{ ...p, cases: undefined, params: undefined, derived: undefined, require: undefined }] : []));
      tpl.solution = tpl.steps.flatMap((p) => p.solution);
    }
  } else {
    if (r.answer !== undefined) fail("self-graded problems have no `answer`; put the model answer in `solution`.");
    const rubric: Block[][] = [];
    if (r.rubric !== undefined) {
      if (!Array.isArray(r.rubric)) fail("`rubric` must be a list of key points.");
      else for (const item of r.rubric) {
        const b = md(item, "`rubric` item");
        if (b) rubric.push(b);
      }
    }
    if (rubric.length) tpl.rubric = rubric;
    else warn("self-graded problem without a `rubric` — add 2–4 key points the learner can check their answer against.");
  }

  if (failed) return null;

  // ── placeholders ──
  const used = placeholdersIn([tpl.prompts, tpl.hints ?? [], tpl.solution, tpl.rubric ?? []]);
  for (const name of used) {
    if (!scopeNames.has(name)) {
      fail(`text uses {{${name}}} but "${name}" is not defined in cases/params/derived. (If this is LaTeX like {{x}}, add spaces: { {x} }.)`);
    }
  }
  for (const bad of badPlaceholders([tpl.prompts, tpl.hints ?? [], tpl.solution, tpl.rubric ?? []])) {
    if (bad.why === "syntax") {
      fail(`text contains ${bad.raw}, which is not a placeholder and would be shown to the learner literally. A placeholder is {{name}} or {{name:format}} only — compute the expression in \`derived\` and reference the result. (If this is LaTeX grouping, add spaces: { {…} }.)`);
    } else if (bad.why === "code") {
      fail(`${bad.raw} is inside \`code\`, where placeholders are not filled in — the learner would see it literally. Put the value in ordinary text or in math instead.`);
    } else {
      fail(`${bad.raw} has an unknown number format. Use {{name:3}} (significant figures), {{name:.2f}} (decimals), {{name:e2}} (scientific) or {{name:int}}.`);
    }
  }
  // A value may hold formulas between dollar signs. Nothing else in it is read as Markdown or TeX.
  for (const v of [...(tpl.cases ?? []).flatMap((c) => Object.values(c)), ...Object.values(tpl.params ?? {}).flatMap((p) => ("choice" in p ? p.choice : "value" in p ? [p.value] : []))]) {
    const rest = typeof v === "string" ? v.replace(/\$[^$]+\$/g, "") : "";
    if (/[$\\`]|\*\*/.test(rest)) fail(`the value "${v}" would be shown to the learner with its markup. Formulas go between dollar signs ("the gain $K_p$"); a value can't hold any other markup.`);
  }
  if (failed) return null;

  // ── sample it ──
  try {
    const values = new Set<number>();
    for (let seed = 1; seed <= 24; seed++) {
      const inst = instantiate(tpl, o.lessonId, seed * 7919);
      if (type === "numeric") {
        values.add(inst.value!);
        const self = checkNumeric(String(inst.value), inst);
        if (!self.ok) {
          fail(`reference answer ${inst.value} does not pass its own check (seed ${seed}).`);
          break;
        }
      } else if (type === "expression") {
        const self = checkExpression(inst.expr!, inst);
        if (!self.ok) {
          fail(`reference expression cannot be evaluated over the sampling ranges in \`vars\`${self.error ? `: ${self.error}` : ""}.`);
          break;
        }
      }
    }
    if (type === "numeric" && (params || cases) && values.size === 1) {
      warn("the answer never changes across seeds — do the parameters actually feed into `answer`?");
    }
    if (type === "numeric" && !params && !cases) {
      warn("no `params`: every attempt will see identical numbers. Add parameters so retries differ.");
    }
    if (type === "numeric" && !failed) {
      const bad = endpointFailure(tpl, o.lessonId);
      if (bad) fail(`the answer is not a number when ${bad}, ends of their ranges that practice will sometimes draw (and then fail to show the problem). Rule them out with \`require\`, or change the ranges.`);
    }
  } catch (e) {
    fail(`could not generate a variant: ${(e as Error).message}`);
    return null;
  }

  return failed ? null : tpl;
}

/** The values a discrete parameter can take at its ends (every value, for a short choice); null for a continuous one. */
function ends(spec: ParamSpec): (number | string)[] | null {
  if ("choice" in spec) return spec.choice.length <= 8 ? spec.choice : null;
  if ("int" in spec) return [spec.int[0], spec.int[1]];
  if ("range" in spec && spec.step) {
    const n = Math.round((spec.range[1] - spec.range[0]) / spec.step);
    return [spec.range[0], Number((spec.range[0] + n * spec.step).toPrecision(12))];
  }
  return null;
}

/**
 * Random seeds rarely land on the corners of the parameter space, where answers tend to break (a
 * difference that reaches zero, a root of a negative). Put the discrete parameters at their ends, in
 * every combination and with every case row, the others as sampled, and evaluate the answer the way
 * a variant would be made. Returns the first combination whose answer is not a finite number.
 */
function endpointFailure(tpl: ProblemTemplate, lessonId: string): string | null {
  const names = Object.entries(tpl.params ?? {}).flatMap(([name, spec]) => (ends(spec) ? [name] : [])).slice(0, 8);
  const rows: Record<string, number | string>[] = tpl.cases?.length ? tpl.cases : [{}];
  if (!names.length && rows.length < 2) return null;
  let budget = 2000;
  for (let seed = 1; seed <= 2; seed++) {
    const { scope: sampled } = buildScope(tpl, lessonId, seed * 7919);
    for (const row of rows) {
      for (let mask = 0; mask < 1 << names.length; mask++) {
        if (--budget < 0) return null;
        const scope: Record<string, number | string> = { ...sampled, ...row };
        names.forEach((n, i) => {
          const e = ends(tpl.params![n]!)!;
          scope[n] = e[(mask >> i) & 1 ? e.length - 1 : 0]!;
        });
        let drawn = true;
        for (const [name, expr] of tpl.derived ?? []) {
          const v = evalExpr(expr, scope);
          // buildScope draws again when a derived value is not finite, and so never shows this one.
          if (!Number.isFinite(v)) drawn = false;
          scope[name] = v;
        }
        if (!drawn || !(tpl.require ?? []).every((r) => evalExpr(r, scope))) continue;
        if (!Number.isFinite(evalExpr(tpl.answer!, scope))) {
          return [...names, ...Object.keys(row)].map((n) => `${n} = ${scope[n]}`).join(", ");
        }
      }
    }
  }
  return null;
}

function paramSpec(spec: unknown): ParamSpec | string {
  if (typeof spec === "number" || typeof spec === "string") return { value: spec };
  if (Array.isArray(spec)) return "use {range: [lo, hi], step: s}, {int: [lo, hi]}, {log: [lo, hi]} or {choice: [a, b, c]} — a bare list is ambiguous.";
  if (!spec || typeof spec !== "object") return "must be a mapping such as {range: [1, 5], step: 0.5}.";
  const s = spec as Record<string, unknown>;
  const pair = (v: unknown): v is [number, number] =>
    Array.isArray(v) && v.length === 2 && typeof v[0] === "number" && typeof v[1] === "number" && v[0] <= v[1];
  const kinds = ["range", "int", "log", "choice", "value"].filter((k) => k in s);
  if (kinds.length !== 1) return "needs exactly one of: range, int, log, choice, value.";
  const extra = Object.keys(s).filter((k) => k !== kinds[0] && !(kinds[0] === "range" && k === "step") && !(kinds[0] === "log" && k === "sig"));
  if (extra.length) return `unexpected key(s): ${extra.join(", ")}.`;
  if ("range" in s) {
    if (!pair(s.range)) return "range must be [low, high].";
    if (s.step !== undefined && (typeof s.step !== "number" || s.step <= 0)) return "step must be a positive number.";
    return { range: s.range, step: s.step as number | undefined };
  }
  if ("int" in s) {
    if (!pair(s.int) || !Number.isInteger(s.int[0]) || !Number.isInteger(s.int[1])) return "int must be [low, high] integers.";
    return { int: s.int };
  }
  if ("log" in s) {
    if (!pair(s.log) || s.log[0] <= 0) return "log must be [low, high] with low > 0.";
    if (s.sig !== undefined && (typeof s.sig !== "number" || s.sig < 1)) return "sig must be a positive integer.";
    return { log: s.log, sig: s.sig as number | undefined };
  }
  if ("choice" in s) {
    if (!Array.isArray(s.choice) || s.choice.length === 0 || s.choice.some((c) => typeof c !== "number" && typeof c !== "string")) {
      return "choice must be a non-empty list of numbers or text.";
    }
    return { choice: s.choice as (number | string)[] };
  }
  if (typeof s.value !== "number" && typeof s.value !== "string") return "value must be a number or text.";
  return { value: s.value };
}

/** `symbols`, `lhs` and `catch`: what the equation field needs, for a problem or a :::think. */
function fieldKeys(r: Record<string, unknown>, names: string[], fail: (m: string) => void): { symbols?: Record<string, string>; lhs?: string; catches?: Catch[] } {
  const out: { symbols?: Record<string, string>; lhs?: string; catches?: Catch[] } = {};
  const tex = (v: unknown, what: string): v is string => {
    if (typeof v !== "string") return fail(`${what} must be LaTeX text.`), false;
    try {
      katex.renderToString(v, { throwOnError: true, strict: false });
      return true;
    } catch (e) {
      return fail(`${what}: ${(e as Error).message}`), false;
    }
  };
  if (r.symbols !== undefined) {
    const map = (r.symbols ?? {}) as Record<string, unknown>;
    for (const [k, v] of Object.entries(map)) {
      if (!names.includes(k)) fail(`symbols: "${k}" is not one of \`vars\`.`);
      tex(v, `symbols.${k}`);
    }
    out.symbols = map as Record<string, string>;
  }
  if (r.lhs !== undefined && tex(r.lhs, "`lhs`")) out.lhs = r.lhs;
  if (r.catch !== undefined) {
    const list = Array.isArray(r.catch) ? r.catch : [];
    if (!list.length) fail("`catch` must be a list of {answer, say}.");
    out.catches = list.flatMap((c) => {
      if (typeof c?.answer !== "string" || typeof c?.say !== "string") return fail("each `catch` needs an `answer` and a `say`."), [];
      try {
        for (const n of freeNames(parse(c.answer))) if (!names.includes(n) && n !== "pi" && n !== "e") fail(`catch: "${n}" is not one of \`vars\`.`);
      } catch (e) {
        fail(`catch \`${c.answer}\`: ${(e as Error).message}`);
      }
      return [{ expr: c.answer, say: c.say }];
    });
  }
  return out;
}

/** `vars` as a list of symbols, or as a map from each to the range its values are drawn from. */
function varRanges(raw: unknown, fail: (m: string) => void): Record<string, [number, number]> {
  const vars: Record<string, [number, number]> = {};
  if (Array.isArray(raw)) for (const v of raw) vars[String(v)] = [0.6, 2.4];
  else if (raw && typeof raw === "object") {
    for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
      if (Array.isArray(v) && v.length === 2 && v.every((x) => typeof x === "number") && (v[0] as number) < (v[1] as number)) vars[k] = v as [number, number];
      else fail(`vars.${k} must be a [low, high] sampling range.`);
    }
  } else fail("a formula needs `vars`: the symbols the answer may use, e.g. vars: [m, g, h]");
  for (const k of Object.keys(vars)) if (!NAME.test(k)) fail(`vars: "${k}" must be a simple identifier.`);
  return vars;
}

/** The ```formula block of a :::think: YAML with `answer`, `vars`, and optionally `symbols`, `lhs` and `catch`. */
export function compileAsk(raw: unknown, fail: (m: string) => void): Ask | null {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return fail("a `formula` block must be a YAML mapping."), null;
  const r = raw as Record<string, unknown>;
  for (const k of Object.keys(r)) if (!["answer", "vars", "symbols", "lhs", "catch"].includes(k)) fail(`formula: unknown key "${k}".`);
  if (typeof r.answer !== "string") return fail("formula: needs an `answer`."), null;
  const vars = varRanges(r.vars, (m) => fail(`formula: ${m}`));
  if (!Object.keys(vars).length) return null;
  const ask: Ask = { answer: r.answer, vars, ...fieldKeys(r, Object.keys(vars), fail) };
  const own = checkExpression(ask.answer, { expr: ask.answer, exprVars: vars, seed: 1 });
  if (!own.ok) return fail(`formula: the answer cannot be evaluated${own.error ? `: ${own.error}` : ""}.`), null;
  for (const c of ask.catches ?? []) if (checkExpression(c.expr, { expr: ask.answer, exprVars: vars, seed: 1 }).ok) fail(`formula: catch \`${c.expr}\` equals the answer.`);
  return ask;
}
