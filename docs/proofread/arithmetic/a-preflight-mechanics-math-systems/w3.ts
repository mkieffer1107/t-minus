import { scopes, shown, agrees, count, fmt } from "./enum.ts";
const dc = await scopes("oscillations", "decay-cycles");
for (const a of ["4","5","6"]) { const r = count(dc, (s) => agrees(shown(s.per, a) ** s.N, s.left / 100, "3") || agrees(100 * shown(s.per, a) ** s.N, s.left, "3")); const r0 = count(dc, (s) => agrees(Math.exp(-2 * Math.PI * s.z / Math.sqrt(1 - s.z ** 2)), s.per, a)); console.log(`decay-cycles per:${a}`, r.bad, "/", r.of, "line1", r0.bad); }
const ra = await scopes("oscillations", "resonant-amplification");
for (const a of ["3","4","5"]) { const r = count(ra, (s) => agrees(s.xs * shown(s.Q, a), s.X, "3")); const r0 = count(ra, (s) => agrees(1 / (2 * s.z), s.Q, a)); console.log(`resonant-amplification Q:${a}`, r.bad, "/", r.of, "Q line", r0.bad, r.ex ? [r.ex.xs, r.ex.z, r.ex.Q, r.ex.X] : ""); }
const sc = await scopes("oscillations", "slosh-cylinder");
for (const s of sc) { const v = 1.841 * s.n * 9.807 / s.R * Math.tanh(shown(s.arg, "4")); console.log("slosh-cylinder", s.tank, s.R, s.h, s.n, "arg", fmt(s.arg, "4"), "1.841*h/R=", 1.841 * s.h / s.R, "w2", fmt(s.w2, "4"), "from shown", v, agrees(v, s.w2, "4"), "f", fmt(s.f, "3"), "sqrt(w2 shown)/2pi", Math.sqrt(shown(s.w2, "4")) / (2 * Math.PI), agrees(Math.sqrt(shown(s.w2, "4")) / (2 * Math.PI), s.f, "3")); }
