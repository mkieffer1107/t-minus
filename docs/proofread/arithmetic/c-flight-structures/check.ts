// General check of printed arithmetic: every "numbers = number" step in prompt, hints, solution, rubric,
// recomputed from the numbers as printed, over every variant (or a deterministic sample when there are very many).
// usage: bun check.ts <lesson> [problem ...] [--cap N] [--all] [--v]
import { lessonFromSource, enumerate, render, type Piece } from "./lib.ts";
import { chains, type Side } from "./latex.ts";

const argv = process.argv.slice(2);
const flagN = (n: string, d: number) => { const i = argv.indexOf(`--${n}`); return i >= 0 ? Number(argv[i + 1]) : d; };
const CAP = flagN("cap", 4000);
const VERBOSE = argv.includes("--v");
const SHOWSCALED = !argv.includes("--noscaled");
const pos = argv.filter((a, i) => !a.startsWith("--") && !(i > 0 && argv[i - 1] === "--cap"));
const [lessonId, ...only] = pos;
const lesson = lessonFromSource(lessonId!);

const SCALES: [number, string][] = [];
for (let k = -15; k <= 15; k++) if (k !== 0) SCALES.push([10 ** k, `1e${k}`]);
SCALES.push([9.81, "×9.81"], [1 / 9.81, "÷9.81"], [9.807, "×9.807"], [1 / 9.807, "÷9.807"]);
SCALES.push([180 / Math.PI, "rad→deg"], [Math.PI / 180, "deg→rad"], [60, "×60"], [1 / 60, "÷60"], [3600, "×3600"], [1 / 3600, "÷3600"], [86400, "×86400"], [1 / 86400, "÷86400"], [2 * Math.PI, "×2π"], [1 / (2 * Math.PI), "÷2π"], [3.6, "×3.6"], [1 / 3.6, "÷3.6"], [9.80665, "×g0"], [1 / 9.80665, "÷g0"], [1e-3 * 60, "×0.06"], [1e3 / 60, "×1000/60"]);

function textFragments(s: string): string[] {
  const out: string[] = [];
  const rx = /[-−+]?\(?\d[\d,.]*\)?%?(?:\s*(?:[×·*/+\-−^=≈()])\s*\(?[-−]?\d[\d,.]*\)?%?)+/g;
  for (const m of s.matchAll(rx)) {
    if (!/[=≈]/.test(m[0])) continue;
    out.push(m[0].replace(/(\d),(?=\d{3})/g, "$1").replace(/[.,]$/, ""));
  }
  return out;
}

type Hit = { n: number; ex: string; worst: number; worstEx: string; tplText: string; where: string; cat: string; note: string };

