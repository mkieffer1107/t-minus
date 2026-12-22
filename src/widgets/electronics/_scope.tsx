/**
 * Oscilloscope for the circuit lab: a ring buffer of probe samples, rolling
 * statistics for probes, and an SVG screen with one vertical scale per unit.
 */
import { useEffect, useId, useRef, useState } from "react";
import { C, Label, seriesColor } from "../lib";
import { formatEng, niceCeil } from "./sim/units";
import type { ProbeStat } from "./sim/types";

export class ScopeBuffer {
  readonly cap: number;
  readonly t: Float64Array;
  /** The value at each recorded sample time. */
  readonly vals = new Map<string, Float64Array>();
  /** The lowest and highest value since the previous recorded sample, so a spike between samples is never lost. */
  readonly mins = new Map<string, Float64Array>();
  readonly maxs = new Map<string, Float64Array>();
  private readonly pending = new Map<string, [number, number]>();
  /** ∫v dt and ∫v² dt up to each recorded sample. An average taken from these does not depend on how the samples are spaced. */
  readonly areas = new Map<string, Float64Array>();
  readonly squares = new Map<string, Float64Array>();
  /** The same up to the last value given, recorded or not, with its time and the value itself. */
  private readonly last = new Map<string, { t: number; v: number; area: number; square: number }>();
  head = 0;
  count = 0;
  lastT = Number.NEGATIVE_INFINITY;

  constructor(cap = 900) {
    this.cap = cap;
    this.t = new Float64Array(cap);
  }

  clear(): void {
    this.head = 0;
    this.count = 0;
    this.lastT = Number.NEGATIVE_INFINITY;
    this.vals.clear();
    this.mins.clear();
    this.maxs.clear();
    this.pending.clear();
    this.areas.clear();
    this.squares.clear();
    this.last.clear();
  }

  private arr(m: Map<string, Float64Array>, id: string): Float64Array {
    let a = m.get(id);
    if (!a) {
      a = new Float64Array(this.cap).fill(Number.NaN);
      m.set(id, a);
    }
    return a;
  }

  /** Record one sample if at least `minDt` has passed since the last one (extremes in between are kept). */
  push(t: number, values: Record<string, number>, minDt: number): void {
    if (!Number.isFinite(t)) return;
    if (t < this.lastT) this.clear(); // time went backwards: a reset
    const record = t - this.lastT >= minDt;
    for (const [id, v] of Object.entries(values)) {
      if (!Number.isFinite(v)) continue;
      const pe = this.pending.get(id);
      if (pe) {
        if (v < pe[0]) pe[0] = v;
        if (v > pe[1]) pe[1] = v;
      } else this.pending.set(id, [v, v]);
      const l = this.last.get(id);
      if (l) {
        const dt = t - l.t;
        l.area += (dt * (l.v + v)) / 2;
        l.square += (dt * (l.v * l.v + l.v * v + v * v)) / 3;
        l.t = t;
        l.v = v;
      } else this.last.set(id, { t, v, area: 0, square: 0 });
    }
    if (!record) return;
    this.lastT = t;
    const i = this.head;
    this.t[i] = t;
    for (const [id, v] of Object.entries(values)) {
      const pe = this.pending.get(id);
      this.arr(this.vals, id)[i] = Number.isFinite(v) ? v : Number.NaN;
      this.arr(this.mins, id)[i] = pe ? pe[0] : Number.NaN;
      this.arr(this.maxs, id)[i] = pe ? pe[1] : Number.NaN;
      this.arr(this.areas, id)[i] = this.last.get(id)?.area ?? Number.NaN;
      this.arr(this.squares, id)[i] = this.last.get(id)?.square ?? Number.NaN;
    }
    this.pending.clear();
    this.head = (i + 1) % this.cap;
    this.count = Math.min(this.cap, this.count + 1);
  }

