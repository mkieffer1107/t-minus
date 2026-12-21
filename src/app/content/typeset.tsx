/**
 * Three things done to running text on its way to the page.
 *
 * A number keeps its unit: "550 km" is not split at the end of a line.
 *
 * An opening bracket keeps the formula after it. The browser never parts a formula from the comma after it, but it does
 * leave a "(" alone at the end of a line; so the bracket is taken off the text (`opening`) and set with the formula.
 *
 * Subscripts and superscripts typed as characters (CO₂, 10⁻⁶) are set from the text font's own figures. The font has
 * only ¹ ² ³ of them; for the rest the browser turns to the next font in the list, whose figures sit on the line and
 * are nearly full size, so that CO₂ reads "CO2".
 */
import type { ReactNode } from "react";

const NUMBER_UNIT =
  /(\d) (?=(?:[kcmµn]?m|[kmµ]?g|t|[kM]?N|[kMGh]?Pa|bar|psi|[kMG]?W|[kmµ]?V|[mµ]?A|Ah|[kM]?Ω|[kMGT]?Hz|[mµn]?s|h|min|[kM]?J|K|AU|dB|dBW|dBm|dBi|[kMGT]?bit|°C)(?:\/|[²³])?(?![\p{L}\p{N}]))/gu;

const MISSING = /[₀-₉₊₋⁰⁴-⁹⁺⁻]/;
const RUN = /[₀-₉₊₋]+|[⁰¹²³⁴-⁹⁺⁻]+/g;
const OTHER: Record<string, string> = { "₊": "+", "₋": "\u2212", "⁺": "+", "⁻": "\u2212", "¹": "1", "²": "2", "³": "3" };
/** The digits run in order in Unicode, from ₀ (U+2080) and from ⁰ (U+2070). */
const onLine = (run: string) => [...run].map((c) => OTHER[c] ?? String(c.codePointAt(0)! & 15)).join("");

/** The opening brackets or quotation marks a text ends in, just before a formula: "…is small ($m$)" gives "(". */
export const opening = (text: string) => /(?:^|[\s–—/])([(\[“‘"]+)$/.exec(text)?.[1] ?? "";

export function typeset(text: string): ReactNode {
  const s = text.replace(NUMBER_UNIT, "$1\u00A0");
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
