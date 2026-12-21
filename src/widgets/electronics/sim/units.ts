/**
 * Engineering-notation number formatting for the circuit lab:
 * 4700 → "4.7 kΩ", 1e-7 → "100 nF", 0.0032 → "3.20 mA".
 *
 * Nothing here ever returns "NaN" or "undefined": a value that cannot be
 * shown becomes an em dash.
 */

const PREFIXES: readonly (readonly [number, string])[] = [
  [1e12, "T"],
  [1e9, "G"],
  [1e6, "M"],
  [1e3, "k"],
  [1, ""],
  [1e-3, "m"],
  [1e-6, "µ"],
  [1e-9, "n"],
  [1e-12, "p"],
  [1e-15, "f"],
];

export interface EngParts {
  /** The mantissa, already rounded, e.g. "4.70" or "−12.0". */
  text: string;
  /** SI prefix, e.g. "k", "m", "µ" or "". */
  prefix: string;
}

/**
 * Split a number into a 1–999 mantissa and an SI prefix.
 * `sig` significant figures; `trim` drops trailing zeros (for component values).
 */
export function engParts(x: number, sig = 3, trim = false): EngParts {
  if (!Number.isFinite(x)) return { text: "—", prefix: "" };
  const ax = Math.abs(x);
  if (ax < 1e-18) return { text: "0", prefix: "" };
  let idx = PREFIXES.findIndex(([m]) => ax >= m);
  if (idx < 0) idx = PREFIXES.length - 1;
  const digits = (v: number) => (v >= 100 ? 3 : v >= 10 ? 2 : 1);
  const render = (i: number) => {
    const m = ax / PREFIXES[i]![0];
    const s = m.toFixed(Math.max(0, sig - digits(m)));
    // Rounding can carry into a new digit (9.996 → "10.00"): keep `sig` figures ("10.0").
    return digits(Number(s)) > digits(m) ? m.toFixed(Math.max(0, sig - digits(Number(s)))) : s;
  };
  let s = render(idx);
  // Rounding can push 999.6 up to "1000": move to the next prefix.
  if (Number(s) >= 1000 && idx > 0) {
    idx -= 1;
    s = render(idx);
  }
  if (trim && s.includes(".")) s = s.replace(/0+$/, "").replace(/\.$/, "");
  if (Number(s) === 0) return { text: "0", prefix: "" };
  return { text: (x < 0 ? "−" : "") + s, prefix: PREFIXES[idx]![1] };
}

/** "4.7 kΩ", "100 nF", "−3.20 mA". Component values use `trim`; live readings keep their digits. */
export function formatEng(x: number, unit = "", sig = 3, trim = false): string {
  const p = engParts(x, sig, trim);
  const u = p.prefix + unit;
  return u ? `${p.text} ${u}` : p.text;
}

/** A component value: trimmed, e.g. "4.7 kΩ". */
export function formatValue(x: number, unit = ""): string {
  // Three figures are right for standard values ("4.7 kΩ"); a value someone typed keeps the digits it
  // needs ("1.001 kΩ"), so they can see their entry took.
  let sig = 3;
  while (sig < 6 && Math.abs(Number(x.toPrecision(sig)) - x) > Math.abs(x) * 1e-9) sig++;
  return formatEng(x, unit, sig, true);
}

/**
 * Below about a microvolt and a nanoamp a bench meter shows nothing but its own noise, and so do the readings here:
 * what is left is leakage through gmin or the milliohm of a closed switch. The power floor is a nanoamp at 10 V, so
 * that a part whose current reads 0 A reads 0 W as well.
 */
const FLOOR: Record<string, number> = { V: 1e-6, A: 1e-9, W: 1e-8 };

/** A live reading: fixed 3 significant figures, tiny values snapped to zero. */
export function formatLive(x: number, unit: string, sig = 3): string {
  if (!Number.isFinite(x)) return "—";
  const floor = FLOOR[unit] ?? 0;
  return formatEng(Math.abs(x) < floor ? 0 : x, unit, sig);
}

/** Like `formatLive` but split for a <Readout value unit>. */
export function liveParts(x: number, unit: string, sig = 3): { value: string; unit: string } {
  if (!Number.isFinite(x)) return { value: "—", unit };
  const floor = FLOOR[unit] ?? 0;
  const p = engParts(Math.abs(x) < floor ? 0 : x, sig);
  return { value: p.text, unit: p.prefix + unit };
}

const MULT: Record<string, number> = { T: 1e12, G: 1e9, M: 1e6, k: 1e3, K: 1e3, m: 1e-3, u: 1e-6, "µ": 1e-6, "μ": 1e-6, n: 1e-9, p: 1e-12, f: 1e-15 };

/**
 * Parse what a person types for a component value: "4.7k", "4k7", "100n",
 * "100 nF", "2.2 µH", "1M", "1meg", "−5 V", "1e-6". Returns undefined if it is not a number.
 * "m" is milli and "M" is mega, as on a schematic.
 */
export function parseEng(text: string): number | undefined {
  if (typeof text !== "string") return undefined;
  let s = text.trim().replace(/−/g, "-").replace(/,/g, ".");
  // "4k7" → "4.7k", "2R2" → "2.2"
  s = s.replace(/^([-+]?\d+)([kKMGmuµμnpR])(\d+)/, (_, a: string, p: string, b: string) => `${a}.${b}${p === "R" ? "" : p}`);
  const m = /^([-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?)\s*(.*)$/.exec(s);
  if (!m) return undefined;
  const num = Number(m[1]);
  if (!Number.isFinite(num)) return undefined;
  const rest = m[2]!.trim();
  let mult = 1;
  if (/^meg/i.test(rest)) mult = 1e6;
  else if (rest.length > 0) {
    const c = rest[0]!;
    // A lone unit letter (F, H, V, A, W, Ω, s, Hz, %) is not a prefix.
    const isUnitOnly = /^(F|H|V|A|W|Ω|ohm|s|Hz|%)$/i.test(rest) && !(rest.length === 1 && c in MULT && c !== "F");
    if (!isUnitOnly && c in MULT) mult = MULT[c]!;
  }
  const v = num * mult;
  return Number.isFinite(v) ? v : undefined;
}

/** The E24 preferred-number series, one decade. */
export const E24 = [1.0, 1.1, 1.2, 1.3, 1.5, 1.6, 1.8, 2.0, 2.2, 2.4, 2.7, 3.0, 3.3, 3.6, 3.9, 4.3, 4.7, 5.1, 5.6, 6.2, 6.8, 7.5, 8.2, 9.1] as const;

/** Nearest E24 value (on a log scale) — what you can actually buy. */
export function snapE24(x: number): number {
  if (!(x > 0) || !Number.isFinite(x)) return x;
  const exp = Math.floor(Math.log10(x));
  const mant = x / Math.pow(10, exp);
  let best = 1;
  let bestD = Infinity;
  for (const e of [...E24, 10]) {
    const d = Math.abs(Math.log(e / mant));
    if (d < bestD) {
      bestD = d;
      best = e;
    }
  }
  return Number((best * Math.pow(10, exp)).toPrecision(3));
}

/** Round to a "nice" 1–2–5 number at or above x (x > 0). */
export function niceCeil(x: number): number {
  if (!(x > 0) || !Number.isFinite(x)) return 1;
  const exp = Math.floor(Math.log10(x));
  const m = x / Math.pow(10, exp);
  const n = m <= 1 ? 1 : m <= 2 ? 2 : m <= 5 ? 5 : 10;
  return n * Math.pow(10, exp);
}