  /**
   * Points of one probe with t ≥ tFrom, oldest first. Where the signal went outside the line between two samples
   * (a spike, a crest), the trace visits that extreme halfway between them; a plain slope stays a plain line.
   */
  series(id: string, tFrom: number): [number, number][] {
    const a = this.vals.get(id);
    const lo = this.mins.get(id);
    const hi = this.maxs.get(id);
    const out: [number, number][] = [];
    if (!a) return out;
    let from: [number, number] | undefined;
    for (let k = this.count; k >= 1; k--) {
      const i = (this.head - k + this.cap) % this.cap;
      const t = this.t[i]!;
      if (t < tFrom) continue;
      const v = a[i]!;
      if (!Number.isFinite(v)) continue;
      const mn = lo?.[i] ?? v;
      const mx = hi?.[i] ?? v;
      if (from && Number.isFinite(mn) && Number.isFinite(mx)) {
        const tol = 1e-6 * (Math.abs(mx) + Math.abs(mn)) + 1e-15;
        const mid = (from[0] + t) / 2;
        const outside: [number, number][] = [];
        if (mn < Math.min(from[1], v) - tol) outside.push([mid, mn]);
        if (mx > Math.max(from[1], v) + tol) outside.push([mid, mx]);
        // both: end with the one nearer the new value
        if (outside.length === 2 && Math.abs(mn - v) < Math.abs(mx - v)) outside.reverse();
        out.push(...outside);
      }
      from = [t, v];
      out.push(from);
    }
    return out;
  }

  /** The average since `tFrom` of v, or of v², from the integrals kept with the samples. */
  private average(id: string, tFrom: number, squared: boolean): number {
    const l = this.last.get(id);
    const sums = (squared ? this.squares : this.areas).get(id);
    if (!l || !sums) return Number.NaN;
    const total = squared ? l.square : l.area;
    let t = l.t;
    let sum = total;
    for (let k = 1; k <= this.count; k++) {
      const i = (this.head - k + this.cap) % this.cap;
      const ti = this.t[i]!;
      const si = sums[i]!;
      if (!Number.isFinite(si)) break;
      if (ti < tFrom) {
        // tFrom lies between this sample and the next: take the part after it
        sum -= ((sum - si) * (t - tFrom)) / (t - ti);
        t = tFrom;
        break;
      }
      t = ti;
      sum = si;
    }
    if (!(l.t > t)) return squared ? l.v * l.v : l.v;
    return (total - sum) / (l.t - t);
  }

  /** A statistic of one probe since `tFrom`; NaN when there is no data. Peak, min and p-p include spikes between samples. */
  stat(id: string, tFrom: number, stat: ProbeStat): number {
    if (stat === "mean") return this.average(id, tFrom, false);
    if (stat === "rms") return Math.sqrt(Math.max(0, this.average(id, tFrom, true)));
    const a = this.vals.get(id);
    if (!a || this.count === 0) return Number.NaN;
    const lo = this.mins.get(id);
    const hi = this.maxs.get(id);
    let n = 0;
    let max = Number.NEGATIVE_INFINITY;
    let min = Number.POSITIVE_INFINITY;
    for (let k = 1; k <= this.count; k++) {
      const i = (this.head - k + this.cap) % this.cap;
      if (this.t[i]! < tFrom) break;
      const v = a[i]!;
      if (!Number.isFinite(v)) continue;
      n++;
      const mx = Number.isFinite(hi?.[i] ?? Number.NaN) ? Math.max(v, hi![i]!) : v;
      const mn = Number.isFinite(lo?.[i] ?? Number.NaN) ? Math.min(v, lo![i]!) : v;
      if (mx > max) max = mx;
      if (mn < min) min = mn;
    }
    if (n === 0) return Number.NaN;
    switch (stat) {
      case "peak":
        return max;
      case "min":
        return min;
      case "pp":
        return max - min;
      case "amplitude":
        return (max - min) / 2;
    }
  }
}

/**
 * How much of the recent past a statistic is taken over: the last two screens, cut to whole periods of the source so
 * that an average holds still, and one whole period if that is longer. `period` is 0 when nothing in the circuit repeats;
 * `time` is how long the circuit has run, so that the average is right from the first whole period on.
 */
