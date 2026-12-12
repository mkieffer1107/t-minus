#!/usr/bin/env bun
/**
 * Guard for prose revisions: compares a lesson with an earlier copy and reports anything other
 * than wording that changed — problem definitions, figures, links, structure, numbers.
 *
 *   bun scripts/voice-check.ts <baseline-content-dir> <lesson-id | path/to/lesson.md> [...]
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { americanize } from "./spelling.ts";
import { join, relative, resolve } from "node:path";
import { parse } from "yaml";

/** --grow: checking a second edition, which may add text, sections, think blocks, examples and figures (but lose nothing). */
const GROW = process.argv.includes("--grow");
/** --max=<ratio>: the most the prose may grow (default 1.3, or 1.6 with --grow). For a lesson that was given new sections. */
const MAX = Number((process.argv.find((a) => a.startsWith("--max=")) ?? "").slice(6)) || (GROW ? 1.6 : 1.45);
const root = resolve(import.meta.dirname, "..");
const [baseDir, ...targets] = process.argv.slice(2).filter((a) => !a.startsWith("--"));
if (!baseDir || !targets.length) {
  console.error("usage: bun scripts/voice-check.ts <baseline-content-dir> <lesson-id | lesson.md> [...]");
  process.exit(2);
}

function findLesson(idOrPath: string): string | null {
  if (idOrPath.endsWith(".md")) return relative(join(root, "content"), resolve(idOrPath));
  for (const part of readdirSync(join(root, "content"))) {
    const dir = join(root, "content", part);
    if (!existsSync(dir) || !part.match(/^\d\d-/)) continue;
    for (const f of readdirSync(dir)) {
      if (!f.endsWith(".md")) continue;
      if (new RegExp(`^id: ${idOrPath}\\s*$`, "m").test(readFileSync(join(dir, f), "utf8"))) return join(part, f);
    }
  }
  return null;
}

const FIXED = ["type", "level", "quick", "params", "cases", "derived", "require", "answer", "unit", "tolerance", "abs", "vars", "section"] as const;

function facts(text: string) {
  const [, fmRaw = "", body = ""] = text.split(/^---$/m, 3).length >= 3 ? ["", ...text.split(/^---$/m).slice(1, 2), text.split(/^---$/m).slice(2).join("---")] : ["", "", text];
  const fm = (parse(fmRaw) ?? {}) as Record<string, unknown>;
  const problems = new Map<string, Record<string, unknown>>();
  for (const m of body.matchAll(/```problem\n([\s\S]*?)\n```/g)) {
    const p = parse(m[1]!) as Record<string, unknown>;
    const keep: Record<string, unknown> = {};
    for (const k of FIXED) if (k !== "section" && p[k] !== undefined) keep[k] = p[k];
    problems.set(String(p.id), keep);
  }
  const prose = body.replace(/```[\s\S]*?```/g, "");
  const set = (re: RegExp) => [...new Set([...prose.matchAll(re)].map((m) => m[1]!))].sort();
  const count = (re: RegExp) => [...prose.matchAll(re)].length;
  return {
    fm: { id: fm.id, kind: fm.kind, tier: fm.tier, prereqs: fm.prereqs, exercises: fm.exercises, terms: fm.terms },
    problems,
    widgets: [...prose.matchAll(/^::widget\{[^}]*\}/gm)].map((m) => m[0]).sort(),
    figures: [...prose.matchAll(/^::figure\[[^\]]*\]\{[^}]*\}/gm)].map((m) => m[0].replace(/\[[^\]]*\]/, "[]")).sort(),
    measures: set(/::measure\{[^}]*id="?([^"\s}]+)/g),
    terms: set(/\[\[([a-z0-9-]+)/g),
    termLinks: set(/\]\(term:([a-z0-9-]+)\)/g),
    lessons: set(/\]\(lesson:([a-z0-9-]+)\)/g),
    steps: [...prose.matchAll(/^::::step\[[^\]]*\](\{[^}]*\})?/gm)].map((m) => m[1] ?? "").sort(),
    sections: count(/^## /gm),
    thinks: count(/^:::think/gm),
    examples: count(/^:::example/gm),
    display: count(/^\$\$/gm),
    numbers: new Set([...prose.replace(/\$\$[\s\S]*?\$\$/g, " ").matchAll(/(?<![A-Za-z_{\\])\d[\d,{}]*(?:\.\d+)?/g)].map((m) => m[0].replace(/[{},]/g, "")).filter((n) => n.length > 1)),
    words: prose.split(/\s+/).length,
    emDashes: (text.match(/—/g) ?? []).length,
  };
}

