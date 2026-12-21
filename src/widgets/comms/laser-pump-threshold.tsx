import { useMemo, useState } from "react";
import { Arrow, C, Figure, Label, M, Plot, Readout, Slider, Svg, clamp, useElementSize } from "../lib";

/**
 * A four-level laser, steady state. Pump rate x = R / R_th.
 * Below threshold the upper laser level fills in proportion to the pump and the cavity only
 * holds a trickle of spontaneous light. At threshold the gain equals the cavity loss and the
 * upper-level population is clamped; every extra pump photon becomes laser light.
 * (Idealised: no saturation of the pump, no heating, spontaneous fraction fixed at 4%.)
 */
const EPS = 0.04;
const output = (x: number) => EPS * Math.min(x, 1) + Math.max(0, x - 1);

export default function LaserPumpThreshold({ pump: pump0 = 0.5 }: { pump?: number }) {
  const [x, setX] = useState(clamp(pump0, 0, 3));
  const n2 = Math.min(x, 1);
  const out = output(x);
  const lasing = x >= 1;
  const curve = useMemo(() => {
    const pts: [number, number][] = [];
    for (let i = 0; i <= 120; i++) {
      const v = (3 * i) / 120;
      pts.push([v, output(v)]);
    }
    return pts;
  }, []);

  const yE = { e0: 262, e1: 232, e2: 110, e3: 40 };
  const barMax = 150;
  const x0 = 70;
  const x1 = 230;
  const pumpW = 1 + 4 * Math.min(x, 3) / 3;
  const beamW = 1 + 7 * Math.min(out, 2.1) / 2.1;
  // On a phone, stack the cavity under the level diagram so the drawing (and its text) is not shrunk to half size.
  const [boxRef, size] = useElementSize<HTMLDivElement>({ width: 680, height: 0 });
  const narrow = size.width < 520;

  return (
    <Figure
      title="Pump a four-level laser through threshold"
      caption={
        <>
          Raise the pump. The upper laser level fills until the gain just matches the cavity loss (the tick on the bar), then it
          stops rising: the population is <em>clamped</em> and all the extra pumping goes into laser light. Below threshold
          the output is a faint, incoherent glow.
        </>
      }
      readouts={
        <>
          <Readout label="Pump / threshold" value={x} sig={3} tone={lasing ? "good" : "default"} />
          <Readout label={<M>{"N_2 / N_{th}"}</M>} value={100 * n2} unit="%" sig={3} />
          <Readout label="Output (relative)" value={out} sig={3} tone={lasing ? "accent" : "default"} />
          <Readout label="Regime" value={lasing ? "lasing" : x > 0 ? "spontaneous glow" : "no light"} tone={lasing ? "good" : x > 0 ? "warn" : "default"} />
        </>
      }
      controls={<Slider label="Pump rate" value={x} onChange={setX} min={0} max={3} step={0.05} format={(v) => `${v.toFixed(2)} × threshold`} />}
    >
      <div ref={boxRef}>
      <Svg width={narrow ? 440 : 680} height={narrow ? 420 : 300} label="Energy levels of a four-level laser with population bars and a cavity emitting a beam">
        {/* levels */}
        {([["E₃", yE.e3], ["E₂", yE.e2], ["E₁", yE.e1], ["E₀", yE.e0]] as const).map(([n, y]) => (
          <g key={n}>
            <line x1={x0} x2={x1} y1={y} y2={y} stroke={C.fg} strokeWidth={2} />
            <Label x={x0 - 28} y={y} color={C.muted}>{n}</Label>
          </g>
        ))}
        {/* transitions */}
        <Arrow x1={x0 + 25} y1={yE.e0} x2={x0 + 25} y2={yE.e3 + 2} color={C.warn} width={pumpW} opacity={x > 0 ? 1 : 0.4} label="pump" labelAt={0.5} labelOffset={-22} />
        <Arrow x1={x0 + 75} y1={yE.e3} x2={x0 + 75} y2={yE.e2 - 2} color={C.faint} dashed width={1.6} label="fast, no light" labelAt={0.5} labelOffset={-44} />
        <Arrow x1={x0 + 120} y1={yE.e2} x2={x0 + 120} y2={yE.e1 - 2} color={C.accent} width={1 + beamW / 2} label={lasing ? "laser light" : "laser transition"} labelAt={0.5} labelOffset={lasing ? -42 : -56} />
        <Arrow x1={x0 + 150} y1={yE.e1} x2={x0 + 150} y2={yE.e0 - 2} color={C.faint} dashed width={1.6} />
        {/* population bar on E2 */}
        <rect x={x1 + 12} y={yE.e2 - 9} width={barMax} height={18} fill="none" stroke={C.faint} strokeWidth={1} />
        <rect x={x1 + 12} y={yE.e2 - 9} width={barMax * n2} height={18} fill={lasing ? C.good : C.s1} opacity={0.85} />
        <line x1={x1 + 12 + barMax} x2={x1 + 12 + barMax} y1={yE.e2 - 16} y2={yE.e2 + 16} stroke={C.bad} strokeWidth={2} />
        <Label x={x1 + 12 + barMax} y={yE.e2 - 26} color={C.bad} size={12}>threshold N₂</Label>
        <Label x={x1 + 12} y={yE.e2 + 28} anchor="start" size={12}>{narrow ? "upper-level population" : "population of the upper laser level"}</Label>
        {/* near-empty lower level */}
        <rect x={x1 + 12} y={yE.e1 - 6} width={barMax * 0.045 * Math.min(x, 1)} height={12} fill={C.s1} opacity={0.85} />
        <Label x={x1 + 12 + 6} y={yE.e1 + 20} anchor="start" size={12}>{narrow ? "lower level: drains at once" : "lower level: drains at once"}</Label>
        {/* cavity */}
        <g transform={narrow ? "translate(-330 175)" : undefined}>
        <rect x={470} y={130} width={6} height={90} fill={C.fg} />
        <rect x={600} y={130} width={6} height={90} fill={C.fg} opacity={0.35} />
        <rect x={476} y={150} width={124} height={50} fill={C.s1} opacity={0.12} />
        <Label x={538} y={118} size={12}>gain medium between mirrors</Label>
        <Label x={473} y={232} size={11} color={C.faint}>R ≈ 100%</Label>
        <Label x={603} y={232} size={11} color={C.faint}>R &lt; 100%</Label>
        {x > 0 && (
          <>
            <Arrow x1={606} y1={175} x2={670} y2={175} color={C.accent} width={Math.max(0.6, beamW * (lasing ? 1 : 0.25))} head={11} opacity={lasing ? 1 : 0.35} />
            <Label x={640} y={150} size={12} color={lasing ? C.accent : C.faint}>{lasing ? "beam" : "glow"}</Label>
          </>
        )}
        </g>
      </Svg>
      </div>
      <Plot
        height={200}
        x={{ label: "Pump / threshold", domain: [0, 3] }}
        y={{ label: "Output (relative)", domain: [0, 2.2] }}
        series={[{ points: curve, color: C.accent }]}
        markers={[{ x, y: out }]}
        lines={[{ x: 1, label: "threshold", dashed: true, color: C.bad }]}
      />
    </Figure>
  );
}
