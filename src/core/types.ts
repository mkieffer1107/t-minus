/**
 * Shared content + progress types.
 *
 * Everything in `src/core` is pure TypeScript with no DOM or Bun dependencies,
 * so the same code runs in the browser, the Bun server, the content pipeline,
 * and the agent-facing report CLI.
 */

// ───────────────────────────── content AST ─────────────────────────────

export type Inline =
  | { t: "text"; v: string }
  | { t: "em"; c: Inline[] }
  | { t: "strong"; c: Inline[] }
  | { t: "del"; c: Inline[] }
  | { t: "code"; v: string }
  | { t: "math"; v: string }
  | { t: "link"; href: string; c: Inline[] }
  | { t: "lesson"; id: string; c: Inline[] }
  | { t: "term"; id: string; c: Inline[] }
  | { t: "br" };

export type CalloutKind = "key" | "note" | "warning" | "aside" | "intuition" | "rule" | "recap" | "sim" | "bench";

export type Block =
  | { t: "p"; c: Inline[] }
  | { t: "h"; level: 3 | 4; c: Inline[] }
  | { t: "list"; ordered: boolean; start?: number; items: Block[][] }
  | { t: "quote"; c: Block[] }
  | { t: "code"; lang?: string; v: string }
  | { t: "math"; v: string }
  | { t: "table"; align: ("left" | "right" | "center" | null)[]; head: Inline[][]; rows: Inline[][][] }
  | { t: "hr" }
  | { t: "think"; id: string; q: Block[]; a: Block[]; ask?: Ask }
  | { t: "example"; title?: Inline[]; c: Block[]; solution?: Block[] }
  | { t: "callout"; kind: CalloutKind; title?: Inline[]; c: Block[] }
  | { t: "details"; title: Inline[]; c: Block[] }
  /** `label`: the figure's own label (a lab's "Lab", "Simulator"…), set by the build; such a figure takes no number. */
  | { t: "widget"; name: string; props: Record<string, string | number | boolean>; label?: string }
  | { t: "figure"; svg?: string; src?: string; name?: string; alt?: string; caption?: Inline[] }
  | { t: "problem"; id: string }
  /** Lab step. `auto` = an achievement key a widget reports when the learner has demonstrably done it. */
  | { t: "step"; id: string; title: Inline[]; c: Block[]; auto?: string }
  | { t: "measure"; id: string; label: string; unit?: string }
  | CodeStepBlock;

/**
 * A coding exercise inside a lab step (```code-step in the Markdown; AUTHORING.md §8). The reader
 * edits `starter`, runs it, and checks it against the hidden `checks`; when every check passes, the
 * enclosing step ticks itself through the lab mechanism with the achievement `report`.
 */
export interface CodeStepBlock {
  t: "code-step";
  /** Stable key (the reader's code is stored against it); unique within the lesson. */
  id: string;
  /** Number of the lab step it sits in. */
  step: number;
  /** Achievement key that ticks the enclosing step (its `auto`, or `code-<id>`). */
  report: string;
  starter: string;
  /** Hidden checks: `name` is shown, `code` is not. */
  checks: { name: Inline[]; code: string }[];
  hints: Block[][];
  /** Reference solution, revealed on request. */
  solution: string;
  /** Functions and classes the solution defines at top level. */
  defines: string[];
  /** Earlier code steps whose functions this one builds on (transitively), in lesson order. */
  uses: { id: string; step: number; names: string[]; solution: string }[];
  /** Time limit in seconds, when the default (8 s) is not enough. */
  timeout?: number;
}

// ───────────────────────────── problems ─────────────────────────────

export type ParamSpec =
  | { range: [number, number]; step?: number }
  | { int: [number, number] }
  | { log: [number, number]; sig?: number }
  | { choice: (number | string)[] }
  | { value: number | string };

export type ProblemType = "numeric" | "expression" | "self" | "steps";

/** An answer that is wrong in a way worth a word of its own. */
export interface Catch { expr: string; say: string }

/** What a :::think asks the reader to enter as a formula. */
export interface Ask {
  answer: string;
  vars: Record<string, [number, number]>;
  symbols?: Record<string, string>;
  lhs?: string;
  catches?: Catch[];
}

