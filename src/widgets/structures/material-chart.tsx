import { useState } from "react";
import { ControlRow, C, Figure, Label, M, Readout, Segmented, Svg, formatNumber, labelSize, seriesColor } from "../lib";
import { MATERIALS, fx, type MaterialId } from "./_materials";
import { CHART_IDS, TEMPS, YIELD_MPA, type Temp } from "./_struct2-temps";

/**
 * Strength against density on log axes, with a temperature switch. Diagonal lines
 * are lines of constant specific strength (strength / density), so "up and to the
 * left" is better. Values are typical, handbook-style round numbers.
 */

const W = 680;
const H = 400;
const PAD = { l: 62, r: 64, t: 14, b: 50 };
const X0 = 1200; // kg/m3
const X1 = 9500;
const Y0 = 100; // MPa
const Y1 = 2000;

const sx = (rho: number) => PAD.l + ((Math.log(rho) - Math.log(X0)) / (Math.log(X1) - Math.log(X0))) * (W - PAD.l - PAD.r);
const sy = (s: number) => H - PAD.b - ((Math.log(s) - Math.log(Y0)) / (Math.log(Y1) - Math.log(Y0))) * (H - PAD.t - PAD.b);

const XT = [1500, 2000, 3000, 5000, 8000];
const YT = [100, 200, 500, 1000, 2000];
const KS = [50, 100, 200, 400]; // kN·m/kg
/** A paper-colored edge around a name, so the dashed lines and the grid do not run through its letters. */
const EDGE = { stroke: C.surface, strokeWidth: 4, strokeLinejoin: "round", style: { paintOrder: "stroke" } } as const;

