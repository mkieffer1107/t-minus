import { useState } from "react";
import { Arrow, C, DEG, Figure, G0, Label, M, Readout, Slider, Svg, arcPath, clamp } from "../lib";

/**
 * Free-body diagram of a Falcon 9 during first-stage flight.
 * Thrust pushes along the body, weight pulls straight down, drag pushes back.
 * Newton's second law in two components gives the acceleration along and
 * across the flight path; the bar underneath shows where the thrust goes.
 */

const F_MAX = 7607; // kN, nine Merlins at sea level
const M0 = 549; // t at liftoff
const MP = 411; // t of first-stage propellant
const D_MAX = 400; // kN

const W = 640;
const H = 404;
const OX = 280;
const OY = 118;
const HALF = 80; // half-length of the drawn rocket
const TAIL = 88; // engine exit, measured back from the centre
const FS = 0.014; // px per kN for the force arrows
const DRAG_ZOOM = 5; // the drag arrow is drawn 5x too long (so it still fits when flying straight up)
const AS = 5; // px per m/s² for the acceleration arrow
const A_CAP = 92; // px: longer acceleration arrows are shortened (and say so)
const AX = 535;
const AY = 190;
const BAR_X = 62;
const BAR_W = 540;
const BS = BAR_W / F_MAX;

const kN = (v: number) => `${Math.round(v).toLocaleString("en-US")} kN`;

