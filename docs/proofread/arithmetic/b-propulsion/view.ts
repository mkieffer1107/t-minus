const [file, ...rest] = process.argv.slice(2);
const showScaled = rest.includes("--scaled");
const data = JSON.parse(await Bun.file(file!).text());
for (const p of data) {
  const real = p.hits.filter((h: any) => !h.kind.startsWith("scaled") && !h.kind.startsWith("PARSEFAIL"));
  const scaled = p.hits.filter((h: any) => h.kind.startsWith("scaled"));
  const pf = p.hits.filter((h: any) => h.kind.startsWith("PARSEFAIL"));
  console.log(`== ${p.id}: ${p.combos}${p.sampled ? `/${p.total}` : ""} variants, wrong ${p.badVariants}`);
  for (const h of real) console.log(`   ${h.kind} ${h.n} max=${h.maxOff.toFixed(2)} gross=${h.gross} @${h.where}: ${h.tpl.replace(/\n/g, " ")}\n        e.g. ${h.ex.replace(/\n/g, " ")}`);
  for (const h of pf) console.log(`   ${h.kind} ${h.n} @${h.where}: ${h.tpl.replace(/\n/g, " ")}\n        e.g. ${h.ex.replace(/\n/g, " ")}`);
  if (showScaled) for (const h of scaled) console.log(`   ~ ${h.kind} ${h.n} @${h.where}: e.g. ${h.ex.replace(/\n/g, " ")}`);
}
