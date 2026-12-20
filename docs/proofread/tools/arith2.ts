// Exhaustive: enumerate every parameter combination of each problem, render prompt/hints/solution, check displayed arithmetic.
// usage: bun arith2.ts <lesson> [problemId...]
const root = process.cwd();
const { interpolate } = await import(`${root}/src/core/problem.ts`);
const { evalExpr } = await import(`${root}/src/core/expr.ts`);
const { roundSig } = await import(`${root}/src/core/format.ts`);
const [lessonId, ...only] = process.argv.slice(2);
const lesson = JSON.parse(await Bun.file(`${root}/public/content/lessons/${lessonId}.json`).text());
const N = String.raw`-?\d+(?:\{,\}\d{3})*(?:\.\d+)?(?:\s*\\times\s*10\^\{?-?\d+\}?)?`;
const tail = String.raw`(?![\d.]|\s*\\times\s*10|\s*\^|\s*[-+]\s*[\d{])`;
const pats: [RegExp, (n: number[]) => number][] = [
  [new RegExp(String.raw`(?<![\d.}^_{])(${N})\s*\\times\s*(${N})\s*=\s*(${N})${tail}`, "g"), ([a, b]) => a * b],
  [new RegExp(String.raw`(?<![\d.}^_{])(${N})\s*\\cdot\s*(${N})\s*=\s*(${N})${tail}`, "g"), ([a, b]) => a * b],
  [new RegExp(String.raw`(?<![\d.}^_{])(${N})\s*\+\s*(${N})\s*=\s*(${N})${tail}`, "g"), ([a, b]) => a + b],
  [new RegExp(String.raw`(?<![\d.}^_{\\a-z])(${N})\s*-\s*(${N})\s*=\s*(${N})${tail}`, "g"), ([a, b]) => a - b],
  [new RegExp(String.raw`\\frac\{\s*(${N})\s*\}\{\s*(${N})\s*\}\s*=\s*(${N})${tail}`, "g"), ([a, b]) => a / b],
  [new RegExp(String.raw`\\frac\{\s*(${N})\s*\}\{\s*(${N})\s*\\times\s*(${N})\s*\}\s*=\s*(${N})${tail}`, "g"), ([a, b, c]) => a / (b * c)],
  [new RegExp(String.raw`\\frac\{\s*(${N})\s*\\times\s*(${N})\s*\}\{\s*(${N})\s*\}\s*=\s*(${N})${tail}`, "g"), ([a, b, c]) => (a * b) / c],
];
const clean = (s: string) => s.replace(/\{,\}/g, "").replace(/\s+/g, "");
const parse = (s: string) => { const m = /^(-?[\d.]+)(?:\\times10\^\{?(-?\d+)\}?)?$/.exec(clean(s)); return m ? Number(m[1]) * (m[2] ? 10 ** Number(m[2]) : 1) : NaN; };
const ulp = (s: string) => { const m = /^(-?[\d.]+)(?:\\times10\^\{?(-?\d+)\}?)?$/.exec(clean(s))!; const mant = m[1].replace(/^-/, ""); const e = m[2] ? Number(m[2]) : 0; if (mant.includes(".")) return 10 ** (-mant.split(".")[1].length + e); const z = /0+$/.exec(mant); return 10 ** ((z && z[0].length < mant.length ? z[0].length : 0) + e); };
const texts = (x: any, out: string[] = []): string[] => { if (Array.isArray(x)) x.forEach((v) => texts(v, out)); else if (x && typeof x === "object") { if (typeof x.v === "string") out.push(x.v); for (const [k, v] of Object.entries(x)) if (k !== "v") texts(v, out); } return out; };
const values = (spec: any): (number | string)[] => {
  if ("value" in spec) return [spec.value];
  if ("choice" in spec) return spec.choice;
  if ("int" in spec) { const o = []; for (let i = spec.int[0]; i <= spec.int[1]; i++) o.push(i); return o; }
  if ("log" in spec) { const s = new Set<number>(); const [a, b] = spec.log; for (let k = 0; k <= 4000; k++) s.add(roundSig(Math.exp(Math.log(a) + (Math.log(b) - Math.log(a)) * k / 4000), spec.sig ?? 2)); return [...s]; }
  const [a, b] = spec.range; if (spec.step) { const n = Math.round((b - a) / spec.step); const o = []; for (let i = 0; i <= n; i++) o.push(Number((a + i * spec.step).toPrecision(12))); return o; }
  const o = []; for (let k = 0; k <= 200; k++) o.push(roundSig(a + (b - a) * k / 200, 3)); return o;
};
for (const tpl of lesson.problems ?? []) {
  if (only.length && !only.includes(tpl.id)) continue;
  const cases = tpl.cases?.length ? tpl.cases : [{}];
  const names = Object.keys(tpl.params ?? {});
  const lists = names.map((n) => values(tpl.params[n]));
  let combos = 0; const bad = new Map<string, { n: number; ex: string }>();
  const rec = (i: number, scope: any) => {
    if (i < names.length) { for (const v of lists[i]) rec(i + 1, { ...scope, [names[i]]: v }); return; }
    const s = { ...scope };
    for (const [name, expr] of tpl.derived ?? []) { const v = evalExpr(expr, s); if (!Number.isFinite(v)) return; s[name] = v; }
    if (!(tpl.require ?? []).every((r: string) => evalExpr(r, s))) return;
    combos++;
    const all = [...tpl.prompts.map((p: any) => interpolate(p, s)), ...(tpl.hints ?? []).map((h: any) => interpolate(h, s)), interpolate(tpl.solution, s)];
    const seen = new Set<string>();
    for (const t of texts(all)) for (const [rx, f] of pats) for (const m of t.matchAll(rx)) {
      const nums = m.slice(1).map(parse); if (nums.some(Number.isNaN)) continue;
      const c = nums.pop()!; const v = f(nums); const u = ulp(m[m.length - 1]);
      const off = (x: number) => Math.abs(x - c) > 0.5 * u * (1 + 1e-9) + 1e-12;
      let scaled = "";
      if (off(v)) { for (let k = -9; k <= 9; k++) { if (k === 0) continue; const vs = v * 10 ** k; if (Math.abs(vs - c) <= Math.max(0.5 * u * 1.5, Math.abs(c) * 0.01)) { scaled = ` (x1e${k})`; if (!off(vs)) scaled += " ok"; else scaled += " MISMATCH"; break; } } }
      if (scaled.endsWith(" ok")) continue;
      if (off(v)) { const key = m[0].replace(/\d/g, "#"); if (seen.has(key)) continue; seen.add(key); const h = bad.get(key) ?? { n: 0, ex: `${m[0]}   [from shown: ${+v.toPrecision(8)}${scaled}]` }; h.n++; bad.set(key, h); }
    }
  };
  for (const c of cases) rec(0, { ...c });
  if (bad.size) for (const [k, h] of bad) console.log(`${tpl.id}: ${h.n}/${combos}  e.g. ${h.ex}`);
  else console.log(`${tpl.id}: ok (${combos} combos)`);
}