let failed = false;
for (const t of targets) {
  const rel = findLesson(t);
  if (!rel || !existsSync(join(root, "content", rel))) {
    console.log(`✗ ${t}: lesson not found`);
    failed = true;
    continue;
  }
  const basePath = join(resolve(baseDir), rel);
  if (!existsSync(basePath)) {
    console.log(`? ${rel}: no baseline copy (new lesson) — skipped`);
    continue;
  }
  const a = facts(readFileSync(basePath, "utf8"));
  const b = facts(readFileSync(join(root, "content", rel), "utf8"));
  const errors: string[] = [];
  const notes: string[] = [];
  // Spelling was made American after the snapshot (scripts/spelling.ts): compare without regard to it.
  const same = (x: unknown, y: unknown) => americanize(JSON.stringify(x) ?? "") === americanize(JSON.stringify(y) ?? "");
  // With --grow a lesson may introduce new glossary terms; it may not drop one.
  const termsOf = (x: { fm: { terms?: unknown } }): string[] => (Array.isArray(x.fm.terms) ? (x.fm.terms as string[]) : []);
  const keptTerms = termsOf(a).every((t) => termsOf(b).includes(t));
  const fmSame = GROW ? same({ ...a.fm, terms: null }, { ...b.fm, terms: null }) && keptTerms : same(a.fm, b.fm);
  if (!fmSame) errors.push(`frontmatter id/kind/tier/prereqs/exercises/terms changed: ${JSON.stringify(a.fm)} → ${JSON.stringify(b.fm)}`);
  else if (GROW && !same(a.fm.terms, b.fm.terms)) notes.push(`terms added: ${termsOf(b).filter((t) => !termsOf(a).includes(t)).join(", ")}`);
  for (const [id, p] of a.problems) {
    const q = b.problems.get(id);
    if (!q) errors.push(`problem "${id}" is missing`);
    else for (const k of Object.keys({ ...p, ...q })) if (!same(p[k], q[k])) errors.push(`problem "${id}": \`${k}\` changed`);
  }
  for (const id of b.problems.keys()) if (!a.problems.has(id)) notes.push(`new problem "${id}"`);
  for (const key of ["widgets", "figures", "measures", "steps"] as const) {
    if (same(a[key], b[key])) continue;
    const before = a[key] as unknown as string[];
    const after = b[key] as unknown as string[];
    // With --grow, new figures and widgets are welcome; losing one is still an error.
    const lost = Array.isArray(before) && Array.isArray(after) ? before.filter((x) => !after.includes(x)) : ["?"];
    if (GROW && (key === "widgets" || key === "figures") && lost.length === 0) notes.push(`${key} added: ${after.filter((x) => !before.includes(x)).join(", ")}`);
    else errors.push(`${key} changed:\n      was ${JSON.stringify(a[key])}\n      now ${JSON.stringify(b[key])}`);
  }
  for (const key of ["terms", "termLinks", "lessons"] as const) {
    const lost = a[key].filter((x) => !b[key].includes(x));
    if (lost.length) errors.push(`${key === "lessons" ? "lesson links" : "glossary links"} dropped: ${lost.join(", ")}`);
  }
  for (const key of ["sections", "thinks", "examples"] as const) if (a[key] !== b[key]) (b[key] >= a[key] ? notes : errors).push(`${key}: ${a[key]} → ${b[key]}`);
  if (Math.abs(a.display - b.display) > 2) notes.push(`display equations: ${a.display / 2} → ${b.display / 2}`);
  const lostNumbers = [...a.numbers].filter((n) => !b.numbers.has(n));
  if (lostNumbers.length) notes.push(`numbers no longer in the prose (${lostNumbers.length}): ${lostNumbers.slice(0, 40).join(" ")}`);
  const ratio = b.words / a.words;
  if (ratio < (GROW ? 0.95 : 0.8) || ratio > MAX) errors.push(`length changed by ${Math.round((ratio - 1) * 100)}% (${a.words} → ${b.words} words): a revision of wording should stay within about −20% / +45% (pass --max=<ratio> for a lesson that was given new material)`);
  notes.push(`em dashes ${a.emDashes} → ${b.emDashes}; words ${a.words} → ${b.words}`);
  if (errors.length) failed = true;
  console.log(`${errors.length ? "✗" : "✓"} ${rel}`);
  for (const e of errors) console.log(`    error: ${e}`);
  for (const n of notes) console.log(`    note:  ${n}`);
}
process.exit(failed ? 1 : 0);
