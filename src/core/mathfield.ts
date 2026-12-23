/**
 * The equation field, without its looks: a formula as a small tree with a cursor in it, and what each key does.
 *
 *   /   starts a fraction, taking what stands before the cursor as its top
 *   ^   starts an exponent
 *   (   opens a pair of brackets; ) or → or a space steps out
 *   sqrt, ln, sin, theta, m0 …   turn into their symbols once they are spelled out
 *
 * `serialize` writes the formula in the syntax of expr.ts, so an answer is checked the same way however it was
 * entered; `fromText` goes the other way (pasting). The drawing is in src/app/content/MathField.tsx.
 */
import { FUNCTIONS, parse, type Node } from "./expr";

export type Slot = "a" | "b";
export type Atom =
  | { k: "ch"; v: string }
  | { k: "sym"; v: string }
  /** `open`: an "(" was typed at the start of this slot and swallowed, so the matching ")" leaves the slot. */
  | { k: "frac"; a: Row; b: Row; open?: Slot }
  | { k: "sup"; a: Row; open?: Slot }
  | { k: "par"; a: Row; open?: Slot }
  | { k: "fn"; v: string; a: Row; open?: Slot };
export type Row = Atom[];
type Box = Exclude<Atom, { k: "ch" | "sym" }>;
export interface Step { i: number; s: Slot }
export interface Field { row: Row; path: Step[]; at: number }

export const EMPTY: Field = { row: [], path: [], at: 0 };

const isBox = (a: Atom | undefined): a is Box => !!a && a.k !== "ch" && a.k !== "sym";
export const slotOf = (a: Atom, s: Slot): Row => (a.k === "frac" ? a[s] : (a as { a: Row }).a);
const lastSlot = (a: Box): Slot => (a.k === "frac" ? "b" : "a");
const withSlot = (a: Atom, s: Slot, row: Row): Atom => ({ ...a, [s]: row }) as Atom;

export function rowAt(root: Row, path: Step[]): Row {
  return path.reduce((row, p) => slotOf(row[p.i]!, p.s), root);
}
function setRow(root: Row, path: Step[], row: Row): Row {
  if (!path.length) return row;
  const [p, ...rest] = path as [Step, ...Step[]];
  const atom = root[p.i]!;
  return root.map((x, i) => (i === p.i ? withSlot(atom, p.s, setRow(slotOf(atom, p.s), rest, row)) : x));
}
const here = (f: Field) => rowAt(f.row, f.path);
/** Replace the atoms from..to of the cursor's row, and put the cursor after the new ones. */
function splice(f: Field, from: number, to: number, atoms: Atom[]): Field {
  const row = here(f);
  return { row: setRow(f.row, f.path, [...row.slice(0, from), ...atoms, ...row.slice(to)]), path: f.path, at: from + atoms.length };
}
const enter = (f: Field, i: number, s: Slot, end = false): Field => {
  const path = [...f.path, { i, s }];
  return { row: f.row, path, at: end ? rowAt(f.row, path).length : 0 };
};
const insert = (f: Field, atom: Atom): Field => splice(f, f.at, f.at, [atom]);
/** Insert an atom with a slot, and go into it. */
const insertBox = (f: Field, atom: Box): Field => enter(insert(f, atom), f.at, "a");
const leave = (f: Field, depth = f.path.length - 1): Field => ({ row: f.row, path: f.path.slice(0, depth), at: f.path[depth]!.i + 1 });

/** The atom whose slot the cursor is in. */
function parent(f: Field): Box | null {
  const p = f.path[f.path.length - 1];
  return p ? (rowAt(f.row, f.path.slice(0, -1))[p.i] as Box) : null;
}

// ───────────────────────────── spelling out symbols ─────────────────────────────

const plain = (s: string) => s.replace(/_/g, "");
const WORD = /^[A-Za-z0-9_]$/;

