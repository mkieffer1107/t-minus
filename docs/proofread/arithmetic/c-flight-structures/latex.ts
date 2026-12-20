// A small numeric evaluator for the LaTeX that solutions print: splits a math string into chains of
// sides (at =, ≈) and evaluates each side that is purely numeric from the numbers AS PRINTED.

export type Tok =
  | { t: "num"; v: number; s: string }
  | { t: "op"; v: string }          // + - * / ^ _ ( ) [ ] { } ! |
  | { t: "fn"; v: string }          // frac sqrt ln log sin cos tan asin acos atan exp sinh cosh tanh log10
  | { t: "const"; v: number; s: string }
  | { t: "unit"; v: string }        // \text{...} that reads as a unit, \%, etc.
  | { t: "deg" }
  | { t: "sym"; v: string }
  | { t: "rel"; v: string }         // = approx other
  | { t: "sep" };

const WORDS = new Set(["and", "or", "so", "but", "then", "where", "with", "since", "while", "giving", "hence", "thus", "for", "at", "to", "vs", "versus", "i.e.", "that is", "which is", "is", "about", "from", "by", "of", "the", "when", "if", "gives", "because", "whereas", "against", "instead of", "not", "compared with", "rather than", "per second", "times", "in", "on"]);
const FN: Record<string, string> = { frac: "frac", sqrt: "sqrt", ln: "ln", log: "log", sin: "sin", cos: "cos", tan: "tan", arcsin: "asin", arccos: "acos", arctan: "atan", exp: "exp", sinh: "sinh", cosh: "cosh", tanh: "tanh" };
const SEPS = new Set(["quad", "qquad", "Longrightarrow", "Rightarrow", "implies", "to", "rightarrow", "longrightarrow", "iff", "Leftrightarrow", "therefore", "because"]);
const APPROX = new Set(["approx", "simeq", "cong", "doteq"]);
const OTHERREL = new Set(["le", "ge", "leq", "geq", "ll", "gg", "ne", "neq", "propto", "equiv", "sim", "lesssim", "gtrsim", "lt", "gt"]);
const SKIP = new Set(["left", "right", "big", "Big", "bigg", "Bigg", "bigl", "bigr", "Bigl", "Bigr", "biggl", "biggr", "displaystyle", "textstyle", "limits", "nolimits", "boxed", "phantom", "hphantom", "vphantom", "mathstrut", "strut", "color", "notag", "nonumber"]);