export default function MaterialChart({ temp: temp0 = "room", material: mat0 = "ss-hard" }: { temp?: Temp; material?: MaterialId }) {
  const [temp, setTemp] = useState<Temp>(temp0);
  const [sel, setSel] = useState<MaterialId>(CHART_IDS.includes(mat0) ? mat0 : "ss-hard");

  const m = MATERIALS[sel];
  const sMpa = YIELD_MPA[sel][temp];
  const spec = sMpa === null ? null : (sMpa * 1e6) / m.rho / 1e3; // kN·m/kg
  const stiff = m.E / m.rho / 1e6; // MN·m/kg
  const tinfo = TEMPS.find((t) => t.id === temp)!;

  return (
    <Figure
      title="Strength against density"
      caption={
        <>
          Switch the temperature and watch the points move. Dashed diagonals are lines of equal specific strength (strength divided by density), so
          higher and further left is better. At 500 °C the aluminum–lithium and composite points drop off the chart, the steels lose a good part of their
          strength but stay useful, and the superalloy barely moves. Values are typical handbook-style numbers, not design data; the 500 °C column is the roughest. The composite point is
          its ultimate strength, because it never yields.
        </>
      }
      readouts={
        <>
          <Readout label={`Strength, ${tinfo.short}`} value={sMpa === null ? "unusable" : formatNumber(sMpa, "int")} unit={sMpa === null ? undefined : "MPa"} tone={sMpa === null ? "bad" : "accent"} />
          <Readout label={<>Specific strength <M>{"\\sigma/\\rho"}</M></>} value={spec === null ? "—" : fx(spec, 0)} unit="kN·m/kg" />
          <Readout label={<>Specific stiffness <M>{"E/\\rho"}</M>, 20 °C</>} value={fx(stiff, 1)} unit="MN·m/kg" />
        </>
      }
      controls={
        <>
          <Segmented<Temp> label="Temperature" value={temp} onChange={setTemp} options={TEMPS.map((t) => ({ value: t.id, label: t.short }))} />
          <ControlRow>
            {/* Scrolls sideways on a phone rather than being clipped. */}
            <div style={{ maxWidth: "100%", overflowX: "auto" }}>
              <Segmented<MaterialId> label="Highlight" value={sel} onChange={setSel} options={CHART_IDS.map((k) => ({ value: k, label: MATERIALS[k].short }))} />
            </div>
          </ControlRow>
        </>
      }
    >
      <Svg width={W} height={H} label={`Strength against density for six rocket materials at ${tinfo.short}`}>
        {/* grid */}
        {XT.map((v) => (
          <g key={`x${v}`}>
            <line x1={sx(v)} x2={sx(v)} y1={PAD.t} y2={H - PAD.b} stroke={C.grid} strokeWidth={1} />
            <Label x={sx(v)} y={H - PAD.b + 14} size={10.5} color={C.faint}>{v.toLocaleString("en-US")}</Label>
          </g>
        ))}
        {YT.map((v) => (
          <g key={`y${v}`}>
            <line x1={PAD.l} x2={W - PAD.r} y1={sy(v)} y2={sy(v)} stroke={C.grid} strokeWidth={1} />
            <Label x={PAD.l - 8} y={sy(v)} size={10.5} anchor="end" color={C.faint}>{v.toLocaleString("en-US")}</Label>
          </g>
        ))}
        <rect x={PAD.l} y={PAD.t} width={W - PAD.l - PAD.r} height={H - PAD.t - PAD.b} fill="none" stroke={C.faint} strokeWidth={1} />
        <Label x={(PAD.l + W - PAD.r) / 2} y={H - 10} size={11.5}>Density (kg/m³)</Label>
        <text transform={`translate(14 ${(PAD.t + H - PAD.b) / 2}) rotate(-90)`} textAnchor="middle" className="w-svg-label" fill="var(--text-2)" style={{ fontSize: labelSize(11.5) }}>
          Strength (MPa)
        </text>

        {/* constant specific strength lines */}
        {KS.map((k) => {
          // sigma[MPa] = k * rho / 1000
          const xa = Math.max(X0, (Y0 * 1000) / k);
          const xb = Math.min(X1, (Y1 * 1000) / k);
          if (!(xb > xa)) return null;
          return (
            <g key={`k${k}`}>
              <line x1={sx(xa)} y1={sy((k * xa) / 1000)} x2={sx(xb)} y2={sy((k * xb) / 1000)} stroke={C.faint} strokeWidth={1} strokeDasharray="5 5" opacity={0.7} />
              <Label x={sx(xb) + 4} y={sy((k * xb) / 1000) + (xb < X1 ? 9 : 0)} size={10} anchor="start" color={C.faint}>{`${k}`}</Label>
            </g>
          );
        })}
        <text x={W - 6} y={H - 6} textAnchor="end" className="w-svg-label" fill="var(--text-3)" style={{ fontSize: labelSize(10) }}>
          dashed: kN·m/kg
        </text>

        {/* materials: the highlighted one is drawn last, so that no other point covers it */}
        {[...CHART_IDS].sort((a, b) => Number(a === sel) - Number(b === sel)).map((k) => {
          const mm = MATERIALS[k];
          const v = YIELD_MPA[k][temp];
          const col = seriesColor(mm.color);
          const on = k === sel;
          const x = sx(mm.rho);
          if (v === null) {
            const y = sy(Y0) - 10;
            return (
              <g key={k} opacity={on ? 1 : 0.75} onClick={() => setSel(k)} style={{ cursor: "pointer" }}>
                <circle cx={x} cy={y} r={6} fill="none" stroke={col} strokeWidth={1.8} strokeDasharray="3 2" />
                <path d={`M${x - 4},${y - 4}L${x + 4},${y + 4}M${x - 4},${y + 4}L${x + 4},${y - 4}`} stroke={col} strokeWidth={1.6} />
                <g {...EDGE}>
                  <Label x={x} y={y - 15} size={10.5} color={col} bold={on}>{`${mm.short}: unusable`}</Label>
                </g>
              </g>
            );
          }
          const y = sy(v);
          // Cold-rolled stainless sits just below Inconel: its name goes underneath so the two do not collide.
          const under = k === "ss-hard";
          // The names of the dense metals end just inside the frame: centered on their points they would cross it on a phone.
          const dense = mm.rho > 7000;
          return (
            <g key={k} onClick={() => setSel(k)} style={{ cursor: "pointer" }}>
              <circle cx={x} cy={y} r={on ? 9 : 6.5} fill={col} opacity={on ? 1 : 0.8} stroke={on ? C.fg : "none"} strokeWidth={2} />
              <g {...EDGE}>
                <Label x={dense ? W - PAD.r - 5 : x} y={under ? y + (on ? 22 : 19) : y - (on ? 16 : 13)} anchor={dense ? "end" : "middle"} size={11} color={col} bold={on}>{mm.short}</Label>
              </g>
            </g>
          );
        })}
      </Svg>
    </Figure>
  );
}
