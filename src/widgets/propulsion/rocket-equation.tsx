import { useMemo, useState } from "react";
import { Figure, G0, Label, M, Plot, Readout, Slider, Svg, C, formatNumber, sample } from "../lib";

/**
 * The Tsiolkovsky rocket equation, live: Δv = Isp·g0·ln(m0/mf).
 * Shows why mass ratio is brutal — each extra km/s costs a constant *factor* of mass.
 */
export default function RocketEquation({ isp: isp0 = 350, ratio: ratio0 = 8, target = 9400 }: { isp?: number; ratio?: number; target?: number }) {
  const [isp, setIsp] = useState(isp0);
  const [ratio, setRatio] = useState(ratio0);

  const ve = isp * G0;
  const dv = ve * Math.log(ratio);
  const propFraction = 1 - 1 / ratio;
  const curve = useMemo(() => sample((r) => isp * G0 * Math.log(r), 1, 30, 160), [isp]);
  // Mass ratio needed to reach the target Δv with this engine.
  const needed = Math.exp(target / ve);

  return (
    <Figure
      title="The rocket equation"
      caption={
        <>
          Drag the <strong>mass ratio</strong>: the curve flattens, because every kilogram of extra propellant has to be
          carried by the propellant burned before it. Then raise <M>{"I_{sp}"}</M> and watch the whole curve lift: a better
          engine helps at every mass ratio.
        </>
      }
      readouts={
        <>
          <Readout label={<M>{"v_e"}</M>} value={ve} unit="m/s" />
          <Readout label={<M>{"\\Delta v"}</M>} value={Math.round(dv)} unit="m/s" tone="accent" />
          <Readout label="Propellant fraction" value={`${(propFraction * 100).toFixed(1)}%`} />
          <Readout label={`Ratio for ${(target / 1000).toFixed(1)} km/s`} value={needed < 1000 ? needed : "> 1,000"} tone={needed <= ratio ? "good" : "default"} />
        </>
      }
      controls={
        <>
          <Slider label={<M>{"I_{sp}"}</M>} value={isp} onChange={setIsp} min={200} max={470} step={5} unit="s" />
          <Slider label={<M>{"m_0/m_f"}</M>} value={ratio} onChange={setRatio} min={1.2} max={30} log format={(v) => v.toFixed(v < 10 ? 2 : 1)} />
        </>
      }
    >
      <Plot
        height={270}
        x={{ label: "Mass ratio (initial mass ÷ final mass)", domain: [1, 30] }}
        y={{ label: "Δv (m/s)", domain: [0, 18000] }}
        series={[{ points: curve, color: 1, fill: true }]}
        markers={[{ x: ratio, y: dv, color: 1 }]}
        lines={[{ y: target, color: C.accent2 }]}
        overlay={({ sx, sy, plot }) => {
          const [x, y, line] = [sx(ratio), sy(dv), sy(target)];
          // The curve only rises, so it is clear below it on the right of a point and above it on the left. The
          // marker's label goes there, and past the orbit line where that would cut it; the line's own label goes
          // above the line before the curve crosses it, or below it after, whichever stretch is longer.
          const left = x > plot.x + plot.w * 0.72;
          const cut = left ? line < y && line > y - 22 : line > y && line < y + 22;
          const late = sx(Math.min(needed, 30)) > plot.x + plot.w / 2;
          return (
            <>
              <text x={x + (left ? -10 : 10)} y={cut ? line + (left ? -5 : 14) : y + (left ? -9 : 17)} textAnchor={left ? "end" : "start"} className="w-marker-label">
                {`${formatNumber(Math.round(dv))} m/s`}
              </text>
              <text x={late ? plot.x + 6 : plot.x + plot.w - 6} y={line + (late ? -8 : 16)} textAnchor={late ? "start" : "end"} className="w-plot-note w-line-note" fill={C.accent2}>
                {`to low Earth orbit ≈ ${(target / 1000).toFixed(1)} km/s`}
              </text>
            </>
          );
        }}
      />
      <MassBar fraction={propFraction} />
    </Figure>
  );
}

/** The vehicle at liftoff, split into propellant and everything else. */
function MassBar({ fraction }: { fraction: number }) {
  const W = 640;
  const H = 46;
  const x = 48;
  const w = W - x - 14;
  return (
    <Svg width={W} height={H} label="Liftoff mass split into propellant and dry mass">
      <rect x={x} y={8} width={w} height={18} rx={4} fill={C.surface2} />
      <rect x={x} y={8} width={w * fraction} height={18} rx={4} fill={C.s1} opacity={0.85} />
      <Label x={x + (w * fraction) / 2} y={17.5} color={"var(--accent-ink)"} size={11} bold>
        {fraction > 0.25 ? "propellant" : ""}
      </Label>
      <Label x={x + w * fraction + (w * (1 - fraction)) / 2} y={17.5} size={11} color={C.muted}>
        {1 - fraction > 0.17 ? "everything else" : ""}
      </Label>
      <Label x={x} y={38} anchor="start" size={10.5} color={C.faint}>
        liftoff mass m₀
      </Label>
      <Label x={x + w} y={38} anchor="end" size={10.5} color={C.faint} mono>
        {`${((1 - fraction) * 100).toFixed(1)}% left at burnout`}
      </Label>
    </Svg>
  );
}
