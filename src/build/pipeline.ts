/**
 * Content pipeline: content/ (Markdown + YAML) → validated JSON for the app.
 *
 *   content/course.yaml              parts
 *   content/<part-dir>/NN-slug.md    lessons (frontmatter + body)
 *   content/<part-dir>/glossary.yaml glossary entries owned by the part
 *
 * Outputs:
 *   src/generated/course.json        the knowledge graph (bundled into the app)
 *   public/content/lessons/<id>.json one file per lesson (fetched on demand)
 *   public/content/glossary.json     full glossary
 *   public/content/search.json       search index for the command palette
 *   public/content/figures.json      figure index for the Figures page (+ figures/<part>.json, the drawings)
 */
import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { basename, dirname, join } from "node:path";
import katex from "katex";
import { parse as parseYaml } from "yaml";
import { instantiate } from "../core/problem";
import type {
  Block, CodeStepBlock, Course, FigureBundle, FigureIndex, GlossaryEntry, Inline, LessonContent, LessonKind, LessonMeta, LessonTier,
  PartMeta, ProblemTemplate, SearchItem, TermIndex, TermKind, TermShort,
} from "../core/types";
import { lessonFigures, widgetLabel, widgetTitle } from "../core/figures";
import { Diagnostics } from "./diagnostics";
import { buildFigureIndex, type WidgetInfo } from "./figure-index";
import { layoutGraph, topoOrder } from "./layout";
import { MAX_LESSON_PROBLEMS } from "../core/engine/practice";
import { fragmentBlocks, fragmentInline, lessonBody, newContext, plainText, type MdContext } from "./markdown";

const ID = /^[a-z0-9][a-z0-9-]*$/;
const TERM_KINDS: TermKind[] = ["term", "law", "theorem", "equation", "unit", "method", "device"];
/** Kinds that should show a formula on hover (or say `formula: none`). */
const FORMULA_KINDS: TermKind[] = ["law", "theorem", "equation"];
const FRONT_KEYS = new Set([
  "id", "title", "summary", "prereqs", "exercises", "minutes", "tier", "kind", "objectives", "terms", "notes", "widgets", "practice",
]);

export interface LoadedLesson {
  file: string;
  partId: string;
  index: number;
  id: string;
  title: string;
  summary: string;
  kind: LessonKind;
  tier: LessonTier;
  minutes: number;
  prereqs: string[];
  exercises: { id: string; w: number }[];
  objectives: Inline[][];
  objectivesPlain: string[];
  /** Glossary terms this lesson introduces. */
  terms: string[];
  sections: { id: string; title: string; titleTex?: string; blocks: Block[] }[];
  problems: ProblemTemplate[];
  /** Problem ids of the practice in order, when the author has chosen them. */
  practice: string[];
  termRefs: Set<string>;
  lessonRefs: Set<string>;
  widgetRefs: Map<string, number>;
  /** Coding exercises, in order, with their line (run against their checks by `bun run check`). */
  codeSteps: { block: CodeStepBlock; line: number }[];
  words: number;
  ready: boolean;
}

export interface BuildResult {
  root: string;
  diag: Diagnostics;
  course: Course | null;
  lessons: LoadedLesson[];
  contents: Map<string, LessonContent>;
  glossary: GlossaryEntry[];
  search: SearchItem[];
  assets: Map<string, string>;
  partDirs: Map<string, string>;
  /** The figure index and each part's drawings (see figure-index.ts). */
  figures: { index: FigureIndex; drawings: Map<string, FigureBundle> } | null;
  stats: { lessons: number; ready: number; problems: number; terms: number; minutes: number; words: number; widgets: number };
}

/** Each term with the lesson that introduces it and the first section of that lesson to use it (the Practice page). */
export function termIndex(contents: Map<string, LessonContent>): TermIndex {
  const out: TermIndex = [];
  for (const content of contents.values()) {
    // A question needs three other terms from the same lesson to choose among.
    if (Object.keys(content.terms).length < 4) continue;
    const mine = new Set(Object.values(content.terms).filter((t) => t.lesson === content.id).map((t) => t.id));
    const walk = (node: unknown, found: Set<string>) => {
      if (Array.isArray(node)) for (const n of node) walk(n, found);
      else if (node && typeof node === "object") {
        const o = node as Record<string, unknown>;
        if (o.t === "term" && typeof o.id === "string") found.add(o.id);
        for (const v of Object.values(o)) if (v && typeof v === "object") walk(v, found);
      }
    };
    for (const section of content.sections) {
      const found = new Set<string>();
      walk(section.blocks, found);
      for (const id of found) {
        if (!mine.delete(id)) continue;
        out.push([id, content.id, section.id]);
      }
    }
  }
  return out;
}

