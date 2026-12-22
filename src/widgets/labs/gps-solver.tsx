import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Button, C, Figure, Label, M, Plot, Readout, Segmented, Slider, Svg, Toggle, formatNumber, useLab, useSvgDrag } from "../lib";
import { useGpsEngine, type JaxEngine } from "./_gps-jax";
import {
  addVec, cov2, DEFAULT_SKY, dopFromQ, EL_MASK, ellipse, makeProblem, NO_FIX_DOP, TRUTH, type SkySat,
} from "./_gps-model";

/**
 * Solve a GPS fix in 3-D. A hidden receiver (position + clock bias) and 4–8
 * satellites placed on a draggable sky plot. Pseudoranges ρᵢ = ‖sᵢ − x‖ + c·b + noise.
 *
 *   view="iterate"     Gauss–Newton stepper from the centre of the Earth; residuals,
 *                      update Δx, geometry matrix, convergence; clock on/off.
 *   view="geometry"    geometry matrix at the fix and live GDOP/PDOP/HDOP/VDOP.
 *   view="montecarlo"  hundreds of fixes with fresh noise, scatter vs the DOP prediction.
 *   view="all"         everything (default).
 *
 * Units: km, with the clock bias as the range c·b in km.
 */

type View = "all" | "iterate" | "geometry" | "montecarlo";

const START_CLOCK = [0, 0, 0, 0];
const START_NOCLOCK = [0, 0, 0];
const TOL_KM = 1e-6; // 1 mm
const MAX_ITERS = 14;
const MC_N = 300;
const LOW_DOP = 2;
const HIGH_DOP = 10;

const satColor = (i: number) => `var(--w-${(i % 6) + 1})`;
const fmt = (v: number, sig = 3) => formatNumber(v, undefined, { sig });
/** A DOP for display: a (near-)singular geometry shows as ∞ rather than a meaningless huge number. */
const fmtDop = (v: number) => (v < NO_FIX_DOP ? fmt(v) : "∞");

/** A length in km, shown in km, m or mm as appropriate. Under a micrometer it is the arithmetic's rounding error, not a length. */
function fmtLen(km: number, sig = 3): string {
  const a = Math.abs(km);
  if (!Number.isFinite(km)) return "∞";
  if (a < 1e-9) return "0\u00A0km";
  if (a >= 1) return `${fmt(km, sig)}\u00A0km`;
  if (a >= 1e-3) return `${fmt(km * 1e3, sig)}\u00A0m`;
  return `${fmt(km * 1e6, sig)}\u00A0mm`;
}

/** Log-axis labels for the error plot (metres), in readable units: 0.1 → "10 cm", 1e5 → "100 km". */
const errTick = (m: number) => {
  const e = Math.round(Math.log10(m));
  const [unit, e0] = e < -2 ? ["mm", -3] : e < 0 ? ["cm", -2] : e < 3 ? ["m", 0] : ["km", 3];
  return `${formatNumber(10 ** (e - e0))}\u00A0${unit}`;
};

/** 1-2-5 rounding upwards. */
function niceUp(v: number): number {
  const e = Math.pow(10, Math.floor(Math.log10(v)));
  const m = v / e;
  return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 5 ? 5 : 10) * e;
}

const err3 = (p: readonly number[]) => Math.hypot(p[0]! - TRUTH[0]!, p[1]! - TRUTH[1]!, p[2]! - TRUTH[2]!);

const row: CSSProperties = { display: "flex", flexWrap: "wrap", gap: 16, alignItems: "flex-start" };
const cell: CSSProperties = { flex: "1 1 280px", minWidth: 0 };
const small: CSSProperties = { font: "500 0.8rem/1.4 var(--font-ui)", color: "var(--text-2)", margin: "4px 0" };
const mono: CSSProperties = { fontFamily: "var(--font-mono)", fontVariantNumeric: "tabular-nums" };
/** Lettering over lines: an outline in the color of the drawings' tinted ground keeps the lines out of it. */
const OVER_LINES: CSSProperties = { paintOrder: "stroke", stroke: `color-mix(in srgb, ${C.surface2} 35%, ${C.surface})`, strokeWidth: 4, strokeLinejoin: "round" };

// ───────────────────────────── sky plot ─────────────────────────────

const SKY = 300;
const SC = SKY / 2;
const SR = 128;

