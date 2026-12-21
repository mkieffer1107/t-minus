import { useId, useMemo, useState } from "react";
import { C, Figure, Label, M, Plot, Readout, Segmented, Slider, Svg, clamp } from "../lib";
import { flowAlong, nozzleGeometry, wallPaths } from "./_prop1-nozzle";

/** Illustrative kerolox chamber pressure, Pa (the course's Merlin-like engine). */
const PC = 9.7e6;

/**
 * Ideal, choked, isentropic flow through a de Laval nozzle: the contour shaded by Mach number,
 * and Mach, pressure, temperature and density along the axis. Drag the expansion ratio.
 */
export default function NozzleProfile({ eps: eps0 = 16, gamma: gamma0 = 1.2 }: { eps?: number; gamma?: number }) {
  const [eps, setEps] = useState(clamp(eps0, 1.5, 200));
  const [g, setG] = useState<number>([1.2, 1.3, 1.4].includes(gamma0) ? gamma0 : 1.2);

  const geom = useMemo(() => nozzleGeometry(eps), [eps]);
  const flow = useMemo(() => flowAlong(geom, g), [geom, g]);
  const exit = flow[flow.length - 1];

  const machPts = flow.map((f) => [f.x, f.M] as [number, number]);
  const pPts = flow.map((f) => [f.x, f.p] as [number, number]);
  const tPts = flow.map((f) => [f.x, f.T] as [number, number]);
  const rPts = flow.map((f) => [f.x, f.rho] as [number, number]);
  const xDomain: [number, number] = [geom.x0, geom.xe];

  return (
    <Figure
      title="Inside a de Laval nozzle"
      caption={
        <>
          The gas enters from the chamber on the left almost at rest, reaches exactly Mach 1 at the throat, and keeps
          accelerating in the widening bell. It is blue where it is slower than sound and orange where it is faster. Drag
          the <strong>expansion ratio</strong>: the throat flow never changes, but a bigger exit means a faster, colder,
          lower-pressure exhaust. Then switch <M>{"\\gamma"}</M> between 1.4 (air) and 1.2 (hot combustion gas): at the
          same <M>{"\\varepsilon"}</M> the combustion gas leaves at a lower Mach number, and it needs a far bigger exit to
          reach the same one.
        </>
      }
      readouts={
        <>
          <Readout label={<>Exit <M>{"M_e"}</M></>} value={exit.M.toFixed(2)} tone="accent" />
          <Readout label={<M>{"p_e/p_c"}</M>} value={exit.p} sig={3} />
          <Readout label={<M>{"T_e/T_c"}</M>} value={exit.T.toFixed(3)} />
          <Readout label={<><M>{"p_e"}</M> at 97 bar</>} value={(exit.p * PC) / 1000} sig={3} unit="kPa" />
        </>
      }
      controls={
        <>
          <Slider
            label={<>Expansion ratio <M>{"\\varepsilon = A_e/A_t"}</M></>}
            value={eps}
            onChange={setEps}
            min={1.5}
            max={200}
            log
          />
          <Segmented
            label={<M>{"\\gamma"}</M>}
            value={g}
            onChange={setG}
            options={[
              { value: 1.2, label: "1.2 (combustion gas)" },
              { value: 1.3, label: "1.3" },
              { value: 1.4, label: "1.4 (air)" },
            ]}
          />
        </>
      }
    >
      <Contour eps={eps} g={g} />
      <Plot
        height={150}
        x={{ label: "Distance from throat (throat radii)", domain: xDomain }}
        y={{ label: "Mach number", domain: [0, Math.max(2, Math.ceil(exit.M))] }}
        series={[{ points: machPts, color: 1 }]}
        lines={[
          // In a short nozzle the curve climbs through the space to the right of the line.
          { x: 0, label: "throat", labelAt: eps < 4 ? "start" : "end", dashed: true, color: "var(--text-3)" },
          { y: 1, label: "M = 1", dashed: true, color: "var(--text-3)" },
        ]}
      />
      <Plot
        height={170}
        legend
        x={{ label: "Distance from throat (throat radii)", domain: xDomain }}
        y={{ label: "Ratio to chamber", domain: [0, 1] }}
        series={[
          { points: pPts, color: 2, label: "pressure ÷ chamber pressure" },
          { points: tPts, color: 3, label: "temperature ÷ chamber temperature" },
          { points: rPts, color: 4, label: "density ÷ chamber density", dashed: true },
        ]}
        lines={[{ x: 0, dashed: true, color: "var(--text-3)" }]}
      />
    </Figure>
  );
}

/** The nozzle drawn to scale, shaded by Mach number (blue subsonic, orange supersonic). */
function Contour({ eps, g }: { eps: number; g: number }) {
  const clip = `${useId().replace(/:/g, "")}-noz`;
  const W = 640;
  const H = 210;
  const geom = useMemo(() => nozzleGeometry(eps), [eps]);
  // Chamber side and bell side sampled apart, so that blue turns to orange exactly at the throat.
  const flow = useMemo(() => [...flowAlong({ ...geom, xe: 0 }, g, 40), ...flowAlong({ ...geom, x0: 0 }, g, 80).slice(1)], [geom, g]);
  const Me = flow[flow.length - 1].M;

  const maxR = Math.max(geom.re, 2);
  const s = Math.min((W - 60) / (geom.xe - geom.x0), (H / 2 - 26) / maxR);
  const left = Math.max(30, (W - (geom.xe - geom.x0) * s) / 2);
  const cy = H / 2;
  const map = (x: number, r: number): [number, number] => [left + (x - geom.x0) * s, cy - r * s];
  const walls = wallPaths(geom, map);
  const [xt] = map(0, 0);
  const [xe] = map(geom.xe, 0);

  return (
    <Svg width={W} height={H} label="A de Laval nozzle drawn to scale and shaded by Mach number">
      <defs>
        <clipPath id={clip}>
          <path d={walls.outline} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clip})`} shapeRendering="crispEdges">
        {flow.slice(0, -1).map((f, i) => {
          const [x1] = map(f.x, 0);
          const [x2] = map(flow[i + 1].x, 0);
          const sup = f.x >= 0;
          const op = sup ? 0.25 + 0.6 * clamp((f.M - 1) / Math.max(Me - 1, 0.2), 0, 1) : 0.12 + 0.5 * f.M;
          return <rect key={i} x={x1} y={0} width={x2 - x1} height={H} fill={sup ? C.s1 : C.s2} opacity={op} />;
        })}
      </g>
      <path d={walls.upper} fill="none" stroke={C.fg} strokeWidth={2.2} strokeLinejoin="round" />
      <path d={walls.lower} fill="none" stroke={C.fg} strokeWidth={2.2} strokeLinejoin="round" />
      <line x1={left} x2={xe} y1={cy} y2={cy} stroke={C.faint} strokeDasharray="3 5" strokeWidth={1} />
      <line x1={xt} x2={xt} y1={cy - s - 6} y2={cy + s + 6} stroke={C.faint} strokeWidth={1.2} />

      <Label x={left + 4} y={H - 8} anchor="start" size={11} color={C.muted}>
        {`chamber, M ≈ ${flow[0].M.toFixed(2)}`}
      </Label>
      <Label x={xt} y={14} size={11} color={C.muted}>
        throat, M = 1
      </Label>
      <Label x={xe} y={H - 8} size={11.5} color={C.fg} bold>
        {`exit, M = ${Me.toFixed(2)}`}
      </Label>
    </Svg>
  );
}
