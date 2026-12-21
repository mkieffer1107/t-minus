import { useMemo, useState } from "react";
import { C, Figure, G0, M, Plot, Readout, Slider, clamp, formatNumber, linspace } from "../lib";
import { RHO0, stdAir } from "./_atmo";

const H0 = 60_000;

interface Fall {
  path: [number, number][];
  vGround: number;
  peakG: number;
  peakGAlt: number;
  vMax: number;
  vMaxAlt: number;
  time: number;
}

/** Vertical fall through the standard atmosphere with a constant ballistic coefficient. */
function fall(beta: number, v0: number): Fall {
  let h = H0;
  let v = Math.max(v0, 0.5);
  let t = 0;
  const path: [number, number][] = [[v, h / 1000]];
  let peakG = 0;
  let peakGAlt = h;
  let vMax = v;
  let vMaxAlt = h;
  const acc = (hh: number, vv: number) => G0 - (stdAir(hh).rho * vv * vv) / (2 * beta);
  for (let i = 0; i < 40_000 && h > 0; i++) {
    const a = acc(h, v);
    const drag = (G0 - a) / G0;
    if (drag > peakG) {
      peakG = drag;
      peakGAlt = h;
    }
    if (v > vMax) {
      vMax = v;
      vMaxAlt = h;
    }
    // Step small enough to follow the speed change, the density change and the settling of a light body (a parachute settles
    // in a third of a second), and to stop at the ground, not below it.
    const dt = clamp(Math.min((0.05 * v) / Math.max(Math.abs(a), 0.2), v / (4 * (G0 - a)), 200 / v, h / v), 0.01, 1);
    // Midpoint (RK2) step.
    const vm = v + 0.5 * dt * a;
    const hm = h - 0.5 * dt * v;
    const am = acc(Math.max(hm, 0), vm);
    h -= dt * vm;
    v = Math.max(0.5, v + dt * am);
    t += dt;
    if (i % 4 === 0 || h <= 0) path.push([v, Math.max(h, 0) / 1000]);
  }
  return { path, vGround: v, peakG, peakGAlt, vMax, vMaxAlt, time: t };
}

/**
 * A body falling from 60 km: its speed against the local terminal velocity.
 * Shows that terminal velocity is a moving target that a falling body approaches from above.
 */
export default function TerminalFall({ beta: beta0 = 2700, speed = 1200 }: { beta?: number; speed?: number }) {
  const [beta, setBeta] = useState(beta0);
  const [v0, setV0] = useState(speed);

  const run = useMemo(() => fall(beta, v0), [beta, v0]);
  const terminal = useMemo(
    () => linspace(0, H0, 181).map((h) => [Math.sqrt((2 * beta * G0) / stdAir(h).rho), h / 1000] as [number, number]),
    [beta],
  );
  const vtSea = Math.sqrt((2 * beta * G0) / RHO0);
  const speedsUp = run.vMax > v0 + 5;

  return (
    <Figure
      title="Falling from 60 km: chasing terminal velocity"
      caption={
        <>
          The dashed curve is the <strong>local terminal velocity</strong>, which shrinks as the air thickens. Try{" "}
          <M>{"\\beta"}</M> = 3 (a capsule under parachutes), 120 (a skydiver), 2,700 (a Falcon 9 booster) and 10,000 (a warhead).
          A body to the left of the curve speeds up; to the right it slows down. Its speed peaks exactly where it crosses.{" "}
          <M>{"C_D"}</M> is held constant here; a real one changes with Mach number.
        </>
      }
      readouts={
        <>
          <Readout label="Speed at the ground" value={formatNumber(run.vGround, run.vGround >= 999.5 ? "int" : "3")} unit="m/s" tone="accent" />
          <Readout label="Sea-level terminal velocity" value={vtSea} unit="m/s" sig={3} />
          <Readout label="Peak drag deceleration" value={`${run.peakG.toFixed(run.peakG < 10 ? 1 : 0)} g at ${(run.peakGAlt / 1000).toFixed(0)} km`} />
          <Readout label="Time to fall" value={run.time < 600 ? `${run.time.toFixed(0)} s` : `${(run.time / 60).toFixed(0)} min`} />
        </>
      }
      controls={
        <>
          <Slider
            label={<>Ballistic coefficient <M>{"\\beta"}</M></>}
            value={beta}
            onChange={setBeta}
            min={3}
            max={10000}
            log
            unit="kg/m²"
            format={(v) => (v >= 1000 ? Math.round(v).toLocaleString("en-US") : String(Number(v.toPrecision(3))))}
          />
          <Slider label="Speed at 60 km" value={v0} onChange={setV0} min={0} max={2000} step={50} unit="m/s" format={(v) => formatNumber(v, "int")} />
        </>
      }
    >
      <Plot
        height={320}
        x={{ label: "Speed (m/s)", domain: [0, 2200] }}
        y={{ label: "Altitude (km)", domain: [0, H0 / 1000] }}
        series={[
          { points: terminal, color: 2, dashed: true, label: "local terminal velocity" },
          { points: run.path, color: 1, label: "the falling body" },
        ]}
        markers={[
          ...(speedsUp ? [{ x: run.vMax, y: run.vMaxAlt / 1000, color: C.accent2 }] : []),
          { x: run.vGround, y: 0, color: 1 },
        ]}
        // In the usual place, above and to the right of its point, this label would lie along the dashed curve. Below and to
        // the right is always empty; where there is no room for it there, above and to the left is. Two short rows, so that
        // on a phone one of the two places always has room.
        overlay={({ sx, sy, plot }) => {
          if (!speedsUp) return null;
          const x = sx(run.vMax);
          const y = sy(run.vMaxAlt / 1000);
          return x + 95 < plot.x + plot.w ? (
            <text className="w-marker-label">
              <tspan x={x + 10} y={y + 18}>fastest:</tspan>
              <tspan x={x + 10} y={y + 31}>drag = weight</tspan>
            </text>
          ) : (
            <text x={x - 10} y={Math.max(y - 9, plot.y + 11)} textAnchor="end" className="w-marker-label">
              fastest: drag = weight
            </text>
          );
        }}
      />
    </Figure>
  );
}
