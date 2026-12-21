import { useMemo, useState } from "react";
import { C, DEG, Figure, Label, M, Readout, Slider, Svg, clamp } from "../lib";
import { IDENTITY, col, fx, quatFromAxisAngle, quatToMat, scale, type V3 } from "./_rot3d";
import { ROCKET_COLORS, arrow3, line, makeView, place, renderScene, rocketModel, sweep, useOrbit, Sized, type Item } from "./_scene3d";

/**
 * Axis–angle ↔ unit quaternion: q = [cos(θ/2), sin(θ/2)·n̂] (Hamilton, scalar first).
 * The faint rocket is the reference attitude; the solid one has been turned by θ about n̂.
 * The angle slider runs to 720° to show the double cover: θ and θ + 360° give the same
 * attitude but opposite quaternions.
 */

const W = 660;
const H = 380;
// On a narrow screen the side panel moves below the 3-D view instead of shrinking with it.
const SCENE_W = 444;
const PANEL_H = 250;
const MODEL = rocketModel();
const GHOST: Record<string, string> = { default: C.faint };

export default function QuaternionRotation({
  heading: heading0 = 45,
  tilt: tilt0 = 35,
  angle: angle0 = 120,
}: {
  heading?: number;
  tilt?: number;
  angle?: number;
}) {
  const [heading, setHeading] = useState(clamp(heading0, 0, 360));
  const [tilt, setTilt] = useState(clamp(tilt0, -90, 90));
  const [angle, setAngle] = useState(clamp(angle0, 0, 720));
  const orbit = useOrbit(150, 22, true);

  // Axis direction: `heading` from x towards y in the x–y plane, `tilt` out of that plane towards +z.
  const n: V3 = useMemo(
    () => [Math.cos(tilt * DEG) * Math.cos(heading * DEG), Math.cos(tilt * DEG) * Math.sin(heading * DEG), Math.sin(tilt * DEG)],
    [heading, tilt],
  );
  const q = useMemo(() => quatFromAxisAngle(n, angle * DEG), [n, angle]);
  const R = useMemo(() => quatToMat(q), [q]);
  // Laps of 360°: one lap flips the sign of q, two laps (720°) bring it back.
  const full = angle >= 720;
  const wrapped = angle >= 360 && !full;
  const same = angle % 360;

  const scene = useMemo(() => {
    const view = makeView({ az: orbit.cam.az, el: orbit.cam.el, up: [0, 0, -1], cx: 222, cy: 188, scale: 96, dist: 10 });
    const items: Item[] = [];
    const ref: [V3, string][] = [
      [[1, 0, 0], "x"],
      [[0, 1, 0], "y"],
      [[0, 0, 1], "z"],
    ];
    for (const [d, name] of ref) items.push(...arrow3([0, 0, 0], scale(d, 1.72), C.faint, { width: 1.3, label: name, size: 12, head: 7, bold: false }));

    // The reference attitude, as a ghost.
    items.push(...place(MODEL, IDENTITY, GHOST, { opacity: 0.2 }));
    // The rotation axis.
    items.push(...line(scale(n, -1.7), [0, 0, 0], C.accent2, { width: 1.6, n: 10, dash: "5 4", opacity: 0.9 }));
    // Along a reference axis the two arrows and their names would land on each other: draw this one in front, its name beside it.
    const onAxis = Math.max(...n) > 0.97;
    items.push(...arrow3([0, 0, 0], scale(n, 1.7), C.accent2, { width: 2.6, label: "n", n: 10, head: 10, side: onAxis ? 13 : 0, bias: onAxis ? 0.1 : 0 }));
    // Paths swept by the nose and by the belly fin.
    const shown = Math.min(angle, 360) * DEG;
    items.push(...sweep([1.15, 0, 0], n, shown, C.s1, { width: 1.5, opacity: 0.85, dash: "3 3" }));
    items.push(...sweep([-0.9, 0, 0.46], n, shown, C.accent, { width: 1.2, opacity: 0.6, dash: "2 3" }));
    // The rotated body with its nose axis.
    items.push(...place(MODEL, R, ROCKET_COLORS));
    items.push(...arrow3([0, 0, 0], scale(col(R, 0), 1.36), C.s1, { width: 2.2, n: 10 }));
    return renderScene(view, items);
  }, [n, R, angle, orbit.cam.az, orbit.cam.el]);

  const px = 462;
  const half = (angle / 2) * DEG;
  const rows: [string, string, string][] = [
    ["w", fx(q[0], 3), C.fg],
    ["x", fx(q[1], 3), C.s1],
    ["y", fx(q[2], 3), C.s3],
    ["z", fx(q[3], 3), C.s2],
  ];

  return (
    <Figure
      title="One axis, one angle, four numbers"
      caption={
        <>
          Pick an axis <M>{"\\hat{\\mathbf n}"}</M> and turn the rocket about it. The quaternion is{" "}
          <M>{"q = [\\cos\\tfrac{\\theta}{2},\\ \\sin\\tfrac{\\theta}{2}\\,\\hat{\\mathbf n}]"}</M>: watch <M>{"w"}</M> fall as the angle grows.{" "}
          <strong>Push the angle past 360°</strong>: the rocket is back where it was, but every component of <M>{"q"}</M> has changed sign. Drag the
          picture to look around.
        </>
      }
      readouts={
        <>
          <Readout label={<M>{"\\hat{\\mathbf n}"}</M>} value={`(${fx(n[0], 2)}, ${fx(n[1], 2)}, ${fx(n[2], 2)})`} />
          <Readout label={<M>{"\\cos(\\theta/2)"}</M>} value={fx(Math.cos(half), 3)} />
          <Readout label={<M>{"\\sin(\\theta/2)"}</M>} value={fx(Math.sin(half), 3)} />
          <Readout
            label="Same attitude as"
            value={full ? "θ = 0°, with the same q" : wrapped ? `θ = ${same.toFixed(0)}°, with −q` : `θ = ${(angle + 360).toFixed(0)}°, with −q`}
            tone={wrapped ? "warn" : full ? "good" : "default"}
          />
        </>
      }
      controls={
        <>
          <Slider label="Axis heading" value={heading} onChange={setHeading} min={0} max={360} step={5} unit="°" format={(v) => v.toFixed(0)} />
          <Slider label="Axis tilt to z" value={tilt} onChange={setTilt} min={-90} max={90} step={5} unit="°" format={(v) => fx(v, 0)} />
          <Slider label={<>Angle <M>{"\\theta"}</M></>} value={angle} onChange={setAngle} min={0} max={720} step={5} unit="°" format={(v) => v.toFixed(0)} />
        </>
      }
    >
      <Sized>
        {(boxWidth) => {
          const narrow = boxWidth < 520;
          return (
      <Svg interactive width={narrow ? SCENE_W : W} height={narrow ? H + PANEL_H : H} label="A rocket rotated about a chosen axis, with a ghost of its starting attitude, beside the four components of the quaternion">
        <rect x={0} y={0} width={SCENE_W} height={H} fill="transparent" style={{ cursor: "grab" }} onPointerDown={orbit.onPointerDown} />
        <g pointerEvents="none">{scene}</g>

        <g transform={narrow ? `translate(${SCENE_W / 2 - (px + 100)}, ${H - 60})` : undefined}>
        <Label x={px + 100} y={92} size={12.5} color={C.fg} bold>
          Unit quaternion q
        </Label>
        <Label x={px + 100} y={110} size={11} color={C.faint}>
          scalar first: [w, x, y, z]
        </Label>
        {rows.map(([name, value, color], i) => {
          const y = 140 + i * 30;
          const v = q[i]!;
          const bar = 50 * clamp(v, -1, 1);
          return (
            <g key={name}>
              <Label x={px + 8} y={y} size={13} color={color} bold>
                {name}
              </Label>
              <Label x={px + 78} y={y} size={13} color={color} anchor="end" mono>
                {value}
              </Label>
              {/* a signed bar: right of the centre line is positive */}
              <line x1={px + 90} x2={px + 190} y1={y} y2={y} stroke={C.grid} strokeWidth={6} strokeLinecap="round" />
              <line x1={px + 140} x2={px + 140 + bar} y1={y} y2={y} stroke={color} strokeWidth={6} opacity={0.9} />
              <line x1={px + 140} x2={px + 140} y1={y - 8} y2={y + 8} stroke={C.faint} strokeWidth={1} />
            </g>
          );
        })}
        <Label x={px + 100} y={268} size={11} color={C.faint}>
          w² + x² + y² + z² = 1, always
        </Label>
        {wrapped && (
          <Label x={px + 100} y={298} size={12} color={C.warn} bold>
            {`second lap: this is −q of θ = ${same.toFixed(0)}°`}
          </Label>
        )}
        {full && (
          <Label x={px + 100} y={298} size={12} color={C.good} bold>
            two full turns: back to +q
          </Label>
        )}
        </g>
      </Svg>
          );
        }}
      </Sized>
    </Figure>
  );
}