export function tokenize(src: string): Tok[] {
  let s = src
    .replace(/\\[dt]frac/g, "\\frac")
    .replace(/\\cdot(?![a-zA-Z])/g, "\\times ")
    .replace(/×/g, "\\times ").replace(/·/g, "\\times ").replace(/−/g, "-").replace(/≈/g, "\\approx ").replace(/π/g, "\\pi ")
    .replace(/(\d)\{,\}(?=\d{3})/g, "$1")
    .replace(/\\(begin|end)\{[a-z*]+\}/g, " ")
    .replace(/\\\\/g, "\\qquad ");
  const out: Tok[] = [];
  let i = 0;
  const prevIsValue = () => { const p = out[out.length - 1]; return !!p && (p.t === "num" || p.t === "unit" || p.t === "deg" || p.t === "const" || (p.t === "op" && (p.v === ")" || p.v === "]" || p.v === "}"))); };
  while (i < s.length) {
    const ch = s[i]!;
    if (/\s/.test(ch) || ch === "~" || ch === "&") { i++; continue; }
    if (/\d/.test(ch) || (ch === "." && /\d/.test(s[i + 1] ?? ""))) {
      const m = /^\d*(?:\.\d+)?/.exec(s.slice(i))!;
      out.push({ t: "num", v: Number(m[0]), s: m[0] }); i += m[0].length; continue;
    }
    if (ch === "\\") {
      const m = /^\\([a-zA-Z]+)/.exec(s.slice(i));
      if (!m) {
        const c2 = s[i + 1] ?? "";
        if (c2 === "%") { out.push({ t: "unit", v: "%" }); i += 2; continue; }
        if (c2 === "," || c2 === ";" || c2 === ":" || c2 === "!" || c2 === " " || c2 === ">") { i += 2; continue; }
        if (c2 === "{" || c2 === "}") { out.push({ t: "op", v: c2 === "{" ? "(" : ")" }); i += 2; continue; }
        if (c2 === "|") { out.push({ t: "sym", v: "\\|" }); i += 2; continue; }
        out.push({ t: "sym", v: "\\" + c2 }); i += 2; continue;
      }
      const name = m[1]!; i += m[0].length;
      if (name === "text" || name === "mathrm" || name === "textrm" || name === "textbf" || name === "mathit" || name === "operatorname" || name === "mathsf" || name === "texttt") {
        // read group
        while (s[i] === " ") i++;
        if (s[i] === "{") {
          let d = 0, j = i;
          for (; j < s.length; j++) { if (s[j] === "{") d++; else if (s[j] === "}") { d--; if (d === 0) break; } }
          const body = s.slice(i + 1, j); i = j + 1;
          const w = body.trim().replace(/[,.;:]$/, "").trim().toLowerCase();
          if (name === "operatorname") { out.push({ t: "sym", v: body }); continue; }
          if (w === "" ) continue;
          if (WORDS.has(w) || /^(and|or|so|but|then|where|with|since|while|giving|hence|thus|for|at|to|if|when|which|that|because)\b/.test(w) && w.includes(" ")) { out.push({ t: "sep" }); continue; }
          if (prevIsValue()) out.push({ t: "unit", v: body.trim() }); else out.push({ t: "sym", v: `\\text{${body}}` });
          continue;
        }
        out.push({ t: "sym", v: "\\" + name }); continue;
      }
      if (SKIP.has(name)) continue;
      if (name === "times" || name === "ast") { out.push({ t: "op", v: "*" }); continue; }
      if (name === "div") { out.push({ t: "op", v: "/" }); continue; }
      if (name === "pi") { out.push({ t: "const", v: Math.PI, s: "\\pi" }); continue; }
      if (name === "circ") { out.push({ t: "sym", v: "\\circ" }); continue; }
      if (name === "lbrace" || name === "lbrack" || name === "lparen") { out.push({ t: "op", v: "(" }); continue; }
      if (name === "rbrace" || name === "rbrack" || name === "rparen") { out.push({ t: "op", v: ")" }); continue; }
      if (FN[name]) { out.push({ t: "fn", v: FN[name]! }); continue; }
      if (SEPS.has(name)) { out.push({ t: "sep" }); continue; }
      if (APPROX.has(name)) { out.push({ t: "rel", v: "approx" }); continue; }
      if (OTHERREL.has(name)) { out.push({ t: "rel", v: "other" }); continue; }
      if ((name === "Omega" || name === "mu" || name === "ohm") && prevIsValue() && out[out.length - 1]!.t !== "op") {
        // unit-ish Greek directly after a number: 4.7 k\Omega, 12 \mu\text{m}
        out.push({ t: "unit", v: "\\" + name }); continue;
      }
      out.push({ t: "sym", v: "\\" + name }); continue;
    }
    if (ch === "^") {
      // degree sign?
      const m = /^\^\s*(?:\{\s*\\circ\s*\}|\\circ)(?![a-zA-Z])/.exec(s.slice(i));
      if (m) { out.push({ t: "deg" }); i += m[0].length; continue; }
      out.push({ t: "op", v: "^" }); i++; continue;
    }
    if (ch === "=") { out.push({ t: "rel", v: "eq" }); i++; continue; }
    if (ch === "<" || ch === ">") { out.push({ t: "rel", v: "other" }); i++; continue; }
    if (ch === "°") { out.push({ t: "deg" }); i++; continue; }
    if (ch === "%") { out.push({ t: "unit", v: "%" }); i++; continue; }
    if (ch === "," || ch === ";") { out.push({ t: "sep" }); i++; continue; }
    if ("+-*/_()[]{}!|".includes(ch)) { out.push({ t: "op", v: ch }); i++; continue; }
    if (ch === "." || ch === ":" || ch === "'" || ch === "?") { out.push({ t: "sep" }); i++; continue; }
    // a bare g right after a number is the unit "g" (2.06 g), not a symbol
    if (ch === "g" && out[out.length - 1]?.t === "num" && !/[A-Za-z_^({]/.test(s.slice(i + 1).trimStart()[0] ?? "")) { out.push({ t: "unit", v: "g" }); i++; continue; }
    out.push({ t: "sym", v: ch }); i++;
  }
  return out;
}

export interface Val { v: number; deg: boolean; ang: boolean; units: string[]; lit: string | null; ulp: number }
class NonNumeric extends Error {}

/** Parse one side. Throws NonNumeric if it holds a symbol. */
export function evalSide(toks: Tok[]): Val {
  let p = 0;
  const units: string[] = [];
  const peek = () => toks[p];
  const isOp = (v: string) => { const t = toks[p]; return !!t && t.t === "op" && t.v === v; };
  const fail = (why: string): never => { throw new NonNumeric(why); };
  type N = { v: number; deg: boolean; ang?: boolean };

  const group = (): N => {
    // {expr} or a single token
    if (isOp("{")) { p++; const r = expr(); if (!isOp("}")) fail("expected }"); p++; return r; }
    const t = toks[p]; if (!t) fail("eof");
    if (t!.t === "num") {
      // single digit argument: \frac12 → the tokenizer gave "12" as one number; split it
      if ((t as any).s.length > 1 && !(t as any).s.includes(".")) {
        const s = (t as any).s as string; const first = Number(s[0]);
        toks[p] = { t: "num", v: Number(s.slice(1)), s: s.slice(1) };
        return { v: first, deg: false };
      }
      p++; return { v: (t as any).v, deg: false };
    }
    if (t!.t === "const") { p++; return { v: (t as any).v, deg: false }; }
    return fail("group");
  };
  const unitTail = () => {
    // consume units after a value: \text{m/s}^2, \text{N}\cdot\text{m}, /\text{s}, \%
    for (;;) {
      const t = toks[p];
      if (t && t.t === "unit") {
        let u = t.v; p++;
        if (isOp("^")) { const save = p; p++; try { const g = group(); u += `^${g.v}`; } catch { p = save; } }
        units.push(u); continue;
      }
      // "/ unit" or "* unit" continues a unit
      if (t && t.t === "op" && (t.v === "/" || t.v === "*") && toks[p + 1]?.t === "unit" && units.length) { units.push(t.v); p++; continue; }
      break;
    }
  };
  const atom = (): N => {
    const t = toks[p]; if (!t) fail("eof");
    if (t!.t === "num") {
      p++; let r: N = { v: (t as any).v, deg: false };
      if (toks[p]?.t === "deg") { p++; r = { v: r.v, deg: true }; if (toks[p]?.t === "unit") unitTail(); }
      unitTail();
      return r;
    }
    if (t!.t === "const") { p++; return { v: (t as any).v, deg: false }; }
    if (t!.t === "sym" && (t as any).v === "e" && isOpAt(p + 1, "^")) { p++; return { v: Math.E, deg: false }; }
    if (t!.t === "op" && (t.v === "(" || t.v === "[" || t.v === "{")) {
      const close = t.v === "(" ? ")" : t.v === "[" ? "]" : "}";
      p++; const r = expr(); if (!isOp(close)) fail("expected " + close); p++;
      let out: N = { v: r.v, deg: r.deg, ang: r.ang };
      if (toks[p]?.t === "deg") { p++; out = { v: out.v, deg: true }; }
      unitTail();
      return out;
    }
    if (t!.t === "op" && t.v === "|") { p++; const r = expr(); if (!isOp("|")) fail("expected |"); p++; return { v: Math.abs(r.v), deg: r.deg }; }
    if (t!.t === "fn") {
      const f = t.v; p++;
      if (f === "frac") { const a = group(); const b = group(); const r = { v: a.v / b.v, deg: false }; unitTail(); return r; }
      if (f === "sqrt") {
        let n = 2;
        if (isOp("[")) { p++; const k = expr(); if (!isOp("]")) fail("]"); p++; n = k.v; }
        const a = group(); const r = { v: n === 2 ? Math.sqrt(a.v) : Math.pow(a.v, 1 / n), deg: false }; unitTail(); return r;
      }
      // optional power on the function: \sin^2 x, \tan^{-1} x ; optional subscript: \log_{10}
      let pow: number | null = null; let base: number | null = null;
      if (isOp("_")) { p++; base = group().v; }
      if (isOp("^")) { p++; pow = group().v; }
      const arg = unary();
      const a = arg.deg ? (arg.v * Math.PI) / 180 : arg.v;
      let fn = f;
      if (pow === -1 && (f === "sin" || f === "cos" || f === "tan")) { fn = "a" + f; pow = null; }
      let v: number; let ang = false;
      switch (fn) {
        case "ln": v = Math.log(arg.v); break;
        case "log": v = base ? Math.log(arg.v) / Math.log(base) : Math.log10(arg.v); break; // bare \log: flagged by caller if ambiguous
        case "exp": v = Math.exp(arg.v); break;
        case "sin": v = Math.sin(a); break;
        case "cos": v = Math.cos(a); break;
        case "tan": v = Math.tan(a); break;
        case "sinh": v = Math.sinh(arg.v); break;
        case "cosh": v = Math.cosh(arg.v); break;
        case "tanh": v = Math.tanh(arg.v); break;
        case "asin": v = Math.asin(arg.v); ang = true; break;
        case "acos": v = Math.acos(arg.v); ang = true; break;
        case "atan": v = Math.atan(arg.v); ang = true; break;
        default: return fail("fn " + fn);
      }
      if (pow !== null) v = Math.pow(v, pow);
      return { v, deg: false, ang };
    }
    return fail("atom " + JSON.stringify(t));
  };
  const isOpAt = (k: number, v: string) => { const t = toks[k]; return !!t && t.t === "op" && t.v === v; };
  const power = (): N => {
    const b = atom();
    if (isOp("^")) {
      p++;
      // exponent: group or signed
      let ex: N;
      if (isOp("-")) { p++; const g = group(); ex = { v: -g.v, deg: false }; } else ex = group();
      const r = { v: Math.pow(b.v, ex.v), deg: false };
      unitTail();
      return r;
    }
    if (isOp("!")) { p++; let f = 1; for (let k = 2; k <= b.v; k++) f *= k; return { v: f, deg: false }; }
    return b;
  };
  const unary = (): N => {
    if (isOp("-")) { p++; const r = unary(); return { v: -r.v, deg: r.deg, ang: r.ang }; }
    if (isOp("+")) { p++; return unary(); }
    return power();
  };
  const startsAtom = () => {
    const t = toks[p]; if (!t) return false;
    if (t.t === "fn" || t.t === "const") return true;
    if (t.t === "op" && (t.v === "(" || t.v === "[" || t.v === "{")) return true;
    if (t.t === "sym" && t.v === "e" && isOpAt(p + 1, "^")) return true;
    return false;
  };
  const term = (): N => {
    let a = unary();
    for (;;) {
      if (isOp("*")) { p++; const b = unary(); a = { v: a.v * b.v, deg: false }; continue; }
      if (isOp("/")) { p++; const b = unary(); a = { v: a.v / b.v, deg: false }; continue; }
      if (startsAtom()) { const b = power(); a = { v: a.v * b.v, deg: false }; continue; }
      break;
    }
    return a;
  };
  function expr(): N {
    let a = term();
    for (;;) {
      if (isOp("+")) { p++; const b = term(); a = { v: a.v + b.v, deg: a.deg && b.deg }; continue; }
      if (isOp("-")) { p++; const b = term(); a = { v: a.v - b.v, deg: a.deg && b.deg }; continue; }
      break;
    }
    return a;
  }
  if (!toks.length) fail("empty");
  const r = expr();
  if (p < toks.length) fail("trailing " + JSON.stringify(toks[p]));
  if (!Number.isFinite(r.v)) fail("nan");
  return { v: r.v, deg: r.deg, ang: !!r.ang, units, lit: null, ulp: 0 };
}

/** Is this side a single printed number (optionally × 10^n, optionally signed, with a unit)? Returns ulp. */
export function literalInfo(toks: Tok[]): { ulp: number; text: string } | null {
  let k = 0; let sign = "";
  if (toks[k]?.t === "op" && ((toks[k] as any).v === "-" || (toks[k] as any).v === "+")) { sign = (toks[k] as any).v; k++; }
  const n = toks[k]; if (!n || n.t !== "num") return null; k++;
  let e = 0; let etxt = "";
  if (toks[k]?.t === "op" && (toks[k] as any).v === "*" && toks[k + 1]?.t === "num" && (toks[k + 1] as any).s === "10" && toks[k + 2]?.t === "op" && (toks[k + 2] as any).v === "^") {
    let j = k + 3; let neg = false; let braces = false;
    if (toks[j]?.t === "op" && (toks[j] as any).v === "{") { braces = true; j++; }
    if (toks[j]?.t === "op" && (toks[j] as any).v === "-") { neg = true; j++; }
    if (toks[j]?.t === "num") { e = (neg ? -1 : 1) * (toks[j] as any).v; j++; if (braces) { if (toks[j]?.t === "op" && (toks[j] as any).v === "}") j++; else return null; } k = j; etxt = `e${e}`; }
    else return null;
  }
  // the rest must be units / degree only
  for (let j = k; j < toks.length; j++) {
    const t = toks[j]!;
    if (t.t === "unit" || t.t === "deg") continue;
    if (t.t === "op" && (t.v === "^" || t.v === "/" || t.v === "*" || t.v === "{" || t.v === "}" || t.v === "-")) { continue; }
    if (t.t === "num" && toks[j - 1]?.t === "op") continue; // exponent of a unit
    return null;
  }
  // a literal followed by "* num" is a product, not a literal: guard — units only may follow
  for (let j = k; j < toks.length; j++) { const t = toks[j]!; if (t.t === "op" && (t.v === "*" || t.v === "/" || t.v === "-") && toks[j + 1]?.t !== "unit" && !(t.v === "-" && toks[j - 1]?.t === "op")) return null; }
  const mant = (n as any).s as string;
  let ulp: number;
  if (mant.includes(".")) ulp = Math.pow(10, -mant.split(".")[1]!.length + e);
  else { const z = /0+$/.exec(mant); ulp = Math.pow(10, (z && z[0].length < mant.length ? z[0].length : 0) + e); }
  return { ulp, text: sign + mant + etxt };
}

export interface Side { toks: Tok[]; rel: string; val: Val | null; why?: string; raw: string }
export interface Chain { sides: Side[] }

function rawOf(toks: Tok[]): string {
  return toks.map((t) => t.t === "num" ? t.s : t.t === "op" ? t.v : t.t === "fn" ? "\\" + t.v : t.t === "const" ? t.s : t.t === "unit" ? `[${t.v}]` : t.t === "deg" ? "°" : t.t === "sym" ? t.v : t.t === "rel" ? (t.v === "eq" ? "=" : "≈") : " ; ").join(" ");
}

/** Split a math string into chains (at separators) and sides (at relations), at brace depth 0. */
export function chains(src: string): Chain[] {
  const toks = tokenize(src);
  const out: Chain[] = [];
  let cur: Side[] = []; let side: Tok[] = []; let rel = "start"; let depth = 0;
  const pushSide = () => { cur.push({ toks: side, rel, val: null, raw: rawOf(side) }); side = []; };
  const pushChain = () => { pushSide(); if (cur.length > 1) out.push({ sides: cur }); cur = []; rel = "start"; };
  for (const t of toks) {
    if (t.t === "op" && (t.v === "{" || t.v === "(" || t.v === "[")) depth++;
    if (t.t === "op" && (t.v === "}" || t.v === ")" || t.v === "]")) depth--;
    if (depth <= 0 && t.t === "sep") { depth = 0; pushChain(); continue; }
    if (depth <= 0 && t.t === "rel") { depth = 0; pushSide(); rel = t.v; continue; }
    side.push(t);
  }
  pushChain();
  for (const c of out) for (const s of c.sides) {
    try {
      const v = evalSide(s.toks.map((t) => ({ ...t })));
      const li = literalInfo(s.toks);
      if (li) { v.lit = li.text; v.ulp = li.ulp; }
      s.val = v;
    } catch (e) { s.why = (e as Error).message; }
  }
  return out;
}
