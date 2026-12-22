/**
 * A long formula on several lines, broken where a printed page would break it.
 *
 *   a = b = c               a = b            a = b, \qquad c = d       a = b,
 *                             = c                                      c = d
 *
 * A lesson writes such a formula on one line, and on a desktop it stays there. On a phone it may be far wider than
 * the page; Tex.tsx then asks here for other ways of setting it, and takes the first that fits.
 */

const RELATIONS = new Set(
  "approx ne neq le leq ge geq ll gg lesssim gtrsim propto sim simeq equiv cong to rightarrow longrightarrow lt gt"
    .split(" ").map((name) => `\\${name}`).concat("=", "<", ">"),
);
const ARROWS = new Set("Rightarrow Longrightarrow implies iff Leftrightarrow Longleftrightarrow".split(" ").map((name) => `\\${name}`));
const GAPS = new Set(["\\quad", "\\qquad"]);

/** One statement ("a = b = c"): its pieces, each with the relation before it. The first has none. */
type Statement = { rel: string; tex: string }[];

/** Without the thin spaces an author puts around a relation. */
const trim = (tex: string) => tex.replace(/^(?:\s|\\[,;:! ])+|(?:\s|\\[,;:! ])+$/g, "");

/**
 * The formula's outermost tokens, each with its place: what stands in braces, brackets, \left…\right or an
 * environment comes as part of one long token. Null when the brackets do not match.
 */
function outermost(tex: string): { t: string; at: number }[] | null {
  const out: { t: string; at: number }[] = [];
  let depth = 0;
  const token = /\\(?:[A-Za-z]+|[\s\S])|[\s\S]/g;
  for (let m = token.exec(tex); m; m = token.exec(tex)) {
    let t = m[0];
    const opens = /^(?:[{([]|\\left|\\begin)$/.test(t);
    const closes = /^(?:[})\]]|\\right|\\end)$/.test(t);
    // The bracket that belongs to \left or \right is not one of its own.
    if (t === "\\left" || t === "\\right") {
      const bracket = token.exec(tex);
      if (!bracket) return null;
      t += bracket[0];
    }
    if (depth || closes) {
      if (!out.length) return null;
      out[out.length - 1]!.t += t;
    } else out.push({ t, at: m.index });
    if (opens) depth++;
    else if (closes && --depth < 0) return null;
  }
  return depth ? null : out;
}

/** The formula cut at its outermost gaps and arrows (between statements) and relations (within one). Null when it cannot be cut safely. */
function cut(tex: string): Statement[] | null {
  const tokens = outermost(tex);
  if (!tokens) return null;
  const statements: Statement[] = [];
  let now: Statement = [{ rel: "", tex: "" }];
  for (const { t } of tokens) {
    // Already on several lines, by its author.
    if (t === "\\\\" || t === "&") return null;
    const last = now[now.length - 1]!;
    if (GAPS.has(t) || ARROWS.has(t)) {
      statements.push(now);
      if (ARROWS.has(t)) statements.push([{ rel: "", tex: t }]);
      now = [{ rel: "", tex: "" }];
    } else if (RELATIONS.has(t)) {
      const opening = /(?:\\not|:)\s*$/.exec(last.tex); // "\not=" and ":=" are one sign
      if (opening) last.tex = last.tex.slice(0, opening.index);
      now.push({ rel: (opening?.[0].trim() ?? "") + t, tex: "" });
    } else last.tex += t;
  }
  statements.push(now);
  const full = statements.map((s) => s.map((p) => ({ rel: p.rel, tex: trim(p.tex) }))).filter((s) => s.length > 1 || s[0]!.tex);
  // "a =" at the end, or "a < = b": a relation with nothing after it.
  if (full.some((s) => s.slice(1).some((p) => !p.tex))) return null;
  return join(full);
}

