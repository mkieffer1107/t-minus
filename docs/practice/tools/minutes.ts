// How long each lesson takes by one rule (docs/practice/BRIEF.md), next to what its file states.
//
//   bun docs/practice/tools/minutes.ts [lesson ...]      default: every lesson with a `practice:` list
//
// Prose at 180 words a minute, 4 minutes a stop or think, and the practice at 4, 6 or 9 minutes a problem by level
// (a `steps` problem: 4 a part). Lab bench time isn't in it, so labs come out low.
import { resolve } from "node:path";

const root = resolve(import.meta.dir, "../../..");
const { buildContent } = await import(`${root}/src/build/pipeline.ts`);
const want = process.argv.slice(2);
const { lessons } = buildContent(root, want.length ? new Set(want) : undefined);

const LEVEL = [0, 4, 6, 9];
let stated = 0;
let ruled = 0;
let count = 0;
for (const l of lessons as any[]) {
  if (!want.length && !l.practice?.length) continue;
  let words = 0;
  let thinks = 0;
  const walk = (x: any, key = ""): void => {
    if (typeof x === "string") {
      if (/^(t|id|kind|slug|align|name|src|alt|ref|lang|svg|name|props|checks|report|auto)$/.test(key)) return;
      words += x.split(/\s+/).filter((w) => /[A-Za-z0-9]/.test(w)).length;
      return;
    }
    if (Array.isArray(x)) return x.forEach((y) => walk(y, key));
    if (!x || typeof x !== "object") return;
    if (x.t === "problem") return;
    if (x.t === "think") thinks++;
    for (const [k, v] of Object.entries(x)) if (k !== "ask" && k !== "props") walk(v, k);
  };
  walk(l.sections);
  const byId = new Map(l.problems.map((p: any) => [p.id, p]));
  const list = (l.practice ?? []).map((id: string) => byId.get(id)).filter(Boolean) as any[];
  const practice = list.reduce((s, p) => s + (p.steps ? 4 * p.steps.length : LEVEL[p.level]!), 0);
  const rule = Math.round((words / 180 + 4 * thinks + practice) / 5) * 5;
  count++;
  stated += l.minutes;
  ruled += rule;
  console.log(`${l.id.padEnd(34)} stated ${String(l.minutes).padStart(3)}  rule ${String(rule).padStart(3)}  (${words} words, ${thinks} thinks, practice ${practice} min)${Math.abs(rule - l.minutes) > 10 ? "  <--" : ""}`);
}
console.log(`${count} lessons: stated ${(stated / 60).toFixed(1)} h, by the rule ${(ruled / 60).toFixed(1)} h`);
