import { useMemo, useState } from "react";
import { C, Figure, M, Plot, Readout, Segmented, Slider } from "../lib";
import { sinc } from "./_comms1-math";

const FC = 10; // carrier, MHz

/**
 * A single rectangular pulse of width tau: time signal and magnitude spectrum, side by side.
 * Baseband mode shows |tau sinc(f tau)|; carrier mode multiplies by cos(2 pi fc t) and shifts it up.
 */
export default function PulseSpectrum({ tau: tau0 = 1, mode: mode0 = "baseband" }: { tau?: number; mode?: "baseband" | "carrier" }) {
  const [tau, setTau] = useState(Math.min(5, Math.max(0.2, tau0)));
  const [mode, setMode] = useState<"baseband" | "carrier">(mode0 === "carrier" ? "carrier" : "baseband");

  const timeSeries = useMemo(() => {
    const pts: [number, number][] = [];
    const t0 = -6, t1 = 6;
    const n = mode === "carrier" ? 2400 : 600;
    for (let i = 0; i <= n; i++) {
      const t = t0 + ((t1 - t0) * i) / n;
      const inside = Math.abs(t) <= tau / 2;
      const env = inside ? 1 : 0;
      const y = mode === "carrier" ? env * Math.cos(2 * Math.PI * FC * t) : env;
      pts.push([t, y]);
    }
    return pts;
  }, [tau, mode]);

  const specSeries = useMemo(() => {
    const pts: [number, number][] = [];
    const n = 500;
    for (let i = 0; i <= n; i++) {
      const f = (20 * i) / n;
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
      caption={<>Narrow the pulse and watch the spectrum spread: the first null sits at <M>{"1/\\tau"}</M>. Switch to carrier mode and the same spectrum is copied up to the carrier frequency, with the same width on each side.</>}
      readouts={
        <>
          <Readout label={<M>{"\\tau"}</M>} value={tau} unit="µs" sig={3} />
          <Readout label={mode === "carrier" ? "Null-to-null width" : "First-null bandwidth"} value={nullBw} unit="MHz" sig={3} tone="accent" />
          <Readout label={<M>{"B\\tau"}</M>} value={nullBw * tau} sig={2} />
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
      <Plot x={{ label: "Frequency (MHz)", domain: [0, 20] }} y={{ label: "Spectrum magnitude", domain: [0, 1.05] }} series={[{ points: specSeries, color: 2, fill: true }]}
        lines={
          mode === "carrier"
            ? [
                { x: FC, dashed: true, label: "carrier" },
                ...[FC - 1 / tau, FC + 1 / tau].filter((f) => f > 0 && f < 20).map((f) => ({ x: f, dashed: true, color: C.faint })),
              ]
            : 1 / tau < 20 ? [{ x: 1 / tau, dashed: true, label: "1/τ", color: C.faint }] : []
        }
        height={190}
        hover={false}
      />
    </Figure>
  );
}
