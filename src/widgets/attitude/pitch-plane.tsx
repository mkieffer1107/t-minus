import { useMemo, useState, type ReactNode } from "react";
import { Arrow, C, DEG, Figure, Label, M, Plot, Readout, Slider, Svg, clamp, formatNumber, labelSize, pathFrom } from "../lib";
import { fx } from "./_rot3d";

/**
 * The pitch-plane model of the Hopper H-1, drawn as moments about the CG.
 *
 * Sign conventions (the same as the rocket-6dof and tvc-control lessons):
 *   - θ is pitch from the vertical, positive tilting the nose to the right (clockwise on screen);
 *   - the flight path is vertical, so the angle of attack α equals θ;
 *   - δ is positive when it pitches the nose in the +θ direction: the nozzle swings to the right,
 *     the thrust line tilts left, and its sideways component pushes the tail left;
 *   - l_cp is the distance of the centre of pressure AHEAD of the CG (negative = behind).
 *
 *   I θ̈ = F l_cg δ + N_α l_cp α,   μ_c = F l_cg / I,   μ_α = N_α l_cp / I.
 */

const F = 30_000; // N
const I = 9_000; // kg·m²
const L_CG = 3.0; // m, gimbal pivot to CG
const RHO = 1.225; // kg/m³, sea level
const AREA = Math.PI * 0.6 * 0.6; // m², reference area (body cross-section)
const CNA = 2.0; // per rad, normal-force slope coefficient of a finless nose + body (approximate)
const MU_C = (F * L_CG) / I;

const W = 660;
const H = 330;
const CX = 230;
const CY = 164;
const K = 29; // px per metre
const R_BODY = 0.6;
const M_FLOOR = 1_500; // N·m: the moment scale never shrinks below this, so tiny moments stay small
const T_END = 3;

/** Clockwise-positive moment arc around (cx, cy). */
function MomentArc({ cx, cy, r, moment, mRef, color }: { cx: number; cy: number; r: number; moment: number; mRef: number; color: string }) {
  const mag = Math.abs(moment);
  if (mag < 1) return null;
  const span = clamp(mag / mRef, 0.1, 1) * 140 * DEG;
  const dir = Math.sign(moment);
  // Clockwise arcs sit on the right of the CG, counter-clockwise on the left; both run downwards.
  const centre = dir > 0 ? 90 * DEG : 270 * DEG;
  const start = centre - (dir * span) / 2;
  const pts: [number, number][] = [];
  const n = 40;
  for (let i = 0; i <= n; i++) {
    const p = start + (dir * span * i) / n;
    pts.push([cx + r * Math.sin(p), cy - r * Math.cos(p)]);
  }
  const end = start + dir * span;
  const ex = cx + r * Math.sin(end);
  const ey = cy - r * Math.cos(end);
  // Tangent in the direction of travel.
  const tx = dir * Math.cos(end);
  const ty = dir * Math.sin(end);
  const h = 9;
  const w = 4.5;
  const head = `${(ex + tx * 3).toFixed(1)},${(ey + ty * 3).toFixed(1)} ${(ex - tx * h - ty * w).toFixed(1)},${(ey - ty * h + tx * w).toFixed(1)} ${(ex - tx * h + ty * w).toFixed(1)},${(ey - ty * h - tx * w).toFixed(1)}`;
  return (
    <g>
      <path d={pathFrom(pts)} fill="none" stroke={color} strokeWidth={2.4} strokeLinecap="round" />
      <polygon points={head} fill={color} />
    </g>
  );
}

/** A symbol with a subscript, inside a label. */
const sub = (base: string, index: string): ReactNode => (
  <>
    {base}
    <tspan dy="0.27em" style={{ fontSize: "0.75em" }}>
      {index}
    </tspan>
    <tspan dy="-0.2em">{"\u200b"}</tspan>
  </>
);

/** The name of a point on the axis, inside the body: a halo keeps the dashed thrust line clear of the letters. */
function PointName({ at, color, children }: { at: [number, number]; color: string; children: string }) {
  return (
    <text x={at[0]} y={at[1]} textAnchor="middle" dominantBaseline="middle" className="w-svg-label" fill={color} stroke={C.surface2} strokeWidth={4} style={{ fontSize: labelSize(11.5), fontWeight: 650, paintOrder: "stroke" }}>
      {children}
    </text>
  );
}

