import { loadLesson, variants, printed, lit, holds } from "./lib.ts";
const p4 = (x: number) => x ** 4;
const l = await loadLesson("heat-transfer-modes");
const get = (id: string) => l.problems.find((t: any) => t.id === id);
for (const sg of ["5.67", "5.6704", "5.67037", "5.670374", "5.6703744", "5.67037442", "5.670374419"]) {
  const S = lit(`${sg}\\times10^{-8}`);
  let a = 0, n = 0, b = 0, m = 0;
  for (const s of variants(get("radiated-power"))) { n++; if (!holds(s.eps * S.v * s.A * (p4(s.T) - p4(300)), printed(s.Q))) a++; }
  for (const s of variants(get("you-radiate"))) { m++; if (!holds(0.98 * S.v * s.A * (p4(s.Ts) - p4(s.Troom)), printed(s.Q))) b++; }
  const out: string[] = [];
  for (const qs of ["3", "4", "5"]) for (const rs of ["3"]) {
    let f1 = 0, f2 = 0, k = 0;
    for (const s of variants(get("radiation-vs-conduction"))) { k++; const qr = printed(s.qr, qs), qc = printed(s.qc), r = printed(s.ratio, rs);
      if (!holds(s.eps * S.v * (p4(300) - p4(90)), qr)) f1++; if (!holds(qr.v / qc.v, r)) f2++; }
    out.push(`qr:${qs} -> q_b line ${f1}/${k}, ratio ${f2}/${k}`);
  }
  console.log(`sigma ${sg}: radiated-power ${a}/${n}; you-radiate ${b}/${m}; ${out.join(" | ")}`);
}