function readYaml(file: string, diag: Diagnostics): unknown {
  try {
    return parseYaml(readFileSync(file, "utf8"));
  } catch (e) {
    diag.error(file, `YAML does not parse: ${(e as Error).message.split("\n")[0]}`);
    return null;
  }
}

function splitFrontmatter(src: string): { front: string; body: string; bodyLine: number } | null {
  if (!src.startsWith("---")) return null;
  const end = src.indexOf("\n---", 3);
  if (end < 0) return null;
  const front = src.slice(3, end);
  const after = src.indexOf("\n", end + 1);
  const body = after < 0 ? "" : src.slice(after + 1);
  const bodyLine = src.slice(0, after + 1).split("\n").length - 1;
  return { front, body, bodyLine };
}

function countWords(node: unknown): number {
  if (Array.isArray(node)) return node.reduce((n: number, x) => n + countWords(x), 0);
  if (node && typeof node === "object") {
    const o = node as Record<string, unknown>;
    if (o.t === "text") return String(o.v).split(/\s+/).filter(Boolean).length;
    if (o.t === "math") return 1;
    let n = 0;
    for (const k in o) if (k !== "svg") n += countWords(o[k]);
    return n;
  }
  return 0;
}

/** True if any math (inline or display) appears anywhere in the node. */
function hasMath(node: unknown): boolean {
  if (Array.isArray(node)) return node.some(hasMath);
  if (node && typeof node === "object") {
    const o = node as Record<string, unknown>;
    if (o.t === "math") return true;
    for (const k in o) if (k !== "svg" && hasMath(o[k])) return true;
  }
  return false;
}

/**
 * The formula a glossary entry shows on hover, set as display math above its `short`.
 * - `formula: <TeX>` is used as written; `formula: none` says the entry has none worth showing.
 * - Otherwise, if `short` has no math and `long` opens with a display equation, that equation is used.
 */
export function glossaryFormula(
  raw: unknown, short: Block[], long: Block[] | undefined,
): { formula?: string; source: "explicit" | "fallback" | "short" | "none" | "missing" } {
  if (typeof raw === "string" && raw.trim()) {
    const v = raw.trim();
    if (v === "none") return { source: "none" };
    return { formula: v.replace(/^\$\$([\s\S]*)\$\$$/, "$1").trim(), source: "explicit" };
  }
  if (hasMath(short)) return { source: "short" };
  const first = long?.[0];
  if (first?.t === "math") return { formula: first.v.trim(), source: "fallback" };
  return { source: "missing" };
}

function hasBlock(node: unknown, type: string): boolean {
  if (Array.isArray(node)) return node.some((x) => hasBlock(x, type));
  if (node && typeof node === "object") {
    const o = node as Record<string, unknown>;
    if (o.t === type) return true;
    for (const k in o) if (hasBlock(o[k], type)) return true;
  }
  return false;
}

/**
 * KaTeX's verdict on each TeX string seen so far: null if it renders, else the error. Half the math in
 * the book repeats (the same symbol in many places), and the verdict depends only on the string.
 */
const mathChecks = new Map<string, string | null>();

function katexError(tex: string, displayMode: boolean): string | null {
  const key = (displayMode ? "D" : "I") + tex;
  let verdict = mathChecks.get(key);
  if (verdict === undefined) {
    try {
      katex.renderToString(tex, { throwOnError: true, strict: false, displayMode });
      verdict = null;
    } catch (e) {
      verdict = (e as Error).message.replace(/^KaTeX parse error: /, "");
    }
    if (mathChecks.size > 100_000) mathChecks.clear();
    mathChecks.set(key, verdict);
  }
  return verdict;
}

