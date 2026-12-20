import { loadLesson, variants, printed, holds } from "./lib.ts";
const l = await loadLesson("thermal-circuits");
const get = (id: string) => l.problems.find((t: any) => t.id === id);
for (const s of variants(get("parallel-paths"))) { const Qm = printed(s.Qm), Qs = printed(s.Qs, "5"), fr = printed(s.frac, "3");
  if (!holds(100 * Qs.v / (Qm.v + Qs.v), fr)) console.log("pp fail", s.qm, s.Atank, s.As, s.L, Qm.s, Qs.s, fr.s, 100 * Qs.v / (Qm.v + Qs.v), s.frac); }
// layered: Rf:5, Rtot:3 sum; exact q
{ let a = 0, b = 0, n = 0; for (const s of variants(get("layered-wall-flux"))) { n++; const Ra = printed(s.Ra, "3"), Rf = printed(s.Rf, "5"), Ro = printed(s.Ro, "3"), Rt = printed(s.Rtot, "3");
  if (!holds(Ra.v + Rf.v + Ro.v, Rt)) a++; if (!holds((300 - s.Tl) / (0.004 / 120 + s.Lf * 1e-3 / 0.03 + 1 / s.hout), printed(s.q, "3"))) b++; }
  console.log(`layered Rf:5 Rtot:3 exact-q -> sum ${a}/${n}, q ${b}/${n}`); }
// cooldown exact
{ let a = 0, b = 0, n = 0; for (const s of variants(get("cooldown-time"))) { n++; const t = printed(s.t, "4");
  if (!holds(s.m * s.c / (s.h * s.A) * Math.log((s.T0 - 20) / 10), t)) a++; if (!holds(t.v / 60, printed(s.tmin, "3"))) b++; }
  console.log(`cooldown exact tau in t line -> t ${a}/${n}, min ${b}/${n}`); }
