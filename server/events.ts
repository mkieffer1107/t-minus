/**
 * What the server lets into the learner's event log.
 *
 * Every figure in the app and the report is derived from the log by src/core/engine/state.ts, which
 * trusts the shape of each event. One event it cannot read (a hand-written one with `missed` or
 * `text` left out, say) would break the report, and the app that syncs it, from then on, and the
 * log is append-only. So each known event type is checked for the fields the engine reads. A type
 * this file does not know (from a newer app) is let in with only the common fields checked.
 */

type Kind = "text" | "number" | "ids" | "boolean";

const KINDS: Record<Kind, [test: (v: unknown) => boolean, name: string]> = {
  text: [(v) => typeof v === "string", "text"],
  number: [(v) => typeof v === "number" && Number.isFinite(v), "a number"],
  ids: [(v) => Array.isArray(v) && v.every((x) => typeof x === "string"), "a list of ids"],
  boolean: [(v) => typeof v === "boolean", "true or false"],
};

/** For each event type, its fields and their kinds; a `?` marks a field that may be left out. */
const SHAPES: Record<string, Record<string, `${Kind}` | `${Kind}?`>> = {
  section_read: { lesson: "text", section: "text" },
  think_reveal: { lesson: "text", block: "text", note: "text?" },
  attempt: { lesson: "text", problem: "text", credit: "number", seed: "number?", tries: "number?", ms: "number?" },
  practice_done: { lesson: "text", score: "number" },
  review_done: { lesson: "text", score: "number" },
  recall: { lesson: "text", term: "text", ms: "number?" },
  frr_done: { part: "text", score: "number", missed: "ids" },
  lab_step: { lesson: "text", step: "text" },
  lab_measure: { lesson: "text", measure: "text" },
  lab_done: { lesson: "text" },
  time: { ms: "number", lesson: "text?" },
  note: { lesson: "text", text: "text", ref: "text?", resolved: "boolean?" },
  setting: { key: "text" },
  reset: {},
};

/** Why `e` cannot go into the log, or null if it can. */
export function eventProblem(e: unknown): string | null {
  if (!e || typeof e !== "object" || Array.isArray(e)) return "an event must be an object";
  const o = e as Record<string, unknown>;
  if (typeof o.id !== "string" || !o.id) return "`id` must be non-empty text";
  if (!KINDS.number[0](o.t)) return "`t` must be a time in milliseconds";
  if (typeof o.type !== "string" || !o.type) return "`type` must be text";
  for (const [field, spec] of Object.entries(SHAPES[o.type] ?? {})) {
    const optional = spec.endsWith("?");
    const [test, name] = KINDS[spec.replace("?", "") as Kind];
    // JSON writes a NaN as null, so an optional field may also be null.
    if ((optional && (o[field] === undefined || o[field] === null)) || test(o[field])) continue;
    return `\`${field}\` must be ${name}${optional ? " or left out" : ""} (event type "${o.type}")`;
  }
  return null;
}
