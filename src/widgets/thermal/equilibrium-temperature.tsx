import { useMemo, useState } from "react";
import { M, Figure, Plot, Readout, Segmented, Select, Slider, formatNumber, sample } from "../lib";
import { SIGMA, S_SUN, kelvinAndCelsius } from "./_thermal";
import { COATINGS, SHAPES, type CoatingId, type ShapeId } from "./_thermal2-coatings";

/**
 * Equilibrium temperature of an isothermal body in sunlight:
 *   α S A_proj = ε σ T⁴ A_rad   →   T = [ α S (A_proj/A_rad) / (ε σ) ]^¼,   S = S₁ₐᵤ / d².
 */
const eqTemp = (alpha: number, eps: number, ratio: number, d: number) =>
  Math.pow((alpha * S_SUN * ratio) / (d * d * eps * SIGMA), 0.25);

export default function EquilibriumTemperature({
  shape: shape0 = "sphere",
  coating: coating0 = "ideal",
  distance: d0 = 1,
}: {
  shape?: ShapeId;
  coating?: CoatingId;
  distance?: number;
}) {
  const [shape, setShape] = useState<ShapeId>(shape0 in SHAPES ? shape0 : "sphere");
  const [coating, setCoating] = useState<CoatingId>(coating0 in COATINGS ? coating0 : "ideal");
  const [d, setD] = useState(Math.min(10, Math.max(0.3, d0)));

  const { alpha, eps } = COATINGS[coating];
  const { ratio } = SHAPES[shape];
  const T = eqTemp(alpha, eps, ratio, d);
  const curve = useMemo(
    () => sample((x) => eqTemp(alpha, eps, ratio, Math.exp(x)), Math.log(0.3), Math.log(10), 80).map(([x, y]) => [Math.exp(x), y] as [number, number]),
    [alpha, eps, ratio],
  );
  const tone = T >= 273 && T <= 323 ? "good" : T > 400 || T < 150 ? "bad" : "warn";
  // The band's name sits at whichever end the curve doesn't cross it at (√3 AU is the middle of the log axis).
  const bandLabelAt = eqTemp(alpha, eps, ratio, Math.sqrt(3)) < 298 ? "top-right" : "top-left";

  return (
    <Figure
      title="Where does a spacecraft settle?"
      caption={
        <>
          Start with the gray sphere at 1 AU: about 278 K. Switch the coating to white paint, then to polished gold, without moving
          anything else. The shape and the coating each change the temperature, and only through the single ratio{" "}
          <M>{"\\alpha A_{\\text{sun}} / \\varepsilon A_{\\text{rad}}"}</M>. Then slide out to Mars and Jupiter: distance enters as{" "}
          <M>{"d^{-1/2}"}</M>, slowly. The shaded band is a comfortable range for electronics.
        </>
      }
      readouts={
        <>
          <Readout label="Equilibrium temperature" value={kelvinAndCelsius(T)} tone={tone} />
          <Readout label={<><M>{"\\alpha/\\varepsilon"}</M></>} value={alpha / eps} sig={3} />
          <Readout label="Sunlight at this distance" value={S_SUN / (d * d)} sig={4} unit="W/m²" />
        </>
      }
      controls={
        <>
          <Segmented<ShapeId>
            label="Shape"
            value={shape}
            onChange={setShape}
            options={(Object.keys(SHAPES) as ShapeId[]).map((s) => ({ value: s, label: SHAPES[s].label }))}
          />
          <Select<CoatingId>
            label="Surface"
            value={coating}
            onChange={setCoating}
            options={(Object.keys(COATINGS) as CoatingId[]).map((c) => ({ value: c, label: COATINGS[c].option }))}
          />
          <Slider label="Distance from the Sun" value={d} onChange={setD} min={0.3} max={10} step={0.01} log unit="AU" format={(v) => v.toFixed(2)} />
        </>
      }
    >
      <Plot
        height={280}
        x={{ label: "Distance from the Sun (AU)", log: true, domain: [0.3, 10], format: (v) => String(+v.toPrecision(3)) }}
        y={{ label: "Equilibrium temperature (K)", domain: [0, Math.max(1000, Math.ceil(curve[0]![1] / 200) * 200)] }}
        series={[{ points: curve, color: 1 }]}
        bands={[{ y0: 273, y1: 323, color: 3, label: "electronics-friendly", labelAt: bandLabelAt }]}
        lines={[
          { x: 1, label: "Earth", dashed: true },
          { x: 1.524, label: "Mars", dashed: true },
          { x: 5.2, label: "Jupiter", dashed: true },
        ]}
        markers={[{ x: d, y: T, label: `${formatNumber(T, "int")} K`, color: 2 }]}
      />
    </Figure>
  );
}
