import { scopes, shown, agrees, count, fmt } from "./enum.ts";
const hh = await scopes("fluids", "hydrostatic-head");
for (const g of [9.807, 9.80665]) { const r = count(hh, (s) => agrees(s.rho * g * s.h / 1e5, s.p, "3")); console.log("hydrostatic-head g", g, r.bad, "/", r.of); }
const th = await scopes("fluids", "tank-head-at-g");
for (const g of [9.807, 9.80665]) { const r = count(th, (s) => agrees(s.rho * s.n * g * s.h / 1e5, s.head, "3")); console.log("tank-head-at-g g", g, r.bad, "/", r.of); }
{ const r = count(th, (s) => agrees(s.pu + shown(s.head, "3"), s.p, "3")); console.log("tank-head-at-g sum", r.bad, "/", r.of); }
const fs = await scopes("fluids", "feedline-speed");
for (const a of ["4","5","6"]) { const r = count(fs, (s) => agrees(s.mdot / (s.rho * shown(s.A, a)), s.v, "3")); const r0 = count(fs, (s) => agrees(Math.PI * (s.d * 1e-3) ** 2 / 4, s.A, a)); console.log(`feedline-speed A:${a}`, r.bad, "/", r.of, "A line", r0.bad, fmt(fs[0].A, a), fmt(fs[fs.length-1].A, a)); }
const is = await scopes("fluids", "injector-sizing");
for (const [m, a] of [["3","3"],["4","4"],["5","5"],["6","6"],["5","6"],["6","5"],["4","5"]]) { const r = count(is, (s) => agrees((shown(s.mi, m) / (s.cd * shown(s.A, a))) ** 2 / (2 * 1141) / 1e5, s.dp, "3")); const r0 = count(is, (s) => agrees(s.mdot / s.N, s.mi, m)); console.log(`injector-sizing mi:${m} A:${a}`, r.bad, "/", r.of, "mi line", r0.bad, fmt(is[7].mi, m), fmt(is[7].A, a)); }
