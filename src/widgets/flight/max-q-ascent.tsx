import { useMemo, useState } from "react";
import { C, Figure, G0, M, Plot, Readout, Segmented, Slider } from "../lib";
import { RHO0, stdAir } from "./_atmo";

/** Density scale height that fits the lowest ~15 km of the standard atmosphere. */
const H = 8500;
const ISP = 300;
const T_END = 140;
const DT = 0.1;
/** The throttle bucket is flown between these altitudes. */
const BUCKET = [4000, 15000] as const;
/** Fraction of liftoff mass left at engine cutoff. */
const BURNOUT = 0.25;

type Mode = "constant" | "rocket";

interface Run {
  q: [number, number][];
  rho: [number, number][];
  v2: [number, number][];
  peak: { q: number; t: number; h: number; v: number };
  bucket: [number, number] | null;
  /** When the propellant is gone, or null if the engines still run at the end of the plot. */
  cutoff: number | null;
}

/** Straight-up ascent through an exponential atmosphere, no drag. */
function ascend(mode: Mode, tw: number, throttle: number): Run {
  const a0 = (tw - 1) * G0;
  const tau = (ISP * G0) / (tw * G0); // m0 / mdot
  let h = 0;
  let v = 0;
  let m = 1;
  const q: [number, number][] = [];
  const rho: [number, number][] = [];
  const speed2: [number, number][] = [];
  let peak = { q: 0, t: 0, h: 0, v: 0 };
  let t1 = -1;
  let t2 = -1;
  let cutoff: number | null = null;
  for (let i = 0; i <= T_END / DT; i++) {
    const t = i * DT;
    const dens = RHO0 * Math.exp(-h / H);
    const qq = 0.5 * dens * v * v;
    if (qq > peak.q) peak = { q: qq, t, h, v };
    if (i % 5 === 0) {
      q.push([t, qq / 1000]);
      rho.push([t, dens / RHO0]);
      speed2.push([t, v * v]);
    }
    const inBucket = mode === "rocket" && throttle < 0.999 && h >= BUCKET[0] && h <= BUCKET[1];
    if (inBucket && t1 < 0) t1 = t;
    if (inBucket) t2 = t;
    const thr = m > BURNOUT ? (inBucket ? throttle : 1) : 0;
    if (thr === 0 && cutoff === null) cutoff = t;
    const a = mode === "constant" ? a0 : (thr * tw * G0) / m - G0;
    v += a * DT;
    h = Math.max(0, h + v * DT);
    if (mode === "rocket") m -= (thr * DT) / tau;
  }
  const vmax = Math.max(1, ...speed2.map((p) => p[1]));
  return { q, rho, v2: speed2.map(([t, s]) => [t, s / vmax]), peak, bucket: t1 >= 0 ? [t1, t2] : null, cutoff };
}

/**
 * Why dynamic pressure peaks: rising v² times falling density.
 * The toy (constant acceleration) peaks exactly one scale height up; a real rocket peaks a little higher.
 */
export default function MaxQAscent({ tw: tw0 = 1.4 }: { tw?: number }) {
  const [mode, setMode] = useState<Mode>("constant");
  const [tw, setTw] = useState(tw0);
  const [throttle, setThrottle] = useState(100);

  const run = useMemo(() => ascend(mode, tw, throttle / 100), [mode, tw, throttle]);
  const full = useMemo(() => (run.bucket ? ascend(mode, tw, 1) : null), [run.bucket, mode, tw]);
  const mach = run.peak.v / stdAir(run.peak.h).a;
  const bucketOn = run.bucket !== null;

  return (
    <Figure
      title="Why dynamic pressure peaks"
      caption={
        <>
          The rocket climbs straight up through an exponential atmosphere (<M>{"H = 8.5\\,\\text{km}"}</M>). With{" "}
          <strong>constant acceleration</strong>, change the thrust-to-weight ratio and watch the altitude of Max-Q: it does not move.
          Switch to a <strong>real rocket</strong>, whose acceleration grows as it burns propellant, and the peak comes higher and
          harder. Then throttle down between 4 and 15 km and see how much of the peak a small thrust cut removes.
        </>
      }
      readouts={
        <>
          <Readout label="Max-Q" value={run.peak.q / 1000} unit="kPa" sig={3} tone="accent" />
          <Readout label="Time" value={`T+${run.peak.t.toFixed(0)}`} unit="s" />
          <Readout label="Altitude at Max-Q" value={(run.peak.h / 1000).toFixed(1)} unit="km" tone={mode === "constant" ? "good" : "default"} />
          <Readout label="Speed at Max-Q" value={`${run.peak.v.toFixed(0)} m/s · Mach ${mach.toFixed(1)}`} />
        </>
      }
      controls={
        <>
          <Segmented
            label="Model"
            value={mode}
            onChange={setMode}
            options={[
              { value: "constant", label: "Constant acceleration" },
              { value: "rocket", label: "Real rocket" },
            ]}
          />
          <Slider label="Liftoff thrust-to-weight" value={tw} onChange={setTw} min={1.15} max={2} step={0.05} format={(v) => v.toFixed(2)} />
          <Slider
            label={"Throttle from 4 to 15\u00a0km"}
            value={throttle}
            onChange={setThrottle}
            min={60}
            max={100}
            step={5}
            unit="%"
            format={(v) => v.toFixed(0)}
            disabled={mode === "constant"}
          />
        </>
      }
    >
      <Plot
        height={250}
        x={{ domain: [0, T_END] }}
        // The tallest peak (T/W 2.00) is 54 kPa: the space above it is for its label.
        y={{ label: "Dynamic pressure q (kPa)", domain: [0, 70] }}
        series={[
          { points: run.q, color: 1, fill: true, label: bucketOn ? "throttled from 4 to 15 km" : "dynamic pressure" },
          ...(full ? [{ points: full.q, color: C.faint, dashed: true, label: "full throttle" }] : []),
        ]}
        bands={run.bucket ? [{ x0: run.bucket[0], x1: run.bucket[1], color: 2, label: "throttled" }] : undefined}
        // Throttled, a label at the peak would cover the full-throttle curve just above it. The readout gives that peak,
        // so the label goes to the full-throttle one, which the reader needs beside it to see what was removed.
        markers={
          full
            ? [
                { x: full.peak.t, y: full.peak.q / 1000, color: C.faint, label: `${(full.peak.q / 1000).toFixed(1)} kPa at full throttle` },
                { x: run.peak.t, y: run.peak.q / 1000, color: 1 },
              ]
            : [{ x: run.peak.t, y: run.peak.q / 1000, color: 1, label: `Max-Q ${(run.peak.q / 1000).toFixed(1)} kPa` }]
        }
      />
      <Plot
        height={170}
        x={{ label: "Time since liftoff (s)", domain: [0, T_END] }}
        y={{ label: "Relative value", domain: [0, 1.25], ticks: 3 }}
        series={[
          { points: run.rho, color: 2, label: "air density (1 at sea level)" },
          { points: run.v2, color: 3, label: "speed squared (1 at its largest)" },
        ]}
        lines={[
          { x: run.peak.t, color: C.muted, label: "Max-Q" },
          ...(run.cutoff === null ? [] : [{ x: run.cutoff, color: C.muted, label: "engines off", labelAt: "start" as const }]),
        ]}
      />
    </Figure>
  );
}
