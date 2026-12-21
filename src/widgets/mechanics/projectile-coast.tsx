import { useState, type ReactNode } from "react";
import { Arrow, C, DEG, Figure, Label, M, PlayControls, Readout, Slider, Svg, clamp, formatNumber, pathFrom, usePlayback, useSvgDrag, labelSize } from "../lib";

/**
 * A booster coasting after engine cutoff, treated as a projectile:
 * flat Earth, constant g, no air. The point is that the horizontal and
 * vertical motions are two separate one-dimensional problems. The dashed
 * line shows where the sea really is once the Earth's curvature is included.
 */

const G = 9.81; // m/s²
const H0 = 70; // km, altitude at cutoff
const R_EARTH_KM = 6371;
const V_MIN = 500;
const V_MAX = 2500;
const A_MAX = 60;
const PLAY_SECONDS = 7;
const STROBE = 20; // s between ghost positions

// drawing: equal scales on both axes
const W = 640;
const H = 344;
const L = 52;
const TOP = 12;
const PAD = 44; // px between the altitude axis and the cutoff point
const S = 0.69; // px per km
const X_MAX = 775; // km
const Y_MAX = 320; // km
const BASE = TOP + Y_MAX * S;
const VS = 0.032; // px per m/s for velocity arrows
const X = (km: number) => L + PAD + km * S;
const Yp = (km: number) => BASE - km * S;

function Sub({ x, y, base, sub, color }: { x: number; y: number; base: string; sub: string; color: string }): ReactNode {
  return (
    <text x={x} y={y} textAnchor="middle" dominantBaseline="middle" className="w-svg-label" fill={color} style={{ fontSize: labelSize(13), fontWeight: 600 }}>
      {base}
      <tspan dy="0.27em" style={{ fontSize: "0.75em" }}>
        {sub}
      </tspan>
    </text>
  );
}

