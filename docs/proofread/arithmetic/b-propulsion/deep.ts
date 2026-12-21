// Deep arithmetic check (arith-b). Builds the course in memory, enumerates every parameter combination of each
// problem (or a seeded random sample when there are more than --max), renders prompts/hints/solution with the
// app's own formatNumber, and evaluates every chain "numeric expression = number" found in the LaTeX from the
// numbers AS PRINTED. Each placeholder's true printed precision is known (from its format spec), so the
// tolerance is half a unit in the last printed place of the result.
//
// usage: bun deep.ts <lesson> [problemId ...] [--max N] [--v] [--prose] [--cover]
const root = process.cwd();
const { PLACEHOLDER } = await import(`${root}/src/core/problem.ts`);
const { evalExpr } = await import(`${root}/src/core/expr.ts`);
const { roundSig, formatNumber } = await import(`${root}/src/core/format.ts`);
const { buildContent } = await import(`${root}/src/build/pipeline.ts`);

const argv = process.argv.slice(2);
const opt = (name: string, def?: string) => { const i = argv.indexOf(`--${name}`); if (i < 0) return def; const v = argv[i + 1]; argv.splice(i, 2); return v; };
const flagOn = (name: string) => { const i = argv.indexOf(`--${name}`); if (i < 0) return false; argv.splice(i, 1); return true; };
const MAX = Number(opt("max", "60000"));
const VERBOSE = flagOn("v");
const PROSE = flagOn("prose");
const COVER = flagOn("cover");
const JSONOUT = opt("json");
const [lessonId, ...only] = argv;

const built = buildContent(root, new Set([lessonId!]));
const lesson: any = built.lessons.find((l) => l.id === lessonId);
if (!lesson) { console.error(`no lesson ${lessonId}`); process.exit(2); }

