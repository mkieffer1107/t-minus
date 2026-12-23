/**
 * Markdown → content AST.
 *
 * Lessons are written in Markdown with a few extensions (see AUTHORING.md):
 *   - `$inline$` and `$$display$$` math
 *   - `[[term-id]]` / `[[term-id|shown text]]` glossary references
 *   - `[text](lesson:other-lesson)` and `[text](term:term-id)` links
 *   - `:::think`, `:::example`, `:::key` … container blocks
 *   - `::widget{name="…"}` interactive figures
 *   - ```problem fenced YAML blocks
 *
 * We parse with remark at build time and emit a small JSON AST, so the browser
 * never ships a Markdown parser.
 */
import { readFileSync, existsSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import remarkDirective from "remark-directive";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import remarkParse from "remark-parse";
import { unified } from "unified";
import { parse as parseYaml } from "yaml";
import { MAX_TIME_LIMIT_MS, providedNames, resolveUses } from "../core/codelab";
import type { Ask, Block, CalloutKind, CodeStepBlock, Inline, ProblemTemplate } from "../core/types";
import type { Diagnostics } from "./diagnostics";
import { compileAsk, compileProblem } from "./problems";

const processor = unified().use(remarkParse).use(remarkGfm).use(remarkMath).use(remarkDirective);

/* eslint-disable @typescript-eslint/no-explicit-any */
type MdNode = any;

const CALLOUTS: CalloutKind[] = ["key", "note", "warning", "aside", "intuition", "rule", "recap", "sim", "bench"];
const TERM_REF = /\[\[([a-z0-9][a-z0-9-]*)(?:\|([^\]]+))?\]\]/g;

export interface MdContext {
  file: string;
  /** Line offset of this fragment inside `file` (for error messages). */
  lineOffset: number;
  source: string;
  diag: Diagnostics;
  mode: "lesson" | "fragment";
  lessonId?: string;
  termRefs: Set<string>;
  lessonRefs: Set<string>;
  widgetRefs: Map<string, number>;
  problems: ProblemTemplate[];
  section: string;
  counters: { think: number; step: number };
  /** The lab step being parsed, if any (code steps must sit inside one). */
  currentStep?: { number: number; code: CodeStepBlock[] };
  /** Every code step in the lesson so far, in order, with the line it starts on. */
  codeSteps: { block: CodeStepBlock; line: number }[];
  /** Raster assets to copy: absolute source → public path. */
  assets: Map<string, string>;
  assetPrefix: string;
  /** The content folder: a figure must be inside it. */
  contentDir?: string;
  /** Every id in the drawings so far → the drawing's file (drawings share one page, so ids must be unique). */
  figureIds: Map<string, string>;
}

export function newContext(init: Pick<MdContext, "file" | "diag" | "mode"> & Partial<MdContext>): MdContext {
  return {
    lineOffset: 0,
    source: "",
    termRefs: new Set(),
    lessonRefs: new Set(),
    widgetRefs: new Map(),
    problems: [],
    section: "intro",
    counters: { think: 0, step: 0 },
    codeSteps: [],
    assets: new Map(),
    assetPrefix: "",
    figureIds: new Map(),
    ...init,
  };
}

const line = (node: MdNode, ctx: MdContext) => (node?.position?.start?.line ?? 1) + ctx.lineOffset;

function err(ctx: MdContext, node: MdNode, message: string) {
  ctx.diag.error(ctx.file, message, line(node, ctx));
}

const BAR_IN_TABLE =
  "This table's rows do not have the same number of cells, so it will print wrong. A `|` inside a formula ends the cell: in a table, write \\lvert x \\rvert, not |x|.";

// ───────────────────────────── inline ─────────────────────────────

function textWithTerms(value: string, ctx: MdContext): Inline[] {
  const out: Inline[] = [];
  let last = 0;
  for (const m of value.matchAll(TERM_REF)) {
    if (m.index! > last) out.push({ t: "text", v: value.slice(last, m.index) });
    const id = m[1]!;
    ctx.termRefs.add(id);
    // No custom text → the renderer shows the glossary's own name for the term.
    out.push({ t: "term", id, c: m[2] ? [{ t: "text", v: m[2] }] : [] });
    last = m.index! + m[0].length;
  }
  if (last < value.length) out.push({ t: "text", v: value.slice(last) });
  return out;
}

