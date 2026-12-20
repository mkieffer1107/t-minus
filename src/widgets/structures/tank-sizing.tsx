import { useMemo, useState } from "react";
import { ControlRow, Figure, M, Plot, Readout, Segmented, Slider, formatNumber, logspace } from "../lib";
import { MATERIALS, fx, type MaterialId } from "./_materials";
import { massPerPV, sizeCylinder, workingStress } from "./_struct1-tank";

/**
 * Size a cylindrical propellant tank from the pressure inside it. Wall thickness follows the radius,
 * but wall mass depends only on pressure x volume and the material: change the radius and watch the
 * mass stay put. Propellant density is fixed at 1000 kg/m³ (a typical bi-propellant average) so the
 * tank mass can be compared with the propellant it holds. Wall only: domes, stiffening and welds ignored.
 */

const ORDER: MaterialId[] = ["alli", "ss-soft", "ss-hard", "ti", "cfrp"];
const RHO_PROP = 1000;

export default function TankSizing({ material = "alli", pressure = 3.5, radius = 1.83, volume = 400 }: { material?: MaterialId; pressure?: number; radius?: number; volume?: number }) {
  const [id, setId] = useState<MaterialId>(ORDER.includes(material) ? material : "alli");
  const [p, setP] = useState(pressure);
  const [r, setR] = useState(radius);
  const [v, setV] = useState(volume);

  const m = MATERIALS[id];
  const res = sizeCylinder(m, p, r, v);
  const sigma = workingStress(m);
  const pct = (100 * res.mass) / (RHO_PROP * v);
  const thin = res.slenderness >= 10;

  const curves = useMemo(() => {
    const ps = logspace(1, 400, 60);
    const cyl = ps.map((x) => [x, (100 * massPerPV(m, 2) * x * 1e5) / RHO_PROP] as [number, number]);
    const sph = ps.map((x) => [x, (100 * massPerPV(m, 1.5) * x * 1e5) / RHO_PROP] as [number, number]);
    return { cyl, sph };
  }, [m]);

  return (
    <Figure
      title="How heavy is a tank?"
      caption={
        <>
          Start at the Falcon 9 numbers (about 3.5 bar is an illustrative guess, not a published figure). Drag the <strong>radius</strong>: the wall
          thickness changes but the mass does not. Drag the <strong>pressure</strong> up to pressure-fed levels and watch the tank grow from a fraction
          of a percent of its propellant to several percent. Wall only: domes, stiffeners and welds are ignored, and the real wall must also survive
          the loads of later lessons, so it is thicker than pressure alone demands.
        </>
      }
      readouts={
        <>
          <Readout label="Wall thickness t" value={fx(res.t * 1000, res.t < 0.01 ? 2 : 1)} unit="mm" tone="accent" />
          <Readout label="Wall mass (cylinder)" value={Math.round(res.mass).toLocaleString("en-US")} unit="kg" tone="accent" />
          <Readout label="Mass as % of propellant" value={fx(pct, pct < 10 ? 2 : 1)} unit="%" />
          <Readout label={<><M>{"r/t"}</M> (thin-wall needs ≥ 10)</>} value={formatNumber(res.slenderness, "int")} tone={thin ? "good" : "warn"} />
        </>
      }
      controls={
        <>
          <ControlRow>
            {/* Scrolls sideways on a phone rather than being clipped. */}
            <div style={{ maxWidth: "100%", overflowX: "auto" }}>
              <Segmented<MaterialId> value={id} onChange={setId} options={ORDER.map((k) => ({ value: k, label: MATERIALS[k].short }))} />
            </div>
          </ControlRow>
          <Slider label="Tank pressure (gauge)" value={p} onChange={setP} min={1} max={400} step={0.1} unit="bar" log format={(x) => x.toFixed(x < 10 ? 1 : 0)} />
          <Slider label="Tank radius" value={r} onChange={setR} min={0.2} max={4.5} step={0.01} unit="m" format={(x) => x.toFixed(2)} />
          <Slider label="Tank volume" value={v} onChange={setV} min={1} max={2000} step={1} unit="m³" log format={(x) => formatNumber(x, "int")} />
          <div style={{ fontSize: 12.5, color: "var(--text-2)" }}>
            Working stress {fx(sigma / 1e6, 0)} MPa (yield ÷ 1.25 or ultimate ÷ 1.4, whichever is lower), wall density {formatNumber(m.rho, "int")} kg/m³,
            propellant {formatNumber(RHO_PROP, "int")} kg/m³.
          </div>
        </>
      }
    >
      <Plot
        height={280}
        x={{ label: "Tank pressure (bar)", domain: [1, 400], log: true }}
        y={{ label: "Wall mass as % of propellant mass", domain: [0.03, 1000], log: true }}
        series={[
          { points: curves.cyl, label: "Cylinder, 2 pV ρ/σ", color: m.color, width: 2.6 },
          { points: curves.sph, label: "Sphere, 1.5 pV ρ/σ", color: m.color, dashed: true, width: 1.8 },
        ]}
        lines={[
          { x: 3, label: "pump-fed tank ≈ 3 bar", dashed: true },
          { x: 20, label: "pressure-fed tank ≈ 20 bar", dashed: true },
        ]}
        markers={[{ x: p, y: Math.max(0.03, pct), label: `${fx(pct, pct < 10 ? 2 : 1)} %`, color: m.color }]}
      />
    </Figure>
  );
}
