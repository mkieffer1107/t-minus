import { useMemo, useState } from "react";
import { M, Figure, Plot, Readout, Segmented, Slider, linspace } from "../lib";
import { fx } from "./_mathb-util";

/**
 * Two views of the Fourier idea.
 *  1. Build a square wave (period 1 s, amplitude 1) from its odd harmonics: (4/π) Σ sin(2π k t)/k.
 *  2. A single rectangular pulse of width w: narrow in time means wide in frequency (|F(f)| = w |sinc(π f w)|,
 *     drawn divided by its value at f = 0 so only the width changes).
 */

type View = "build" | "pulse";

/** Spectrum axis: a little past 1/w at the narrowest pulse (20 Hz), so the 1/w marker and its label stay inside. */
const F_MAX = 24;

export default function FourierHarmonics({ terms: terms0 = 3 }: { terms?: number }) {
  const [view, setView] = useState<View>("build");
  const [n, setN] = useState(Math.max(1, Math.min(15, Math.round(terms0))));
  const [w, setW] = useState(0.25);

  const nn = Math.max(1, Math.min(15, Math.round(n)));
  const top = 2 * nn - 1;

  const build = useMemo(() => {
    const ts = linspace(-0.25, 1.75, 600);
    const f = (t: number) => {
      let s = 0;
      for (let i = 0; i < nn; i++) {
        const k = 2 * i + 1;
        s += Math.sin(2 * Math.PI * k * t) / k;
      }
      return (4 / Math.PI) * s;
    };
    const wave = ts.map((t) => [t, f(t)] as [number, number]);
    const square = ts.map((t) => [t, Math.sin(2 * Math.PI * t) >= 0 ? 1 : -1] as [number, number]);
    let peak = 0;
    for (const t of linspace(0.0005, 0.4995, 800)) peak = Math.max(peak, f(t));
    const stems = Array.from({ length: nn }, (_, i) => {
      const k = 2 * i + 1;
      return [[k, 0], [k, 4 / (Math.PI * k)]] as [number, number][];
    });
    const tops = stems.map((s) => s[1]!);
    return { wave, square, peak, stems, tops };
  }, [nn]);

  const pulse = useMemo(() => {
    const ts = linspace(-1.5, 1.5, 600);
    const x = ts.map((t) => [t, Math.abs(t) <= w / 2 ? 1 : 0] as [number, number]);
    const fs = linspace(0, F_MAX, 500);
    const spec = fs.map((f) => {
      const a = Math.PI * f * w;
      // Normalised to its value at f = 0 (which is w), so the change in *width* is what you see.
      return [f, a < 1e-9 ? 1 : Math.abs(Math.sin(a)) / a] as [number, number];
    });
    return { x, spec };
  }, [w]);

  return (
    <Figure
      title="Building waves from sinusoids"
      caption={
        view === "build" ? (
          <>
            Add harmonics one at a time and watch the sum square up. The overshoot near each edge does not shrink as you add terms; it only
            gets narrower. Below, each stem is one harmonic: height <M>{"4/(\\pi k)"}</M>.
          </>
        ) : (
          <>
            Squeeze the pulse and watch its spectrum spread. The first zero sits at <M>{"f = 1/w"}</M>, so the spectral width is about the
            reciprocal of the pulse width. You cannot make a signal short in time and narrow in frequency at once.
          </>
        )
      }
      readouts={
        view === "build" ? (
          <>
            <Readout label="Highest harmonic" value={top} />
            <Readout label="Peak of the sum" value={fx(build.peak, 3)} tone={build.peak > 1.05 ? "warn" : "good"} />
          </>
        ) : (
          <>
            <Readout label="Pulse width w" value={fx(w, 2)} unit="s" />
            <Readout label="First spectral null 1/w" value={fx(1 / w, 1)} unit="Hz" tone="accent" />
          </>
        )
      }
      controls={
        <>
          <Segmented<View>
            value={view}
            onChange={setView}
            options={[
              { value: "build", label: "Square wave from harmonics" },
              { value: "pulse", label: "Pulse width vs spectrum" },
            ]}
          />
          {view === "build" ? (
            <Slider label="Number of harmonics" value={nn} onChange={setN} min={1} max={15} step={1} format={(v) => String(Math.round(v))} />
          ) : (
            <Slider label="Pulse width w" value={w} onChange={setW} min={0.05} max={1} step={0.01} unit="s" format={(v) => fx(v, 2)} />
          )}
        </>
      }
    >
      {view === "build" ? (
        <>
          <Plot
            height={200}
            x={{ label: "time (periods)", domain: [-0.25, 1.75] }}
            y={{ domain: [-1.5, 1.5], ticks: 6 }}
            series={[
              { points: build.square, color: 3, dashed: true, width: 1.4, label: "square wave" },
              { points: build.wave, color: 1, width: 2.2, label: "sum of harmonics" },
            ]}
            legend
          />
          <Plot
            height={150}
            x={{ label: "harmonic k (frequency = k × fundamental)", domain: [0, 31], ticks: 8 }}
            y={{ label: "amplitude", domain: [0, 1.4], ticks: 4 }}
            hover={false}
            series={[
              ...build.stems.map((s) => ({ points: s, color: 2, width: 2.4 })),
              { points: build.stems.map((s) => s[1]!), color: 2, scatter: true },
            ]}
          />
        </>
      ) : (
        <>
          <Plot height={170} x={{ label: "time (s)", domain: [-1.5, 1.5] }} y={{ domain: [-0.2, 1.3], ticks: 4 }} series={[{ points: pulse.x, color: 1, fill: true }]} />
          <Plot
            height={206}
            x={{ label: "frequency (Hz)", domain: [0, F_MAX] }}
            y={{ label: "|spectrum| ÷ its value at 0 Hz", domain: [0, 1.05], ticks: 4 }}
            series={[{ points: pulse.spec, color: 2, fill: true }]}
            lines={[{ x: 1 / w, label: "1/w", dashed: true, color: 4 }]}
          />
        </>
      )}
    </Figure>
  );
}
