// Every printed step of every numeric problem in the thermal lessons, recomputed for every variant from the
// numbers as printed. `SIG` and the per-problem specs describe the text; `need` checks they really are in the
// rendered solution, so a recipe that no longer matches the lesson shows up as NOT IN TEXT.
// usage: bun steps.ts <before|after> [lesson-id ...]
import { loadLesson, variants, render, printed, lit, Tally, type Printed } from "./lib.ts";

const mode = process.argv[2] ?? "after";
const after = mode === "after";
type Recipe = (s: any, T: Tally, text: string) => void;
const SIG = lit(after ? "5.6703744\\times10^{-8}" : "5.67\\times10^{-8}");
const P = (s: any) => (name: string, spec?: string) => printed(s[name], spec);
const p4 = (x: number) => x ** 4;
const needAll = (T: Tally, text: string, o: Record<string, Printed>) => { for (const [k, v] of Object.entries(o)) T.need(text, k, v); };

const recipes: Record<string, Record<string, Recipe>> = {
  "heat-transfer-modes": {
    "conduction-wall": (s, T, text) => {
      const p = P(s); const L = p("L"), Q = p("Q"); needAll(T, text, { L, Q });
      T.step("mm to m", s.Lmm / 1000, L, `${s.Lmm} mm`);
      T.step("k A dT / L", s.k * s.A * s.dT / L.v, Q, `${s.k} x ${s.A} x ${s.dT}/${L.s}`);
    },
    "convection-surface-temp": (s, T, text) => {
      const p = P(s); const dT = p("dT"); needAll(T, text, { dT });
      T.step("P/(hA)", s.P / (s.h * s.A), dT, `${s.P}/(${s.h} x ${s.A})`);
    },
    "radiated-power": (s, T, text) => {
      const p = P(s); const Q = p("Q"); needAll(T, text, { Q, sigma: SIG });
      T.step("eps sigma A (T^4-300^4)", s.eps * SIG.v * s.A * (p4(s.T) - p4(300)), Q, `${s.eps} x ${SIG.s} x ${s.A} x (${s.T}^4 - 300^4)`);
    },
    "you-radiate": (s, T, text) => {
      const p = P(s); const Q = p("Q"); needAll(T, text, { Q, sigma: SIG });
      T.step("0.98 sigma A (Ts^4-Troom^4)", 0.98 * SIG.v * s.A * (p4(s.Ts) - p4(s.Troom)), Q, `0.98 x ${SIG.s} x ${s.A} x (${s.Ts}^4 - ${s.Troom}^4)`);
    },
    "radiation-vs-conduction": (s, T, text) => {
      const p = P(s); const qc = p("qc", after ? undefined : "3"), qr = p("qr", after ? "5" : "3"), ratio = p("ratio", "3");
      needAll(T, text, { qc, qr, ratio });
      T.step("q_a", 0.03 * 210 / (s.Lmm * 1e-3), qc, `0.03 x 210/(${s.Lmm}e-3)`);
      if (after) { needAll(T, text, { sigma: SIG }); T.step("q_b", s.eps * SIG.v * (p4(300) - p4(90)), qr, `${s.eps} x ${SIG.s} x (300^4 - 90^4)`); }
      else T.step("q_b (symbolic in the text; here with the lesson's sigma = 5.67e-8)", s.eps * 5.67e-8 * (p4(300) - p4(90)), qr, `${s.eps} x 5.67e-8 x (300^4 - 90^4)`);
      T.step("ratio from the two shown fluxes", qr.v / qc.v, ratio, `${qr.s}/${qc.s}`);
    },
  },
  "thermal-circuits": {
    "parallel-paths": (s, T, text) => {
      const p = P(s); const Qm = p("Qm", after ? undefined : "3"), Qs = p("Qs", after ? "5" : "3"), frac = p("frac", "3");
      needAll(T, text, { Qm, Qs, frac });
      T.step("qm x Atank", s.qm * s.Atank, Qm, `${s.qm} x ${s.Atank}`);
      T.step("strut", 15 * s.As * 1e-4 * 210 / (s.L / 100), Qs, `15 x ${s.As}e-4 x 210/(${s.L}/100)`);
      T.step("share from shown", 100 * Qs.v / (Qm.v + Qs.v), frac, `${Qs.s}/(${Qm.s} + ${Qs.s}) %`);
    },
    "layered-wall-flux": (s, T, text) => {
      const p = P(s); const Ra = p("Ra", "3"), Rf = p("Rf", after ? "5" : "3"), Ro = p("Ro", "3"), Rtot = p("Rtot", "3"), q = p("q", "3");
      needAll(T, text, { Ra, Rf, Ro, Rtot, q });
      T.step("Ra", 0.004 / 120, Ra, "0.004/120");
      T.step("Rf", s.Lf * 1e-3 / 0.03, Rf, `${s.Lf}e-3/0.03`);
      T.step("Ro", 1 / s.hout, Ro, `1/${s.hout}`);
      T.step("sum of the three shown", Ra.v + Rf.v + Ro.v, Rtot, `${Ra.s} + ${Rf.s} + ${Ro.s}`);
      if (after) T.step("q from the unrounded sum", (300 - s.Tl) / (0.004 / 120 + s.Lf * 1e-3 / 0.03 + 1 / s.hout), q, `(300 - ${s.Tl})/(0.004/120 + ${s.Lf}e-3/0.03 + 1/${s.hout})`);
      else T.step("q", (300 - s.Tl) / Rtot.v, q, `(300 - ${s.Tl})/${Rtot.s}`);
    },
    "outer-surface-temp": (s, T, text) => {
      const p = P(s); const Ra = p("Ra", "3"), Rf = p("Rf", after ? "5" : "3"), Ro = p("Ro", "3"), q = p("q", after ? "4" : "3"), Ts = p("Ts", "4");
      needAll(T, text, { Ra, Rf, Ro, q, Ts });
      T.step("q", 210 / (Ra.v + Rf.v + Ro.v), q, `210/(${Ra.s} + ${Rf.s} + ${Ro.s})`);
      T.step("Ts from shown q and R", 300 - q.v * Ro.v, Ts, `300 - ${q.s} x ${Ro.s}`);
    },
    "box-on-plate": (s, T, text) => {
      const p = P(s);
      if (!after) {
        const Rc = p("Rc", "3"), Tbox = p("Tbox", "3"); needAll(T, text, { Rc, Tbox });
        T.step("Rc", s.Rpp * 1e-4 / (s.Acm2 * 1e-4), Rc, `${s.Rpp}e-4/(${s.Acm2}e-4)`);
        T.step("Tplate + P x Rc", s.Tplate + s.P * Rc.v, Tbox, `${s.Tplate} + ${s.P} x ${Rc.s}`);
      } else {
        const Rc = p("Rc", "3"), Tbox = p("Tbox", "3"); needAll(T, text, { Rc, Tbox });
        T.step("Rc", s.Rpp * 1e-4 / (s.Acm2 * 1e-4), Rc, `${s.Rpp}e-4/(${s.Acm2}e-4)`);
        T.step("Tplate + P x Rpp/Acm2", s.Tplate + s.P * s.Rpp / s.Acm2, Tbox, `${s.Tplate} + ${s.P} x ${s.Rpp}/${s.Acm2}`);
      }
    },
    "cooldown-time": (s, T, text) => {
      const p = P(s); const tau = p("tau", "4"), t = p("t", "4"), tmin = p("tmin", "3");
      needAll(T, text, { tau, t, tmin });
      T.step("tau", s.m * s.c / (s.h * s.A), tau, `${s.m} x ${s.c}/(${s.h} x ${s.A})`);
      if (after) T.step("t from the unrounded tau", s.m * s.c / (s.h * s.A) * Math.log((s.T0 - 20) / 10), t, `${s.m} x ${s.c}/(${s.h} x ${s.A}) x ln((${s.T0} - 20)/10)`);
      else T.step("t from shown tau", tau.v * Math.log((s.T0 - 20) / 10), t, `${tau.s} x ln((${s.T0} - 20)/10)`);
      T.step("s to min", t.v / 60, tmin, `${t.s}/60`);
    },
    "biot-check": (s, T, text) => {
      const p = P(s); const Lc = p("Lc"), Bi = p("Bi", "3"); needAll(T, text, { Lc, Bi });
      T.step("Lc", s.th / 2 / 1000, Lc, `${s.th}/2 mm`);
      T.step("Bi", s.h * Lc.v / s.k, Bi, `${s.h} x ${Lc.s}/${s.k}`);
    },
  },
};

const only = process.argv.slice(3);
let bad = 0;
for (const [lessonId, probs] of Object.entries(recipes)) {
  if (only.length && !only.includes(lessonId)) continue;
  const lesson = await loadLesson(lessonId);
  console.log(`== ${lessonId} (${mode})`);
  for (const t of lesson.problems) if (t.type === "numeric" && !probs[t.id]) console.log(`!! no recipe for ${t.id}`);
  for (const [pid, recipe] of Object.entries(probs)) {
    const tpl = lesson.problems.find((t: any) => t.id === pid);
    if (!tpl) { console.log(`!! ${pid} not in lesson`); continue; }
    const T = new Tally();
    for (const s of variants(tpl)) { T.combos++; recipe(s, T, render(tpl, s).solution); }
    bad += T.report(pid);
  }
}
console.log(bad ? `${bad} line(s) reported` : "all steps hold in every variant");