/** Validate every TeX fragment with KaTeX so a typo fails the build, not the page. */
function checkMath(node: unknown, file: string, where: string, diag: Diagnostics) {
  if (Array.isArray(node)) {
    for (const x of node) checkMath(x, file, where, diag);
    return;
  }
  if (!node || typeof node !== "object") return;
  const o = node as Record<string, unknown>;
  if (o.t === "math" && typeof o.v === "string") {
    const error = katexError(o.v, !("c" in o));
    if (error !== null) diag.error(file, `${where}: LaTeX error in $${o.v.slice(0, 70)}${o.v.length > 70 ? "…" : ""}$ — ${error}`);
    const stripped = o.v
      .replace(/\\(text|mathrm|textbf|textit|operatorname|mathit|mathsf|texttt)\s*\{[^}]*\}/g, " ")
      .replace(/\\[a-zA-Z]+/g, " ");
    if (/[A-Za-z]{3,}\s+[A-Za-z]{3,}\s+[A-Za-z]{2,}\s+[A-Za-z]{2,}/.test(stripped)) {
      diag.warn(file, `${where}: this math looks like prose — an unescaped "$"? → $${o.v.slice(0, 60)}…$ (write \\$ for a literal dollar sign)`);
    }
    return;
  }
  for (const k in o) if (k !== "svg") checkMath(o[k], file, where, diag);
}

/**
 * Build the whole course. With `only`, just the lessons with those ids are read, and whatever needs the rest of the
 * course (links between lessons, the glossary, the graph, the lints) is left out: for tools that look at one lesson.
 *
 * With `inFull`, every link is still checked, but the text, problems and glossary entries it says no to are not parsed:
 * others need only their ids, prerequisites and terms. For a check of one lesson or part, which reports on nothing else.
 */
