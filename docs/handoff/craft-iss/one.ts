// Handoff tool (not part of the app; see docs/handoff/craft-iss.md): one SVG in one treatment on one flat background, for pixel comparisons.
//   bun one.ts in.svg out.html [width] ; TREATMENT=paper|engraving BG=#3a6396
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
const [a, out, w] = process.argv.slice(2);
const width = Number(w ?? 1100);
const home = readFileSync(resolve(import.meta.dir, "../../../src/app/styles/home.css"), "utf8");
const rules = [...home.matchAll(/^\.home-craft[^{]*\{[^}]*\}/gm)].map((m) => m[0]).join("\n");
writeFileSync(out!, `<!doctype html><meta charset="utf-8"><style>
html,body{margin:0;background:${process.env.BG ?? "#3a6396"}}
#one{position:relative;width:${width}px;padding:20px;background:${process.env.BG ?? "#3a6396"}}
#one .home-craft{position:relative !important;width:${width}px}
${rules}
${process.env.CSS ?? ""}
</style><div id="one"><div class="home-craft" data-treatment="${process.env.TREATMENT ?? "paper"}">${readFileSync(a!, "utf8")}</div></div>`);
