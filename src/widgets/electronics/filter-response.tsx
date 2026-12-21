import { useMemo, useState } from "react";
import { C, Figure, M, Plot, Readout, Segmented, Slider, formatNumber, logspace } from "../lib";

/**
 * Frequency response of a first-order RC filter.
 *   low-pass:  H = 1 / (1 + jωRC)        high-pass:  H = jωRC / (1 + jωRC)
 * Magnitude in dB and phase in degrees against log frequency, with the −3 dB corner
 * f_c = 1/(2πRC) marked, the straight-line asymptotes dashed, and a movable frequency marker.
 */

type Kind = "low" | "high";

const F_LO = 0.1;
const F_HI = 1e6;
const FREQS = logspace(F_LO, F_HI, 300);
const dB = (x: number) => 20 * Math.log10(Math.max(x, 1e-12));
const DB_FLOOR = -70; // bottom of the gain plot; the curves run out through it

function response(kind: Kind, f: number, fc: number): { mag: number; phase: number } {
  const x = f / fc; // ωRC
  const den = Math.sqrt(1 + x * x);
  if (kind === "low") return { mag: 1 / den, phase: (-Math.atan(x) * 180) / Math.PI };
  return { mag: x / den, phase: 90 - (Math.atan(x) * 180) / Math.PI };
}

/** A number with a true minus sign, and no "−0.0". */
function signed(v: number, digits: number, unit = ""): string {
  const t = Math.abs(v).toFixed(digits);
  return `${v < 0 && Number(t) !== 0 ? "−" : ""}${t}${unit}`;
}

function eng(v: number, unit: string): string {
  if (!Number.isFinite(v)) return "—";
  const a = Math.abs(v);
  const pre: [number, string][] = [
    [1e6, "M"],
    [1e3, "k"],
    [1, ""],
    [1e-3, "m"],
    [1e-6, "µ"],
    [1e-9, "n"],
  ];
  for (const [s, p] of pre) {
    if (a >= s * 0.9995) {
      const y = v / s;
      return `${y >= 100 ? y.toFixed(0) : y >= 10 ? y.toFixed(1) : y.toFixed(2)} ${p}${unit}`;
    }
  }
  return `${(v / 1e-9).toFixed(2)} n${unit}`;
}

