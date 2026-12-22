import { useMemo, useState } from "react";
import { C, Figure, Label, M, Plot, Readout, Segmented, Slider, Svg, clamp, formatNumber, linspace, pathFrom } from "../lib";

/**
 * A regeneratively cooled wall near the throat as three thermal resistances in series:
 * gas boundary layer (1/h_g) → metal wall (t/k) → coolant boundary layer (1/h_c).
 * Illustrative numbers: T_aw = 3400 K, coolant bulk 250 K, h_g = 15 kW/(m²·K),
 * h_c = 100 kW/(m²·K) at nominal flow, scaling as flow^0.8 (turbulent forced convection).
 */

const T_AW = 3400;
const T_COOL = 250;
const H_G = 15_000;
const H_C0 = 100_000;

type MatId = "copper" | "nickel";
const MATERIALS: Record<MatId, { label: string; k: number; limit: number }> = {
  copper: { label: "Copper alloy", k: 320, limit: 800 },
  nickel: { label: "Nickel superalloy", k: 20, limit: 1100 },
};

function solve(flow: number, tMm: number, k: number) {
  const hc = H_C0 * Math.pow(clamp(flow, 0.05, 5), 0.8);
  const rg = 1 / H_G;
  const rw = (tMm / 1000) / k;
  const rc = 1 / hc;
  const q = (T_AW - T_COOL) / (rg + rw + rc);
  const Twg = T_AW - q * rg;
  const Twc = T_COOL + q * rc;
  return { hc, q, Twg, Twc, shareGas: rg / (rg + rw + rc) };
}

