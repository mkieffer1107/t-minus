import { useMemo, useState } from "react";
import { C, Figure, M, Plot, Readout, Slider, Toggle } from "../lib";
import { fx, lagDelayLimit, series, simulateLoop, type Plant } from "./_ctrla-sim";

/**
 * A first-order plant  τ·ẏ + y = u + d  under proportional feedback  u(t) = Kp·(r − y(t − T)),
 * compared with the same plant run open loop (u = r, no measurement).
 * Time is measured in plant time constants, so τ = 1 and the plant gain is 1: the slider is the loop gain.
 */

const T_END = 12;
const T_DIST = 6;
const DIST = -0.3;

const PLANT: Plant = { f: (x, u) => [u - x[0]!], out: (x) => x[0]!, x0: [0] };

export default function FeedbackLoopDelay({ gain: gain0 = 4, delay: delay0 = 0, disturbance: dist0 = true }: { gain?: number; delay?: number; disturbance?: boolean }) {
  const [gain, setGain] = useState(gain0);
  const [delay, setDelay] = useState(delay0);
  const [disturb, setDisturb] = useState(dist0);

  const run = useMemo(
    () =>
      simulateLoop({
        plant: PLANT,
        kp: gain,
        delay,
        ref: () => 1,
        dist: (t) => (disturb && t >= T_DIST ? DIST : 0),
        tEnd: T_END,
        dt: 0.005,
        yBlow: 40,
      }),
    [gain, delay, disturb],
  );
  const closed = useMemo(() => series(run.t, run.y, 900), [run]);
  const open = useMemo(() => {
    const pts: [number, number][] = [];
    for (let i = 0; i <= 480; i++) {
      const t = (T_END * i) / 480;
      const d = disturb && t >= T_DIST ? DIST * (1 - Math.exp(-(t - T_DIST))) : 0;
      pts.push([t, 1 - Math.exp(-t) + d]);
    }
    return pts;
  }, [disturb]);

  const limit = lagDelayLimit(1, delay);
  const stable = gain < limit.gainMax;
  const settles = gain / (1 + gain) + (disturb ? DIST / (1 + gain) : 0);

  return (
    <Figure
      title="Proportional feedback on a first-order plant"
      caption={
        <>
          With <strong>no delay</strong>, raise the loop gain: the response gets faster, settles closer to the setpoint, and the
          disturbance at <M>{"t = 6\\tau"}</M> barely dents it, while the open-loop plant takes the full hit. Now add some{" "}
          <strong>delay</strong> and raise the gain again. The loop overshoots, then rings, and past the gain limit each
          correction arrives so late that it makes things worse.
        </>
      }
      readouts={
        <>
          <Readout label="Settles at" value={stable ? fx(settles, 3) : "—"} tone={stable ? "accent" : "default"} />
          <Readout label={<>Speed-up <M>{"1 + KK_p"}</M></>} value={delay === 0 ? `${fx(1 + gain, 1)}×` : "—"} />
          <Readout label="Gain limit for this delay" value={Number.isFinite(limit.gainMax) ? fx(limit.gainMax, 2) : "none"} tone={stable ? "default" : "bad"} />
          <Readout label="Loop" value={stable ? (delay > 0 && gain > 0.5 * limit.gainMax ? "stable, ringing" : "stable") : "unstable"} tone={stable ? (delay > 0 && gain > 0.5 * limit.gainMax ? "warn" : "good") : "bad"} />
        </>
      }
      controls={
        <>
          <Slider label={<>Loop gain <M>{"KK_p"}</M></>} value={gain} onChange={setGain} min={0.2} max={30} log format={(v) => fx(v, v < 10 ? 2 : 1)} />
          <Slider label={<>Delay <M>{"T_d/\\tau"}</M></>} value={delay} onChange={setDelay} min={0} max={1} step={0.02} format={(v) => fx(v, 2)} />
          <Toggle label="Disturbance at t = 6τ" checked={disturb} onChange={setDisturb} />
        </>
      }
    >
      <Plot
        height={290}
        x={{ label: "time (plant time constants τ)", domain: [0, T_END] }}
        y={{ label: "output y / setpoint", domain: [-0.25, 1.75] }}
        series={[
          { points: open, color: 2, dashed: true, width: 1.8, label: "open loop (no measurement)" },
          { points: closed, color: 1, label: "closed loop" },
        ]}
        lines={[
          { y: 1, label: "setpoint", color: C.faint },
          ...(disturb ? [{ x: T_DIST, label: "disturbance arrives", color: C.faint }] : []),
        ]}
      />
    </Figure>
  );
}
