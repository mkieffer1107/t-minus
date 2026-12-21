import { useMemo, useState } from "react";
import { C, Figure, M, Plot, Readout, Segmented, Slider, Toggle } from "../lib";
import { fx, series, simulateLoop, stepMetrics, type Plant } from "./_ctrla-sim";

/**
 * A PID controller  u = Kp·e + Ki·∫e dt − Kd·dy/dt  (derivative on the measurement) on three plants,
 * with an actuator limit, optional anti-windup, and a step disturbance halfway through.
 * Every curve is the integrated closed loop, limit and all.
 */

type PlantId = "heater" | "rocket" | "slow";

interface Rig {
  label: string;
  tex: string;
  plant: Plant;
  /** Derivative filter time constant when the rate is not directly measurable. */
  tf?: number;
  ref: number;
  dist: number;
  tEnd: number;
  uMax: number;
  dt: number;
  yDomain: [number, number];
  yLabel: string;
  uLabel: string;
  unit: string;
  gains: { kp: number; ki: number; kd: number };
  max: { kp: number; ki: number; kd: number };
  step: { kp: number; ki: number; kd: number };
}

const MU_C = 10; // Hopper H-1 at full thrust: 30 kN × 3.0 m / 9000 kg·m² = 10 s⁻² per radian
const TAU_ACT = 0.15;

const RIGS: Record<PlantId, Rig> = {
  heater: {
    label: "Heater",
    tex: "\\dfrac{1}{s+1}",
    plant: { f: (x, u) => [u - x[0]!], out: (x) => x[0]!, x0: [0] },
    tf: 0.05,
    ref: 1,
    dist: -0.5,
    tEnd: 20,
    uMax: 2,
    dt: 0.005,
    yDomain: [-0.2, 1.8],
    yLabel: "output y",
    uLabel: "actuator u",
    unit: "",
    gains: { kp: 3, ki: 0, kd: 0 },
    max: { kp: 20, ki: 20, kd: 1 },
    step: { kp: 0.1, ki: 0.1, kd: 0.01 },
  },
  rocket: {
    label: "Rocket pitch",
    tex: "\\dfrac{10}{s^2}",
    plant: { f: (x, u) => [x[1]!, MU_C * u], out: (x) => x[0]!, rate: (x) => x[1]!, x0: [0, 0] },
    ref: 20,
    dist: 0.5,
    tEnd: 16,
    uMax: 8,
    dt: 0.004,
    yDomain: [-8, 48],
    yLabel: "pitch θ (°)",
    uLabel: "gimbal δ (°)",
    unit: "°",
    gains: { kp: 1.5, ki: 0, kd: 0 },
    max: { kp: 6, ki: 4, kd: 2.5 },
    step: { kp: 0.05, ki: 0.05, kd: 0.01 },
  },
  slow: {
    label: "…with a slow actuator",
    tex: "\\dfrac{10}{s^2(0.15s+1)}",
    plant: {
      f: (x, u) => [x[1]!, MU_C * x[2]!, (u - x[2]!) / TAU_ACT],
      out: (x) => x[0]!,
      rate: (x) => x[1]!,
      x0: [0, 0, 0],
    },
    ref: 20,
    dist: 0.5,
    tEnd: 16,
    uMax: 8,
    dt: 0.004,
    yDomain: [-8, 48],
    yLabel: "pitch θ (°)",
    uLabel: "gimbal command (°)",
    unit: "°",
    gains: { kp: 1.5, ki: 0, kd: 0.7 },
    max: { kp: 6, ki: 4, kd: 2.5 },
    step: { kp: 0.05, ki: 0.05, kd: 0.01 },
  },
};