export default function CoolingWallTemperature({ material: mat0 = "copper" }: { material?: MatId }) {
  const [mat, setMat] = useState<MatId>(mat0 in MATERIALS ? mat0 : "copper");
  const [flow, setFlow] = useState(1);
  const [tMm, setT] = useState(0.8);
  const m = MATERIALS[mat];
  const s = solve(flow, tMm, m.k);
  const over = s.Twg > m.limit;

  const curve = useMemo(
    () => linspace(0.2, 2.5, 120).map((f) => [f, solve(f, tMm, m.k).Twg] as [number, number]),
    [tMm, m.k],
  );

  // Profile drawing
  const W = 640;
  const H = 262;
  const y = (T: number) => 220 - (clamp(T, 0, 3600) / 3600) * 190;
  const wallPx = clamp(tMm, 0.2, 3) * 40;
  const x1 = 200;
  const x2 = 255;
  const x3 = x2 + wallPx;
  const x4 = x3 + 55;
  const pts: [number, number][] = [
    [30, y(T_AW)],
    [x1, y(T_AW)],
    [x2, y(s.Twg)],
    [x3, y(s.Twc)],
    [x4, y(T_COOL)],
    [620, y(T_COOL)],
  ];

  return (
    <Figure
      title="How hot does the wall get?"
      caption={
        <>
          A wall near the throat as three resistances in series: gas layer, metal, coolant layer. Turn the coolant flow down
          until the gas-side wall temperature crosses the material's limit; then turn it up and notice how little extra you get,
          because the gas layer carries most of the temperature drop. Switch to the nickel alloy at the same thickness to
          see why chambers are lined with copper. Illustrative numbers: <M>{"T_{aw} = 3{,}400\\,\\text{K}"}</M>,{" "}
          <M>{"h_g = 15\\,\\text{kW/(m}^2\\text{K)}"}</M>, coolant at 250 K with <M>{"h_c \\propto \\dot m^{0.8}"}</M>.
        </>
      }
      readouts={
        <>
          <Readout label={<>Heat flux <M>{"q"}</M></>} value={(s.q / 1e6).toFixed(1)} unit="MW/m²" tone="accent" />
          <Readout label="Gas-side wall" value={Math.round(s.Twg)} unit="K" tone={over ? "bad" : "good"} />
          <Readout label="Coolant-side wall" value={Math.round(s.Twc)} unit="K" />
          <Readout label="Gas layer's share of the drop" value={`${Math.round(100 * s.shareGas)}%`} />
        </>
      }
      controls={
        <>
          <Segmented label="Wall material" value={mat} onChange={setMat} options={(Object.keys(MATERIALS) as MatId[]).map((id) => ({ value: id, label: MATERIALS[id].label }))} />
          <Slider label="Coolant flow (× nominal)" value={flow} onChange={setFlow} min={0.2} max={2.5} step={0.05} format={(v) => v.toFixed(2)} />
          <Slider label="Wall thickness" value={tMm} onChange={setT} min={0.3} max={3} step={0.1} unit="mm" format={(v) => v.toFixed(1)} />
        </>
      }
    >
      <Svg width={W} height={H} label="Temperature profile from hot gas through the wall into the coolant">
        <rect x={x1} y={30} width={x2 - x1} height={190} fill={C.warn} opacity={0.08} />
        <rect x={x2} y={30} width={wallPx} height={190} fill={mat === "copper" ? C.s1 : C.s5} opacity={0.4} />
        <rect x={x3} y={30} width={x4 - x3} height={190} fill={C.s2} opacity={0.12} />
        <line x1={20} y1={y(m.limit)} x2={620} y2={y(m.limit)} stroke={C.bad} strokeDasharray="5 4" strokeWidth={1.2} />
        <Label x={620} y={y(m.limit) - 7} anchor="end" size={10.5} color={C.bad}>
          {`rough service limit ≈ ${formatNumber(m.limit)} K`}
        </Label>
        <path d={pathFrom(pts)} fill="none" stroke={C.fg} strokeWidth={2.4} strokeLinejoin="round" />
        <circle cx={x2} cy={y(s.Twg)} r={4} fill={over ? C.bad : C.good} />
        <Label x={115} y={y(T_AW) - 10} size={11} color={C.muted}>
          hot gas ≈ 3,400 K
        </Label>
        {/* Held to either side of the wall, so a thin wall on a phone (larger lettering) cannot run the two into each other. */}
        <Label x={x2 - 3} y={236} anchor="end" size={10.5} color={C.muted}>
          gas layer
        </Label>
        <Label x={x2 + wallPx / 2} y={251} size={10.5} color={C.muted}>
          {`wall ${tMm.toFixed(1)} mm`}
        </Label>
        <Label x={x3 + 3} y={236} anchor="start" size={10.5} color={C.muted}>
          coolant layer
        </Label>
        <Label x={(x4 + 620) / 2} y={y(T_COOL) - 10} size={11} color={C.s2}>
          coolant ≈ 250 K
        </Label>
        {/* On the side of the dot away from the dashed limit line, which would otherwise strike the number through.
            Above the limit it stands on the wall, where the dark theme's gray lettering sinks in: there it takes the full ink. */}
        <Label x={over ? x2 + 7 : x2 - 7} y={y(s.Twg) + (over ? -9 : 11)} anchor={over ? "start" : "end"} size={11} bold color="light-dark(var(--text-2), var(--text))">
          {`${formatNumber(Math.round(s.Twg))} K`}
        </Label>
      </Svg>
      <Plot
        height={170}
        hover={false}
        x={{ label: "Coolant flow (× nominal)", domain: [0.2, 2.5] }}
        y={{ label: "Gas-side wall T (K)", domain: [400, mat === "copper" ? 1600 : 2800], ticks: 4 }}
        series={[{ points: curve, color: 3 }]}
        markers={[{ x: flow, y: s.Twg, color: over ? C.bad : C.good }]}
        lines={[{ y: m.limit, color: C.bad, dashed: true }]}
        overlay={({ sx, sy, plot }) => {
          // Beside the marker, clear of the falling curve and of the limit line: below it when the line runs just above.
          const X = sx(flow);
          const Y = sy(s.Twg);
          const gap = Y - sy(m.limit);
          const below = gap > 0 && gap < 20;
          const left = below || X + 58 > plot.x + plot.w;
          return (
            <text x={left ? X - 10 : X + 10} y={below ? Y + 17 : Y - 9} textAnchor={left ? "end" : "start"} className="w-marker-label">
              {`${formatNumber(Math.round(s.Twg))} K`}
            </text>
          );
        }}
      />
    </Figure>
  );
}
