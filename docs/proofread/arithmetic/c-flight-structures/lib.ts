// Shared helpers for the arith-c checks: build lessons in memory (no race with public/content), enumerate variants.
export const root = process.cwd();
const { interpolate } = await import(`${root}/src/core/problem.ts`);
const { evalExpr } = await import(`${root}/src/core/expr.ts`);
const { roundSig } = await import(`${root}/src/core/format.ts`);
const { buildContent } = await import(`${root}/src/build/pipeline.ts`);

let built: any = null;
export function lessonFromSource(id: string): any {
  if (!built) built = buildContent(root);
  const c = built.contents.get(id);
  if (!c) throw new Error(`no lesson ${id}`);
  return JSON.parse(JSON.stringify(c));
}
export function lessonFile(id: string): string {
  if (!built) built = buildContent(root);
  return built.lessons.find((l: any) => l.id === id)?.file ?? "?";
}

export const values = (spec: any): (number | string)[] => {
  if (spec === null || typeof spec !== "object") return [spec];
  if ("value" in spec) return [spec.value];
  if ("choice" in spec) return spec.choice;
  if ("int" in spec) { const o = []; for (let i = spec.int[0]; i <= spec.int[1]; i++) o.push(i); return o; }
  if ("log" in spec) { const s = new Set<number>(); const [a, b] = spec.log; for (let k = 0; k <= 4000; k++) s.add(roundSig(Math.exp(Math.log(a) + (Math.log(b) - Math.log(a)) * k / 4000), spec.sig ?? 2)); return [...s]; }
  const [a, b] = spec.range; if (spec.step) { const n = Math.round((b - a) / spec.step); const o = []; for (let i = 0; i <= n; i++) o.push(Number((a + i * spec.step).toPrecision(12))); return o; }
  const o = []; for (let k = 0; k <= 200; k++) o.push(roundSig(a + (b - a) * k / 200, 3)); return o;
};

// deterministic rng
function mulberry32(a: number) { return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

/** Call cb(scope) for every valid parameter combination (or a deterministic random sample of `cap` when there are more). Returns {total, used, sampled}. */
export function enumerate(tpl: any, cb: (scope: any) => void, cap = Infinity): { total: number; used: number; sampled: boolean } {
  const cases = tpl.cases?.length ? tpl.cases : [{}];
  const names = Object.keys(tpl.params ?? {});
  const lists = names.map((n) => values(tpl.params[n]));
  const total = cases.length * lists.reduce((n, l) => n * l.length, 1);
  let used = 0;
  const finish = (scope: any) => {
    const s = { ...scope };
    for (const [name, expr] of tpl.derived ?? []) { const v = evalExpr(expr, s); if (!Number.isFinite(v)) return; s[name] = v; }
    if (!(tpl.require ?? []).every((r: string) => evalExpr(r, s))) return;
    used++; cb(s);
  };
  if (total <= cap) {
    const rec = (i: number, scope: any) => { if (i < names.length) { for (const v of lists[i]) rec(i + 1, { ...scope, [names[i]]: v }); return; } finish(scope); };
    for (const c of cases) rec(0, { ...c });
    return { total, used, sampled: false };
  }
  const rnd = mulberry32(12345);
  const seen = new Set<string>();
  let tries = 0;
  while (used < cap && tries < cap * 20) {
    tries++;
    const c = cases[Math.floor(rnd() * cases.length)];
    const scope: any = { ...c }; const key: number[] = [cases.indexOf(c)];
    names.forEach((n, i) => { const k = Math.floor(rnd() * lists[i].length); key.push(k); scope[n] = lists[i][k]; });
    const ks = key.join(","); if (seen.has(ks)) continue; seen.add(ks);
    finish(scope);
  }
  return { total, used, sampled: true };
}

export type Piece = { where: string; kind: "text" | "math"; v: string };
function collect(x: any, where: string, out: Piece[]) {
  if (Array.isArray(x)) x.forEach((v) => collect(v, where, out));
  else if (x && typeof x === "object") {
    if (typeof x.v === "string" && (x.t === "text" || x.t === "math")) out.push({ where, kind: x.t, v: x.v });
    else if (typeof x.v === "string" && x.t !== "code") out.push({ where, kind: "text", v: x.v });
    for (const [k, v] of Object.entries(x)) if (k !== "v") collect(v, where, out);
  }
}
export function render(tpl: any, s: any): Piece[] {
  const out: Piece[] = [];
  tpl.prompts.forEach((p: any, i: number) => collect(interpolate(p, s), `prompt${tpl.prompts.length > 1 ? i + 1 : ""}`, out));
  (tpl.hints ?? []).forEach((h: any, i: number) => collect(interpolate(h, s), `hint${i + 1}`, out));
  collect(interpolate(tpl.solution, s), "solution", out);
  (tpl.rubric ?? []).forEach((r: any, i: number) => collect(interpolate(r, s), `rubric${i + 1}`, out));
  return out;
}
export { evalExpr, roundSig, interpolate };
