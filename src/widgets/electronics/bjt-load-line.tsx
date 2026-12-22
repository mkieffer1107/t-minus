import { useMemo, useState } from "react";
import { C, Figure, M, Plot, Readout, Slider } from "../lib";

/**
 * NPN output characteristics with a resistive load line.
 *
 *   V_in ── R_B ── base;  V_CC ── R_C ── collector;  emitter to ground.
 *
 * The transistor is the same Ebers–Moll model the circuit-lab simulator uses
 * (I_s = 10 fA, β_F = 100, β_R = 1), so the numbers here match the npn-switch preset.
 * The operating point is where the I_C(V_CE) curve for the actual base current
 * crosses the load line I_C = (V_CC − V_CE)/R_C.
 */

const IS = 1e-14;
const VT = 0.025852;
const BF = 100;
const BR = 1;

/** Collector and base currents for given junction voltages (NPN sense). */
function em(vbe: number, vce: number): { ic: number; ib: number } {
  const ef = Math.exp(Math.min(vbe / VT, 200));
  const er = Math.exp(Math.min((vbe - vce) / VT, 200));
  const If = IS * (ef - 1);
  const Ir = IS * (er - 1);
  return { ic: If - Ir * (1 + 1 / BR), ib: If / BF + Ir / BR };
}

/** Collector current at a fixed base current (the textbook output curve). */
function icAtIb(ib: number, vce: number): number {
  const a = Math.exp(-vce / VT);
  const X = (ib + IS / BF + IS / BR) / (1 / BF + a / BR);
  return X - IS - (X * a - IS) * (1 + 1 / BR);
}

function bisect(f: (x: number) => number, lo: number, hi: number, n = 70): number {
  let flo = f(lo);
  for (let k = 0; k < n; k++) {
    const mid = 0.5 * (lo + hi);
    const fm = f(mid);
    if (fm === 0) return mid;
    if (fm < 0 === flo < 0) {
      lo = mid;
      flo = fm;
    } else hi = mid;
  }
  return 0.5 * (lo + hi);
}

/** Operating point of the switch: solve the base loop inside the collector loop. */
function operatingPoint(vin: number, rb: number, rc: number, vcc: number) {
  const vbeAt = (vce: number) =>
    vin <= 0 ? 0 : bisect((vbe) => em(vbe, vce).ib - (vin - vbe) / rb, 0, Math.min(vin, 1.2));
  const g = (vce: number) => em(vbeAt(vce), vce).ic - (vcc - vce) / rc;
  const vce = g(vcc) <= 0 ? vcc : bisect(g, 0, vcc);
  const vbe = vbeAt(vce);
  const { ic, ib } = em(vbe, vce);
  return { vce, vbe, ic: Math.max(ic, 0), ib: Math.max(ib, 0) };
}

// The prefix changes where three figures round up to 1000: 999.8 Ω is "1.00 kΩ", not "1.00e+3 Ω".
const fmtA = (a: number) =>
  a >= 0.9995e-3 ? `${(a * 1e3).toPrecision(3)} mA` : a >= 0.9995e-6 ? `${(a * 1e6).toPrecision(3)} µA` : a >= 1e-9 ? `${(a * 1e9).toPrecision(3)} nA` : "≈ 0";
const fmtOhm = (r: number) => (r >= 0.9995e6 ? `${(r / 1e6).toPrecision(3)} MΩ` : r >= 999.5 ? `${(r / 1e3).toPrecision(3)} kΩ` : `${r.toPrecision(3)} Ω`);

