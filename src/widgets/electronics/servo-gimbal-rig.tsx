import { useEffect, useMemo, useRef, useState } from "react";
import { Button, C, Figure, Label, M, PlayControls, Plot, Readout, Segmented, Slider, Svg, clamp, formatNumber, useLab, usePlayback } from "../lib";
import { DEG, RIG_DEFAULTS, phaseMargin, simulateRig, type RigResult, type RigTest } from "./_e6-gimbal-sim";

/**
 * Desktop thrust-vector-control rig: a small rocket on a pivot at its centre of gravity, its engine on a
 * hobby-servo gimbal, an IMU on the body and a flight computer running a PD loop at a fixed rate.
 * Physics and achievements are in ./_e6-gimbal-sim.ts.
 *
 * Achievements (for lab steps written {auto="…"}):
 *   gimbal-tuned         step test settles within 0.8 s with ≤ 10 % overshoot
 *   gimbal-unstable      the loop goes unstable with some derivative gain in it (Kd ≥ 0.1 s)
 *   gimbal-slow-retuned  at ≤ 6 Hz, after seeing the loop misbehave at ≤ 10 Hz, a step settles with ≤ 15 % overshoot
 *   gimbal-bump          a bump is rejected: back within 0.25° and settled
 */

/** Fixed decimals, with a real minus sign, and "0.0" rather than "-0.0". */
const fmt = (v: number, d = 1) => (Number.isFinite(v) ? formatNumber(v, `.${d}f`) : "—");

function statusTone(r: RigResult) {
  return r.status === "settled" ? "good" : r.status === "unstable" ? "bad" : "warn";
}

/** Interpolate a recorded [t, y] series at time t. */
function at(series: [number, number][], t: number): number {
  if (series.length === 0) return 0;
  const dt = series.length > 1 ? series[1]![0] - series[0]![0] : 1;
  const i = clamp(Math.floor(t / dt), 0, series.length - 1);
  return series[i]![1];
}

function Rig({ thetaDeg, deltaDeg, refDeg, flame }: { thetaDeg: number; deltaDeg: number; refDeg: number; flame: number }) {
  // Stand: pivot at (160, 120). Rocket body 150 long, pivot at its middle; gimbal at the bottom.
  const px = 160;
  const py = 118;
  const th = clamp(thetaDeg, -60, 60);
  const de = clamp(deltaDeg, -20, 20);
  return (
    <Svg width={320} height={250} label="A small rocket pivoting on a stand, with its engine on a servo gimbal" maxWidth={340}>
      {/* stand */}
      <path d={`M ${px - 50} 238 L ${px} ${py} L ${px + 50} 238`} fill="none" stroke={C.faint} strokeWidth={3} />
      <line x1={px - 80} y1={238} x2={px + 80} y2={238} stroke={C.faint} strokeWidth={2} />
      {/* command line */}
      <line
        x1={px}
        y1={py}
        x2={px + 105 * Math.sin(refDeg * DEG)}
        y2={py - 105 * Math.cos(refDeg * DEG)}
        stroke={C.muted}
        strokeDasharray="4 4"
        strokeWidth={1.5}
      />
      <g transform={`rotate(${th} ${px} ${py})`}>
        {/* body */}
        <rect x={px - 11} y={py - 80} width={22} height={140} rx={3} fill={C.surface2} stroke={C.fg} strokeWidth={1.5} />
        <path d={`M ${px - 11} ${py - 80} L ${px} ${py - 100} L ${px + 11} ${py - 80} Z`} fill={C.surface2} stroke={C.fg} strokeWidth={1.5} />
        {/* IMU */}
        <rect x={px - 6} y={py - 30} width={12} height={9} fill={C.s2} />
        {/* engine on its gimbal: positive δ swings the bell to the right, so the thrust pushes the tail left and the nose right (+θ) */}
        <g transform={`rotate(${-de} ${px} ${py + 60})`}>
          {/* solid ink on the light page; on the dark one, where ink is off-white and would outshine the flame, filled and outlined like the body */}
          <path
            d={`M ${px - 5} ${py + 60} L ${px - 10} ${py + 82} L ${px + 10} ${py + 82} L ${px + 5} ${py + 60} Z`}
            fill={`light-dark(${C.fg}, ${C.surface2})`}
            stroke={`light-dark(transparent, ${C.fg})`}
            strokeWidth={1.5}
          />
          {flame > 0 && (
            <path
              d={`M ${px - 8} ${py + 83} Q ${px} ${py + 83 + 34 * flame} ${px + 8} ${py + 83} Z`}
              fill={C.warn}
              opacity={0.8}
            />
          )}
        </g>
        <circle cx={px} cy={py + 60} r={3} fill={C.s2} />
      </g>
      <circle cx={px} cy={py} r={5} fill={C.surface} stroke={C.fg} strokeWidth={2} />
      <Label x={14} y={20} anchor="start" mono size={12} color={C.s1}>{`θ = ${fmt(thetaDeg)}°`}</Label>
      <Label x={14} y={38} anchor="start" mono size={12} color={C.s2}>{`δ = ${fmt(deltaDeg)}°`}</Label>
      <Label x={306} y={20} anchor="end" size={11} color={C.muted}>
        command - - -
      </Label>
    </Svg>
  );
}

