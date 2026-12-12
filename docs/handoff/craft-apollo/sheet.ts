// A contact sheet of one craft SVG frozen at several times of its cycle.
//   bun docs/handoff/craft-apollo/sheet.ts <svg> <out.html> <cell width px> <cols> <t1,t2,...> [x,y,w,h crop of the viewBox as fractions]
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
const [svgPath, out, widthArg, colsArg, timesArg, cropArg] = process.argv.slice(2);
const width = Number(widthArg ?? 460);
const cols = Number(colsArg ?? 4);
const times = (timesArg ?? "0").split(",").map(Number);
const svg = readFileSync(svgPath!, "utf8");
const home = readFileSync(resolve(import.meta.dirname, "../../../src/app/styles/home.css"), "utf8");
const rules = [...home.matchAll(/^\.home-craft[^{]*\{[^}]*\}/gm)].map((m) => m[0]).join("\n");
const vb = /viewBox\s*=\s*"([^"]+)"/.exec(svg)![1]!.trim().split(/[\s,]+/).map(Number);
const crop = (cropArg ?? "0,0,1,1").split(",").map(Number);
// The cell shows the crop; the craft is scaled so that the crop fills the cell's width.
const full = width / crop[2]!;
const cellH = (full * vb[3]!) / vb[2]! * crop[3]!;
const cell = (t: number) => `<figure class="cell" data-t="${t}"><div class="home-craft" data-treatment="paper" style="width:${full.toFixed(1)}px;left:${(-crop[0]! * full).toFixed(1)}px;top:${(-crop[1]! * (full * vb[3]!) / vb[2]!).toFixed(1)}px">${svg}</div><figcaption>${t} s</figcaption></figure>`;
const html = `<!doctype html><meta charset="utf-8"><title>sheet</title>
<style>
html,body{margin:0;background:#111}
#sheet{display:grid;grid-template-columns:repeat(${cols},${width}px);gap:6px;padding:6px;width:max-content}
.cell{position:relative;margin:0;width:${width}px;height:${cellH.toFixed(1)}px;overflow:hidden;background:linear-gradient(160deg,#aebccb,#6d87a3 60%,#3d5878)}
.cell figcaption{position:absolute;left:6px;top:4px;font:600 13px/1 system-ui;color:#fff;text-shadow:0 0 3px #000}
${rules}
</style>
<div id="sheet">${times.map(cell).join("")}</div>
<script>
for (const a of document.getAnimations()) { const c = a.effect.target.closest("[data-t]"); a.pause(); a.currentTime = Number(c.dataset.t) * 1000; }
</script>`;
writeFileSync(out!, html);
console.log(out, `${(html.length / 1024).toFixed(0)} KB, cell ${width} × ${cellH.toFixed(0)}`);
