/**
 * A picture of one drawing as a lesson shows it, in the site's fonts and colors.
 *
 * usage (repository root, after any `bun run build`): bun docs/proofread/tools/svg-shot.ts <file.svg> <out.png> [--width 720] [--dark]
 */
import { mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const CHROME = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const args = process.argv.slice(2);
const wide = args.indexOf("--width");
const width = wide >= 0 ? Number(args.splice(wide, 2)[1]) : 720;
const dark = args.includes("--dark") && !!args.splice(args.indexOf("--dark"), 1);
const [file, out] = args;
if (!file || !out) {
  console.error("usage: bun docs/proofread/tools/svg-shot.ts <file.svg> <out.png> [--width 720] [--dark]");
  process.exit(2);
}
const svg = readFileSync(file, "utf8").replace(/^<\?xml[^>]*\?>/, "");
const box = /viewBox="\s*[-\d.]+[\s,]+[-\d.]+[\s,]+([\d.]+)[\s,]+([\d.]+)/.exec(svg);
const height = box ? Math.ceil((width * Number(box[2])) / Number(box[1])) : 500;
const assets = resolve("dist/assets");
const css = readdirSync(assets).filter((f) => f.endsWith(".css")).map((f) => `<link rel="stylesheet" href="file://${join(assets, f)}">`).join("");
const dir = mkdtempSync(join(tmpdir(), "tminus-svg-"));
const page = join(dir, "page.html");
writeFileSync(page, `<!doctype html><html data-theme="${dark ? "night" : "paper"}"><meta charset="utf-8">${css}<style>html,body{margin:0;overflow:hidden}.lesson{padding:16px;width:${width}px;box-sizing:content-box}.figure{margin:0}</style>
<body><div class="lesson"><figure class="figure"><div class="figure-svg">${svg}</div></figure></div></body></html>`);
const run = Bun.spawn(
  [CHROME, "--headless=new", `--user-data-dir=${join(dir, "profile")}`, "--no-first-run", "--hide-scrollbars", "--allow-file-access-from-files", "--force-device-scale-factor=1.5",
    "--virtual-time-budget=3000", `--window-size=${width + 32},${height + 60}`, `--screenshot=${resolve(out)}`, `file://${page}`],
  { stdout: "ignore", stderr: "ignore" },
);
const timer = setTimeout(() => run.kill(), 30_000);
await run.exited;
clearTimeout(timer);
rmSync(dir, { recursive: true, force: true });
console.log(resolve(out));