export default function PidStepExplorer({ plant: plant0 = "rocket" }: { plant?: PlantId }) {
  const initial: PlantId = plant0 in RIGS ? plant0 : "rocket";
  const [id, setId] = useState<PlantId>(initial);
  const [kp, setKp] = useState(RIGS[initial].gains.kp);
  const [ki, setKi] = useState(RIGS[initial].gains.ki);
  const [kd, setKd] = useState(RIGS[initial].gains.kd);
  const [limit, setLimit] = useState(true);
  const [antiWindup, setAntiWindup] = useState(false);
  const rig = RIGS[id];
  const tDist = rig.tEnd / 2;

  const choose = (next: PlantId) => {
    setId(next);
    setKp(RIGS[next].gains.kp);
    setKi(RIGS[next].gains.ki);
    setKd(RIGS[next].gains.kd);
  };

  const sim = useMemo(() => {
    const run = simulateLoop({
      plant: rig.plant,
      kp,
      ki,
      kd,
      tf: rig.tf,
      uMax: limit ? rig.uMax : Infinity,
      antiWindup: limit && antiWindup,
      ref: () => rig.ref,
      dist: (t) => (t >= tDist ? rig.dist : 0),
      tEnd: rig.tEnd,
      dt: rig.dt,
      yBlow: 400 * Math.abs(rig.ref),
    });
    const m = stepMetrics(run.t, run.y, rig.ref, 0, 0, tDist);
    let pinned = 0;
    let peakU = 0;
    for (const u of run.u) {
      const a = Math.abs(u);
      if (a > peakU) peakU = a;
      if (limit && a >= rig.uMax * 0.999) pinned++;
    }
    const finalErr = rig.ref - run.y[run.y.length - 1]!;
    // "runaway": blew up, or still swinging far from the setpoint at the end of the window
    let lateDev = 0;
    for (let i = Math.floor(run.t.length * 0.9); i < run.t.length; i++) lateDev = Math.max(lateDev, Math.abs(run.y[i]! - rig.ref));
    const runaway = run.diverged || lateDev > 2.5 * Math.abs(rig.ref);
    return {
      y: series(run.t, run.y, 800),
      u: series(run.t, run.u, 800),
      i: series(run.t, run.iTerm, 800),
      m,
      pinned: pinned / Math.max(1, run.u.length),
      peakU,
      finalErr,
      runaway,
    };
  }, [rig, kp, ki, kd, limit, antiWindup, tDist]);

  // Room above the limit for its name: the output never goes there.
  const uSpan = limit ? rig.uMax * 1.4 : Math.max(rig.uMax * 1.4, Math.min(sim.peakU * 1.1, rig.uMax * 12));
  const digits = id === "heater" ? 3 : 2;

  return (
    <Figure
      title="PID on a step command, with a disturbance halfway"
      caption={
        <>
          Start with the rocket and <M>{"K_p"}</M> alone: a spring with no damper. Add <M>{"K_d"}</M> until the swing dies in
          one overshoot. The disturbance then leaves a permanent error that only <M>{"K_i"}</M> removes. Now push{" "}
          <M>{"K_i"}</M> up and watch the dashed integral term keep growing while the actuator is pinned at its limit: that is
          windup. Switch on anti-windup and compare.
        </>
      }
      readouts={
        <>
          <Readout label="Overshoot" value={sim.runaway ? "—" : `${(sim.m.overshoot * 100).toFixed(0)}%`} tone={sim.runaway ? "bad" : sim.m.overshoot > 0.25 ? "warn" : "default"} />
          <Readout label="Within 2% of setpoint after" value={sim.runaway || sim.m.settle === null ? "never" : fx(sim.m.settle, 1)} unit={sim.runaway || sim.m.settle === null ? undefined : "s"} tone={sim.runaway ? "bad" : sim.m.settle === null ? "warn" : "good"} />
          <Readout label="Error at the end" value={sim.runaway ? "runaway" : `${fx(sim.finalErr, digits)}${rig.unit}`} tone={sim.runaway ? "bad" : Math.abs(sim.finalErr) > 0.01 * Math.abs(rig.ref) ? "warn" : "good"} />
          <Readout label="Actuator pinned" value={limit ? `${(sim.pinned * 100).toFixed(0)}% of the time` : "no limit"} tone={limit && sim.pinned > 0.05 ? "warn" : "default"} />
        </>
      }
      controls={
        <>
          <Segmented<PlantId>
            label="Plant"
            value={id}
            onChange={choose}
            options={(Object.keys(RIGS) as PlantId[]).map((p) => ({ value: p, label: RIGS[p].label }))}
          />
          <Slider label={<M>{"K_p"}</M>} value={kp} onChange={setKp} min={0} max={rig.max.kp} step={rig.step.kp} format={(v) => fx(v, 2)} />
          <Slider label={<M>{"K_i"}</M>} value={ki} onChange={setKi} min={0} max={rig.max.ki} step={rig.step.ki} unit="1/s" format={(v) => fx(v, 2)} />
          <Slider label={<M>{"K_d"}</M>} value={kd} onChange={setKd} min={0} max={rig.max.kd} step={rig.step.kd} unit="s" format={(v) => fx(v, 2)} />
          <Toggle label={`Actuator limit ±${rig.uMax}${rig.unit}`} checked={limit} onChange={setLimit} />
          <Toggle label="Anti-windup (stop integrating while pinned)" checked={limit && antiWindup} onChange={(v) => setAntiWindup(limit && v)} />
        </>
      }
    >
      <div style={{ font: "500 0.8rem/1.5 var(--font-ui)", color: "var(--text-2)", paddingBottom: "0.2rem" }}>
        Plant <M>{`G(s) = ${rig.tex}`}</M>
        {id !== "heater" && <> (the test rocket's pitch axis, <M>{"\\ddot\\theta = 10\\,\\delta"}</M>, commanded to pitch over by 20°)</>}
      </div>
      <Plot
        height={230}
        x={{ domain: [0, rig.tEnd] }}
        y={{ label: rig.yLabel, domain: rig.yDomain }}
        series={[{ points: sim.y, color: 1, label: "output" }]}
        lines={[
          { y: rig.ref, label: "setpoint", color: C.faint },
          { x: tDist, label: "disturbance arrives", color: C.faint },
        ]}
        legend={false}
      />
      <Plot
        height={160}
        x={{ label: "time (s)", domain: [0, rig.tEnd] }}
        y={{ label: rig.uLabel, domain: [-uSpan, uSpan], ticks: 4 }}
        series={[
          { points: sim.u, color: 2, label: id === "slow" ? "command u" : "actuator output u" },
          { points: sim.i, color: 4, dashed: true, width: 1.7, label: "integral term Kᵢ∫e dt" },
        ]}
        lines={limit ? [{ y: rig.uMax, color: C.bad, label: "limit" }, { y: -rig.uMax, color: C.bad }] : []}
      />
    </Figure>
  );
}