export function statSpan(window: number, period: number, time = Number.POSITIVE_INFINITY): number {
  return period > 0 ? period * Math.max(1, Math.floor(Math.min(2 * window, time) / period + 1e-6)) : 2 * window;
}

/** Time between recorded samples: 400 to a screen, or fewer (80 at least) when the statistics need more than two screens. */
export function sampleGap(window: number, span: number): number {
  return Math.min(window / 80, Math.max(window / 400, span / 800));
}

export interface Trace {
  id: string;
  label: string;
  unit: "V" | "A" | "W";
  /** Series colour index (1-based) or CSS colour. */
  color: number | string;
  /** Live value text for the legend. */
  value: string;
}

/** Symmetric/positive "nice" range that only shrinks when the signal has clearly shrunk. */
export function niceRange(lo: number, hi: number, prev?: [number, number], floor = 1e-12): [number, number] {
  if (!Number.isFinite(lo) || !Number.isFinite(hi)) return prev ?? [-1, 1];
  const m = Math.max(Math.abs(lo), Math.abs(hi), floor);
  const top = niceCeil(m * 1.08);
  let r: [number, number];
  if (lo >= -0.03 * top) r = [0, top];
  else if (hi <= 0.03 * top) r = [-top, 0];
  else r = [-top, top];
  if (prev) {
    const pspan = prev[1] - prev[0];
    const fits = lo >= prev[0] && hi <= prev[1];
    const tooBig = m < 0.3 * Math.max(Math.abs(prev[0]), Math.abs(prev[1]));
    if (fits && !tooBig && pspan > 0) return prev;
  }
  return r;
}

/** Smallest full-scale per unit, so a signal at (numerical) zero is drawn as a flat line, not magnified dust. */
const RANGE_FLOOR: Record<string, number> = { V: 0.01, A: 1e-6, W: 1e-6 };
const UNIT_NAME: Record<string, string> = { V: "volts", A: "amps", W: "watts" };

