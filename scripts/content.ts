#!/usr/bin/env bun
/**
 * Content CLI.
 *
 *   bun run content                 build content → src/generated + public/content + public/search
 *   bun run check                   validate everything (no output files); exit 1 on errors. Runs every
 *                                   code step's reference solution against its checks (MicroPython).
 *   bun run check --part propulsion only report problems in that part's folder
 *   bun run check --lesson rocket-equation
 *   bun scripts/content.ts watch    rebuild on every change under content/
 *   bun scripts/content.ts graph    print the course outline (parts → lessons → prereqs)
 *   bun scripts/content.ts sample <lesson-id> [--n 2] [--problem <id>]
 *                                   print concrete variants of a lesson's problems (prompt, answer, solution)
 */
import { readFileSync, readdirSync, watch } from "node:fs";
import { britishIn } from "./spelling.ts";
import { join, resolve } from "node:path";
import { checkCodeSteps } from "../src/build/codelab-check";
import { buildContent, emitContent, type BuildResult } from "../src/build/pipeline";
import { closeTextIndex, emitTextIndex } from "../src/build/search-index";
import { blockText } from "../src/build/text";
import { formatMinutes, formatNumber } from "../src/core/format";
import { instantiate } from "../src/core/problem";

const root = resolve(import.meta.dirname, "..");
const args = process.argv.slice(2);
const cmd = args[0] && !args[0].startsWith("-") ? args[0] : "build";
const flag = (name: string): string[] => {
  const out: string[] = [];
  args.forEach((a, i) => {
    if (a === `--${name}` && args[i + 1]) out.push(args[i + 1]!);
  });
  return out;
};
const quiet = args.includes("--quiet");
const noWarn = args.includes("--no-warnings");

function summarize(r: BuildResult, scope?: (file: string) => boolean) {
  const filter = scope ? (d: { file: string }) => scope(d.file) : undefined;
  const text = r.diag.format({ warnings: !noWarn, filter });
  if (text.trim()) console.log(text);
  const errors = r.diag.errors.filter((d) => !filter || filter(d)).length;
  const warnings = r.diag.warnings.filter((d) => !filter || filter(d)).length;
  const s = r.stats;
  if (!quiet && scope) {
    console.log(`\nchecked ${s.ready} lesson${s.ready === 1 ? "" : "s"} · ${s.problems} problem templates · ${Math.round(s.words / 1000)}k words`);
  } else if (!quiet) {
    console.log(
      `\n${s.ready}/${s.lessons} lessons authored · ${s.problems} problem templates · ${s.terms} glossary terms · ` +
        `${s.widgets} widgets · ${Math.round(s.words / 1000)}k words · ${formatMinutes(s.minutes)} of study`,
    );
  }
  const color = errors ? "\x1b[31m" : warnings ? "\x1b[33m" : "\x1b[32m";
  console.log(`${color}${errors} error${errors === 1 ? "" : "s"}, ${warnings} warning${warnings === 1 ? "" : "s"}\x1b[0m${scope ? " (in the selected scope)" : ""}`);
  return errors;
}

function scopeFilter(r: BuildResult): ((file: string) => boolean) | undefined {
  const partIds = flag("part");
  const lessonIds = flag("lesson");
  if (!partIds.length && !lessonIds.length) return undefined;
  const dirs: string[] = [];
  for (const p of partIds) {
    const dir = r.partDirs.get(p);
    if (!dir) {
      console.error(`Unknown part "${p}". Parts: ${[...r.partDirs.keys()].join(", ")}`);
      process.exit(2);
    }
    dirs.push(dir + "/");
  }
  const files = new Set<string>();
  for (const id of lessonIds) {
    const l = r.lessons.find((x) => x.id === id);
    if (!l) {
      console.error(`Unknown lesson "${id}".`);
      process.exit(2);
    }
    files.add(l.file);
  }
  return (file) => files.has(file) || dirs.some((d) => file.startsWith(d));
}

