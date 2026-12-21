import { useMemo, useState } from "react";
import { C, Figure, M, Plot, Readout, Slider, formatNumber, linspace } from "../lib";
import { P0, RHO0, powerOfTen, pressureText, stdAir } from "./_atmo";

const TOP_KM = 110;

/**
 * The standard atmosphere against the one-line exponential model.
 * Left: density and pressure as fractions of their sea-level values (log scale).
 * Right: the temperature profile that explains why no single scale height fits.
 */
export default function AtmosphereProfile({ altitude = 12, scaleHeight = 7 }: { altitude?: number; scaleHeight?: number }) {
  const [h, setH] = useState(altitude);
  const [H, setScale] = useState(scaleHeight);

  const profile = useMemo(() => {
    const alts = linspace(0, TOP_KM, 221);
    const air = alts.map((z) => stdAir(z * 1000));
    return {
      density: alts.map((z, i) => [air[i]!.rho / RHO0, z] as [number, number]),
      pressure: alts.map((z, i) => [air[i]!.p / P0, z] as [number, number]),
      temperature: alts.map((z, i) => [air[i]!.T, z] as [number, number]),
      alts,
    };
  }, []);
  const model = useMemo(() => profile.alts.map((z) => [Math.exp(-z / H), z] as [number, number]), [profile, H]);

  const here = stdAir(h * 1000);
  const modelHere = Math.exp(-h / H);
  const ratio = modelHere / (here.rho / RHO0);
  const p = pressureText(here.p);
  const ratioText =
    ratio >= 10
      ? `${Math.round(ratio).toLocaleString("en-US")}×`
      : ratio >= 0.1
        ? `${ratio.toFixed(2)}×`
        : `1/${Number((1 / ratio).toPrecision(2)).toLocaleString("en-US")}`;

  return (
    <Figure
      title="The standard atmosphere against a single exponential"
      caption={
        <>
          Slide the <strong>altitude</strong> to read off the standard atmosphere. Then tune the <strong>scale height</strong>:
          about 8.5 km hugs the density curve through the lowest 15 km, and about 7 km is the best single number up to 80 km. No one
          value fits everywhere, because the temperature (the green curve) is not constant.
        </>
      }
      readouts={
        <>
          <Readout label="Temperature" value={formatNumber(here.T, "4")} unit="K" />
          <Readout label="Pressure" value={p.value} unit={p.unit} />
          <Readout label="Density" value={formatNumber(here.rho, "3")} unit="kg/m³" tone="accent" />
          <Readout label="Model ÷ standard density" value={ratioText} tone={Math.abs(Math.log(ratio)) < 0.16 ? "good" : "warn"} />
        </>
      }
      controls={
        <>
          <Slider label="Altitude" value={h} onChange={setH} min={0} max={TOP_KM} step={0.5} unit="km" format={(v) => v.toFixed(1)} />
          <Slider label={<>Scale height <M>{"H"}</M></>} value={H} onChange={setScale} min={5} max={10} step={0.1} unit="km" format={(v) => v.toFixed(1)} />
        </>
      }
    >
      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem 0.6rem", alignItems: "flex-end" }}>
        <div style={{ flex: "5 1 300px", minWidth: 0 }}>
          <Plot
            height={330}
            x={{ label: "Fraction of the sea-level value", log: true, domain: [1e-8, 1], format: powerOfTen }}
            y={{ label: "Altitude (km)", domain: [0, TOP_KM] }}
            series={[
              { points: profile.density, color: 1, label: "density ρ/ρ₀" },
              { points: profile.pressure, color: 2, label: "pressure p/p₀" },
              { points: model, color: 4, dashed: true, label: `exponential, H = ${H.toFixed(1)} km` },
            ]}
            lines={[
              { y: 100, color: C.faint },
              { y: h, color: C.muted },
            ]}
            // The name has a paper-colored edge, because the altitude line passes through it on its way up. The altitude
            // itself is not written here: its line has no place that stays clear of the curves, and the slider gives it.
            overlay={({ sy, plot }) => (
              <text
                x={plot.x + plot.w - 6}
                y={sy(100) - 5}
                textAnchor="end"
                className="w-plot-note"
                fill={C.faint}
                stroke={C.surface}
                strokeWidth={4}
                strokeLinejoin="round"
                style={{ paintOrder: "stroke" }}
              >
                Kármán line
              </text>
            )}
            markers={[
              { x: modelHere, y: h, color: 4 },
              { x: here.rho / RHO0, y: h, color: 1 },
            ]}
          />
        </div>
        <div style={{ flex: "2 1 170px", minWidth: 0 }}>
          <Plot
            height={330}
            x={{ label: "Temperature (K)", domain: [160, 300], ticks: 3 }}
            y={{ domain: [0, TOP_KM] }}
            series={[{ points: profile.temperature, color: 3 }]}
            bands={[
              { y0: 0, y1: 11, color: 3, label: "troposphere" },
              { y0: 11, y1: 50, color: 2, label: "stratosphere" },
              { y0: 50, y1: 85, color: 5, label: "mesosphere", labelAt: "top-right" },
              { y0: 85, y1: TOP_KM, color: 6, label: "thermosphere", labelAt: "bottom-right" },
            ]}
            lines={[{ y: h, color: C.muted }]}
            markers={[{ x: here.T, y: h, color: 3 }]}
          />
        </div>
      </div>
    </Figure>
  );
}