export function inlines(nodes: MdNode[], ctx: MdContext): Inline[] {
  const out: Inline[] = [];
  for (const n of nodes) {
    switch (n.type) {
      case "text":
        out.push(...textWithTerms(n.value, ctx));
        break;
      case "emphasis":
        out.push({ t: "em", c: inlines(n.children, ctx) });
        break;
      case "strong":
        out.push({ t: "strong", c: inlines(n.children, ctx) });
        break;
      case "delete":
        out.push({ t: "del", c: inlines(n.children, ctx) });
        break;
      case "inlineCode":
        out.push({ t: "code", v: n.value });
        break;
      case "inlineMath":
        out.push({ t: "math", v: n.value });
        break;
      case "break":
        out.push({ t: "br" });
        break;
      case "link": {
        const url: string = n.url ?? "";
        const c = inlines(n.children, ctx);
        if (url.startsWith("lesson:")) {
          const id = url.slice(7);
          ctx.lessonRefs.add(id);
          out.push({ t: "lesson", id, c });
        } else if (url.startsWith("term:")) {
          const id = url.slice(5);
          ctx.termRefs.add(id);
          out.push({ t: "term", id, c });
        } else if (/^https?:\/\//.test(url)) {
          out.push({ t: "link", href: url, c });
        } else {
          err(ctx, n, `Unsupported link target "${url}". Use lesson:<id>, term:<id>, or an https:// URL.`);
        }
        break;
      }
      case "textDirective": {
        // remark-directive treats ":word" as a directive; in prose it is just text.
        const s = n.position ? ctx.source.slice(n.position.start.offset, n.position.end.offset) : `:${n.name}`;
        out.push(...textWithTerms(s, ctx));
        break;
      }
      case "html": {
        if (/^<br\s*\/?>$/i.test(n.value.trim())) out.push({ t: "br" });
        else err(ctx, n, `Raw HTML is not supported (${n.value.slice(0, 40)}). Use Markdown, math, or a directive.`);
        break;
      }
      case "image":
        err(ctx, n, "Images must be on their own line (not inside a sentence).");
        break;
      case "footnoteReference":
        err(ctx, n, "Footnotes are not supported; use an :::aside block.");
        break;
      case "linkReference":
      case "imageReference": {
        const s = n.position ? ctx.source.slice(n.position.start.offset, n.position.end.offset) : "";
        out.push(...textWithTerms(s, ctx));
        break;
      }
      default:
        err(ctx, n, `Unsupported inline element "${n.type}".`);
    }
  }
  // merge adjacent text nodes
  const merged: Inline[] = [];
  for (const i of out) {
    const prev = merged[merged.length - 1];
    if (i.t === "text" && prev?.t === "text") prev.v += i.v;
    else merged.push(i);
  }
  return joinTermRefs(merged, ctx, nodes[0]);
}