export default function BjtLoadLine({ vcc = 5 }: { vcc?: number }) {
  const [vin, setVin] = useState(1.5);
  const [rb, setRb] = useState(47e3);
  const [rc, setRc] = useState(470);

  const op = useMemo(() => operatingPoint(vin, rb, rc, vcc), [vin, rb, rc, vcc]);
  const imax = vcc / rc; // A
  const ymax = 1.25 * imax * 1e3; // mA

  const curves = useMemo(() => {
    const fam = [0.2, 0.4, 0.6, 0.8, 1.0].map((k) => (k * imax) / BF);
    const curve = (ib: number) => {
      const pts: [number, number][] = [];
      // Closely spaced near zero, where a hard-driven curve climbs through the whole plot within a few hundredths
      // of a volt, and carried on past the top: it has to reach the dot in saturation too.
      for (let j = 0; j <= 240; j++) {
        const v = vcc * 1.05 * (j / 240) ** 2;
        const y = Math.max(0, icAtIb(ib, v) * 1e3);
        pts.push([v, y]);
        if (y > ymax) break;
      }
      return pts;
    };
    return { fam: fam.map((ib) => ({ ib, pts: curve(ib) })), live: curve(op.ib) };
  }, [imax, ymax, vcc, op.ib]);

  const cutoff = op.ib < 1e-7 || op.ic < 0.01 * imax;
  const saturated = !cutoff && op.ic < 0.9 * BF * op.ib;
  const region = cutoff ? "cutoff" : saturated ? "saturation" : "active";
  const p = op.ic * op.vce;
  const pmax = (vcc * vcc) / (4 * rc);

  return (
    <Figure
      title="The load line: from cutoff to saturation"
      caption={
        <>
          Gray curves: <M>{"I_C"}</M> against <M>{"V_{CE}"}</M> at fixed base currents. Dashed line: every
          (<M>{"V_{CE}"}</M>, <M>{"I_C"}</M>) the resistor <M>{"R_C"}</M> allows. The transistor must sit where the two meet. Raise <M>{"V_{in}"}</M> or lower <M>{"R_B"}</M> and slide the dot from
          cutoff, through the active region, into saturation; watch the power in the transistor rise and then fall again.
        </>
      }
      readouts={
        <>
          <Readout label={<M>{"I_B"}</M>} value={fmtA(op.ib)} />
          <Readout label={<M>{"I_C"}</M>} value={fmtA(op.ic)} tone="accent" />
          <Readout label={<M>{"V_{CE}"}</M>} value={op.vce} unit="V" sig={3} tone={saturated ? "good" : "default"} />
          <Readout
            label="Power in Q"
            value={p < 1e-9 ? "≈ 0" : p * 1e3}
            unit={p < 1e-9 ? undefined : "mW"}
            sig={3}
            tone={p > 0.5 * pmax ? "warn" : "default"}
          />
        </>
      }
      controls={
        <>
          <Slider label={<M>{"V_{in}"}</M>} value={vin} onChange={setVin} min={0} max={vcc} step={0.05} unit="V" />
          <Slider label={<M>{"R_B"}</M>} value={rb} onChange={setRb} min={1e3} max={1e6} log format={fmtOhm} />
          <Slider label={<M>{"R_C"}</M>} value={rc} onChange={setRc} min={100} max={4.7e3} log format={fmtOhm} />
        </>
      }
    >
      <Plot
        x={{ label: "collector–emitter voltage VCE (V)", domain: [0, vcc * 1.05] }}
        y={{ label: "collector current IC (mA)", domain: [0, ymax] }}
        series={[
          ...curves.fam.map((c) => ({ points: c.pts, color: C.faint, width: 1 })),
          {
            // At the curves' own voltages, though two points would draw it: the box under the pointer reads the nearest point.
            points: [...curves.fam[0]!.pts.filter(([v]) => v < vcc).map(([v]) => [v, (1e3 * (vcc - v)) / rc]), [vcc, 0]] as [number, number][],
            color: C.accent2,
            dashed: true,
            label: "load line",
          },
          { points: curves.live, color: C.accent, width: 2, label: "at your base current" },
        ]}
        lines={[{ x: vcc / 2, label: "most heat", dashed: true, color: C.warn }]}
        markers={[{ x: op.vce, y: op.ic * 1e3, color: saturated ? C.good : cutoff ? C.muted : C.warn }]}
        overlay={({ sx, sy, plot }) => {
          // The region's name goes up and to the right of the dot, the one side with neither the load line nor the dot's own curve.
          // Near the right-hand edge it is pushed back inside, and up by as much as the load line climbs over that distance.
          const X = sx(op.vce);
          const x = Math.min(X + 10, plot.x + plot.w - 6.2 * region.length);
          const slope = (sy(0) - sy(imax * 1e3)) / (sx(vcc) - sx(0));
          return (
            <text x={x} y={sy(op.ic * 1e3) - 9 - slope * Math.max(0, X - x)} className="w-marker-label">
              {region}
            </text>
          );
        }}
      />
    </Figure>
  );
}