export default function ServoGimbalRig({
  kp: kp0 = 0.9,
  kd: kd0 = 0,
  rateHz: f0 = 50,
  latencyMs: lat0 = 0,
}: {
  kp?: number;
  kd?: number;
  rateHz?: number;
  latencyMs?: number;
}) {
  const lab = useLab();
  const [kp, setKp] = useState(clamp(kp0, 0.1, 20));
  const [kd, setKd] = useState(clamp(kd0, 0, 2));
  const [fs, setFs] = useState(clamp(f0, 2, 200));
  const [latMs, setLatMs] = useState(clamp(lat0, 0, 150));
  const [test, setTest] = useState<RigTest>("step");
  const [touched, setTouched] = useState(false);
  const sawSlowTrouble = useRef(false);

  const touch = <T,>(set: (v: T) => void) => (v: T) => {
    setTouched(true);
    set(v);
  };

  const params = { kp, kd, rateHz: fs, latency: latMs / 1000, test };
  const res = useMemo(() => simulateRig(params), [kp, kd, fs, latMs, test]); // eslint-disable-line react-hooks/exhaustive-deps
  const pm = phaseMargin(params);
  const tEnd = RIG_DEFAULTS.tEnd;

  const playback = usePlayback({ duration: tEnd, speed: 1 });
  // Replay from the start whenever the run changes.
  useEffect(() => {
    if (!touched) return;
    playback.reset(false);
    playback.play();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [res]);

  // ── achievements
  useEffect(() => {
    if (!touched) return;
    const report = (key: string) => lab.report(key);
    const settled = res.status === "settled" && res.settlingTime !== null;
    if (test === "step") {
      if (settled && res.overshootPct <= 10 && res.settlingTime! <= 0.8) report("gimbal-tuned");
      // Thresholds a hair above 10 and 6 Hz: the log slider lands on e.g. 6.01 Hz while showing "6.0".
      if (fs < 10.05 && res.status !== "settled") sawSlowTrouble.current = true;
      if (fs < 6.05 && sawSlowTrouble.current && settled && res.overshootPct <= 15) report("gimbal-slow-retuned");
    } else if (settled && res.peakErrorDeg < 6) report("gimbal-bump");
    if (res.status === "unstable" && kd >= 0.1) report("gimbal-unstable");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [res, touched]);

  const tNow = touched || playback.t > 0 ? playback.t : tEnd;
  const thNow = at(res.theta, tNow);
  const deNow = at(res.delta, tNow);
  const refNow = at(res.ref, tNow);
  const lastT = res.theta.length ? res.theta[res.theta.length - 1]![0] : tEnd;
  const flame = tNow <= lastT ? 1 : 0;

  // Staircase of the commanded gimbal angle
  const stairs: [number, number][] = [];
  for (let i = 0; i < res.cmd.length; i++) {
    const [t, v] = res.cmd[i]!;
    const tNext = i + 1 < res.cmd.length ? res.cmd[i + 1]![0] : Math.min(tEnd, t + 1 / fs);
    // Points all along each step, the last a hair before the next step begins: the box under the pointer reads the nearest one.
    for (let s = t; s < tNext - 5e-3; s += 0.01) stairs.push([s, v]);
    stairs.push([tNext - 1e-9, v]);
  }

  const yHi = Math.min(40, Math.max(8, ...res.theta.map((p) => p[1] + 1)));
  const yLo = Math.max(-40, Math.min(-2, ...res.theta.map((p) => p[1] - 1)));

  return (
    <Figure
      title="Desktop thrust vector control"
      caption={
        <>
          A rocket pivots about its center of gravity; a hobby servo swivels its engine. Every {fmt(1000 / fs, 0)} ms the flight computer
          reads the IMU and commands <M>{"\\delta_c = -\\big(K_p(\\theta - \\theta_{\\text{ref}}) + K_d\\,\\dot\\theta\\big)"}</M>, limited to ±8°.
          With <M>{"K_d = 0"}</M> it swings and grows; add <M>{"K_d"}</M> to damp it. Then try to break it with more <M>{"K_p"}</M>, more
          latency or a slower loop, and retune. <b>Bump it</b> tests how the loop rejects a sudden kick.
        </>
      }
      readouts={
        <>
          {test === "step" ? (
            res.status === "unstable" ? (
              <Readout label="Overshoot" value={res.hitStop ? "hit the 45° stop" : "never dies out"} tone="bad" />
            ) : (
              <Readout label="Overshoot" value={fmt(res.overshootPct, 1)} unit="%" tone={res.overshootPct <= 10 ? "good" : res.overshootPct <= 25 ? "warn" : "bad"} />
            )
          ) : res.status === "unstable" ? (
            <Readout label="Peak tilt after the bump" value={res.hitStop ? "hit the 45° stop" : "never dies out"} tone="bad" />
          ) : (
            <Readout label="Peak tilt after the bump" value={fmt(res.peakErrorDeg, 2)} unit="°" />
          )}
          <Readout
            label={`Settling time (±${fmt(res.bandDeg, 2)}°)`}
            value={res.settlingTime === null ? "—" : fmt(res.settlingTime, 2)}
            unit={res.settlingTime === null ? undefined : "s"}
            tone={res.settlingTime !== null && res.settlingTime <= 0.8 ? "good" : "default"}
          />
          <Readout label="Phase margin (linear estimate)" value={fmt(pm, 0)} unit="°" tone={pm >= 30 ? "good" : pm >= 10 ? "warn" : "bad"} />
          <Readout label="Loop" value={res.status} tone={statusTone(res)} />
        </>
      }
      controls={
        <>
          <Slider label={<M>{"K_p"}</M>} value={kp} onChange={touch(setKp)} min={0.1} max={20} log format={(v) => fmt(v, v < 10 ? 2 : 1)} />
          <Slider label={<><M>{"K_d"}</M> (s)</>} value={kd} onChange={touch(setKd)} min={0} max={2} step={0.02} />
          <Slider label="Loop rate" value={fs} onChange={touch(setFs)} min={2} max={200} log unit="Hz" format={(v) => fmt(v, v < 10 ? 1 : 0)} />
          <Slider label="Added latency" value={latMs} onChange={touch(setLatMs)} min={0} max={150} step={5} unit="ms" />
          <Segmented
            label="Test"
            value={test}
            onChange={touch(setTest)}
            options={[
              { value: "step", label: "5° step command" },
              { value: "bump", label: "Bump (20°/s tap)" },
            ]}
          />
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <Button
              onClick={() => {
                setTouched(true);
                setTest("bump");
                playback.reset(false);
                playback.play();
              }}
            >
              Bump it
            </Button>
            <PlayControls playback={playback} label="Replay" />
          </div>
        </>
      }
    >
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center" }}>
        <div style={{ flex: "1 1 180px", minWidth: 0 }}>
          <Rig thetaDeg={thNow} deltaDeg={deNow} refDeg={refNow} flame={flame} />
        </div>
        <div style={{ flex: "2 1 260px", minWidth: 0 }}>
          <Plot
            height={190}
            x={{ domain: [0, tEnd] }}
            y={{ label: "tilt θ (°)", domain: [yLo, yHi] }}
            series={[
              { points: res.ref, color: C.muted, dashed: true, label: "command" },
              { points: res.theta, color: 1, label: "tilt θ" },
            ]}
            bands={
              test === "step"
                ? [{ y0: RIG_DEFAULTS.stepDeg - res.bandDeg, y1: RIG_DEFAULTS.stepDeg + res.bandDeg, color: C.good }]
                : [{ y0: -res.bandDeg, y1: res.bandDeg, color: C.good }]
            }
            lines={[{ x: Math.min(tNow, tEnd), color: C.faint, dashed: false }]}
          />
          <Plot
            height={150}
            x={{ label: "time (s)", domain: [0, tEnd] }}
            // Room above the upper limit for its name, clear of the traces.
            y={{ label: "gimbal δ (°)", domain: [-9, 13], ticks: 4 }}
            series={[
              { points: stairs, color: C.muted, label: "command δc" },
              { points: res.delta, color: 2, label: "servo δ" },
            ]}
            lines={[
              { y: 8, color: C.bad, label: "limit" },
              { y: -8, color: C.bad },
            ]}
          />
        </div>
      </div>
    </Figure>
  );
}
