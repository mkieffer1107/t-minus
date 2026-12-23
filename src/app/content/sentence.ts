/**
 * Where a glossary link has no text of its own, the page shows the glossary's name for the term, and that
 * name is written in lower case ("hot staging"). Where the link opens a sentence the name needs its capital.
 */
import type { Inline } from "../../core/types";

/** Does this piece of text end a sentence, so that what follows it starts one? ("e.g. " does not.) */
const endsSentence = (n: Inline) =>
  n.t === "text" && /[.!?]["')\]”’]?\s+$/.test(n.v) && !/\b(?:e\.g|i\.e|vs|cf|etc|approx|ca)\.\s+$/.test(n.v);

/**
 * Does the inline at `i` open a sentence? `lead` says whether the run itself begins where a sentence begins
 * (a paragraph, a caption: the usual case), or does not (the words of a bold phrase in mid-sentence, a table cell).
 */
export const opensSentence = (nodes: Inline[], i: number, lead: boolean) => (i === 0 ? lead : endsSentence(nodes[i - 1]!));

/** A glossary name as the first word of a sentence: "Hot staging". Names such as "g-load" and "pn junction" keep their small letter. */
export const sentenceCase = (s: string) => (/^[a-z]{3}/.test(s) ? s[0]!.toUpperCase() + s.slice(1) : s);

/** Whether a definition states an equation, in a sentence or on a line of its own. */
export function hasEquation(x: unknown): boolean {
  if (Array.isArray(x)) return x.some(hasEquation);
  if (!x || typeof x !== "object") return false;
  const n = x as { t?: string; v?: unknown };
  if (n.t === "math" && typeof n.v === "string") return /=|\\approx|\\propto/.test(n.v);
  return Object.values(x).some(hasEquation);
}
