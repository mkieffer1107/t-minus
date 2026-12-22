import { useState } from "react";
import { Arrow, C, Figure, Label, PlayControls, Readout, Slider, Svg, arcPath, usePlayback } from "../lib";
import { X_TOUCH as X_END, neighborsApart, neighborsSlid, stretch as stretchAt } from "./_starlink";

/**
 * A stack of flat satellites let go from a stage that turns end over end, drawn to scale and seen from above: the stage
 * turns flat, and the stack points across the track as the rods let go, so the bodies leave along the orbit. The turn
 * rate, the flat turn and the direction are those of SpaceX's patent US 11,878,820. The sums are in _starlink.ts. The
 * whole picture depends only on the angle x = ωτ the slabs have turned through, and the turn rate only sets how long
 * that takes.
 */
const COUNT = 29;
const THICK = 0.25; // m, an estimate (the lesson says so)
const WIDTH = 4.1; // m
const ADAPTER = 0.7;
const STAGE = { dia: 3.66, tank: 10.2, mount: 0.5, bell: 2.5, throat: 0.7, exit: 3.0, mass: 4500, com: -6 }; // com: from the top of the stage
const SAT_MASS = 575;
/** Height of the common center of mass above the top of the stage. */
const COM = (COUNT * SAT_MASS * (ADAPTER + (COUNT * THICK) / 2) + STAGE.mass * STAGE.com) / (COUNT * SAT_MASS + STAGE.mass);
const RAD = Math.PI / 180;

// The picture: meters → drawing units, with the center of mass at (OX, OY).
const K = 15.4;
const W = 680;
const H = 364;
const OX = 418;
const OY = 112;
const START = 76 * RAD; // the stack's direction at the release, from the horizontal
const U = [Math.cos(START), Math.sin(START)] as const;
const V = [Math.sin(START), -Math.cos(START)] as const;
const place = (r: number, x: number) => [OX + K * r * (U[0] + x * V[0]), OY - K * r * (U[1] + x * V[1])] as const;
const rOf = (i: number) => ADAPTER + (i + 0.5) * THICK - COM;
const R_STAGE = STAGE.com - COM;
/** The pair that the lower drawing enlarges. */
const PAIR = 19;

// The enlarged pair.
const KP = 118;
const HP = 116;
const PX = 100; // left end of the lower slab
const PY = 84; // its top face

/** How many seconds of the release one second of the animation shows. */
const FAST = 3;

