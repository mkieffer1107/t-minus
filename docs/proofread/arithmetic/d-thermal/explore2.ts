import { loadLesson, variants, printed, holds } from "./lib.ts";
const l = await loadLesson("thermal-circuits");
const get = (id: string) => l.problems.find((t: any) => t.id === id);
const U = undefined;
// parallel-paths
for (const qs of ["3", "4", "5", "6"]) for (const fs of ["3"]) { let f = 0, n = 0, g = 0;
  for (const s of variants(get("parallel-paths"))) { n++; const Qm = printed(s.Qm, U), Qs = printed(s.Qs, qs);
    if (!holds(s.qm * s.Atank, Qm)) g++; if (!holds(100 * Qs.v / (Qm.v + Qs.v), printed(s.frac, fs))) f++; }
  console.log(`parallel-paths Qm default, Qs:${qs}, frac:${fs} -> Qm line ${g}/${n}, share ${f}/${n}`); }
// layered-wall-flux
for (const rf of ["3", "4", "5"]) for (const rt of ["3", "4", "5", "6"]) { let a = 0, b = 0, n = 0;
  for (const s of variants(get("layered-wall-flux"))) { n++; const Ra = printed(s.Ra, "3"), Rf = printed(s.Rf, rf), Ro = printed(s.Ro, "3"), Rt = printed(s.Rtot, rt);
    if (!holds(Ra.v + Rf.v + Ro.v, Rt)) a++; if (!holds((300 - s.Tl) / Rt.v, printed(s.q, "3"))) b++; }
  console.log(`layered-wall-flux Rf:${rf} Rtot:${rt} -> sum ${a}/${n}, q ${b}/${n}`); }
// outer-surface-temp
for (const rf of ["3", "4", "5"]) for (const qs of ["3", "4", "5"]) { let a = 0, b = 0, n = 0;
  for (const s of variants(get("outer-surface-temp"))) { n++; const Ra = printed(s.Ra, "3"), Rf = printed(s.Rf, rf), Ro = printed(s.Ro, "3"), q = printed(s.q, qs);
    if (!holds(210 / (Ra.v + Rf.v + Ro.v), q)) a++; if (!holds(300 - q.v * Ro.v, printed(s.Ts, "4"))) b++; }
  console.log(`outer-surface-temp Rf:${rf} q:${qs} -> q ${a}/${n}, Ts ${b}/${n}`); }
// box-on-plate
for (const rc of ["3", "4", "5", "6"]) { let a = 0, n = 0;
  for (const s of variants(get("box-on-plate"))) { n++; const Rc = printed(s.Rc, rc); if (!holds(s.Tplate + s.P * Rc.v, printed(s.Tbox, "3"))) a++; }
  console.log(`box-on-plate Rc:${rc} -> Tbox ${a}/${n}`); }
{ let a = 0, n = 0; for (const s of variants(get("box-on-plate"))) { n++; if (!holds(s.Tplate + s.P * s.Rpp / s.Acm2, printed(s.Tbox, "3"))) a++; } console.log(`box-on-plate exact fraction -> Tbox ${a}/${n}`); }
// cooldown-time
for (const ts of ["4", "5", "6", "7"]) for (const tt of ["4", "5"]) { let a = 0, b = 0, n = 0;
  for (const s of variants(get("cooldown-time"))) { n++; const tau = printed(s.tau, ts), t = printed(s.t, tt);
    if (!holds(tau.v * Math.log((s.T0 - 20) / 10), t)) a++; if (!holds(t.v / 60, printed(s.tmin, "3"))) b++; }
  console.log(`cooldown-time tau:${ts} t:${tt} -> t ${a}/${n}, min ${b}/${n}`); }
