import { useMemo, useState } from "react";
import { C, Figure, M, Plot, Readout, Slider, clamp, sample } from "../lib";
import { dampedFrequency, gain, overshoot, phaseLag, resonantPeak, stepResponse, stepSpecs } from "./_matha-second-order";

const R_MIN = 0.1;
const R_MAX = 10;

/**
 * One second-order system seen two ways: how big and how late its steady
 * sinusoidal response is at each forcing frequency (magnitude and phase), and
 * how it answers a sudden constant push (the step response). One slider, ζ,
 * moves both; the second slider chooses the forcing frequency.
 *
 * Time is measured in units of 1/ωₙ, so ωₙ = 1 throughout.
 */
export default function FrequencyAndStepResponse({ zeta: zeta0 = 0.2, ratio: ratio0 = 0.8 }: { zeta?: number; ratio?: number }) {
  const [zeta, setZeta] = useState(clamp(zeta0, 0.05, 1.5));
  const [r, setR] = useState(clamp(ratio0, R_MIN, R_MAX));

  const peak = resonantPeak(zeta);
  const g = gain(zeta, r);
  const phase = (phaseLag(zeta, r) * 180) / Math.PI;
  const mp = overshoot(zeta) * 100;

  const { mag, ph, step, specs, tMax } = useMemo(() => {
    const specs = stepSpecs(zeta, 1);
    // Long enough to show the response settling into the 2% band (the readout's settling time).
    const tEnd = clamp(Math.ceil((1.15 * specs.settle) / 5) * 5, 12, 90);
    return {
      mag: sample((x) => gain(zeta, x), R_MIN, R_MAX, 260, true),
      ph: sample((x) => (phaseLag(zeta, x) * 180) / Math.PI, R_MIN, R_MAX, 260, true),
      step: sample((t) => stepResponse(zeta, 1, t), 0, tEnd, 400),
      specs,
      tMax: tEnd,
    };
  }, [zeta]);

  const wd = dampedFrequency(zeta, 1);
  // The overshoot shrinks to nothing smoothly as ζ nears 1: more figures for a small one, and no name for a peak too low to see.
  const overshootText = mp === 0 ? "none" : mp >= 1 ? mp.toFixed(1) : mp >= 0.01 ? mp.toFixed(2) : "under 0.01";
  const stepPeak = specs.peak && wd > 0 && mp > 0.1 ? specs.peak : null;

  return (
    <Figure
      title="Frequency response and step response of a second-order system"
      caption={
        <>
          Lower <M>{"\\zeta"}</M> and watch two things happen together: the step response overshoots and rings for longer,
          and the magnitude curve grows a tall, narrow peak near <M>{"\\Omega = \\omega_n"}</M>. Raise it past 0.7 and the
          peak vanishes. Slide the forcing frequency <M>{"\\Omega/\\omega_n"}</M> through 1 to see the phase lag swing from 0°
          to 180°, passing exactly 90° at resonance whatever the damping.
        </>
      }
      readouts={
        <>
          <Readout label={<>Gain at this <M>{"\\Omega"}</M></>} value={g} sig={3} tone="accent" />
          <Readout label="Phase lag" value={phase} unit="°" sig={3} />
          <Readout label="Resonant peak" value={peak ? peak.gain.toFixed(2) : "none"} tone={peak ? "warn" : "good"} />
          <Readout label="Step overshoot" value={overshootText} unit={mp > 0 ? "%" : undefined} tone={mp > 20 ? "warn" : "default"} />
          <Readout label={<>Settling time (2%), in <M>{"1/\\omega_n"}</M></>} value={specs.settle.toFixed(1)} />
        </>
      }
      controls={
        <>
          <Slider label={<>Damping ratio <M>{"\\zeta"}</M></>} value={zeta} onChange={setZeta} min={0.05} max={1.5} step={0.01} format={(v) => v.toFixed(2)} />
          <Slider label={<>Forcing frequency <M>{"\\Omega/\\omega_n"}</M></>} value={r} onChange={setR} min={R_MIN} max={R_MAX} step={0.01} log format={(v) => v.toFixed(2)} />
        </>
      }
    >
      <div style={{ display: "flex", flexWrap: "wrap", gap: "6px 14px" }}>
        <div style={{ flex: "1 1 280px", minWidth: 240 }}>
          <Plot
            height={190}
            x={{ log: true, domain: [R_MIN, R_MAX] }}
            y={{ log: true, domain: [0.01, 30], label: "gain |X/U|" }}
            series={[{ points: mag, color: 1, width: 2.5 }]}
            lines={[{ x: 1, dashed: true, color: C.faint }, { y: 1, dashed: true, color: C.faint }, { x: r, color: C.accent2 }]}
            markers={[{ x: r, y: g, color: C.accent2 }]}
            hover={false}
          />
          <Plot
            height={170}
            x={{ log: true, domain: [R_MIN, R_MAX], label: "forcing frequency ÷ natural frequency, Ω/ωₙ" }}
            y={{ domain: [0, 180], label: "phase lag (°)", ticks: 4 }}
            series={[{ points: ph, color: 2, width: 2.5 }]}
            lines={[{ x: 1, dashed: true, color: C.faint }, { y: 90, dashed: true, color: C.faint }, { x: r, color: C.accent2 }]}
            markers={[{ x: r, y: phase, color: C.accent2 }]}
            hover={false}
          />
        </div>
        <div style={{ flex: "1 1 280px", minWidth: 240 }}>
          <Plot
            height={374}
            x={{ domain: [0, tMax], label: "time × ωₙ (radians of natural oscillation)" }}
            y={{ domain: [0, 2], label: "response to a unit step" }}
            series={[{ points: step, color: 1, width: 2.5 }]}
            bands={[{ y0: 0.98, y1: 1.02, color: C.good }]}
            lines={[{ y: 1, color: C.faint, dashed: true }]}
            markers={stepPeak ? [{ x: stepPeak.t, y: stepPeak.x, label: `peak ${stepPeak.x.toFixed(mp < 1 ? 3 : 2)}`, color: C.warn }] : []}
            overlay={({ sy, plot }) => (
              <text x={plot.x + plot.w - 6} y={sy(0.98) + 13} textAnchor="end" className="w-plot-note" fill={C.good}>±2%</text>
            )}
            hover={false}
          />
        </div>
      </div>
    </Figure>
  );
}
