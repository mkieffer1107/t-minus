// Builds an HTML page that lays a craft SVG over a screenshot of Home (taken with its own craft hidden),
// placed and coloured as the page does it (the .home-craft rules are read from the repository).
//   bun docs/handoff/craft-apollo/harness.ts <svg> <out.html> [--w 1440 --h 900] [--x .64 --y .6 --pw .62 --ph .72] [--treatment paper|engraving] [--bg earth|black]
// The backdrop is earth-<w>.png beside <out.html>: make it first with earthplate.mjs (the dev server must be running).
// Open with ?t=<seconds> to freeze every animation at that time of the cycle.
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

const args = process.argv.slice(2);
const [svgPath, out] = args;
const opt = (name: string, fallback: string): string => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1]! : fallback;
};
const w = Number(opt("w", "1440"));
const h = Number(opt("h", "900"));
const wide = w >= h * 1.15;
const p = { x: Number(opt("x", wide ? "0.64" : "0.5")), y: Number(opt("y", "0.6")), w: Number(opt("pw", wide ? "0.62" : "1.0")), h: Number(opt("ph", wide ? "0.72" : "0.5")) };
const treatment = opt("treatment", "paper");
const bg = opt("bg", "earth");
const svg = readFileSync(svgPath!, "utf8");
const here = dirname(resolve(out!));
const home = readFileSync(resolve(import.meta.dirname, "../../../src/app/styles/home.css"), "utf8");
const rules = [...home.matchAll(/^\.home-craft[^{]*\{[^}]*\}/gm)].map((m) => m[0]).join("\n");
const vb = /viewBox\s*=\s*"([^"]+)"/.exec(svg)![1]!.trim().split(/[\s,]+/).map(Number);
const ratio = vb[2]! / vb[3]!;
const width = Math.min(p.w * w, p.h * h * ratio);
const left = p.x * w - width / 2;
const top = p.y * h - width / ratio / 2;
const plate = bg === "earth" ? `background:#000 url("file://${here}/earth-${w}.png") 0 0/${w}px ${h}px no-repeat` : `background:${bg === "white" ? "#dfe6ee" : "#000"}`;
const html = `<!doctype html><meta charset="utf-8"><title>craft harness</title>
<style>
html,body{margin:0;background:#111}
#stage{position:relative;width:${w}px;height:${h}px;overflow:hidden;${plate}}
${rules}
</style>
<div id="stage"><div class="home-craft" data-treatment="${treatment}" style="width:${width.toFixed(2)}px;left:${left.toFixed(2)}px;top:${top.toFixed(2)}px">${svg}</div></div>
<script>
const t = new URLSearchParams(location.search).get("t");
if (t !== null) for (const a of document.getAnimations()) { a.pause(); a.currentTime = Number(t) * 1000; }
</script>`;
writeFileSync(out!, html);
console.log(out, `${(html.length / 1024).toFixed(0)} KB`, `craft ${width.toFixed(0)} × ${(width / ratio).toFixed(0)} px at ${left.toFixed(0)}, ${top.toFixed(0)}`);
