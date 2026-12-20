import { scopes, shown, agrees, count, fmt } from "./enum.ts";
const gt = await scopes("rotational-dynamics", "gimbal-torque");
for (const a of ["3","4","5","6"]) { const r = count(gt, (s) => agrees(s.F * s.l * shown(s.drad, a), s.approx, "4")); console.log(`gimbal-torque drad:${a}`, r.bad, "/", r.of, r.ex ? [r.ex.F, r.ex.l, r.ex.d, fmt(r.ex.drad, a), fmt(r.ex.approx, "4"), r.ex.F * r.ex.l * shown(r.ex.drad, a)] : ""); }
console.log("d values", [...new Set(gt.map((s) => s.d))].join(" "));
const sf = await scopes("oscillations", "spring-frequency");
console.log(Object.keys(sf[0]));