export interface ProblemTemplate {
  /** Unique within the lesson. */
  id: string;
  type: ProblemType;
  /** 1 = direct application, 2 = multi-step, 3 = stretch / synthesis. */
  level: 1 | 2 | 3;
  /** Section (knowledge point) this problem belongs to. */
  section: string;
  /** Also rendered inline in the lesson as a quick check. */
  quick: boolean;
  /** One row is picked at random; its keys become variables. */
  cases?: Record<string, number | string>[];
  params?: Record<string, ParamSpec>;
  /** name → expression, evaluated in order. */
  derived?: [string, string][];
  /** Constraints for rejection sampling. */
  require?: string[];
  /** One or more phrasings of the same question. */
  prompts: Block[][];
  hints?: Block[][];
  solution: Block[];
  // numeric
  answer?: string;
  unit?: string;
  /** Relative tolerance (default 0.02). */
  tolerance?: number;
  /** Absolute tolerance; used instead of relative when set. */
  abs?: number;
  // expression
  vars?: Record<string, [number, number]>;
  answerTex?: string;
  /** How a symbol is drawn (TeX), where its name does not say. */
  symbols?: Record<string, string>;
  /** What the answer equals (TeX), set before the field. */
  lhs?: string;
  catches?: Catch[];
  /** steps: the parts, answered in order; they share the numbers of the whole. */
  steps?: ProblemTemplate[];
  // self-graded
  rubric?: Block[][];
}

/** A concrete problem: template + seed, with every placeholder resolved. */
export interface ProblemInstance {
  lesson: string;
  id: string;
  seed: number;
  type: ProblemType;
  level: 1 | 2 | 3;
  section: string;
  prompt: Block[];
  hints: Block[][];
  solution: Block[];
  rubric: Block[][];
  /** numeric */
  value?: number;
  unit?: string;
  tolerance: number;
  abs?: number;
  /** expression */
  expr?: string;
  exprVars?: Record<string, [number, number]>;
  answerTex?: string;
  symbols?: Record<string, string>;
  lhs?: string;
  catches?: Catch[];
  steps?: ProblemInstance[];
  /** All sampled + derived variables, for the record. */
  scope: Record<string, number | string>;
}

// ───────────────────────────── course structure ─────────────────────────────

export type LessonKind = "lesson" | "lab" | "project";
export type LessonTier = "core" | "deep";

export interface SectionMeta {
  id: string;
  title: string;
  /** The title with each formula between dollar signs, when it has any (shown typeset; `title` is the plain form). */
  titleTex?: string;
}

export interface ProblemMeta {
  id: string;
  level: 1 | 2 | 3;
  section: string;
  type: ProblemType;
  quick: boolean;
}

export interface LessonMeta {
  id: string;
  title: string;
  summary: string;
  part: string;
  kind: LessonKind;
  tier: LessonTier;
  /** Estimated minutes of focused work (reading + practice). */
  minutes: number;
  prereqs: string[];
  /** Lessons whose skills this lesson's practice implicitly exercises. */
  exercises: { id: string; w: number }[];
  dependents: string[];
  sections: SectionMeta[];
  problems: ProblemMeta[];
  /** The lesson's practice, problem by problem and in this order, when the author has chosen it (else the engine picks). */
  practice?: string[];
  /** Has authored content (false = stub). */
  ready: boolean;
  /** Position in the recommended sequence. */
  order: number;
  /** Graph layout. */
  x: number;
  y: number;
  layer: number;
}

export interface PartMeta {
  id: string;
  title: string;
  /** Short name, e.g. "Propulsion". */
  short: string;
  blurb: string;
  hue: number;
  lessons: string[];
}

export interface Course {
  id: string;
  title: string;
  tagline: string;
  /** Content hash, used for cache busting. */
  version: string;
  totalMinutes: number;
  parts: PartMeta[];
  lessons: Record<string, LessonMeta>;
  /** Recommended sequence (a topological order). */
  order: string[];
  /** Size of the course map; each lesson carries its own `x`, `y` and `layer`. */
  graph: { width: number; height: number };
}

export interface TermShort {
  id: string;
  term: string;
  kind: TermKind;
  aka?: string[];
  /** TeX for one display equation shown above `short` (explicit `formula:`, or the equation `long` opens with). */
  formula?: string;
  short: Block[];
  /** Lesson that introduces it. */
  lesson?: string;
}

/** For the Practice page: each glossary term a lesson introduces, with that lesson and the first of its sections to use the term. */
export type TermIndex = Array<[term: string, lesson: string, section: string]>;

export type TermKind = "term" | "law" | "theorem" | "equation" | "unit" | "method" | "device";

