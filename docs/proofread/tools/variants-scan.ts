// bun variants-scan.ts <repo-root>  → scans every concrete problem variant (20 seeds) for broken output
const root = process.argv[2];
const { instantiate } = await import(`${root}/src/core/problem.ts`);
const course = JSON.parse(await Bun.file(`${root}/src/generated/course.json`).text());
const texts = (x: any, out: string[] = []): string[] => {
  if (Array.isArray(x)) x.forEach((v) => texts(v, out));
  else if (x && typeof x === "object") { if (typeof x.v === "string") out.push(x.v); for (const [k, v] of Object.entries(x)) if (k !== "v") texts(v, out); }
  else if (typeof x === "string") out.push(x);
  return out;
};
const PAT: [string, RegExp][] = [
  ["nan", /\bNaN\b|undefined|Infinity|\bnull\b/],
  ["placeholder", /\{\{[a-zA-Z_]/],
  ["float-garbage", /\d\.\d{7,}/],
  ["exp-notation", /\d(e|E)[+-]?\d/],
  ["neg-zero", /(^|[^\d.])[-−]0(\.0+)?(?![\d.])/],
  ["double-sign", /\+\s*[-−]\s*\d|[-−]\s*[-−]\s*\d|\+\s*\+/],
  ["times-one-digit-junk", /\\times 10\^\{?0\}?(?!\d)/],
];
const found = new Map<string, string[]>();
let n = 0, errs = 0;
for (const id of course.order) {
  const lesson = JSON.parse(await Bun.file(`${root}/public/content/lessons/${id}.json`).text());
  for (const tpl of lesson.problems ?? []) {
    for (let seed = 1; seed <= 20; seed++) {
      n++;
      let inst: any;
      try { inst = instantiate(tpl, id, seed * 7919 + 13); } catch (e) { errs++; const k = "throws"; found.set(k, [...(found.get(k) ?? []), `${id} ${tpl.id} seed ${seed}: ${(e as Error).message.slice(0, 100)}`]); continue; }
      for (const t of texts(inst)) for (const [name, rx] of PAT) { const m = rx.exec(t); if (m) { const a = Math.max(0, m.index - 40); const list = found.get(name) ?? []; if (!list.some((l) => l.startsWith(`${id} ${tpl.id} `))) list.push(`${id} ${tpl.id} seed ${seed}: …${t.slice(a, m.index + 50).replace(/\n/g, " ")}`); found.set(name, list); } }
    }
  }
}
console.log(n, "variants,", errs, "threw");
for (const [k, v] of found) { console.log("==", k, v.length); for (const l of v.slice(0, 30)) console.log("  ", l); }
