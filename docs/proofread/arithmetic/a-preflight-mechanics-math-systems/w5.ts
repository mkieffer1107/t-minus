import { scopes, shown, agrees, count, fmt } from "./enum.ts";
const is = await scopes("fluids", "injector-sizing");
let n = 0;
for (const s of is) { const v = (shown(s.mi, "6") / (s.cd * shown(s.A, "6"))) ** 2 / (2 * 1141) / 1e5; if (!agrees(v, s.dp, "3")) { if (n++ < 6) console.log(s.mdot, s.N, s.d, s.cd, "mi", fmt(s.mi, "6"), "A", fmt(s.A, "6"), "dp", s.dp, fmt(s.dp, "3"), "from shown", v); } }
// what if the result is printed to 3 figures but small dp (<1 bar)?
console.log("dp range", Math.min(...is.map((s) => s.dp)), Math.max(...is.map((s) => s.dp)));
for (const [m, a] of [["5","5"],["6","6"]]) { const r = count(is.filter((s) => s.dp >= 0.001), (s) => agrees((shown(s.mi, m) / (s.cd * shown(s.A, a))) ** 2 / (2 * 1141) / 1e5, s.dp, "3")); console.log(m, a, r.bad, r.of); }
