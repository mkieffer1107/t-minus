// helper for ad-hoc "what would be printed" checks:  import { scopes, shown, fmt } from "./enum.ts"
const root = process.cwd();
const { evalExpr } = await import(`${root}/src/core/expr.ts`);
const { roundSig, formatNumber } = await import(`${root}/src/core/format.ts`);
export { evalExpr, roundSig, formatNumber };
const values = (spec: any, fine = false): (number | string)[] => {
  if (typeof spec !== "object" || spec === null) return [spec];
  if ("value" in spec) return [spec.value];
  if ("choice" in spec) return spec.choice;
  if ("int" in spec) { const o = []; for (let i = spec.int[0]; i <= spec.int[1]; i++) o.push(i); return o; }
  if ("log" in spec) { const s = new Set<number>(); const [a, b] = spec.log; for (let k = 0; k <= 4000; k++) s.add(roundSig(Math.exp(Math.log(a) + (Math.log(b) - Math.log(a)) * k / 4000), spec.sig ?? 2)); return [...s]; }
  const [a, b] = spec.range;
  if (spec.step) { const n = Math.round((b - a) / spec.step); const o = []; for (let i = 0; i <= n; i++) o.push(Number((a + i * spec.step).toPrecision(12))); return o; }
  const K = fine ? 2000 : 200; const s = new Set<number>(); for (let k = 0; k <= K; k++) s.add(roundSig(a + (b - a) * k / K, 3)); return [...s];
};
/** every parameter combination of a problem, with derived values, that passes `require` */
export async function scopes(lessonId: string, problemId: string, extraDerived: [string, string][] = [], fine = false): Promise<Record<string, any>[]> {
  const lesson = JSON.parse(await Bun.file(`${root}/public/content/lessons/${lessonId}.json`).text());
  const tpl = lesson.problems.find((p: any) => p.id === problemId);
  if (!tpl) throw new Error(`no problem ${problemId} in ${lessonId}`);
  const cases = tpl.cases?.length ? tpl.cases : [{}];
  const names = Object.keys(tpl.params ?? {});
  const lists = names.map((n) => values(tpl.params[n], fine));
  const out: Record<string, any>[] = [];
  const rec = (i: number, scope: any) => {
    if (i < names.length) { for (const v of lists[i]!) rec(i + 1, { ...scope, [names[i]!]: v }); return; }
    const s = { ...scope };
    for (const [name, expr] of [...(tpl.derived ?? []), ...extraDerived]) { const v = evalExpr(expr, s); if (!Number.isFinite(v)) return; s[name] = v; }
    if (!(tpl.require ?? []).every((r: string) => evalExpr(r, s))) return;
    out.push(s);
  };
  for (const c of cases) rec(0, { ...c });
  return out;
}
/** the text a placeholder prints */
export const fmt = (x: number, spec?: string) => formatNumber(x, spec, { math: true });
/** the number a reader sees for {{x:spec}} */
export const shown = (x: number, spec?: string): number => {
  const s = fmt(x, spec).replace(/\{,\}/g, "").replace(/\s+/g, "");
  const m = /^(-?[\d.]+)(?:\\times10\^\{?(-?\d+)\}?)?$/.exec(s);
  if (!m) return NaN; return Number(m[1]) * (m[2] ? 10 ** Number(m[2]) : 1);
};
/** does `value` (computed from shown numbers) round to what {{x:spec}} prints? */
export const agrees = (value: number, x: number, spec?: string): boolean => {
  const s = fmt(x, spec).replace(/\{,\}/g, "").replace(/\s+/g, "");
  const m = /^(-?[\d.]+)(?:\\times10\^\{?(-?\d+)\}?)?$/.exec(s)!;
  const mant = m[1]!.replace(/^-/, ""); const e = m[2] ? Number(m[2]) : 0;
  let ulp: number;
  if (mant.includes(".")) ulp = 10 ** (-mant.split(".")[1]!.length + e);
  else { const z = /0+$/.exec(mant); ulp = 10 ** ((z && z[0].length < mant.length ? z[0].length : 0) + e); }
  const c = Number(m[1]) * 10 ** e;
  return Math.abs(value - c) <= 0.5 * ulp * (1 + 1e-9) + 1e-12 * Math.max(1, Math.abs(c));
};
/** count how many scopes fail a predicate */
export const count = (ss: Record<string, any>[], ok: (s: Record<string, any>) => boolean) => { let bad = 0; let ex: any = null; for (const s of ss) if (!ok(s)) { bad++; ex ??= s; } return { bad, of: ss.length, ex }; };
