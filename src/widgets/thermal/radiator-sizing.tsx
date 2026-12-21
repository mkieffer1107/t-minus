import { useMemo, useState } from "react";
import { M, Figure, Plot, Readout, Segmented, Slider, formatNumber, logspace, roundSig } from "../lib";
import { SIGMA, fmtMass, withPrefix } from "./_thermal";

/**
 * Radiator sizing:  Q = n ε σ (T⁴ − T_sink⁴) A,  n = number of radiating faces (1 or 2).
 * Area is the planform (panel) area, so a two-sided panel rejects twice as much per square metre of panel.
 */
const flux = (T: number, eps: number, sink: number) => eps * SIGMA * Math.max(0, T ** 4 - sink ** 4);
/** Three significant figures, the same on the plot as in the readout: "0.253 m²", "69.1 m²", "1,280 m²". */
const fmtArea = (a: number) => `${a < 1000 ? formatNumber(a, "3") : roundSig(a, 3).toLocaleString("en-US")} m²`;

export default function RadiatorSizing({ power = 100, temperature = 300, sink: sink0 = 3 }: { power?: number; temperature?: number; sink?: number }) {
  const [Q, setQ] = useState(Math.min(10000, Math.max(1, power))); // kW
  const [T, setT] = useState(Math.min(450, Math.max(250, temperature)));
  const [eps, setEps] = useState(0.85);
  const [sides, setSides] = useState<1 | 2>(2);
  const [sink, setSink] = useState([3, 200, 250].includes(sink0) ? sink0 : 3);

  const perSide = flux(T, eps, sink);
  const perPanel = perSide * sides;
  const area = perPanel > 0 ? (Q * 1000) / perPanel : Infinity;
  const mass = area * 5; // illustrative 5 kg/m² panel + fluid-loop areal density
  const curve = useMemo(
    // Start one slider step above the sink: at T = T_sink the panel rejects nothing and the area is infinite.
    () => logspace(Math.max(250, sink + 1), 450, 240).map((t) => [t, (Q * 1000) / (flux(t, eps, sink) * sides)] as [number, number]),
    [Q, eps, sink, sides],
  );
  const areaOk = Number.isFinite(area);
  // Keep the ISS reference line in view whatever the heat load.
  const ys = curve.map((p) => p[1]).filter(Number.isFinite);
  const yDomain: [number, number] = [Math.min(450, ...ys) / 1.4, Math.max(450, ...ys) * 1.4];
  // The ISS label goes to whichever end of its line the curve doesn't cross.
  const issLabelAt = (Q * 1000) / (flux(357, eps, sink) * sides) > 450 ? "start" : "end";

  return (
    <Figure
      title="How much radiator does a heat load need?"
      caption={
        <>
          Set 100 kW at 300 K and read the area, then raise the temperature to 350 K. The area falls by far more than the 17% increase in{" "}
          <M>{"T"}</M> suggests, because the flux goes as <M>{"T^4"}</M>. Now set the sink to 250 K, as if the panel were looking at a warm
          Earth. Every area grows, and the cooler the panel the more it grows, so running hot pays off even more. The ISS line is a rough
          public figure (about 450 m² of radiator for about 70 kW).
        </>
      }
      readouts={
        <>
          <Readout label="Heat rejected per m² of panel" value={withPrefix(perPanel, "W/m²")} tone="accent" />
          <Readout label="Panel area needed" value={areaOk ? fmtArea(area) : "no area is enough"} tone={!areaOk ? "bad" : area > 1000 ? "warn" : "default"} />
          <Readout label="Radiator mass at 5 kg/m²" value={areaOk ? fmtMass(mass) : "—"} />
        </>
      }
      controls={
        <>
          <Slider label="Heat to reject" value={Q} onChange={setQ} min={1} max={10000} log unit="kW" format={(v) => (v < 10 ? v.toFixed(1) : formatNumber(v, "int"))} />
          <Slider label={<>Radiator temperature <M>{"T"}</M></>} value={T} onChange={setT} min={250} max={450} step={1} unit="K" />
          <Slider label={<>Emissivity <M>{"\\varepsilon"}</M></>} value={eps} onChange={setEps} min={0.3} max={1} step={0.01} format={(v) => v.toFixed(2)} />
          <Segmented<1 | 2> label="Radiating faces" value={sides} onChange={setSides} options={[{ value: 1, label: "One side" }, { value: 2, label: "Both sides" }]} />
          <Segmented<number>
            label="Sink temperature"
            value={sink}
            onChange={setSink}
            options={[
              { value: 3, label: "Deep space, 3 K" },
              { value: 200, label: "200 K" },
              { value: 250, label: "250 K" },
            ]}
          />
        </>
      }
    >
      <Plot
        height={260}
        x={{ label: "Radiator temperature (K)", domain: [250, 450] }}
        y={{ label: "Panel area (m²)", log: true, domain: yDomain }}
        series={[{ points: curve, color: 1 }]}
        lines={[{ y: 450, label: "ISS radiators ≈ 450 m²", labelAt: issLabelAt, dashed: true, color: 4 }]}
        markers={areaOk ? [{ x: T, y: area, label: fmtArea(area), color: 2 }] : []}
      />
    </Figure>
  );
}
