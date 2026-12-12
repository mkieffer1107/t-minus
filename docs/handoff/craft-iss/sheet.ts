// Handoff tool (not part of the app; see docs/handoff/craft-iss.md): a contact sheet of several SVGs (paper treatment over the cloud field), each with a caption.
//   bun sheet.ts out.html width a.svg b.svg ...
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
const [out, widthArg, ...files] = process.argv.slice(2);
const width = Number(widthArg);
const home = readFileSync(resolve(import.meta.dir, "../../../src/app/styles/home.css"), "utf8");
const rules = [...home.matchAll(/^\.home-craft[^{]*\{[^}]*\}/gm)].map((m) => m[0]).join("\n");
const treatment = process.env.TREATMENT ?? "paper";
const cells = files.map((f) => `<figure class="cell"><figcaption>${f}</figcaption><div class="home-craft" data-treatment="${treatment}" style="width:${width}px">${readFileSync(f, "utf8")}</div></figure>`).join("\n");
writeFileSync(out!, `<!doctype html><meta charset="utf-8"><style>
html,body{margin:0;background:#24466d}
.wrap{display:flex;flex-wrap:wrap;gap:8px;padding:8px;width:${(width + 40) * 2 + 30}px}
.cell{margin:0;padding:8px 16px 16px;background:${process.env.BG ?? "#3a6396"};}
figcaption{font:12px/1.6 monospace;color:#fff}
.cell .home-craft{position:relative !important}
${rules}
</style><div class="wrap">${cells}</div>`);