export default function FilterResponse({
  kind: kind0 = "low",
  r: r0 = 1600,
  c: c0 = 100e-9,
  f: f0 = 300,
}: {
  kind?: Kind;
  r?: number;
  c?: number;
  f?: number;
}) {
  const [kind, setKind] = useState<Kind>(kind0 === "high" ? "high" : "low");
  const [r, setR] = useState(Math.min(100e3, Math.max(100, r0)));
  const [c, setC] = useState(Math.min(10e-6, Math.max(10e-9, c0)));
  const [f, setF] = useState(Math.min(F_HI, Math.max(F_LO, f0)));

  const fc = 1 / (2 * Math.PI * r * c);
  const { mag, phase } = useMemo(() => {
    const m: [number, number][] = [];
    const p: [number, number][] = [];
    for (const fr of FREQS) {
      const h = response(kind, fr, fc);
      m.push([fr, dB(h.mag)]);
      p.push([fr, h.phase]);
    }
    return { mag: m, phase: p };
  }, [kind, fc]);

  // Straight-line (asymptotic) approximation: flat at 0 dB on the pass side, ±20 dB/decade on the stop side.
  const asym = useMemo(() => {
    const pts: [number, number][] = [];
    for (const fr of [...FREQS.filter((x) => x < fc), fc, ...FREQS.filter((x) => x > fc)]) {
      const decades = Math.log10(fr / fc);
      const y = kind === "low" ? (fr <= fc ? 0 : -20 * decades) : fr >= fc ? 0 : 20 * decades;
      pts.push([fr, y]);
    }
    return pts;
  }, [kind, fc]);

  const here = response(kind, f, fc);
  const fcOnAxis = fc > F_LO && fc < F_HI;
  // Within ~0.7 decade of the corner the two marker labels would collide; the read-outs carry the numbers.
  const nearCorner = fcOnAxis && Math.abs(Math.log10(f / fc)) < 0.7;
  // Room above the flat parts of the curves for a marker's label.
  const phaseDomain: [number, number] = kind === "low" ? [-95, 24] : [-5, 114];
  const phaseAtFc = kind === "low" ? -45 : 45;

  return (
    <Figure
      title="Frequency response of an RC filter"
      caption={
        <>
          Move the <strong>frequency marker</strong> across the corner and watch the read-outs: at <M>{"f_c"}</M> the gain
          is −3 dB (×0.707) and the phase is exactly halfway. A decade past the corner the gain has fallen by 20 dB (×0.1)
          and keeps falling at that rate. Change <strong>R</strong> or <strong>C</strong>: the whole curve slides sideways
          without changing shape, because only the product <M>{"RC"}</M> matters. Then flip to high-pass.
        </>
      }
      readouts={
        <>
          <Readout label={<>Corner <M>{"f_c = 1/2\\pi RC"}</M></>} value={eng(fc, "Hz")} tone="accent" />
          <Readout label={<>Gain at <M>{"f"}</M></>} value={signed(dB(here.mag), 1, " dB")} />
          <Readout label={<>Amplitude ratio <M>{"|H|"}</M></>} value={formatNumber(here.mag, "3")} />
          <Readout label={<>Phase at <M>{"f"}</M></>} value={`${Number(Math.abs(here.phase).toFixed(1)) !== 0 && here.phase > 0 ? "+" : ""}${signed(here.phase, 1, "°")}`} />
        </>
      }
      controls={
        <>
          <Segmented
            label="Filter"
            value={kind}
            onChange={setKind}
            options={[
              { value: "low", label: "Low-pass" },
              { value: "high", label: "High-pass" },
            ]}
          />
          <Slider label="R" value={r} onChange={setR} min={100} max={100e3} log format={(v) => eng(v, "Ω")} />
          <Slider label="C" value={c} onChange={setC} min={10e-9} max={10e-6} log format={(v) => eng(v, "F")} />
          <Slider label={<>Frequency marker <M>{"f"}</M></>} value={f} onChange={setF} min={F_LO} max={F_HI} log format={(v) => eng(v, "Hz")} />
        </>
      }
    >
      <Plot
        height={210}
        x={{ domain: [F_LO, F_HI], log: true }}
        y={{ label: "gain |H| (dB)", domain: [DB_FLOOR, 14], ticks: 5 }}
        series={[
          { points: asym, color: C.muted, dashed: true, width: 1.4, label: "straight-line approximation" },
          { points: mag, color: 1, label: kind === "low" ? "low-pass" : "high-pass" },
        ]}
        lines={[
          { y: -3, color: C.faint, dashed: true, label: "−3 dB", labelAt: kind === "high" ? "start" : "end" },
          { x: f, color: C.accent2, dashed: true },
        ]}
        markers={[
          ...(fcOnAxis ? [{ x: fc, y: -3.01, label: "corner", color: C.accent }] : []),
          // Below the plot the marker waits at the edge, and its label says which way the curve went.
          { x: f, y: Math.max(DB_FLOOR, dB(here.mag)), label: nearCorner ? undefined : signed(dB(here.mag), 1, dB(here.mag) < DB_FLOOR ? " dB ↓" : " dB"), color: C.accent2 },
        ]}
        legend={false}
      />
      <Plot
        height={170}
        x={{ label: "frequency f (Hz)", domain: [F_LO, F_HI], log: true }}
        y={{ label: "phase (°)", domain: phaseDomain, ticks: 5 }}
        series={[{ points: phase, color: 1 }]}
        lines={[{ x: f, color: C.accent2, dashed: true }]}
        markers={[
          ...(fcOnAxis ? [{ x: fc, y: phaseAtFc, label: `${phaseAtFc > 0 ? "+" : "−"}45°`, color: C.accent }] : []),
          { x: f, y: here.phase, label: nearCorner ? undefined : `${Math.round(here.phase) > 0 ? "+" : Math.round(here.phase) < 0 ? "−" : ""}${Math.abs(Math.round(here.phase))}°`, color: C.accent2 },
        ]}
        legend={false}
      />
    </Figure>
  );
}
