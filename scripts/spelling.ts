#!/usr/bin/env bun
/**
 * British → American spelling for the course prose (AUTHORING.md §3, rule 13).
 *
 *   bun scripts/spelling.ts                     list British spellings in content/
 *   bun scripts/spelling.ts <path…>             only these files or folders
 *   bun scripts/spelling.ts --write <path…>     rewrite them in place (--all for the whole of content/)
 *
 * Only prose is touched. Ids, term and lesson links, widget lines, placeholders, mathematics, code
 * and problem data (params, cases, derived, answers) are left exactly as they are; a British word
 * found there is reported as "data" so that a person can look at it.
 */
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";

// ── The word list ────────────────────────────────────────────────────────────────────────────

/** Whole words (lower case). */
const WORDS: Record<string, string> = {
  aluminium: "aluminum", maths: "math", grey: "gray", greys: "grays", greyscale: "grayscale", greyed: "grayed",
  programme: "program", programmes: "programs",
  analogue: "analog", analogues: "analogs", catalogue: "catalog", catalogues: "catalogs", catalogued: "cataloged",
  defence: "defense", defences: "defenses", offence: "offense", licence: "license", licences: "licenses", pretence: "pretense",
  practise: "practice", practised: "practiced", practises: "practices", practising: "practicing",
  sceptic: "skeptic", sceptics: "skeptics", sceptical: "skeptical", scepticism: "skepticism",
  artefact: "artifact", artefacts: "artifacts", ageing: "aging",
  judgement: "judgment", judgements: "judgments", acknowledgement: "acknowledgment", acknowledgements: "acknowledgments",
  aeroplane: "airplane", aeroplanes: "airplanes", aerofoil: "airfoil", aerofoils: "airfoils",
  anticlockwise: "counterclockwise", "anti-clockwise": "counterclockwise",
  whilst: "while", amongst: "among", amidst: "amid",
  learnt: "learned", burnt: "burned", spelt: "spelled", spilt: "spilled", spoilt: "spoiled", dreamt: "dreamed",
  tyre: "tire", tyres: "tires", plough: "plow", ploughs: "plows",
  mould: "mold", moulds: "molds", moulded: "molded", moulding: "molding", draught: "draft", draughts: "drafts",
  sulphur: "sulfur", sulphate: "sulfate", sulphide: "sulfide", sulphuric: "sulfuric", caesium: "cesium",
  orientated: "oriented", orientate: "orient", speciality: "specialty", specialities: "specialties",
  towards: "toward", afterwards: "afterward", backwards: "backward", upwards: "upward",
  downwards: "downward", outwards: "outward", inwards: "inward", onwards: "onward",
  "lift-off": "liftoff", "take-off": "takeoff", "cut-off": "cutoff", "touch-down": "touchdown", "splash-down": "splashdown",
  "count-down": "countdown", "burn-out": "burnout", "blow-down": "blowdown", "shut-down": "shutdown", "fly-by": "flyby",
  "fly-bys": "flybys", "re-entry": "reentry", "re-entries": "reentries", "re-enter": "reenter", "re-enters": "reenters",
  "re-entered": "reentered", "re-entering": "reentering", "co-ordinate": "coordinate", "co-ordinates": "coordinates",
  "co-ordinated": "coordinated", "co-ordination": "coordination", "co-operate": "cooperate", "co-operation": "cooperation",
  "non-linear": "nonlinear", "non-linearity": "nonlinearity", "non-linearities": "nonlinearities", "non-zero": "nonzero",
  "per cent": "percent",
  enquiry: "inquiry", enquiries: "inquiries", sizeable: "sizable", useable: "usable",
  focussed: "focused", focussing: "focusing", biassed: "biased", biassing: "biasing",
  marvellous: "marvelous", jewellery: "jewelry", woollen: "woolen", tranquillity: "tranquility",
  counsellor: "counselor", counsellors: "counselors",
  litre: "liter", litres: "liters", millilitre: "milliliter", millilitres: "milliliters",
  calibre: "caliber", theatre: "theater", theatres: "theaters", sabre: "saber", lustre: "luster", sombre: "somber",
  spectre: "specter", meagre: "meager",
  skilful: "skillful", wilful: "willful", fulfil: "fulfill", fulfils: "fulfills", fulfilment: "fulfillment",
  instalment: "installment", instalments: "installments", enrol: "enroll", enrols: "enrolls", enrolment: "enrollment",
  distil: "distill", distils: "distills", instil: "instill", instils: "instills",
  aeon: "eon", aeons: "eons", encyclopaedia: "encyclopedia", mediaeval: "medieval", anaesthetic: "anesthetic",
  manoeuvre: "maneuver", manoeuvres: "maneuvers", manoeuvred: "maneuvered", manoeuvring: "maneuvering",
  manoeuvrable: "maneuverable", manoeuvrability: "maneuverability",
  centred: "centered", centring: "centering",
};