export function Scope({
  buffer,
  traces,
  window,
  tNow,
  ranges,
}: {
  buffer: ScopeBuffer;
  traces: Trace[];
  window: number;
  tNow: number;
  /** Persistent per-unit ranges (mutated). */
  ranges: Map<string, [number, number]>;
}) {
  const clip = `scope-${useId().replace(/:/g, "")}`;
  // Draw at the on-screen width (320–680 px) so the scale text stays readable on a phone.
  const boxRef = useRef<HTMLDivElement | null>(null);
  const [boxW, setBoxW] = useState(680);
  useEffect(() => {
    const el = boxRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => {
      const w = Math.round(el.getBoundingClientRect().width);
      if (w > 0) setBoxW((old) => (Math.abs(old - w) > 4 ? w : old));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const W = Math.max(320, Math.min(680, boxW));
  const H = 190;
  const m = { l: 52, r: 52, t: 10, b: 24 };
  const pw = W - m.l - m.r;
  const ph = H - m.t - m.b;
  const t1 = Math.max(tNow, window);
  const t0 = t1 - window;
  const units = [...new Set(traces.map((t) => t.unit))].slice(0, 2);
  // from a sample before the left edge, so that the trace starts at the edge (the clip cuts the rest)
  const data = traces.map((t) => ({ t, pts: buffer.series(t.id, t0 - window / 80) }));
  for (const u of units) {
    let lo = Number.POSITIVE_INFINITY;
    let hi = Number.NEGATIVE_INFINITY;
    for (const d of data) {
      if (d.t.unit !== u) continue;
      for (const [, v] of d.pts) {
        if (v < lo) lo = v;
        if (v > hi) hi = v;
      }
    }
    if (lo > hi) {
      lo = 0;
      hi = 1;
    }
    ranges.set(u, niceRange(lo, hi, ranges.get(u), RANGE_FLOOR[u] ?? 1e-12));
  }
  const sx = (t: number) => m.l + ((t - t0) / window) * pw;
  const sy = (u: string, v: number) => {
    const [a, b] = ranges.get(u) ?? [-1, 1];
    return m.t + ph - ((v - a) / (b - a || 1)) * ph;
  };
  const grid = [];
  for (let i = 0; i <= 10; i++) grid.push(<line key={`v${i}`} x1={m.l + (pw * i) / 10} x2={m.l + (pw * i) / 10} y1={m.t} y2={m.t + ph} />);
  for (let i = 0; i <= 8; i++) grid.push(<line key={`h${i}`} x1={m.l} x2={m.l + pw} y1={m.t + (ph * i) / 8} y2={m.t + (ph * i) / 8} />);
  const axis = (u: string, side: "l" | "r") => {
    const [a, b] = ranges.get(u) ?? [-1, 1];
    const x = side === "l" ? m.l - 6 : m.l + pw + 6;
    const anchor = side === "l" ? "end" : "start";
    const ticks = a < 0 && b > 0 ? [b, 0, a] : [b, (a + b) / 2, a];
    return (
      <g key={u}>
        {ticks.map((v, i) => (
          <Label key={i} x={x} y={sy(u, v)} anchor={anchor} size={10} color={C.faint} mono>
            {formatEng(v, u, 2, true)}
          </Label>
        ))}
      </g>
    );
  };
  return (
    <div ref={boxRef}>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "0.3rem 1rem", margin: "0.2rem 0 0.3rem", font: "500 0.78rem var(--font-ui)", color: "var(--text-2)" }}>
        {traces.map((t) => (
          <span key={t.id} style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem" }}>
            <svg aria-hidden="true" width={18} height={4} style={{ flex: "none" }}>
              <line x1={1} y1={2} x2={17} y2={2} stroke={seriesColor(t.color)} strokeWidth={3} strokeLinecap="round" strokeDasharray={t.unit === units[1] ? "5 3" : undefined} />
            </svg>
            {t.label}
            <span style={{ fontFamily: "var(--font-mono)", color: "var(--text)", fontVariantNumeric: "tabular-nums" }}>{t.value}</span>
          </span>
        ))}
        {units[1] && (
          <span style={{ color: "var(--text-3)", fontSize: "0.72rem" }}>
            {`solid: ${UNIT_NAME[units[0]!] ?? units[0]}, left scale · dashed: ${UNIT_NAME[units[1]] ?? units[1]}, right scale`}
          </span>
        )}
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-svg" role="img" aria-label="Oscilloscope traces" style={{ touchAction: "pan-y" }}>
        <rect x={m.l} y={m.t} width={pw} height={ph} rx={6} fill={C.surface2} stroke={C.grid} />
        <g className="w-grid-lines">{grid}</g>
        {units[0] && axis(units[0], "l")}
        {units[1] && axis(units[1], "r")}
        <clipPath id={clip}>
          <rect x={m.l} y={m.t} width={pw} height={ph} />
        </clipPath>
        <g clipPath={`url(#${clip})`}>
          {data.map(({ t, pts }) =>
            pts.length > 1 ? (
              <polyline
                key={t.id}
                points={pts.map(([tt, v]) => `${sx(tt).toFixed(1)},${sy(t.unit, v).toFixed(1)}`).join(" ")}
                fill="none"
                stroke={seriesColor(t.color)}
                strokeWidth={2}
                strokeDasharray={t.unit === units[1] ? "7 4" : undefined}
                strokeLinejoin="round"
              />
            ) : null,
          )}
        </g>
        <Label x={m.l} y={H - 8} anchor="start" size={10} color={C.faint} mono>
          {`${formatEng(window / 10, "s", 2, true)}/div`}
        </Label>
        <Label x={m.l + pw} y={H - 8} anchor="end" size={10} color={C.faint} mono>
          {`t = ${formatEng(tNow, "s", 3)}`}
        </Label>
      </svg>
    </div>
  );
}
