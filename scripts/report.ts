#!/usr/bin/env bun
/**
 * Learner progress report, for humans and for AI agents helping the learner.
 *
 *   bun run report                      Markdown report from the local database (data/tminus.db)
 *   bun run report --json               the same as JSON
 *   bun run report --file export.json   from a progress file exported in the app (static-site users)
 *   bun run report --events             dump the raw event log as JSON lines
 *   bun run report --out report.md      write to a file instead of stdout
 */
import { existsSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { DEFAULT_DB, openDb } from "../server/db";
import { eventProblem } from "../server/events";
import { buildContent, emitContent } from "../src/build/pipeline";
import { buildReport, renderReport } from "../src/core/report";
import type { Course, ProgressEvent } from "../src/core/types";

const root = resolve(import.meta.dirname, "..");
const args = process.argv.slice(2);
const opt = (name: string) => {
  const i = args.indexOf(`--${name}`);
  if (i < 0) return undefined;
  const value = args[i + 1];
  if (!value || value.startsWith("--")) {
    console.error(`--${name} needs a path after it.`);
    process.exit(2);
  }
  return value;
};

// The course graph is needed to interpret events; build it if it is not there yet.
const courseFile = join(root, "src/generated/course.json");
if (!existsSync(courseFile)) emitContent(buildContent(root));
const course = (await Bun.file(courseFile).json()) as Course;

let events: ProgressEvent[];
let source: string;
const file = opt("file");
if (file) {
  if (!existsSync(resolve(file))) {
    console.error(`No such file: ${file}`);
    process.exit(1);
  }
  const data = await Bun.file(resolve(file)).json().catch(() => null);
  if (data?.format !== "tminus-progress" || !Array.isArray(data.events)) {
    console.error(`${file} is not a T-Minus progress export.`);
    process.exit(1);
  }
  events = data.events;
  source = file;
} else {
  const path = opt("db") ?? process.env.TMINUS_DB ?? DEFAULT_DB;
  if (!existsSync(path)) {
    console.error(`No progress database at ${path}. Start the app with \`bun run dev\` or \`bun run start\` and do some work, or pass --file <export.json>.`);
    process.exit(1);
  }
  const db = openDb(path);
  events = db.all();
  db.close();
  source = path;
}

let output: string;
if (args.includes("--events")) output = events.map((e) => JSON.stringify(e)).join("\n");
else {
  // An event the engine cannot read (hand-written, or from a damaged file) is left out, and named, rather than failing the report.
  const unreadable = events.flatMap((e) => {
    const why = eventProblem(e);
    return why ? [`${(e as { id?: unknown } | null)?.id ?? "(no id)"}: ${why}`] : [];
  });
  if (unreadable.length) {
    console.error(`Left out ${unreadable.length} event${unreadable.length === 1 ? "" : "s"} the report cannot read:\n  ${unreadable.slice(0, 20).join("\n  ")}`);
    events = events.filter((e) => !eventProblem(e));
  }
  const report = buildReport(course, events, Date.now());
  output = args.includes("--json") ? JSON.stringify(report, null, 2) : renderReport(report);
}

const out = opt("out");
if (out) {
  writeFileSync(resolve(out), output + "\n");
  console.error(`Wrote ${out} (${events.length} events from ${source})`);
} else console.log(output);