if (cmd === "build") {
  const t0 = performance.now();
  const r = buildContent(root);
  emitContent(r);
  const errors = summarize(r);
  if (!quiet) console.log(`content built in ${(performance.now() - t0).toFixed(0)} ms`);
  try {
    const s = await emitTextIndex(r);
    if (s && !quiet) console.log(`text search: ${s.records} records, ${s.skipped ? "unchanged" : `${s.files} files, ${Math.round(s.bytes / 1024)} KB`} (${s.ms.toFixed(0)} ms)`);
  } catch (err) {
    console.error("\x1b[33mtext search index not built:\x1b[0m", (err as Error).message);
  } finally {
    await closeTextIndex();
  }
  // Still emit what we can, but fail CI.
  process.exit(errors && args.includes("--strict") ? 1 : 0);
} else if (cmd === "check") {
  // A check of one lesson or part reads the rest of the course only for its ids, prerequisites and terms.
  const partIds = flag("part");
  const lessonIds = flag("lesson");
  const all = !partIds.length && !lessonIds.length;
  const r = buildContent(root, undefined, (part, lesson) => all || partIds.includes(part) || (!!lesson && lessonIds.includes(lesson)));
  const scope = scopeFilter(r);
  // House style (AUTHORING.md §3, rule 13): American spelling in everything a reader sees.
  const contentDir = join(root, "content");
  const walkContent = (dir: string): string[] =>
    readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walkContent(join(dir, e.name)) : [join(dir, e.name)]));
  for (const file of walkContent(contentDir)) {
    if ((!/\.md$/.test(file) && !/glossary[^/]*\.ya?ml$/.test(file)) || (scope && !scope(file))) continue;
    for (const hit of britishIn(file, readFileSync(file, "utf8"))) {
      r.diag.warn(file, `British spelling: ${hit.words.join(", ")} (\`bun scripts/spelling.ts --write <file>\` fixes it)`, hit.line);
    }
  }
  // Coding labs: every reference solution must pass its own checks in the interpreter the site ships.
  const ran = await checkCodeSteps(r.lessons.filter((l) => !scope || scope(l.file)), r.diag);
  if (ran.steps && !quiet) console.log(`code steps: ${ran.steps} run against their checks in ${(ran.ms / 1000).toFixed(1)} s`);
  const errors = summarize(r, scope);
  process.exit(errors ? 1 : 0);
} else if (cmd === "watch") {
  let timer: ReturnType<typeof setTimeout> | null = null;
  // The text search index is slower to build than the content and nobody needs it within the
  // second: rebuild it from the latest content once edits have paused, one build at a time.
  let latest: BuildResult | null = null;
  let indexTimer: ReturnType<typeof setTimeout> | null = null;
  let indexing = false;
  const reindex = async () => {
    if (indexing) return scheduleIndex();
    const r = latest;
    if (!r) return;
    indexing = true;
    try {
      const s = await emitTextIndex(r);
      if (s && !s.skipped) console.log(`[search] index rebuilt in ${s.ms.toFixed(0)} ms: ${s.records} records, ${Math.round(s.bytes / 1024)} KB`);
    } catch (err) {
      console.error("[search] index not rebuilt:", (err as Error).message);
    } finally {
      indexing = false;
    }
  };
  const scheduleIndex = () => {
    if (indexTimer) clearTimeout(indexTimer);
    indexTimer = setTimeout(reindex, 2000);
  };
  const run = () => {
    const t0 = performance.now();
    try {
      const r = buildContent(root);
      emitContent(r);
      const e = r.diag.errors.length;
      const w = r.diag.warnings.length;
      if (e) console.log(r.diag.format({ warnings: false }));
      console.log(`[content] rebuilt in ${(performance.now() - t0).toFixed(0)} ms — ${e} errors, ${w} warnings`);
      if (r.course) {
        latest = r;
        scheduleIndex();
      }
    } catch (err) {
      console.error("[content] build crashed:", err);
    }
  };
  run();
  const schedule = () => {
    if (timer) clearTimeout(timer);
    timer = setTimeout(run, 150);
  };
  watch(join(root, "content"), { recursive: true }, schedule);
  // The content build needs to know which figures and circuit presets exist, not what is in them:
  // rebuild when a file under src/widgets appears or disappears, not on every edit to a figure.
  const figureFiles = () => {
    const out: string[] = [];
    const walk = (dir: string) => {
      for (const entry of readdirSync(dir, { withFileTypes: true })) {
        if (entry.isDirectory()) walk(join(dir, entry.name));
        else out.push(join(dir, entry.name));
      }
    };
    walk(join(root, "src/widgets"));
    return out.sort().join("\n");
  };
  let known = figureFiles();
  watch(join(root, "src/widgets"), { recursive: true }, () => {
    const now = figureFiles();
    if (now === known) return;
    known = now;
    schedule();
  });
} else if (cmd === "graph") {
  const r = buildContent(root);
  if (!r.course) {
    summarize(r);
    process.exit(1);
  }
  for (const part of r.course.parts) {
    const mins = part.lessons.reduce((n, id) => n + r.course!.lessons[id]!.minutes, 0);
    console.log(`\n\x1b[1m${part.title}\x1b[0m  [${part.id}] — ${part.lessons.length} lessons, ${formatMinutes(mins)}`);
    for (const id of part.lessons) {
      const l = r.course.lessons[id]!;
      const mark = l.ready ? "●" : "○";
      const tags = [l.kind !== "lesson" ? l.kind : "", l.tier === "deep" ? "deep" : ""].filter(Boolean).join(",");
      console.log(`  ${mark} ${l.id}${tags ? ` (${tags})` : ""} — ${l.title}${l.prereqs.length ? `  ← ${l.prereqs.join(", ")}` : ""}`);
    }
  }
  console.log();
} else if (cmd === "sample") {
  const id = args[1];
  const r = buildContent(root, new Set([id ?? ""]));
  const lesson = r.lessons.find((l) => l.id === id);
  if (!lesson) {
    console.error(`Unknown lesson "${id}". Usage: bun scripts/content.ts sample <lesson-id> [--n 2] [--problem <id>]`);
    process.exit(2);
  }
  const n = Number(flag("n")[0] ?? 2);
  const only = flag("problem");
  for (const p of lesson.problems) {
    if (only.length && !only.includes(p.id)) continue;
    console.log(`\n\x1b[1m${p.id}\x1b[0m  (${p.type}, level ${p.level}, section "${p.section}"${p.quick ? ", quick" : ""})`);
    for (let k = 0; k < n; k++) {
      try {
        const inst = instantiate(p, lesson.id, 1000 + k * 7919);
        console.log(`\x1b[36m— variant ${k + 1}\x1b[0m`);
        console.log(blockText(inst.prompt, "  "));
        if (inst.type === "numeric") console.log(`  \x1b[32mANSWER\x1b[0m ${formatNumber(inst.value!, "5")}${inst.unit ? " " + inst.unit : ""}   (exact ${inst.value})`);
        if (inst.type === "expression") console.log(`  \x1b[32mANSWER\x1b[0m ${inst.expr}`);
        for (const [i, part] of (inst.steps ?? []).entries()) {
          console.log(`  STEP ${i + 1} (${part.type}) ${blockText(part.prompt).trim()}`);
          console.log(`  \x1b[32mANSWER\x1b[0m ${part.type === "numeric" ? `${formatNumber(part.value!, "5")}${part.unit ? " " + part.unit : ""}` : part.expr}`);
        }
        if (k === 0) {
          for (const h of inst.hints) console.log(`  HINT ${blockText(h).trim()}`);
          console.log("  SOLUTION");
          console.log(blockText(inst.solution, "    "));
          for (const rb of inst.rubric) console.log(`  RUBRIC ${blockText(rb).trim()}`);
        }
      } catch (e) {
        console.log(`  \x1b[31mERROR\x1b[0m ${(e as Error).message}`);
      }
    }
  }
  const mine = r.diag.items.filter((d) => d.file === lesson.file);
  if (mine.length) console.log(r.diag.format({ filter: (d) => d.file === lesson.file }));
} else {
  console.error(`Unknown command "${cmd}". Use: build | check | watch | graph | sample`);
  process.exit(2);
}