export default function FreeBodyRocket({
  throttle: throttle0 = 100, burned: burned0 = 0, angle: angle0 = 90, drag: drag0 = 0,
}: { throttle?: number; burned?: number; angle?: number; drag?: number }) {
  const [throttle, setThrottle] = useState(clamp(throttle0, 40, 100));
  const [burned, setBurned] = useState(clamp(burned0, 0, 100));
  const [angle, setAngle] = useState(clamp(angle0, 0, 90));
  const [drag, setDrag] = useState(clamp(drag0, 0, D_MAX));

  const mass = M0 - (burned / 100) * MP; // t
  const thrust = (throttle / 100) * F_MAX; // kN
  const weight = mass * G0; // kN (t × m/s²)
  const sin = Math.sin(angle * DEG);
  const cos = Math.cos(angle * DEG);
  const gravityAlong = weight * sin; // kN of weight pulling back along the path
  const netAlong = thrust - drag - gravityAlong; // kN
  const short = netAlong < 0;
  // Nothing burned, no drag, pointing up: the rocket is still on the pad. If its thrust cannot lift it, the pad
  // holds it up, so it does not move and the crew feel the 1 g of sitting on the ground.
  const held = short && angle > 87 && burned === 0 && drag === 0;
  const aAlong = held ? 0 : netAlong / mass; // m/s² (kN / t)
  const aAcross = held || Math.abs(cos) < 1e-9 ? 0 : G0 * cos; // m/s², towards the ground (exactly 0 when vertical)
  const tw = thrust / weight;
  const gLoad = held ? 1 : (thrust - drag) / weight;

  // unit vectors in screen coordinates: along the body, and across it (towards the ground side)
  const ax = cos;
  const ay = -sin;
  const px = sin;
  const py = cos;
  const at = (d: number, across = 0): [number, number] => [OX + ax * d + px * across, OY + ay * d + py * across];

  const [ex, ey] = at(-TAIL - 3);
  const [tx, ty] = at(-TAIL - 3 - thrust * FS);
  // Labels sit clear of their arrows and of the rocket: above the arrow's head when it is nearly level, beside its foot when steep.
  const level = angle < 45;
  const [tlx, tly] = level ? [ex - 8, ey - 13] : [tx - 8, ty - 2];
  const [nx, ny] = at(HALF + 3);
  const [dx, dy] = at(HALF + 3 + drag * FS * DRAG_ZOOM);
  const [dlx, dly] = angle < 20 ? [nx - 4, dy - 13] : at(HALF + 3 + (drag * FS * DRAG_ZOOM) / 2, -12);
  const wy = OY + weight * FS;
  const tilted = angle >= 3 && angle <= 87;
  const [cax, cay] = at(-gravityAlong * FS);
  const [cpx, cpy] = at(0, weight * cos * FS);

  // acceleration inset
  const accX = aAlong * ax + aAcross * px;
  const accY = aAlong * ay + aAcross * py;
  const aMag = Math.hypot(aAlong, aAcross);
  // Scale for the inset: 5 px per m/s², shrunk as a whole if the arrow would leave the panel.
  const aScale = aMag * AS > A_CAP ? A_CAP / aMag : AS;
  const capped = aScale < AS;
  // Put the magnitude under the origin (and under the tip of the component across the path), unless the arrow itself
  // points down there. Above the origin, a steep path line would run through it: then it goes to the left.
  const above = accY * aScale > 24;
  const ly = above ? AY - 30 : AY + Math.max(46, aAcross * py * aScale + 16);
  const lyLeft = above && angle > 25;

  const share = (v: number) => `${Math.round((v / thrust) * 100)}%`;

  return (
    <Figure
      title="Free-body diagram of a rocket in flight"
      caption={
        <>
          Start at liftoff, straight up: 71% of the thrust only holds the rocket up. Now <strong>burn propellant</strong> and watch
          the weight arrow shrink while the thrust stays put. Then <strong>tilt the flight path</strong>: less of the weight pulls
          back along the path, and the part across the path bends it over. Thrust is held at its sea-level value; the real engines
          gain about 8% as the air thins.
        </>
      }
      readouts={
        <>
          <Readout label="Thrust ÷ weight" value={tw} sig={3} tone={tw < 1 ? "bad" : "default"} />
          <Readout label="Along the path" value={aAlong} unit="m/s²" sig={3} tone={short ? "bad" : "accent"} />
          <Readout label="Across the path" value={aAcross} unit="m/s²" sig={3} />
          <Readout label="Crew feel" value={gLoad} unit="g" sig={3} tone={gLoad > 4 ? "warn" : "default"} />
        </>
      }
      controls={
        <>
          <Slider label="Throttle" value={throttle} onChange={setThrottle} min={40} max={100} step={1} unit="%" format={(v) => v.toFixed(0)} />
          <Slider
            label="Propellant burned"
            value={burned}
            onChange={setBurned}
            min={0}
            max={100}
            step={1}
            format={(v) => `${v.toFixed(0)}% · ${Math.round(M0 - (v / 100) * MP)} t left`}
          />
          <Slider label={<>Flight-path angle <M>{"\\gamma"}</M></>} value={angle} onChange={setAngle} min={0} max={90} step={1} unit="°" format={(v) => v.toFixed(0)} />
          <Slider label="Drag" value={drag} onChange={setDrag} min={0} max={D_MAX} step={10} unit="kN" format={(v) => v.toFixed(0)} />
        </>
      }
    >
      <Svg width={W} height={H} label="Free-body diagram: thrust, weight and drag on a rocket, with the resulting acceleration">
        {/* horizon reference and flight-path angle */}
        <line x1={OX} y1={OY} x2={OX + 64} y2={OY} stroke={C.faint} strokeWidth={1} strokeDasharray="3 4" />
        {angle >= 8 && <path d={arcPath(OX, OY, 30, 0, angle * DEG)} fill="none" stroke={C.faint} strokeWidth={1.1} />}
        <Label
          x={angle < 45 ? OX + 100 : OX + 60 * Math.cos((angle * DEG) / 2) + 8}
          y={angle < 18 ? OY + 20 : angle < 45 ? OY - 14 : OY - 60 * Math.sin((angle * DEG) / 2)}
          size={11}
          color={C.faint}
        >
          {`γ = ${angle.toFixed(0)}°`}
        </Label>

        {/* the rocket, drawn along its flight path */}
        <g transform={`translate(${OX} ${OY}) rotate(${-angle})`}>
          <path d={`M${-HALF},-7L54,-7Q72,-6 ${HALF},0Q72,6 54,7L${-HALF},7Z`} fill={C.surface2} stroke={C.muted} strokeWidth={1.3} />
          <path d={`M20,-7L20,7M-34,-7L-34,7`} stroke={C.faint} strokeWidth={1} />
          <polygon points={`${-HALF},-4 ${-TAIL},-7 ${-TAIL},7 ${-HALF},4`} fill={C.muted} />
        </g>

        {/* weight and, when tilted, its two components */}
        {tilted && (
          <g opacity={0.75}>
            <Arrow x1={OX} y1={OY} x2={cax} y2={cay} color={2} width={1.5} head={7} dashed />
            <Arrow x1={OX} y1={OY} x2={cpx} y2={cpy} color={2} width={1.5} head={7} dashed />
            <line x1={cax} y1={cay} x2={OX} y2={wy} stroke={C.s2} strokeWidth={0.9} strokeDasharray="2 3" />
            <line x1={cpx} y1={cpy} x2={OX} y2={wy} stroke={C.s2} strokeWidth={0.9} strokeDasharray="2 3" />
            {weight * cos * FS > 26 && (
              <Label x={cpx + 8} y={cpy - 2} anchor="start" size={10.5} color={C.s2}>
                mg cos γ
              </Label>
            )}
          </g>
        )}
        <Arrow x1={OX} y1={OY} x2={OX} y2={wy} color={2} width={2.6} />
        <Label x={angle > 80 ? OX - 14 - TAIL * cos : OX + 9} y={angle > 80 ? wy + 13 : wy + 16} anchor={angle > 80 ? "end" : "start"} size={11.5} color={C.s2} bold>
          {`weight ${kN(weight)}`}
        </Label>
        <circle cx={OX} cy={OY} r={3.6} fill={C.fg} stroke={C.surface} strokeWidth={1.2} />

        {/* thrust pushes on the tail; drag pushes on the nose */}
        <Arrow x1={tx} y1={ty} x2={ex} y2={ey} color={1} width={3} head={11} />
        <Label x={tlx} y={tly} anchor="end" size={11.5} color={C.s1} bold>
          {`thrust ${kN(thrust)}`}
        </Label>
        {drag > 0 && (
          <>
            <Arrow x1={dx} y1={dy} x2={nx} y2={ny} color={6} width={2.4} head={8} />
            <Label x={dlx} y={dly} anchor={angle < 20 ? "start" : "end"} size={11} color={C.s6} bold>
              {`drag ${kN(drag)} (drawn ×${DRAG_ZOOM})`}
            </Label>
          </>
        )}

        {/* result: the acceleration vector */}
        <Label x={AX} y={34} size={11} color={C.faint}>
          RESULT
        </Label>
        <Label x={AX} y={50} size={12.5} color={C.fg} bold>
          acceleration
        </Label>
        <line x1={AX - ax * 26} y1={AY - ay * 26} x2={AX + ax * 92} y2={AY + ay * 92} stroke={C.faint} strokeWidth={1} strokeDasharray="3 4" />
        {tilted && (
          <g opacity={0.8}>
            <Arrow x1={AX} y1={AY} x2={AX + aAlong * ax * aScale} y2={AY + aAlong * ay * aScale} color={3} width={1.4} head={6} dashed />
            <Arrow x1={AX} y1={AY} x2={AX + aAcross * px * aScale} y2={AY + aAcross * py * aScale} color={3} width={1.4} head={6} dashed />
          </g>
        )}
        <Arrow x1={AX} y1={AY} x2={AX + accX * aScale} y2={AY + accY * aScale} color={3} width={3} head={11} />
        <circle cx={AX} cy={AY} r={3.6} fill={C.fg} stroke={C.surface} strokeWidth={1.2} />
        <Label x={lyLeft ? AX - 8 : AX} y={ly} anchor={lyLeft ? "end" : "middle"} size={12} color={C.s3} mono bold>
          {`${aMag.toFixed(1)} m/s²`}
        </Label>
        {capped && (
          <Label x={AX} y={ly + 14} size={10} color={C.faint}>
            arrow shortened to fit
          </Label>
        )}
        {/* On the pad the rocket cannot lift off; in flight (some propellant burned, or moving fast enough to feel drag) it slows down. */}
        {short && angle > 87 && (
          <>
            <Label x={AX} y={AY + 76} size={10.5} color={C.bad}>
              {`${drag > 0 ? "thrust − drag" : "thrust"} < weight:`}
            </Label>
            <Label x={AX} y={AY + 90} size={10.5} color={C.bad}>
              {held ? "no liftoff" : "slowing down"}
            </Label>
          </>
        )}

        {/* where the thrust goes, along the flight path */}
        <Label x={BAR_X - 8} y={349} anchor="end" size={10.5} color={C.faint}>
          thrust
        </Label>
        <rect x={BAR_X} y={342} width={thrust * BS} height={14} rx={3} fill={C.s1} opacity={0.85} />
        <Label x={BAR_X - 8} y={369} anchor="end" size={10.5} color={C.faint}>
          goes to
        </Label>
        <rect x={BAR_X} y={362} width={BAR_W} height={14} rx={3} fill={C.surface2} />
        <rect x={BAR_X} y={362} width={gravityAlong * BS} height={14} rx={3} fill={C.s2} opacity={0.85} />
        <rect x={BAR_X + gravityAlong * BS} y={362} width={drag * BS} height={14} fill={C.s6} opacity={0.9} />
        {!short && <rect x={BAR_X + (gravityAlong + drag) * BS} y={362} width={netAlong * BS} height={14} rx={3} fill={C.s3} opacity={0.85} />}
        <line x1={BAR_X + thrust * BS} y1={338} x2={BAR_X + thrust * BS} y2={380} stroke={C.fg} strokeWidth={1} strokeDasharray="2 2" />
        <Label x={BAR_X} y={392} anchor="start" size={11} color={C.s2} bold>
          {`against gravity ${share(gravityAlong)}`}
        </Label>
        <Label x={BAR_X + BAR_W / 2} y={392} size={11} color={C.s6} bold>
          {`drag ${share(drag)}`}
        </Label>
        <Label x={BAR_X + BAR_W} y={392} anchor="end" size={11} color={short ? C.bad : C.s3} bold>
          {short ? `short by ${kN(-netAlong)}` : `accelerating ${share(netAlong)}`}
        </Label>
      </Svg>
    </Figure>
  );
}
