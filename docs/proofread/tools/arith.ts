// chain.ts — a wider net than scan/arith2.ts. For every parameter combination of each problem it renders
// prompt(s), hints, solution and rubric, splits every math node (and arithmetic found in plain text) into
// chains "A = B = C", evaluates each side that is pure arithmetic from the numbers AS PRINTED, and compares
// neighbours to the printed precision of the plain-number side.
//
// usage: bun docs/proofread/tools/arith.ts <lesson> [problemId…] [--limit N] [--skipped] [--fine] [--ex K] [--approx] [--verbose]
//   categories:  off      a side computed from the shown numbers does not round to the printed number
//                scaled   it does after a power of ten (a unit prefix: look at the units by hand)
//                expr     two expressions joined by "=" differ by more than 0.2 %
//                approx   joined by ≈ and off by more than one unit in the last place (only with --approx)
//                ineq     a printed inequality between numbers is false
const root = process.cwd();
const { interpolate } = await import(`${root}/src/core/problem.ts`);
const { evalExpr } = await import(`${root}/src/core/expr.ts`);
const { roundSig } = await import(`${root}/src/core/format.ts`);

const argv = process.argv.slice(2);
const opt = (name: string, dflt?: string) => { const i = argv.indexOf(`--${name}`); if (i < 0) return dflt; const v = argv[i + 1]; argv.splice(i, 2); return v; };
const flagOn = (name: string) => { const i = argv.indexOf(`--${name}`); if (i < 0) return false; argv.splice(i, 1); return true; };
const LIMIT = Number(opt("limit", "15000"));
const NEX = Number(opt("ex", "1"));
const SHOW_SKIPPED = flagOn("skipped");
const FINE = flagOn("fine");
const SHOW_APPROX = flagOn("approx");
const VERBOSE = flagOn("verbose");
const BODY = flagOn("body");
const [lessonId, ...only] = argv;
const { buildContent } = await import(`${root}/src/build/pipeline.ts`);
const built: any = buildContent(root, new Set([lessonId])); // straight from content/, so several people can edit and scan at the same time
const all: any[] = built.lessons instanceof Map ? [...built.lessons.values()] : Array.isArray(built.lessons) ? built.lessons : Object.values(built.lessons ?? {});
const lesson = all.find((l: any) => (l.id ?? l.meta?.id) === lessonId);
if (!lesson) { console.error(`no lesson "${lessonId}" (or the content does not build at this moment: run bun run check --lesson ${lessonId})`); process.exit(2); }

// ───────────────────────── parameter enumeration ─────────────────────────
const values = (spec: any): (number | string)[] => {
  if (typeof spec !== "object" || spec === null) return [spec];
  if ("value" in spec) return [spec.value];
  if ("choice" in spec) return spec.choice;
  if ("int" in spec) { const o = []; for (let i = spec.int[0]; i <= spec.int[1]; i++) o.push(i); return o; }
  if ("log" in spec) { const s = new Set<number>(); const [a, b] = spec.log; for (let k = 0; k <= 4000; k++) s.add(roundSig(Math.exp(Math.log(a) + (Math.log(b) - Math.log(a)) * k / 4000), spec.sig ?? 2)); return [...s]; }
  const [a, b] = spec.range;
  if (spec.step) { const n = Math.round((b - a) / spec.step); const o = []; for (let i = 0; i <= n; i++) o.push(Number((a + i * spec.step).toPrecision(12))); return o; }
  const K = FINE ? 2000 : 200; const s = new Set<number>(); for (let k = 0; k <= K; k++) s.add(roundSig(a + (b - a) * k / K, 3)); return [...s];
};
let seedState = 0x9e3779b9;
const rnd = () => { seedState ^= seedState << 13; seedState >>>= 0; seedState ^= seedState >>> 17; seedState ^= seedState << 5; seedState >>>= 0; return seedState / 4294967296; };

// ───────────────────────── LaTeX arithmetic ─────────────────────────
class Sym extends Error {}
type Val = { v: number; deg?: boolean };
type Tok = { t: string; v: string };

