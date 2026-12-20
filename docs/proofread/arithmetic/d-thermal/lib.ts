// Shared helpers for the arith-d checks: enumerate every variant of a problem and
// recompute each printed step from the numbers as printed.
export const root = process.cwd();
const { interpolate } = await import(`${root}/src/core/problem.ts`);
const { evalExpr } = await import(`${root}/src/core/expr.ts`);
const { roundSig, formatNumber } = await import(`${root}/src/core/format.ts`);
export { interpolate, evalExpr, roundSig, formatNumber };

export const SIGMA = 5.670374419e-8;

export async function loadLesson(id: string) {
  return JSON.parse(await Bun.file(`${root}/public/content/lessons/${id}.json`).text());
}

// Same enumeration as scan/arith2.ts
export const values = (spec: any): (number | string)[] => {
  if (typeof spec === "number" || typeof spec === "string") return [spec];
  if ("value" in spec) return [spec.value];
  if ("choice" in spec) return spec.choice;
  if ("int" in spec) { const o = []; for (let i = spec.int[0]; i <= spec.int[1]; i++) o.push(i); return o; }
  if ("log" in spec) { const s = new Set<number>(); const [a, b] = spec.log; for (let k = 0; k <= 4000; k++) s.add(roundSig(Math.exp(Math.log(a) + (Math.log(b) - Math.log(a)) * k / 4000), spec.sig ?? 2)); return [...s]; }
  const [a, b] = spec.range; if (spec.step) { const n = Math.round((b - a) / spec.step); const o = []; for (let i = 0; i <= n; i++) o.push(Number((a + i * spec.step).toPrecision(12))); return o; }
  const o = []; for (let k = 0; k <= 200; k++) o.push(roundSig(a + (b - a) * k / 200, 3)); return o;
};

export function* variants(tpl: any, extraDerived: [string, string][] = []): Generator<Record<string, any>> {
  const cases = tpl.cases?.length ? tpl.cases : [{}];
  const names = Object.keys(tpl.params ?? {});
  const lists = names.map((n) => values(tpl.params[n]));
  function* rec(i: number, scope: any): Generator<Record<string, any>> {
    if (i < names.length) { for (const v of lists[i]) yield* rec(i + 1, { ...scope, [names[i]]: v }); return; }
    const s = { ...scope };
    for (const [name, expr] of [...(tpl.derived ?? []), ...extraDerived]) { const v = evalExpr(expr, s); if (!Number.isFinite(v)) return; s[name] = v; }
    if (!(tpl.require ?? []).every((r: string) => evalExpr(r, s))) return;
    yield s;
  }
  for (const c of cases) yield* rec(0, { ...c });
}

// Flatten an AST fragment to one string; math nodes are wrapped in $...$
export function flat(x: any): string {
  if (Array.isArray(x)) return x.map(flat).join("");
  if (x && typeof x === "object") {
    if (x.t === "text") return x.v;
    if (x.t === "math") return `$${x.v}$`;
    if (x.t === "code") return x.v;
    let s = "";
    for (const [k, v] of Object.entries(x)) if (k !== "t") s += flat(v);
    return x.t === "p" || x.t === "li" ? s + "\n" : s;
  }
  return "";
}

export function render(tpl: any, scope: any) {
  return {
    prompts: tpl.prompts.map((p: any) => flat(interpolate(p, scope))),
    hints: (tpl.hints ?? []).map((h: any) => flat(interpolate(h, scope))),
    solution: flat(interpolate(tpl.solution, scope)),
  };
}

const clean = (s: string) => s.replace(/\{,\}/g, "").replace(/,/g, "").replace(/\s+/g, "").replace(/−/g, "-");
const NUMRX = /^(-?[\d.]+)(?:\\times10\^\{?(-?\d+)\}?)?$/;
export function num(s: string): number {
  const m = NUMRX.exec(clean(s));
  if (!m) throw new Error(`cannot parse printed number "${s}"`);
  return Number(m[1]) * (m[2] ? 10 ** Number(m[2]) : 1);
}

