import { useMemo, useState, type ReactNode } from "react";
import { C, Figure, Label, M, Plot, Readout, Segmented, Slider, Svg, formatNumber } from "../lib";
import {
  BATES,
  CORE_RADIUS,
  GRAINS,
  P_REF,
  R_CASE,
  burnArea,
  motorClass,
  simulateBurn,
  starVertices,
  webMax,
  type GrainKind,
} from "./_prop3-grain";
import { labelSpot } from "./_label-spot";

const OPTIONS: { value: GrainKind; label: string }[] = [
  { value: "end", label: "End burner" },
  { value: "tube", label: "Tube" },
  { value: "bates", label: "BATES" },
  { value: "star", label: "Star" },
];

/** Linear interpolation of ys at x along a monotone xs. */
function at(xs: readonly number[], ys: readonly number[], x: number): number {
  if (x <= xs[0]!) return ys[0]!;
  for (let i = 1; i < xs.length; i++) {
    if (xs[i]! >= x) {
      const x0 = xs[i - 1]!;
      const x1 = xs[i]!;
      const f = x1 > x0 ? (x - x0) / (x1 - x0) : 0;
      return ys[i - 1]! + f * (ys[i]! - ys[i - 1]!);
    }
  }
  return ys[ys.length - 1]!;
}

/**
 * Pick a grain shape → burning area versus web burned → chamber pressure and
 * thrust versus time, through the equilibrium p ∝ A_b^(1/(1−n)).
 */
export default function SolidGrainBurn({ grain = "tube" }: { grain?: GrainKind }) {
  const [kind, setKind] = useState<GrainKind>(grain in GRAINS ? grain : "tube");
  const [n, setN] = useState(0.35);
  const [progress, setProgress] = useState(40);

  const trace = useMemo(() => simulateBurn(kind, n), [kind, n]);
  const areaCurve = useMemo(() => {
    const wm = webMax(kind);
    const pts: [number, number][] = [];
    for (let i = 0; i <= 160; i++) {
      const w = (wm * i) / 160;
      pts.push([w, burnArea(kind, Math.min(w, wm * 0.9999)) / 100]);
    }
    pts.push([wm, 0]);
    return pts;
  }, [kind]);

  const tNow = (trace.tb * progress) / 100;
  const wNow = at(trace.t.slice(0, -1), trace.w.slice(0, -1), tNow);
  const pNow = at(trace.t.slice(0, -1), trace.p.slice(0, -1), tNow);
  const fNow = at(trace.t.slice(0, -1), trace.F.slice(0, -1), tNow);
  const abNow = burnArea(kind, wNow);
  // From the largest area itself: the trace stops one step short of the last of it, and read 8.88 MPa for the tube's 8.90.
  const pMax = P_REF * Math.pow((Math.max(...areaCurve.map((p) => p[1])) * 100) / trace.AbMean, 1 / (1 - n));
  const fMax = Math.max(...trace.F);
  const thrustPts = trace.t.map((t, i) => [t, trace.F[i]!] as [number, number]);
  const aMax = Math.max(...areaCurve.map((p) => p[1])) * 1.15;
  const cls = motorClass(trace.It);
  const fAvg = trace.It / Math.max(trace.tb, 1e-9);

  return (
    <Figure
      title="Grain shape writes the thrust curve"
      caption={
        <>
          Pick a grain and drag <strong>burn progress</strong> to watch the flame front (the orange edge) eat into the propellant. The top plot is pure
          geometry; the bottom one is what the motor does. Then raise the pressure exponent <M>{"n"}</M>: the same area swings become much
          bigger pressure and thrust swings, because <M>{"p_c \\propto A_b^{1/(1-n)}"}</M>. Illustrative model: 80 mm case, throat sized for 5 MPa
          at the grain's average burning area, constant <M>{"c^*"}</M> and <M>{"C_F"}</M>, and a flame that goes out below 0.5 MPa. The
          side section is drawn shorter than true scale.
        </>
      }
      readouts={
        <>
          <Readout label={<>Burning area <M>{"A_b"}</M></>} value={abNow / 100} unit="cm²" sig={3} />
          <Readout label={<M>{"p_c"}</M>} value={pNow} unit="MPa" sig={3} tone={pNow > 1.6 * P_REF ? "warn" : "default"} />
          <Readout label="Thrust" value={Math.round(fNow)} unit="N" sig={4} tone="accent" />
          <Readout label="Peak pressure" value={pMax} unit="MPa" sig={3} tone={pMax > 1.6 * P_REF ? "warn" : "default"} />
          <Readout label="Total impulse" value={`${formatNumber(Math.round(trace.It))} N·s (${cls})`} />
          <Readout label="Burn time" value={trace.tb} unit="s" sig={3} />
        </>
      }
      controls={
        <>
          <Segmented label="Grain" value={kind} onChange={setKind} options={OPTIONS} />
          <Slider label={<>Pressure exponent <M>{"n"}</M></>} value={n} onChange={setN} min={0.2} max={0.7} step={0.05} format={(v) => v.toFixed(2)} />
          <Slider label="Burn progress" value={progress} onChange={setProgress} min={0} max={100} step={1} unit="%" />
        </>
      }
    >
      <GrainDrawing kind={kind} w={wNow} />
      <Plot
        height={150}
        hover={false}
        x={{ label: "Web burned w (mm)", domain: [0, webMax(kind)] }}
        y={{ label: "Burning area (cm²)", domain: [0, aMax], ticks: 4 }}
        series={[{ points: areaCurve, color: 2, fill: true }]}
        markers={[{ x: wNow, y: abNow / 100, color: C.accent }]}
      />
      <Plot
        height={180}
        x={{ label: "Time (s)", domain: [0, trace.tb * 1.04] }}
        y={{ label: "Thrust (N)", domain: [0, fMax * 1.4], ticks: 4 }}
        series={[{ points: thrustPts, color: 1, fill: true }]}
        markers={[{ x: tNow, y: fNow, color: C.accent }]}
        lines={[{ y: fAvg, color: C.faint, dashed: true }]}
        overlay={({ sx, sy, plot }) => {
          const label = `${formatNumber(Math.round(fNow))} N`;
          const X = sx(tNow);
          const Y = sy(fNow);
          const spot = labelSpot(X, Y, label.length * 7.5, plot, { curve: thrustPts.map(([t, F]) => [sx(t), sy(F)]), across: [sy(fAvg)] });
          return (
            <>
              {/* In the headroom, which no curve reaches: on its own line it was struck through by the end of the burn. */}
              <text x={plot.x + plot.w - 6} y={plot.y + 12} textAnchor="end" className="w-plot-note" fill={C.muted}>
                {`dashed line: average, ${formatNumber(Math.round(fAvg))} N`}
              </text>
              <text x={X + spot.dx} y={Y + spot.dy} textAnchor={spot.dx > 0 ? "start" : "end"} className="w-marker-label">
                {label}
              </text>
            </>
          );
        }}
      />
    </Figure>
  );
}