const CONNECT = /^(and|so|or|then|but|while|with|giving|gives|hence|thus|where|when|if|since|because|is|are|was|which|that|the|a|an|to|at|for|from|versus|vs|not|after|before|about|roughly|each|every|i\.e\.|e\.g\.|than|by|as|in|on|we|get|need|needs|only|still|now|here|there|this|it|its|against|instead|rather|whereas|times|yes|no|just|well|far|too|also|both|either|plus|minus|over|under|above|below|between|per\b.*\bso)$/i;

function matchBrace(s: string, i: number): number { // s[i] === "{" → index of matching "}"
  let d = 0; for (let j = i; j < s.length; j++) { if (s[j] === "{") d++; else if (s[j] === "}") { d--; if (d === 0) return j; } } return -1;
}

function prep(src: string, isText: boolean): string {
  let s = src;
  if (isText) s = s.replace(/(?<=\d),(?=\d{3}(?!\d))/g, "");
  s = s.replace(/\{,\}/g, "");
  s = s.replace(/\\(?:left|right)\s*\./g, " ");
  s = s.replace(/\\(?:left|right|bigg?[lrm]?|Bigg?[lrm]?)(?![a-zA-Z])/g, "");
  s = s.replace(/\\[dtc]frac/g, "\\frac");
  s = s.replace(/\\begin\{[a-z*]+\}|\\end\{[a-z*]+\}/g, " ");
  s = s.replace(/\\\\\s*(?:\[[^\]]*\])?\s*&?\s*(?==|\\approx|\\simeq)/g, " ");
  s = s.replace(/\\\\(?:\[[^\]]*\])?/g, " ; ");
  s = s.replace(/&/g, " ");
  s = s.replace(/\\q?quad/g, " ; ");
  s = s.replace(/\\[,;:! ]|~/g, " ");
  s = s.replace(/\\(?:displaystyle|textstyle|scriptstyle|nonumber|notag|,)/g, " ");
  s = s.replace(/\\boxed\s*\{/g, "{").replace(/\\(?:mathbf|boldsymbol|bm)\s*\{/g, "\\mathbf{");
  // degrees Celsius / kelvin-style unit after a degree sign
  s = s.replace(/\^\s*\{?\s*\\circ\s*\}?\s*\\(?:text|mathrm)\{\s*[CF]\s*\}/g, " ");
  s = s.replace(/°\s*[CF]\b/g, " ");
  s = s.replace(/\^\s*\{\s*\\circ\s*\}|\^\s*\\circ(?![a-zA-Z])/g, "°");
  s = s.replace(/\\%/g, "%").replace(/\\\$/g, " ");
  // \text{…}, \mathrm{…}: a connective splits, anything else is a unit and disappears (with its exponent)
  let out = ""; let i = 0;
  const re = /\\(?:text|mathrm|textrm|textit|textbf|mathit|operatorname)\s*\{/g;
  for (;;) {
    re.lastIndex = i; const m = re.exec(s); if (!m) { out += s.slice(i); break; }
    out += s.slice(i, m.index);
    const open = m.index + m[0].length - 1; const close = matchBrace(s, open); if (close < 0) { out += s.slice(m.index); break; }
    const inner = s.slice(open + 1, close); i = close + 1;
    const words = inner.trim().replace(/[.,;:]+$/, "").split(/\s+/).filter(Boolean);
    if (/^\s*of\s*$/.test(inner)) { out += " * "; continue; }
    if (words.length && words.some((w) => CONNECT.test(w))) { out += " ; "; continue; }
    // a unit: drop an exponent that follows, mark with § so that operators around units can be cleaned
    const ex = /^\s*\^\s*(?:\{[^{}]*\}|-?\d)/.exec(s.slice(i)); if (ex) i += ex[0].length;
    out += "§";
  }
  s = out;
  s = s.replace(/\\(?:Omega|mu)\s*(?=§)/g, "").replace(/\\Omega(?![a-zA-Z])/g, "§").replace(/\\mu\s*§/g, "§");
  s = s.replace(/\\times|\\cdot(?![a-zA-Z])|×|·|⋅/g, "*").replace(/\\div(?![a-zA-Z])|÷/g, "/").replace(/−/g, "-");
  // unit algebra: §*§, §/§, 1/§ … collapse to one unit, then a unit is nothing
  for (let k = 0; k < 6; k++) s = s.replace(/§\s*[*\/]?\s*§/g, "§").replace(/\\frac\s*\{\s*§\s*\}\s*\{\s*§\s*\}/g, "§").replace(/\(\s*§\s*\)/g, "§").replace(/\{\s*§\s*\}/g, "§").replace(/§\s*\^\s*(?:\{[^{}]*\}|-?\d)/g, "§");
  s = s.replace(/\/\s*§/g, " ").replace(/\\frac\s*\{\s*1?\s*\}\s*\{\s*§\s*\}/g, " ");
  s = s.replace(/§/g, " ");
  return s;
}

const RELS: Record<string, string> = { "=": "=", "\\approx": "~", "\\simeq": "~", "\\cong": "~", "\\sim": "~", "≈": "~", "\\equiv": "=", "\\neq": "!", "\\ne": "!", "<": "<", ">": ">", "\\lt": "<", "\\gt": ">", "\\le": "≤", "\\leq": "≤", "\\ge": "≥", "\\geq": "≥", "\\ll": "<", "\\gg": ">", "\\lesssim": "sep", "\\gtrsim": "sep", "\\propto": "sep", "\\to": "sep", "\\rightarrow": "sep", "\\Rightarrow": "sep", "\\implies": "sep", "\\Longrightarrow": "sep", "\\longrightarrow": "sep", "\\iff": "sep", "\\mapsto": "sep", "\\pm": "sym", "\\mp": "sym", "→": "sep", "⇒": "sep", "≤": "≤", "≥": "≥" };
const FUNCS = new Set(["\\ln", "\\log", "\\exp", "\\sin", "\\cos", "\\tan", "\\arcsin", "\\arccos", "\\arctan", "\\sinh", "\\cosh", "\\tanh", "\\lg"]);

function tokenize(s: string): Tok[] {
  const out: Tok[] = []; let i = 0;
  while (i < s.length) {
    const ch = s[i]!;
    if (/\s/.test(ch) || (ch === "." && !/^\.\d/.test(s.slice(i)))) { i++; continue; }
    let m = /^(?:\d+(?:\.\d+)?|\.\d+)/.exec(s.slice(i));
    if (m) { out.push({ t: "num", v: m[0] }); i += m[0].length; continue; }
    m = /^\\[a-zA-Z]+/.exec(s.slice(i));
    if (m) {
      const c = m[0]; i += c.length;
      if (c in RELS) { const r = RELS[c]!; out.push(r === "sep" ? { t: "sep", v: c } : r === "sym" ? { t: "sym", v: c } : { t: "rel", v: r }); }
      else if (c === "\\frac" || c === "\\sqrt" || c === "\\pi" || FUNCS.has(c)) out.push({ t: "cmd", v: c });
      else out.push({ t: "sym", v: c });
      continue;
    }
    if (ch in RELS) { const r = RELS[ch]!; out.push(r === "sep" ? { t: "sep", v: ch } : { t: "rel", v: r }); i++; continue; }
    if ("{([".includes(ch)) { out.push({ t: "lb", v: ch }); i++; continue; }
    if ("})]".includes(ch)) { out.push({ t: "rb", v: ch }); i++; continue; }
    if ("+-*/^%°|!".includes(ch)) { out.push({ t: "op", v: ch }); i++; continue; }
    if (ch === "," || ch === ";") { out.push({ t: "sep", v: ch }); i++; continue; }
    if (ch === "π") { out.push({ t: "cmd", v: "\\pi" }); i++; continue; }
    out.push({ t: "sym", v: ch }); i++;
  }
  return out;
}

/** Split at top-level relations and separators. Returns statements, each a list of sides with the relation that precedes each. */
function split(toks: Tok[]): { rel: string; toks: Tok[] }[][] {
  const stmts: { rel: string; toks: Tok[] }[][] = []; let cur: { rel: string; toks: Tok[] }[] = [{ rel: "", toks: [] }]; let depth = 0;
  for (const tk of toks) {
    if (tk.t === "lb") depth++; else if (tk.t === "rb") depth = Math.max(0, depth - 1);
    if (depth === 0 && tk.t === "sep") { stmts.push(cur); cur = [{ rel: "", toks: [] }]; continue; }
    if (depth === 0 && tk.t === "rel") { cur.push({ rel: tk.v, toks: [] }); continue; }
    if (tk.t === "sep" && depth > 0) { cur[cur.length - 1]!.toks.push({ t: "sym", v: "," }); continue; }
    if (tk.t === "rel" && depth > 0) { cur[cur.length - 1]!.toks.push({ t: "sym", v: "rel" }); continue; }
    cur[cur.length - 1]!.toks.push(tk);
  }
  stmts.push(cur); return stmts;
}

function evalSide(toks: Tok[], logIsLn: boolean): Val {
  let p = 0;
  const peek = () => toks[p]; const next = () => toks[p++];
  const isOp = (v: string) => { const t = peek(); return !!t && t.t === "op" && t.v === v; };
  const startsPrimary = (t?: Tok) => !!t && (t.t === "lb" || (t.t === "cmd"));
  const closeOf: Record<string, string> = { "{": "}", "(": ")", "[": "]" };
  function expr(): Val {
    let a = term();
    for (;;) {
      if (isOp("+")) { next(); const b = term(); a = { v: a.v + b.v, deg: a.deg && b.deg }; }
      else if (isOp("-")) { next(); const b = term(); a = { v: a.v - b.v, deg: a.deg && b.deg }; }
      else return a;
    }
  }
  function term(): Val {
    let a = unary();
    for (;;) {
      if (isOp("*")) { next(); const b = unary(); a = { v: a.v * b.v, deg: a.deg || b.deg }; }
      else if (isOp("/")) { next(); const b = unary(); a = { v: a.v / b.v, deg: a.deg && !b.deg }; }
      else if (startsPrimary(peek())) { const b = power(); a = { v: a.v * b.v, deg: a.deg || b.deg }; }
      else return a;
    }
  }
  function unary(): Val {
    if (isOp("-")) { next(); const a = unary(); return { v: -a.v, deg: a.deg }; }
    if (isOp("+")) { next(); return unary(); }
    return power();
  }
  function exponent(): Val {
    const t = peek(); if (!t) throw new Sym("eof");
    if (t.t === "lb" && t.v === "{") { next(); const e = expr(); const c = next(); if (!c || c.v !== "}") throw new Sym("}"); return e; }
    if (isOp("-")) { next(); const e = exponent(); return { v: -e.v }; }
    if (t.t === "num") { next(); return { v: Number(t.v) }; }
    return primary();
  }
  function power(): Val {
    let a = postfix();
    if (isOp("^")) { next(); const e = exponent(); a = { v: Math.pow(a.v, e.v) }; a = postfixOf(a); }
    return a;
  }
  function postfixOf(a: Val): Val {
    for (;;) {
      if (isOp("%")) { next(); a = { v: a.v / 100 }; }
      else if (isOp("°")) { next(); a = { v: a.v, deg: true }; }
      else return a;
    }
  }
  function postfix(): Val { return postfixOf(primary()); }
  function group(): Val {
    const t = next(); if (!t || t.t !== "lb") throw new Sym("group");
    const e = expr(); const c = next(); if (!c || c.t !== "rb" || c.v !== closeOf[t.v]) throw new Sym("close");
    return e;
  }
  function braceArg(): Val {
    const t = peek(); if (!t) throw new Sym("eof");
    if (t.t === "lb" && t.v === "{") return group();
    if (t.t === "num") { // \frac12 → single digits
      next(); if (t.v.length === 1) return { v: Number(t.v) };
      // \frac12 written as one token "12": split the first digit off
      toks.splice(p, 0, { t: "num", v: t.v.slice(1) }); return { v: Number(t.v[0]) };
    }
    throw new Sym("arg");
  }
  function funcArg(): Val {
    // \ln 5, \ln(5), \ln\frac{a}{b}, \sin 30°, \ln 2.5 \times 3 → the function takes the next power-level item
    if (isOp("-")) { next(); const a = funcArg(); return { v: -a.v, deg: a.deg }; }
    let a = power();
    // implicit products inside the argument: \sin 2\pi  (number followed by \pi or a bracket)
    while (peek() && peek()!.t === "cmd" && peek()!.v === "\\pi") { const b = power(); a = { v: a.v * b.v, deg: a.deg }; }
    return a;
  }
  function primary(): Val {
    const t = peek(); if (!t) throw new Sym("eof");
    if (t.t === "num") { next(); return { v: Number(t.v) }; }
    if (t.t === "lb") return group();
    if (t.t === "op" && t.v === "|") { next(); const e = expr(); const c = next(); if (!c || c.v !== "|") throw new Sym("|"); return { v: Math.abs(e.v) }; }
    if (t.t === "cmd") {
      next();
      if (t.v === "\\pi") return { v: Math.PI };
      if (t.v === "\\frac") { const a = braceArg(); const b = braceArg(); return { v: a.v / b.v, deg: a.deg && !b.deg }; }
      if (t.v === "\\sqrt") {
        let n = 2; const b = peek();
        if (b && b.t === "lb" && b.v === "[") { next(); const e = expr(); const c = next(); if (!c || c.v !== "]") throw new Sym("]"); n = e.v; }
        const a = braceArg(); return { v: n === 2 ? Math.sqrt(a.v) : Math.pow(a.v, 1 / n) };
      }
      // functions
      let pow = 1; let base = 0; let inverse = false;
      if (t.v === "\\log" || t.v === "\\lg") { const u = peek(); if (u && u.t === "sym" && u.v === "_") { next(); base = exponent().v; } }
      if (isOp("^")) { next(); const e = exponent(); if (e.v === -1) inverse = true; else pow = e.v; }
      if ((t.v === "\\log" || t.v === "\\lg") && !base) { const u = peek(); if (u && u.t === "sym" && u.v === "_") { next(); base = exponent().v; } }
      const a = funcArg(); const x = a.v; const r = a.deg ? (x * Math.PI) / 180 : x;
      let y: number; let deg = false;
      switch (inverse ? t.v + "^-1" : t.v) {
        case "\\ln": y = Math.log(x); break;
        case "\\log": case "\\lg": y = base ? Math.log(x) / Math.log(base) : logIsLn ? Math.log(x) : Math.log10(x); break;
        case "\\exp": y = Math.exp(x); break;
        case "\\sin": y = Math.sin(r); break;
        case "\\cos": y = Math.cos(r); break;
        case "\\tan": y = Math.tan(r); break;
        case "\\sinh": y = Math.sinh(x); break;
        case "\\cosh": y = Math.cosh(x); break;
        case "\\tanh": y = Math.tanh(x); break;
        case "\\arcsin": case "\\sin^-1": y = Math.asin(x); deg = true; break;
        case "\\arccos": case "\\cos^-1": y = Math.acos(x); deg = true; break;
        case "\\arctan": case "\\tan^-1": y = Math.atan(x); deg = true; break;
        default: throw new Sym(t.v);
      }
      if (deg) return { v: y, deg: false, ...( { inv: true } as any) };
      return { v: Math.pow(y, pow) };
    }
    if (t.t === "sym" && t.v === "e" && toks[p + 1] && toks[p + 1]!.t === "op" && toks[p + 1]!.v === "^") { next(); return { v: Math.E }; }
    throw new Sym(t.v);
  }
  if (!toks.length) throw new Sym("empty");
  const r = expr();
  if (p < toks.length) throw new Sym("trailing " + toks[p]!.v);
  return r;
}

type Side = { rel: string; str: string; v?: number; alt?: number; inv?: boolean; plain?: boolean; ulp?: number; deg?: boolean; why?: string };
const tokStr = (toks: Tok[]) => toks.map((t) => t.v).join(" ");
function plainInfo(toks: Tok[]): { ulp: number } | null {
  const s = toks.map((t) => t.v).join("");
  const m = /^[-+]?(\d+(?:\.\d+)?|\.\d+)(?:\*10\^(?:\{(-?\d+)\}|(-?\d+)))?(%)?°?$/.exec(s);
  if (!m) return null;
  const mant = m[1]!; const e = Number(m[2] ?? m[3] ?? 0) + (m[4] ? -2 : 0);
  if (mant.includes(".")) return { ulp: 10 ** (-mant.split(".")[1]!.length + e) };
  const z = /0+$/.exec(mant);
  return { ulp: 10 ** ((z && z[0].length < mant.length ? z[0].length : 0) + e) };
}

function sidesOf(src: string, isText: boolean): Side[][] {
  const stmts = split(tokenize(prep(src, isText)));
  return stmts.map((st) => st.map((sd) => {
    const side: Side = { rel: sd.rel, str: tokStr(sd.toks) };
    try {
      const r = evalSide(sd.toks.slice(), false) as Val & { inv?: boolean };
      side.v = r.v; side.deg = r.deg; side.inv = (r as any).inv;
      if (sd.toks.some((t) => t.t === "cmd" && (t.v === "\\log" || t.v === "\\lg"))) { try { side.alt = evalSide(sd.toks.slice(), true).v; } catch {} }
      const pi = plainInfo(sd.toks); if (pi) { side.plain = true; side.ulp = pi.ulp; }
      if (!Number.isFinite(side.v)) { side.why = "nonfinite"; side.v = undefined; }
    } catch (e) { side.why = (e as Error).message; }
    return side;
  }));
}

type Finding = { cat: string; lhs: string; rhs: string; computed: number; printed: number; rel: string; raw?: string };
function compare(a: Side, b: Side, rel: string, out: Finding[]) {
  if (a.v === undefined || b.v === undefined) return;
  if (a.plain && b.plain && rel === "=" && a.str === b.str) return;
  const cands: number[] = [a.v]; if (a.alt !== undefined) cands.push(a.alt);
  const bc: number[] = [b.v]; if (b.alt !== undefined) bc.push(b.alt);
  // inverse trig results may be printed in degrees or radians
  if (a.inv) cands.push((a.v * 180) / Math.PI); if (b.inv) bc.push((b.v * 180) / Math.PI);
  if (rel === "<" || rel === ">" || rel === "≤" || rel === "≥" || rel === "!") {
    const okI = rel === "<" ? a.v < b.v : rel === ">" ? a.v > b.v : rel === "≤" ? a.v <= b.v * (1 + 1e-9) : rel === "≥" ? a.v >= b.v * (1 - 1e-9) : a.v !== b.v;
    if (!okI) out.push({ cat: "ineq", lhs: a.str, rhs: b.str, computed: a.v, printed: b.v, rel });
    return;
  }
  let tol: number; let cat = "off"; let target = b; let from = cands;
  const bothPlain = !!(a.plain && b.plain);
  if (b.plain) tol = 0.5 * (a.plain ? Math.max(a.ulp!, b.ulp!) : b.ulp!);
  else if (a.plain) { tol = 0.5 * a.ulp!; target = a; from = bc; }
  else { tol = 2e-3 * Math.max(Math.abs(a.v), Math.abs(b.v)); cat = "expr"; }
  if (rel === "~") { if (!SHOW_APPROX) return; tol *= 2; cat = cat === "expr" ? "expr~" : "approx"; }
  const c = target.v!;
  const within = (x: number, t: number) => Math.abs(x - c) <= t * (1 + 1e-9) + 1e-12 * Math.abs(c);
  if (from.some((x) => within(x, tol))) return;
  const v = from[0]!;
  // an angle printed in degrees on one side and radians on the other
  const other = target === b ? a : b;
  if (!!a.deg !== !!b.deg) {
    const conv = other.deg ? (v * Math.PI) / 180 : (v * 180) / Math.PI;
    if (within(conv, tol)) return;
  }
  if (cat === "off" || cat === "approx") {
    const tolAt = (k: number) => (bothPlain ? 0.5 * Math.max(a.ulp! * 10 ** k, b.ulp!) : tol);
    for (let k = -15; k <= 15; k++) {
      if (k === 0) continue; const vs = v * 10 ** k;
      if (within(vs, tolAt(k))) { out.push({ cat: `scaled(1e${k})`, lhs: a.str, rhs: b.str, computed: v, printed: c, rel }); return; }
    }
    for (let k = -15; k <= 15; k++) {
      if (k === 0) continue; const vs = v * 10 ** k;
      if (Math.abs(vs - c) <= Math.max(tolAt(k) * 3, Math.abs(c) * 0.01)) { out.push({ cat: `scaled(1e${k})+off`, lhs: a.str, rhs: b.str, computed: v, printed: c, rel }); return; }
    }
    if (bothPlain) { out.push({ cat: "conv", lhs: a.str, rhs: b.str, computed: v, printed: c, rel }); return; }
  }
  out.push({ cat, lhs: a.str, rhs: b.str, computed: v, printed: c, rel });
}

function checkString(src: string, isText: boolean, skipped: Set<string>): Finding[] {
  const out: Finding[] = [];
  let pieces = [src];
  if (isText) {
    const NUMT = String.raw`[-−]?\(?\d[\d,]*(?:\.\d+)?%?\)?`;
    const rx = new RegExp(String.raw`${NUMT}(?:\s*(?:[×·*\/+−=≈^]|-(?=\s))\s*${NUMT})+`, "g");
    pieces = [...src.matchAll(rx)].map((m) => m[0].replace(/[.,]+$/, "")).filter((s) => /[=≈]/.test(s));
  }
  for (const piece of pieces) {
    for (const st of sidesOf(piece, isText)) {
      // neighbours
      for (let i = 1; i < st.length; i++) {
        const a = st[i - 1]!; const b = st[i]!;
        if (a.v !== undefined && b.v !== undefined) compare(a, b, b.rel, out);
      }
      // an expression against the next plain number further right, through "=" only
      for (let i = 0; i < st.length; i++) {
        const a = st[i]!; if (a.v === undefined || a.plain) continue;
        for (let j = i + 1; j < st.length; j++) {
          const b = st[j]!; if (b.rel !== "=") break;
          if (b.v !== undefined && b.plain) { if (j > i + 1) compare(a, b, "=", out); break; }
        }
      }
      if (SHOW_SKIPPED) for (const sd of st) if (sd.v === undefined && /\d/.test(sd.str) && /[*\/+^]|\\frac|\\sqrt|\d\s*-|-\s*\d/.test(sd.str)) skipped.add(`${sd.str}   ⟂ ${sd.why}`);
    }
  }
  return out;
}

// ───────────────────────── walk templates and rendered trees together ─────────────────────────
type Leaf = { tpl: string; out: string; kind: "text" | "math" };
function leaves(tpl: any, out: any, acc: Leaf[] = []): Leaf[] {
  if (Array.isArray(tpl)) tpl.forEach((v, i) => leaves(v, out?.[i], acc));
  else if (tpl && typeof tpl === "object") {
    if ((tpl.t === "text" || tpl.t === "math") && typeof tpl.v === "string") acc.push({ tpl: tpl.v, out: out.v, kind: tpl.t });
    else if (tpl.t === "code") return acc;
    else for (const k of Object.keys(tpl)) leaves(tpl[k], out?.[k], acc);
  }
  return acc;
}

if (BODY) {
  // lesson prose: no placeholders, one pass
  const skipped = new Set<string>(); let n = 0;
  for (const sec of lesson.sections ?? []) {
    for (const lf of leaves(sec.blocks, sec.blocks)) {
      if (!/\d/.test(lf.out)) continue;
      const fs = checkString(lf.out, lf.kind === "text", SHOW_SKIPPED ? skipped : new Set());
      for (const f of fs) { n++; console.log(`body [${f.cat}] §${sec.title}: ${f.lhs}  ${f.rel}  ${f.rhs}   [from shown: ${+f.computed.toPrecision(8)}]\n        raw: ${lf.out.length > 300 ? lf.out.slice(0, 300) + "…" : lf.out}`); }
    }
  }
  console.log(n ? `body: ${n} findings` : "body: ok");
  if (SHOW_SKIPPED) for (const s of skipped) console.log(`   (not evaluated) ${s}`);
  process.exit(0);
}
for (const tpl of lesson.problems ?? []) {
  if (only.length && !only.includes(tpl.id)) continue;
  const cases = tpl.cases?.length ? tpl.cases : [{}];
  const names = Object.keys(tpl.params ?? {});
  const lists = names.map((n) => values(tpl.params[n]));
  const total = cases.length * lists.reduce((n, l) => n * l.length, 1);
  let combos = 0; let checks = 0;
  const bad = new Map<string, { n: number; ex: string[]; where: string; tpl: string; cat: string; raw?: string }>();
  const skipped = new Set<string>();
  const parts: [string, any][] = [...tpl.prompts.map((p: any, i: number) => [`prompt${tpl.prompts.length > 1 ? i + 1 : ""}`, p] as [string, any]), ...(tpl.hints ?? []).map((h: any, i: number) => [`hint${i + 1}`, h] as [string, any]), ["solution", tpl.solution], ...(tpl.rubric ?? []).map((r: any, i: number) => [`rubric${i + 1}`, r] as [string, any]),
    ...(tpl.steps ?? []).flatMap((x: any, k: number) => [...x.prompts.map((p: any) => [`step ${k + 1}`, p]), ...(x.hints ?? []).map((h: any, i: number) => [`step ${k + 1} hint${i + 1}`, h]), [`step ${k + 1} solution`, x.solution]] as [string, any][])];
  const one = (scope: any) => {
    const s = { ...scope };
    for (const [name, expr] of tpl.derived ?? []) { const v = evalExpr(expr, s); if (!Number.isFinite(v)) return; s[name] = v; }
    if (!(tpl.require ?? []).every((r: string) => evalExpr(r, s))) return;
    combos++;
    const seen = new Set<string>();
    for (const [where, node] of parts) {
      if (!node) continue;
      const rendered = interpolate(node, s);
      for (const lf of leaves(node, rendered)) {
        if (!/\d/.test(lf.out)) continue;
        const fs = checkString(lf.out, lf.kind === "text", SHOW_SKIPPED && combos <= 3 ? skipped : new Set());
        for (const f of fs) f.raw = lf.out;
        checks++;
        for (const f of fs) {
          const key = `${where}|${f.cat}|${lf.tpl}|${f.lhs.replace(/\d+(\.\d+)?/g, "#")}|${f.rhs.replace(/\d+(\.\d+)?/g, "#")}`;
          if (seen.has(key)) continue; seen.add(key);
          const h = bad.get(key) ?? { n: 0, ex: [], where, tpl: lf.tpl, cat: f.cat, raw: f.raw };
          h.n++; if (h.ex.length < NEX) h.ex.push(`${f.lhs}  ${f.rel}  ${f.rhs}   [from shown: ${+f.computed.toPrecision(8)}]`);
          bad.set(key, h);
        }
      }
    }
  };
  if (total <= LIMIT) {
    const rec = (i: number, scope: any) => { if (i < names.length) { for (const v of lists[i]!) rec(i + 1, { ...scope, [names[i]!]: v }); return; } one(scope); };
    for (const c of cases) rec(0, { ...c });
  } else {
    for (let k = 0; k < LIMIT; k++) { const scope: any = { ...cases[Math.floor(rnd() * cases.length)] }; names.forEach((n, i) => { scope[n] = lists[i]![Math.floor(rnd() * lists[i]!.length)]; }); one(scope); }
  }
  const tag = total <= LIMIT ? `${combos} combos` : `${combos} sampled of ${total}`;
  if (!bad.size) console.log(`${tpl.id}: ok (${tag})`);
  else for (const [, h] of [...bad].sort((a, b) => b[1].n - a[1].n)) {
    console.log(`${tpl.id}: ${h.n}/${combos}${total > LIMIT ? " sampled" : ""}  [${h.cat}] ${h.where}  e.g. ${h.ex[0]}`);
    for (const e of h.ex.slice(1)) console.log(`        also ${e}`);
    if (VERBOSE || h.cat.startsWith("scaled") || h.cat === "conv") console.log(`        raw: ${(h.raw ?? "").length > 240 ? (h.raw ?? "").slice(0, 240) + "…" : h.raw}`);
    if (VERBOSE) console.log(`        tpl: ${h.tpl.length > 240 ? h.tpl.slice(0, 240) + "…" : h.tpl}`);
  }
  if (SHOW_SKIPPED && skipped.size) for (const s of skipped) console.log(`   (not evaluated) ${s}`);
}
