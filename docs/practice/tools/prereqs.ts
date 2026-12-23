// Lessons whose practice uses an earlier lesson that nothing makes the reader do first.
//
//   bun docs/practice/tools/prereqs.ts [--write]
//
// A lesson's `exercises` are the earlier lessons its problems need. Each should be among its `prereqs`, or among
// theirs. Lists the ones that aren't, and with --write adds them to `prereqs`. One that comes later in the course is
// only reported: there the problem is wrong, not the list.
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dir, "../../..");
const { buildContent } = await import(`${root}/src/build/pipeline.ts`);
const write = process.argv.includes("--write");
const { lessons } = buildContent(root);

const byId = new Map<string, any>(lessons.map((l: any) => [l.id, l]));
const place = new Map<string, number>(lessons.map((l: any, i: number) => [l.id, i]));
const above = (id: string, seen = new Set<string>()): Set<string> => {
  for (const p of byId.get(id)?.prereqs ?? []) if (!seen.has(p)) above(p, seen.add(p));
  return seen;
};

let missing = 0;
let later = 0;
for (const l of lessons as any[]) {
  const have = above(l.id);
  const need = (l.exercises ?? []).map((e: any) => (typeof e === "string" ? e : e.id)).filter((e: string) => e !== l.id && !have.has(e));
  const ahead = need.filter((e: string) => place.get(e)! > place.get(l.id)!);
  // Leave out one that another of the missing lessons already brings with it.
  const early = need.filter((e: string) => !ahead.includes(e));
  const add = early.filter((e: string) => !early.some((o: string) => o !== e && above(o).has(e)));
  for (const e of ahead) {
    later++;
    console.log(`${l.id}: exercises ${e}, which comes LATER in the course`);
  }
  if (!add.length) continue;
  missing += add.length;
  console.log(`${l.id}: add ${add.join(", ")}`);
  if (!write) continue;
  const file = resolve(root, l.file);
  const s = readFileSync(file, "utf8");
  const t = /^prereqs: *\[(.*)\] *$/m.test(s)
    ? s.replace(/^prereqs: *\[(.*)\] *$/m, (_, x: string) => `prereqs: [${[x.trim(), ...add].filter(Boolean).join(", ")}]`)
    : s.replace(/^prereqs: *\n((?: +- .*\n)*)/m, (_, x: string) => `prereqs:\n${x}${add.map((a: string) => `  - ${a}\n`).join("")}`);
  if (t === s) console.log(`  could not edit ${l.file}`);
  else writeFileSync(file, t);
}
console.log(`${missing} to add, ${later} that come later`);