const OPEN_REF = /\[\[([a-z0-9][a-z0-9-]*)\|([^\]]*)$/;

/**
 * A reference whose shown text holds math or emphasis, `[[eb-n0|$E_b/N_0$]]`, arrives in pieces: text
 * ending in "[[eb-n0|", the math, then text starting with "]]". Put it back together. Text that still
 * holds "[[" afterwards is a reference the reader would see as typed.
 */
function joinTermRefs(list: Inline[], ctx: MdContext, at: MdNode): Inline[] {
  const rest = list.slice();
  const out: Inline[] = [];
  while (rest.length) {
    const n = rest.shift()!;
    const open = n.t === "text" ? OPEN_REF.exec(n.v) : null;
    const close = open ? rest.findIndex((m) => m.t === "text" && m.v.includes("]]")) : -1;
    if (!open || close < 0 || n.t !== "text") {
      if (n.t === "text" && n.v.includes("[[")) {
        const shown = n.v.slice(n.v.indexOf("[["), n.v.indexOf("[[") + 40).split("\n")[0];
        err(ctx, at, `"${shown}…" is not a glossary reference, so the reader would see it as typed. Write [[term-id]] or [[term-id|shown text]], with a lower-case id, closed with ]] on the same line.`);
      }
      out.push(n);
      continue;
    }
    const end = rest[close] as Extract<Inline, { t: "text" }>;
    const cut = end.v.indexOf("]]");
    const c: Inline[] = [...rest.slice(0, close)];
    if (open[2]) c.unshift({ t: "text", v: open[2] });
    if (cut > 0) c.push({ t: "text", v: end.v.slice(0, cut) });
    if (open.index > 0) out.push({ t: "text", v: n.v.slice(0, open.index) });
    ctx.termRefs.add(open[1]!);
    out.push({ t: "term", id: open[1]!, c });
    rest.splice(0, close + 1);
    if (end.v.length > cut + 2) rest.unshift({ t: "text", v: end.v.slice(cut + 2) });
  }
  return out;
}

export function plainText(nodes: Inline[]): string {
  return nodes
    .map((n) => {
      if (n.t === "text" || n.t === "code") return n.v;
      if (n.t === "math") return n.v;
      if (n.t === "br") return " ";
      return plainText(n.c);
    })
    .join("");
}

// ───────────────────────────── blocks ─────────────────────────────

function isDisplayMath(n: MdNode, ctx: MdContext): boolean {
  if (n.type !== "inlineMath" || !n.position) return false;
  return ctx.source.slice(n.position.start.offset, n.position.start.offset + 2) === "$$";
}

function trimInline(nodes: Inline[]): Inline[] {
  const out = nodes.slice();
  while (out.length && (out[0]!.t === "br" || (out[0]!.t === "text" && !(out[0] as { v: string }).v.trim()))) out.shift();
  while (out.length) {
    const last = out[out.length - 1]!;
    if (last.t === "br" || (last.t === "text" && !last.v.trim())) out.pop();
    else break;
  }
  if (out[0]?.t === "text") out[0] = { t: "text", v: out[0].v.replace(/^\s+/, "") };
  const last = out[out.length - 1];
  if (last?.t === "text") out[out.length - 1] = { t: "text", v: last.v.replace(/\s+$/, "") };
  return out;
}

function paragraph(node: MdNode, ctx: MdContext): Block[] {
  const kids: MdNode[] = node.children;
  if (kids.length === 1 && kids[0].type === "image") return [figureFromImage(kids[0], ctx)];
  const out: Block[] = [];
  let run: MdNode[] = [];
  const flush = () => {
    const c = trimInline(inlines(run, ctx));
    if (c.length) out.push({ t: "p", c });
    run = [];
  };
  for (const k of kids) {
    if (isDisplayMath(k, ctx)) {
      flush();
      out.push({ t: "math", v: k.value });
    } else run.push(k);
  }
  flush();
  return out;
}

/** Elements that run code or hold a page of HTML inside a drawing. */
const ACTIVE_ELEMENT = /<(script|foreignObject|iframe|embed|object)\b/gi;
const TAG = /<[A-Za-z][^>]*>/g;
/** An attribute in a tag: name, then the value double-quoted, single-quoted or bare. */
const ATTR = /\s([^\s"'=<>/]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+))/g;

/** True for a value that a browser would run as script when followed (entities and spaces do not hide it). */
function scriptUrl(value: string): boolean {
  const char = (n: number) => (n > 0 && n <= 0x10ffff ? String.fromCodePoint(n) : "");
  const v = value
    .replace(/&#x([0-9a-f]+);?/gi, (_, h: string) => char(parseInt(h, 16)))
    .replace(/&#(\d+);?/g, (_, d: string) => char(Number(d)))
    .replace(/&colon;?/gi, ":")
    .replace(/[\s\x00-\x1f]+/g, "")
    .toLowerCase();
  return /^(javascript|vbscript):|^data:text\/html/.test(v);
}

/** What in a drawing could run code in the page (it is inserted as it is): none of it belongs in a figure. */
export function svgDangers(svg: string): string[] {
  const found = new Set<string>();
  const s = svg.replace(/<!--[\s\S]*?-->/g, "");
  for (const m of s.matchAll(ACTIVE_ELEMENT)) found.add(`a <${m[1]}> element`);
  for (const [tag] of s.matchAll(TAG)) {
    for (const [, name, dq, sq, bare] of tag.matchAll(ATTR)) {
      if (/^on/i.test(name!)) found.add(`an event handler (${name}=…)`);
      else if (scriptUrl(dq ?? sq ?? bare ?? "")) found.add(`a script link (${name}=…)`);
    }
  }
  return [...found];
}

/**
 * Path data in a drawing that a browser cannot read. It says nothing: it draws the path as far as the fault and drops
 * the rest. Answers with the text at each fault.
 */
export function svgBadPaths(svg: string): string[] {
  const bad: string[] = [];
  for (const [tag] of svg.replace(/<!--[\s\S]*?-->/g, "").matchAll(TAG)) {
    if (!/^<path\b/i.test(tag)) continue;
    for (const [, name, dq, sq, bare] of tag.matchAll(ATTR)) {
      if (name !== "d") continue;
      const d = dq ?? sq ?? bare ?? "";
      const at = d.search(/[^MLHVCSQTAZ\d.,eE\s+-]/i);
      if (at >= 0) bad.push(d.slice(d.lastIndexOf(" ", at) + 1, at + 24).trim().split("\n").pop()!);
      else if (d.trim() && !/^\s*m/i.test(d)) bad.push(`${d.trim().slice(0, 24)} (a path starts with M)`);
    }
  }
  return bad;
}

/** The ids a drawing defines, in order. */
function svgIds(svg: string): string[] {
  const ids: string[] = [];
  for (const [tag] of svg.replace(/<!--[\s\S]*?-->/g, "").matchAll(TAG)) {
    for (const [, name, dq, sq, bare] of tag.matchAll(ATTR)) if (name === "id") ids.push(dq ?? sq ?? bare ?? "");
  }
  return ids;
}

export function sanitizeSvg(svg: string): string {
  let s = svg
    .replace(/<\?xml[\s\S]*?\?>/g, "")
    .replace(/<!DOCTYPE[\s\S]*?>/gi, "")
    .replace(/<!--[\s\S]*?-->/g, "")
    // A browser shows a drawing's title when the pointer rests on it, and it often says in words what the
    // questions beside it ask for. Screen readers get the figure's alt text.
    .replace(/<(title|desc)\b[\s\S]*?<\/\1\s*>\s*/gi, "")
    .replace(/<(script|foreignObject|iframe|embed|object)\b[\s\S]*?<\/\1\s*>/gi, "")
    .replace(/<\/?(script|foreignObject|iframe|embed|object)\b[^>]*>/gi, "")
    .replace(TAG, (tag) =>
      tag.replace(ATTR, (whole, name: string, dq?: string, sq?: string, bare?: string) =>
        /^on/i.test(name) ? "" : scriptUrl(dq ?? sq ?? bare ?? "") ? ` ${name}="#"` : whole,
      ),
    )
    .trim();
  // Let CSS size the figure: keep viewBox, drop fixed width/height on the root.
  s = s.replace(/<svg\b([^>]*)>/i, (_m, attrs: string) => {
    if (!/viewBox/i.test(attrs)) return `<svg${attrs}>`;
    return `<svg${attrs.replace(/\s(width|height)\s*=\s*("[^"]*"|'[^']*')/gi, "")}>`;
  });
  return s;
}

function loadFigure(src: string, node: MdNode, ctx: MdContext): { svg?: string; src?: string; name?: string } {
  if (/^https?:\/\//.test(src)) {
    err(ctx, node, "Remote images are not allowed; add the file under the part's figures/ folder.");
    return {};
  }
  const abs = join(dirname(ctx.file), src);
  // A path out of content/ would copy (or inline) a file from anywhere on the disk into the site.
  if (ctx.contentDir && /^\.\.([/\\]|$)/.test(relative(ctx.contentDir, abs))) {
    err(ctx, node, `Figure ${src} is outside the content folder; put it in this part's figures/ folder.`);
    return {};
  }
  if (!existsSync(abs)) {
    err(ctx, node, `Figure not found: ${src}`);
    return {};
  }
  const name = src.replace(/^.*\//, "").replace(/\.[a-z]+$/i, "");
  if (src.toLowerCase().endsWith(".svg")) {
    const raw = readFileSync(abs, "utf8");
    const dangers = svgDangers(raw);
    if (dangers.length) {
      err(ctx, node, `Figure ${src} holds ${dangers.join(", ")}. A drawing is put into the page as it is, so it must not run anything: take ${dangers.length > 1 ? "them" : "it"} out.`);
    }
    const paths = svgBadPaths(raw);
    if (paths.length) err(ctx, node, `Figure ${src}: a browser cannot read the path data at "${paths.join('", "')}", and drops the rest of that path.`);
    const seen = new Set<string>();
    for (const id of svgIds(raw)) {
      const other = ctx.figureIds.get(id);
      if (seen.has(id)) err(ctx, node, `Figure ${src} uses the id "${id}" twice; ids must be unique.`);
      else if (other && other !== abs) {
        err(ctx, node, `Figure ${src} uses the id "${id}", which ${ctx.contentDir ? relative(ctx.contentDir, other) : other} also uses. Every drawing shares the page with others, so prefix its ids with a tag of its own (fbd-ah, not ah).`);
      }
      seen.add(id);
      if (!other) ctx.figureIds.set(id, abs);
    }
    return { svg: sanitizeSvg(raw), name };
  }
  const pub = `${ctx.assetPrefix}${src.replace(/^\.\//, "")}`;
  ctx.assets.set(abs, pub);
  return { src: pub, name };
}

function figureFromImage(n: MdNode, ctx: MdContext): Block {
  const caption = n.title ? fragmentInline(n.title, ctx, n) : undefined;
  return { t: "figure", ...loadFigure(n.url, n, ctx), alt: n.alt || undefined, caption };
}

/** Parse a short string (caption, objective…) as inline Markdown. */
export function fragmentInline(text: string, ctx: MdContext, at?: MdNode): Inline[] {
  const sub: MdContext = { ...ctx, source: text, lineOffset: at ? line(at, ctx) - 1 : ctx.lineOffset, mode: "fragment" };
  const tree = processor.parse(text) as MdNode;
  const out: Inline[] = [];
  for (const child of tree.children) {
    if (child.type === "paragraph") {
      if (out.length) out.push({ t: "text", v: " " });
      out.push(...inlines(child.children, sub));
    } else err(ctx, at ?? child, "Expected a single line of text here.");
  }
  return out;
}

function coerce(v: string | null | undefined): string | number | boolean {
  if (v === null || v === undefined || v === "") return true;
  if (v === "true") return true;
  if (v === "false") return false;
  if (/^-?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?$/.test(v)) return Number(v);
  return v;
}

function directiveLabel(node: MdNode, ctx: MdContext): { label?: Inline[]; body: MdNode[] } {
  const kids: MdNode[] = node.children ?? [];
  if (kids[0]?.data?.directiveLabel) return { label: inlines(kids[0].children, ctx), body: kids.slice(1) };
  return { body: kids };
}

function splitAtRule(nodes: MdNode[]): [MdNode[], MdNode[] | null] {
  const i = nodes.findIndex((n) => n.type === "thematicBreak");
  if (i < 0) return [nodes, null];
  return [nodes.slice(0, i), nodes.slice(i + 1)];
}

function container(node: MdNode, ctx: MdContext): Block[] {
  const name: string = node.name;
  const { label, body } = directiveLabel(node, ctx);
  if (name === "think") {
    if (ctx.mode !== "lesson") {
      err(ctx, node, ":::think is only allowed in lesson text.");
      return [];
    }
    const [q, a] = splitAtRule(body);
    if (!a) {
      err(ctx, node, ":::think needs a `---` line separating the question from the answer.");
      return [];
    }
    const id = `think-${++ctx.counters.think}`;
    // A ```formula block in the question: the reader enters the result and has it checked.
    const formula = q.find((n) => n.type === "code" && n.lang === "formula");
    const qb = blocks(q.filter((n) => n !== formula), ctx);
    const ab = blocks(a, ctx);
    if (!qb.length || !ab.length) err(ctx, node, ":::think needs both a question and an answer.");
    let ask: Ask | null = null;
    if (formula) {
      try {
        ask = compileAsk(parseYaml(formula.value), (m) => err(ctx, formula, m));
      } catch (e) {
        err(ctx, formula, `formula YAML does not parse: ${(e as Error).message.split("\n")[0]}`);
      }
    }
    return [{ t: "think", id, q: qb, a: ab, ...(ask ? { ask } : {}) }];
  }
  if (name === "example") {
    const [c, sol] = splitAtRule(body);
    return [{ t: "example", title: label, c: blocks(c, ctx), solution: sol ? blocks(sol, ctx) : undefined }];
  }
  if ((CALLOUTS as string[]).includes(name)) {
    return [{ t: "callout", kind: name as CalloutKind, title: label, c: blocks(body, ctx) }];
  }
  if (name === "derivation") {
    return [{ t: "details", title: label ?? [{ t: "text", v: "Derivation" }], c: blocks(body, ctx) }];
  }
  if (name === "step") {
    if (ctx.mode !== "lesson") {
      err(ctx, node, ":::step is only allowed in lab lessons.");
      return [];
    }
    if (!label) err(ctx, node, ":::step needs a title, e.g. :::step[Wire the divider]");
    if (ctx.currentStep) {
      err(ctx, node, "Steps cannot contain other steps.");
      return [];
    }
    const number = ++ctx.counters.step;
    const here = { number, code: [] as CodeStepBlock[] };
    ctx.currentStep = here;
    const c = blocks(body, ctx);
    ctx.currentStep = undefined;
    let auto = typeof node.attributes?.auto === "string" && node.attributes.auto ? (node.attributes.auto as string) : undefined;
    if (here.code.length > 1) err(ctx, node, "A step can hold at most one code-step; split it into two steps.");
    // A step with a code exercise ticks itself when the exercise's checks all pass.
    if (here.code.length) {
      auto ??= `code-${here.code[0]!.id}`;
      for (const cs of here.code) cs.report = auto;
    }
    return [{ t: "step", id: `step-${number}`, title: label ?? [], c, ...(auto ? { auto } : {}) }];
  }
  err(
    ctx,
    node,
    `Unknown block ":::${name}". Known blocks: think, example, ${CALLOUTS.join(", ")}, derivation, step.`,
  );
  return [];
}

function leaf(node: MdNode, ctx: MdContext): Block[] {
  const attrs: Record<string, string | null | undefined> = node.attributes ?? {};
  if (node.name === "widget") {
    if (ctx.mode !== "lesson") {
      err(ctx, node, "::widget is only allowed in lesson text.");
      return [];
    }
    const name = attrs.name;
    if (!name || typeof name !== "string") {
      err(ctx, node, '::widget needs a name, e.g. ::widget{name="rocket-equation"}');
      return [];
    }
    const props: Record<string, string | number | boolean> = {};
    for (const [k, v] of Object.entries(attrs)) if (k !== "name") props[k] = coerce(v);
    ctx.widgetRefs.set(name, line(node, ctx));
    return [{ t: "widget", name, props }];
  }
  if (node.name === "figure") {
    if (!attrs.src) {
      err(ctx, node, '::figure needs a src, e.g. ::figure[Caption]{src="figures/nozzle.svg"}');
      return [];
    }
    const label = node.children?.length ? inlines(node.children, ctx) : undefined;
    const caption = label ?? (attrs.caption ? fragmentInline(attrs.caption, ctx, node) : undefined);
    return [{ t: "figure", ...loadFigure(attrs.src, node, ctx), alt: attrs.alt ?? undefined, caption }];
  }
  if (node.name === "measure") {
    if (ctx.mode !== "lesson") {
      err(ctx, node, "::measure is only allowed in lab lessons.");
      return [];
    }
    if (!attrs.id || !attrs.label) {
      err(ctx, node, '::measure needs id and label, e.g. ::measure{id="vout" label="Measured V_out" unit="V"}');
      return [];
    }
    return [{ t: "measure", id: attrs.id, label: attrs.label, unit: attrs.unit ?? undefined }];
  }
  err(ctx, node, `Unknown directive "::${node.name}". Known: widget, figure, measure.`);
  return [];
}

export function blocks(nodes: MdNode[], ctx: MdContext): Block[] {
  const out: Block[] = [];
  for (const n of nodes) {
    switch (n.type) {
      case "paragraph": {
        // A table whose header and rule disagree on the number of columns is not a table to the parser: it
        // comes out as a paragraph of bars. The usual cause is a `|` inside a formula in the header.
        const raw = n.children.map((c: MdNode) => (typeof c.value === "string" ? c.value : "")).join("");
        if (/^\s*\|/.test(raw) && /\n\s*\|?\s*:?-{2,}/.test(raw)) err(ctx, n, BAR_IN_TABLE);
        out.push(...paragraph(n, ctx));
        break;
      }
      case "heading":
        if (n.depth <= 2) {
          err(
            ctx,
            n,
            n.depth === 1
              ? "Don't use '# ' headings — the lesson title comes from the frontmatter."
              : "'## ' section headings are only allowed at the top level of a lesson.",
          );
        } else out.push({ t: "h", level: n.depth === 3 ? 3 : 4, c: inlines(n.children, ctx) });
        break;
      case "list":
        out.push({
          t: "list",
          ordered: !!n.ordered,
          start: n.ordered && n.start && n.start !== 1 ? n.start : undefined,
          items: n.children.map((li: MdNode) => blocks(li.children, ctx)),
        });
        break;
      case "blockquote":
        out.push({ t: "quote", c: blocks(n.children, ctx) });
        break;
      case "code":
        if (n.lang === "problem") {
          if (ctx.mode !== "lesson") {
            err(ctx, n, "Problems can only be defined in lesson text.");
            break;
          }
          const tpl = problemFromYaml(n, ctx);
          if (tpl) {
            ctx.problems.push(tpl);
            if (tpl.quick) out.push({ t: "problem", id: tpl.id });
          }
        } else if (n.lang === "code-step") {
          const cs = codeStepFromYaml(n, ctx);
          if (cs) out.push(cs);
        } else out.push({ t: "code", lang: n.lang ?? undefined, v: n.value });
        break;
      case "math":
        // `$$x = 1` with text after the opening fence makes remark treat that text as fence
        // metadata and run the block on until a line that is exactly `$$` — silently
        // swallowing whatever follows. Catch both symptoms.
        if (n.meta) {
          err(ctx, n, `Display math: "$$" must be on a line of its own when the formula spans several lines (found "${String(n.meta).slice(0, 40)}" after the opening $$). Write $$ / formula / $$ on three lines, or keep the whole formula on one line.`);
        }
        if (/\n\s*\n/.test(n.value) || /(^|\n)\s*(:::|```|## )/.test(n.value)) {
          err(ctx, n, "Display math runs on into the following text — its closing $$ is missing or not on a line of its own.");
        }
        out.push({ t: "math", v: n.value });
        break;
      case "table": {
        const rows: MdNode[] = n.children;
        const wide = rows.find((r) => r.children.length !== rows[0].children.length);
        if (wide) err(ctx, wide, BAR_IN_TABLE);
        const cells = (row: MdNode) => row.children.map((c: MdNode) => trimInline(inlines(c.children, ctx)));
        out.push({ t: "table", align: n.align ?? [], head: cells(rows[0]), rows: rows.slice(1).map(cells) });
        break;
      }
      case "thematicBreak":
        out.push({ t: "hr" });
        break;
      case "containerDirective":
        out.push(...container(n, ctx));
        break;
      case "leafDirective":
        out.push(...leaf(n, ctx));
        break;
      case "html":
        if (!/^<!--[\s\S]*-->$/.test(n.value.trim())) {
          err(ctx, n, `Raw HTML is not supported (${n.value.slice(0, 40)}…). Use Markdown or a directive.`);
        }
        break;
      case "definition":
      case "footnoteDefinition":
        err(ctx, n, "Link definitions and footnotes are not supported.");
        break;
      case "textDirective":
        out.push({ t: "p", c: inlines([n], ctx) });
        break;
      default:
        err(ctx, n, `Unsupported block element "${n.type}".`);
    }
  }
  return out;
}

function problemFromYaml(node: MdNode, ctx: MdContext): ProblemTemplate | null {
  let raw: unknown;
  try {
    raw = parseYaml(node.value);
  } catch (e) {
    err(ctx, node, `Problem YAML does not parse: ${(e as Error).message.split("\n")[0]}`);
    return null;
  }
  return compileProblem(raw, {
    file: ctx.file,
    line: line(node, ctx),
    lessonId: ctx.lessonId ?? "",
    section: ctx.section,
    diag: ctx.diag,
    parent: ctx,
  });
}

const CODE_STEP_KEYS = new Set(["id", "starter", "checks", "hints", "solution", "timeout"]);

/** A ```code-step block: YAML with the starter, hidden checks, hints and reference solution. */
function codeStepFromYaml(node: MdNode, ctx: MdContext): CodeStepBlock | null {
  const at = line(node, ctx);
  const fail = (m: string) => {
    ctx.diag.error(ctx.file, `code-step: ${m}`, at);
    return null;
  };
  if (ctx.mode !== "lesson") return fail("code steps can only be defined in lesson text.");
  if (!ctx.currentStep) return fail("a code-step must sit inside a ::::step[…] … :::: block.");
  let raw: unknown;
  try {
    raw = parseYaml(node.value);
  } catch (e) {
    return fail(`YAML does not parse: ${(e as Error).message.split("\n")[0]}`);
  }
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return fail("expected YAML fields (id, starter, checks, solution, hints).");
  const y = raw as Record<string, unknown>;
  for (const k of Object.keys(y)) if (!CODE_STEP_KEYS.has(k)) ctx.diag.error(ctx.file, `code-step: unknown field "${k}". Fields: ${[...CODE_STEP_KEYS].join(", ")}.`, at);
  if (typeof y.id !== "string" || !/^[a-z0-9][a-z0-9-]*$/.test(y.id)) return fail("needs an `id` in kebab-case (the reader's code is stored against it).");
  const id = y.id;
  if (ctx.codeSteps.some((c) => c.block.id === id)) return fail(`duplicate code-step id "${id}".`);
  const text = (v: unknown, key: string, required: boolean): string | null => {
    if (v === undefined || v === null) {
      if (required) ctx.diag.error(ctx.file, `code-step "${id}": needs \`${key}\` (a block scalar: \`${key}: |\`).`, at);
      return required ? null : "";
    }
    if (typeof v !== "string") {
      ctx.diag.error(ctx.file, `code-step "${id}": \`${key}\` must be text (write \`${key}: |\` and indent the code below it).`, at);
      return null;
    }
    if (/\t/.test(v)) ctx.diag.error(ctx.file, `code-step "${id}": \`${key}\` contains a tab; indent Python with spaces.`, at);
    return v.replace(/\s+$/, "") + "\n";
  };
  const starter = text(y.starter, "starter", true);
  const solution = text(y.solution, "solution", true);
  if (starter === null || solution === null) return null;
  const checks: CodeStepBlock["checks"] = [];
  if (!Array.isArray(y.checks) || !y.checks.length) {
    return fail(`"${id}" needs \`checks\`: a list of {name, code}.`);
  }
  for (const [i, c] of (y.checks as unknown[]).entries()) {
    const ck = c as Record<string, unknown> | null;
    if (!ck || typeof ck.name !== "string" || !ck.name.trim() || typeof ck.code !== "string" || !ck.code.trim()) {
      ctx.diag.error(ctx.file, `code-step "${id}": check ${i + 1} needs a \`name\` (shown to the reader) and \`code\` (hidden Python).`, at);
      continue;
    }
    for (const k of Object.keys(ck)) if (k !== "name" && k !== "code") ctx.diag.error(ctx.file, `code-step "${id}": check ${i + 1} has an unknown field "${k}".`, at);
    checks.push({ name: fragmentInline(ck.name, ctx, node), code: ck.code.replace(/\s+$/, "") + "\n" });
  }
  const hints: Block[][] = [];
  if (y.hints !== undefined) {
    if (!Array.isArray(y.hints) || y.hints.some((h) => typeof h !== "string")) ctx.diag.error(ctx.file, `code-step "${id}": \`hints\` must be a list of Markdown strings.`, at);
    else for (const h of y.hints as string[]) hints.push(fragmentBlocks(h, ctx, at));
  }
  let timeout: number | undefined;
  if (y.timeout !== undefined) {
    if (typeof y.timeout !== "number" || y.timeout <= 0 || y.timeout * 1000 > MAX_TIME_LIMIT_MS) {
      ctx.diag.error(ctx.file, `code-step "${id}": \`timeout\` is in seconds, at most ${MAX_TIME_LIMIT_MS / 1000}.`, at);
    } else timeout = y.timeout;
  }
  const defines = providedNames(solution);
  const earlier = ctx.codeSteps.map((c) => ({ id: c.block.id, step: c.block.step, solution: c.block.solution, provides: c.block.defines }));
  const uses = resolveUses(earlier, { code: [starter, solution, ...checks.map((c) => c.code)], provides: defines }).map(({ step, names }) => ({
    id: step.id, step: step.step, names, solution: step.solution,
  }));
  const block: CodeStepBlock = {
    t: "code-step", id, step: ctx.currentStep.number, report: "", starter, checks, hints, solution, defines, uses,
    ...(timeout ? { timeout } : {}),
  };
  ctx.currentStep.code.push(block);
  ctx.codeSteps.push({ block, line: at });
  return block;
}

/** Compile a Markdown string that lives inside YAML (prompts, solutions, glossary text). */
export function fragmentBlocks(text: string, ctx: MdContext, lineHint: number): Block[] {
  const sub: MdContext = { ...ctx, source: text, lineOffset: lineHint - 1, mode: "fragment" };
  const tree = processor.parse(text) as MdNode;
  return blocks(tree.children, sub);
}

// ───────────────────────────── lesson body ─────────────────────────────

export interface ParsedSection {
  id: string;
  title: string;
  /** The title with each formula kept between dollar signs, when it has any: the app typesets these. */
  titleTex?: string;
  blocks: Block[];
}

/** A heading as plain text, but with each formula kept between dollar signs. */
function markedTitle(nodes: Inline[]): string {
  return nodes.map((n) => (n.t === "math" ? "$" + n.v + "$" : plainText([n]))).join("");
}

export function slugify(s: string): string {
  return (
    s
      .toLowerCase()
      .replace(/\$[^$]*\$/g, " ")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 48) || "section"
  );
}

/** Split a lesson body on `## ` headings and compile each section. */
export function lessonBody(source: string, ctx: MdContext, introTitle: string): ParsedSection[] {
  ctx.source = source;
  const tree = processor.parse(source) as MdNode;
  const groups: { title: string; tex?: string; node?: MdNode; kids: MdNode[] }[] = [{ title: introTitle, kids: [] }];
  for (const n of tree.children as MdNode[]) {
    if (n.type === "heading" && n.depth === 2) {
      // The id comes from the plain title, as it always has: the learner's reading record is stored against it.
      const heading = inlines(n.children, ctx);
      groups.push({ title: plainText(heading), tex: markedTitle(heading), node: n, kids: [] });
    } else groups[groups.length - 1]!.kids.push(n);
  }
  const sections: ParsedSection[] = [];
  const used = new Set<string>();
  for (const [i, g] of groups.entries()) {
    if (i === 0 && g.kids.length === 0) continue;
    let id = i === 0 ? "intro" : slugify(g.title);
    for (let k = 2; used.has(id); k++) id = `${slugify(g.title)}-${k}`;
    used.add(id);
    ctx.section = id;
    sections.push({ id, title: g.title, ...(g.tex && g.tex !== g.title ? { titleTex: g.tex } : {}), blocks: blocks(g.kids, ctx) });
  }
  return sections;
}