function skyXY(s: SkySat): [number, number] {
  const r = (SR * (90 - s.el)) / 90;
  const a = (s.az * Math.PI) / 180;
  return [SC + r * Math.sin(a), SC - r * Math.cos(a)];
}

function SkyPlot({ sky, onDrag }: { sky: readonly SkySat[]; onDrag: (i: number, s: SkySat | null) => void }) {
  const active = useRef(0);
  const drag = useSvgDrag((p, phase) => {
    if (phase === "end") return onDrag(active.current, null);
    const dx = p.x - SC;
    const dy = p.y - SC;
    const az = ((Math.atan2(dx, -dy) * 180) / Math.PI + 360) % 360;
    const el = Math.max(EL_MASK, Math.min(90, 90 - (90 * Math.hypot(dx, dy)) / SR));
    onDrag(active.current, { az: Math.round(az), el: Math.round(el) });
  });
  return (
    <Svg interactive width={SKY} height={SKY} maxWidth={360} label="Sky plot: satellites by azimuth and elevation; drag to move them">
      {[0, 30, 60].map((el) => (
        <circle key={el} cx={SC} cy={SC} r={(SR * (90 - el)) / 90} fill={el === 0 ? C.surface2 : "none"} fillOpacity={0.35} stroke={C.grid} strokeWidth={1} />
      ))}
      <circle cx={SC} cy={SC} r={(SR * (90 - EL_MASK)) / 90} fill="none" stroke={C.faint} strokeDasharray="3 4" strokeWidth={1} />
      <line x1={SC - SR} y1={SC} x2={SC + SR} y2={SC} stroke={C.grid} />
      <line x1={SC} y1={SC - SR} x2={SC} y2={SC + SR} stroke={C.grid} />
      <Label x={SC} y={SC - SR - 10} size={11} bold>N</Label>
      <Label x={SC + SR + 10} y={SC} size={11} bold>E</Label>
      <Label x={SC} y={SC + SR + 10} size={11} bold>S</Label>
      <Label x={SC - SR - 10} y={SC} size={11} bold>W</Label>
      {/* on the east axis, which no satellite of the default sky covers */}
      <Label x={SC + (SR * 60) / 90 - 3} y={SC - 8} size={9} anchor="end" color={C.faint}>30°</Label>
      <Label x={SC + (SR * 30) / 90 - 3} y={SC - 8} size={9} anchor="end" color={C.faint}>60°</Label>
      {sky.map((s, i) => {
        const [x, y] = skyXY(s);
        const under = y < 40 && Math.abs(x - SC) < 20; // clear of the N
        return (
          <g key={i} style={{ cursor: "grab", touchAction: "none" }}
            onPointerDown={(e) => {
              active.current = i;
              drag(e);
            }}>
            <circle cx={x} cy={y} r={15} fill="transparent" />
            <circle cx={x} cy={y} r={8} fill={satColor(i)} stroke={C.fg} strokeWidth={1} />
            <g style={OVER_LINES}>
              <Label x={x} y={under ? y + 16 : y - 15} size={11} bold color={satColor(i)}>{`G${i + 1}`}</Label>
            </g>
          </g>
        );
      })}
    </Svg>
  );
}

// ───────────────────────────── pieces ─────────────────────────────

/** A matrix entry to three decimals with its sign ("+0.354", "−0.612"); one that rounds to zero is "0.000", not "−0.000". */
function signed3(v: number): string {
  const s = formatNumber(v, ".3f");
  return s.startsWith("−") || Number(s) === 0 ? s : `+${s}`;
}

