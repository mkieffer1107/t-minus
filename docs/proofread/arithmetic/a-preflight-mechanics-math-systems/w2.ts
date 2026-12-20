import { scopes, shown, agrees, count } from "./enum.ts";
const pt = await scopes("rotational-dynamics", "pitch-time");
for (const [a, b] of [["3","3"],["4","4"],["5","5"],["4","5"],["5","4"],["6","6"]]) {
  const r = count(pt, (s) => agrees(Math.sqrt(2 * shown(s.thrad, a) / shown(s.alpha, b)), s.t, "3"));
  console.log(`pitch-time t line thrad:${a} alpha:${b}`, r.bad, "/", r.of);
}
for (const [a, b] of [["4","3"],["4","4"],["5","4"],["5","5"],["6","5"],["6","6"]]) {
  const r = count(pt, (s) => agrees(shown(s.tau, a) / 9000, s.alpha, b));
  console.log(`pitch-time alpha line tau:${a} alpha:${b}`, r.bad, "/", r.of);
}
for (const a of ["4","5","6"]) { const r = count(pt, (s) => agrees(s.FN * 3 * Math.sin(s.d * Math.PI / 180), s.tau, a)); console.log(`tau:${a} line`, r.bad); }
const de = await scopes("rotational-dynamics", "deployment-energy");
for (const a of ["4","5","6","7"]) {
  const r1 = count(de, (s) => agrees(0.5 * s.I1 * shown(s.w1, a) ** 2, s.K1, "4"));
  const r2 = count(de, (s) => agrees(0.5 * s.I2 * shown(s.w2, a) ** 2, s.K2, "4"));
  const r3 = count(de, (s) => agrees(s.n1 * 2 * Math.PI / 60, s.w1, a));
  console.log(`deployment-energy w:${a}  K1 ${r1.bad}/${r1.of}  K2 ${r2.bad}/${r2.of}  w1 line ${r3.bad}`);
}
for (const a of ["4","5","6"]) for (const k of ["3"]) {
  const r1 = count(de, (s) => agrees(0.5 * s.I1 * shown(s.w1, a) ** 2, s.K1, k));
  const r2 = count(de, (s) => agrees(0.5 * s.I2 * shown(s.w2, a) ** 2, s.K2, k));
  console.log(`deployment-energy w:${a} K:${k}  K1 ${r1.bad}  K2 ${r2.bad}`);
}
console.log(de.slice(0,3).map(s=>[s.I1,s.n1,s.k,s.w1,s.w2,s.K1,s.K2,s.lost]));