/** Stems that take -ise / -isation in British spelling (so that "rise", "precise", "emphasis" are safe). */
const ISE = [
  "real", "recogn", "organ", "minim", "maxim", "optim", "linear", "normal", "stabil", "character", "emphas", "summar",
  "general", "special", "pressur", "vapor", "ion", "polar", "digit", "quant", "synchron", "memor", "visual", "util",
  "initial", "parameter", "parametr", "discret", "standard", "priorit", "penal", "equal", "neutral", "local", "magnet",
  "energ", "oxid", "atom", "ideal", "familiar", "factor", "diagonal", "regular", "random", "serial", "custom", "modern",
  "econom", "capital", "categor", "author", "central", "crystall", "harmon", "hypothes", "synthes", "item", "mechan",
  "mobil", "revolution", "scrutin", "steril", "symbol", "theor", "vector", "apolog", "critic", "computer", "sensit",
  "jeopard", "legal", "national", "rational", "formal", "final", "material", "global", "social", "personal", "popular",
  "trivial", "sympath", "anod", "galvan", "metall", "alumin", "colon", "civil", "miniatur", "modular", "subsid", "fertil",
  "pulver", "vulcan", "amort", "fluid", "homogen", "polymer", "isomer", "immun", "public", "privat", "external",
  "internal", "conceptual", "contextual", "marginal", "individual", "commercial", "dimensional", "orthogonal",
  "orthonormal", "motor", "winter", "union", "fantas", "hypnot", "plagiar", "pasteur", "dramat", "antagon", "patron",
  "moral", "natural", "urban", "verbal", "victim", "terror", "hospital", "fossil", "stigmat", "secular", "solemn",
];
const ISE_PREFIX = "(?:un|re|de|dis|over|under|pre|mis|non-?|sub|hyper|super|semi-?|self-|de-|re-|un-)?";

/**
 * Words as one regex alternation, factored into a trie: `col(?:o(?:ur|r))` rather than `colour|color`.
 * It matches the same text as the plain list sorted longest first (where one word is a prefix of
 * another, the longer is tried first), and the regex engine scans it several times faster.
 */
function trie(words: string[]): string {
  type Node = Map<string, Node>;
  const root: Node = new Map();
  for (const w of words) {
    let n = root;
    for (const ch of w) n = n.get(ch) ?? n.set(ch, new Map()).get(ch)!;
    n.set("", new Map());
  }
  const emit = (n: Node): string => {
    const alts = [...n].filter(([ch]) => ch).map(([ch, next]) => (/\s/.test(ch) ? "\\s" : ch) + emit(next));
    if (n.has("")) alts.push("");
    return alts.length === 1 ? alts[0]! : `(?:${alts.join("|")})`;
  };
  return emit(root);
}

const ISE_RE = new RegExp(
  `\\b(${ISE_PREFIX}${trie(ISE)})is(e|es|ed|ing|er|ers|able|ability|ation|ations|ational)\\b`,
  "gi",
);
/** -yse verbs. "analyses" is left alone: it is usually the plural noun. */
const YSE_RE = /\b((?:re)?(?:anal|paral|catal|electrol|hydrol|pyrol|dial))ys(e|ed|ing|er|ers)\b/gi;
/** -our. ("Endeavour" the orbiter keeps its name, so "endeavour" is not listed.) */
const OUR_RE =
  /\b(col|behavi|fav|hon|neighb|harb|lab|vap|arm|rig|hum|flav|od|vig|rum|savi|parl|cand|clam|splend|val|tum|demean|ferv|ranc|sav)our(?=[a-z]*\b)/gi;
