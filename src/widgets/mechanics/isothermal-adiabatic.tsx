import { useMemo, useState } from "react";
import { C, Figure, M, Plot, Readout, Slider, clamp, pathFrom, sample } from "../lib";

/**
 * Expansion of an ideal gas from the same starting point two ways: slowly with
 * heat flowing in to hold the temperature (isothermal, pV = const), or with no
 * heat flow (adiabatic, pV^γ = const). Everything is in units of p₁V₁.
 */
export default function IsothermalAdiabatic({ gamma: gamma0 = 1.4 }: { gamma?: number }) {
  const [gamma, setGamma] = useState(clamp(gamma0, 1.1, 1.67));
  const [ratio, setRatio] = useState(4);

  const iso = useMemo(() => sample((v) => 1 / v, 1, 10, 200), []);
  const ad = useMemo(() => sample((v) => Math.pow(v, -gamma), 1, 10, 200), [gamma]);
  const isoEnd = useMemo(() => sample((v) => 1 / v, 1, ratio, 100), [ratio]);
  const adEnd = useMemo(() => sample((v) => Math.pow(v, -gamma), 1, ratio, 100), [gamma, ratio]);

  const wIso = Math.log(ratio); // in p₁V₁
  const wAd = (1 - Math.pow(ratio, 1 - gamma)) / (gamma - 1);
  const pAd = Math.pow(ratio, -gamma);
  const tAd = Math.pow(ratio, 1 - gamma); // T₂/T₁

  return (
    <Figure
      title="Expanding a gas: isothermal versus adiabatic"
      caption={
        <>
          Both gases start at the point (1, 1) and expand to the chosen volume ratio. The area under each curve is the work
          the gas does. Heat flowing in keeps the isothermal gas at its starting temperature; the adiabatic gas pays for its
          work out of its own internal energy, so its pressure falls faster, it cools, and it does less work. Raise{" "}
          <M>{"\\gamma"}</M> and the gap widens.
        </>
      }
      readouts={
        <>
          <Readout label="Work, isothermal" value={wIso} unit="p₁V₁" sig={3} />
          <Readout label="Work, adiabatic" value={wAd} unit="p₁V₁" sig={3} tone="accent" />
          <Readout label={<>Adiabatic <M>{"T_2/T_1"}</M></>} value={tAd} sig={3} tone="accent" />
          <Readout label={<>Adiabatic <M>{"p_2/p_1"}</M></>} value={pAd} sig={3} />
        </>
      }
      controls={
        <>
          <Slider label={<M>{"\\gamma"}</M>} value={gamma} onChange={setGamma} min={1.1} max={1.67} step={0.01} format={(v) => v.toFixed(2)} />
          <Slider label={<M>{"V_2/V_1"}</M>} value={ratio} onChange={setRatio} min={1.2} max={10} step={0.1} format={(v) => v.toFixed(1)} />
        </>
      }
    >
      <Plot
        height={300}
        x={{ label: "Volume V ÷ V₁", domain: [1, 10], ticks: 9 }}
        y={{ label: "Pressure p ÷ p₁", domain: [0, 1.05] }}
        series={[
          { points: iso, label: "isothermal, pV = const", color: 2 },
          { points: ad, label: "adiabatic, pVᵞ = const", color: 1 },
        ]}
        legend
        markers={[
          { x: ratio, y: 1 / ratio, color: 2 },
          { x: ratio, y: pAd, color: 1 },
        ]}
        lines={[{ x: ratio, dashed: true }]}
        // The two areas are drawn here and not as series: they end at V₂, and the pointer's readout would mix their last values with the curves'.
        overlay={({ sx, sy }) => {
          const areas = [{ points: isoEnd, color: C.s2 }, { points: adEnd, color: C.s1 }].map((a) => ({
            color: a.color,
            top: pathFrom(a.points.map(([v, p]) => [sx(v), sy(p)] as const)),
          }));
          return (
            <>
              {areas.map((a) => (
                <path key={a.color} d={`${a.top}L${sx(ratio)},${sy(0)}L${sx(1)},${sy(0)}Z`} fill={a.color} opacity={0.14} />
              ))}
              {/* the curves once more, so that the areas do not dull them */}
              {areas.map((a) => (
                <path key={a.color} d={a.top} fill="none" stroke={a.color} strokeWidth={2.2} strokeLinejoin="round" />
              ))}
            </>
          );
        }}
      />
    </Figure>
  );
}
