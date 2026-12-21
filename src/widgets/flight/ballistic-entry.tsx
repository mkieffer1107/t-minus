import { useMemo, useState } from "react";
import { C, Figure, M, Plot, Readout, Slider, formatNumber } from "../lib";
import { ENTRY_ALT, simulateEntry } from "./_flight2-entry";

/**
 * Ballistic entry from low Earth orbit: deceleration and stagnation-point heating against altitude.
 * The vehicle starts at 120 km at orbital speed and moves from right to left along the altitude axis.
 */
export default function BallisticEntry({ beta: beta0 = 400, angle: angle0 = 4, radius: radius0 = 2 }: { beta?: number; angle?: number; radius?: number }) {
  const [beta, setBeta] = useState(beta0);
  const [angle, setAngle] = useState(angle0);
  const [rn, setRn] = useState(radius0);

  const run = useMemo(() => simulateEntry(beta, angle, rn), [beta, angle, rn]);
  const gCurve = run.path.map((p) => [p.h, p.g] as [number, number]);
  const qCurve = run.path.map((p) => [p.h, p.q] as [number, number]);
  const gTop = Math.max(5, run.peakG.g * 1.15);

  return (
    <Figure
      title="Ballistic entry: how hard, how hot"
      caption={
        <>
          A capsule with no lift enters from low orbit (7.8 km/s at {ENTRY_ALT / 1000} km) and slows in the thickening air; read the plots from right
          to left. Raise the <strong>ballistic coefficient</strong>: the peak deceleration barely moves, but it happens lower down and the heating
          gets much worse. Change the <strong>entry angle</strong> and the peak deceleration follows it. Widen the <strong>nose radius</strong> and
          only the heating changes.
        </>
      }
      readouts={
        <>
          <Readout label="Peak deceleration" value={run.peakG.g.toFixed(1)} unit="g" tone={run.peakG.g > 10 ? "bad" : run.peakG.g > 6 ? "warn" : "accent"} />
          <Readout label="at altitude" value={run.peakG.h.toFixed(0)} unit="km" />
          <Readout label="Allen–Eggers estimate" value={run.peakGAnalytic.toFixed(1)} unit="g" />
          <Readout label="Peak heat flux" value={Math.round(run.peakQ.q).toLocaleString("en-US")} unit="W/cm²" tone={run.peakQ.q > 400 ? "bad" : "default"} />
          <Readout label="Heat load" value={Math.round(run.load).toLocaleString("en-US")} unit="MJ/m²" />
        </>
      }
      controls={
        <>
          <Slider label={<>Ballistic coefficient <M>{"\\beta"}</M></>} value={beta} onChange={setBeta} min={50} max={5000} log unit="kg/m²" format={(v) => formatNumber(v, "int")} />
          <Slider label="Entry angle below horizontal" value={angle} onChange={setAngle} min={1} max={12} step={0.5} unit="°" format={(v) => v.toFixed(1)} />
          <Slider label="Nose radius" value={rn} onChange={setRn} min={0.2} max={5} step={0.1} unit="m" format={(v) => v.toFixed(1)} />
        </>
      }
    >
      <Plot
        height={200}
        x={{ domain: [0, ENTRY_ALT / 1000] }}
        y={{ label: "Deceleration (g)", domain: [0, gTop] }}
        series={[{ points: gCurve, color: 1, fill: true }]}
        lines={[{ y: run.peakGAnalytic, color: C.faint, dashed: true, label: "Allen–Eggers" }]}
        markers={[{ x: run.peakG.h, y: run.peakG.g, color: 1, label: `${run.peakG.g.toFixed(1)} g` }]}
      />
      <Plot
        height={200}
        x={{ label: "Altitude (km), the vehicle moves from right to left", domain: [0, ENTRY_ALT / 1000] }}
        // Headroom for the peak's label, which would otherwise be pushed down onto the curve.
        y={{ label: "Stagnation heat flux (W/cm²)", domain: [0, run.peakQ.q * 1.2] }}
        series={[{ points: qCurve, color: 2, fill: true }]}
        markers={[{ x: run.peakQ.h, y: run.peakQ.q, color: 2, label: `${Math.round(run.peakQ.q).toLocaleString("en-US")} W/cm²` }]}
      />
    </Figure>
  );
}
