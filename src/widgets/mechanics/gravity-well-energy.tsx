import { useMemo, useState } from "react";
import { Arrow, Button, C, ControlRow, Figure, M, MU_EARTH, Plot, R_EARTH, Readout, Slider, clamp, formatNumber, sample } from "../lib";

const MJ = 1e6;
/** Earth's radius in thousands of km — the unit of the horizontal axis. */
const R_TKM = R_EARTH / 1e6;
const X_MAX = 60;
const GEO_TKM = 42.164;

/**
 * Earth's gravity well: potential energy per kilogram, −μ/r, with a horizontal
 * line at the craft's total energy ε = v²/2 − μ/r. Below zero the line hits the
 * well (bound); at or above zero it never does (escape).
 */
export default function GravityWellEnergy({ altitude: alt0 = 400, speed: speed0 }: { altitude?: number; speed?: number }) {
  const [alt, setAlt] = useState(clamp(alt0, 0, 2000));
  // Start on a circular orbit unless a speed (km/s) is given.
  const [speed, setSpeed] = useState(() => clamp(speed0 ?? Math.sqrt(MU_EARTH / (R_EARTH + clamp(alt0, 0, 2000) * 1000)) / 1000, 0, 12));

  const r0 = R_EARTH + alt * 1000; // m
  const pe = -MU_EARTH / r0 / MJ; // MJ/kg
  const ke = (0.5 * (speed * 1000) ** 2) / MJ;
  const epsRaw = ke + pe;
  const eps = Math.abs(epsRaw) < 1e-6 ? 0 : epsRaw;
  const vCirc = Math.sqrt(MU_EARTH / r0) / 1000; // km/s
  const vEsc = Math.SQRT2 * vCirc;

  // Bound if the total energy is negative.
  const bound = eps < 0;
  // The farthest this much energy can take you: where −μ/r = ε.
  const rMax = bound ? MU_EARTH / (-eps * MJ) : Infinity; // m
  const ceiling = rMax / 1000 - R_EARTH / 1000; // km of altitude
  const vInf = bound ? 0 : Math.sqrt(Math.max(0, 2 * eps * MJ)) / 1000;

  const well = useMemo(() => sample((x) => -MU_EARTH / (x * 1e6) / MJ, R_TKM, X_MAX, 260), []);
  const x0 = r0 / 1e6;
  const xTurn = rMax / 1e6;
  const xEnd = Math.min(X_MAX, xTurn);

  // Past about a million km the Sun takes over, and a height worked out from the Earth alone means nothing.
  const outcome = !bound
    ? `escapes, keeps ${vInf.toFixed(2)} km/s`
    : ceiling > 1e6
      ? "peaks over a million km up"
      : `peaks at ${formatNumber(Math.max(alt, ceiling), undefined, { sig: 3 })} km`;

  return (
    <Figure
      title="Earth's gravity well"
      caption={
        <>
          Press <strong>Drop from rest</strong>, then raise the <strong>speed</strong> from zero. The orange level is the
          craft's total energy per kilogram; the gap between it and the blue well is the kinetic energy it has left at each
          distance, and where the two meet it can climb no further. Try the other two buttons: at circular speed the level
          sits exactly halfway up the well, and at{" "}
          <M>{"\\sqrt{2}"}</M> times that it reaches zero, and the craft never comes back down. (The peak altitude is the most that
          energy can buy, by coasting straight up. Aim sideways and the same energy buys an orbit instead.)
        </>
      }
      readouts={
        <>
          <Readout label="Circular speed here" value={vCirc} unit="km/s" sig={3} />
          <Readout label="Escape speed here" value={vEsc} unit="km/s" sig={4} />
          <Readout label={<>Total energy <M>{"\\varepsilon"}</M></>} value={eps} unit="MJ/kg" sig={3} tone="accent" />
          <Readout label="Coasting straight up, it" value={outcome} tone={bound ? "default" : "good"} />
        </>
      }
      controls={
        <>
          <Slider label="Speed" value={speed} onChange={setSpeed} min={0} max={12} step={0.01} unit="km/s" format={(v) => v.toFixed(2)} />
          <Slider label="Starting altitude" value={alt} onChange={setAlt} min={0} max={2000} step={10} unit="km" format={(v) => formatNumber(v, "int")} />
          <ControlRow>
            <Button onClick={() => setSpeed(vCirc)}>Set circular speed</Button>
            <Button onClick={() => setSpeed(vEsc)}>Set escape speed</Button>
            <Button variant="ghost" onClick={() => setSpeed(0)}>Drop from rest</Button>
          </ControlRow>
        </>
      }
    >
      <Plot
        height={300}
        x={{ label: "Distance from Earth's center (thousand km)", domain: [0, X_MAX] }}
        y={{ label: "Energy per kilogram (MJ/kg)", domain: [-70, 30] }}
        series={[
          { points: well, color: 2, fill: true, label: "potential energy −μ/r" },
          { points: [[x0, eps], [xEnd, eps]], color: 1, width: 2.8, label: "total energy ε" },
        ]}
        bands={[{ x0: 0, x1: R_TKM, color: C.faint, label: "Earth" }]}
        lines={[
          { y: 0 },
          { x: GEO_TKM, label: "GEO" },
        ]}
        markers={[
          { x: x0, y: pe, color: 2 },
          ...(bound && xTurn <= X_MAX
            ? [
                {
                  x: xTurn,
                  y: eps,
                  color: 1,
                  // No label right under the "ε = 0" line label, where the two would overlap.
                  label: xTurn - x0 > 1.5 && (eps < -10 || xTurn < 30) ? "stops climbing here" : undefined,
                },
              ]
            : []),
        ]}
        overlay={({ sx, sy, plot }) => {
          // The label sits left of the arrow, unless the arrow is so near the axis that it would land on the tick numbers.
          const right = sx(x0) - plot.x < 62;
          return (
            <>
              <Arrow x1={sx(x0)} y1={sy(pe)} x2={sx(x0)} y2={sy(eps)} color={1} width={2.4} />
              {ke > 0.05 && (
                <text x={sx(x0) + (right ? 10 : -10)} y={(sy(pe) + sy(eps)) / 2 + 4} textAnchor={right ? "start" : "end"} className="w-marker-label" style={{ fill: C.s1 }}>
                  kinetic
                </text>
              )}
              <text x={plot.x + plot.w - 6} y={sy(0) - 5} textAnchor="end" className="w-marker-label" style={{ fill: C.faint, fontSize: 10.5 }}>
                ε = 0: free of the Earth
              </text>
            </>
          );
        }}
      />
    </Figure>
  );
}
