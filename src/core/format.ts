/** Number formatting shared by problem templates, widgets and the UI. */

const SUP: Record<string, string> = {
  "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹", "-": "⁻",
};

function trimZeros(s: string): string {
  return s.includes(".") ? s.replace(/0+$/, "").replace(/\.$/, "") : s;
}

function group(intPart: string, sep: string): string {
  return intPart.replace(/\B(?=(\d{3})+(?!\d))/g, sep);
}

/** Round to `sig` significant figures. */
export function roundSig(x: number, sig: number): number {
  if (x === 0 || !Number.isFinite(x)) return x;
  const p = Math.pow(10, sig - 1 - Math.floor(Math.log10(Math.abs(x))));
  return Math.round(x * p) / p;
}

function sci(x: number, decimals: number, math: boolean, trim: boolean): string {
  let exp = Math.floor(Math.log10(Math.abs(x)));
  let mant = x / Math.pow(10, exp);
  let m = mant.toFixed(decimals);
  if (Math.abs(Number(m)) >= 10) {
    exp += 1;
    mant = x / Math.pow(10, exp);
    m = mant.toFixed(decimals);
  }
  if (trim) m = trimZeros(m);
  if (math) return `${m} \\times 10^{${exp}}`;
  const sup = String(exp).split("").map((ch) => SUP[ch] ?? ch).join("");
  return `${m} × 10${sup}`;
}

export interface FormatOptions {
  /** Output is going inside LaTeX math. */
  math?: boolean;
  /** Significant figures for the default format (4). */
  sig?: number;
}

/**
 * Format a number for display.
 *
 * `spec` (the part after the colon in `{{name:spec}}`):
 *   - omitted → 4 significant figures, integers shown exactly, scientific when very large/small
 *   - `3`     → 3 significant figures
 *   - `.2f`   → fixed, 2 decimals
 *   - `e2`    → scientific, 2 decimals in the mantissa
 *   - `int`   → rounded to an integer
 *
 * Whatever the spec, a comma marks the thousands from 1,000 up, as in the prose of the lessons.
 */
export function formatNumber(x: number, spec?: string, opts: FormatOptions = {}): string {
  const math = !!opts.math;
  const sep = math ? "{,}" : ",";
  if (Number.isNaN(x)) return math ? "\\text{NaN}" : "NaN";
  if (!Number.isFinite(x)) return math ? (x > 0 ? "\\infty" : "-\\infty") : x > 0 ? "∞" : "−∞";

  if (spec === "int") {
    const s = Math.round(x).toFixed(0);
    return withSign(group(s.replace("-", ""), sep), x < 0 && Number(s) !== 0, math);
  }
  let m = /^\.(\d+)f$/.exec(spec ?? "");
  if (m) {
    const s = x.toFixed(Number(m[1]));
    const [i, f] = s.replace("-", "").split(".");
    const body = group(i!, sep);
    return withSign(f ? `${body}.${f}` : body, s.startsWith("-") && Number(s) !== 0, math);
  }
  m = /^e(\d+)$/.exec(spec ?? "");
  if (m) return x === 0 ? "0" : fixMinus(sci(x, Number(m[1]), math, false), math);

  const sig = spec && /^\d+$/.test(spec) ? Number(spec) : (opts.sig ?? 4);
  if (x === 0) return "0";
  const ax = Math.abs(x);
  // Integers are shown exactly (up to a sensible size) unless a sig-fig spec was given.
  if (!spec && Number.isInteger(x) && ax < 1e7) {
    return withSign(group(String(ax), sep), x < 0, math);
  }
  if (ax >= 1e7 || ax < 1e-3) return fixMinus(sci(x, Math.max(0, sig - 1), math, !spec), math);
  const r = roundSig(x, sig);
  const digitsBefore = Math.floor(Math.log10(Math.abs(r))) + 1;
  const decimals = Math.max(0, sig - digitsBefore);
  let s = Math.abs(r).toFixed(decimals);
  if (!spec) s = trimZeros(s);
  const [i, f] = s.split(".");
  const body = group(i!, sep);
  return withSign(f ? `${body}.${f}` : body, r < 0, math);
}

function withSign(body: string, negative: boolean, math: boolean): string {
  if (!negative) return body;
  return math ? `-${body}` : `−${body}`;
}

function fixMinus(s: string, math: boolean): string {
  return math ? s : s.replace(/^-/, "−");
}

/** Compact UI formatting: 12,340 / 1.23 M / 0.012 */
export function compact(x: number, sig = 3): string {
  const ax = Math.abs(x);
  if (ax >= 1e9) return `${trimZeros((x / 1e9).toPrecision(sig))} B`;
  if (ax >= 1e6) return `${trimZeros((x / 1e6).toPrecision(sig))} M`;
  if (ax >= 1e4) return group(Math.round(x).toString(), ",");
  return formatNumber(x, String(sig));
}

/** 95 → "1 h 35 min", 30 → "30 min" */
export function formatMinutes(min: number): string {
  const m = Math.round(min);
  if (m < 60) return `${m} min`;
  const h = Math.floor(m / 60);
  const r = m % 60;
  return r ? `${h} h ${r} min` : `${h} h`;
}

export function formatDuration(ms: number): string {
  const s = Math.round(ms / 1000);
  if (s < 60) return `${s}s`;
  const m = Math.floor(s / 60);
  if (m < 60) return `${m}m ${String(s % 60).padStart(2, "0")}s`;
  return `${Math.floor(m / 60)}h ${String(m % 60).padStart(2, "0")}m`;
}

export function pluralize(n: number, one: string, many = `${one}s`): string {
  return `${n} ${n === 1 ? one : many}`;
}