/** The symbols of this problem, and the constants a learner may use, under their names without underscores. */
function wordAtoms(names: readonly string[]): Map<string, Atom> {
  const out = new Map<string, Atom>();
  for (const v of ["pi", "e"]) out.set(v, { k: "sym", v });
  for (const v of names) out.set(plain(v), { k: "sym", v });
  for (const [v, f] of Object.entries(FUNCTIONS)) {
    // "a cos(x)" where a is a symbol of the problem: not acos. (arccos still says it.)
    if (f.max === 1 && !out.has(v) && !(/^a(sin|cos|tan)/.test(v) && out.has("a"))) out.set(v, { k: "fn", v, a: [] });
  }
  return out;
}

/** The letters and digits just before the cursor may now spell a symbol or a function: the longest one wins. */
function combine(f: Field, names: readonly string[]): Field {
  const row = here(f);
  const words = wordAtoms(names);
  let text = "";
  let best: { from: number; atom: Atom } | null = null;
  for (let i = f.at - 1; i >= 0; i--) {
    const a = row[i]!;
    if (a.k === "sym") text = plain(a.v) + text;
    else if (a.k === "ch" && WORD.test(a.v)) text = plain(a.v) + text;
    else break;
    const atom = words.get(text);
    if (atom && !(a.k === "ch" && a.v === "_")) best = { from: i, atom };
  }
  if (!best) return f;
  if (best.atom.k !== "fn") return splice(f, best.from, f.at, [best.atom]);
  if (best.atom.v === "exp") {
    const g = splice(f, best.from, f.at, [{ k: "sym", v: "e" }]);
    return insertBox(g, { k: "sup", a: [] });
  }
  return enter(splice(f, best.from, f.at, [best.atom]), best.from, "a");
}

// ───────────────────────────── keys ─────────────────────────────

const OPS: Record<string, string> = { "+": "+", "-": "-", "−": "-", "–": "-", "*": "*", "×": "*", "·": "*", "=": "=", ",": "," };

/** What typing one character does. */
export function typeChar(f: Field, c: string, names: readonly string[]): Field {
  const row = here(f);
  const up = parent(f);
  if (c === " ") return f.path.length && row.length ? leave(f) : f;
  if (c === "/" || c === "÷") {
    let from = f.at;
    while (from > 0 && !(row[from - 1]!.k === "ch" && "+-*=,".includes((row[from - 1] as { v: string }).v))) from--;
    let top = row.slice(from, f.at);
    if (top.length === 1 && top[0]!.k === "par") top = top[0]!.a;
    const g = splice(f, from, f.at, [{ k: "frac", a: top, b: [] }]);
    return enter(g, from, top.length ? "b" : "a");
  }
  if (c === "^") {
    if (row[f.at - 1]?.k === "sup") return enter(f, f.at - 1, "a", true);
    return insertBox(f, { k: "sup", a: [] });
  }
  if (c === "(") {
    // "ln(", "e^(" and "/(" : the slot is already a pair of brackets.
    const p = f.path[f.path.length - 1];
    if (up?.k === "fn" && up.v === "log" && !up.open && serialize(row).text === "10") {
      // "log" had turned into its symbol before the "10" of log10( came.
      const outer = f.path.slice(0, -1);
      const as: Atom = { k: "fn", v: "log10", a: [], open: "a" };
      return { row: setRow(f.row, outer, rowAt(f.row, outer).map((a, i) => (i === p!.i ? as : a))), path: f.path, at: 0 };
    }
    if (up && p && !row.length && up.k !== "par" && up.open !== p.s) {
      const outer = f.path.slice(0, -1);
      const r = rowAt(f.row, outer);
      return { ...f, row: setRow(f.row, outer, r.map((a, i) => (i === p.i ? ({ ...a, open: p.s } as Atom) : a))) };
    }
    return insertBox(f, { k: "par", a: [] });
  }
  if (c === ")") {
    for (let d = f.path.length - 1; d >= 0; d--) {
      const p = f.path[d]!;
      const a = rowAt(f.row, f.path.slice(0, d))[p.i] as Box;
      if (a.k === "par" || a.k === "fn" || a.open === p.s) return leave(f, d);
    }
    return f;
  }
  if (OPS[c]) return insert(f, { k: "ch", v: OPS[c]! });
  if (c === "π") return insert(f, { k: "sym", v: "pi" });
  if (c === "√") return insertBox(f, { k: "fn", v: "sqrt", a: [] });
  if (c === "²" || c === "³") return insert(f, { k: "sup", a: [{ k: "ch", v: c === "²" ? "2" : "3" }] });
  if (c === "." || WORD.test(c)) {
    // "sin" then "h": the function had a longer name.
    if (up?.k === "fn" && !up.a.length && !up.open && (FUNCTIONS[up.v + c]?.max ?? 0) === 1) {
      const p = f.path[f.path.length - 1]!;
      const outer = f.path.slice(0, -1);
      return { ...f, row: setRow(f.row, outer, rowAt(f.row, outer).map((a, i) => (i === p.i ? ({ ...up, v: up.v + c } as Atom) : a))) };
    }
    const g = insert(f, { k: "ch", v: c });
    return c === "." ? g : combine(g, names);
  }
  return f;
}

