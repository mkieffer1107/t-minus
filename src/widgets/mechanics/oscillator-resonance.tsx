import { useMemo, useState } from "react";
import { Figure, M, Plot, Readout, Segmented, Slider, clamp, sample } from "../lib";

type Mode = "free" | "driven";

/**
 * Free decay from rest at a displacement of 1 (t in undamped periods), and the envelope e^(−ζωt)/√(1 − ζ²) it rings
 * inside while ζ < 1. Exported for its test.
 */
export function freeDecay(zeta: number): { x: (t: number) => number; env: (t: number) => number } {
  const wd = zeta < 1 ? Math.sqrt(1 - zeta * zeta) : 0;
  const w = 2 * Math.PI; // ωn = 2π per period
  const x = (t: number) => {
    if (zeta < 1) return Math.exp(-zeta * w * t) * (Math.cos(wd * w * t) + ((zeta / wd) * Math.sin(wd * w * t)));
    const s = Math.sqrt(zeta * zeta - 1);
    const s1 = w * (-zeta + s);
    const s2 = w * (-zeta - s);
    if (s < 1e-6) return (1 + w * t) * Math.exp(-w * t);
    return (s1 * Math.exp(s2 * t) - s2 * Math.exp(s1 * t)) / (s1 - s2);
  };
  // Released from rest, the motion is e^(−ζωt)·cos(ω_d t − φ)/√(1 − ζ²): that factor is what makes the envelope touch it.
  return { x, env: (t) => Math.exp(-zeta * w * t) / wd };
}

/**
 * A damped spring-mass system, two ways. Free: release it and watch the decay
 * (envelope e^{-ζωt}). Driven: sweep the forcing frequency and read off the
 * steady-state amplitude, in units of the static deflection F₀/k.
 */
export default function OscillatorResonance({ zeta: zeta0 = 0.1 }: { zeta?: number }) {
  const [mode, setMode] = useState<Mode>("driven");
  const [zeta, setZeta] = useState(clamp(zeta0, 0.02, 1.5));
  const [r, setR] = useState(1);

  const gain = (rr: number, z: number) => 1 / Math.sqrt((1 - rr * rr) ** 2 + (2 * z * rr) ** 2);
  const q = 1 / (2 * zeta);
  const peakR = zeta < Math.SQRT1_2 ? Math.sqrt(1 - 2 * zeta * zeta) : 0;
  const peakGain = zeta < Math.SQRT1_2 ? 1 / (2 * zeta * Math.sqrt(1 - zeta * zeta)) : 1;
  const phase = (Math.atan2(2 * zeta * r, 1 - r * r) * 180) / Math.PI; // 0 → 180°, response lags the drive

  const resp = useMemo(() => sample((x) => gain(x, zeta), 0.01, 3, 300), [zeta]);
  const ref = useMemo(() => sample((x) => gain(x, 0.5), 0.01, 3, 120), []);

  // Free decay in units of the undamped period (t in periods, x in units of x0).
  const wd = zeta < 1 ? Math.sqrt(1 - zeta * zeta) : 0;
  const free = useMemo(() => {
    const { x, env } = freeDecay(zeta);
    return { x: sample(x, 0, 8, 600), env: zeta < 1 ? sample(env, 0, 8, 200) : [], envN: zeta < 1 ? sample((t) => -env(t), 0, 8, 200) : [] };
  }, [zeta]);
  // Cycles of the ringing (each 2π/ωd long) for the envelope to drop to 10%: each one keeps e^(−2πζ/√(1−ζ²)) of the amplitude.
  const cycles10 = zeta < 1 ? (Math.log(10) * wd) / (2 * Math.PI * zeta) : Infinity;

  return (
    <Figure
      title="Damped and driven oscillator"
      caption={
        mode === "driven" ? (
          <>
            Sweep the <strong>drive frequency</strong> across the natural frequency (ratio 1). The response peaks sharply
            where they match, and the lighter the damping, the taller and narrower the peak. The dashed curve is a well-damped
            reference (<M>{"\\zeta = 0.5"}</M>).
          </>
        ) : (
          <>
            Release the mass from rest at a displacement of 1. With light damping it rings for many cycles inside a
            decaying envelope; near <M>{"\\zeta = 1"}</M> (critical damping) it returns without overshooting.
          </>
        )
      }
      readouts={
        mode === "driven" ? (
          <>
            <Readout label="Response at this drive" value={gain(r, zeta)} unit="× static" sig={3} tone="accent" />
            <Readout label="Peak response" value={peakGain} unit="× static" sig={3} />
            <Readout label={<M>{"Q = 1/2\\zeta"}</M>} value={q} sig={3} />
            <Readout label="Response lags drive by" value={phase} unit="°" sig={3} />
          </>
        ) : (
          <>
            <Readout label={<M>{"\\omega_d/\\omega_n"}</M>} value={zeta <= 1 ? wd : "none"} sig={3} />
            <Readout label="Cycles to fall to 10%" value={Number.isFinite(cycles10) ? cycles10 : "no oscillation"} sig={3} tone="accent" />
            <Readout label={<M>{"Q"}</M>} value={q} sig={3} />
          </>
        )
      }
      controls={
        <>
          <Segmented<Mode> value={mode} onChange={setMode} options={[{ value: "driven", label: "Driven" }, { value: "free", label: "Free decay" }]} />
          <Slider label={<M>{"\\zeta"}</M>} value={zeta} onChange={setZeta} min={0.02} max={1.5} step={0.01} log format={(v) => v.toFixed(2)} />
          {mode === "driven" && (
            <Slider label={<>Drive / natural frequency</>} value={r} onChange={setR} min={0.05} max={3} step={0.01} format={(v) => v.toFixed(2)} />
          )}
        </>
      }
    >
      {mode === "driven" ? (
        <Plot
          height={300}
          x={{ label: "Drive frequency ÷ natural frequency", domain: [0, 3] }}
          y={{ label: "Steady-state amplitude ÷ static deflection", domain: [0, Math.min(26, Math.max(4, Math.ceil(peakGain * 1.1)))] }}
          series={[{ points: ref, dashed: true, color: 6 }, { points: resp, color: 1 }]}
          markers={[{ x: r, y: Math.min(gain(r, zeta), 25.5), label: `${gain(r, zeta).toFixed(2)}×` }]}
          lines={[{ x: 1, dashed: true }]}
        />
      ) : (
        <Plot
          height={300}
          x={{ label: "Time (undamped periods)", domain: [0, 8] }}
          y={{ label: "Displacement ÷ initial displacement", domain: [-1.1, 1.1] }}
          series={[
            // e^(−ζωt) bounds the motion only while it oscillates; past critical damping the slow root decays more slowly.
            ...(zeta < 1
              ? [
                  { points: free.env, dashed: true, color: 6 },
                  { points: free.envN, dashed: true, color: 6 },
                ]
              : []),
            { points: free.x, color: 1 },
          ]}
        />
      )}
    </Figure>
  );
}