/** Doubled l before a suffix, only for verbs whose stress is not on the last syllable. */
const LL_RE =
  /\b((?:re|de|un|mis)?(?:travel|model|label|cancel|signal|fuel|channel|level|tunnel|total|dial|equal|spiral|swivel|funnel|panel|barrel|gimbal|initial|pedal|trial|bevel|chisel|marvel|quarrel|duel|jewel|unravel|shovel|rival|pencil|snorkel))l(ed|ing|er|ers)\b/gi;
/** -re. */
const METRE_RE = /\b((?:kilo|centi|milli|micro|nano|deci|pico)?met)re(s?)\b/gi;
const CENTRE_RE = /(?<![a-z])((?:bary|epi|geo|off-|ortho|circum|in)?cent)re(?=s\b|\b|line|piece|fold|board)/gi;
const FIBRE_RE = /\bfibre/gi;
/** "tonne" is the SI name; American texts, NASA included, say "metric ton". */
const TONNE_RE = /(\d-)?\btonne(s?)\b/gi;

/** Proper names that keep their own spelling. */
const KEEP = [/Centre National/g, /Centre Spatial/g, /Endeavour/g];

function matchCase(from: string, to: string): string {
  if (from.length > 1 && from === from.toUpperCase() && /[A-Z]/.test(from)) return to.toUpperCase();
  if (from[0] !== from[0]!.toLowerCase()) return to[0]!.toUpperCase() + to.slice(1);
  return to;
}

const WORD_RE = new RegExp(`(?<![A-Za-z0-9_-])(${trie(Object.keys(WORDS))})(?![A-Za-z0-9_])`, "gi");

/** Americanize one stretch of prose. */
export function americanize(text: string): string {
  const held: string[] = [];
  let s = text;
  for (const re of KEEP) s = s.replace(re, (m) => `\u0000${held.push(m) - 1}\u0000`);
  s = s.replace(OUR_RE, (m, stem: string) => matchCase(m, `${stem.toLowerCase()}or`));
  s = s.replace(WORD_RE, (m) => matchCase(m, WORDS[m.toLowerCase().replace(/\s/g, " ")] ?? m));
  s = s.replace(ISE_RE, (m, stem: string, suf: string) => matchCase(m, `${stem.toLowerCase()}iz${suf.toLowerCase()}`));
  s = s.replace(YSE_RE, (m, stem: string, suf: string) => matchCase(m, `${stem.toLowerCase()}yz${suf.toLowerCase()}`));
  s = s.replace(LL_RE, (m, stem: string, suf: string) => matchCase(m, `${stem.toLowerCase()}${suf.toLowerCase()}`));
  s = s.replace(METRE_RE, (m, stem: string, plural: string) => matchCase(m, `${stem.toLowerCase()}er${plural}`));
  // Scanning for the lookbehind is slow and the word is rare: look for it first.
  if (/centre/i.test(s)) s = s.replace(CENTRE_RE, (m, stem: string) => matchCase(m, `${stem.toLowerCase()}er`));
  s = s.replace(FIBRE_RE, (m) => matchCase(m, "fiber"));
  s = s.replace(TONNE_RE, (m, num: string | undefined, plural: string) => (num ? `${num}metric-ton` : matchCase(m, `metric ton${plural}`)));
  return s.replace(/\u0000(\d+)\u0000/g, (_, i: string) => held[Number(i)]!);
}

// ── Finding the prose ────────────────────────────────────────────────────────────────────────