/** Put in a symbol, as its key does. */
export const typeSymbol = (f: Field, v: string): Field => insert(f, { k: "sym", v });
/** Put in a function and go to its argument (`exp` as a power of e). */
export function typeFunction(f: Field, v: string): Field {
  if (v === "exp") return insertBox(typeSymbol(f, "e"), { k: "sup", a: [] });
  return insertBox(f, { k: "fn", v, a: [] });
}

export type Move = "left" | "right" | "up" | "down" | "home" | "end" | "backspace" | "delete" | "clear";

export function move(f: Field, m: Move): Field {
  const row = here(f);
  const p = f.path[f.path.length - 1];
  switch (m) {
    case "clear": return EMPTY;
    case "home": return { row: f.row, path: [], at: 0 };
    case "end": return { row: f.row, path: [], at: f.row.length };
    case "left": {
      const a = row[f.at - 1];
      if (isBox(a)) return enter(f, f.at - 1, lastSlot(a), true);
      if (f.at > 0) return { ...f, at: f.at - 1 };
      if (!p) return f;
      const out: Field = { row: f.row, path: f.path.slice(0, -1), at: p.i };
      return p.s === "b" ? enter(out, p.i, "a", true) : out;
    }
    case "right": {
      const a = row[f.at];
      if (isBox(a)) return enter(f, f.at, "a");
      if (f.at < row.length) return { ...f, at: f.at + 1 };
      if (!p) return f;
      if (parent(f)?.k === "frac" && p.s === "a") return enter({ row: f.row, path: f.path.slice(0, -1), at: 0 }, p.i, "b");
      return leave(f);
    }
    case "up":
    case "down": {
      for (let d = f.path.length - 1; d >= 0; d--) {
        const q = f.path[d]!;
        const outer = f.path.slice(0, d);
        if (rowAt(f.row, outer)[q.i]!.k === "frac" && q.s === (m === "up" ? "b" : "a")) {
          return enter({ row: f.row, path: outer, at: 0 }, q.i, m === "up" ? "a" : "b", true);
        }
      }
      return f;
    }
    case "backspace": {
      const a = row[f.at - 1];
      if (isBox(a)) {
        const empty = !a.a.length && !(a.k === "frac" && a.b.length);
        return empty ? splice(f, f.at - 1, f.at, []) : enter(f, f.at - 1, lastSlot(a), true);
      }
      if (f.at > 0) return splice(f, f.at - 1, f.at, []);
      if (!p) return f;
      // At the start of a slot: take the fraction, power or bracket away and keep what was in it.
      const box = parent(f)!;
      const outer: Field = { row: f.row, path: f.path.slice(0, -1), at: p.i };
      const g = splice(outer, p.i, p.i + 1, box.k === "frac" ? [...box.a, ...box.b] : box.a);
      return { ...g, at: p.i + (p.s === "b" ? (box as { a: Row }).a.length : 0) };
    }
    case "delete": {
      const a = row[f.at];
      if (!a) return f;
      return isBox(a) ? enter(f, f.at, "a") : { ...splice(f, f.at, f.at + 1, []), at: f.at };
    }
  }
}

// ───────────────────────────── to and from text ─────────────────────────────

