// bun katexscan.ts [lesson …] — render many variants of every problem and compile each formula as the app would.
// Reports formulas that KaTeX refuses once the numbers are in (e.g. a double superscript), and a few shapes that read wrong.
const root = process.cwd();
const { buildContent } = await import(`${root}/src/build/pipeline.ts`);
const { interpolate } = await import(`${root}/src/core/problem.ts`);
const { evalExpr } = await import(`${root}/src/core/expr.ts`);
const { roundSig } = await import(`${root}/src/core/format.ts`);
const katex = (await import(`${root}/node_modules/katex/dist/katex.mjs`)).default;
const want = process.argv.slice(2);
const LIMIT = Number(process.env.LIMIT ?? 4000);
const r: any = buildContent(root);
let st = 12345; const rnd = () => { st = (st * 1103515245 + 12345) & 0x7fffffff; return st / 0x7fffffff; };
const values = (spec: any): any[] => {
  if (typeof spec !== "object" || spec === null) return [spec];
  if ("value" in spec) return [spec.value];
  if ("choice" in spec) return spec.choice;
  if ("int" in spec) { const o = []; for (let i = spec.int[0]; i <= spec.int[1]; i++) o.push(i); return o; }
  if ("log" in spec) { const s = new Set<number>(); const [a, b] = spec.log; for (let k = 0; k <= 400; k++) s.add(roundSig(Math.exp(Math.log(a) + (Math.log(b) - Math.log(a)) * k / 400), spec.sig ?? 2)); return [...s]; }
  const [a, b] = spec.range;
  if (spec.step) { const n = Math.round((b - a) / spec.step); const o = []; for (let i = 0; i <= n; i++) o.push(Number((a + i * spec.step).toPrecision(12))); return o; }
  const s = new Set<number>(); for (let k = 0; k <= 200; k++) s.add(roundSig(a + (b - a) * k / 200, 3)); return [...s];
};
const cache = new Map<string, string | null>();
const err = (t: string, d: boolean) => { const k = (d ? "D" : "I") + t; let e = cache.get(k); if (e === undefined) { try { katex.renderToString(t, { throwOnError: true, strict: false, displayMode: d }); e = null; } catch (x: any) { e = String(x.message).split("\n")[0]; } if (cache.size > 200000) cache.clear(); cache.set(k, e); } return e; };
type L = { tpl: string; out: string; d: boolean };
const leaves = (t: any, o: any, acc: L[] = []): L[] => { if (Array.isArray(t)) t.forEach((v, i) => leaves(v, o?.[i], acc)); else if (t && typeof t === "object") { if (t.t === "math" && typeof t.v === "string") acc.push({ tpl: t.v, out: o.v, d: !("c" in t) }); else if (t.t !== "code") for (const k of Object.keys(t)) leaves(t[k], o?.[k], acc); } return acc; };
for (const l of r.lessons) {
  if (want.length && !want.includes(l.id)) continue;
  if (process.env.PROGRESS) console.error(l.id);
  for (const tpl of l.problems ?? []) {
    const cases = tpl.cases?.length ? tpl.cases : [{}]; const names = Object.keys(tpl.params ?? {}); const lists = names.map((n) => values(tpl.params[n]));
    const total = cases.length * lists.reduce((n: number, x: any[]) => n * x.length, 1);
    const parts = [...tpl.prompts, ...(tpl.hints ?? []), tpl.solution, ...(tpl.rubric ?? [])].filter(Boolean);
    const bad = new Map<string, { n: number; ex: string; e: string }>(); let combos = 0;
    const one = (scope: any) => {
      const s = { ...scope };
      for (const [name, expr] of tpl.derived ?? []) { let v; try { v = evalExpr(expr, s); } catch { return; } if (!Number.isFinite(v)) return; s[name] = v; }
      if (!(tpl.require ?? []).every((q: string) => evalExpr(q, s))) return;
      combos++; const seen = new Set<string>();
      for (const p of parts) for (const lf of leaves(p, interpolate(p, s))) {
        if (!/\{\{/.test(lf.tpl)) continue;
        let e = err(lf.out, lf.d);
        // shapes that compile and read wrong: a scientific number raised to a power, or divided into without brackets
        if (!e && /10\^\{-?\d+\}\s*\^/.test(lf.out)) e = "power of a bare scientific number";
        if (!e && /\d\s*\/\s*\d+(?:\.\d+)? \\times 10\^\{/.test(lf.out)) e = "slash before a scientific number";
        if (e && !seen.has(lf.tpl + e.slice(0, 40))) { seen.add(lf.tpl + e.slice(0, 40)); const key = lf.tpl + "|" + e.replace(/position \d+.*/, "").slice(0, 60); const h = bad.get(key) ?? { n: 0, ex: lf.out, e }; h.n++; bad.set(key, h); }
      }
    };
    if (total <= LIMIT) { const rec = (i: number, sc: any) => { if (i < names.length) { for (const v of lists[i]!) rec(i + 1, { ...sc, [names[i]!]: v }); return; } one(sc); }; for (const c of cases) rec(0, { ...c }); }
    else for (let k = 0; k < LIMIT; k++) { const sc: any = { ...cases[Math.floor(rnd() * cases.length)] }; names.forEach((n, i) => { sc[n] = lists[i]![Math.floor(rnd() * lists[i]!.length)]; }); one(sc); }
    for (const h of bad.values()) console.log(`${l.id} / ${tpl.id}: ${h.n}/${combos}  ${h.e.slice(0, 120)}\n      ${h.ex.slice(0, 220)}`);
  }
}
console.log("done");