/** Parts of a prose line that are not prose: code, mathematics, link targets, ids, placeholders, URLs. */
const PROTECTED =
  /(`[^`\n]*`|\$\$[^$]*\$\$|\$[^$\n]*\$|\[\[[^\]|]*|\]\([^)\n]*\)|\{\{[^}]*\}\}|https?:\/\/[^\s)>\]]+|<[a-zA-Z/][^>\n]*>)/g;

function prose(line: string): string {
  let out = "";
  let last = 0;
  for (const m of line.matchAll(PROTECTED)) {
    out += americanize(line.slice(last, m.index)) + m[0];
    last = m.index + m[0].length;
  }
  return out + americanize(line.slice(last));
}

/** Prose over several lines: display mathematics that opens on one line and closes on a later one is skipped. */
function proseLines(): (line: string) => string {
  let math = false;
  return (line) => {
    const odd = (line.match(/\$\$/g)?.length ?? 0) % 2 === 1;
    if (odd) {
      math = !math;
      return line;
    }
    if (math) return line;
    return /^\s*:{2,}[a-z]/.test(line) ? directive(line) : prose(line);
  };
}

/** A directive line: `:::example[Title]`, `::::step[Do this]{auto="key"}`, `::measure{id="x" label="Voltage" unit="V"}`. */
const TEXT_ATTRS = new Set(["label", "caption", "alt", "title"]);
function directive(line: string): string {
  const m = /^(\s*:{2,}[a-z]+)(\[[^\]]*\])?(\{[^}]*\})?(.*)$/.exec(line);
  if (!m) return prose(line);
  const [, head, label = "", attrs = "", rest] = m;
  const widget = /:{2}widget$/.test(head!);
  const newAttrs = attrs.replace(/([a-zA-Z]+)="([^"]*)"/g, (all, key: string, value: string) =>
    !widget && TEXT_ATTRS.has(key) ? `${key}="${prose(value)}"` : all,
  );
  return head! + (widget ? label : prose(label)) + newAttrs + prose(rest!);
}

/** `- {mat: "aluminium alloy", E: 70}`: the values are shown to the reader, the keys are names used in expressions. */
function caseValues(line: string): string {
  return line.replace(/([A-Za-z_][A-Za-z0-9_]*:\s*)("[^"]*"|'[^']*'|[^,{}]+)/g, (_, key: string, value: string) =>
    /^\s*-?[\d.]/.test(value) ? key + value : key + prose(value),
  );
}

interface Report {
  /** A line of data that holds a British spelling and was left alone. */
  data(line: string): void;
}

/**
 * A YAML record: change the values of the keys in `text` (and their continuation lines), leave the rest.
 * `isKey` says whether a line starts a record-level key. Keys in `values` hold display strings in flow mappings.
 */
function yamlBlock(lines: string[], text: Set<string>, values: Set<string>, isKey: (line: string) => boolean, report: Report): string[] {
  let key = "";
  let next = proseLines();
  return lines.map((line) => {
    const m = isKey(line) ? /^(\s*(?:- )?)([A-Za-z_]+):(\s*)(.*)$/.exec(line) : null;
    if (m) {
      key = m[2]!;
      next = proseLines();
      if (text.has(key)) return `${m[1]}${key}:${m[3]}${next(m[4]!)}`;
      if (values.has(key)) return `${m[1]}${key}:${m[3]}${caseValues(m[4]!)}`;
      report.data(line);
      return line;
    }
    if (text.has(key)) return next(line);
    if (values.has(key)) return caseValues(line);
    report.data(line);
    return line;
  });
}

const NONE = new Set<string>();
const FRONT_TEXT = new Set(["title", "summary", "objectives", "notes"]);
const PROBLEM_TEXT = new Set(["prompt", "prompts", "hint", "hints", "solution", "rubric"]);
const PROBLEM_VALUES = new Set(["cases"]);
const GLOSSARY_TEXT = new Set(["term", "aka", "short", "long"]);

function lesson(src: string, report: Report): string {
  const lines = src.split("\n");
  const out: string[] = [];
  let i = 0;
  if (lines[0] === "---") {
    const end = lines.indexOf("---", 1);
    // Ids listed in the frontmatter (terms, prereqs) are British by design in places: nothing to report.
    out.push("---", ...yamlBlock(lines.slice(1, end), FRONT_TEXT, NONE, (l) => /^[A-Za-z_]+:/.test(l), { data() {} }), "---");
    i = end + 1;
  }
  const next = proseLines();
  for (; i < lines.length; i++) {
    const line = lines[i]!;
    const fence = /^(\s*)(`{3,})\s*([a-z]*)/.exec(line);
    if (fence) {
      const close = lines.findIndex((l, j) => j > i && l.trim() === fence[2]);
      const end = close < 0 ? lines.length : close;
      const body = lines.slice(i + 1, end);
      out.push(line);
      if (fence[3] === "problem") {
        const key = new RegExp(`^${fence[1]}[A-Za-z_]+:`);
        out.push(...yamlBlock(body, PROBLEM_TEXT, PROBLEM_VALUES, (l) => key.test(l), report));
      } else out.push(...body);
      if (close >= 0) out.push(lines[close]!);
      i = end;
      continue;
    }
    if (/^\s*:{2}widget\b/.test(line) && americanize(line) !== line) report.data(line);
    out.push(next(line));
  }
  return out.join("\n");
}

