import { scopes, shown, agrees, count } from "./enum.ts";
const ss = await scopes("anatomy-of-a-rocket", "burn-time");
for (const spec of ["4", "5", "6", ".1f", ".2f"]) {
  const r = count(ss, (s) => agrees(s.mp * 1000 / shown(s.mdot, spec), s.tb, "3"));
  console.log("mdot:" + spec, r.bad, "/", r.of, r.ex ? JSON.stringify({ F: r.ex.F, isp: r.ex.isp, mp: r.ex.mp, mdot: r.ex.mdot, tb: r.ex.tb }) : "");
}
const tt = await scopes("anatomy-of-a-rocket", "tw-liftoff");
for (const spec of ["4", "5"]) {
  const r = count(tt, (s) => agrees(s.F / shown(s.w, spec), s.tw, "3"));
  const r1 = count(tt, (s) => agrees(s.m * 9.81, s.w, spec));
  console.log("w:" + spec, r.bad, "/", r.of, " line1:", r1.bad);
}
