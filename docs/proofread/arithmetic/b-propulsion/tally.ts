const ids = process.argv.slice(2);
for (const id of ids) {
  const data = JSON.parse(await Bun.file(`before/${id}.json`).text());
  const bad = data.filter((p: any) => p.badVariants > 0);
  const parts = bad.map((p: any) => { const g = p.hits.filter((h: any) => !h.kind.startsWith("scaled") && !h.kind.startsWith("PARSEFAIL")); const gross = g.reduce((a: number, h: any) => a + h.gross, 0); return `${p.id} ${p.badVariants}/${p.combos}${p.sampled ? "s" : ""}${gross ? ` (gross ${gross})` : ""}`; });
  console.log(`- ${id}: ${data.length} problems, ${bad.length} with false lines: ${parts.join("; ") || "none"}`);
}