function MatrixTable({ H, caption }: { H: readonly (readonly number[])[]; caption: ReactNode }) {
  const n = H[0]?.length ?? 0;
  const heads = ["∂/∂x (E)", "∂/∂y (N)", "∂/∂z (U)", "∂/∂(c·b)"].slice(0, n);
  const th: CSSProperties = { padding: "2px 8px", textAlign: "right", color: "var(--text-2)", fontWeight: 600, fontSize: "0.72rem" };
  const td: CSSProperties = { ...mono, padding: "2px 8px", textAlign: "right", fontSize: "0.8rem" };
  return (
    <div style={{ overflowX: "auto" }}>
      <p style={small}>{caption}</p>
      <table style={{ borderCollapse: "collapse", margin: "0 auto" }}>
        <thead>
          <tr>
            <th style={th} />
            {heads.map((h, j) => (
              <th key={h} style={{ ...th, color: j === 3 ? "var(--w-1)" : th.color }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {H.map((r, i) => (
            <tr key={i} style={{ borderTop: "1px solid var(--border)" }}>
              <td style={{ ...td, color: satColor(i), fontWeight: 600 }}>{`G${i + 1}`}</td>
              {r.map((v, j) => (
                <td key={j} style={{ ...td, color: j === 3 ? "var(--w-1)" : "var(--text)" }}>
                  {Number.isFinite(v) ? signed3(v) : "—"}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ResidualBars({ resid }: { resid: readonly number[] }) {
  const w = 300;
  const rowH = 22;
  const h = resid.length * rowH + 8;
  const max = Math.max(1e-9, ...resid.map(Math.abs));
  const mid = 150;
  return (
    <Svg interactive width={w} height={h} maxWidth={420} label="Residual of each pseudorange at the current estimate">
      <line x1={mid} y1={2} x2={mid} y2={h - 2} stroke={C.faint} />
      {resid.map((r, i) => {
        const len = (Math.abs(r) / max) * 100;
        const y = 6 + i * rowH;
        return (
          <g key={i}>
            <Label x={14} y={y + 7} size={11} bold color={satColor(i)}>{`G${i + 1}`}</Label>
            <rect x={r >= 0 ? mid : mid - len} y={y} width={Math.max(1, len)} height={14} fill={satColor(i)} opacity={0.75} />
            <Label x={r >= 0 ? mid - 6 : mid + 6} y={y + 7} size={10} anchor={r >= 0 ? "end" : "start"} mono>{fmtLen(r)}</Label>
          </g>
        );
      })}
    </Svg>
  );
}

/** Horizontal view of the estimate around the (revealed) true position, auto-zoomed. */
function EstimateMap({ list }: { list: readonly (readonly number[])[] }) {
  const S = 300;
  const c = S / 2;
  const p = list[list.length - 1]!;
  const de = p[0]! - TRUTH[0]!;
  const dn = p[1]! - TRUTH[1]!;
  const half = niceUp(Math.max(1.2 * Math.hypot(de, dn), 0.002));
  const k = (S / 2 - 18) / half;
  const toXY = (q: readonly number[]): [number, number] => [c + (q[0]! - TRUTH[0]!) * k, c - (q[1]! - TRUTH[1]!) * k];
  const inside = (x: number, y: number) => x > 6 && x < S - 6 && y > 6 && y < S - 6;
  const pts = list.map(toXY);
  return (
    <Svg interactive width={S} height={S} maxWidth={360} label="Map of the horizontal position estimate around the true position">
      <rect x={0} y={0} width={S} height={S} fill={C.surface2} opacity={0.35} />
      <line x1={c} y1={8} x2={c} y2={S - 8} stroke={C.grid} />
      <line x1={8} y1={c} x2={S - 8} y2={c} stroke={C.grid} />
      <circle cx={c} cy={c} r={(S / 2 - 18) / 2} fill="none" stroke={C.grid} strokeDasharray="3 4" />
      <Label x={S - 10} y={14} anchor="end" size={11} mono>{`±${fmtLen(half, 2)}`}</Label>
      <Label x={c + 4} y={14} anchor="start" size={10} color={C.faint}>N</Label>
      <Label x={S - 12} y={c - 9} size={10} color={C.faint}>E</Label>
      <circle cx={c} cy={c} r={6} fill="none" stroke={C.accent} strokeWidth={2} />
      <Label x={c} y={c + 16} size={10} color={C.accent}>true</Label>
      {pts.map(([x, y], i) => {
        if (inside(x, y)) {
          const last = i === pts.length - 1;
          return <circle key={i} cx={x} cy={y} r={last ? 5 : 3} fill={last ? C.fg : C.faint} />;
        }
        // off the map: a tick on the border pointing towards it
        const ang = Math.atan2(y - c, x - c);
        const r = S / 2 - 8;
        return <circle key={i} cx={c + r * Math.cos(ang)} cy={c + r * Math.sin(ang)} r={2.5} fill={C.faint} />;
      })}
      {/* two short lines, to stay in the corner that the ring of ticks leaves free */}
      <g style={OVER_LINES}>
        <Label x={10} y={S - 25} anchor="start" size={10} mono color={C.muted}>up error</Label>
        <Label x={10} y={S - 12} anchor="start" size={10} mono color={C.muted}>{fmtLen(p[2]! - TRUTH[2]!)}</Label>
      </g>
    </Svg>
  );
}

function ScatterPanel({ pts, sample, predicted }: {
  pts: readonly (readonly [number, number])[];
  sample: { a: number; b: number; angle: number };
  predicted: { a: number; b: number; angle: number };
}) {
  const S = 300;
  const c = S / 2;
  // Frame about ±3σ of the long axis, on a fine 1-1.5-2-3-4-5-6-8 ladder so the 1σ ellipses stay a readable size.
  const want = 3 * Math.max(predicted.a, sample.a, 0.1);
  const e10 = Math.pow(10, Math.floor(Math.log10(want)));
  const half = ([1, 1.5, 2, 3, 4, 5, 6, 8, 10].find((m) => m * e10 >= want) ?? 10) * e10;
  const k = (S / 2 - 14) / half;
  const ell = (e: { a: number; b: number; angle: number }) => {
    const out: string[] = [];
    for (let t = 0; t <= 64; t++) {
      const th = (t / 64) * 2 * Math.PI;
      const x = e.a * Math.cos(th);
      const y = e.b * Math.sin(th);
      const X = x * Math.cos(e.angle) - y * Math.sin(e.angle);
      const Y = x * Math.sin(e.angle) + y * Math.cos(e.angle);
      out.push(`${t ? "L" : "M"}${(c + X * k).toFixed(1)},${(c - Y * k).toFixed(1)}`);
    }
    return out.join("");
  };
  return (
    <Svg interactive width={S} height={S} maxWidth={360} label="Horizontal scatter of Monte-Carlo fixes with measured and DOP-predicted 1-sigma ellipses">
      <rect x={0} y={0} width={S} height={S} fill={C.surface2} opacity={0.35} />
      <line x1={c} y1={6} x2={c} y2={S - 6} stroke={C.grid} />
      <line x1={6} y1={c} x2={S - 6} y2={c} stroke={C.grid} />
      {pts.map(([e, n], i) => (
        <circle key={i} cx={c + e * k} cy={c - n * k} r={1.8} fill={C.s2} opacity={0.45} />
      ))}
      <path d={ell(sample)} fill="none" stroke={C.fg} strokeWidth={2} />
      <path d={ell(predicted)} fill="none" stroke={C.accent} strokeWidth={2} strokeDasharray="6 4" />
      <Label x={S - 10} y={14} anchor="end" size={11} mono>{`±${fmt(half, 2)} m`}</Label>
      <Label x={10} y={S - 26} anchor="start" size={10} color={C.fg}>— measured 1σ</Label>
      <Label x={10} y={S - 12} anchor="start" size={10} color={C.accent}>– – predicted σ²(HᵀH)⁻¹</Label>
    </Svg>
  );
}

// ───────────────────────────── the widget ─────────────────────────────

export default function GpsSolver({ view = "all", sats: n0 = 6, noise: noise0 = 3 }: { view?: View; sats?: number; noise?: number }) {
  const lab = useLab();
  const { engine, status } = useGpsEngine();
  const [sky, setSky] = useState<SkySat[]>(() => DEFAULT_SKY.map((s) => ({ ...s })));
  const [settledSky, setSettledSky] = useState<SkySat[]>(sky);
  const [count, setCount] = useState(Math.max(4, Math.min(8, Math.round(n0))));
  const [sigmaM, setSigmaM] = useState(Math.max(0, Math.min(10, noise0)));
  const [seed, setSeed] = useState(1);
  const [mcSeed, setMcSeed] = useState(1);
  const [withClock, setWithClock] = useState(true);
  const skyRef = useRef(sky);
  skyRef.current = sky;

  const showIter = view === "all" || view === "iterate";
  const showGeom = view === "all" || view === "geometry";
  const showMC = view === "all" || view === "montecarlo";

  const used = sky.slice(0, count);
  const skyKey = JSON.stringify(used);
  const prob = useMemo(() => makeProblem(used, sigmaM / 1000, seed), [skyKey, sigmaM, seed]); // eslint-disable-line react-hooks/exhaustive-deps
  const { sats, rho } = prob;

  // ── iterations ──
  const start = withClock ? START_CLOCK : START_NOCLOCK;
  const iterKey = `${skyKey}|${sigmaM}|${seed}|${withClock}`;
  const [iter, setIter] = useState<{ key: string; list: number[][] }>({ key: iterKey, list: [start] });
  const list = iter.key === iterKey ? iter.list : [start];
  const p = list[list.length - 1]!;
  const cur = useMemo(() => (showIter ? engine.step(sats, rho, p) : null), [engine, sats, rho, p, showIter]);
  const lastDp = list.length > 1 ? Math.hypot(...[0, 1, 2].map((i) => p[i]! - list[list.length - 2]![i]!)) : Infinity;
  const converged = lastDp < TOL_KM;
  const nextOk = !!cur && cur.dp.every(Number.isFinite) && !converged && list.length <= MAX_ITERS;

  const doStep = () => {
    if (!cur || !nextOk) return;
    setIter({ key: iterKey, list: [...list, addVec(p, cur.dp)] });
  };
  const doSolve = () => {
    const out = [...list];
    while (out.length <= MAX_ITERS) {
      const q = out[out.length - 1]!;
      const { dp } = engine.step(sats, rho, q);
      if (!dp.every(Number.isFinite)) break;
      out.push(addVec(q, dp));
      if (Math.hypot(dp[0]!, dp[1]!, dp[2]!) < TOL_KM) break;
    }
    setIter({ key: iterKey, list: out });
  };
  const doReset = () => setIter({ key: iterKey, list: [start] });

  // ── geometry and DOP at the true position (always with the clock unknown) ──
  const Htrue = useMemo(() => engine.jacobian(sats, TRUTH), [engine, sats]);
  const Q = useMemo(() => engine.cofactor(Htrue), [engine, Htrue]);
  const dop = dopFromQ(Q);
  const noFix = !(dop.gdop < NO_FIX_DOP);

  // ── Monte-Carlo on the settled sky (not recomputed while dragging) ──
  const settledKey = JSON.stringify(settledSky.slice(0, count));
  const mc = useMemo(() => {
    if (!showMC) return null;
    const pr = makeProblem(settledSky.slice(0, count), 0, 1);
    const sig = sigmaM / 1000;
    const Qs = engine.cofactor(engine.jacobian(pr.sats, TRUTH));
    const d = dopFromQ(Qs);
    // Without a fix there is nothing to scatter: what the solver returns then is rounding error.
    const fixes = d.gdop < NO_FIX_DOP ? engine.monteCarlo(pr.sats, pr.rhoClean, TRUTH, sig, MC_N, mcSeed) : [];
    const pts = fixes.map((f) => [(f[0]! - TRUTH[0]!) * 1e3, (f[1]! - TRUTH[1]!) * 1e3] as [number, number]).filter((q) => q.every(Number.isFinite));
    const { cov } = cov2(pts);
    const s2 = sigmaM * sigmaM;
    const pred = [[s2 * Qs[0]![0]!, s2 * Qs[0]![1]!], [s2 * Qs[1]![0]!, s2 * Qs[1]![1]!]];
    return {
      pts,
      sample: ellipse(cov),
      predicted: ellipse(d.hdop < NO_FIX_DOP ? pred : [[0, 0], [0, 0]]),
      hrms: fixes.length ? Math.sqrt(cov[0][0] + cov[1][1]) : "—",
      hpred: d.hdop < NO_FIX_DOP ? sigmaM * d.hdop : "∞",
    };
  }, [engine, settledKey, sigmaM, mcSeed, showMC]); // eslint-disable-line react-hooks/exhaustive-deps

  // Read after the computations above: a jax failure during them flips `broken`.
  const usingJax = status === "jax" && !(engine as JaxEngine).broken;

  // ── achievements ──
  const posErr = err3(p);
  useEffect(() => {
    if (showIter && converged && withClock) lab.report("gps-converged");
    if (showIter && converged && !withClock && posErr > 1) lab.report("gps-clock");
  }, [showIter, converged, withClock, posErr, lab]);
  useEffect(() => {
    if (!showGeom) return; // the DOP steps belong to the figure that shows the DOPs
    if (dop.gdop < LOW_DOP) lab.report("gps-low-dop");
    if (dop.gdop > HIGH_DOP) lab.report("gps-high-dop");
  }, [showGeom, dop.gdop, lab]);

  const onDrag = (i: number, s: SkySat | null) => {
    if (s === null) return setSettledSky(skyRef.current);
    // The ref at once, not at the next render: a release can follow the last move before React has drawn it.
    skyRef.current = skyRef.current.map((q, k) => (k === i ? s : q));
    setSky(skyRef.current);
  };
  const onCount = (n: number) => {
    setCount(n);
    setSettledSky(skyRef.current);
  };
  const skyMoved = sky.some((s, i) => s.az !== DEFAULT_SKY[i]!.az || s.el !== DEFAULT_SKY[i]!.el);
  const resetSky = () => {
    const d = DEFAULT_SKY.map((s) => ({ ...s }));
    setSky(d);
    setSettledSky(d);
  };

  const engineNote =
    status === "loading" ? "Loading numerical engine… (analytic Jacobian in the meantime)"
    : usingJax ? "Engine: jax-js. Jacobian by jacfwd (automatic differentiation), normal equations by linalg.solve, float64."
    : "jax-js could not run here, so this uses a hand-written analytic Jacobian in TypeScript. The numbers are the same.";

  const errHistory = list.map((q, k) => [k, Math.max(1e-3, err3(q) * 1e3)] as [number, number]);
  const dopTone = dop.gdop < LOW_DOP ? "good" : dop.gdop > 6 ? "bad" : dop.gdop > 3.5 ? "warn" : "default";

  const title = view === "iterate" ? "Solve a fix, one Gauss–Newton step at a time"
    : view === "geometry" ? "Satellite geometry and dilution of precision"
    : view === "montecarlo" ? "Monte-Carlo: three hundred fixes"
    : "Solve a GPS fix";

  const caption = view === "iterate"
    ? <>Press <b>Step</b> to take one Gauss–Newton update from the center of the Earth. Watch the residuals and the position error collapse by orders of magnitude, then switch off <b>Solve for clock bias</b> and solve again.</>
    : view === "geometry"
    ? <>Drag satellites on the sky plot. Spread them out (some low all around, one high) to push GDOP below {LOW_DOP}; bunch them into one patch of sky to push it above {HIGH_DOP} (with four satellites that's three drags at most). Each matrix row is minus the unit vector to a satellite, then a 1 for the clock.</>
    : view === "montecarlo"
    ? <>Each dot is a complete fix from pseudoranges with fresh noise of σ per satellite. The dashed ellipse is the prediction σ²(HᵀH)⁻¹; the solid one is measured from the dots. Drag satellites, then compare.</>
    : <>Drag satellites on the sky; step the solver; read the geometry matrix and the DOPs; compare the Monte-Carlo scatter with σ·HDOP. Units: km, with the clock bias as the range c·b.</>;

  return (
    <Figure
      kicker="Simulator"
      title={title}
      caption={caption}
      readouts={
        <>
          {showIter && (
            <>
              <Readout label="Iteration" value={String(list.length - 1)} />
              <Readout label="Position error" value={fmtLen(posErr)} tone={converged ? (withClock && !noFix ? "good" : "bad") : "accent"} />
              <Readout label={<>Clock <M>{"c\\hat b"}</M></>} value={withClock ? fmtLen(p[3]!) : "not solved"} />
              <Readout label="Next |Δx|" value={converged ? "converged" : cur ? fmtLen(Math.hypot(cur.dp[0]!, cur.dp[1]!, cur.dp[2]!)) : "—"} />
            </>
          )}
          {showGeom && (
            <>
              <Readout label="GDOP" value={fmtDop(dop.gdop)} tone={dopTone} />
              <Readout label="PDOP" value={fmtDop(dop.pdop)} />
              <Readout label="HDOP" value={fmtDop(dop.hdop)} />
              <Readout label="VDOP" value={fmtDop(dop.vdop)} />
            </>
          )}
          {showMC && mc && (
            <>
              <Readout label="Measured horizontal RMS" value={mc.hrms} unit={typeof mc.hrms === "number" ? "m" : undefined} sig={3} tone="accent" />
              <Readout label="Predicted σ·HDOP" value={mc.hpred} unit={typeof mc.hpred === "number" ? "m" : undefined} sig={3} />
            </>
          )}
        </>
      }
      controls={
        <>
          <Segmented label="Satellites" value={count} onChange={onCount} options={[4, 5, 6, 7, 8]} />
          {(showIter || showMC) && (
            <Slider label={"Pseudorange noise\u00A0σ"} value={sigmaM} onChange={setSigmaM} min={0} max={10} step={0.5} unit="m" />
          )}
          {showIter && (
            <>
              <Toggle label="Solve for clock bias" checked={withClock} onChange={setWithClock} />
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                <Button variant="primary" onClick={doStep} disabled={!nextOk}>Step</Button>
                <Button onClick={doSolve} disabled={!nextOk}>Solve</Button>
                <Button variant="ghost" onClick={doReset} disabled={list.length === 1}>↺ Restart</Button>
                <Button variant="ghost" onClick={() => setSeed((s) => s + 1)}>New noise</Button>
              </div>
            </>
          )}
          {(showMC || showGeom) && (
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {showMC && <Button variant="ghost" onClick={() => setMcSeed((s) => s + 1)}>Rerun Monte-Carlo</Button>}
              <Button variant="ghost" onClick={resetSky} disabled={!skyMoved}>↺ Default sky</Button>
            </div>
          )}
        </>
      }
    >
      <p style={{ ...small, color: usingJax ? "var(--text-3)" : "var(--warn)" }}>{engineNote}</p>
      <div style={row}>
        <div style={cell}>
          <p style={small}>Sky plot (center = overhead, rim = horizon). Drag a satellite.</p>
          <SkyPlot sky={used} onDrag={onDrag} />
        </div>
        {showIter && (
          <div style={cell}>
            <p style={small}>Estimate seen from above, around the true position.</p>
            <EstimateMap list={list} />
          </div>
        )}
        {showMC && !showIter && mc && (
          <div style={cell}>
            <p style={small}>Horizontal error of {MC_N} fixes (east, north).</p>
            <ScatterPanel pts={mc.pts} sample={mc.sample} predicted={mc.predicted} />
          </div>
        )}
      </div>

      {showIter && cur && (
        <>
          <div style={row}>
            <div style={cell}>
              <p style={small}>Residuals <M>{"\\rho_i - \\hat\\rho_i"}</M> at iteration {list.length - 1}</p>
              <ResidualBars resid={cur.resid} />
            </div>
            <div style={cell}>
              <Plot
                height={190}
                x={{ label: "Iteration", domain: [-0.2, Math.max(6, list.length - 1)] }}
                y={{ label: "Position error", log: true, domain: [1e-3, 1e7], format: errTick }}
                series={[{ points: errHistory, color: 1 }, { points: errHistory, color: 1, scatter: true }]}
                lines={sigmaM > 0 && dop.pdop < NO_FIX_DOP ? [{ y: sigmaM * dop.pdop, label: "σ·PDOP", dashed: true, color: C.faint }] : []}
                hover={false}
              />
            </div>
          </div>
          <p style={{ ...small, ...mono }}>
            {converged ? "Converged: last update " : "Next update Δx = "}
            {converged ? fmtLen(lastDp) : `(${cur.dp.map((v, i) => `${i === 3 ? "Δcb " : ["ΔE ", "ΔN ", "ΔU "][i]}${fmtLen(v)}`).join(",  ")})`}
          </p>
          <MatrixTable H={cur.H} caption={<>Geometry matrix H at the current estimate ({usingJax ? "from jax-js jacfwd" : "analytic"}): one row per satellite.</>} />
        </>
      )}

      {noFix && (withClock || showGeom || showMC) && (
        <p style={{ ...small, color: "var(--warn)" }}>
          HᵀH is (almost) singular: this sky cannot separate all four unknowns. Satellites all at one elevation, for
          example, change every range alike when you move down or advance the clock, so height and clock become one.
        </p>
      )}
      {showGeom && (
        <MatrixTable H={Htrue} caption={<>Geometry matrix H at the true position ({usingJax ? "jacfwd" : "analytic"}). DOPs come from the diagonal of (HᵀH)⁻¹.</>} />
      )}

      {showMC && showIter && mc && (
        <div style={row}>
          <div style={cell}>
            <p style={small}>Monte-Carlo: horizontal error of {MC_N} fixes (east, north){usingJax ? ", batched with jax-js vmap" : ""}.</p>
            <ScatterPanel pts={mc.pts} sample={mc.sample} predicted={mc.predicted} />
          </div>
        </div>
      )}
    </Figure>
  );
}
