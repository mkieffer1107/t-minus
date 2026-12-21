import { useMemo, useState } from "react";
import { C, Figure, M, Plot, Readout, Segmented, Slider } from "../lib";
import { sinc } from "./_comms1-math";

const FC = 10; // carrier, MHz

/**
 * A single rectangular pulse of width tau: time signal and magnitude spectrum, side by side.
 * Baseband mode shows |sinc(f tau)|, the lesson's |X(f)| over tau; carrier mode multiplies the pulse by
 * cos(2 pi fc t) and shifts the spectrum up.
 */
export default function PulseSpectrum({ tau: tau0 = 1, mode: mode0 = "baseband" }: { tau?: number; mode?: "baseband" | "carrier" }) {
  const [tau, setTau] = useState(Math.min(5, Math.max(0.2, tau0)));
  const [mode, setMode] = useState<"baseband" | "carrier">(mode0 === "carrier" ? "carrier" : "baseband");

  const timeSeries = useMemo(() => {
    // Upright edges at exactly ±tau/2, and between them the carrier (20 points to a cycle) or a flat top.
    const n = mode === "carrier" ? Math.round(20 * FC * tau) : 1;
    const pts: [number, number][] = [[-6, 0], [-tau / 2, 0]];
    for (let i = 0; i <= n; i++) {
      const t = tau * (i / n - 0.5);
      pts.push([t, mode === "carrier" ? Math.cos(2 * Math.PI * FC * t) : 1]);
    }
    pts.push([tau / 2, 0], [6, 0]);
    return pts;
  }, [tau, mode]);

  const specSeries = useMemo(() => {
    const pts: [number, number][] = [];
    // Steps of 1/(k tau) with k even, about 1,200 of them: every null then falls on a sample (tau moves in steps
    // of 0.05, so 10 tau is a whole or a half number), and the curve is drawn going all the way down to zero.
    const k = 2 * Math.ceil(30 / tau);
    const n = Math.round(20 * k * tau);
    for (let i = 0; i <= n; i++) {
      const f = i / (k * tau);
      const base = Math.abs(sinc(f * tau));
      const y = mode === "carrier" ? 0.5 * Math.abs(sinc((f - FC) * tau) + sinc((f + FC) * tau)) : base;
      pts.push([f, y]);
    }
    return pts;
  }, [tau, mode]);

  const nullBw = mode === "carrier" ? 2 / tau : 1 / tau;
  return (
    <Figure
      title="Short pulse, wide spectrum"
      caption={<>Narrow the pulse and watch the spectrum spread: the first null sits at <M>{"1/\\tau"}</M>. Switch to carrier mode and the same spectrum is copied up to the carrier frequency, with the same width on each side. (The two sides are not perfectly alike, because the tail of a second copy, at −10 MHz, reaches this far. The shorter the pulse, the more it shows.)</>}
      readouts={
        <>
          <Readout label={<M>{"\\tau"}</M>} value={tau} unit="µs" sig={3} />
          <Readout label={mode === "carrier" ? "Null-to-null width" : "First-null bandwidth"} value={nullBw} unit="MHz" sig={3} tone="accent" />
          {/* 1/τ × τ, written out: in floating point it is not always exactly 1, and the read-out would flicker to "1.0". */}
          <Readout label={<M>{"B\\tau"}</M>} value={mode === "carrier" ? 2 : 1} />
        </>
      }
      controls={
        <>
          <Slider label={<M>{"\\tau"}</M>} value={tau} onChange={setTau} min={0.2} max={5} step={0.05} unit="µs" log />
          <Segmented value={mode} onChange={setMode} options={[{ value: "baseband", label: "Baseband" }, { value: "carrier", label: "On a 10 MHz carrier" }]} />
        </>
      }
    >
      <Plot x={{ label: "Time (µs)", domain: [-6, 6] }} y={{ label: "Amplitude", domain: [-1.2, 1.2] }} series={[{ points: timeSeries, color: 1, width: 1.4 }]} height={170} hover={false} />
      <Plot x={{ label: "Frequency (MHz)", domain: [0, 20] }} y={{ label: "Spectrum magnitude / τ", domain: [0, 1.05] }} series={[{ points: specSeries, color: 2, fill: true }]}
        lines={
          mode === "carrier"
            ? [{ x: FC, dashed: true, label: "carrier" }]
            : [{ x: 1 / tau, dashed: true, label: "1/τ", color: C.faint }]
        }
        // The nulls on either side of the carrier, drawn short so that they stay clear of its label.
        overlay={({ sx, sy }) =>
          mode === "carrier" &&
          [FC - 1 / tau, FC + 1 / tau].map((f) => (
            <line key={f} x1={sx(f)} x2={sx(f)} y1={sy(0)} y2={sy(0.7)} stroke={C.faint} strokeWidth={1.2} strokeDasharray="4 4" />
          ))
        }
        height={190}
        hover={false}
      />
    </Figure>
  );
}