/** A lone "and", "so" or ⟹ between two statements opens the line of the second. */
function join(statements: Statement[]): Statement[] {
  const out: Statement[] = [];
  let lead = "";
  for (const s of statements) {
    const only = s.length === 1 ? s[0]!.tex : "";
    if (ARROWS.has(only) || /^\\text\{\s*[a-z ,]{1,8}\s*\}$/.test(only)) {
      lead += `${only}\\quad `;
      continue;
    }
    out.push(lead ? [{ rel: "", tex: lead + s[0]!.tex }, ...s.slice(1)] : s);
    lead = "";
  }
  if (lead) out.push([{ rel: "", tex: lead.replace(/\\quad $/, "") }]);
  return out;
}

/** Roughly how long a piece is on the page: its letters and digits, of a fraction only the longer half. */
function length(tex: string): number {
  const slim = tex.replace(/\\[dt]?frac\{([^{}]*)\}\{([^{}]*)\}/g, (_m, a: string, b: string) => (a.length > b.length ? a : b));
  return slim.replace(/\\(?:text|mathbf|mathrm|vec|dot|hat|left|right)(?![A-Za-z])/g, "").replace(/\\[A-Za-z]+/g, "x").replace(/[{}\s]|\\./g, "").length;
}

/** A sum in two parts, cut near its middle at one of its outermost plus or minus signs; whole when it has none. */
function halves(tex: string): string[] {
  const signs: number[] = [];
  let before = ""; // a sign after nothing, after another operator or in an exponent ("−5", "P⁻") adds nothing
  for (const { t, at } of outermost(tex) ?? []) {
    if ((t === "+" || t === "-") && before && !/^(?:[-+^_]|\\times|\\cdot)$/.test(before)) signs.push(at);
    if (!/^(?:\s|\\[,;:! ])$/.test(t)) before = t;
  }
  const uneven = (at: number) => Math.abs(length(tex.slice(0, at)) - length(tex.slice(at)));
  const at = signs.sort((a, b) => uneven(a) - uneven(b))[0];
  return at === undefined ? [tex] : [trim(tex.slice(0, at)), tex.slice(at)];
}

const TALL = /\\(?:d?frac|int|sum|prod|underbrace|begin)(?![A-Za-z])/;

/** The rows, relations under one another; fractions get more room between them than plain rows need. */
const lines = (rows: string[]) =>
  `\\begin{aligned}${rows.map((row, i) => (i ? ` \\\\[${TALL.test(row) || TALL.test(rows[i - 1]!) ? "0.7em" : "0.15em"}] ${row}` : row)).join("")}\\end{aligned}`;

/** Other ways to set the formula, on more and more lines; empty when there are none. */
export function settings(tex: string): string[] {
  const statements = cut(tex);
  if (!statements) return [];
  const out: string[] = [];
  const add = (rows: string[]) => {
    const way = lines(rows);
    if (rows.length > 1 && !out.includes(way)) out.push(way);
  };
  const row = (s: Statement) => (s.length === 1 ? `&${s[0]!.tex}` : `${s[0]!.tex} &${s.slice(1).map((p) => `${p.rel} ${p.tex}`).join(" ")}`);
  // One line for each statement.
  add(statements.map(row));
  // One line for each relation, the relations under one another.
  add(statements.flatMap((s) => (s.length < 3 ? [row(s)] : [row(s.slice(0, 2)), ...s.slice(2).map((p) => `&${p.rel} ${p.tex}`)])));
  // The same, with the left side on a line of its own.
  const left = (s: Statement) => (s[0]!.tex ? [`&${s[0]!.tex}`] : []);
  add(statements.flatMap((s) => [...left(s), ...s.slice(1).map((p) => `&\\quad ${p.rel} ${p.tex}`)]));
  // The same, with every sum on two lines.
  add(statements.flatMap((s) => s.flatMap((p, i) => {
    if (!i && !p.tex) return [];
    const [first, second] = i || s.length === 1 ? halves(p.tex) : [p.tex];
    return [`&${i ? `\\quad ${p.rel} ` : ""}${first}`, ...(second ? [`&\\qquad ${second}`] : [])];
  })));
  return out;
}
