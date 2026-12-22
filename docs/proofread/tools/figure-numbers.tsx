// Renders every figure as the lessons set it up, and prints what is wrong with the numbers in its text:
// bare four- and five-digit numbers (1610 for 1,610), and a hyphen where a minus sign belongs (-4 for −4).
const root = process.cwd();
const { buildContent } = await import(`${root}/src/build/pipeline.ts`);
const { createElement } = await import(`${root}/node_modules/react/index.js`);
const { renderToString } = await import(`${root}/node_modules/react-dom/server.js`);
const { readdirSync, statSync } = await import("node:fs");
const { join } = await import("node:path");
const dir = join(root, "src/widgets");
const files = new Map<string, string>();
for (const folder of readdirSync(dir)) { const p = join(dir, folder); if (folder === "lib" || !statSync(p).isDirectory()) continue; for (const f of readdirSync(p)) if (f.endsWith(".tsx") && !f.startsWith("_") && !f.endsWith(".test.tsx")) files.set(f.slice(0, -4), join(p, f)); }
const uses = new Map<string, { name: string; props: any; where: string }>();
const walk = (n: any, where: string) => { if (Array.isArray(n)) n.forEach((x) => walk(x, where)); else if (n && typeof n === "object") { if (n.t === "widget" || n.t === "lab") uses.set(n.name + JSON.stringify(n.props ?? {}), { name: n.name, props: n.props ?? {}, where }); for (const k in n) walk(n[k], where); } };
const r: any = buildContent(root);
for (const l of r.lessons) walk(l, l.id);
let n = 0;
for (const u of uses.values()) {
  const path = files.get(u.name); if (!path) { console.log("no file", u.name); continue; }
  try {
    const mod = await import(path);
    const html: string = renderToString(createElement(mod.default, u.props));
    const texts = html.replace(/<(style|script)[\s\S]*?<\/\1>/g, "").replace(/<!-- -->/g, "").split(/<[^>]*>/).map((t) => t.trim()).filter(Boolean);
    const hits = [...new Set(texts.filter((t) => /(?<![\d.,\w#/-])\d{4,6}(?![\d\w-]|,\d)|(?<![\w\d.)\]–-])-\.?\d/.test(t)))];
    if (hits.length) { n++; console.log(`${u.where} · ${u.name}: ${hits.slice(0, 8).map((h) => h.slice(0, 60)).join(" | ")}`); }
  } catch (e: any) { console.log("ERR", u.name, String(e.message).slice(0, 80)); }
}
console.log(`${uses.size} figures as used, ${n} with something to look at`);
