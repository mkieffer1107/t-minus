// usage: bun sample.ts <baseline-file> <current-file>
// Prints the opening, every paragraph that contains a number the old lesson did not have (N), and every 4th other paragraph (s).
import { readFileSync } from "node:fs";
const [basePath, curPath] = process.argv.slice(2);
function paras(path: string) {
  const out: { line: number; text: string }[] = [];
  let fence = false, fm = 0;
  readFileSync(path, "utf8").split("\n").forEach((raw, i) => {
    if (raw.trim() === "---" && fm < 2 && (i === 0 || fm === 1)) { fm++; return; }
    if (fm === 1) return;
    if (/^\s*```/.test(raw)) { fence = !fence; return; }
    if (fence || !raw.trim() || /^\|/.test(raw)) return;
    out.push({ line: i + 1, text: raw });
  });
  return out;
}
const nums = (t: string) => new Set([...t.matchAll(/(?<![A-Za-z_\\])\d[\d,{}]*(?:\.\d+)?/g)].map((m) => m[0].replace(/[{},]/g, "")).filter((n) => n.length > 1));
const old = nums(paras(basePath).map((p) => p.text).join("\n"));
const cur = paras(curPath);
let k = 0;
cur.forEach((p, i) => {
  const fresh = [...nums(p.text)].filter((n) => !old.has(n));
  const head = /^#|^:::/.test(p.text);
  const show = i < 9 || head || fresh.length > 0 || (k++ % 4 === 0);
  if (!show) return;
  const tag = fresh.length ? "N" : head ? " " : i < 9 ? "o" : "s";
  const body = /^::figure/.test(p.text) ? p.text.slice(0, 90) + "…" : p.text.length > 900 ? p.text.slice(0, 900) + "…" : p.text;
  console.log(`${tag}${p.line}: ${body}`);
});
