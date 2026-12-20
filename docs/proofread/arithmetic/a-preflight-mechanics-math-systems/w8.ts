import { scopes, shown, agrees, count, fmt } from "./enum.ts";
const sf = await scopes("oscillations", "spring-frequency");
for (const a of ["4","5","6"]) { const r = count(sf, (s) => agrees(shown(s.w, a) / (2 * Math.PI), s.f, "4")); const r0 = count(sf, (s) => agrees(Math.sqrt(s.k / s.m), s.w, a)); console.log(`spring-frequency w:${a}  f from shown w`, r.bad, "/", r.of, " sqrt line", r0.bad); }
