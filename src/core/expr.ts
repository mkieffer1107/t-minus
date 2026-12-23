/**
 * A small, safe expression language.
 *
 * Used in three places:
 *   1. problem templates — `derived`, `answer`, and `require` expressions (author mode),
 *   2. numeric answer boxes — learners may type `311*9.80665*ln(8.2)` instead of a number,
 *   3. symbolic answers — learners type `sqrt(2*g*h)` and we compare numerically at random points.
 *
 * Grammar (lowest → highest precedence):
 *   ternary:  or ? ternary : ternary
 *   or:       and (|| and)*
 *   and:      cmp (&& cmp)*
 *   cmp:      add ((< | > | <= | >= | == | !=) add)?
 *   add:      mul ((+ | -) mul)*
 *   mul:      unary ((* | / | %) unary | <implicit> unary)*
 *   unary:    (- | + | !) unary | pow
 *   pow:      primary (^ unary)?            — right associative, so 2^-x and 2^3^2 work
 *   primary:  number | name | name(args) | (ternary)
 */

export class ExprError extends Error {
  constructor(
    message: string,
    public pos?: number,
  ) {
    super(message);
    this.name = "ExprError";
  }
}

export type Node =
  | { k: "num"; v: number; raw: string }
  | { k: "var"; name: string }
  | { k: "un"; op: "-" | "+" | "!"; a: Node }
  | { k: "bin"; op: string; a: Node; b: Node; implicit?: boolean }
  | { k: "call"; fn: string; args: Node[] }
  | { k: "cond"; c: Node; a: Node; b: Node };

// ───────────────────────────── functions & constants ─────────────────────────────

const D2R = Math.PI / 180;

type Fn = { min: number; max: number; fn: (...a: number[]) => number };
const f1 = (fn: (x: number) => number): Fn => ({ min: 1, max: 1, fn });
const f2 = (fn: (x: number, y: number) => number): Fn => ({ min: 2, max: 2, fn });

/**
 * An object without a prototype, so that a name such as `constructor` or `toString` is not found in it
 * (on a plain object it would be: inherited from Object.prototype).
 */
const table = <T,>(entries: Record<string, T>): Record<string, T> => Object.assign(Object.create(null) as Record<string, T>, entries);

export const FUNCTIONS: Record<string, Fn> = table<Fn>({
  sqrt: f1(Math.sqrt),
  cbrt: f1(Math.cbrt),
  abs: f1(Math.abs),
  exp: f1(Math.exp),
  ln: f1(Math.log),
  log: f1(Math.log),
  log10: f1(Math.log10),
  log2: f1(Math.log2),
  sin: f1(Math.sin),
  cos: f1(Math.cos),
  tan: f1(Math.tan),
  asin: f1(Math.asin),
  acos: f1(Math.acos),
  atan: f1(Math.atan),
  arcsin: f1(Math.asin),
  arccos: f1(Math.acos),
  arctan: f1(Math.atan),
  atan2: f2(Math.atan2),
  sinh: f1(Math.sinh),
  cosh: f1(Math.cosh),
  tanh: f1(Math.tanh),
  asinh: f1(Math.asinh),
  acosh: f1(Math.acosh),
  atanh: f1(Math.atanh),
  // degree-flavoured trig, handy in engineering problems
  sind: f1((x) => Math.sin(x * D2R)),
  cosd: f1((x) => Math.cos(x * D2R)),
  tand: f1((x) => Math.tan(x * D2R)),
  asind: f1((x) => Math.asin(x) / D2R),
  acosd: f1((x) => Math.acos(x) / D2R),
  atand: f1((x) => Math.atan(x) / D2R),
  deg: f1((x) => x / D2R),
  rad: f1((x) => x * D2R),
  floor: f1(Math.floor),
  ceil: f1(Math.ceil),
  sign: f1(Math.sign),
  round: {
    min: 1,
    max: 2,
    fn: (x, n = 0) => {
      const p = 10 ** n;
      return Math.round(x * p) / p;
    },
  },
  /** Round to n significant figures. */
  sig: f2((x, n) => {
    if (x === 0 || !Number.isFinite(x)) return x;
    const p = 10 ** (Math.floor(n) - 1 - Math.floor(Math.log10(Math.abs(x))));
    return Math.round(x * p) / p;
  }),
  min: { min: 1, max: 16, fn: (...a) => Math.min(...a) },
  max: { min: 1, max: 16, fn: (...a) => Math.max(...a) },
  hypot: { min: 1, max: 16, fn: (...a) => Math.hypot(...a) },
  pow: f2(Math.pow),
  mod: f2((a, b) => ((a % b) + b) % b),
  clamp: { min: 3, max: 3, fn: (x, lo, hi) => Math.min(hi, Math.max(lo, x)) },
  if: { min: 3, max: 3, fn: (c, a, b) => (c ? a : b) },
});