export function buildContent(
  root: string,
  only?: ReadonlySet<string>,
  inFull: (partId: string, lessonId?: string) => boolean = () => true,
): BuildResult {
  const diag = new Diagnostics(root);
  const contentDir = join(root, "content");
  const courseFile = join(contentDir, "course.yaml");
  const empty: BuildResult = {
    root, diag, course: null, lessons: [], contents: new Map(), glossary: [], search: [], assets: new Map(),
    partDirs: new Map(), figures: null, stats: { lessons: 0, ready: 0, problems: 0, terms: 0, minutes: 0, words: 0, widgets: 0 },
  };
  if (!existsSync(courseFile)) {
    diag.error(courseFile, "content/course.yaml is missing.");
    return empty;
  }
  const rawCourse = readYaml(courseFile, diag) as Record<string, any> | null;
  if (!rawCourse || !Array.isArray(rawCourse.parts)) {
    diag.error(courseFile, "course.yaml needs a `parts` list.");
    return empty;
  }

  // ── parts ──
  const parts: PartMeta[] = [];
  const partDirs = new Map<string, string>();
  for (const p of rawCourse.parts as Record<string, any>[]) {
    if (!p?.id || !ID.test(p.id) || !p.dir || !p.title) {
      diag.error(courseFile, `each part needs id, dir and title (got ${JSON.stringify(p)?.slice(0, 80)}).`);
      continue;
    }
    const dir = join(contentDir, p.dir);
    if (!existsSync(dir)) {
      diag.error(courseFile, `part "${p.id}": directory content/${p.dir} does not exist.`);
      continue;
    }
    partDirs.set(p.id, dir);
    parts.push({
      id: p.id,
      title: String(p.title),
      short: String(p.short ?? p.title),
      blurb: String(p.blurb ?? "").trim(),
      hue: typeof p.hue === "number" ? p.hue : 200,
      lessons: [],
    });
  }

  // ── lessons ──
  const lessons: LoadedLesson[] = [];
  const assets = new Map<string, string>();
  const figureIds = new Map<string, string>();
  const widgetNames = listWidgets(root);
  const widgetInfos = widgetInfo(root);

  for (const part of parts) {
    const dir = partDirs.get(part.id)!;
    const files = readdirSync(dir).filter((f) => f.endsWith(".md")).sort();
    files.forEach((name, index) => {
      const file = join(dir, name);
      const src = readFileSync(file, "utf8");
      const fm = splitFrontmatter(src);
      if (!fm) {
        diag.error(file, "missing frontmatter: the file must start with a --- YAML block.");
        return;
      }
      let front: Record<string, any>;
      try {
        front = parseYaml(fm.front) ?? {};
      } catch (e) {
        diag.error(file, `frontmatter does not parse: ${(e as Error).message.split("\n")[0]}`);
        return;
      }
      for (const k of Object.keys(front)) if (!FRONT_KEYS.has(k)) diag.error(file, `unknown frontmatter key "${k}".`);
      if (typeof front.id !== "string" || !ID.test(front.id)) {
        diag.error(file, "frontmatter needs an `id` in kebab-case.");
        return;
      }
      const id: string = front.id;
      if (only && !only.has(id)) return;
      if (typeof front.title !== "string" || !front.title.trim()) diag.error(file, "frontmatter needs a `title`.");
      if (typeof front.summary !== "string" || !front.summary.trim()) diag.error(file, "frontmatter needs a one-sentence `summary`.");
      const kind: LessonKind = front.kind ?? "lesson";
      if (!["lesson", "lab", "project"].includes(kind)) diag.error(file, "`kind` must be lesson, lab or project.");
      const tier: LessonTier = front.tier ?? "core";
      if (!["core", "deep"].includes(tier)) diag.error(file, "`tier` must be core or deep.");
      const minutesOk = typeof front.minutes === "number" && Number.isFinite(front.minutes);
      if (front.minutes !== undefined && !minutesOk) diag.error(file, "`minutes` must be a number, e.g. minutes: 30.");
      const minutes = minutesOk ? (front.minutes as number) : 30;
      if (minutes < 5 || minutes > 240) diag.error(file, "`minutes` should be between 5 and 240.");
      const strList = (v: unknown, key: string): string[] => {
        if (v === undefined || v === null) return [];
        if (!Array.isArray(v) || v.some((x) => typeof x !== "string")) {
          diag.error(file, `\`${key}\` must be a list of ids.`);
          return [];
        }
        return v as string[];
      };
      const exercises: { id: string; w: number }[] = [];
      if (front.exercises != null && !Array.isArray(front.exercises)) diag.error(file, "`exercises` must be a list, e.g. exercises: [rocket-equation].");
      for (const e of Array.isArray(front.exercises) ? front.exercises : []) {
        if (typeof e === "string") exercises.push({ id: e, w: 0.5 });
        else if (e && typeof e.id === "string") exercises.push({ id: e.id, w: typeof e.w === "number" ? Math.min(1, Math.max(0.05, e.w)) : 0.5 });
        else diag.error(file, "`exercises` entries must be lesson ids or {id, w}.");
      }

      const ctx: MdContext = newContext({
        file, diag, mode: "lesson", lessonId: id, lineOffset: fm.bodyLine, assets,
        assetPrefix: `content/assets/${part.id}/`, contentDir, figureIds,
      });
      const full = inFull(part.id, id);
      const objectivesRaw = strList(front.objectives, "objectives");
      const objectives = full ? objectivesRaw.map((o) => fragmentInline(o, { ...ctx, lineOffset: 0 })) : [];
      const sections = full && fm.body.trim() ? lessonBody(fm.body, ctx, "The big picture") : [];

      const ids = new Set<string>();
      for (const p of ctx.problems) {
        if (ids.has(p.id)) diag.error(file, `duplicate problem id "${p.id}".`);
        ids.add(p.id);
      }
      const practice = strList(front.practice, "practice");
      if (full) for (const p of practice) if (!ids.has(p)) diag.error(file, `practice: "${p}" is not a problem of this lesson.`);
      if (new Set(practice).size !== practice.length) diag.error(file, "practice: a problem is listed twice.");
      if (practice.length > MAX_LESSON_PROBLEMS) diag.error(file, `practice: at most ${MAX_LESSON_PROBLEMS} problems.`);
      for (const [w, ln] of ctx.widgetRefs) {
        if (!widgetNames.has(w)) diag.error(file, `widget "${w}" does not exist (expected src/widgets/<folder>/${w}.tsx).`, ln);
      }
      checkWidgetProps(sections, file, root, diag);
      // A lab's bench or simulator keeps its own label and takes no figure number (src/core/figures.ts).
      for (const { block } of lessonFigures(sections)) {
        if (block.t === "widget") {
          const label = widgetInfos.get(block.name)?.label;
          if (label) block.label = label;
        }
      }

      const hasSteps = hasBlock(sections, "step");
      const ready = sections.length > 0 && (ctx.problems.length > 0 || (kind !== "lesson" && hasSteps));
      if (full && !ready && fm.body.trim().length > 600) {
        diag.error(file, "the lesson has text but no problem templates were found — an unclosed block (for example a multi-line $$ … $$ whose $$ are not on lines of their own, or a ::: block without its closing :::) has probably swallowed the rest of the file.");
      }
      lessons.push({
        file, partId: part.id, index, id, title: String(front.title ?? id), summary: String(front.summary ?? ""),
        kind, tier, minutes, prereqs: strList(front.prereqs, "prereqs"), exercises, objectives,
        objectivesPlain: objectives.map(plainText), terms: strList(front.terms, "terms"), sections,
        problems: ctx.problems, practice, termRefs: ctx.termRefs, lessonRefs: ctx.lessonRefs, widgetRefs: ctx.widgetRefs,
        codeSteps: ctx.codeSteps, words: countWords(sections), ready,
      });
    });
  }

  if (only) return { ...empty, lessons, partDirs };

  // ── ids, prerequisites ──
  const byId = new Map<string, LoadedLesson>();
  for (const l of lessons) {
    if (byId.has(l.id)) diag.error(l.file, `lesson id "${l.id}" is already used by ${basename(byId.get(l.id)!.file)}.`);
    else byId.set(l.id, l);
  }
  for (const l of lessons) {
    for (const p of l.prereqs) {
      if (!byId.has(p)) diag.error(l.file, `prereq "${p}" is not a lesson id.`);
      if (p === l.id) diag.error(l.file, "a lesson cannot be its own prerequisite.");
    }
    for (const e of l.exercises) {
      if (!byId.has(e.id)) diag.error(l.file, `exercises: "${e.id}" is not a lesson id.`);
      else if (e.id === l.id) diag.error(l.file, "exercises: a lesson cannot list itself (its own problems already practice it).");
    }
    for (const r of l.lessonRefs) if (!byId.has(r)) diag.error(l.file, `link to unknown lesson "lesson:${r}".`);
  }

  // ── glossary ──
  const glossary: GlossaryEntry[] = [];
  const termById = new Map<string, GlossaryEntry>();
  const planned = new Map<string, LoadedLesson>();
  for (const l of lessons) for (const t of l.terms) {
    if (!ID.test(t)) diag.error(l.file, `terms: "${t}" must be kebab-case.`);
    else if (planned.has(t) && planned.get(t) !== l) diag.warn(l.file, `term "${t}" is also introduced by ${planned.get(t)!.id}; only one lesson should own it.`);
    else planned.set(t, l);
  }
  // A part may split its glossary across files: glossary.yaml, glossary-orbits-a.yaml, …
  const glossaryFiles: { part: PartMeta; file: string }[] = [];
  for (const part of parts) {
    const dir = partDirs.get(part.id)!;
    for (const f of readdirSync(dir).filter((f) => /^glossary.*\.ya?ml$/.test(f)).sort()) glossaryFiles.push({ part, file: join(dir, f) });
  }
  const termFile = new Map<string, string>();
  for (const { part, file } of glossaryFiles) {
    const raw = readYaml(file, diag);
    if (raw === null || raw === undefined) continue;
    if (!Array.isArray(raw)) {
      diag.error(file, "a glossary file must be a list of entries.");
      continue;
    }
    const ctx = newContext({ file, diag, mode: "fragment", assets, contentDir, figureIds });
    for (const e of raw as Record<string, any>[]) {
      if (!e || typeof e.id !== "string" || !ID.test(e.id)) {
        diag.error(file, `glossary entry needs a kebab-case id (got ${JSON.stringify(e)?.slice(0, 60)}).`);
        continue;
      }
      const where = `term "${e.id}"`;
      for (const k of Object.keys(e)) if (!["id", "term", "aka", "kind", "short", "long", "see", "formula"].includes(k)) diag.error(file, `${where}: unknown key "${k}".`);
      if (termById.has(e.id)) {
        diag.error(file, `${where} is already defined in the ${termById.get(e.id)!.part} glossary.`);
        continue;
      }
      if (typeof e.term !== "string" || !e.term.trim()) diag.error(file, `${where}: needs \`term\` (the display name).`);
      if (typeof e.short !== "string" || !e.short.trim()) {
        diag.error(file, `${where}: needs a \`short\` definition (1–2 sentences).`);
        continue;
      }
      const kind: TermKind = e.kind ?? "term";
      if (!inFull(part.id)) {
        const entry: GlossaryEntry = { id: e.id, term: String(e.term ?? e.id), kind, short: [], part: part.id, usedIn: [] };
        glossary.push(entry);
        termById.set(e.id, entry);
        termFile.set(e.id, file);
        continue;
      }
      if (!TERM_KINDS.includes(kind)) diag.error(file, `${where}: kind must be one of ${TERM_KINDS.join(", ")}.`);
      for (const [k, v] of [["short", e.short], ["long", e.long], ["formula", e.formula]] as const) {
        if (typeof v === "string" && /[\x00-\x08\x0b\x0c\x0e-\x1f]/.test(v)) {
          diag.error(file, `${where}: \`${k}\` contains control characters — a LaTeX backslash was eaten by a double-quoted YAML string. Use a block scalar (|) or plain text.`);
        }
      }
      // This entry's own references (the terms become its `see`; lesson links are checked below).
      ctx.termRefs = new Set();
      ctx.lessonRefs = new Set();
      const short = fragmentBlocks(e.short, ctx, 1);
      const long = typeof e.long === "string" && e.long.trim() ? fragmentBlocks(e.long, ctx, 1) : undefined;
      if (countWords(short) > 70) diag.warn(file, `${where}: \`short\` is ${countWords(short)} words; keep the tooltip under ~50 and move detail to \`long\`.`);
      checkMath([short, long], file, where, diag);
      if (e.formula !== undefined && (typeof e.formula !== "string" || !e.formula.trim())) {
        diag.error(file, `${where}: \`formula\` must be TeX for one display equation, or \`none\`.`);
      }
      const { formula, source } = glossaryFormula(e.formula, short, long);
      if (source === "explicit") checkMath({ t: "math", v: formula }, file, `${where} formula`, diag);
      if (source === "missing" && FORMULA_KINDS.includes(kind)) {
        diag.warn(file, `${where}: this ${kind} shows no formula on hover. Add \`formula: <TeX>\`, put the math in \`short\`, or write \`formula: none\` if it has none.`);
      }
      for (const k of ["see", "aka"]) {
        if (e[k] != null && !Array.isArray(e[k])) diag.error(file, `${where}: \`${k}\` must be a list, e.g. ${k}: [${k === "see" ? "thrust" : "Isp"}].`);
      }
      for (const r of ctx.lessonRefs) if (!byId.has(r)) diag.error(file, `${where}: link to unknown lesson "lesson:${r}".`);
      const see: string[] = Array.isArray(e.see) ? e.see.map(String) : [];
      for (const r of ctx.termRefs) if (r !== e.id && !see.includes(r)) see.push(r);
      const entry: GlossaryEntry = {
        id: e.id, term: String(e.term ?? e.id), kind, aka: Array.isArray(e.aka) ? e.aka.map(String) : undefined,
        formula, short, long, see: see.length ? see : undefined, part: part.id, lesson: planned.get(e.id)?.id, usedIn: [],
      };
      glossary.push(entry);
      termById.set(e.id, entry);
      termFile.set(e.id, file);
    }
  }
  for (const g of glossary) for (const s of g.see ?? []) {
    if (!termById.has(s) && !planned.has(s)) diag.error(termFile.get(g.id)!, `term "${g.id}": see/reference to unknown term "${s}".`);
  }
  for (const l of lessons) {
    for (const t of l.terms) {
      if (!termById.has(t) && l.ready) diag.error(l.file, `term "${t}" is listed in frontmatter \`terms\` but not defined in any glossary*.yaml of this part.`);
    }
    for (const r of l.termRefs) {
      const entry = termById.get(r);
      if (entry) entry.usedIn.push(l.id);
      else if (planned.has(r)) diag.warn(l.file, `[[${r}]] is planned (owned by lesson "${planned.get(r)!.id}") but not defined yet.`);
      else diag.error(l.file, `[[${r}]] is not a glossary term. Define it in this part's glossary.yaml or fix the id.`);
    }
  }

  // ── lints for authored lessons ──
  for (const l of lessons) {
    if (!l.ready) continue;
    checkMath(l.sections, l.file, "lesson text", diag);
    for (const p of l.problems) {
      try {
        const inst = instantiate(p, l.id, 12345);
        checkMath([inst.prompt, inst.solution, inst.hints, inst.rubric], l.file, `problem "${p.id}"`, diag);
        if (inst.answerTex) checkMath({ t: "math", v: inst.answerTex }, l.file, `problem "${p.id}" answerTex`, diag);
      } catch (e) {
        diag.error(l.file, `problem "${p.id}": ${(e as Error).message}`);
      }
    }
    if (l.kind === "lesson") {
      if (l.problems.length < 4) diag.warn(l.file, `only ${l.problems.length} problem template(s); aim for 5–8 so practice and reviews have variety.`);
      if (!hasBlock(l.sections, "think")) diag.warn(l.file, "no :::think block — add at least one stop-and-think moment.");
      if (!l.problems.some((p) => p.level === 1)) diag.warn(l.file, "no level-1 problem; start practice with a direct application.");
      if (l.sections.length < 2) diag.warn(l.file, "only one section; split the lesson into 2–5 digestible sections with ## headings.");
      if (l.objectives.length === 0) diag.warn(l.file, "no `objectives` in frontmatter.");
      for (const s of l.sections) {
        const w = countWords(s.blocks);
        if (w > 900) diag.warn(l.file, `section "${s.title}" is ${w} words; split it (aim for under ~700).`);
      }
      const sectionsWithProblems = new Set(l.problems.map((p) => p.section));
      if (l.sections.length >= 3 && sectionsWithProblems.size === 1) {
        diag.warn(l.file, "all problems sit in one section; place each problem in the section that teaches its skill so practice can point back to it.");
      }
    }
  }

  // ── graph ──
  const order = topoOrder(lessons, parts, diag);
  if (!order) return { ...empty, lessons, partDirs };
  const layout = layoutGraph(lessons, parts, order);

  const totalMinutes = lessons.reduce((n, l) => n + l.minutes, 0);

  const dependents = new Map<string, string[]>();
  for (const l of lessons) for (const p of l.prereqs) {
    if (!dependents.has(p)) dependents.set(p, []);
    dependents.get(p)!.push(l.id);
  }

  const metas: Record<string, LessonMeta> = {};
  lessons.forEach((l) => {
    const pos = layout.nodes.get(l.id)!;
    metas[l.id] = {
      id: l.id, title: l.title, summary: l.summary, part: l.partId, kind: l.kind, tier: l.tier, minutes: l.minutes,
      prereqs: l.prereqs, exercises: l.exercises, dependents: dependents.get(l.id) ?? [],
      sections: l.sections.map((s) => ({ id: s.id, title: s.title, ...(s.titleTex ? { titleTex: s.titleTex } : {}) })),
      problems: l.problems.map((p) => ({ id: p.id, level: p.level, section: p.section, type: p.type, quick: p.quick })),
      ...(l.practice.length ? { practice: l.practice } : {}),
      ready: l.ready, order: order.indexOf(l.id), x: pos.x, y: pos.y, layer: pos.layer,
    };
  });
  for (const part of parts) part.lessons = lessons.filter((l) => l.partId === part.id).map((l) => l.id);

  // ── per-lesson content ──
  const contents = new Map<string, LessonContent>();
  for (const l of lessons) {
    const terms: Record<string, TermShort> = {};
    for (const r of l.termRefs) {
      const g = termById.get(r);
      if (g) terms[r] = { id: g.id, term: g.term, kind: g.kind, aka: g.aka, formula: g.formula, short: g.short, lesson: g.lesson };
    }
    contents.set(l.id, {
      id: l.id, title: l.title, summary: l.summary, part: l.partId, kind: l.kind, tier: l.tier, minutes: l.minutes,
      objectives: l.objectives, sections: l.sections, problems: l.problems, terms,
    });
  }

  // ── search ──
  const partTitle = new Map(parts.map((p) => [p.id, p.title]));
  const search: SearchItem[] = [
    ...lessons.map((l): SearchItem => ({ k: "lesson", id: l.id, title: l.title, sub: partTitle.get(l.partId) ?? "", x: `${l.summary} ${l.objectivesPlain.join(" ")}`.slice(0, 400) })),
    ...glossary.map((g): SearchItem => ({ k: "term", id: g.id, title: g.term, sub: g.kind, x: (g.aka ?? []).join(" ") })),
    ...parts.map((p): SearchItem => ({ k: "part", id: p.id, title: p.title, sub: "Part", x: p.blurb.slice(0, 200) })),
  ];

  const course: Course = {
    id: String(rawCourse.id ?? "course"),
    title: String(rawCourse.title ?? "Course"),
    tagline: String(rawCourse.tagline ?? ""),
    version: "",
    totalMinutes,
    parts,
    lessons: metas,
    order,
    graph: { width: layout.width, height: layout.height },
  };
  const hashInput = JSON.stringify([course, [...contents.values()], glossary]);
  course.version = Bun.hash(hashInput).toString(36).slice(0, 10);

  // ── figure index ──
  const byPart = new Map(parts.map((p) => [p.id, [] as LoadedLesson[]]));
  for (const l of lessons) byPart.get(l.partId)?.push(l);
  const inOrder = parts.flatMap((p) => byPart.get(p.id) ?? []).filter((l) => l.ready);
  const figures = buildFigureIndex(inOrder, widgetInfos, course.version);

  return {
    root, diag, course, lessons, contents, glossary, search, assets, partDirs, figures,
    stats: {
      lessons: lessons.length,
      ready: lessons.filter((l) => l.ready).length,
      problems: lessons.reduce((n, l) => n + l.problems.length, 0),
      terms: glossary.length,
      minutes: totalMinutes,
      words: lessons.reduce((n, l) => n + l.words, 0),
      widgets: widgetNames.size,
    },
  };
}

