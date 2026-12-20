// Negative values substituted into a formula where they read wrong: "-3^2", "2 \cdot -3", "+ -3", "--3"
const root = process.argv[2];
const { instantiate } = await import(`${root}/src/core/problem.ts`);
const course = JSON.parse(await Bun.file(`${root}/src/generated/course.json`).text());
const texts = (x: any, out: string[] = []): string[] => {
  if (Array.isArray(x)) x.forEach((v) => texts(v, out));
  else if (x && typeof x === "object") { if (typeof x.v === "string") out.push(x.v); for (const [k, v] of Object.entries(x)) if (k !== "v") texts(v, out); }
  return out;
};
const NUM = String.raw`[-−]\s*\d[\d.,{}]*`;
const PAT: [string, RegExp][] = [
  ["neg-power", new RegExp(String.raw`(?:^|[({=,&]|\\left\(|\\big\()\s*` + NUM + String.raw`\s*\^(?!\{?\\circ)`)],
  ["op-then-neg", new RegExp(String.raw`(\\cdot|\\times|[+*/]|[-−])\s*` + NUM)],
  ["neg-after-paren-open-ok", /a^/],
];
const found = new Map<string, Map<string, string>>();
for (const id of course.order) {
  const lesson = JSON.parse(await Bun.file(`${root}/public/content/lessons/${id}.json`).text());
  for (const tpl of lesson.problems ?? []) for (let seed = 1; seed <= 40; seed++) {
    let inst: any; try { inst = instantiate(tpl, id, seed * 7919 + 13); } catch { continue; }
    for (const t of texts(inst)) for (const [name, rx] of PAT) {
      const m = rx.exec(t); if (!m) continue;
      // "10^{-3}" and "\times 10^{-3}" style exponents are fine; so is "= -3" and "(-3)"
      const before = t.slice(Math.max(0, m.index - 3), m.index);
      if (/[\^_]\{?$/.test(before) || /\{$/.test(before) && /\^\{$|_\{$/.test(t.slice(Math.max(0, m.index - 2), m.index))) continue;
      if (name === "op-then-neg" && /^[-−]/.test(m[0]) && /(^|[=(,{\s&])\s*$/.test(t.slice(0, m.index)) ) continue;
      const g = found.get(name) ?? new Map(); if (!g.has(`${id} ${tpl.id}`)) g.set(`${id} ${tpl.id}`, `seed ${seed}: …${t.slice(Math.max(0, m.index - 45), m.index + 45).replace(/\n/g, " ")}`); found.set(name, g);
    }
  }
}
for (const [k, g] of found) { console.log("==", k, g.size); for (const [p, l] of g) console.log("  ", p, l); }
