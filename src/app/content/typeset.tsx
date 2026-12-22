/**
 * Three things done to running text on its way to the page.
 *
 * Some places are no place to end a line, though the browser would: between a number and its unit ("550 km"), after
 * the sign of a number ("≈ 5"), between a symbol and that sign ("σ = 2 km"), between "34.7°" and "N", and at a hyphen
 * with a stub on one side of it, which is one or two letters, a number or a name in capitals ("X-band", "RS-25").
 *
 * A formula keeps what is written against it. The browser never parts a formula from the comma after it, but it does
 * leave a "(" alone at the end of a line, and it breaks "x-axis" after the x when that is a formula. So the bracket
 * (`opening`) and the end of the word (`closing`) are taken off the text and set with the formula. So is the word on
 * the left of an equation of which only the rest is a formula ("HDOP $= 2.4$").
 *
 * Subscripts and superscripts typed as characters (CO₂, 10⁻⁶) are set from the text font's own figures. The font has
 * only ¹ ² ³ of them; for the rest the browser turns to the next font in the list, whose figures sit on the line and
 * are nearly full size, so that CO₂ reads "CO2".
 */
import { cloneElement, Fragment, isValidElement, type ReactNode } from "react";
import type { Inline } from "../../core/types";

const NUMBER_UNIT =
  /(\d) (?=(?:[kcmµn]?m|[kmµ]?g|t|[mkM]?N|[kMGh]?Pa|bar|atm|psi|[mkMG]?W|[kM]?Wh|[kmµ]?V|[mµ]?A|m?Ah|[mkM]?Ω|[pnµm]?F|[nµm]?H|[kMGT]?Hz|[mµn]?s|h|min|[mkMG]?J|K|AU|dB|dBW|dBm|dBi|dBK|[kMGT]?bit|baud|[mµ]?rad|rpm|°C|°\/s)(?:\/|[²³])?(?![\p{L}\p{N}]))/gu;
const SIGN = /([≈≤≥<>=±]) (?=[\d−-])/g;
const SYMBOL = /(^|[\s(])(\|?\p{L}{1,2}\|?|\p{Lu}{3,5}) (?=[≈≤≥<>=] [\d−-])/gu;
const COMPASS = /° (?=[NSEW](?![\p{L}\p{N}]))/gu;

const COMPOUND = /[\p{L}\p{N}]+(?:-[\p{L}\p{N}]+)+/gu;
const STUB = /^(?:.{1,2}|\p{N}+|\p{Lu}+\p{N}*)$/u;
const SMALL_WORD = /^\p{Ll}+$/u;
/** U+2060 after a hyphen shows nothing and forbids the break. "Thrust-to-weight" may still break after its "to-". */
const hold = (word: string) => {
  const parts = word.split("-");
  const stub = (i: number) => STUB.test(parts[i]!) && !(i > 0 && SMALL_WORD.test(parts[i]!));
  return parts.map((part, i) => (i === parts.length - 1 ? part : `${part}-${stub(i) || parts[i + 1]!.length < 3 ? "\u2060" : ""}`)).join("");
};

const MISSING = /[₀-₉₊₋⁰⁴-⁹⁺⁻]/;
const RUN = /[₀-₉₊₋]+|[⁰¹²³⁴-⁹⁺⁻]+/g;
const OTHER: Record<string, string> = { "₊": "+", "₋": "\u2212", "⁺": "+", "⁻": "\u2212", "¹": "1", "²": "2", "³": "3" };
/** The digits run in order in Unicode, from ₀ (U+2080) and from ⁰ (U+2070). */
const onLine = (run: string) => [...run].map((c) => OTHER[c] ?? String(c.codePointAt(0)! & 15)).join("");

const RELATION = /^\s*(?:[=<>]|\\(?:approx|sim|simeq|leq?|geq?|ll|gg|propto|neq?|equiv|to)(?![a-zA-Z]))/;

/**
 * What a text ends in that belongs to the formula after it: opening brackets or quotation marks ("…is small ($m$)"
 * gives "("), or, when the formula begins with a sign such as "=", the word before the sign and the space between.
 */
export const opening = (text: string, tex: string) =>
  (RELATION.test(tex) ? /(?:^|\s)(\S{1,12} )$/ : /(?:^|[\s–—/])([(\[“‘"]+)$/).exec(text)?.[1] ?? "";

/** The end of a word that begins with a formula, just after it: "the $x$-axis" gives "-axis". */
export const closing = (text: string) => /^-[\p{L}\p{N}]+/u.exec(text)?.[0] ?? "";

/** What the text at `i` gives up to the formula before it and to the one after it, each to be printed there and not here. */
export function lent(nodes: readonly Inline[], i: number): [start: string, end: string] {
  const n = nodes[i];
  if (n?.t !== "text") return ["", ""];
  const before = nodes[i - 1];
  const after = nodes[i + 1];
  const start = before?.t === "math" ? closing(n.v) : "";
  return [start, after?.t === "math" ? opening(n.v.slice(start.length), after.v) : ""];
}

/** `afterNumber`: the text follows a formula that ends in a number ("$\tau = 40$ ms"), and may begin with its unit. */
export function typeset(text: string, afterNumber = false): ReactNode {
  const units = afterNumber ? `0${text}`.replace(NUMBER_UNIT, "$1\u00A0").slice(1) : text.replace(NUMBER_UNIT, "$1\u00A0");
  const s = units.replace(SYMBOL, "$1$2\u00A0").replace(SIGN, "$1\u00A0").replace(COMPASS, "°\u00A0").replace(COMPOUND, hold);
  if (!MISSING.test(s)) return s;
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of s.matchAll(RUN)) {
    if (!MISSING.test(m[0])) continue; // m², which the font has
    const Tag = m[0] >= "₀" ? "sub" : "sup";
    out.push(s.slice(last, m.index), <Tag key={m.index} className="fig">{onLine(m[0])}</Tag>);
    last = m.index + m[0].length;
  }
  out.push(s.slice(last));
  return out;
}

type Parent = { children?: ReactNode };
const listOf = (children: ReactNode): ReactNode[] => (Array.isArray(children) ? children : [children]);

/** Whether what is shown ends in a figure, so that a text after it may begin with its unit: `{height} km`. */
function endsInDigit(node: ReactNode): boolean {
  if (typeof node === "number") return true;
  if (typeof node === "string") return /\d$/.test(node);
  return isValidElement<Parent>(node) && endsInDigit(listOf(node.props.children).at(-1));
}

/**
 * The same for the note under an interactive figure, which is written as elements: the text in it, through fragments and
 * plain tags. What a component is given (the TeX of `<M>`) is left alone.
 */
export function typesetNote(node: ReactNode): ReactNode {
  if (typeof node === "string") return typeset(node);
  if (!isValidElement<Parent>(node) || !(node.type === Fragment || typeof node.type === "string") || node.props.children == null) return node;
  const parts = listOf(node.props.children);
  return cloneElement(node, undefined, ...parts.map((p, i) => (typeof p === "string" ? typeset(p, endsInDigit(parts[i - 1])) : typesetNote(p))));
}