/** Widgets with named presets: make sure the preset a lesson asks for exists. */
function checkWidgetProps(node: unknown, file: string, root: string, diag: Diagnostics) {
  if (Array.isArray(node)) {
    for (const x of node) checkWidgetProps(x, file, root, diag);
    return;
  }
  if (!node || typeof node !== "object") return;
  const o = node as Record<string, any>;
  if (o.t === "widget" && o.name === "circuit-lab" && typeof o.props?.circuit === "string") {
    const preset = join(root, "src/widgets/electronics/circuits", `${o.props.circuit}.ts`);
    if (!existsSync(preset)) diag.error(file, `circuit-lab preset "${o.props.circuit}" not found (expected src/widgets/electronics/circuits/${o.props.circuit}.ts).`);
    return;
  }
  for (const k in o) if (k !== "svg") checkWidgetProps(o[k], file, root, diag);
}

/** Each widget's own label (its frame's kicker, if not the default) and its title where written plainly. */
export function widgetInfo(root: string): Map<string, WidgetInfo> {
  const dir = join(root, "src/widgets");
  const out = new Map<string, WidgetInfo>();
  if (!existsSync(dir)) return out;
  for (const folder of readdirSync(dir)) {
    const p = join(dir, folder);
    if (folder === "lib" || !statSync(p).isDirectory()) continue;
    for (const f of readdirSync(p)) {
      if (!f.endsWith(".tsx") || f.startsWith("_") || f.endsWith(".test.tsx")) continue;
      const src = readFileSync(join(p, f), "utf8");
      out.set(f.slice(0, -4), { label: widgetLabel(src), title: widgetTitle(src) });
    }
  }
  return out;
}

