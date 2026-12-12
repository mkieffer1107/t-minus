#!/usr/bin/env node
// Writes compare.html (every idea at 16, 32 and 64 px on a light and a dark tab bar) and candidates/*.svg.
//   node docs/handoff/favicon/compare.mjs
// Each idea is drawn on a 16-unit grid from a palette, so one definition gives the light and the dark drawing.
import { mkdirSync, writeFileSync } from "node:fs";

const here = new URL("./", import.meta.url);
const LIGHT = { ink: "#1c1b18", paper: "#f7f5f0", flame: "#d4480c" }; // --text, --bg and --w-1 of the paper theme
const DARK = { ink: "#e9e6df", paper: "#131414", flame: "#ff8a4c" }; // the same tokens in the night theme
const svg = (body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">${body}</svg>`;
const FLAME = "M6 13h4c0 1.3-1.1 2.2-2 3-.9-.8-2-1.7-2-3z";
const OUTLINE = "M8 .5a6.5 6.5 0 0 1 4 6V8l2 2v4l-2-2H4l-2 2v-4l2-2V6.5a6.5 6.5 0 0 1 4-6z";
const rocket = (c) => `<path fill="${c.ink}" d="${OUTLINE}"/><path fill="${c.paper}" d="M8 1.6a5.5 5.5 0 0 1 3 4.9V11H5V6.5a5.5 5.5 0 0 1 3-4.9z"/><circle cx="8" cy="6" r="1.25" fill="${c.ink}"/><path fill="${c.flame}" d="${FLAME}"/>`;

const ideas = [
  { id: "rocket-inked", note: "CHOSEN. Ink line of 1 px, paper fill, solid fins", draw: rocket },
  { id: "rocket-inked-bold", note: "the same with a 1.5 px line: bolder, soft at 1x", draw: (c) => `<path fill="${c.ink}" d="M11 7l3 3v4l-3-3zM5 7l-3 3v4l3-3z"/><path fill="${c.paper}" stroke="${c.ink}" stroke-width="1.5" d="M8 1.3A5.8 5.8 0 0 1 11.25 6.5V11.25H4.75V6.5A5.8 5.8 0 0 1 8 1.3z"/><circle cx="8" cy="6" r="1.25" fill="${c.ink}"/><path fill="${c.flame}" d="${FLAME}"/>` },
  { id: "rocket-solid", note: "solid silhouette: strongest, generic, needs the right scheme", draw: (c) => `<path fill="${c.ink}" fill-rule="evenodd" d="${OUTLINE}M8 4.75a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 1 0 0-2.5z"/><path fill="${c.flame}" d="${FLAME}"/>` },
  { id: "t-minus", note: "T and a vermilion minus: crisp, not cute", draw: (c) => `<path fill="${c.ink}" d="M1.5 2h7a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5H6v9.5a.5.5 0 0 1-.5.5h-1a.5.5 0 0 1-.5-.5V4H1.5a.5.5 0 0 1-.5-.5v-1a.5.5 0 0 1 .5-.5z"/><rect x="10" y="7" width="5" height="2" rx=".5" fill="${c.flame}"/>` },
  { id: "t-liftoff", note: "T with a flame under its stem: reads as a pin", draw: (c) => `<path fill="${c.ink}" d="M3 1h10v2H9v8H7V3H3z"/><path fill="${c.flame}" d="M6 12h4c0 1.3-1.1 2.2-2 3-.9-.8-2-1.7-2-3z"/>` },
  { id: "capsule", note: "capsule on its heat shield: reads as a bell", draw: (c) => `<path fill="${c.ink}" fill-rule="evenodd" d="M6.5 2h3l5 8.5a1 1 0 0 1-.9 1.5H2.4a1 1 0 0 1-.9-1.5zM8 5.5a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 1 0 0-2.5z"/><path fill="${c.flame}" d="M2 13h12c-1.2 1.3-3.3 2-6 2s-4.8-.7-6-2z"/>` },
  { id: "sputnik", note: "Sputnik: charming at 64, wiry at 16", draw: (c) => `<circle cx="10.5" cy="5.5" r="3.5" fill="${c.ink}"/><path stroke="${c.ink}" stroke-linecap="round" fill="none" d="M8 7.5L1 12.5M8.5 8.5l-5 7M11.5 9l-1 6.5M7.5 5.5L1 7.5"/>` },
  { id: "limb-satellite", note: "satellite over the Earth's limb: mush at 16", draw: (c) => `<path fill="${c.ink}" d="M0 16v-3.5C2 10.8 4.8 10 8 10s6 .8 8 2.5V16zM6 3h4v4H6zM1 4h4v2H1zM11 4h4v2h-4z"/>` },
  { id: "paper-tile", note: "the rocket on a paper tile: app-icon look, drawing too small", draw: () => `<rect width="16" height="16" rx="3" fill="#f7f5f0"/><g transform="translate(2 2) scale(.75)">${rocket(LIGHT)}</g>` },
];

const uri = (s) => `data:image/svg+xml,${encodeURIComponent(s)}`;
const img = (idea, palette, px) => `<img src="${uri(svg(idea.draw(palette)))}" width="${px}" height="${px}" alt="">`;
const BARS = {
  light: { palette: LIGHT, strip: "#dee1e6", tab: "#ffffff", text: "#3c4043" },
  dark: { palette: DARK, strip: "#202124", tab: "#35363a", text: "#e8eaed" },
};
const bar = (idea, b, palette = b.palette, sizes = [32, 64]) => `
  <div class="bar" style="background:${b.strip};color:${b.text}">
    <div class="tab">${img(idea, palette, 16)}<span>T-Minus</span></div>
    <div class="tab" style="background:${b.tab}">${img(idea, palette, 16)}<span>T-Minus</span></div>
    <div class="big" style="background:${b.tab}">${sizes.map((s) => img(idea, palette, s)).join("")}</div>
  </div>`;
const row = (idea, cells) => `<div class="row"><div class="name"><b>${idea.id}</b><br>${idea.note}</div>${cells}</div>`;
const chosen = ideas[0];
const wrong = ideas.filter((i) => ["rocket-inked", "rocket-solid", "t-minus"].includes(i.id));

const html = `<!doctype html><meta charset="utf-8"><title>T-Minus favicon: the ideas</title>
<style>
  body { margin: 0; padding: 12px; background: #8a8a8a; font: 12px/1.3 system-ui, -apple-system, sans-serif; width: max-content; }
  h2 { font: 600 12px system-ui, sans-serif; margin: 14px 0 6px; color: #fff; }
  .row { display: flex; align-items: stretch; gap: 8px; margin-bottom: 8px; }
  .name { width: 190px; color: #fff; font: 11px/1.3 ui-monospace, Menlo, monospace; align-self: center; }
  .bar { display: flex; align-items: flex-end; padding: 8px 8px 0; min-height: 80px; box-sizing: border-box; }
  .tab { display: flex; align-items: center; gap: 8px; height: 34px; padding: 0 28px 0 12px; border-radius: 8px 8px 0 0; }
  .big { display: flex; align-items: center; gap: 14px; padding: 4px 14px; margin-left: 10px; border-radius: 8px 8px 0 0; min-height: 64px; }
  img { display: block; }
</style>
<div id="sheet">
<h2>The chosen icon at 16 (in a tab, idle and active), 32, 64 and 180 px</h2>
${row(chosen, bar(chosen, BARS.light, LIGHT, [32, 64, 180]) + bar(chosen, BARS.dark, DARK, [32, 64, 180]))}
<h2>Every idea at 16, 32 and 64 px, on a light and on a dark tab bar</h2>
${ideas.map((i) => row(i, bar(i, BARS.light) + bar(i, BARS.dark))).join("")}
<h2>When the browser reports the wrong scheme (a private window, a custom theme): light drawing on a dark bar, dark drawing on a light bar</h2>
${wrong.map((i) => row(i, bar(i, BARS.dark, LIGHT) + bar(i, BARS.light, DARK))).join("")}
</div>`;

writeFileSync(new URL("compare.html", here), html);
mkdirSync(new URL("candidates/", here), { recursive: true });
for (const idea of ideas) writeFileSync(new URL(`candidates/${idea.id}.svg`, here), svg(idea.draw(LIGHT)) + "\n");
console.log(`wrote compare.html and ${ideas.length} files in candidates/ (light palette; for dark swap ink, paper and flame as in public/favicon.svg)`);