export interface GlossaryEntry extends TermShort {
  long?: Block[];
  see?: string[];
  part: string;
  /** Lessons that reference this term. */
  usedIn: string[];
}

export interface LessonContent {
  id: string;
  title: string;
  summary: string;
  part: string;
  kind: LessonKind;
  tier: LessonTier;
  minutes: number;
  objectives: Inline[][];
  sections: { id: string; title: string; titleTex?: string; blocks: Block[] }[];
  problems: ProblemTemplate[];
  terms: Record<string, TermShort>;
}

export interface SearchItem {
  k: "lesson" | "term" | "part";
  id: string;
  title: string;
  sub: string;
  /** Extra text matched but not shown. */
  x?: string;
}

/**
 * One figure in the figure index (public/content/figures.json), the data of the Figures page. The
 * drawings themselves are not in the index: each part's are in public/content/figures/<part>.json
 * (a FigureBundle), keyed by `key`.
 */
export interface FigureEntry {
  lesson: string;
  /** Section id within the lesson. */
  section: string;
  /** Place among all the lesson's figures, from 1: the lesson opens on it with `?fig=<ord>`. */
  ord: number;
  /** Number in the lesson (FIG <lesson>.<n>), or null for a figure with its own label. */
  n: number | null;
  kind: "drawing" | "interactive";
  /** Drawing: its file name without extension. Interactive: the widget's name. */
  name: string;
  /** Caption, with links flattened to plain text (the card is itself a link). */
  caption?: Inline[];
  /** Drawing: key in the part's drawings file, and width / height. */
  key?: string;
  ar?: number;
  /** Drawing that is an image file rather than SVG: its path under public/. */
  src?: string;
  /** Interactive: its props, its title where the source states it, and its own label if any. */
  props?: Record<string, string | number | boolean>;
  title?: string;
  label?: string;
}

/** A part's drawings: SVG by key, and each drawing's alt text by "<lesson>/<ord>". */
export interface FigureBundle {
  svg: Record<string, string>;
  alt: Record<string, string>;
}

export interface FigureIndex {
  /** The course version the index was built with (drawings files are fetched with it). */
  version: string;
  figures: FigureEntry[];
}

// ───────────────────────────── progress events ─────────────────────────────

export type AttemptContext = "quick" | "practice" | "repair" | "review" | "frr" | "drill" | "mix";

interface EventBase {
  /** Globally unique id. */
  id: string;
  /** Milliseconds since epoch. */
  t: number;
}

export type ProgressEvent = EventBase &
  (
    | { type: "section_read"; lesson: string; section: string }
    | { type: "think_reveal"; lesson: string; block: string; note?: string }
    | {
        type: "attempt";
        lesson: string;
        problem: string;
        seed: number;
        ctx: AttemptContext;
        /** 1 = right first try, 0.5 = right on the retry (or "partly"), 0 = missed. */
        credit: number;
        tries: number;
        ms: number;
        /** What the learner typed (last try). */
        given?: string;
        session?: string;
      }
    | {
        type: "practice_done";
        lesson: string;
        session: string;
        score: number;
        passed: boolean;
        n: number;
        mode: "practice" | "testout" | "retry";
      }
    | { type: "review_done"; lesson: string; session: string; score: number }
    /** A multiple-choice question on a glossary term, on the Practice page. `lesson` is the lesson that introduces the term. */
    | { type: "recall"; lesson: string; term: string; correct: boolean; ms: number; session?: string }
    | { type: "frr_done"; part: string; session: string; score: number; passed: boolean; missed: string[] }
    | { type: "lab_step"; lesson: string; step: string; done: boolean }
    | { type: "lab_measure"; lesson: string; measure: string; value: string }
    | { type: "lab_done"; lesson: string }
    | { type: "time"; scope: "read" | "practice" | "review" | "lab" | "other"; lesson?: string; ms: number }
    | { type: "note"; lesson: string; kind: "note" | "question"; text: string; ref?: string; resolved?: boolean }
    | { type: "setting"; key: string; value: unknown }
    | { type: "reset" }
  );

export type ProgressEventInput = ProgressEvent extends infer E
  ? E extends ProgressEvent
    ? Omit<E, "id" | "t"> & { id?: string; t?: number }
    : never
  : never;

export interface ProgressExport {
  format: "tminus-progress";
  version: 1;
  exportedAt: number;
  course: { id: string; version: string };
  events: ProgressEvent[];
}
