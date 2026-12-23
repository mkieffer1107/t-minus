// Problems without their answers, for somebody to solve from scratch; then their answers against the key.
//
//   bun docs/practice/tools/blind.ts ask <lesson> [--n 3] [--all]     the prompts: new problems (against HEAD), or all
//   bun docs/practice/tools/blind.ts mark <lesson> <answers.json>     compare (same --n and --all as the asking)
//
// `ask` prints each variant with a key such as "years-left#2" (a step: "propellant-law/3#2"). Solve it from what is
// printed and write { "years-left#2": 3.84, "propellant-law/1#1": "mf*(exp(dv/ve)-1)" }. "Work it out" stops come
// as "stop-1", with the text of their question.
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { relative, resolve } from "node:path";

const root = resolve(import.meta.dir, "../../..");
const { buildContent } = await import(`${root}/src/build/pipeline.ts`);
const { instantiate, check, checkExpression } = await import(`${root}/src/core/problem.ts`);

const argv = process.argv.slice(2);
const all = argv.includes("--all");
const ni = argv.indexOf("--n");
const n = ni < 0 ? 3 : Number(argv[ni + 1]);
const [cmd, id, file] = argv.filter((a, i) => a !== "--all" && i !== ni && (ni < 0 || i !== ni + 1));

const { lessons } = buildContent(root, new Set([id!]));
const lesson = lessons.find((l: any) => l.id === id);
if (!lesson) {
  console.error(`no lesson "${id}", or it does not build`);
  process.exit(2);
}
let old = "";
try {
  old = execFileSync("git", ["show", `HEAD:${relative(root, resolve(root, lesson.file))}`], { cwd: root, encoding: "utf8", maxBuffer: 1e8 });
} catch {
  // a lesson that is not in HEAD: everything in it is new
}
const known = new Set([...old.matchAll(/^id: *(\S+)\s*$/gm)].map((m) => m[1]));
const isNew = (p: any) => all || !known.has(p.id);

const inline = (x: any): string => {
  if (x === null || x === undefined) return "";
  if (typeof x === "string") return x;
  if (Array.isArray(x)) return x.map(inline).join("");
  if (typeof x !== "object") return String(x);
  if (x.t === "table") return `\n${[x.head, ...x.rows].map((r: any[]) => `| ${r.map((c) => inline(c).trim()).join(" | ")} |`).join("\n")}\n`;
  const own = Object.entries(x).filter(([k]) => k !== "t").map(([, v]) => inline(v)).join("");
  if (x.t === "math" || x.t === "tex" || x.t === "m") return ` $${own}$ `;
  return /^(p|li|list|ul|ol|table|row|eq|mathblock|display|dm)$/.test(x.t ?? "") ? `${own}\n` : own;
};
const parts = (p: any, q: any): { key: string; q: any }[] =>
  q.steps ? q.steps.map((x: any, i: number) => ({ key: `${p.id}/${i + 1}`, q: x })) : [{ key: p.id, q }];

const variants = lesson.problems.filter(isNew).flatMap((p: any) =>
  Array.from({ length: n }, (_, i) => ({ p, i: i + 1, inst: instantiate(p, id!, 90001 + 617 * i) })));

const stops: any[] = [];
const walk = (x: any): void => {
  // The reader comes to a stop from the lines above it, so they go with the question.
  if (Array.isArray(x))
    return x.forEach((y, i) => {
      if (y?.t === "think" && y.ask) stops.push({ ...y, before: x.slice(Math.max(0, i - 4), i).filter((z: any) => /^(p|math|list)$/.test(z?.t)).slice(-3) });
      else walk(y);
    });
  if (!x || typeof x !== "object") return;
  Object.values(x).forEach(walk);
};
walk(lesson.sections);

if (cmd === "ask") {
  for (const { p, i, inst } of variants) {
    console.log(`\n==== ${p.id}#${i}  (level ${p.level}, ${p.type})`);
    console.log(inline(inst.prompt).trim());
    for (const { key, q } of parts(p, inst)) {
      if (inst.steps) {
        console.log(`\n  -- ${key}#${i}`);
        console.log(inline(q.prompt).trim());
      }
      if (q.type === "expression") console.log(`  [formula in: ${Object.keys(q.exprVars).join(", ")}${q.lhs ? `; ${q.lhs} = ?` : ""}]`);
      else if (q.type === "self") console.log("  [written answer]");
      else console.log(`  [number${q.unit ? ` in ${q.unit}` : ""}]`);
    }
  }
  stops.forEach((x, i) => {
    console.log(`\n==== stop-${i + 1}`);
    if (x.before.length) console.log(`(The text just above it: ${inline(x.before).trim()})\n`);
    console.log(inline(x.q).trim());
    console.log(`  [formula in: ${Object.keys(x.ask.vars).join(", ")}${x.ask.lhs ? `; ${x.ask.lhs} = ?` : ""}]`);
  });
} else {
  const mine = JSON.parse(readFileSync(resolve(file!), "utf8")) as Record<string, number | string>;
  let ok = 0;
  let differ = 0;
  let none = 0;
  for (const { p, i, inst } of variants) {
    for (const { key, q } of parts(p, inst)) {
      if (q.type === "self") continue;
      const k = `${key}#${i}`;
      // One formula stands for every variant of it.
      const a = mine[k] ?? (q.type === "expression" ? mine[`${key}#1`] : undefined);
      if (a === undefined) {
        none++;
        console.log(`not answered: ${k}`);
      } else if (check(String(a), q).ok) ok++;
      else {
        differ++;
        console.log(`DIFFERS ${k}: yours ${a}, key ${q.value ?? q.expr}${q.unit ? ` ${q.unit}` : ""}`);
      }
    }
  }
  stops.forEach((x, i) => {
    const a = mine[`stop-${i + 1}`];
    if (a === undefined) {
      none++;
      console.log(`not answered: stop-${i + 1}`);
    } else if (checkExpression(String(a), { expr: x.ask.answer, exprVars: x.ask.vars, seed: 1 }).ok) ok++;
    else {
      differ++;
      console.log(`DIFFERS stop-${i + 1}: yours ${a}, key ${x.ask.answer}`);
    }
  });
  console.log(`${id}: ${ok} agree, ${differ} differ, ${none} not answered`);
}