for (const tpl of lesson.problems ?? []) {
  if (only.length && !only.includes(tpl.id)) continue;
  // template pieces, in the same order as rendered pieces
  const tplPieces: Piece[] = render(tpl, {});
  const hits = new Map<string, Hit>();
  const lint = new Map<string, { n: number; ex: string }>();
  let nvar = 0;
  const info = enumerate(tpl, (s) => {
    nvar++;
    const pieces = render(tpl, s);
    const seen = new Set<string>();
    pieces.forEach((pc, pi) => {
      // lint: hand-glued thousands separators and friends
      const bad = pc.kind === "math"
        ? /\d{4,}\{,\}\d|\{,\}\d{1,2}(?!\d)|\{,\}\d{4,}|\.\d+\{,\}\d|\{\{|NaN|undefined|Infinity|\d\s*-\s*-\s*\d|\+\s*-\s*\d|\d+e[-+]?\d+/.exec(pc.v)
        : /\d{4,},\d{3}(?!\d)|\d\.\d+,\d{3}(?!\d)|\{\{|NaN|undefined|Infinity/.exec(pc.v);
      if (bad) { const key = `${pc.where}#${pi}:${bad[0].replace(/\d+/g, "#")}`; const h = lint.get(key) ?? { n: 0, ex: pc.v.slice(Math.max(0, bad.index - 30), bad.index + 40) }; if (!seen.has(key)) { h.n++; seen.add(key); } lint.set(key, h); }
      const srcs = pc.kind === "math" ? [pc.v] : textFragments(pc.v);
      srcs.forEach((src, fi) => {
        let cs; try { cs = chains(src); } catch { return; }
        cs.forEach((c, ci) => {
          for (let i = 0; i < c.sides.length - 1; i++) {
            const A = c.sides[i]!; if (!A.val) continue;
            // next numeric side through an unbroken chain of = / ≈
            let j = i + 1; let B: Side | null = null;
            for (; j < c.sides.length; j++) { const S = c.sides[j]!; if (S.rel !== "eq" && S.rel !== "approx") break; if (S.val) { B = S; break; } }
            if (!B || !B.val) continue;
            const a = A.val, b = B.val;
            const key = `${pc.where}#${pi}.${fi}.${ci}.${i}-${j}`;
            const record = (cat: string, excess: number, note: string) => {
              const k2 = key + "|" + cat + "|" + note;
              const ex = `${A.raw}  =  ${B!.raw}   [from shown: ${+a.v.toPrecision(9)}]`;
              const h = hits.get(k2) ?? { n: 0, ex, worst: -1, worstEx: ex, tplText: tplPieces[pi]?.v ?? "?", where: pc.where, cat, note };
              if (!seen.has(k2)) { h.n++; seen.add(k2); }
              if (excess > h.worst) { h.worst = excess; h.worstEx = ex; }
              hits.set(k2, h);
            };
            if (b.lit !== null || a.lit !== null) {
              // tolerance from the literal side(s)
              const target = b.lit !== null ? b : a; const srcv = b.lit !== null ? a : b;
              const u = target.ulp;
              const both = a.lit !== null && b.lit !== null;
              const offBy = (x: number) => Math.abs(x - target.v) - (0.5 * u * (1 + 1e-9) + 1e-12 * Math.abs(target.v));
              const d0 = offBy(srcv.v);
              if (d0 <= 0) { if (VERBOSE) record("ok", 0, ""); continue; }
              // scale?
              let found: [number, string] | null = null;
              for (const sc of SCALES) { const vs = srcv.v * sc[0]; if (Math.abs(vs - target.v) <= Math.max(0.75 * u, Math.abs(target.v) * 0.012)) { found = sc; break; } }
              if (found) {
                const d1 = offBy(srcv.v * found[0]);
                const unitsNote = `factor ${found[1]}  units ${JSON.stringify(a.units)}${a.deg ? "°" : ""}${a.ang ? "(angle)" : ""} → ${JSON.stringify(b.units)}${b.deg ? "°" : ""}`;
                if (d1 <= 0) { if (SHOWSCALED) record(both ? "SCALED-lit" : "SCALED", 0, unitsNote); continue; }
                // literal restated with more figures than its source
                if (both) { const srcU = (b.lit !== null && a.lit !== null ? a.ulp : 0) * found[0]; if (Math.abs(srcv.v * found[0] - target.v) <= 0.5 * u + 0.5 * srcU * (1 + 1e-9)) { record("FINER-lit", d1 / u, unitsNote); continue; } }
                record(both ? "MISMATCH-lit(scaled)" : "MISMATCH(scaled)", d1 / u, unitsNote); continue;
              }
              if (both) { const srcU = a.ulp; if (Math.abs(a.v - b.v) <= 0.5 * b.ulp + 0.5 * srcU * (1 + 1e-9)) { record("FINER-lit", d0 / u, ""); continue; } }
              record(both ? "MISMATCH-lit" : "MISMATCH", d0 / u, `units ${JSON.stringify(a.units)} → ${JSON.stringify(b.units)}`);
            } else {
              const d = Math.abs(a.v - b.v) / Math.max(Math.abs(a.v), Math.abs(b.v), 1e-300);
              if (d > 1e-9) record("EXPR≠EXPR", d, "");
            }
          }
        });
      });
    });
  }, CAP);
  const head = `${tpl.id}: ${nvar} variants${info.sampled ? ` (sample of ${info.total})` : ""}`;
  const lines: string[] = [];
  const order = ["MISMATCH", "MISMATCH(scaled)", "MISMATCH-lit", "MISMATCH-lit(scaled)", "EXPR≠EXPR", "FINER-lit", "SCALED", "SCALED-lit", "ok"];
  const sorted = [...hits.values()].sort((x, y) => order.indexOf(x.cat) - order.indexOf(y.cat) || y.n - x.n);
  for (const h of sorted) {
    lines.push(`  ${h.cat.padEnd(18)} ${String(h.n).padStart(5)}/${nvar}  [${h.where}] ${h.note}`);
    lines.push(`        tpl: ${h.tplText.replace(/\s+/g, " ").slice(0, 230)}`);
    lines.push(`        e.g. ${h.ex}`);
    if (h.worst > 0 && h.worstEx !== h.ex) lines.push(`        worst (${h.worst.toFixed(2)} ulp over): ${h.worstEx}`);
    else if (h.worst > 0) lines.push(`        (${h.worst.toFixed(2)} ulp over at worst)`);
  }
  for (const [k, h] of lint) lines.push(`  LINT ${h.n}/${nvar} ${k}   e.g. …${h.ex}…`);
  console.log(lines.length ? head + "\n" + lines.join("\n") : head + "  ok");
}
