// Try a lesson's problems the way a learner would, many times over.
//
//   bun docs/practice/tools/try.ts <lesson> [spec.ts] [--n 800] [--only id,id]
//
// For every problem (each step of a `steps` problem is "id/1", "id/2", …) and every ```formula block it prints
//   - the spread of the answer, and how often it is negative or zero
//   - "3 figures": how often the exact answer, rounded to three figures, is accepted
//   - for a formula, whether each `catch` is marked wrong and gets its own reply (not that of an earlier one)
//   - text that was not filled in (`{{`, NaN, undefined)
// With a spec it also runs YOUR solutions. The spec solves each problem afresh, from the numbers in the prompt:
//
//   import type { Spec } from "<repo>/docs/practice/tools/try.ts";
//   export default {
//     "years-left": {
//       good: (s, r) => (s.ve * r(Math.log(s.m0 / (s.m0 - s.mp)), 4) - 11) / s.yr,   // r(x, n) rounds to n figures
//       bad: { "forgot the retirement burn": (s) => s.ve * Math.log(s.m0 / (s.m0 - s.mp)) / s.yr },
//     },
//   } satisfies Spec;
//
// `s` holds the problem's params, cases and derived. Use only what the prompt prints, never the derived answer.
import { resolve } from "node:path";
type S = Record<string, any>;
type F = (s: S, r: (x: number, n?: number) => number) => number | string;
export type Spec = Record<string, { good?: F; bad?: Record<string, F> }>;

if (import.meta.main) {
  const root = resolve(import.meta.dir, "../../..");
  const { buildContent } = await import(`${root}/src/build/pipeline.ts`);
  const { instantiate, check, checkExpression } = await import(`${root}/src/core/problem.ts`);
  const argv = process.argv.slice(2);
  const opt = (k: string, d: string) => { const i = argv.indexOf(`--${k}`); return i < 0 ? d : argv.splice(i, 2)[1]!; };
  const N = Number(opt("n", "800"));
  const only = opt("only", "").split(",").filter(Boolean);
  const [id, specFile] = argv;
  const { lessons, diag } = buildContent(root, new Set([id!]));
  const lesson = lessons.find((l: any) => l.id === id);
  if (!lesson) { console.error(`no lesson "${id}", or it does not build: bun run check --lesson ${id}`); process.exit(2); }
  const spec: Spec = specFile ? (await import(resolve(specFile))).default : {};
  const r = (x: number, n = 3) => (Number.isFinite(x) ? Number(x.toPrecision(n)) : x);
  const pct = (a: number) => `${((100 * a) / N).toFixed(a === N || a === 0 ? 0 : 1)}%`;
  const num = (x: number) => (Number.isFinite(x) ? String(Number(x.toPrecision(4))) : String(x));
  let trouble = 0;
  const bad = (m: string) => { trouble++; console.log(`    ✗ ${m}`); };
  const catches = (x: any) => {
    for (const c of x.catches ?? []) {
      const got = checkExpression(c.expr, x);
      if (got.ok) bad(`catch \`${c.expr}\` is accepted as right`);
      else if (got.feedback !== c.say) bad(`catch \`${c.expr}\` gets another reply: ${got.feedback}`);
    }
  };

  const seen = new Set<string>();
  for (const tpl of lesson.problems) {
    if (only.length && !only.includes(tpl.id)) continue;
    const inst = Array.from({ length: N }, (_, i) => instantiate(tpl, id!, i * 7919 + 13));
    const parts: { key: string; at: (q: any) => any }[] = tpl.steps
      ? tpl.steps.map((_: any, k: number) => ({ key: `${tpl.id}/${k + 1}`, at: (q: any) => q.steps[k] }))
      : [{ key: tpl.id, at: (q: any) => q }];
    const inPractice = (lesson.practice ?? []).indexOf(tpl.id);
    console.log(`\n${tpl.id}  (${tpl.type}, level ${tpl.level}${tpl.quick ? ", quick" : ""}${inPractice >= 0 ? `, practice ${inPractice + 1}` : ""})`);
    const unfilled = inst.find((q) => /\{\{|\bNaN\b|\bundefined\b|\bInfinity\b/.test(JSON.stringify({ ...q, scope: 0 })));
    if (unfilled) bad(`text not filled in: ${/.{0,50}(\{\{|\bNaN\b|\bundefined\b|\bInfinity\b).{0,30}/.exec(JSON.stringify({ ...unfilled, scope: 0 }))?.[0]}`);
    for (const { key, at } of parts) {
      const x0 = at(inst[0]);
      if (x0.type === "self") { console.log(`  ${key}: self-graded`); continue; }
      if (x0.type === "expression") { console.log(`  ${key}: ${x0.expr}   ${(x0.catches ?? []).length} catch(es)`); catches(x0); }
      else {
        const v = inst.map((q) => at(q).value as number).sort((a, b) => a - b);
        const neg = v.filter((x) => x < 0).length, zero = v.filter((x) => x === 0).length;
        const ok3 = inst.filter((q) => check(String(r(at(q).value)), at(q)).ok).length;
        const tol = x0.abs !== undefined ? `±${x0.abs}` : `${100 * (x0.tol ?? x0.tolerance ?? 0.02)}%`;
        console.log(`  ${key}: ${num(v[0]!)} … ${num(v[N >> 1]!)} … ${num(v[N - 1]!)} ${x0.unit ?? ""}  (${tol}; negative ${pct(neg)}, zero ${pct(zero)}; 3 figures accepted ${pct(ok3)})`);
        if (ok3 < N) bad("the right answer, rounded to three figures, is sometimes refused: widen the tolerance");
      }
      const mine = spec[key];
      if (mine) seen.add(key);
      if (mine?.good) {
        const miss = inst.filter((q) => !check(String(mine.good!(q.scope, r)), at(q)).ok);
        console.log(`    your solution: accepted ${pct(N - miss.length)}`);
        if (miss.length) { const q = miss[0]; bad(`refused, for example with ${JSON.stringify(q.scope)}: yours ${mine.good(q.scope, r)}, the problem's ${at(q).value ?? at(q).expr}`); }
      }
      for (const [name, f] of Object.entries(mine?.bad ?? {})) {
        const hit = inst.filter((q) => check(String(f(q.scope, r)), at(q)).ok).length;
        console.log(`    wrong way "${name}": accepted ${pct(hit)}${hit > N / 20 ? "   ← too often" : ""}`);
      }
      if (specFile && !mine && (inPractice >= 0)) console.log("    (no solution of yours in the spec)");
    }
  }
  for (const k of Object.keys(spec)) if (!seen.has(k)) bad(`the spec names "${k}", which was not tried`);

  let stops = 0;
  const walk = (n: any): void => {
    if (Array.isArray(n)) return n.forEach(walk);
    if (!n || typeof n !== "object") return;
    if (n.t === "think" && n.ask) {
      stops++;
      console.log(`\n"Work it out" ${stops}: ${n.ask.lhs ?? "?"} = ${n.ask.answer}   ${(n.ask.catches ?? []).length} catch(es)`);
      catches({ ...n.ask, expr: n.ask.answer, exprVars: n.ask.vars, seed: 1 });
    }
    Object.values(n).forEach(walk);
  };
  walk(lesson.sections);
  const errs = diag.items.filter((d: any) => d.file === lesson.file && d.level === "error").length;
  console.log(`\n${id}: ${lesson.problems.length} problems, ${stops} "work it out" stops, practice of ${(lesson.practice ?? []).length}, ${trouble} thing(s) to fix${errs ? `, ${errs} build error(s)` : ""}`);
}
