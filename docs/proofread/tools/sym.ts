import { Glob } from "bun";
const pairs: [string, string][] = [["v","esc"],["v","circ"],["A","ref"],["T","sys"],["R","th"],["C","th"],["h","fg"],["V","th"],["V","GS"],["R","DS"],["I","sp"],["t","go"],["v","go"],["K","Ic"],["h","FE"],["V","IH"],["C","N"],["N","x"],["f","c"],["V","F"]];
let all = "";
for await (const f of new Glob("content/**/*.{md,yaml}").scan(".")) all += await Bun.file(f).text();
for (const [a, b] of pairs) {
  const re = new RegExp(`(?<![A-Za-z\\\\])${a}_(?:\\{[^}]*\\}|\\\\(?:text|mathrm)\\{[^}]*\\}(?:\\})?|[A-Za-z0-9])`, "g");
  const c = new Map<string, number>();
  for (const m of all.match(re) ?? []) if (m.includes(b)) c.set(m, (c.get(m) ?? 0) + 1);
  console.log(a + "_" + b, [...c].sort((x, y) => y[1] - x[1]).slice(0, 3).map(([k, n]) => `${k} ×${n}`).join("   "));
}
