import { useMemo, useState } from "react";
import { Figure, M, Plot, Readout, Slider, formatNumber, logspace } from "../lib";

const LOG2E = 1 / Math.LN2;

/**
 * Shannon-Hartley capacity C = B log2(1 + P/(N0 B)) against bandwidth, for a fixed received P/N0.
 * Left of B = P/N0 the link has SNR > 1 (bandwidth-limited); right of it SNR < 1 (power-limited).
 */
export default function CapacityRegimes({ cn0: cn00 = 60, b: b0 = 1e6 }: { cn0?: number; b?: number }) {
  const [cn0dB, setCn0] = useState(Math.min(90, Math.max(30, cn00)));
  const [bw, setBw] = useState(Math.min(1e10, Math.max(1e3, b0)));
  const pn0 = Math.pow(10, cn0dB / 10); // Hz
  const cap = (b: number) => b * Math.log2(1 + pn0 / b);
  const cInf = LOG2E * pn0;

  const curve = useMemo(() => logspace(1e3, 1e10, 160).map((b) => [b, b * Math.log2(1 + pn0 / b)] as [number, number]), [pn0]);
  const c = cap(bw);
  const snr = pn0 / bw;
  const snrDb = 10 * Math.log10(snr);
  const eta = c / bw;
  const ebn0 = (Math.pow(2, eta) - 1) / eta;

  return (
    <Figure
      title="Capacity against bandwidth"
      caption={<>Fix the received power-to-noise-density ratio <M>{"P/N_0"}</M> and open up the bandwidth. Capacity climbs steeply while SNR is above 1, then flattens onto the dashed ceiling <M>{"1.443\\,P/N_0"}</M>. Raise <M>{"P/N_0"}</M> and the whole curve lifts, at any bandwidth.</>}
      readouts={
        <>
          <Readout label="Capacity" value={c} unit="bit/s" sig={3} tone="accent" />
          <Readout label="SNR" value={formatNumber(snrDb, ".1f")} unit="dB" />
          <Readout label="Share of the ceiling" value={(100 * c) / cInf} unit="%" sig={3} />
          <Readout label={<>Minimum <M>{"E_b/N_0"}</M></>} value={formatNumber(10 * Math.log10(ebn0), ".2f")} unit="dB" />
        </>
      }
      controls={
        <>
          <Slider label={<M>{"P/N_0"}</M>} value={cn0dB} onChange={setCn0} min={30} max={90} step={1} unit="dB-Hz" />
          <Slider label="Bandwidth B" value={bw} onChange={setBw} min={1e3} max={1e10} log unit="Hz" />
        </>
      }
    >
      <Plot
        x={{ label: "Bandwidth B (Hz)", log: true, domain: [1e3, 1e10] }}
        // Room above the highest ceiling (1.4 × 10⁹ at 90 dB-Hz) for the names of the bands, on two lines on a phone.
        y={{ label: "Capacity (bit/s)", log: true, domain: [500, 1e11] }}
        series={[{ points: curve, color: 1, label: "C = B log₂(1+SNR)" }]}
        lines={[{ y: cInf, dashed: true, color: 4, label: "1.443 P/N₀" }]}
        bands={[
          { x0: 1e3, x1: pn0, color: 3, label: "bandwidth-limited (SNR > 1)" },
          { x0: pn0, x1: 1e10, color: 5, label: "power-limited (SNR < 1)" },
        ]}
        markers={[{ x: bw, y: c }]}
        height={290}
        hover={false}
      />
    </Figure>
  );
}