export default function StackRelease() {
  const [rate, setRate] = useState(3); // degrees per second
  const omega = rate * RAD;
  // The clock runs in the angle turned, so changing the rate leaves the picture alone.
  const pb = usePlayback({ duration: X_END, speed: omega * FAST });
  const x = Math.min(pb.t, X_END);
  const time = x / omega;
  const end = X_END / omega;
  const turned = x / RAD;
  const tilt = 90 - (START / RAD - turned); // clockwise rotation of a body whose own axis points up

  const stretch = stretchAt(x);
  const slide = neighborsSlid(THICK, x);
  const gap = Math.max(0, neighborsApart(THICK, x) - THICK);
  const touching = gap < 0.0005;

  const top = place(rOf(COUNT - 1), x);
  const bottom = place(rOf(0), x);
  const stage = place(R_STAGE, x);
  // The line through all the centers, from the stage's to 24 units past the outermost satellite's however far it has stretched.
  const past = 24 / (K * stretch);
  const line = [stage, place(rOf(COUNT - 1) + past, x)] as const;
  const old = [place(R_STAGE, 0), place(rOf(COUNT - 1) + 1.6, 0)] as const;

  const slab = (i: number) => {
    const [cx, cy] = place(rOf(i), x);
    const mine = i === PAIR || i === PAIR + 1;
    return (
      <rect
        key={i}
        x={(-WIDTH / 2) * K}
        y={(-THICK / 2) * K}
        width={WIDTH * K}
        height={THICK * K}
        fill={mine ? C.accent : C.surface2}
        stroke={C.fg}
        strokeWidth={0.8}
        transform={`translate(${cx.toFixed(2)} ${cy.toFixed(2)}) rotate(${tilt.toFixed(2)})`}
      />
    );
  };

  return (
    <Figure
      title="Letting go of a stack"
      caption={
        <>
          A stage and 29 satellites, drawn to scale and seen from above, from the moment the rods let go until neighbors touch again, three times
          faster than it happens. Below, the two orange ones nearly eight times larger, as the lower one sees it. Every body goes straight ahead, as
          the dotted lines show, and keeps turning. The dashed line is the stack's old direction. Follow the thin one: all the centers stay on it,
          evenly spaced, and the distance between them keeps growing even while the clear space closes again. Then try another turn rate. The
          pictures stay the same, and only the time they take changes. (The thickness and the mass left in the stage are my estimates.)
        </>
      }
      readouts={
        <>
          <Readout label="Since the release" value={`${time.toFixed(0)}`} unit="s" />
          <Readout label="Each slab has turned" value={`${turned.toFixed(0)}`} unit="°" />
          <Readout label="Between neighbors' centers" value={`${(THICK * stretch * 100).toFixed(1)}`} unit="cm" tone="accent" />
          <Readout label="Clear space" value={touching ? "touching" : `${(gap * 100).toFixed(1)}`} unit={touching ? undefined : "cm"} />
        </>
      }
      controls={
        <>
          <Slider label="Time" value={time} onChange={(v) => pb.setT(v > 0.999 * end ? X_END : v * omega)} min={0} max={end} step={end / 400.001} unit="s" format={(v) => v.toFixed(0)} />
          <Slider label="Turn rate" value={rate} onChange={setRate} min={1} max={5} step={0.1} unit="°/s" format={(v) => v.toFixed(1)} />
          <PlayControls playback={pb} label={x >= X_END ? "Again" : x > 0 ? undefined : "Let go"} />
        </>
      }
    >
      <Svg width={W} height={H} label={`Seen from above, to scale: a rocket stage and a stack of 29 flat satellites ${time.toFixed(0)} seconds after the release. The satellites lie on one straight line, ${(THICK * stretch * 100).toFixed(0)} centimeters from center to center.`}>
        {/* the direction the stack had, and the line it lies on now */}
        {x > 0.05 && <line x1={old[0][0]} y1={old[0][1]} x2={old[1][0]} y2={old[1][1]} stroke={C.faint} strokeWidth={1} strokeDasharray="4 4" />}
        {/* the straight paths of the first and the last satellite, and of the stage */}
        {x > 0.05 &&
          ([[rOf(COUNT - 1), top], [rOf(0), bottom], [R_STAGE, stage]] as const).map(([r, now], k) => {
            const from = place(r, 0);
            return <line key={k} x1={from[0]} y1={from[1]} x2={now[0]} y2={now[1]} stroke={C.accent2} strokeWidth={1.1} strokeDasharray="1.5 4" strokeLinecap="round" />;
          })}
        {/* the stage, drawn about its own center of mass with its nose up */}
        <g transform={`translate(${stage[0].toFixed(2)} ${stage[1].toFixed(2)}) rotate(${tilt.toFixed(2)}) scale(${K})`} stroke={C.fg} strokeWidth={1.3 / K} strokeLinejoin="round">
          {/* top of the stage is at y = com (up is negative) */}
          <polygon
            points={`-0.8,${STAGE.com + STAGE.tank} 0.8,${STAGE.com + STAGE.tank} ${STAGE.throat / 2},${STAGE.com + STAGE.tank + STAGE.mount} ${-STAGE.throat / 2},${STAGE.com + STAGE.tank + STAGE.mount}`}
            fill={C.surface}
          />
          <polygon
            points={`${-STAGE.throat / 2},${STAGE.com + STAGE.tank + STAGE.mount} ${STAGE.throat / 2},${STAGE.com + STAGE.tank + STAGE.mount} ${STAGE.exit / 2},${STAGE.com + STAGE.tank + STAGE.mount + STAGE.bell} ${-STAGE.exit / 2},${STAGE.com + STAGE.tank + STAGE.mount + STAGE.bell}`}
            fill={C.surface2}
          />
          <rect x={-STAGE.dia / 2} y={STAGE.com} width={STAGE.dia} height={STAGE.tank} rx={0.25} fill={C.surface} />
          <line x1={-STAGE.dia / 2} y1={STAGE.com + 6.6} x2={STAGE.dia / 2} y2={STAGE.com + 6.6} strokeWidth={0.8 / K} />
          <line x1={-STAGE.dia / 2} y1={STAGE.com + 1.1} x2={STAGE.dia / 2} y2={STAGE.com + 1.1} strokeWidth={0.8 / K} />
          <polygon points={`${-1.6},${STAGE.com} ${1.6},${STAGE.com} ${1.15},${STAGE.com - ADAPTER} ${-1.15},${STAGE.com - ADAPTER}`} fill={C.surface2} />
        </g>
        {Array.from({ length: COUNT }, (_, i) => slab(i))}
        {/* the line through all the centers, on top so that it can be followed across the slabs */}
        <line x1={line[0][0]} y1={line[0][1]} x2={line[1][0]} y2={line[1][1]} stroke={C.muted} strokeWidth={0.9} />
        <circle cx={stage[0]} cy={stage[1]} r={2.2} fill={C.muted} />
        {x <= 0.05 && (
          <g>
            <path d={arcPath(OX, OY, 104, 62 * RAD, 33 * RAD)} fill="none" stroke={C.accent2} strokeWidth={2} />
            <Arrow x1={OX + 104 * Math.cos(33 * RAD)} y1={OY - 104 * Math.sin(33 * RAD)} x2={OX + 104 * Math.cos(25 * RAD)} y2={OY - 104 * Math.sin(25 * RAD)} color={C.accent2} width={2} head={9} />
            <Label x={OX + 104} y={OY - 40} anchor="start" size={12} color={C.accent2}>{`turning, ${rate.toFixed(1)}°/s`}</Label>
          </g>
        )}
        {/* the common center of mass, about which it was all turning */}
        <g stroke={C.fg} strokeWidth={1.4}>
          <circle cx={OX} cy={OY} r={4.2} fill={C.surface} />
          <line x1={OX - 7} y1={OY} x2={OX + 7} y2={OY} />
          <line x1={OX} y1={OY - 7} x2={OX} y2={OY + 7} />
        </g>
        <line x1={OX + 9} y1={OY + 9} x2={OX + 50} y2={OY + 50} stroke={C.muted} strokeWidth={0.8} />
        <Label x={OX + 54} y={OY + 57} anchor="start" size={12}>center of mass</Label>
        {/* which way the orbit goes, in the empty corner */}
        <Arrow x1={26} y1={H - 60} x2={26 + 84 * V[0]} y2={H - 60 - 84 * V[1]} color={C.muted} width={1.4} head={8} />
        <Label x={26} y={H - 80} anchor="start" size={12}>along the orbit</Label>
        {/* scale bar */}
        <line x1={W - 20 - 5 * K} y1={H - 18} x2={W - 20} y2={H - 18} stroke={C.muted} strokeWidth={2} />
        <Label x={W - 20 - 5 * K - 8} y={H - 18} anchor="end" size={12} mono>5 m</Label>
      </Svg>
      <Svg width={W} height={HP} label={`The two orange satellites enlarged, seen from the lower one: ${touching ? "touching" : `${(gap * 100).toFixed(1)} centimeters of clear space between them`}, the upper one ${Math.abs(slide * 100).toFixed(0)} centimeters to the side.`}>
        <rect x={PX} y={PY} width={WIDTH * KP} height={THICK * KP} fill={C.surface2} stroke={C.accent} strokeWidth={1.6} />
        <rect x={PX + slide * KP} y={PY - gap * KP - THICK * KP} width={WIDTH * KP} height={THICK * KP} fill={C.surface2} stroke={C.accent} strokeWidth={1.6} />
        {gap * KP > 5 && (
          <>
            <Arrow x1={PX + WIDTH * KP + 16} y1={PY + 16} x2={PX + WIDTH * KP + 16} y2={PY} color={C.muted} width={1.2} head={6} />
            <Arrow x1={PX + WIDTH * KP + 16} y1={PY - gap * KP - 16} x2={PX + WIDTH * KP + 16} y2={PY - gap * KP} color={C.muted} width={1.2} head={6} />
          </>
        )}
        <Label x={PX + WIDTH * KP + 26} y={PY - (gap * KP) / 2} anchor="start" size={12} mono>
          {touching ? "0" : `${(gap * 100).toFixed(1)}`} cm
        </Label>
      </Svg>
    </Figure>
  );
}