export default function ProjectileCoast({ speed: speed0 = 2200, angle: angle0 = 25 }: { speed?: number; angle?: number }) {
  const [speed, setSpeed] = useState(clamp(speed0, V_MIN, V_MAX));
  const [angle, setAngle] = useState(clamp(angle0, 0, A_MAX));
  const pb = usePlayback({ duration: PLAY_SECONDS });

  const vx = speed * Math.cos(angle * DEG);
  const vy0 = speed * Math.sin(angle * DEG);
  const h0 = H0 * 1000;
  const tFlight = (vy0 + Math.sqrt(vy0 * vy0 + 2 * G * h0)) / G;
  const apogee = (h0 + (vy0 * vy0) / (2 * G)) / 1000; // km
  const tApogee = vy0 / G;
  const range = (vx * tFlight) / 1000; // km
  const curveDrop = (range * range) / (2 * R_EARTH_KM); // km the real surface lies below the flat one

  const pos = (t: number): [number, number] => [(vx * t) / 1000, (h0 + vy0 * t - 0.5 * G * t * t) / 1000];
  const t = clamp((pb.t / PLAY_SECONDS) * tFlight, 0, tFlight);
  const [xNow, hNow] = pos(t);
  const vyNow = vy0 - G * t;

  const path: [number, number][] = [];
  for (let i = 0; i <= 80; i++) {
    const [xk, hk] = pos((tFlight * i) / 80);
    path.push([X(xk), Yp(Math.max(0, hk))]);
  }
  const strobes: [number, number][] = [];
  for (let ts = 0; ts < tFlight && strobes.length < 40; ts += STROBE) strobes.push(pos(ts));

  const curve: [number, number][] = [];
  for (let i = 0; i <= 40; i++) {
    const xk = (X_MAX * i) / 40;
    curve.push([X(xk), Yp(-(xk * xk) / (2 * R_EARTH_KM))]);
  }

  const drag = useSvgDrag((p, phase) => {
    if (phase === "start") pb.reset();
    const dvx = (p.x - X(0)) / VS;
    const dvy = (Yp(H0) - p.y) / VS;
    setSpeed(Math.round(clamp(Math.hypot(dvx, dvy), V_MIN, V_MAX) / 10) * 10);
    setAngle(Math.round(clamp(Math.atan2(dvy, Math.max(dvx, 1e-6)) / DEG, 0, A_MAX)));
  });

  const px = X(xNow);
  const py = Yp(hNow);
  const tipX = X(0) + vx * VS;
  const tipY = Yp(H0) - vy0 * VS;
  const moving = t > 0;
  const xTicks = [0, 100, 200, 300, 400, 500, 600, 700];
  const yTicks = [0, 100, 200, 300];
  const labelRight = X(range) + 76 < W;

  // Where the labels go: clear of the arrows, of the drag handle and of each other.
  const blue = vx * VS;
  const below = -vyNow * VS; // px by which the velocity arrow drops below the blue one
  const apogeeX = X((vx * tApogee) / 1000);
  const apogeeY = Yp(apogee) - 11;
  const byHandle = Math.abs(tipY - apogeeY) < 16 && Math.abs(tipX - apogeeX) < 60;
  const apogeeLeft = byHandle ? tipX + 12 : apogeeX - 50;
  let vxX = px + Math.max(blue * 0.55, 11);
  let vxY = py + 13;
  if (below > 7) {
    vxY = py - 11;
    if (vxX > apogeeLeft - 10 && vxX < apogeeLeft + 112 && vxY - apogeeY < 16) {
      // just past the top the apogee's label is up there: go to the tip of the arrow instead
      vxX = px + blue + 11;
      vxY = py + 2;
    }
  }
  const rangeY = Math.abs(vxY - (BASE - 10)) < 16 && vxX + 10 > X(range) + 14 && vxX - 10 < X(range) + 66 ? vxY - 16 : BASE - 10;
  const seaHit = px + blue > 545 && py + below > BASE + 20;
  const seaEnd = seaHit ? px - 28 : X(X_MAX) - 2;
  const seaDrop = Math.pow((seaEnd - X(0)) / S, 2) / (2 * R_EARTH_KM);

  return (
    <Figure
      title="Coasting after cutoff: a booster as a projectile"
      caption={
        <>
          Drag the tip of the velocity arrow (or use the sliders) to set the booster's velocity at engine cutoff, then press <strong>Coast</strong>.
          The blue arrow <M>{"v_x"}</M> never changes; the green arrow <M>{"v_y"}</M> loses <M>{"9.81\\,\\text{m/s}"}</M> every
          second. The dots are 20 s apart: evenly spaced sideways, bunched at the top. Model: cutoff at 70 km, flat Earth,{" "}
          <span style={{ whiteSpace: "nowrap" }}>
            constant <M>{"g"}</M>,
          </span>{" "}
          no air. The <strong>dashed line</strong> is where the sea really is once the Earth's curve is
          included.
        </>
      }
      readouts={
        <>
          <Readout label={<><M>{"v_x"}</M> (never changes)</>} value={vx} unit="m/s" sig={3} />
          <Readout label={<><M>{"v_y"}</M> now</>} value={vyNow} unit="m/s" sig={3} tone="good" />
          <Readout label="Apogee" value={apogee} unit="km" sig={3} tone="accent" />
          <Readout label="Splashdown" value={range} unit="km downrange" sig={3} />
          <Readout label="Earth curves away by" value={curveDrop} unit="km" sig={2} />
        </>
      }
      controls={
        <>
          <Slider label="Speed at cutoff" value={speed} onChange={setSpeed} min={V_MIN} max={V_MAX} step={10} unit="m/s" format={(v) => formatNumber(v, "int")} />
          <Slider label="Angle above horizontal" value={angle} onChange={setAngle} min={0} max={A_MAX} step={1} unit="°" format={(v) => v.toFixed(0)} />
          <Slider
            label="Time since cutoff"
            value={t}
            onChange={(v) => pb.setT((v / tFlight) * PLAY_SECONDS)}
            min={0}
            max={tFlight}
            step={tFlight / 400}
            unit="s"
            format={(v) => v.toFixed(0)}
          />
          <PlayControls playback={pb} label="Coast" />
        </>
      }
    >
      <Svg interactive width={W} height={H} label="Trajectory of a coasting booster with its horizontal and vertical velocity components">
        {/* axes */}
        <line x1={L} y1={TOP} x2={L} y2={BASE} stroke={C.faint} strokeWidth={1} />
        {yTicks.map((k) => (
          <g key={`y${k}`}>
            <line x1={L} y1={Yp(k)} x2={X(X_MAX)} y2={Yp(k)} stroke={C.grid} strokeWidth={1} />
            <Label x={L - 8} y={Yp(k)} anchor="end" size={10.5} color={C.faint} mono>
              {k}
            </Label>
          </g>
        ))}
        {xTicks.map((k) => (
          <g key={`x${k}`}>
            <line x1={X(k)} y1={H - 38} x2={X(k)} y2={H - 34} stroke={C.faint} strokeWidth={1} />
            <Label x={X(k)} y={H - 26} size={10.5} color={C.faint} mono>
              {k}
            </Label>
          </g>
        ))}
        <Label x={X(X_MAX / 2)} y={H - 9} size={11.5}>
          distance downrange from cutoff (km)
        </Label>
        <text transform={`translate(13 ${(TOP + BASE) / 2}) rotate(-90)`} textAnchor="middle" className="w-svg-label" fill={C.muted} style={{ fontSize: labelSize(11.5) }}>
          altitude (km)
        </text>

        {/* flat sea and the real, curved one */}
        <line x1={L} y1={BASE} x2={X(X_MAX)} y2={BASE} stroke={C.muted} strokeWidth={1.4} />
        <Label x={L - 8} y={Yp(H0)} anchor="end" size={10.5} color={C.faint} mono>
          70
        </Label>
        <path d={pathFrom(curve)} fill="none" stroke={C.s5} strokeWidth={1.3} strokeDasharray="5 4" opacity={0.9} />
        <Label x={seaEnd} y={Yp(-seaDrop) + 10} anchor="end" size={10} color={C.s5}>
          real sea level
        </Label>

        {/* trajectory, strobe positions and their shadows on each axis */}
        <path d={pathFrom(path)} fill="none" stroke={C.fg} strokeWidth={1.6} opacity={0.75} />
        {strobes.map(([xk, hk], i) => (
          <g key={i}>
            <circle cx={X(xk)} cy={Yp(hk)} r={2.6} fill={C.fg} opacity={0.55} />
            <line x1={X(xk)} y1={BASE} x2={X(xk)} y2={BASE + 6} stroke={C.s2} strokeWidth={1.6} />
            <line x1={L - 5} y1={Yp(hk)} x2={L} y2={Yp(hk)} stroke={C.s3} strokeWidth={1.6} />
          </g>
        ))}
        <circle cx={px} cy={BASE + 3} r={3.4} fill={C.s2} />
        <circle cx={L - 2.5} cy={py} r={3.4} fill={C.s3} />

        {/* apogee and splashdown */}
        {/* a flat shot peaks at cutoff itself: no separate apogee to mark */}
        {apogee - H0 >= 3 && (
          <>
            <line x1={apogeeX} y1={Yp(apogee)} x2={apogeeX} y2={BASE} stroke={C.faint} strokeWidth={1} strokeDasharray="2 4" />
            <Label x={byHandle ? apogeeLeft : apogeeX} y={apogeeY} anchor={byHandle ? "start" : "middle"} size={11} color={C.accent} bold>
              {`apogee ${apogee.toFixed(0)} km`}
            </Label>
          </>
        )}
        <path d={`M${X(range) - 9},${BASE - 1}h18l-3,-5h-12z`} fill={C.muted} />
        <Label x={labelRight ? X(range) + 14 : X(range) - 14} y={labelRight ? rangeY : BASE + 15} anchor={labelRight ? "start" : "end"} size={10.5} color={C.muted} mono>
          {`${range.toFixed(0)} km`}
        </Label>

        {/* cutoff point, launch arrow and its drag handle */}
        <Label x={X(0) - 2} y={Yp(H0) + 12} anchor="end" size={10.5} color={C.faint}>
          cutoff
        </Label>
        {moving && <Arrow x1={X(0)} y1={Yp(H0)} x2={tipX} y2={tipY} color={C.faint} width={1.6} dashed />}

        {/* live velocity and its components: the blue one last, since at the top the velocity lies along it */}
        <Arrow x1={px} y1={py} x2={px + blue} y2={py + below} color={1} width={2.6} />
        <Arrow x1={px} y1={py} x2={px} y2={py + below} color={3} width={2.4} />
        <Arrow x1={px} y1={py} x2={px + blue} y2={py} color={2} width={2.4} />
        <Sub x={vxX} y={vxY} base="v" sub="x" color={C.s2} />
        {Math.abs(vyNow) * VS > 14 && <Sub x={px - 13} y={py - vyNow * VS * 0.55} base="v" sub="y" color={C.s3} />}
        <circle cx={px} cy={py} r={4.6} fill={C.fg} stroke={C.surface} strokeWidth={1.5} />

        <circle
          cx={tipX}
          cy={tipY}
          r={7.5}
          fill={C.surface}
          stroke={C.accent}
          strokeWidth={2.2}
          style={{ cursor: "grab" }}
          onPointerDown={drag}
        >
          <title>Drag to set the velocity at cutoff</title>
        </circle>
      </Svg>
    </Figure>
  );
}