// ───────────── rendering with precision marks ─────────────
const ML = "\u27EA", MR = "\u27EB";
const SUPS: Record<string, string> = { "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9", "⁻": "-" };
function ulpOf(x: number, spec: string | undefined, s: string): number {
  if (!Number.isFinite(x)) return NaN;
  if (spec === "int") return 1;
  let m = /^\.(\d+)f$/.exec(spec ?? "");
  if (m) return 10 ** -Number(m[1]);
  const sciM = /(?:\\times|×)\s*10(?:\^\{(-?\d+)\}|([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+))/.exec(s);
  const sciExp = sciM ? (sciM[1] !== undefined ? Number(sciM[1]) : Number([...sciM[2]!].map((c) => SUPS[c]).join(""))) : null;
  m = /^e(\d+)$/.exec(spec ?? "");
  if (m) return x === 0 ? 1e-9 : 10 ** (sciExp! - Number(m[1]));
  const sig = spec && /^\d+$/.test(spec) ? Number(spec) : 4;
  if (x === 0) return 1e-9;
  const ax = Math.abs(x);
  if (!spec && Number.isInteger(x) && ax < 1e7) return Math.min(1, 10 ** (Math.floor(Math.log10(ax)) - 3));
  if (sciExp !== null) return 10 ** (sciExp - (sig - 1));
  const r = roundSig(x, sig);
  const digitsBefore = Math.floor(Math.log10(Math.abs(r))) + 1;
  return 10 ** (digitsBefore - sig);
}
function fillAnn(text: string, scope: any, math: boolean): string {
  return text.replace(PLACEHOLDER, (whole: string, name: string, spec?: string) => {
    const v = scope[name];
    if (v === undefined) return whole;
    if (typeof v === "string") return math ? `\\text{${v}}` : v;
    const s = formatNumber(v, spec, { math });
    return `${ML}${s}|${ulpOf(v, spec, s)}${MR}`;
  });
}
const strip = (s: string) => s.replace(new RegExp(`${ML}([^|${MR}]*)\\|[^${MR}]*${MR}`, "g"), "$1");

// ───────────── tokenizer ─────────────
type Tok =
  | { k: "num"; v: number; ulp: number; marked: boolean; src: string }
  | { k: "op"; v: string }
  | { k: "fn"; v: string }
  | { k: "unit"; v: string }
  | { k: "deg" }
  | { k: "rel"; v: string }
  | { k: "sep" }
  | { k: "sym"; v: string };

function parseNumStr(s0: string): number {
  let s = s0.replace(/\{,\}/g, "").replace(/−/g, "-").trim();
  let exp = 0;
  const m = /^(.*?)\s*(?:\\times|×)\s*10(?:\^\{(-?\d+)\}|\^(-?\d+)|([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+))$/.exec(s);
  if (m) { s = m[1]!; exp = m[2] !== undefined ? Number(m[2]) : m[3] !== undefined ? Number(m[3]) : Number([...m[4]!].map((c) => SUPS[c]).join("")); }
  s = s.replace(/,/g, "");
  if (!/^-?\d+(\.\d+)?$/.test(s)) return NaN;
  return Number(s) * 10 ** exp;
}
function literalUlp(s: string, exp = 0): number {
  const t = s.replace(/\{,\}/g, "").replace(/,/g, "");
  if (t.includes(".")) return 10 ** (-t.split(".")[1]!.length + exp);
  return 10 ** exp;
}
const WORDY = /^(and|so|or|then|but|giving|hence|thus|while|with|at|for|that is|i\.e\.|which|because|since|if|when|where|is|to|of)\b/i;
const SEPWORDS = new Set(["\\quad", "\\qquad", "\\\\", "\\begin", "\\end", "\\Longrightarrow", "\\Rightarrow", "\\implies", "\\to", "\\rightarrow", "\\longrightarrow", "\\iff", "\\Leftrightarrow"]);
const RELS: Record<string, string> = { "=": "=", "\\approx": "≈", "\\simeq": "≈", "\\equiv": "=", "\\ne": "x", "\\neq": "x", "<": "x", ">": "x", "\\le": "x", "\\ge": "x", "\\leq": "x", "\\geq": "x", "\\ll": "x", "\\gg": "x", "\\sim": "x", "\\propto": "x", "\\lesssim": "x", "\\gtrsim": "x" };
const SKIP = new Set(["\\,", "\\;", "\\:", "\\!", "\\ ", "\\left", "\\right", "\\big", "\\Big", "\\bigg", "\\Bigg", "\\bigl", "\\bigr", "\\Bigl", "\\Bigr", "\\biggl", "\\biggr", "\\displaystyle", "\\textstyle", "\\boxed", "\\underbrace", "\\overbrace", "&", "~", "\\phantom", "\\,"]);
const FNS = new Set(["\\frac", "\\dfrac", "\\tfrac", "\\sqrt", "\\ln", "\\log", "\\exp", "\\sin", "\\cos", "\\tan", "\\arcsin", "\\arccos", "\\arctan", "\\sinh", "\\cosh", "\\tanh", "\\pi"]);

function dropBraceLabels(s: string): string {
  // \underbrace{X}_{label} → {X}
  let out = ""; let i = 0;
  for (;;) {
    const m = /\\(underbrace|overbrace)\s*\{/.exec(s.slice(i));
    if (!m) { out += s.slice(i); break; }
    out += s.slice(i, i + m.index);
    let j = i + m.index + m[0].length; let d = 1;
    while (j < s.length && d > 0) { if (s[j] === "{") d++; else if (s[j] === "}") d--; j++; }
    out += "{" + s.slice(i + m.index + m[0].length, j - 1) + "}";
    const lab = /^\s*[_^]\s*\{/.exec(s.slice(j));
    if (lab) { let q = j + lab[0].length; let d2 = 1; while (q < s.length && d2 > 0) { if (s[q] === "{") d2++; else if (s[q] === "}") d2--; q++; } j = q; }
    i = j;
  }
  return out;
}
function tokenize(src: string, textMode: boolean): Tok[] {
  let s = textMode ? src : dropBraceLabels(src);
  if (textMode) s = s.replace(/−/g, "-").replace(/×/g, "\\times ").replace(/·/g, "\\cdot ").replace(/÷/g, "/").replace(/≈/g, "\\approx ");
  const out: Tok[] = [];
  let i = 0;
  const numRe = textMode ? /^\d{1,3}(?:,\d{3})+(?:\.\d+)?|^\d+(?:\.\d+)?/ : /^\d+(?:\{,\}\d{3})*(?:\.\d+)?/;
  while (i < s.length) {
    const c = s[i]!;
    const rest = s.slice(i);
    if (/\s/.test(c)) { i++; continue; }
    if (c === ML) {
      const j = s.indexOf(MR, i);
      const [str, u] = s.slice(i + 1, j).split("|");
      out.push({ k: "num", v: parseNumStr(str!), ulp: Number(u), marked: true, src: str! });
      i = j + 1; continue;
    }
    let m: RegExpExecArray | null;
    if ((m = /^\^\s*\{?\s*\\circ\s*\}?/.exec(rest))) { out.push({ k: "deg" }); i += m[0].length; continue; }
    if (!textMode && (m = /^°/.exec(rest))) { out.push({ k: "deg" }); i += 1; continue; }
    if ((m = numRe.exec(rest))) {
      let str = m[0]; let len = m[0].length; let exp = 0;
      const sci = /^\s*\\times\s*10\^(?:\{(-?\d+)\}|(-?\d))/.exec(rest.slice(len));
      if (sci) { exp = Number(sci[1] ?? sci[2]); len += sci[0].length; str = rest.slice(0, len); }
      const base = m[0];
      out.push({ k: "num", v: parseNumStr(base) * 10 ** exp, ulp: literalUlp(base, exp), marked: false, src: str });
      i += len; continue;
    }
    if (c === "\\") {
      if ((m = /^\\(text|mathrm|textbf|mathbf|textit|mathit|operatorname)\s*\{/.exec(rest))) {
        let d = 1; let j = m[0].length;
        while (j < rest.length && d > 0) { if (rest[j] === "{") d++; else if (rest[j] === "}") d--; j++; }
        const body = rest.slice(m[0].length, j - 1);
        const t = body.trim();
        if (t === "e" && /^\s*\^/.test(rest.slice(j))) out.push({ k: "fn", v: "e" });
        else if (t === "") { /* spacing */ }
        else if (WORDY.test(t) || /[A-Za-z]{2,}\s+[A-Za-z]{2,}/.test(t) || /^[,;:.]/.test(t)) out.push({ k: "sep" });
        else out.push({ k: "unit", v: t });
        i += j; continue;
      }
      if ((m = /^\\(%|\$|#)/.exec(rest))) { out.push({ k: "unit", v: m[1]! }); i += 2; continue; }
      if ((m = /^\\\\/.exec(rest))) { out.push({ k: "sep" }); i += 2; continue; }
      if ((m = /^\\[,;:! ]/.exec(rest))) { i += 2; continue; }
      if ((m = /^\\[A-Za-z]+/.exec(rest))) {
        const w = m[0];
        i += w.length;
        if (w === "\\begin" || w === "\\end") { const g = /^\s*\{[^}]*\}/.exec(s.slice(i)); if (g) i += g[0].length; out.push({ k: "sep" }); continue; }
        if (SEPWORDS.has(w)) { out.push({ k: "sep" }); continue; }
        if (w in RELS) { out.push({ k: "rel", v: RELS[w]! }); continue; }
        if (SKIP.has(w)) continue;
        if (w === "\\times" || w === "\\cdot") { out.push({ k: "op", v: "*" }); continue; }
        if (w === "\\div") { out.push({ k: "op", v: "/" }); continue; }
        if (w === "\\lvert" || w === "\\rvert") { out.push({ k: "op", v: "|" }); continue; }
        if (FNS.has(w)) { out.push({ k: "fn", v: w === "\\dfrac" || w === "\\tfrac" ? "\\frac" : w }); continue; }
        out.push({ k: "sym", v: w }); continue;
      }
      out.push({ k: "sym", v: c }); i++; continue;
    }
    if (c === "=" ) { out.push({ k: "rel", v: "=" }); i++; continue; }
    if (c === "<" || c === ">" || c === "≤" || c === "≥" || c === "≠") { out.push({ k: "rel", v: "x" }); i++; continue; }
    if (c === "&" || c === "~") { i++; continue; }
    if (c === "," || c === ";" || (textMode && /[.:!?()]/.test(c) && false)) { out.push({ k: "sep" }); i++; continue; }
    if (c === "_" && out.length && out[out.length - 1]!.k === "fn" && (out[out.length - 1] as any).v === "\\log") { out.push({ k: "op", v: "_" }); i++; continue; }
    if ("+-*/^(){}[]|".includes(c)) { out.push({ k: "op", v: c }); i++; continue; }
    if (c === "%") { out.push({ k: "unit", v: "%" }); i++; continue; }
    if (c === "e" && /^e\s*\^/.test(rest) && !/[A-Za-z\\_]$/.test(s.slice(0, i))) { out.push({ k: "fn", v: "e" }); i++; continue; }
    if (textMode && (m = /^[A-Za-zµμΩ°²³/]+/.exec(rest))) { out.push({ k: "sym", v: m[0] }); i += m[0].length; continue; }
    out.push({ k: "sym", v: c }); i++;
  }
  return out;
}

// ───────────── split into sides at depth 0 ─────────────
interface Side { toks: Tok[]; rel: string | null /* relation that precedes this side */; }
function split(toks: Tok[], textMode = false): Side[][] {
  const chains: Side[][] = []; let chain: Side[] = []; let cur: Tok[] = []; let rel: string | null = null; let depth = 0;
  const push = () => { chain.push({ toks: cur, rel }); cur = []; };
  for (const t of toks) {
    if (t.k === "op" && (t.v === "{" || (!textMode && (t.v === "(" || t.v === "[")))) depth++;
    if (t.k === "op" && (t.v === "}" || (!textMode && (t.v === ")" || t.v === "]")))) depth = Math.max(0, depth - 1);
    if (depth === 0 && t.k === "rel") { push(); rel = t.v; continue; }
    if (depth === 0 && t.k === "sep") { push(); chains.push(chain); chain = []; rel = null; continue; }
    cur.push(t);
  }
  push(); chains.push(chain);
  return chains.filter((c) => c.length > 1);
}

// ───────────── strip units, then evaluate ─────────────
function stripUnits(toks: Tok[]): { toks: Tok[]; units: string[] } {
  const out: Tok[] = []; const units: string[] = [];
  for (let i = 0; i < toks.length; i++) {
    const t = toks[i]!;
    if (t.k !== "unit") { out.push(t); continue; }
    units.push(t.v);
    // exponent on the unit
    if (toks[i + 1]?.k === "op" && (toks[i + 1] as any).v === "^") {
      const n = toks[i + 2];
      if (n?.k === "num") i += 2;
      else if (n?.k === "op" && n.v === "-" && toks[i + 3]?.k === "num") i += 3;
      else if (n?.k === "op" && n.v === "{") { let d = 0; let j = i + 2; for (; j < toks.length; j++) { const u = toks[j]!; if (u.k === "op" && u.v === "{") d++; if (u.k === "op" && u.v === "}") { d--; if (d === 0) break; } } i = j; }
    }
    // unit / unit, unit · unit
    const o = toks[i + 1];
    if (o?.k === "op" && (o.v === "/" || o.v === "*") && toks[i + 2]?.k === "unit") i += 1;
  }
  return { toks: out, units };
}

class Fail extends Error {}
interface Val { v: number; deg?: boolean }
function evalToks(toks: Tok[]): number {
  let p = 0;
  const peek = () => toks[p];
  const isOp = (v: string) => { const t = toks[p]; return !!t && t.k === "op" && t.v === v; };
  const eat = (v: string) => { if (!isOp(v)) throw new Fail(`expected ${v}`); p++; };
  const startsAtom = () => { const t = toks[p]; if (!t) return false; if (t.k === "fn") return true; if (t.k === "op") return t.v === "(" || t.v === "{" || t.v === "["; return false; };
  function expr(): Val {
    let a = term();
    while (isOp("+") || isOp("-")) { const o = (toks[p++] as any).v; const b = term(); a = { v: o === "+" ? a.v + b.v : a.v - b.v, deg: a.deg || b.deg }; }
    return a;
  }
  function term(): Val {
    let a = unary();
    for (;;) {
      if (isOp("*")) { p++; const b = unary(); a = { v: a.v * b.v, deg: a.deg || b.deg }; }
      else if (isOp("/")) { p++; const b = unary(); a = { v: a.v / b.v, deg: a.deg || b.deg }; }
      else if (startsAtom()) { const b = unary(); a = { v: a.v * b.v, deg: a.deg || b.deg }; }
      else break;
    }
    return a;
  }
  function unary(): Val {
    if (isOp("-")) { p++; const a = unary(); return { v: -a.v, deg: a.deg }; }
    if (isOp("+")) { p++; return unary(); }
    return power();
  }
  function exponent(): Val {
    if (isOp("{")) { p++; const e = expr(); eat("}"); return e; }
    if (isOp("-")) { p++; const e = exponent(); return { v: -e.v }; }
    const t = peek();
    if (t?.k === "num") { p++; return { v: t.v }; }
    if (t?.k === "fn" && t.v === "\\pi") { p++; return { v: Math.PI }; }
    throw new Fail("exponent");
  }
  function power(): Val {
    let a = atom();
    while (peek()?.k === "deg") { p++; a = { v: a.v, deg: true }; }
    if (isOp("^")) { p++; const e = exponent(); a = { v: Math.pow(a.v, e.v) }; }
    while (peek()?.k === "deg") { p++; a = { v: a.v, deg: true }; }
    return a;
  }
  function group(): Val {
    if (isOp("{")) { p++; const e = expr(); eat("}"); return e; }
    const t = peek();
    if (t?.k === "num" && !t.marked && /^\d$/.test(t.src)) { p++; return { v: t.v }; }
    throw new Fail("group");
  }
  function fnArg(): Val {
    // \ln 2.5, \ln(…), \ln\frac{a}{b}, \sin 30°
    if (isOp("(")) { p++; const e = expr(); eat(")"); let a: Val = e; while (peek()?.k === "deg") { p++; a = { v: a.v, deg: true }; } if (isOp("^")) { p++; const x = exponent(); a = { v: Math.pow(a.v, x.v) }; } return a; }
    return power();
  }
  function atom(): Val {
    const t = peek();
    if (!t) throw new Fail("end");
    if (t.k === "num") { p++; return { v: t.v }; }
    if (t.k === "op") {
      if (t.v === "(") { p++; const e = expr(); eat(")"); return e; }
      if (t.v === "[") { p++; const e = expr(); eat("]"); return e; }
      if (t.v === "{") { p++; const e = expr(); eat("}"); return e; }
      if (t.v === "|") { p++; const e = expr(); eat("|"); return { v: Math.abs(e.v) }; }
      throw new Fail(`op ${t.v}`);
    }
    if (t.k === "fn") {
      p++;
      switch (t.v) {
        case "\\pi": return { v: Math.PI };
        case "e": { eat("^"); const e = exponent(); return { v: Math.exp(e.v) }; }
        case "\\frac": {
          // \frac12 form
          const n = peek();
          if (n?.k === "num" && !n.marked && /^\d\d$/.test(n.src)) { p++; return { v: Number(n.src[0]) / Number(n.src[1]) }; }
          const a = group(); const b = group(); return { v: a.v / b.v };
        }
        case "\\sqrt": {
          let n = 2;
          if (isOp("[")) { p++; const e = expr(); eat("]"); n = e.v; }
          const a = group(); return { v: n === 2 ? Math.sqrt(a.v) : Math.pow(a.v, 1 / n) };
        }
        case "\\ln": { const a = fnArg(); return { v: Math.log(a.v) }; }
        case "\\log": {
          let base = 10;
          if (isOp("_")) { p++; const b = isOp("{") ? group() : (() => { const t = peek(); if (t?.k === "num") { p++; return { v: t.v }; } throw new Fail("logbase"); })(); base = b.v; }
          const a = fnArg(); return { v: Math.log(a.v) / Math.log(base) };
        }
        case "\\exp": { const a = fnArg(); return { v: Math.exp(a.v) }; }
        case "\\sin": case "\\cos": case "\\tan": case "\\sinh": case "\\cosh": case "\\tanh": {
          let pw: number | null = null;
          if (isOp("^")) { p++; pw = exponent().v; }
          const a = fnArg(); const x = a.deg ? (a.v * Math.PI) / 180 : a.v;
          const f = (Math as any)[t.v.slice(1)](x);
          return { v: pw === null ? f : Math.pow(f, pw) };
        }
        case "\\arcsin": case "\\arccos": case "\\arctan": { const a = fnArg(); return { v: (Math as any)["a" + t.v.slice(4)](a.v) }; }
      }
    }
    throw new Fail(`tok ${t.k}`);
  }
  const r = expr();
  if (p !== toks.length) throw new Fail("trailing");
  return r.v;
}

interface Ev { ok: boolean; v?: number; plain?: boolean; ulp?: number; marked?: boolean; symbolic: boolean; units: string[]; why?: string }
function evalSide(side: Side): Ev {
  const { toks, units } = stripUnits(side.toks);
  const symbolic = toks.some((t) => t.k === "sym");
  if (symbolic) return { ok: false, symbolic: true, units };
  if (!toks.length) return { ok: false, symbolic: true, units };
  // plain number? (optionally signed, optionally parenthesised)
  let core = toks.filter((t) => !(t.k === "op" && (t.v === "(" || t.v === ")" || t.v === "{" || t.v === "}")) && t.k !== "deg");
  let sign = 1;
  if (core.length === 2 && core[0]!.k === "op" && (core[0] as any).v === "-") { sign = -1; core = core.slice(1); }
  if (core.length === 1 && core[0]!.k === "num") { const n = core[0] as any; return { ok: true, v: sign * n.v, plain: true, ulp: n.ulp, marked: n.marked, symbolic: false, units }; }
  try { const v = evalToks(toks); if (!Number.isFinite(v)) return { ok: false, symbolic: false, units, why: "nan" }; return { ok: true, v, plain: false, symbolic: false, units }; }
  catch (e) { return { ok: false, symbolic: false, units, why: (e as Error).message }; }
}

// ───────────── walk the AST ─────────────
interface NodeRef { where: string; kind: "text" | "math"; tpl: string; hasPh: boolean }
function collect(x: any, where: string, out: NodeRef[]) {
  if (Array.isArray(x)) { x.forEach((v) => collect(v, where, out)); return; }
  if (x && typeof x === "object") {
    if ((x.t === "text" || x.t === "math") && typeof x.v === "string") { out.push({ where, kind: x.t, tpl: x.v, hasPh: /\{\{/.test(x.v) }); return; }
    if (x.t === "code") return;
    for (const k in x) collect(x[k], where, out);
  }
}

const values = (spec: any): (number | string)[] => {
  if (typeof spec !== "object" || spec === null) return [spec];
  if ("value" in spec) return [spec.value];
  if ("choice" in spec) return spec.choice;
  if ("int" in spec) { const o = []; for (let i = spec.int[0]; i <= spec.int[1]; i++) o.push(i); return o; }
  if ("log" in spec) { const s = new Set<number>(); const [a, b] = spec.log; for (let k = 0; k <= 4000; k++) s.add(roundSig(Math.exp(Math.log(a) + (Math.log(b) - Math.log(a)) * k / 4000), spec.sig ?? 2)); return [...s]; }
  const [a, b] = spec.range; if (spec.step) { const n = Math.round((b - a) / spec.step); const o = []; for (let i = 0; i <= n; i++) o.push(Number((a + i * spec.step).toPrecision(12))); return o; }
  const o = new Set<number>(); for (let k = 0; k <= 400; k++) o.add(roundSig(a + (b - a) * k / 400, 3)); return [...o];
};

interface Hit { n: number; ex: string; maxOff: number; gross: number; tpl: string; where: string; kind: string; }
function checkNode(node: NodeRef, rendered: string, report: (key: string, cat: string, ex: string, off: number) => void, cover?: Set<string>) {
  const toks = tokenize(rendered, node.kind === "text");
  if (!toks.some((t) => t.k === "rel")) return;
  const chains = split(toks, node.kind === "text");
  let ci = 0;
  for (const chain of chains) {
    ci++;
    let evs = chain.map(evalSide);
    if (node.kind === "text") {
      // in running text, take the numeric tail of the left side and the numeric head of the right side
      evs = chain.map((s, idx) => {
        const e = evalSide(s);
        if (e.ok || !e.symbolic) return e;
        const st = s.toks;
        // head
        let h = 0; while (h < st.length && st[h]!.k !== "sym") h++;
        let tl = st.length; while (tl > 0 && st[tl - 1]!.k !== "sym") tl--;
        const head = evalSide({ toks: st.slice(0, h), rel: s.rel });
        const tail = evalSide({ toks: st.slice(tl), rel: s.rel });
        (e as any).head = head; (e as any).tail = tail;
        return e;
      });
    }
    for (let i = 1; i < chain.length; i++) {
      const rel = chain[i]!.rel;
      if (rel !== "=" && rel !== "≈") continue;
      let L = evs[i - 1]!, R = evs[i]!;
      if (node.kind === "text") { if (!L.ok && (L as any).tail?.ok) L = (L as any).tail; if (!R.ok && (R as any).head?.ok) R = (R as any).head; }
      const key = `${ci}.${i}`;
      if (cover) cover.add(`${key} ${L.ok ? (L.plain ? "num" : "expr") : L.symbolic ? "sym" : "FAIL:" + L.why} ${rel} ${R.ok ? (R.plain ? "num" : "expr") : R.symbolic ? "sym" : "FAIL:" + R.why}`);
      if ((!L.ok && !L.symbolic) || (!R.ok && !R.symbolic)) { report(key, "PARSEFAIL", strip(rendered), 0); }
      if (!L.ok || !R.ok) continue;
      if (L.plain && R.plain && !L.marked && !R.marked && node.hasPh === false) { /* static literal = literal: still check */ }
      const lv = L.v!, rv = R.v!;
      let tol: number; let cat = "MISMATCH";
      if (R.plain && L.plain) tol = -1; // set below (needs scale)
      else if (R.plain) tol = 0.5 * R.ulp!;
      else if (L.plain) tol = 0.5 * L.ulp!;
      else { tol = Math.max(Math.abs(lv), Math.abs(rv)) * 1e-3; cat = "EXPR≠EXPR"; }
      const within = (a: number, b: number, t: number) => Math.abs(a - b) <= t * (1 + 1e-9) + 1e-12 * Math.max(1, Math.abs(b));
      const ex = () => strip(rendered);
      if (L.plain && R.plain) {
        // number = number: a unit conversion or a restatement. Compare after the best power-of-ten scale.
        if (lv === 0 || rv === 0) { if (!within(lv, rv, 0.5 * Math.max(L.ulp!, R.ulp!))) report(key, "MISMATCH num=num", ex(), Math.abs(lv - rv) / Math.max(L.ulp!, R.ulp!)); continue; }
        const k = Math.round(Math.log10(Math.abs(rv / lv)));
        const ls = lv * 10 ** k; const lu = L.ulp! * 10 ** k;
        const t = 0.5 * Math.max(lu, R.ulp!);
        if (!within(ls, rv, t)) report(key, `MISMATCH num=num${k ? ` (x1e${k})` : ""}`, ex(), Math.abs(ls - rv) / Math.max(lu, R.ulp!));
        else if (k !== 0) report(key, `scaled x1e${k} [${L.units.join(" ")} → ${R.units.join(" ")}]`, ex(), 0);
        continue;
      }
      if (within(lv, rv, tol)) continue;
      const ulp = R.plain ? R.ulp! : L.plain ? L.ulp! : tol * 2;
      // power-of-ten scale (unit prefix, percent)
      const plainV = R.plain ? rv : lv; const exprV = R.plain ? lv : rv;
      if (plainV !== 0 && exprV !== 0 && (R.plain || L.plain)) {
        const k = Math.round(Math.log10(Math.abs(plainV / exprV)));
        if (k !== 0) {
          const sv = exprV * 10 ** k;
          if (within(sv, plainV, tol)) { report(key, `scaled x1e${k} [${L.units.join(" ")} → ${R.units.join(" ")}]`, ex(), 0); continue; }
          if (Math.abs(sv - plainV) <= Math.max(3 * ulp, Math.abs(plainV) * 0.02)) { report(key, `MISMATCH (x1e${k})`, `${ex()}   [from shown: ${+sv.toPrecision(8)}]`, Math.abs(sv - plainV) / ulp); continue; }
        }
      }
      report(key, cat + (rel === "≈" ? " ≈" : ""), `${ex()}   [from shown: ${+(R.plain ? lv : rv).toPrecision(8)}]`, Math.abs(lv - rv) / ulp);
    }
  }
}

// ───────────── prose mode: the lesson's own text (static numbers) ─────────────
if (PROSE) {
  const nodes: NodeRef[] = [];
  for (const sec of lesson.sections ?? []) collect(sec.blocks ?? sec, `§${sec.id}`, nodes);
  for (const n of nodes) {
    checkNode(n, n.tpl, (key, cat, ex, off) => { if (!cat.startsWith("scaled")) console.log(`PROSE ${n.where} [${n.kind}] ${cat} off=${off.toFixed(2)}ulp  ${ex}`); else if (VERBOSE) console.log(`PROSE ${n.where} ${cat}  ${ex}`); });
  }
}

// ───────────── problems ─────────────
function lcg(seed: number) { let s = seed >>> 0; return () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; }; }
const summary: any[] = [];
for (const tpl of lesson.problems ?? []) {
  if (only.length && !only.includes(tpl.id)) continue;
  const nodes: NodeRef[] = [];
  tpl.prompts.forEach((p: any, i: number) => collect(p, `prompt${tpl.prompts.length > 1 ? i + 1 : ""}`, nodes));
  (tpl.hints ?? []).forEach((h: any, i: number) => collect(h, `hint${i + 1}`, nodes));
  collect(tpl.solution, "solution", nodes);
  (tpl.rubric ?? []).forEach((h: any, i: number) => collect(h, `rubric${i + 1}`, nodes));
  const cases = tpl.cases?.length ? tpl.cases : [{}];
  const names = Object.keys(tpl.params ?? {});
  const lists = names.map((n) => values(tpl.params[n]));
  const total = cases.length * lists.reduce((a, l) => a * l.length, 1);
  const hits = new Map<string, Hit>();
  const covers = new Map<number, Set<string>>();
  let combos = 0; let badVariants = 0;
  const run = (scope0: any) => {
    const s = { ...scope0 };
    for (const [name, expr] of tpl.derived ?? []) { const v = evalExpr(expr, s); if (!Number.isFinite(v)) return; s[name] = v; }
    if (!(tpl.require ?? []).every((r: string) => evalExpr(r, s))) return;
    combos++;
    let bad = false;
    nodes.forEach((n, ni) => {
      if (!n.hasPh && combos > 1) return;
      const rendered = fillAnn(n.tpl, s, n.kind === "math");
      let cv = covers.get(ni); if (COVER && !cv) { cv = new Set(); covers.set(ni, cv); }
      const seen = new Set<string>();
      checkNode(n, rendered, (key, cat, ex, off) => {
        const id = `${ni}|${key}|${cat.startsWith("scaled") ? cat : cat.replace(/ \(x1e-?\d+\)/, "")}`;
        if (seen.has(id)) return; seen.add(id);
        if (!cat.startsWith("scaled") && !cat.startsWith("PARSEFAIL")) bad = true;
        const h = hits.get(id) ?? { n: 0, ex, maxOff: 0, gross: 0, tpl: n.tpl, where: n.where, kind: cat };
        h.n++; if (off > h.maxOff) { h.maxOff = off; h.ex = ex; } if (off > 1.5) h.gross++;
        hits.set(id, h);
      }, COVER ? cv : undefined);
    });
    if (bad) badVariants++;
  };
  let sampled = false;
  if (total <= MAX) {
    const rec = (i: number, scope: any) => { if (i < names.length) { for (const v of lists[i]!) rec(i + 1, { ...scope, [names[i]!]: v }); return; } run(scope); };
    for (const c of cases) rec(0, { ...c });
  } else {
    sampled = true; const rnd = lcg(12345);
    for (let k = 0; k < MAX; k++) { const scope: any = { ...cases[Math.floor(rnd() * cases.length)] }; names.forEach((n, i) => { scope[n] = lists[i]![Math.floor(rnd() * lists[i]!.length)]; }); run(scope); }
  }
  const real = [...hits.values()].filter((h) => !h.kind.startsWith("scaled") && !h.kind.startsWith("PARSEFAIL"));
  console.log(`\n== ${tpl.id}  [${tpl.type}]  ${combos} variants${sampled ? ` (sampled from ${total})` : ""}  wrong variants: ${badVariants}${real.length ? "" : "  ok"}`);
  for (const h of hits.values()) {
    if (h.kind.startsWith("scaled") && !VERBOSE) continue;
    console.log(`  ${h.kind}  ${h.n}/${combos}  maxOff=${h.maxOff.toFixed(2)}ulp gross=${h.gross}  @${h.where}\n      tpl: ${h.tpl.replace(/\n/g, " ")}\n      e.g. ${h.ex.replace(/\n/g, " ")}`);
  }
  if (COVER) for (const [ni, cv] of covers) if (cv.size) console.log(`  cover @${nodes[ni]!.where}: ${nodes[ni]!.tpl.replace(/\n/g, " ").slice(0, 160)}\n      ${[...cv].join(" · ")}`);
  summary.push({ id: tpl.id, combos, sampled, total, badVariants, hits: [...hits.values()] });
}
if (JSONOUT) await Bun.write(JSONOUT, JSON.stringify(summary, null, 1));