/** Constants available everywhere. Variables in scope shadow these. */
export const CONSTANTS: Record<string, number> = table<number>({
  pi: Math.PI,
  e: Math.E,
  // fundamental
  c: 299_792_458,
  G: 6.6743e-11,
  kB: 1.380649e-23,
  h_planck: 6.62607015e-34,
  q_e: 1.602176634e-19,
  eps0: 8.8541878128e-12,
  mu0: 1.25663706212e-6,
  N_A: 6.02214076e23,
  sigma_sb: 5.670374419e-8,
  Ru: 8.314462618,
  // Earth & friends (SI)
  g0: 9.80665,
  atm: 101_325,
  mu_earth: 3.986004418e14,
  R_earth: 6.371e6,
  M_earth: 5.9722e24,
  mu_sun: 1.32712440018e20,
  M_sun: 1.98847e30,
  AU: 1.495978707e11,
  mu_moon: 4.9028e12,
  R_moon: 1.7374e6,
  M_moon: 7.346e22,
  d_moon: 3.844e8,
  mu_mars: 4.282837e13,
  R_mars: 3.3895e6,
  S_sun: 1361,
});

// ───────────────────────────── tokenizer ─────────────────────────────

type Tok =
  | { k: "num"; v: number; raw: string; pos: number }
  | { k: "id"; v: string; pos: number }
  | { k: "op"; v: string; pos: number }
  | { k: "end"; pos: number };

const GREEK: Record<string, string> = {
  α: "alpha", β: "beta", γ: "gamma", δ: "delta", ε: "epsilon", ζ: "zeta", η: "eta", θ: "theta",
  ι: "iota", κ: "kappa", λ: "lambda", μ: "mu", ν: "nu", ξ: "xi", π: "pi", ρ: "rho", σ: "sigma",
  τ: "tau", υ: "upsilon", φ: "phi", ϕ: "phi", χ: "chi", ψ: "psi", ω: "omega",
  Γ: "Gamma", Δ: "Delta", Θ: "Theta", Λ: "Lambda", Π: "Pi", Σ: "Sigma", Φ: "Phi", Ψ: "Psi", Ω: "Omega",
};

const SUPERSCRIPT: Record<string, string> = {
  "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9", "⁺": "+", "⁻": "-",
};

/**
 * Is position `at` of `s` directly inside the argument list of a function that takes more than one
 * argument? There a comma separates arguments: `hypot(300,400)` is not `hypot(300400)`.
 */
function inMultiArgCall(s: string, at: number): boolean {
  const open: boolean[] = [];
  for (let i = 0; i < at; i++) {
    if (s[i] === "(") {
      const name = /[A-Za-z_][A-Za-z0-9_]*$/.exec(s.slice(0, i).trimEnd())?.[0];
      open.push(!!name && (FUNCTIONS[name]?.max ?? 0) > 1);
    } else if (s[i] === ")") open.pop();
  }
  return open[open.length - 1] ?? false;
}

