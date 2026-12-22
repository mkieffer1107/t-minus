import { useState } from "react";
import { C, Figure, Label, M, Readout, Slider, Svg, clamp, formatNumber } from "../lib";
import { S_SUN, SIGMA, withPrefix } from "./_thermal";

/**
 * The three heat-transfer laws side by side, driven by the same pair of temperatures,
 * on one logarithmic heat-flux ladder:
 *   conduction  q = k (Th − Tc) / L      (through a 10 mm wall)
 *   convection  q = h (Th − Tc)
 *   radiation   q = ε σ (Th⁴ − Tc⁴)
 * The first two care only about the temperature difference; radiation cares about the level.
 */

const W = 640;
const X0 = 206; // left end of the bars = 1 W/m²
const X1 = 552; // 10⁹ W/m²
const DECADES = 9;
const PPD = (X1 - X0) / DECADES;
const TOP = 30;
const HEAD = 21;
const ROW = 24;
const L_WALL = 0.01;

interface Row {
  label: string;
  flux: (th: number, tc: number) => number;
}
interface Group {
  title: string;
  law: string;
  color: string;
  rows: Row[];
}

const linear = (g: number) => (th: number, tc: number) => g * (th - tc);
const radiant = (eps: number) => (th: number, tc: number) => eps * SIGMA * (th ** 4 - tc ** 4);

const GROUPS: Group[] = [
  {
    title: "CONDUCTION",
    law: "through a 10 mm wall · flux = k·ΔT / L",
    color: C.s2,
    rows: [
      { label: "Copper (k = 400)", flux: linear(400 / L_WALL) },
      { label: "Stainless steel (k = 15)", flux: linear(15 / L_WALL) },
      { label: "Foam (k = 0.03)", flux: linear(0.03 / L_WALL) },
    ],
  },
  {
    title: "CONVECTION",
    law: "into a moving fluid · flux = h·ΔT",
    color: C.s3,
    rows: [
      { label: "Pumped liquid (h ≈ 10,000)", flux: linear(10000) },
      { label: "Fast air flow (h ≈ 100)", flux: linear(100) },
      { label: "Still air (h ≈ 5)", flux: linear(5) },
    ],
  },
  {
    title: "RADIATION",
    law: "to the surroundings · flux = ε·σ·(T⁴ − T₀⁴)",
    color: C.s1,
    rows: [
      { label: "Black surface (ε = 0.9)", flux: radiant(0.9) },
      { label: "Polished metal (ε = 0.05)", flux: radiant(0.05) },
    ],
  },
];

const xOf = (q: number) => X0 + clamp(Math.log10(Math.max(q, 1e-12)), 0, DECADES) * PPD;

