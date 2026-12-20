// Compare lesson, section and problem ids of the current build with the baseline (HEAD) build.
// usage: bun ids.ts <baseline course.json> <current course.json>
const [a, b] = process.argv.slice(2);
const A = JSON.parse(await Bun.file(a!).text());
const B = JSON.parse(await Bun.file(b!).text());
const la = new Map<string, any>(Object.values(A.lessons).map((l: any) => [l.id, l]));
const lb = new Map<string, any>(Object.values(B.lessons).map((l: any) => [l.id, l]));
let bad = 0, moved = 0, quick = 0, titles = 0;
for (const id of la.keys()) if (!lb.has(id)) { console.log("LESSON GONE", id); bad++; }
for (const id of lb.keys()) if (!la.has(id)) console.log("lesson added", id);
for (const [id, x] of la) {
  const y = lb.get(id); if (!y) continue;
  const sa = x.sections.map((s: any) => s.id), sb = y.sections.map((s: any) => s.id);
  if (sa.join("|") !== sb.join("|")) { console.log("SECTIONS DIFFER", id, "\n  was", sa.join(", "), "\n  now", sb.join(", ")); bad++; }
  for (let i = 0; i < sa.length; i++) if (sb[i] === sa[i] && x.sections[i].title !== y.sections[i].title) { titles++; console.log("title text", id, JSON.stringify(x.sections[i].title), "->", JSON.stringify(y.sections[i].title)); }
  const pa = new Map<string, any>(x.problems.map((p: any) => [p.id, p])), pb = new Map<string, any>(y.problems.map((p: any) => [p.id, p]));
  for (const pid of pa.keys()) if (!pb.has(pid)) { console.log("PROBLEM GONE", id, pid); bad++; }
  for (const pid of pb.keys()) if (!pa.has(pid)) console.log("problem added", id, pid);
  for (const [pid, p] of pa) { const q = pb.get(pid); if (!q) continue;
    if (p.section !== q.section) moved++;
    if (p.quick !== q.quick) { quick++; console.log("quick changed", id, pid, p.quick, "->", q.quick); }
    if (p.type !== q.type || p.level !== q.level) { console.log("TYPE/LEVEL CHANGED", id, pid); bad++; } }
  const nq = y.problems.filter((p: any) => p.quick).length; if (nq > 2) console.log("more than two quick", id, nq);
}
console.log(`lessons ${la.size} -> ${lb.size}; problems moved to another section: ${moved}; quick changed: ${quick}; heading text changed (same id): ${titles}; BAD: ${bad}`);
