// Three scans over the raw lesson and glossary files. Read-only.
//   bun links-scan.ts <repo> [start|twice|order]
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
const repo = process.argv[2]!;
const which = process.argv[3] ?? "all";
const glossary: { id: string; term: string; aka?: string[] }[] = JSON.parse(readFileSync(join(repo, "public/content/glossary.json"), "utf8"));
const name = new Map(glossary.map((g) => [g.id, g.term]));
const course = JSON.parse(readFileSync(join(repo, "src/generated/course.json"), "utf8"));
const files: string[] = [];
for (const d of readdirSync(join(repo, "content"))) {
  const p = join(repo, "content", d);
  try { for (const f of readdirSync(p)) if (f.endsWith(".md") || f.endsWith(".yaml")) files.push(join("content", d, f)); } catch {}
}
files.sort();
const out: string[] = [];
for (const f of files) {
  const lines = readFileSync(join(repo, f), "utf8").split("\n");
  lines.forEach((line, i) => {
    if (which === "all" || which === "start") {
      const re = /(^\s*(?:[-*]\s+|\d+\.\s+|>\s*)?|[.!?]["')]?\s+|\|\s*|:::\w+\s+|(?:prompt|solution|short|long|title|text|hint|summary):\s*["']?)\[\[([a-z0-9-]+)\]\]/g;
      for (const m of line.matchAll(re)) {
        const t = name.get(m[2]!);
        if (t && /^[a-z]/.test(t)) out.push(`START ${f}:${i + 1} [[${m[2]}]] -> "${t}" | ${line.slice(Math.max(0, m.index! - 30), m.index! + m[0].length + 30).trim()}`);
      }
    }
    if (which === "all" || which === "twice") {
      for (const m of line.matchAll(/\[\[([a-z0-9-]+)\]\]/g)) {
        const t = name.get(m[1]!);
        if (!t) continue;
        const around = (line.slice(Math.max(0, m.index! - 120), m.index!) + " ¦ " + line.slice(m.index! + m[0].length, m.index! + m[0].length + 120)).toLowerCase();
        const g = glossary.find((x) => x.id === m[1])!;
        const names = [t, ...(g.aka ?? [])].map((s) => s.toLowerCase()).filter((s) => s.length > 3);
        const hit = names.find((s) => around.includes(s));
        if (hit) out.push(`TWICE ${f}:${i + 1} [[${m[1]}]] prints "${t}"; nearby text has "${hit}" | ${line.slice(Math.max(0, m.index! - 70), m.index! + m[0].length + 70).trim()}`);
      }
    }
  });
}
if (which === "all" || which === "order") {
  const order: string[] = course.order;
  const byFile = new Map<string, string>();
  for (const f of files) if (f.endsWith(".md")) {
    const m = /^id:\s*(\S+)/m.exec(readFileSync(join(repo, f), "utf8"));
    if (m) byFile.set(f, m[1]!);
  }
  // File order within a part is the reading order the prose means by "the last lesson".
  const mdFiles = files.filter((f) => f.endsWith(".md"));
  for (const f of mdFiles) {
    const idx = mdFiles.indexOf(f);
    const prev = idx > 0 ? byFile.get(mdFiles[idx - 1]!) : undefined;
    const next = idx < mdFiles.length - 1 ? byFile.get(mdFiles[idx + 1]!) : undefined;
    const lines = readFileSync(join(repo, f), "utf8").split("\n");
    lines.forEach((line, i) => {
      const m = /\b(the (?:last|previous|next|following|preceding) (?:lesson|section|part)|last time|next time|last lesson|next lesson|a moment ago|earlier lesson|two lessons (?:ago|back)|the lesson (?:before|after) (?:this|that))\b/i.exec(line);
      if (!m) return;
      const links = [...line.matchAll(/\(lesson:([a-z0-9-]+)[)#]/g)].map((x) => x[1]);
      const want = /next|following|after/i.test(m[0]) ? next : prev;
      const ok = /section|a moment ago/i.test(m[0]) ? "?" : links.length === 0 ? "nolink" : links.includes(want!) ? "ok" : "MISMATCH";
      out.push(`ORDER[${ok}] ${f}:${i + 1} "${m[0]}" file-neighbor=${want} order-prev=${order[order.indexOf(byFile.get(f)!) - 1]} links=${links.join(",")} | ${line.slice(Math.max(0, m.index - 80), m.index + 140).trim()}`);
    });
  }
}
console.log(out.join("\n"));
console.error(out.length + " hits");
