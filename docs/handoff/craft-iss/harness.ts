// Handoff tool (not part of the app; see docs/handoff/craft-iss.md): builds an HTML page that shows a craft SVG in both treatments over several backgrounds,
// with the page's own .home-craft CSS (read from the repository).
//   bun harness.ts <svg> <out.html> [width px]
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
const [svgPath, out, widthArg] = process.argv.slice(2);
const width = Number(widthArg ?? 893);
const svg = readFileSync(svgPath!, "utf8");
const home = readFileSync(resolve(import.meta.dir, "../../../src/app/styles/home.css"), "utf8");
// Every rule that starts with .home-craft (single or multi line).
const rules = [...home.matchAll(/^\.home-craft[^{]*\{[^}]*\}/gm)].map((m) => m[0]).join("\n");
const clouds = (id: string, seed: number) => `
<svg class="bg" preserveAspectRatio="none" viewBox="0 0 1000 620" aria-hidden="true">
  <defs>
    <filter id="${id}" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.0045 0.007" numOctaves="5" seed="${seed}"/>
      <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  3.4 0 0 0 -1.25"/>
      <feGaussianBlur stdDeviation="1.2"/>
    </filter>
  </defs>
  <rect width="1000" height="620" fill="#24466d"/>
  <rect width="1000" height="620" filter="url(#${id})"/>
</svg>`;
const limb = (id: string, seed: number) => `
<svg class="bg" preserveAspectRatio="xMidYMid slice" viewBox="0 0 1000 620" aria-hidden="true">
  <defs>
    <filter id="${id}" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.0045 0.007" numOctaves="5" seed="${seed}"/>
      <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  3.4 0 0 0 -1.25"/>
      <feGaussianBlur stdDeviation="1.2"/>
    </filter>
    <clipPath id="${id}-c"><circle cx="560" cy="1500" r="1340"/></clipPath>
  </defs>
  <rect width="1000" height="620" fill="#000"/>
  <g clip-path="url(#${id}-c)"><rect width="1000" height="620" fill="#24466d"/><rect width="1000" height="620" filter="url(#${id})"/></g>
  <circle cx="560" cy="1500" r="1340" fill="none" stroke="#7fb4ff" stroke-width="2.5" opacity=".8"/>
</svg>`;
const cell = (treatment: string, bg: string, label: string, i: number) => `
<figure class="cell" id="${treatment}-${label}">
  ${bg === "black" ? "" : bg === "earth" ? clouds(`f${i}`, 3 + i) : limb(`f${i}`, 11 + i)}
  <div class="home-craft" data-treatment="${treatment}" style="width:${width}px">${svg}</div>
</figure>`;
const html = `<!doctype html><meta charset="utf-8"><title>craft harness</title>
<style>
html,body{margin:0;background:#111;}
.wrap{display:grid;grid-template-columns:1fr;gap:10px;padding:10px;width:max-content}
.cell{position:relative;margin:0;padding:40px 50px;background:#000;overflow:hidden;width:max-content}
.cell .bg{position:absolute;inset:0;width:100%;height:100%}
.cell .home-craft{position:relative !important}
${rules}
</style>
<div class="wrap">
${cell("paper", "black", "black", 0)}
${cell("paper", "earth", "earth", 1)}
${cell("engraving", "black", "black", 2)}
${cell("engraving", "earth", "earth", 3)}
${cell("paper", "limb", "limb", 4)}
${cell("engraving", "limb", "limb", 5)}
</div>`;
writeFileSync(out!, html);
console.log(out, (html.length / 1024).toFixed(0) + " KB");