/** The formula in the syntax of expr.ts, and whether a box in it is still empty. */
export function serialize(row: Row): { text: string; gap: boolean } {
  let gap = false;
  const inner = (r: Row): string => {
    if (!r.length) gap = true;
    return write(r);
  };
  const write = (r: Row): string => {
    let out = "";
    /** What the text ends in: nothing or an operator, a run of digits, a run of letters, or a finished value. */
    let end: "op" | "num" | "word" | "value" = "op";
    const value = (s: string, as: typeof end = "value") => {
      out += (end === "op" ? "" : "*") + s;
      end = as;
    };
    r.forEach((a, i) => {
      if (a.k === "ch") {
        if (/[0-9.]/.test(a.v)) {
          if (end === "num" || end === "word") out += a.v;
          else value(a.v, "num");
        } else if (a.v === ",") out += ",";
        else if (WORD.test(a.v)) {
          if (end === "word") out += a.v;
          else value(a.v, "word");
        } else {
          out += a.v;
          end = "op";
        }
      } else if (a.k === "sym") {
        // 3.2e6, typed as such, is a number and not 3.2 times e times 6.
        const next = r.slice(i + 1, i + 3).map((x) => (x.k === "ch" ? x.v : " ")).join("");
        if (a.v === "e" && end === "num" && /^(\d|[+-]\d)/.test(next)) out += "e";
        else value(a.v);
      } else if (a.k === "sup") {
        if (end === "op") gap = true;
        out += `^(${inner(a.a)})`;
        end = "value";
      } else if (a.k === "frac") value(`((${inner(a.a)})/(${inner(a.b)}))`);
      else if (a.k === "par") value(`(${inner(a.a)})`);
      else value(`${a.v}(${inner(a.a)})`);
    });
    return out;
  };
  return { text: write(row), gap };
}

const chars = (s: string): Row => [...s].map((v) => ({ k: "ch", v }));

function fromNode(n: Node): Row {
  const low = (x: Node) => x.k === "un" || (x.k === "bin" && (x.op === "+" || x.op === "-"));
  const wrap = (x: Node, yes: boolean): Row => (yes ? [{ k: "par", a: fromNode(x) }] : fromNode(x));
  switch (n.k) {
    case "num": {
      const m = /^(.*?)[eE]\+?(-?\d+)$/.exec(n.raw);
      return m ? [...chars(m[1]!), { k: "ch", v: "*" }, ...chars("10"), { k: "sup", a: chars(m[2]!) }] : chars(n.raw);
    }
    case "var": return [{ k: "sym", v: n.name }];
    case "un": return [{ k: "ch", v: n.op }, ...wrap(n.a, low(n.a))];
    case "bin":
      if (n.op === "/") return [{ k: "frac", a: fromNode(n.a), b: fromNode(n.b) }];
      if (n.op === "^") return [...wrap(n.a, n.a.k === "un" || n.a.k === "bin" || (n.a.k === "num" && /e/i.test(n.a.raw))), { k: "sup", a: fromNode(n.b) }];
      if (n.op === "*") return [...wrap(n.a, low(n.a)), { k: "ch", v: "*" }, ...wrap(n.b, low(n.b))];
      if (n.op === "+" || n.op === "-") return [...fromNode(n.a), { k: "ch", v: n.op }, ...wrap(n.b, low(n.b))];
      break;
    case "call":
      if (n.fn === "exp") return [{ k: "sym", v: "e" }, { k: "sup", a: fromNode(n.args[0]!) }];
      if (n.fn === "pow") return fromNode({ k: "bin", op: "^", a: n.args[0]!, b: n.args[1]! });
      if (n.args.length === 1) return [{ k: "fn", v: n.fn, a: fromNode(n.args[0]!) }];
  }
  throw new Error("not a formula the field can show");
}

/** A formula written out as text ("m0*exp(-dv/ve)"), as a field; null if it cannot be read. */
export function fromText(text: string): Field | null {
  try {
    const row = fromNode(parse(text, { implicit: true }));
    return { row, path: [], at: row.length };
  } catch {
    return null;
  }
}
