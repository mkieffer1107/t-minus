import { useMemo, useState } from "react";
import { Button, Figure, M, Plot, Readout, Slider, logspace } from "../lib";
import { fx, gaussianSamples, meanStd } from "./_mathb-util";

/** Noisy samples of a constant, and why averaging N of them cuts the scatter by √N. */

const TRUE = 5;
const NMAX = 200;
const POOL = 128 * 60;
const NS = [1, 2, 4, 8, 16, 32, 64, 128];

export default function NoiseAveraging({ sigma: s0 = 1.5 }: { sigma?: number }) {
  const [sigma, setSigma] = useState(s0);
  const [n, setN] = useState(25);
  const [seed, setSeed] = useState(7);

  const z = useMemo(() => gaussianSamples(NMAX, seed), [seed]);
  const pool = useMemo(() => gaussianSamples(POOL, seed + 1000), [seed]);

  const nn = Math.max(1, Math.min(NMAX, Math.round(n)));
  const samples = z.map((v, i) => [i + 1, TRUE + sigma * v] as [number, number]);
  const win = samples.slice(0, nn);
  const mean = meanStd(win.map((p) => p[1])).mean;
  const pred = sigma / Math.sqrt(nn);

  const emp = useMemo(
    () =>
      NS.map((k) => {
        const blocks = Math.floor(POOL / k);
        const means: number[] = [];
        for (let b = 0; b < blocks; b++) {
          let s = 0;
          for (let i = 0; i < k; i++) s += pool[b * k + i]!;
          means.push(s / k);
        }
        return [k, meanStd(means).std] as [number, number]; // in units of σ
      }),
    [pool],
  );

  return (
    <Figure
      title="Averaging noisy samples"
      caption={
        <>
          Each dot is one noisy reading of a constant true value (5). The shaded band is the window being averaged, <M>{"\\pm\\sigma/\\sqrt N"}</M> around the
          true value. Raise <M>{"N"}</M> and the average settles; press the button for new noise. Below: the scatter of many such averages, in units
          of <M>{"\\sigma"}</M>, falls along <M>{"1/\\sqrt N"}</M>.
        </>
      }
      readouts={
        <>
          <Readout label="Average of the first N" value={fx(mean, 3)} tone="accent" />
          <Readout label="Predicted scatter σ/√N" value={fx(pred, 3)} />
          <Readout label="Actual error of this average" value={fx(Math.abs(mean - TRUE), 3)} tone={Math.abs(mean - TRUE) <= 2 * pred ? "good" : "warn"} />
        </>
      }
      controls={
        <>
          <Slider label={<>Sensor noise <M>{"\\sigma"}</M></>} value={sigma} onChange={setSigma} min={0.3} max={3} step={0.1} format={(v) => fx(v, 1)} />
          <Slider label={<>Samples averaged <M>{"N"}</M></>} value={nn} onChange={setN} min={1} max={NMAX} step={1} format={(v) => String(Math.round(v))} />
          <Button onClick={() => setSeed((s) => s + 1)}>New noise</Button>
        </>
      }
    >
      <Plot
        height={210}
        x={{ label: "sample number", domain: [0, NMAX] }}
        y={{ label: "reading", domain: [-5, 15] }}
        series={[
          { points: samples, scatter: true, color: 3 },
          { points: win, scatter: true, color: 1 },
          // The average, drawn only across the window it averages; its label sits at the window's end, clear of the true-value label.
          { points: [[0, mean], [nn, mean]], color: 2, width: 2.5 },
        ]}
        bands={[{ x0: 0, x1: nn, y0: TRUE - pred, y1: TRUE + pred, color: 2 }]}
        lines={[{ y: TRUE, label: "true value", dashed: true, color: 4 }]}
        markers={[{ x: nn, y: mean, label: nn < 160 ? "average" : undefined, color: 2 }]}
      />
      <Plot
        height={190}
        x={{ label: "samples averaged N", log: true, domain: [1, NMAX] }}
        y={{ label: "scatter ÷ σ", log: true, domain: [0.05, 1.5] }}
        series={[
          { points: logspace(1, NMAX, 40).map((k) => [k, 1 / Math.sqrt(k)] as [number, number]), color: 4, dashed: true, label: "1/√N" },
          { points: emp, color: 1, scatter: true, label: "simulated" },
        ]}
        markers={[{ x: nn, y: 1 / Math.sqrt(nn), label: `N = ${nn}` }]}
        legend
      />
    </Figure>
  );
}