function glossary(src: string): string {
  // Records are list items ("- id: …") with their other keys two spaces in. Comments pass through.
  const isKey = (l: string) => /^(- | {2})[A-Za-z_]+:/.test(l);
  const lines = src.split("\n");
  const head = lines.findIndex(isKey);
  if (head < 0) return src;
  return [...lines.slice(0, head), ...yamlBlock(lines.slice(head), GLOSSARY_TEXT, NONE, isKey, { data() {} })].join("\n");
}

/** British spellings in the prose of one lesson or glossary file: the line and the words that would change. */
export function britishIn(path: string, src: string): { line: number; words: string[] }[] {
  const out = /\.md$/.test(path) ? lesson(src, { data() {} }) : /glossary[^/]*\.ya?ml$/.test(path) ? glossary(src) : src;
  if (out === src) return [];
  const a = src.split("\n");
  const b = out.split("\n");
  const clean = (w: string) => w.replace(/^[^\w]+|[^\w]+$/g, "");
  const hits: { line: number; words: string[] }[] = [];
  for (let i = 0; i < a.length; i++) {
    if (a[i] === b[i]) continue;
    const after = new Set(b[i]!.split(/\s+/).map(clean));
    const words = [...new Set(a[i]!.split(/\s+/).map(clean).filter((w) => w && !after.has(w)))].map((w) => `${w} → ${clean(americanize(w))}`);
    hits.push({ line: i + 1, words });
  }
  return hits;
}

// ── Command line ─────────────────────────────────────────────────────────────────────────────

function walk(path: string): string[] {
  if (statSync(path).isFile()) return [path];
  return readdirSync(path).flatMap((name) => (name.startsWith(".") ? [] : walk(join(path, name))));
}

if (import.meta.main) {
  const args = process.argv.slice(2);
  const write = args.includes("--write");
  const all = args.includes("--all");
  const paths = args.filter((a) => !a.startsWith("--"));
  if (write && !all && paths.length === 0) {
    console.error("With --write, name the files or folders to change, or pass --all.");
    process.exit(2);
  }
  const root = join(import.meta.dir, "..");
  const files = (paths.length ? paths : [join(root, "content")])
    .flatMap(walk)
    .filter((f) => /\.md$/.test(f) || /glossary[^/]*\.ya?ml$/.test(f));

  let changedFiles = 0;
  let changedLines = 0;
  const dataHits: string[] = [];
  for (const file of files) {
    const src = readFileSync(file, "utf8");
    const name = relative(root, file);
    const report: Report = {
      data(line) {
        if (americanize(line) !== line) dataHits.push(`${name}: ${line.trim().slice(0, 140)}`);
      },
    };
    const out = /\.md$/.test(file) ? lesson(src, report) : glossary(src);
    if (out === src) continue;
    changedFiles++;
    const a = src.split("\n");
    const b = out.split("\n");
    for (let i = 0; i < a.length; i++) {
      if (a[i] === b[i]) continue;
      changedLines++;
      if (!write) {
        // Show just the words that differ.
        const clean = (w: string) => w.replace(/^[^\w]+|[^\w]+$/g, "");
        const before = a[i]!.split(/\s+/).map(clean);
        const after = new Set(b[i]!.split(/\s+/).map(clean));
        const words = before.filter((w) => w && !after.has(w)).map((w) => `${w} → ${clean(americanize(w))}`);
        console.log(`${name}:${i + 1}  ${[...new Set(words)].join(", ")}`);
      }
    }
    if (write) writeFileSync(file, out);
  }
  if (dataHits.length) {
    console.log(`\nBritish spelling in data or ids (not changed; look at each):`);
    for (const hit of dataHits) console.log(`  ${hit}`);
  }
  console.log(`\n${write ? "Rewrote" : "Would change"} ${changedLines} line${changedLines === 1 ? "" : "s"} in ${changedFiles} file${changedFiles === 1 ? "" : "s"} (of ${files.length} read).`);
}