/** Widget names = file basenames under src/widgets/<folder>/ (excluding lib/ and _private files). */
export function listWidgets(root: string): Set<string> {
  const dir = join(root, "src/widgets");
  const out = new Set<string>();
  if (!existsSync(dir)) return out;
  for (const folder of readdirSync(dir)) {
    const p = join(dir, folder);
    if (folder === "lib" || !statSync(p).isDirectory()) continue;
    for (const f of readdirSync(p)) {
      if (f.endsWith(".tsx") && !f.startsWith("_") && !f.endsWith(".test.tsx")) out.add(f.slice(0, -4));
    }
  }
  return out;
}

function writeJson(file: string, data: unknown) {
  mkdirSync(dirname(file), { recursive: true });
  const next = JSON.stringify(data);
  // Skip unchanged files so the dev server does not reload needlessly.
  if (existsSync(file) && readFileSync(file, "utf8") === next) return;
  writeFileSync(file, next);
}

export function emitContent(result: BuildResult) {
  if (!result.course) return;
  const { root } = result;
  const pub = join(root, "public/content");
  const lessonsDir = join(pub, "lessons");
  mkdirSync(lessonsDir, { recursive: true });
  const keep = new Set<string>();
  for (const [id, content] of result.contents) {
    keep.add(`${id}.json`);
    writeJson(join(lessonsDir, `${id}.json`), content);
  }
  for (const f of readdirSync(lessonsDir)) if (!keep.has(f)) rmSync(join(lessonsDir, f));
  writeJson(join(pub, "glossary.json"), result.glossary);
  writeJson(join(pub, "search.json"), result.search);
  writeJson(join(pub, "terms.json"), termIndex(result.contents));
  if (result.figures) {
    writeJson(join(pub, "figures.json"), result.figures.index);
    const figDir = join(pub, "figures");
    mkdirSync(figDir, { recursive: true });
    const keepFig = new Set<string>();
    for (const [part, bundle] of result.figures.drawings) {
      keepFig.add(`${part}.json`);
      writeJson(join(figDir, `${part}.json`), bundle);
    }
    for (const f of readdirSync(figDir)) if (!keepFig.has(f)) rmSync(join(figDir, f));
  }
  for (const [abs, rel] of result.assets) {
    const dest = join(root, "public", rel);
    mkdirSync(dirname(dest), { recursive: true });
    copyFileSync(abs, dest);
  }
  writeJson(join(root, "src/generated/course.json"), result.course);
}