export default function HeatModes({ hot = 350, cold = 300 }: { hot?: number; cold?: number }) {
  const [th, setThRaw] = useState(clamp(hot, 100, 3500));
  const [tcRaw, setTc] = useState(clamp(cold, 3, 3000));
  // The cold side always stays at least 10 K below the hot side.
  const tc = Math.min(tcRaw, th - 10);
  const dT = th - tc;

  const qBlack = radiant(0.9)(th, tc);
  const qStill = linear(5)(th, tc);
  const hRad = qBlack / dT;

  let y = TOP;
  const drawn = GROUPS.map((g) => {
    const head = y;
    y += HEAD;
    const rows = g.rows.map((r) => {
      const top = y;
      y += ROW;
      return { ...r, top, q: r.flux(th, tc) };
    });
    return { ...g, head, rows };
  });
  const bottom = y + 4;
  const H = bottom + 48;
  const xSun = xOf(S_SUN);
  // Tens of MW/m² at a large engine's throat, as the lessons say; 40 is the value engine-cooling works out and draws.
  const xThroat = xOf(4e7);

  return (
    <Figure
      title="Three ways to move heat, one pair of temperatures"
      caption={
        <>
          At the starting setting, a surface 50 K warmer than the room loses about as much heat by <strong>radiating</strong> as by
          warming still air. Drag the hot side toward 1,500 K and watch radiation overtake even fast-moving air. Then raise{" "}
          <strong>both</strong> temperatures by the same amount: conduction and convection only care about <M>{"\\Delta T"}</M>,
          so their bars stay put. Radiation cares about the level. The scale is logarithmic: each gridline is ten times the last.
        </>
      }
      readouts={
        <>
          <Readout label={<M>{"\\Delta T"}</M>} value={dT} unit="K" />
          <Readout label="Radiation, black surface" value={withPrefix(qBlack, "W/m²")} tone="accent" />
          <Readout label={<>Radiation as an <M>{"h"}</M></>} value={hRad} sig={3} unit="W/(m²·K)" />
          <Readout label="Radiation ÷ still air" value={`${formatNumber(qBlack / qStill, qBlack / qStill >= 100 ? "3" : "2")}×`} />
        </>
      }
      controls={
        <>
          <Slider
            label="Hot side"
            value={th}
            onChange={(v) => setThRaw(v)}
            min={100}
            max={3500}
            step={5}
            log
            unit="K"
            format={(v) => Math.round(v).toLocaleString("en-US")}
          />
          <Slider
            label="Cold side"
            value={tc}
            onChange={(v) => setTc(Math.min(v, th - 10))}
            min={3}
            max={3000}
            step={1}
            log
            unit="K"
            format={(v) => Math.round(v).toLocaleString("en-US")}
          />
        </>
      }
    >
      <Svg width={W} height={H} label="Heat flux carried by conduction, convection and radiation for the chosen temperatures, on a logarithmic scale">
        {/* decade grid */}
        {Array.from({ length: DECADES + 1 }, (_, i) => (
          <line key={i} x1={X0 + i * PPD} x2={X0 + i * PPD} y1={TOP - 6} y2={bottom} stroke={C.grid} strokeWidth={i % 3 === 0 ? 1.4 : 1} />
        ))}
        {[
          [0, "1 W/m²"],
          [3, "1 kW/m²"],
          [6, "1 MW/m²"],
          [9, "1 GW/m²"],
        ].map(([i, t]) => (
          <Label key={t} x={X0 + (i as number) * PPD} y={12} size={10.5} color={C.faint} mono>
            {t}
          </Label>
        ))}

        {/* two reference fluxes for scale */}
        <line x1={xSun} x2={xSun} y1={TOP - 6} y2={bottom + 6} stroke={C.warn} strokeWidth={1.2} strokeDasharray="4 4" />
        <Label x={xSun} y={bottom + 18} size={10.5} color={C.warn}>
          sunlight at Earth, 1.36 kW/m²
        </Label>
        <line x1={xThroat} x2={xThroat} y1={TOP - 6} y2={bottom + 24} stroke={C.bad} strokeWidth={1.2} strokeDasharray="4 4" />
        <Label x={Math.min(xThroat + 60, W - 4)} y={bottom + 36} anchor="end" size={10.5} color={C.bad}>
          rocket-engine throat, ~40 MW/m²
        </Label>

        {drawn.map((g) => (
          <g key={g.title}>
            {/* One line of text, so the law follows its heading at any lettering size; on a phone it reaches the sunlight line. */}
            <g stroke={C.surface} strokeWidth={8} strokeLinejoin="round" style={{ paintOrder: "stroke" }}>
              <Label x={8} y={g.head + 11} anchor="start" size={10.5} color={g.color} bold>
                {g.title}
                <tspan dx={10} fill={C.faint} fontWeight={500}>
                  {g.law}
                </tspan>
              </Label>
            </g>
            {g.rows.map((r) => {
              const x = xOf(r.q);
              return (
                <g key={r.label}>
                  <Label x={X0 - 8} y={r.top + ROW / 2} anchor="end" size={11.5} color={C.muted}>
                    {r.label}
                  </Label>
                  <rect x={X0} y={r.top + 5} width={Math.max(0, x - X0)} height={ROW - 10} rx={3} fill={g.color} opacity={0.85} />
                  {/* a halo in the card colour keeps the number legible where a reference line crosses it */}
                  <g stroke={C.surface} strokeWidth={4} strokeLinejoin="round" style={{ paintOrder: "stroke" }}>
                    <Label x={x + 6} y={r.top + ROW / 2} anchor="start" size={11} color={C.fg} mono>
                      {r.q < 1 ? "< 1 W/m²" : withPrefix(r.q, "W/m²")}
                    </Label>
                  </g>
                </g>
              );
            })}
          </g>
        ))}
      </Svg>
    </Figure>
  );
}
