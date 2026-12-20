import { scopes, shown, agrees, fmt } from "./enum.ts";
const sc = await scopes("oscillations", "slosh-cylinder");
let bad = 0;
for (const s of sc) { const v = 1.841 * s.n * 9.80665 / s.R * Math.tanh(shown(s.arg, "4")); if (!agrees(v, s.w2, "4")) { bad++; console.log("slosh bad", s.R, s.h, s.n, v, fmt(s.w2, "4")); } if (!agrees(Math.sqrt(shown(s.w2, "4")) / (2 * Math.PI), s.f, "3")) { bad++; console.log("f bad"); } }
console.log("slosh-cylinder after fix: bad", bad, "of", sc.length);