export interface Printed { s: string; v: number; u: number; true: number }

/** What `{{name:spec}}` prints inside math, the value a reader takes from it, and the size of its last printed digit. */
export function printed(x: number, spec?: string): Printed {
  const s = formatNumber(x, spec, { math: true });
  const m = NUMRX.exec(clean(s));
  if (!m) throw new Error(`cannot parse "${s}"`);
  const mant = m[1].replace(/^-/, "");
  const e = m[2] ? Number(m[2]) : 0;
  let u: number;
  if (mant.includes(".")) u = 10 ** (-mant.split(".")[1].length + e);
  else if (m[2]) u = 10 ** e;
  else {
    // integer print: the last printed digit is the units digit unless a sig-fig spec rounded it away
    const sig = spec && /^\d+$/.test(spec) ? Number(spec) : spec ? null : Number.isInteger(x) && Math.abs(x) < 1e7 ? null : 4;
    if (sig) { const digits = mant.length; u = digits > sig ? 10 ** (digits - sig) : 1; } else u = 1;
  }
  return { s, v: Number(m[1]) * 10 ** e, u, true: x };
}

export function lit(s: string): Printed { // a literal written in the text
  const m = NUMRX.exec(clean(s))!;
  const mant = m[1].replace(/^-/, ""); const e = m[2] ? Number(m[2]) : 0;
  const u = mant.includes(".") ? 10 ** (-mant.split(".")[1].length + e) : 10 ** e;
  return { s, v: Number(m[1]) * 10 ** e, u, true: Number(m[1]) * 10 ** e };
}

/** Is the printed result what the shown operands give, to the printed precision? */
export function holds(computed: number, res: Printed): boolean {
  return Math.abs(computed - res.v) <= 0.5 * res.u * (1 + 1e-9) + 1e-12 * Math.abs(res.v);
}

/** Does this printed number appear in the rendered text as a whole number (not as part of a longer one)? */
export function appears(text: string, s: string): boolean {
  let from = 0;
  while (true) {
    const i = text.indexOf(s, from);
    if (i < 0) return false;
    const before = text[i - 1] ?? " ", after = text[i + s.length] ?? " ";
    const afterStr = text.slice(i + s.length, i + s.length + 12);
    const glued = /[\d.]/.test(before) || /\d/.test(after) || (after === "." && /\d/.test(text[i + s.length + 1] ?? "")) || /^\{,\}\d/.test(afterStr) || (text.slice(Math.max(0, i - 3), i) === "{,}");
    if (!glued) return true;
    from = i + 1;
  }
}

export class Tally {
  fails = new Map<string, { n: number; ex: string }>();
  missing = new Map<string, { n: number; ex: string }>();
  combos = 0;
  step(label: string, computed: number, res: Printed, show: string) {
    if (!holds(computed, res)) {
      const h = this.fails.get(label) ?? { n: 0, ex: `${show} = ${res.s}   [from shown: ${+computed.toPrecision(9)}]` };
      h.n++; this.fails.set(label, h);
    }
  }
  need(text: string, what: string, p: Printed | string) {
    const s = typeof p === "string" ? p : p.s;
    if (!appears(text, s)) {
      const h = this.missing.get(what) ?? { n: 0, ex: s };
      h.n++; this.missing.set(what, h);
    }
  }
  report(id: string, quiet = false) {
    const lines: string[] = [];
    for (const [k, h] of this.missing) lines.push(`  NOT IN TEXT ${k}: ${h.n}/${this.combos}  e.g. "${h.ex}"`);
    for (const [k, h] of this.fails) lines.push(`  ${k}: ${h.n}/${this.combos}  e.g. ${h.ex}`);
    if (lines.length) console.log(`${id}:\n${lines.join("\n")}`);
    else if (!quiet) console.log(`${id}: ok (${this.combos} combos)`);
    return lines.length;
  }
}