const SX = 2.4; // px per mm in the cross-section

function GrainDrawing({ kind, w }: { kind: GrainKind; w: number }) {
  const W = 640;
  const H = 234;
  const cx = 112;
  const cy = 115;
  const R = R_CASE * SX;
  const clipId = `grain-clip-${kind}`;
  const prop = C.s3;
  const burnt = C.surface2;
  const front = C.accent;
  // Lettering on the green: dark in both themes, because the pale ink of the dark one sinks into it.
  const onProp = "light-dark(var(--text), var(--bg))";

  // Cross-section: the burnt region is the port offset by w.
  let cross: ReactNode;
  if (kind === "end") {
    cross = (
      <>
        <circle cx={cx} cy={cy} r={R} fill={w < GRAINS.end.length ? prop : burnt} opacity={0.75} />
        {w < GRAINS.end.length && (
          <>
            <Label x={cx} y={cy - 8} size={11} color={onProp}>
              solid: burns only
            </Label>
            <Label x={cx} y={cy + 10} size={11} color={onProp}>
              from the aft face
            </Label>
          </>
        )}
      </>
    );
  } else if (kind === "star") {
    const v = starVertices();
    const d = v.map(([x, y], i) => `${i ? "L" : "M"}${(cx + x * SX).toFixed(1)},${(cy - y * SX).toFixed(1)}`).join("") + "Z";
    cross = (
      <>
        <circle cx={cx} cy={cy} r={R} fill={prop} opacity={0.75} />
        <g clipPath={`url(#${clipId})`}>
          <path d={d} fill={front} stroke={front} strokeWidth={2 * w * SX + 3} strokeLinejoin="round" />
          <path d={d} fill={burnt} stroke={burnt} strokeWidth={Math.max(0.01, 2 * w * SX)} strokeLinejoin="round" />
        </g>
      </>
    );
  } else {
    const r = Math.min(R_CASE, CORE_RADIUS + w) * SX;
    cross = (
      <>
        <circle cx={cx} cy={cy} r={R} fill={prop} opacity={0.75} />
        <circle cx={cx} cy={cy} r={Math.min(R, r + 1.5)} fill={front} />
        <circle cx={cx} cy={cy} r={r} fill={burnt} />
      </>
    );
  }

  // Side section (axial scale compressed), nozzle at the right.
  const x0 = 250;
  const xN = 590;
  const L = GRAINS[kind].length;
  const sx = (xN - x0) / 405; // px per mm axially (longest grain fills the box)
  const ry = 2.0; // px per mm radially
  const top = cy - R_CASE * ry;
  const bot = cy + R_CASE * ry;
  const len = L * sx;
  const band = (xa: number, xb: number, rIn: number, key: string) => {
    if (xb <= xa || rIn >= R_CASE) return null;
    const h = (R_CASE - rIn) * ry;
    return (
      <g key={key}>
        <rect x={xa} y={top} width={xb - xa} height={h} fill={prop} opacity={0.75} />
        <rect x={xa} y={bot - h} width={xb - xa} height={h} fill={prop} opacity={0.75} />
        {rIn > 0 && (
          <>
            <line x1={xa} x2={xb} y1={top + h} y2={top + h} stroke={front} strokeWidth={1.6} />
            <line x1={xa} x2={xb} y1={bot - h} y2={bot - h} stroke={front} strokeWidth={1.6} />
          </>
        )}
      </g>
    );
  };
  const xs = x0 + (405 * sx - len) / 2;
  let side: ReactNode[] = [];
  let sideNote = "";
  if (kind === "end") {
    const xb = xs + Math.max(0, L - w) * sx;
    side = [
      xb > xs ? <rect key="p" x={xs} y={top} width={xb - xs} height={bot - top} fill={prop} opacity={0.75} /> : null,
      xb > xs ? <line key="f" x1={xb} x2={xb} y1={top} y2={bot} stroke={front} strokeWidth={2} /> : null,
    ];
    sideNote = "front moves forward along the axis";
  } else if (kind === "tube") {
    side = [band(xs, xs + len, CORE_RADIUS + w, "t")];
    sideNote = "core grows outward; ends inhibited";
  } else if (kind === "bates") {
    const seg = BATES.segment * sx;
    for (let i = 0; i < BATES.segments; i++) {
      const a = xs + i * seg + w * sx;
      const b = xs + (i + 1) * seg - w * sx;
      side.push(band(a, b, CORE_RADIUS + w, `b${i}`));
      if (b > a && CORE_RADIUS + w < R_CASE) {
        side.push(
          <g key={`e${i}`}>
            <line x1={a} x2={a} y1={top} y2={top + (R_CASE - CORE_RADIUS - w) * ry} stroke={front} strokeWidth={1.6} />
            <line x1={b} x2={b} y1={top} y2={top + (R_CASE - CORE_RADIUS - w) * ry} stroke={front} strokeWidth={1.6} />
            <line x1={a} x2={a} y1={bot} y2={bot - (R_CASE - CORE_RADIUS - w) * ry} stroke={front} strokeWidth={1.6} />
            <line x1={b} x2={b} y1={bot} y2={bot - (R_CASE - CORE_RADIUS - w) * ry} stroke={front} strokeWidth={1.6} />
          </g>,
        );
      }
    }
    sideNote = "segments burn on the core and both ends";
  } else {
    side = [band(xs, xs + len, 27 + w, "s")];
    sideNote = "section through a star tip";
  }

  return (
    <Svg width={W} height={H} label="Grain cross-section and side section showing the burning front">
      <defs>
        <clipPath id={clipId}>
          <circle cx={cx} cy={cy} r={R} />
        </clipPath>
      </defs>
      {cross}
      <circle cx={cx} cy={cy} r={R} fill="none" stroke={C.fg} strokeWidth={2} />
      <Label x={cx} y={H - 10} size={11} color={C.faint}>
        cross-section
      </Label>
      <rect x={xs} y={top} width={len} height={bot - top} fill={C.surface2} />
      {side}
      <rect x={xs} y={top} width={len} height={bot - top} fill="none" stroke={C.fg} strokeWidth={2} />
      {/* Schematic nozzle at the aft end. */}
      <path
        d={`M${xs + len},${top} L${xs + len + 14},${cy - 9} L${xs + len + 40},${cy - 30} M${xs + len},${bot} L${xs + len + 14},${cy + 9} L${xs + len + 40},${cy + 30}`}
        fill="none"
        stroke={C.fg}
        strokeWidth={2}
      />
      <Label x={xs + len / 2} y={H - 26} size={11} color={C.faint}>
        {`side section: ${sideNote}`}
      </Label>
      <Label x={xs + len / 2} y={H - 10} size={11} color={C.faint}>
        {`${GRAINS[kind].label}: ${GRAINS[kind].note}`}
      </Label>
    </Svg>
  );
}
