import { useMemo, useState } from "react";
import { Figure, M, Plot, Readout, Segmented, Slider } from "../lib";

const VREF = 3.3;
const T_WINDOW = 1; // seconds shown
const BITS = [2, 3, 4, 6, 8, 12] as const;

/**
 * An ADC sampling a sine: adjustable sample rate and bit depth. Shows the true signal, the sample instants,
 * and what the microcontroller actually gets — quantised codes held until the next sample.
 */
export default function AdcSampler({ freq: f0 = 3, rate: fs0 = 40, bits: n0 = 4 }: { freq?: number; rate?: number; bits?: number }) {
  const [f, setF] = useState(Math.min(60, Math.max(0.5, f0)));
  const [fs, setFs] = useState(Math.min(200, Math.max(4, fs0)));
  const [n, setN] = useState<number>((BITS as readonly number[]).includes(n0) ? n0 : 4);

  const amp = 1.5;
  const mid = VREF / 2;
  const sig = (t: number) => mid + amp * Math.sin(2 * Math.PI * f * t);
  const levels = 2 ** n;
  const lsb = VREF / levels;
  const quant = (v: number) => {
    // The nudge keeps a steady input that sits exactly on a step (1.65 V) from flickering between two codes on rounding noise.
    const code = Math.min(levels - 1, Math.max(0, Math.floor(v / lsb + 1e-9)));
    return { code, v: (code + 0.5) * lsb };
  };

  const { truth, samples, held, maxErr } = useMemo(() => {
    const truth: [number, number][] = [];
    const N = 2400; // 40 points a cycle at 60 Hz; far fewer and the drawn sine shows an alias of its own
    for (let i = 0; i <= N; i++) {
      const t = (i / N) * T_WINDOW;
      truth.push([t, sig(t)]);
    }
    const samples: [number, number][] = [];
    const held: [number, number][] = [];
    let maxErr = 0;
    const count = Math.min(2000, Math.floor(T_WINDOW * fs + 1e-9));
    for (let k = 0; k <= count; k++) {
      const t = k / fs;
      if (t > T_WINDOW + 1e-9) break;
      const v = sig(t);
      const q = quant(v);
      maxErr = Math.max(maxErr, Math.abs(q.v - v));
      samples.push([t, q.v]);
      const t1 = Math.min(T_WINDOW, (k + 1) / fs);
      // Each step ends a hair before the next begins, so that the box under the pointer, which reads the nearest point, never gives the step before.
      held.push([t, q.v], [t1 - 1e-9, q.v]);
    }
    return { truth, samples, held, maxErr };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [f, fs, n]);

  const nyq = fs / 2;
  const fFold = f - Math.round(f / fs) * fs; // signed: a negative value is the same alias with its phase flipped
  const alias = Math.abs(fFold);
  const aliased = f >= nyq; // at exactly half the rate the samples already fit more than one sine
  // The slower sine that passes through every sample: what the samples "look like" once aliased.
  const aliasCurve = useMemo(() => {
    if (!aliased) return [];
    const pts: [number, number][] = [];
    for (let i = 0; i <= 2400; i++) {
      const t = (i / 2400) * T_WINDOW;
      pts.push([t, mid + amp * Math.sin(2 * Math.PI * fFold * t)]);
    }
    return pts;
  }, [aliased, fFold, mid]);

  return (
    <Figure
      title="What the ADC sees"
      caption={
        <>
          A sine on a 0–3.3 V input, sampled and converted. Lower the bit depth and the held output (the staircase) snaps to coarse
          levels, each one LSB tall. Then raise the signal frequency past half the sample rate: the samples trace out a slower, false sine
          (an alias), and nothing after the ADC can tell it from a real one.
        </>
      }
      readouts={
        <>
          <Readout label="LSB" value={lsb * 1000} unit="mV" sig={3} />
          <Readout label="Worst error" value={maxErr * 1000} unit="mV" sig={3} />
          <Readout label={<M>{"f_s/2"}</M>} value={nyq} unit="Hz" sig={3} />
          <Readout label="Apparent frequency" value={alias} unit="Hz" sig={3} tone={aliased ? "bad" : "good"} />
        </>
      }
      controls={
        <>
          <Slider label="Signal frequency" value={f} onChange={setF} min={0.5} max={60} step={0.5} unit="Hz" />
          <Slider label={<>Sample rate <M>{"f_s"}</M></>} value={fs} onChange={setFs} min={4} max={200} log unit="Hz" format={(v) => v.toFixed(v < 10 ? 1 : 0)} />
          <Segmented label="Bits" value={n} onChange={setN} options={BITS.map((b) => ({ value: b, label: String(b) }))} />
        </>
      }
    >
      <Plot
        x={{ label: "Time (s)", domain: [0, T_WINDOW] }}
        y={{ label: "Voltage (V)", domain: [0, VREF] }}
        height={300}
        series={[
          { points: truth, label: "Input signal", color: 3, width: 1.5 },
          { points: held, label: "ADC output (held)", color: 1, width: 2.2 },
          { points: samples, label: "Samples", color: 1, scatter: true },
          ...(aliased ? [{ points: aliasCurve, label: "Alias the samples trace", color: 2, dashed: true, width: 2 }] : []),
        ]}
        legend
      />
    </Figure>
  );
}
