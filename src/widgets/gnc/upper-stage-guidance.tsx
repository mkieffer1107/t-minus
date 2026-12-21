import { useMemo, useState } from "react";
import { Figure, M, Plot, Readout, Slider, Toggle, formatNumber } from "../lib";
import { UPPER, circularTarget, fly, startState } from "./_gnc1-ascent";

const TARGET_ALT = 200e3;
const S0 = startState(80e3, 2400, 20, UPPER.m0);
const TARGET = circularTarget(TARGET_ALT);

const km = (m: number) => (Number.isFinite(m) ? `${formatNumber(m / 1000, "int")} km` : "escape");

/**
 * An upper stage steering to a 200 km circular orbit with linear-tangent steering.
 * Part-way through, its thrust drops. Open loop flies the pre-computed steering; closed loop re-solves every 2 s.
 */
export default function UpperStageGuidance({ closed = true }: { closed?: boolean }) {
  const [failT, setFailT] = useState(100);
  const [failPct, setFailPct] = useState(80);
  const [closedLoop, setClosedLoop] = useState(closed);
  const nominal = useMemo(() => fly({ s0: S0, target: TARGET, failT: 1e9, failK: 1, closedLoop: false }), []);
  const run = useMemo(
    () => fly({ s0: S0, target: TARGET, failT, failK: failPct / 100, closedLoop }),
    [failT, failPct, closedLoop],
  );
  const inOrbit = !run.outOfPropellant && !run.fellBack && run.perigee > 150e3;
  // Below zero the perigee says how far inside the Earth the orbit would reach (the osculating apogee
  // of a stage already falling at cutoff lies behind it, so it is not quoted).
  const conic = run.perigee >= 0 ? `${formatNumber(run.perigee / 1000, "int")} × ${km(run.apogee)}` : `suborbital (perigee ${km(run.perigee)})`;
  const orbitText = run.fellBack
    ? "fell back into the atmosphere"
    : run.outOfPropellant
      ? `propellant ran out: ${conic}`
      : conic;
  return (
    <Figure
      title="Closed-loop guidance absorbs a thrust loss"
      caption={
        <>
          A Falcon-9-like upper stage starts at 80 km, 2.4 km/s, climbing at 20°, and steers with <M>{"\\tan\\theta = A - Bt"}</M>{" "}
          to a 200 km circular orbit (the horizontal line). At the chosen time its thrust drops. <strong>Open loop</strong> keeps flying the
          pitch program computed before launch and cuts off at orbital speed; <strong>closed loop</strong> re-solves for{" "}
          <M>{"A"}</M>, <M>{"B"}</M> and the burn time every 2 s from the current state. Point mass, vacuum, round Earth.
        </>
      }
      readouts={
        <>
          <Readout label="Outcome" value={orbitText} tone={inOrbit ? "good" : "bad"} />
          <Readout label="Burn time" value={run.tCut} unit="s" sig={3} />
          <Readout label="Nominal burn time" value={nominal.tCut} unit="s" sig={3} />
          <Readout label="Propellant left" value={Math.max(0, run.propLeft / 1000)} unit="t" sig={2} />
        </>
      }
      controls={
        <>
          <Slider label="Thrust drops at" value={failT} onChange={setFailT} min={0} max={300} step={10} unit="s" format={(v) => v.toFixed(0)} />
          <Slider label="Thrust remaining" value={failPct} onChange={setFailPct} min={60} max={100} step={5} unit="%" format={(v) => v.toFixed(0)} />
          <Toggle label="Closed-loop guidance" checked={closedLoop} onChange={setClosedLoop} />
        </>
      }
    >
      <Plot
        height={240}
        x={{ label: "Downrange (km)" }}
        y={{ label: "Altitude (km)", domain: [40, 260] }}
        series={[
          { points: nominal.path, color: 2, dashed: true, label: "nominal" },
          { points: run.path, color: 1, label: closedLoop ? "closed loop" : "open loop" },
        ]}
        lines={[{ y: TARGET_ALT / 1000, dashed: true, label: "target 200 km" }]}
      />
      <Plot
        height={180}
        x={{ label: "Time (s)", domain: [0, 650] }}
        y={{ label: "Pitch above horizon (°)" }}
        series={[
          { points: nominal.pitch.filter((_, i) => i % 4 === 0), color: 2, dashed: true, label: "nominal" },
          { points: run.pitch.filter((_, i) => i % 4 === 0), color: 1, label: "flown" },
        ]}
      />
    </Figure>
  );
}