export default function PitchPlane({
  alpha: alpha0 = 4,
  delta: delta0 = 0,
  lcp: lcp0 = 2,
  speed: speed0 = 50,
}: {
  alpha?: number;
  delta?: number;
  lcp?: number;
  speed?: number;
}) {
  const [alpha, setAlpha] = useState(clamp(alpha0, -10, 10));
  const [delta, setDelta] = useState(clamp(delta0, -8, 8));
  const [lcp, setLcp] = useState(clamp(lcp0, -2, 3));
  const [speed, setSpeed] = useState(clamp(speed0, 0, 100));

  const q = 0.5 * RHO * speed * speed;
  const nAlpha = q * AREA * CNA; // N per rad
  const muA = (nAlpha * lcp) / I;
  const a = alpha * DEG;
  const d = delta * DEG;
  const mControl = F * L_CG * d;
  const mAero = nAlpha * lcp * a;
  const thetaDD = (mControl + mAero) / I;

  const response = useMemo(() => {
    const pts: [number, number][] = [];
    const n = 150;
    const forced = Math.abs(muA) > 1e-6 ? (MU_C * d) / muA : 0;
    for (let i = 0; i <= n; i++) {
      const t = (T_END * i) / n;
      let th: number;
      if (muA > 1e-6) th = (a + forced) * Math.cosh(Math.sqrt(muA) * t) - forced;
      else if (muA < -1e-6) th = (a + forced) * Math.cos(Math.sqrt(-muA) * t) - forced;
      else th = a + 0.5 * MU_C * d * t * t;
      const deg = th / DEG;
      pts.push([t, Math.abs(deg) <= 45 ? deg : Number.NaN]);
    }
    return pts;
  }, [a, d, muA]);

  // Body-frame point (s along the axis from the CG towards the nose, n to the right of the nose) → screen.
  const th = a; // flight path vertical: θ = α
  const ax = Math.sin(th);
  const ay = -Math.cos(th);
  const nx = Math.cos(th);
  const ny = Math.sin(th);
  const P = (s: number, n: number): [number, number] => [CX + K * (s * ax + n * nx), CY + K * (s * ay + n * ny)];
  const pts = (list: [number, number][]) => list.map(([s, n]) => P(s, n).map((v) => v.toFixed(1)).join(",")).join(" ");

  const body: [number, number][] = [
    [-L_CG, -R_BODY],
    [4.0, -R_BODY],
    [4.55, -0.38],
    [5.0, 0],
    [4.55, 0.38],
    [4.0, R_BODY],
    [-L_CG, R_BODY],
  ];
  // Nozzle: from the pivot, pointing along −(thrust direction) = (−cos δ, +sin δ) in (s, n).
  const ns = -Math.cos(d);
  const nn = Math.sin(d);
  const ps = -nn; // unit vector across the nozzle axis, in (s, n)
  const pn = ns;
  const nozzle: [number, number][] = [
    [-L_CG + 0.15 * ps, 0.15 * pn],
    [-L_CG - 0.15 * ps, -0.15 * pn],
    [-L_CG + 0.95 * ns - 0.42 * ps, 0.95 * nn - 0.42 * pn],
    [-L_CG + 0.95 * ns + 0.42 * ps, 0.95 * nn + 0.42 * pn],
  ];
  // Thrust line of action, drawn through the pivot.
  const thrustFrom = P(-L_CG + 2.3 * ns, 2.3 * nn);
  const thrustTo = P(-L_CG + 1.15 * ns, 1.15 * nn);
  const lineFar = P(-L_CG - 7.6 * ns, -7.6 * nn);
  const pivot = P(-L_CG, 0);

  // Normal force at the CP, acting towards +n for α > 0, drawn arriving at the body surface.
  const nForce = nAlpha * a;
  const nLen = Math.abs(nForce) < 0.5 ? 0 : clamp(Math.abs(nForce) / 150, 0.35, 2.4);
  const side = Math.sign(nForce);
  const cp = P(lcp, 0);
  const toNose = lcp < 0 ? -1 : 1; // the names CP and CG go on the far sides of their marks, which can meet
  const nFrom = P(lcp, -side * (R_BODY + nLen));
  const nTo = P(lcp, -side * R_BODY);
  const nLabel = P(lcp, -side * (R_BODY + nLen + 0.2));

  const stable = muA < -1e-6;
  const neutral = Math.abs(muA) <= 1e-6;
  const tDouble = muA > 1e-6 ? Math.LN2 / Math.sqrt(muA) : Number.NaN;
  const period = stable ? (2 * Math.PI) / Math.sqrt(-muA) : Number.NaN;

  // Moment bars, right-hand panel.
  const bx = 540;
  // Scale arcs and bars to the largest moment on show, so the balance between them is always visible.
  const mRef = 1.05 * Math.max(M_FLOOR, Math.abs(mControl), Math.abs(mAero), Math.abs(mControl + mAero));
  const bw = 100 / mRef;
  const bars: [string, ReactNode, number, string][] = [
    ["control", <>control: F·{sub("l", "cg")}·δ</>, mControl, C.accent],
    ["aero", <>aero: {sub("N", "α")}·{sub("l", "cp")}·α</>, mAero, C.warn],
    ["net", "net: the sum", mControl + mAero, C.fg],
  ];

  return (
    <Figure
      title="Moments on a rocket in the pitch plane"
      caption={
        <>
          The test rocket climbs straight up, so its angle of attack equals its tilt. With the center of pressure <strong>ahead</strong> of the CG the
          aerodynamic moment pushes the nose further over. <strong>Find the gimbal angle that makes the net moment zero</strong>, then nudge the tilt:
          the balance does not hold, and the plot shows how fast it runs away. Move the CP behind the CG, or set the speed to zero, and compare.
        </>
      }
      readouts={
        <>
          <Readout label={<M>{"\\mu_c = F l_{cg}/I"}</M>} value={MU_C.toFixed(1)} unit="s⁻²" />
          <Readout label={<M>{"\\mu_\\alpha = N_\\alpha l_{cp}/I"}</M>} value={fx(muA, 3)} unit="s⁻²" tone={muA > 1e-6 ? "warn" : stable ? "good" : "default"} />
          <Readout label={<M>{"\\ddot\\theta"}</M>} value={fx(thetaDD / DEG, 1)} unit="°/s²" />
          <Readout
            label={stable ? "Stable: oscillation period" : neutral ? "Aerodynamic moment" : "Time to double"}
            value={neutral ? "none (neutral)" : stable ? `${period.toFixed(1)} s` : `${tDouble.toFixed(2)} s`}
            tone={stable ? "good" : neutral ? "default" : "bad"}
          />
        </>
      }
      controls={
        <>
          <Slider label={<>Tilt <M>{"\\theta = \\alpha"}</M></>} value={alpha} onChange={setAlpha} min={-10} max={10} step={0.5} unit="°" format={(v) => fx(v, 1)} />
          <Slider label={<>Gimbal <M>{"\\delta"}</M></>} value={delta} onChange={setDelta} min={-8} max={8} step={0.05} unit="°" format={(v) => fx(v, 2)} />
          <Slider label={<>CP ahead of CG, <M>{"l_{cp}"}</M></>} value={lcp} onChange={setLcp} min={-2} max={3} step={0.1} unit="m" format={(v) => fx(v, 1)} />
          <Slider label="Airspeed" value={speed} onChange={setSpeed} min={0} max={100} step={5} unit="m/s" format={(v) => v.toFixed(0)} />
        </>
      }
    >
      <Svg width={W} height={H} label="The test rocket tilted in the pitch plane, with its gimbal, center of gravity, center of pressure, thrust line, normal force and the two moments about the CG">
        {/* vertical reference = flight path */}
        <line x1={CX} y1={14} x2={CX} y2={H - 8} stroke={C.faint} strokeWidth={1.2} strokeDasharray="5 5" />

        {[-1, 1].map((s) => (
          <Arrow key={s} x1={CX + s * 108} y1={22} x2={CX + s * 108} y2={62} color={C.faint} width={1.4} head={7} />
        ))}
        <Label x={CX + 118} y={38} size={11} color={C.faint} anchor="start">
          relative wind
        </Label>
        <Label x={CX + 118} y={53} size={11} color={C.faint} anchor="start">
          velocity ↑ along the gray dashed line
        </Label>

        <polygon points={pts(body)} fill={C.surface2} stroke={C.muted} strokeWidth={1.5} strokeLinejoin="round" />
        <polygon points={pts(nozzle)} fill={C.faint} stroke={C.muted} strokeWidth={1.2} strokeLinejoin="round" />
        {/* thrust line of action (dashed) through the pivot: how far it misses the CG is the lever arm */}
        <line x1={thrustFrom[0]} y1={thrustFrom[1]} x2={lineFar[0]} y2={lineFar[1]} stroke={C.accent} strokeWidth={1.2} strokeDasharray="3 5" opacity={0.8} />
        <circle cx={pivot[0]} cy={pivot[1]} r={3.5} fill={C.fg} />
        <Label x={pivot[0] - 30} y={pivot[1] + 2} size={11} color={C.muted} anchor="end">
          gimbal
        </Label>

        <Arrow x1={thrustFrom[0]} y1={thrustFrom[1]} x2={thrustTo[0]} y2={thrustTo[1]} color={C.accent} width={2.6} label="F" labelAt={0} labelOffset={thrustFrom[0] > CX ? 12 : -12} />

        {/* CG symbol and CP marker */}
        <circle cx={CX} cy={CY} r={7} fill={C.surface} stroke={C.fg} strokeWidth={1.6} />
        <path d={`M${CX - 7},${CY}h14M${CX},${CY - 7}v14`} stroke={C.fg} strokeWidth={1.2} />
        <PointName at={P((-toNose * 19) / K, 0)} color={C.fg}>
          CG
        </PointName>
        <circle cx={cp[0]} cy={cp[1]} r={5} fill={C.warn} />
        <PointName at={P(lcp + (toNose * 16) / K, 0)} color={C.warn}>
          CP
        </PointName>
        {nLen > 0 && <Arrow x1={nFrom[0]} y1={nFrom[1]} x2={nTo[0]} y2={nTo[1]} color={C.warn} width={2.4} />}
        {nLen > 0 && (
          <Label x={nLabel[0]} y={nLabel[1] - 10} size={11.5} color={C.warn} bold>
            {sub("N", "α")}·α
          </Label>
        )}

        <MomentArc cx={CX} cy={CY} r={40} moment={mControl} mRef={mRef} color={C.accent} />
        <MomentArc cx={CX} cy={CY} r={58} moment={mAero} mRef={mRef} color={C.warn} />

        {/* moment balance panel */}
        <Label x={bx} y={92} size={12.5} color={C.fg} bold>
          Moments about the CG
        </Label>
        <Label x={bx} y={109} size={11} color={C.faint}>
          N·m, nose-right positive
        </Label>
        <line x1={bx} y1={122} x2={bx} y2={248} stroke={C.faint} strokeWidth={1} />
        {bars.map(([key, name, m, color], i) => {
          const y = 140 + i * 40;
          const len = clamp(m * bw, -100, 100);
          return (
            <g key={key}>
              <Label x={bx + 6} y={y - 9} size={10.5} color={C.muted} anchor="start">
                {name}
              </Label>
              <line x1={bx} x2={bx + len} y1={y + 6} y2={y + 6} stroke={color} strokeWidth={8} strokeLinecap="butt" />
              <Label x={len >= 0 ? bx - 6 : bx + 6} y={y + 7} size={11} color={color} anchor={len >= 0 ? "end" : "start"} mono>
                {formatNumber(m, "int")}
              </Label>
            </g>
          );
        })}
      </Svg>
      <Plot
        height={170}
        x={{ label: "time (s), gimbal held fixed", domain: [0, T_END] }}
        y={{ label: "pitch θ (°)", domain: [-45, 45], ticks: 4 }}
        series={[{ points: response, color: C.accent2, width: 2.2 }]}
        lines={[{ y: 0, color: C.faint }]}
        hover={false}
      />
    </Figure>
  );
}
