import { useId, useMemo, useState } from "react";
import { C, Figure, Label, M, Plot, Readout, Segmented, Slider, Svg, clamp, integrate, pathFrom, useSvgDrag, labelSize } from "../lib";
import { overLines } from "./_matha-shared";
import { fx } from "./_mathb-util";

/**
 * Phase portrait of the pendulum  θ̈ = −sin θ − c θ̇  (time scaled so g/L = 1) with the linearised
 * motion about the hanging (θ = 0) or inverted (θ = π) equilibrium overlaid from the same start.
 */

const W = 640;
const H = 300;
const BOX = { x: 46, y: 10, w: 580, h: 252 };
const TR = 4.4; // θ axis −TR … TR
const VR = 3;
const T_END = 10;
const sx = (x: number) => BOX.x + ((x + TR) / (2 * TR)) * BOX.w;
const sy = (v: number) => BOX.y + ((VR - v) / (2 * VR)) * BOX.h;

type About = "hang" | "invert";

export default function PendulumLinearization({ c: c0 = 0.15 }: { c?: number }) {
  const [c, setC] = useState(c0);
  const [about, setAbout] = useState<About>("hang");
  const [ic, setIc] = useState<[number, number]>([0.7, 0]);
  const clipId = useId();

  // nearest equilibrium of the chosen kind
  const eq = about === "hang" ? 2 * Math.PI * Math.round(ic[0] / (2 * Math.PI)) : Math.PI + 2 * Math.PI * Math.round((ic[0] - Math.PI) / (2 * Math.PI));
  const sgn = about === "hang" ? 1 : -1; // linearised: δ̈ = −sgn·δ − c δ̇
  const d0 = ic[0] - eq;

  const run = useMemo(() => {
    const stop = (_t: number, y: number[]) => Math.abs(y[0]! - 0) > 60 || Math.abs(y[1]!) > 60;
    const nl = integrate((_t, y) => [y[1]!, -Math.sin(y[0]!) - c * y[1]!], [ic[0], ic[1]], 0, T_END, 0.02, stop);
    const lin = integrate((_t, y) => [y[1]!, -sgn * y[0]! - c * y[1]!], [d0, ic[1]], 0, T_END, 0.02, stop);
    const linAbs = lin.y.map((y) => [y[0]! + eq, y[1]!] as [number, number]);
    return {
      nl: nl.y.map((y) => [y[0]!, y[1]!] as [number, number]),
      lin: linAbs,
      th: nl.t.map((t, i) => [t, clamp(nl.y[i]![0]!, -20, 20)] as [number, number]),
      thLin: lin.t.map((t, i) => [t, clamp(lin.y[i]![0]! + eq, -20, 20)] as [number, number]),
    };
  }, [c, ic, eq, sgn, d0]);

  const px = (p: [number, number][]) => p.map((q) => [clamp(sx(q[0]), -3000, 3000), clamp(sy(q[1]), -3000, 3000)] as [number, number]);

  // Eigenvalues of the Jacobian [[0,1],[−sgn,−c]]: λ² + cλ + sgn = 0
  const disc = c * c - 4 * sgn;
  const eigText = disc < 0 ? `${fx(-c / 2, 3)} ± ${fx(Math.sqrt(-disc) / 2)}j` : `${fx((-c + Math.sqrt(disc)) / 2)}, ${fx((-c - Math.sqrt(disc)) / 2)}`;

  // Undamped, the hanging linear model goes round one closed loop: draw it once, or the second lap fills the gaps between the dashes.
  const linLoop = c === 0 && about === "hang" ? run.lin.slice(0, Math.ceil((2 * Math.PI) / 0.02) + 1) : run.lin;

  const dev = Math.max(...run.nl.map((p, i) => Math.abs(p[0] - (run.lin[i]?.[0] ?? p[0]))));
  // Equilibria inside the plotted range (±2π lie outside θ = ±TR).
  const eqs = [-Math.PI, 0, Math.PI];

  // The start is written in the top left corner, or in the other one while the dot itself is there.
  const startAtRight = ic[0] < -1.7 && ic[1] > 2.1;

  const drag = useSvgDrag((p) => {
    const th = ((p.x - BOX.x) / BOX.w) * 2 * TR - TR;
    const v = VR - ((p.y - BOX.y) / BOX.h) * 2 * VR;
    setIc([Math.round(clamp(th, -TR, TR) * 50) / 50, Math.round(clamp(v, -VR, VR) * 50) / 50]);
  });

  return (
    <Figure
      title={<>The pendulum, nonlinear versus linearized</>}
      caption={
        <>
          <strong>Drag the dot</strong> to set the start. The solid curve is the real pendulum <M>{"\\ddot\\theta = -\\sin\\theta - c\\dot\\theta"}</M>; the
          dashed curve is the linear model about the chosen equilibrium. Start close and they agree; start far away and they part. About the
          inverted point, the linear model has a saddle.
        </>
      }
      readouts={
        <>
          {/* Hanging with no damping, the pair is purely imaginary: the swing neither dies away nor grows (marginal, not unstable). */}
          <Readout label="Eigenvalues at this equilibrium" value={eigText} tone={about === "hang" ? (c > 0 ? "good" : "warn") : "bad"} />
          <Readout label="Largest angle error, linear vs real" value={dev >= 10 ? "> 10" : fx(dev, 2)} unit="rad" tone={dev < 0.1 ? "good" : dev < 0.5 ? "warn" : "bad"} />
        </>
      }
      controls={
        <>
          <Segmented<About>
            label="Linearize about"
            value={about}
            onChange={setAbout}
            options={[
              { value: "hang", label: "Hanging (θ = 0)" },
              { value: "invert", label: "Inverted (θ = π)" },
            ]}
          />
          <Slider label={<>Damping <M>{"c"}</M></>} value={c} onChange={setC} min={0} max={1} step={0.05} format={(v) => fx(v, 2)} />
        </>
      }
    >
      <Svg interactive width={W} height={H} label="Pendulum phase plane: angle across, angular velocity up, with the real trajectory and the linearized one">
        <defs>
          <clipPath id={clipId}>
            <rect x={BOX.x} y={BOX.y} width={BOX.w} height={BOX.h} />
          </clipPath>
        </defs>
        <rect x={BOX.x} y={BOX.y} width={BOX.w} height={BOX.h} fill={C.surface2} opacity={0.35} rx={4} />
        <line x1={BOX.x} x2={BOX.x + BOX.w} y1={sy(0)} y2={sy(0)} stroke={C.faint} opacity={0.7} />
        {[-3, -2, -1, 0, 1, 2, 3].map((v) => (
          <Label key={`ty${v}`} x={BOX.x - 7} y={sy(v)} size={10.5} color={C.faint} anchor="end" mono>
            {fx(v, 0)}
          </Label>
        ))}
        {eqs.map((e) => (
          <g key={e}>
            <line x1={sx(e)} x2={sx(e)} y1={BOX.y} y2={BOX.y + BOX.h} stroke={C.faint} strokeDasharray="2 5" opacity={0.5} />
            <Label x={sx(e)} y={BOX.y + BOX.h + 12} size={10.5} color={C.faint} mono>
              {e === 0 ? "0" : `${e < 0 ? "−" : ""}π`}
            </Label>
            <circle cx={sx(e)} cy={sy(0)} r={4.5} fill={Math.abs(e / Math.PI) % 2 === 0 ? C.good : "none"} stroke={Math.abs(e / Math.PI) % 2 === 0 ? C.good : C.bad} strokeWidth={2} />
          </g>
        ))}
        <text transform={`translate(13 ${BOX.y + BOX.h / 2}) rotate(-90)`} textAnchor="middle" className="w-svg-label" fill={C.muted} style={{ fontSize: labelSize(11.5) }}>
          angular velocity θ̇
        </text>
        <Label x={BOX.x + BOX.w / 2} y={H - 8} size={11.5}>
          angle θ (rad). Filled: hanging, stable; open: inverted, unstable
        </Label>
        <g clipPath={`url(#${clipId})`}>
          <path d={pathFrom(px(linLoop))} fill="none" stroke={C.s3} strokeWidth={2.2} strokeDasharray="7 5" strokeLinecap="round" />
          <path d={pathFrom(px(run.nl))} fill="none" stroke={C.s1} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <g style={overLines()}>
          <Label x={startAtRight ? BOX.x + BOX.w - 8 : BOX.x + 8} y={BOX.y + 13} size={11} anchor={startAtRight ? "end" : "start"} color={C.fg} mono>
            {`start (${fx(ic[0])}, ${fx(ic[1])})`}
          </Label>
        </g>
        <rect x={BOX.x} y={BOX.y} width={BOX.w} height={BOX.h} fill="transparent" style={{ cursor: "crosshair" }} onPointerDown={drag} />
        <circle cx={sx(ic[0])} cy={sy(ic[1])} r={8} fill={C.accent} stroke={C.surface} strokeWidth={2.5} style={{ cursor: "grab" }} onPointerDown={drag} />
      </Svg>
      <Plot
        height={140}
        x={{ label: "time (in units of √(L/g))", domain: [0, T_END] }}
        y={{ label: "θ (rad)", domain: [-6.5, 6.5], ticks: 4 }}
        series={[
          { points: run.th, color: 1, label: "real pendulum" },
          { points: run.thLin, color: 3, dashed: true, label: "linear model" },
        ]}
        legend
      />
    </Figure>
  );
}