/** Make typed/pasted math friendlier: unicode operators, Greek letters, thousands separators. */
export function normalizeInput(src: string): string {
  let s = src
    .replace(/[×·⋅∙]/g, "*")
    .replace(/÷/g, "/")
    .replace(/[−–—]/g, "-")
    // x², 10⁻⁴, 3.986 × 10¹⁴ (as the app itself prints numbers)
    .replace(/[⁺⁻]?[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, (m) => `^${[...m].map((ch) => SUPERSCRIPT[ch]).join("")}`)
    // √2, √x, √π → sqrt(2)…; √(…) → sqrt(…). (Plain "sqrt" glued "√2" into a name, "sqrt2".)
    .replace(/√\s*(\d+\.?\d*(?:[eE][-+]?\d+)?|\.\d+|[A-Za-z_][A-Za-z0-9_]*|[α-ωΑ-Ωϕ])?/g, (_m, atom?: string) =>
      !atom ? "sqrt" : FUNCTIONS[atom] ? `sqrt ${atom}` : `sqrt(${atom})`,
    )
    .replace(/\*\*/g, "^");
  // 12,345.6 → 12345.6 (only well-formed thousands groups, and not between the arguments of max(), hypot()…)
  s = s.replace(/\b\d{1,3}(?:,\d{3})+(?!\d)/g, (m, at: number) => (inMultiArgCall(s, at) ? m : m.replace(/,/g, "")));
  let out = "";
  for (let i = 0; i < s.length; i++) {
    const name = GREEK[s[i]!];
    if (!name) {
      out += s[i];
      continue;
    }
    const prev = out[out.length - 1];
    const next = s[i + 1];
    if (prev && /[A-Za-z0-9_)]/.test(prev)) out += " ";
    out += name;
    if (next && /[A-Za-z(]/.test(next) && !GREEK[next]) out += " ";
    else if (next && GREEK[next]) out += " ";
  }
  return out;
}

function tokenize(src: string): Tok[] {
  const toks: Tok[] = [];
  let i = 0;
  const n = src.length;
  while (i < n) {
    const ch = src[i]!;
    if (ch === " " || ch === "\t" || ch === "\n" || ch === "\r") {
      i++;
      continue;
    }
    if ((ch >= "0" && ch <= "9") || (ch === "." && src[i + 1]! >= "0" && src[i + 1]! <= "9")) {
      let j = i;
      while (j < n && src[j]! >= "0" && src[j]! <= "9") j++;
      if (src[j] === ".") {
        j++;
        while (j < n && src[j]! >= "0" && src[j]! <= "9") j++;
      }
      // exponent only if it is really one: 2e3, 2e-3 — but not "2e" or "2em"
      if (src[j] === "e" || src[j] === "E") {
        let k = j + 1;
        if (src[k] === "+" || src[k] === "-") k++;
        if (k < n && src[k]! >= "0" && src[k]! <= "9") {
          while (k < n && src[k]! >= "0" && src[k]! <= "9") k++;
          j = k;
        }
      }
      const raw = src.slice(i, j);
      toks.push({ k: "num", v: Number(raw), raw, pos: i });
      i = j;
      continue;
    }
    if (/[A-Za-z_]/.test(ch)) {
      let j = i + 1;
      while (j < n && /[A-Za-z0-9_]/.test(src[j]!)) j++;
      toks.push({ k: "id", v: src.slice(i, j), pos: i });
      i = j;
      continue;
    }
    const two = src.slice(i, i + 2);
    if (["<=", ">=", "==", "!=", "&&", "||"].includes(two)) {
      toks.push({ k: "op", v: two, pos: i });
      i += 2;
      continue;
    }
    if ("+-*/^%(),<>?:!".includes(ch)) {
      toks.push({ k: "op", v: ch, pos: i });
      i++;
      continue;
    }
    if (ch === "=") throw new ExprError(`Enter just the expression, with no "=" sign.`, i);
    throw new ExprError(`Unexpected character "${ch}".`, i);
  }
  toks.push({ k: "end", pos: n });
  return toks;
}

// ───────────────────────────── parser ─────────────────────────────

export interface ParseOptions {
  /** Allow `2x`, `2(x+1)`, `m g h` (learner input). Authors must write `*`. */
  implicit?: boolean;
}

export function parse(source: string, opts: ParseOptions = {}): Node {
  const src = opts.implicit ? normalizeInput(source) : source;
  const toks = tokenize(src);
  let p = 0;
  const peek = () => toks[p]!;
  const isOp = (v: string) => {
    const t = toks[p]!;
    return t.k === "op" && t.v === v;
  };
  const eat = (v: string) => {
    if (isOp(v)) {
      p++;
      return true;
    }
    return false;
  };
  const expect = (v: string) => {
    if (!eat(v)) {
      const t = peek();
      throw new ExprError(t.k === "end" ? `Expected "${v}" before the end.` : `Expected "${v}".`, t.pos);
    }
  };

  function ternary(): Node {
    const c = or();
    if (eat("?")) {
      const a = ternary();
      expect(":");
      const b = ternary();
      return { k: "cond", c, a, b };
    }
    return c;
  }
  function or(): Node {
    let a = and();
    while (isOp("||")) {
      p++;
      a = { k: "bin", op: "||", a, b: and() };
    }
    return a;
  }
  function and(): Node {
    let a = cmp();
    while (isOp("&&")) {
      p++;
      a = { k: "bin", op: "&&", a, b: cmp() };
    }
    return a;
  }
  function cmp(): Node {
    const a = add();
    const t = peek();
    if (t.k === "op" && ["<", ">", "<=", ">=", "==", "!="].includes(t.v)) {
      p++;
      return { k: "bin", op: t.v, a, b: add() };
    }
    return a;
  }
  function add(): Node {
    let a = mul();
    for (;;) {
      if (eat("+")) a = { k: "bin", op: "+", a, b: mul() };
      else if (eat("-")) a = { k: "bin", op: "-", a, b: mul() };
      else return a;
    }
  }
  function startsPrimary(): boolean {
    const t = peek();
    return t.k === "num" || t.k === "id" || (t.k === "op" && t.v === "(");
  }
  function mul(): Node {
    let a = unary();
    for (;;) {
      if (eat("*")) a = { k: "bin", op: "*", a, b: unary() };
      else if (eat("/")) a = { k: "bin", op: "/", a, b: unary() };
      else if (eat("%")) a = { k: "bin", op: "%", a, b: unary() };
      else if (opts.implicit && startsPrimary()) {
        // "1 234" or "1.2.3" is a slip, not a product: read as one it would be graded as 234 or 0.36.
        const t = peek();
        const before = toks[p - 1]!;
        if (t.k === "num" && before.k === "num") {
          throw new ExprError(
            `Two numbers side by side ("${before.raw}" then "${t.raw}"). Leave out any space inside a number, and put * between numbers you mean to multiply.`,
            t.pos,
          );
        }
        a = { k: "bin", op: "*", a, b: pow(), implicit: true };
      } else return a;
    }
  }
  function unary(): Node {
    if (eat("-")) return { k: "un", op: "-", a: unary() };
    if (eat("+")) return { k: "un", op: "+", a: unary() };
    if (eat("!")) return { k: "un", op: "!", a: unary() };
    return pow();
  }
  function pow(): Node {
    const base = primary();
    if (eat("^")) return { k: "bin", op: "^", a: base, b: unary() };
    return base;
  }
  function primary(): Node {
    const t = peek();
    if (t.k === "num") {
      p++;
      return { k: "num", v: t.v, raw: t.raw };
    }
    if (t.k === "id") {
      p++;
      if (isOp("(") && FUNCTIONS[t.v]) {
        p++;
        const args: Node[] = [];
        if (!isOp(")")) {
          do args.push(ternary());
          while (eat(","));
        }
        expect(")");
        const f = FUNCTIONS[t.v]!;
        if (args.length < f.min || args.length > f.max) {
          throw new ExprError(
            `${t.v}() takes ${f.min === f.max ? f.min : `${f.min}–${f.max}`} argument${f.max === 1 ? "" : "s"}.`,
            t.pos,
          );
        }
        return { k: "call", fn: t.v, args };
      }
      if (isOp("(") && !opts.implicit) throw new ExprError(`Unknown function "${t.v}".`, t.pos);
      if (FUNCTIONS[t.v] && !isOp("(")) {
        throw new ExprError(`"${t.v}" needs parentheses, e.g. ${t.v}(x).`, t.pos);
      }
      return { k: "var", name: t.v };
    }
    if (t.k === "op" && t.v === "(") {
      p++;
      const inner = ternary();
      expect(")");
      return inner;
    }
    if (t.k === "end") throw new ExprError("The expression is incomplete.", t.pos);
    throw new ExprError(`Unexpected "${(t as { v: string }).v}".`, t.pos);
  }

  if (peek().k === "end") throw new ExprError("Nothing to evaluate.", 0);
  const ast = ternary();
  if (peek().k !== "end") {
    const t = peek();
    throw new ExprError(`Unexpected "${"v" in t ? t.v : ""}".`, t.pos);
  }
  return ast;
}

// ───────────────────────────── evaluation ─────────────────────────────

export type Scope = Record<string, number | string | undefined>;

export function evaluate(node: Node, scope: Scope = {}): number {
  switch (node.k) {
    case "num":
      return node.v;
    case "var": {
      const v = scope[node.name];
      if (typeof v === "number") return v;
      if (typeof v === "string") throw new ExprError(`"${node.name}" is text, not a number.`);
      const c = CONSTANTS[node.name];
      if (c !== undefined) return c;
      throw new ExprError(`Unknown variable "${node.name}".`);
    }
    case "un": {
      const a = evaluate(node.a, scope);
      return node.op === "-" ? -a : node.op === "!" ? (a ? 0 : 1) : a;
    }
    case "bin": {
      if (node.op === "&&") return evaluate(node.a, scope) && evaluate(node.b, scope) ? 1 : 0;
      if (node.op === "||") return evaluate(node.a, scope) || evaluate(node.b, scope) ? 1 : 0;
      const a = evaluate(node.a, scope);
      const b = evaluate(node.b, scope);
      switch (node.op) {
        case "+": return a + b;
        case "-": return a - b;
        case "*": return a * b;
        case "/": return a / b;
        case "%": return a % b;
        case "^": return Math.pow(a, b);
        case "<": return a < b ? 1 : 0;
        case ">": return a > b ? 1 : 0;
        case "<=": return a <= b ? 1 : 0;
        case ">=": return a >= b ? 1 : 0;
        case "==": return a === b ? 1 : 0;
        case "!=": return a !== b ? 1 : 0;
      }
      throw new ExprError(`Unknown operator "${node.op}".`);
    }
    case "call":
      return FUNCTIONS[node.fn]!.fn(...node.args.map((a) => evaluate(a, scope)));
    case "cond":
      return evaluate(node.c, scope) ? evaluate(node.a, scope) : evaluate(node.b, scope);
  }
}

/** Names referenced by the expression that are not functions. */
export function freeNames(node: Node, out = new Set<string>()): Set<string> {
  switch (node.k) {
    case "var":
      out.add(node.name);
      break;
    case "un":
      freeNames(node.a, out);
      break;
    case "bin":
      freeNames(node.a, out);
      freeNames(node.b, out);
      break;
    case "call":
      node.args.forEach((a) => freeNames(a, out));
      break;
    case "cond":
      freeNames(node.c, out);
      freeNames(node.a, out);
      freeNames(node.b, out);
      break;
  }
  return out;
}

const cache = new Map<string, Node>();

/** Parse (cached) and evaluate an author expression. */
export function evalExpr(source: string, scope: Scope = {}): number {
  let ast = cache.get(source);
  if (!ast) {
    ast = parse(source);
    cache.set(source, ast);
  }
  return evaluate(ast, scope);
}

// ───────────────────────────── TeX printer ─────────────────────────────

const GREEK_NAMES = new Set([
  "alpha", "beta", "gamma", "delta", "epsilon", "zeta", "eta", "theta", "iota", "kappa", "lambda", "mu",
  "nu", "xi", "pi", "rho", "sigma", "tau", "upsilon", "phi", "chi", "psi", "omega",
  "Gamma", "Delta", "Theta", "Lambda", "Xi", "Pi", "Sigma", "Phi", "Psi", "Omega",
]);

function texAtom(s: string): string {
  if (GREEK_NAMES.has(s)) return `\\${s}`;
  if (s.length === 1 || /^\d+$/.test(s)) return s;
  return `\\mathrm{${s}}`;
}

/** `m0` → m_0, `v_e` → v_e, `theta_max` → \theta_{\mathrm{max}}, `Isp` → I_{sp} is NOT guessed. */
export function nameToTex(name: string): string {
  const us = name.indexOf("_");
  if (us > 0) {
    const base = name.slice(0, us);
    const sub = name.slice(us + 1).split("_").map(texAtom).join(",");
    return `${texAtom(base)}_{${sub}}`;
  }
  const m = /^([A-Za-z]+?)(\d+)$/.exec(name);
  if (m) return `${texAtom(m[1]!)}_{${m[2]}}`;
  return texAtom(name);
}

function numToTex(raw: string): string {
  const m = /^(.*?)[eE]([+-]?\d+)$/.exec(raw);
  if (m) return `${m[1]} \\times 10^{${Number(m[2])}}`;
  return raw;
}

const PREC: Record<string, number> = { "||": 1, "&&": 2, "<": 3, ">": 3, "<=": 3, ">=": 3, "==": 3, "!=": 3, "+": 4, "-": 4, "*": 5, "/": 5, "%": 5, "^": 7 };

function prec(n: Node): number {
  if (n.k === "bin") return PREC[n.op] ?? 0;
  if (n.k === "un") return 6;
  if (n.k === "cond") return 0;
  return 9;
}

const paren = (s: string) => `\\left(${s}\\right)`;

/** `names`: how to draw a variable, where its name does not say (`dv` → \Delta v). */
export function toTex(root: Node, names: Record<string, string> = {}): string {
  const tex = (node: Node): string => {
    switch (node.k) {
      case "num":
        return numToTex(node.raw);
      case "var":
        return names[node.name] ?? nameToTex(node.name);
      case "un": {
        const inner = tex(node.a);
        const wrapped = prec(node.a) <= 4 ? paren(inner) : inner;
        return node.op === "!" ? `\\lnot ${wrapped}` : `${node.op}${wrapped}`;
      }
      case "bin": {
        const { op, a, b } = node;
        if (op === "/") return `\\frac{${tex(a)}}{${tex(b)}}`;
        if (op === "^") {
          const base = a.k === "num" || a.k === "var" ? tex(a) : paren(tex(a));
          return `${base}^{${tex(b)}}`;
        }
        const pa = prec(node);
        let left = tex(a);
        let right = tex(b);
        if (prec(a) < pa) left = paren(left);
        if (prec(b) < pa || (prec(b) === pa && (op === "-" || op === "%"))) right = paren(right);
        if (op === "*") {
          // A number on the right needs a visible operator; otherwise juxtapose.
          if (/^[\d.-]/.test(right)) return `${left} \\cdot ${right}`;
          return `${left}\\,${right}`;
        }
        const sym: Record<string, string> = {
          "+": "+", "-": "-", "%": "\\bmod", "<": "<", ">": ">", "<=": "\\le", ">=": "\\ge",
          "==": "=", "!=": "\\ne", "&&": "\\land", "||": "\\lor",
        };
        return `${left} ${sym[op] ?? op} ${right}`;
      }
      case "call": {
        const args = node.args.map(tex);
        switch (node.fn) {
          case "sqrt": return `\\sqrt{${args[0]}}`;
          case "cbrt": return `\\sqrt[3]{${args[0]}}`;
          case "abs": return `\\left|${args[0]}\\right|`;
          case "exp": return `e^{${args[0]}}`;
          case "ln":
          case "log": return `\\ln${paren(args[0]!)}`;
          case "log10": return `\\log_{10}${paren(args[0]!)}`;
          case "log2": return `\\log_{2}${paren(args[0]!)}`;
          case "sin": case "cos": case "tan": case "sinh": case "cosh": case "tanh":
            return `\\${node.fn}${paren(args[0]!)}`;
          case "asin": case "arcsin": return `\\arcsin${paren(args[0]!)}`;
          case "acos": case "arccos": return `\\arccos${paren(args[0]!)}`;
          case "atan": case "arctan": return `\\arctan${paren(args[0]!)}`;
          case "pow": return `${paren(args[0]!)}^{${args[1]}}`;
          default: return `\\operatorname{${node.fn}}${paren(args.join(", "))}`;
        }
      }
      case "cond":
        return `\\begin{cases}${tex(node.a)} & ${tex(node.c)}\\\\ ${tex(node.b)} & \\text{otherwise}\\end{cases}`;
    }
  };
  return tex(root);
}
