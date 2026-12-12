#!/usr/bin/env bun
/**
 * Advisory check of a lesson's prose against the voice in AUTHORING.md §3 ("a lecture, written down").
 * It cannot tell good writing from bad. It finds the habits that make prose read as machine-written
 * (stiff written English, announcements, morals at the end of paragraphs, evenness, em dashes) so that
 * an author or reviewer knows where to look.
 *
 *   bun scripts/voice-lint.ts <lesson-id | path/to/lesson.md> [...]     one report per lesson
 *   bun scripts/voice-lint.ts --all                                    one line per lesson
 *   bun scripts/voice-lint.ts --part 03-propulsion                     one line per lesson of a part
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const args = process.argv.slice(2);
const flag = (name: string) => args.includes(name);
const partArg = args.includes("--part") ? args[args.indexOf("--part") + 1] : null;
const targets = args.filter((a, i) => !a.startsWith("--") && args[i - 1] !== "--part");

/** Phrases a person across a table would not say, or that an imitation of speech overuses. */
const STIFF: [RegExp, string][] = [
  [/\b(shall|hence|thus|whereas|moreover|furthermore|thereby|herein|wherein|aforementioned|utili[sz]e[sd]?)\b/i, "written-English word"],
  [/\bin order to\b|\bit should be noted\b|\bit is worth noting\b|(^|[.?!,;] )[Oo]ne (may|might|can|must)\b|\bwe (proceed|obtain)\b|\bevidently\b/i, "stiff phrase"],
  [/(^|[.?!] )(Therefore|Consequently|Accordingly|Consider)\b/, "stiff sentence opener"],
  [/\b[Ii]n this (lesson|section|chapter),? we\b|\b[Tt]his (lesson|section) (introduces|covers|explains|describes)\b|\b[Aa]s (we shall see|mentioned (above|earlier|before))\b|\b[Ww]e (now )?proceed\b|\b[Rr]ead as a sentence\b/, "announcement"],
  [/\b(in short|in summary|to summari[sz]e|in essence|in conclusion|at its core|at the heart of)\b/i, "summing-up phrase"],
  [/\b(elegant|beautiful|powerful|remarkable|crucial(ly)?|key insight|magic(al)?|brutal|tyranny|unforgiving|journey|fascinating|incredibl[ey]|amazing|stunning|delve|testament|tapestry|importantly|notably)\b/i, "praise or drama word"],
  [/\b(okay,? so|alright|let'?s dive|dive in|pretty cool|(?<!\b(?:a|an|one|two|three|both|the|this|that|what|which|any|some|every|each|same|another|other|new|different|first|second|only|no|its|their|our|every|either|right|wrong|simplest|storable|cryogenic) )(?:kind|sort) of|basically|here'?s the thing|buckle up|spoiler)\b|\bsuper (easy|simple|cool|useful|important)\b|\bstuff\b/i, "imitation speech"],
  [/\bnot (just|only|merely|simply) [^.]{3,70}? but\b|\bis not [^.;]{3,50}?[;,] it is\b|\bisn't [^.;]{3,50}?[;,] it's\b|\bless an? [^.]{3,40}? than an? \b/i, "contrast frame"],
  [/\b(The result|Why|The catch|The answer|The reason|The upshot|The lesson)\? /, "question-and-slogan"],
  [/(^|[.?!] )(This|That) is (why|the reason|what makes)\b/, "restating closer"],
  [/—|(?<=\w) -- (?=\w)/, "em dash"],
];
const UNCONTRACTED = /\b(do not|does not|did not|is not|are not|was not|were not|cannot|can not|will not|would not|could not|should not|have not|has not|it is|that is|there is|what is|we will|we are|we have|we would|you will|you are|you would|let us|I am|I will|I would)\b/gi;
const CONTRACTED = /\b(don't|doesn't|didn't|isn't|aren't|wasn't|weren't|can't|won't|wouldn't|couldn't|shouldn't|haven't|hasn't|it's|that's|there's|what's|we'll|we're|we've|we'd|you'll|you're|you'd|let's|I'm|I'll|I'd)\b/gi;

function lessonFiles(): string[] {
  const out: string[] = [];
  for (const part of readdirSync(join(root, "content")).sort()) {
    if (!/^\d\d-/.test(part)) continue;
    if (partArg && part !== partArg) continue;
    for (const f of readdirSync(join(root, "content", part)).sort()) if (f.endsWith(".md")) out.push(join(root, "content", part, f));
  }
  return out;
}
function find(idOrPath: string): string | null {
  if (idOrPath.endsWith(".md")) return existsSync(resolve(idOrPath)) ? resolve(idOrPath) : null;
  for (const f of lessonFiles()) if (new RegExp(`^id: ${idOrPath}\\s*$`, "m").test(readFileSync(f, "utf8"))) return f;
  return null;
}

/** Prose only: mathematics, code, link targets and directive syntax removed, so that only words remain. */
function plain(line: string): string {
  return line
    .replace(/\$\$[^$]*\$\$/g, " X ")
    .replace(/\$[^$\n]*\$/g, "X")
    .replace(/`[^`]*`/g, "X")
    .replace(/\[\[[^\]|]*\|([^\]]*)\]\]/g, "$1")
    .replace(/\[\[([^\]]*)\]\]/g, "$1")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\{[^}]*\}/g, "")
    .replace(/[*_]/g, "");
}

interface Report { file: string; words: number; flags: { line: number; why: string; text: string }[]; morals: { line: number; text: string }[];
  contracted: number; uncontracted: number; i: number; you: number; paras: number[]; semis: number; sent: number[] }

function lint(file: string): Report {
  const src = readFileSync(file, "utf8").split("\n");
  const r: Report = { file, words: 0, flags: [], morals: [], contracted: 0, uncontracted: 0, i: 0, you: 0, paras: [], semis: 0, sent: [] };
  let fence: string | null = null, front = 0, inExample = false, para: string[] = [], paraLine = 0, display = false;
  const endPara = () => {
    if (!para.length) return;
    const text = para.join(" ");
    const sentences = text.split(/(?<=[.?!])["”)]?\s+(?=[A-Z"“(])/).filter((s) => s.trim().length > 1);
    r.paras.push(sentences.length);
    for (const st of sentences) r.sent.push(st.split(/\s+/).filter((w) => /[A-Za-z0-9]/.test(w)).length);
    const last = sentences[sentences.length - 1] ?? "";
    if (sentences.length >= 3 && last.split(/\s+/).length <= 10 && !/[?:,]$/.test(last.trim())) r.morals.push({ line: paraLine, text: last.trim() });
    para = [];
  };
  src.forEach((raw, n) => {
    const line = n + 1;
    if (raw.trim() === "---" && front < 2 && (n === 0 || front === 1)) { front++; return; }
    if (front === 1) return;
    const f = raw.match(/^\s*(`{3,})\s*(\w*)/);
    if (f) { endPara(); fence = fence ? null : f[2] || "code"; return; }
    if (fence) { if (fence === "problem" && /—/.test(raw)) r.flags.push({ line, why: "em dash", text: raw.trim().slice(0, 90) }); return; }
    if (/^\s*\$\$/.test(raw)) { const both = (raw.match(/\$\$/g) ?? []).length; if (both === 1) display = !display; endPara(); return; }
    if (display) return;
    if (/^\s*:::+/.test(raw)) { endPara(); if (/^:::+\s*example/.test(raw.trim())) inExample = true; else if (/^:::+\s*$/.test(raw.trim())) inExample = false; return; }
    if (/^\s*(#|\||::|>|---\s*$)/.test(raw) || raw.trim() === "") { endPara(); if (!/^\s*::figure/.test(raw)) return; }
    const text = plain(raw.replace(/^\s*::figure\[/, "").replace(/^\s*([-*]|\d+\.)\s+/, ""));
    r.words += text.split(/\s+/).filter((w) => /[A-Za-z]/.test(w)).length;
    for (const [re, why] of STIFF) { const m = text.match(re); if (m) r.flags.push({ line, why, text: `…${text.slice(Math.max(0, (m.index ?? 0) - 30), (m.index ?? 0) + 60).trim()}…` }); }
    // §3 "Equations and numbers in sight": a paragraph that names an equation or a law should show it or link its glossary entry.
    if (/\b(equation|formula|theorem)s?\b|\b[A-Z][a-z]+'s (law|rule|principle)\b/.test(text) && !/\$/.test(raw) && !/\[\[/.test(raw))
      r.flags.push({ line, why: "names an equation with no formula or glossary link nearby", text: `…${text.slice(Math.max(0, text.search(/equation|formula|theorem|'s (law|rule|principle)/) - 40), text.search(/equation|formula|theorem|'s (law|rule|principle)/) + 50).trim()}…` });
    if (!inExample && /^\s*\*\*[^*]{2,40}[.:]\*\*\s+\S/.test(raw)) r.flags.push({ line, why: "bold run-in label", text: raw.trim().slice(0, 60) });
    r.contracted += (text.match(CONTRACTED) ?? []).length;
    r.uncontracted += (text.match(UNCONTRACTED) ?? []).length;
    r.i += (text.match(/(^|[\s(“"])I('m|'ll|'d|'ve)?(?=[\s,.])/g) ?? []).length;
    r.you += (text.match(/\byou('ll|'re|'d|'ve|r)?\b/gi) ?? []).length;
    r.semis += (text.match(/;/g) ?? []).length;
    if (/^\s*([-*]|\d+\.)\s+/.test(raw) || /^\s*::figure/.test(raw)) { endPara(); return; }
    if (!para.length) paraLine = line;
    para.push(text.trim());
  });
  endPara();
  const turns = src.join("\n").match(/\bit turns out\b/gi)?.length ?? 0;
  if (turns > 1) r.flags.push({ line: 0, why: `"it turns out" ${turns} times`, text: "" });
  return r;
}

const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / Math.max(1, xs.length);
const sd = (xs: number[]) => { const m = mean(xs); return Math.sqrt(mean(xs.map((x) => (x - m) ** 2))); };

function summary(r: Report): string {
  const c = r.contracted + r.uncontracted ? Math.round((100 * r.contracted) / (r.contracted + r.uncontracted)) : 0;
  const k = (x: number) => ((1000 * x) / Math.max(1, r.words)).toFixed(1);
  const middling = r.paras.filter((p) => p >= 3 && p <= 5).length / Math.max(1, r.paras.length);
  return `${r.words} words · contractions ${c}% · I ${k(r.i)} · you ${k(r.you)} · semicolons ${k(r.semis)} (per 1,000 words) · ` +
    `paragraphs ${mean(r.paras).toFixed(1)} ± ${sd(r.paras).toFixed(1)} sentences, ${Math.round(100 * middling)}% of them 3 to 5 · ` +
    `sentences ${mean(r.sent).toFixed(1)} words on average, ${Math.round((100 * r.sent.filter((n) => n < 10).length) / Math.max(1, r.sent.length))}% under 10 and ${Math.round((100 * r.sent.filter((n) => n >= 25).length) / Math.max(1, r.sent.length))}% of 25 or more · ` +
    `${r.flags.length} flags · ${r.morals.length} short closers`;
}

const files = flag("--all") || partArg ? lessonFiles() : targets.map((t) => find(t) ?? (console.error(`not found: ${t}`), "")).filter(Boolean);
if (!files.length) { console.error("usage: bun scripts/voice-lint.ts <lesson-id | lesson.md> [...] | --all | --part <folder>"); process.exit(2); }
const brief = flag("--all") || !!partArg;
for (const file of files) {
  const r = lint(file);
  const name = file.replace(join(root, "content") + "/", "");
  if (brief) { console.log(`${name}: ${summary(r)}`); continue; }
  console.log(`\n${name}\n  ${summary(r)}`);
  for (const f of r.flags) console.log(`  ${String(f.line).padStart(4)}  ${f.why}: ${f.text}`);
  if (r.morals.length) {
    console.log("  Short last sentences (check that none is a moral restating its paragraph):");
    for (const m of r.morals) console.log(`  ${String(m.line).padStart(4)}  ${m.text}`);
  }
}
