import { useMemo, useState } from "react";
import { C, DEG, Figure, Label, Readout, Segmented, Slider, Svg, clamp } from "../lib";
import { col, dot, fx, mmul, rotAxis, scale, type M3, type V3 } from "./_rot3d";
import { ROCKET_COLORS, arrow3, line, makeView, place, renderScene, ring, rocketModel, useOrbit, Sized, type Item } from "./_scene3d";

/**
 * Yaw, pitch and roll as three nested gimbals.
 *
 * Reference frame: north–east–down. Body frame: x out of the nose, y to the right, z out of the belly.
 * Each rotation is about the vehicle's *own* current axis (yaw about z, pitch about y, roll about x),
 * so the attitude matrix is a product taken left to right in the order the rotations are applied:
 * yaw → pitch → roll gives R = Rz(ψ)·Ry(θ)·Rx(φ). The columns of R are the body axes in N, E, D components.
 * When the middle angle reaches ±90° the first and last axes line up: gimbal lock.
 */

type Axis = 0 | 1 | 2;
type Seq = "ypr" | "rpy" | "pyr";

const SEQS: Record<Seq, { label: string; axes: readonly [Axis, Axis, Axis]; code: string }> = {
  ypr: { label: "yaw → pitch → roll", axes: [2, 1, 0], code: "3-2-1" },
  rpy: { label: "roll → pitch → yaw", axes: [0, 1, 2], code: "1-2-3" },
  pyr: { label: "pitch → yaw → roll", axes: [1, 2, 0], code: "2-3-1" },
};

/** Colour and name by body axis: roll is about x, pitch about y, yaw about z. */
const AXIS_COLOR = [C.s1, C.s3, C.s2] as const;
const ANGLE_NAME = ["roll", "pitch", "yaw"] as const;
const UNIT: readonly V3[] = [
  [1, 0, 0],
  [0, 1, 0],
  [0, 0, 1],
];

const W = 660;
const H = 380;
// On a narrow screen the side panel moves below the 3-D view instead of shrinking with it.
const SCENE_W = 444;
const PANEL_H = 250;
const MODEL = rocketModel();
const R_OUTER = 1.5;
const R_MID = 1.36;

export default function EulerAngles({
  yaw: yaw0 = 20,
  pitch: pitch0 = 15,
  roll: roll0 = 0,
  order = "ypr",
}: {
  yaw?: number;
  pitch?: number;
  roll?: number;
  order?: Seq;
}) {
  const [yaw, setYaw] = useState(clamp(yaw0, -180, 180));
  const [pitch, setPitch] = useState(clamp(pitch0, -90, 90));
  const [roll, setRoll] = useState(clamp(roll0, -180, 180));
  const [seq, setSeq] = useState<Seq>(order in SEQS ? order : "ypr");
  const orbit = useOrbit(235, 18, true);

  const { R, e1, e2, e3, axes } = useMemo(() => {
    const ang = [roll * DEG, pitch * DEG, yaw * DEG];
    const axes = SEQS[seq].axes;
    const R1 = rotAxis(axes[0], ang[axes[0]]!);
    const R2 = mmul(R1, rotAxis(axes[1], ang[axes[1]]!));
    const R: M3 = mmul(R2, rotAxis(axes[2], ang[axes[2]]!));
    // The three gimbal axes, in reference components.
    return { R, e1: UNIT[axes[0]]!, e2: col(R1, axes[1]), e3: col(R, axes[2]), axes };
  }, [yaw, pitch, roll, seq]);

  // Angle between the first and last rotation axes: 90° when healthy, 0° at gimbal lock.
  const spread = Math.acos(clamp(Math.abs(dot(e1, e3)), 0, 1)) / DEG;
  // Locked only when the axes coincide (middle angle ±90°); one slider step short of that, three rotations remain.
  const locked = spread < 0.01;
  const near = !locked && spread < 25;
  const c1 = AXIS_COLOR[axes[0]];
  const c2 = AXIS_COLOR[axes[1]];
  const c3 = AXIS_COLOR[axes[2]];

  const scene = useMemo(() => {
    const view = makeView({ az: orbit.cam.az, el: orbit.cam.el, up: [0, 0, -1], cx: 222, cy: 184, scale: 96, dist: 10 });
    const items: Item[] = [];
    // Reference triad: north, east, down.
    const ref: [V3, string][] = [
      [[1, 0, 0], "N"],
      [[0, 1, 0], "E"],
      [[0, 0, 1], "D"],
    ];
    for (const [d, name] of ref) items.push(...arrow3([0, 0, 0], scale(d, 1.78), C.faint, { width: 1.3, label: name, size: 12, head: 7, bold: false }));

    // Outer gimbal: turns about the first axis, carries the pivots of the second.
    const ringColor1 = locked ? C.bad : c1;
    const ringColor2 = locked ? C.bad : c2;
    items.push(...ring([0, 0, 0], e1, e2, R_OUTER, ringColor1, { width: 2.2 }));
    for (const s of [1, -1]) {
      items.push(...line(scale(e1, s * R_OUTER), scale(e1, s * (R_OUTER + 0.2)), ringColor1, { width: 3.2, n: 2 }));
      items.push({ t: "dot", at: scale(e1, s * R_OUTER), r: 3.4, color: ringColor1 });
    }
    // Middle gimbal: turns about the second axis, carries the pivots of the third (a body axis).
    items.push(...ring([0, 0, 0], e2, e3, R_MID, ringColor2, { width: 2.2 }));
    for (const s of [1, -1]) {
      items.push(...line(scale(e2, s * R_MID), scale(e2, s * R_OUTER), ringColor2, { width: 3.2, n: 2 }));
      items.push({ t: "dot", at: scale(e2, s * R_MID), r: 3.4, color: ringColor2 });
      items.push({ t: "dot", at: scale(e3, s * R_MID), r: 3.4, color: locked ? C.bad : c3 });
    }

    // The vehicle and its body axes.
    items.push(...place(MODEL, R, ROCKET_COLORS));
    const lengths = [1.36, 0.84, 0.84];
    const names = ["x", "y", "z"];
    for (const k of [0, 1, 2] as const) {
      const d = col(R, k);
      // The last rotation axis is a body axis: extend it out to its pivots on the middle ring.
      if (k === axes[2]) items.push(...line(scale(d, -R_MID), scale(d, R_MID), locked ? C.bad : AXIS_COLOR[k], { width: 1.3, n: 14, opacity: 0.75, dash: "4 3" }));
      // At gimbal lock x points at the rings' pivots: its name goes beside the arrow, not on them.
      const atPivot = locked && k === 0 && axes[2] === 0;
      items.push(...arrow3([0, 0, 0], scale(d, lengths[k]!), AXIS_COLOR[k], { width: 2.4, label: atPivot ? undefined : names[k], n: 10 }));
      if (atPivot) items.push({ t: "text", at: scale(d, 1.22), text: "x", color: AXIS_COLOR[k], size: 13, bold: true, side: 13 });
    }
    return renderScene(view, items);
  }, [R, e1, e2, e3, axes, c1, c2, c3, locked, orbit.cam.az, orbit.cam.el]);

  const first = ANGLE_NAME[axes[0]];
  const last = ANGLE_NAME[axes[2]];
  const middle = ANGLE_NAME[axes[1]];

  // Matrix panel geometry.
  const mx = 462;
  const colX = [mx + 52, mx + 104, mx + 156];
  const rowY = [158, 188, 218];
  const rowNames = ["N", "E", "D"];

  return (
    <Figure
      title="Yaw, pitch and roll as three gimbals"
      caption={
        <>
          Each ring is one rotation; the dashed line is the last rotation's axis. <strong>Slide the {middle} to 90°</strong>, then move {first} and{" "}
          {last}: the two rings have fallen into one plane and both sliders now turn the rocket about the same line. Then switch the order with
          the same three angles and watch the attitude change. Drag the picture to look around.
        </>
      }
      readouts={
        <>
          <Readout label="Sequence" value={`${SEQS[seq].code} (body axes)`} />
          <Readout label={`Angle between ${first} and ${last} axes`} value={`${spread.toFixed(1)}°`} tone={locked ? "bad" : near ? "warn" : "default"} />
          <Readout
            label="Independent rotations"
            value={locked ? "2 (gimbal lock)" : near ? "3 (nearly 2)" : "3"}
            tone={locked ? "bad" : near ? "warn" : "good"}
          />
        </>
      }
      controls={
        <>
          <Slider label={<span style={{ color: AXIS_COLOR[2] }}>Yaw ψ</span>} value={yaw} onChange={setYaw} min={-180} max={180} step={5} unit="°" format={(v) => fx(v, 0)} />
          <Slider label={<span style={{ color: AXIS_COLOR[1] }}>Pitch θ</span>} value={pitch} onChange={setPitch} min={-90} max={90} step={5} unit="°" format={(v) => fx(v, 0)} />
          <Slider label={<span style={{ color: AXIS_COLOR[0] }}>Roll φ</span>} value={roll} onChange={setRoll} min={-180} max={180} step={5} unit="°" format={(v) => fx(v, 0)} />
          <Segmented<Seq> label="Order" value={seq} onChange={setSeq} options={(Object.keys(SEQS) as Seq[]).map((s) => ({ value: s, label: SEQS[s].label }))} />
        </>
      }
    >
      <Sized>
        {(boxWidth) => {
          const narrow = boxWidth < 520;
          return (
      <Svg interactive width={narrow ? SCENE_W : W} height={narrow ? H + PANEL_H : H} label="A rocket held in two gimbal rings, with its body axes and the north-east-down reference axes, beside its rotation matrix">
        <rect x={0} y={0} width={SCENE_W} height={H} fill="transparent" style={{ cursor: "grab" }} onPointerDown={orbit.onPointerDown} />
        <g pointerEvents="none">{scene}</g>

        <g transform={narrow ? `translate(${SCENE_W / 2 - (mx + 104)}, ${H - 60})` : undefined}>
        {/* the attitude matrix, one colour per column = one body axis */}
        <Label x={mx + 104} y={96} size={12.5} color={C.fg} bold>
          Attitude matrix R
        </Label>
        <Label x={mx + 104} y={114} size={11} color={C.faint}>
          body components → N, E, D
        </Label>
        {["x", "y", "z"].map((n, j) => (
          <Label key={n} x={colX[j]!} y={136} size={12} color={AXIS_COLOR[j]} bold>
            {n}
          </Label>
        ))}
        {rowNames.map((n, i) => (
          <Label key={n} x={mx + 4} y={rowY[i]!} size={12} color={C.faint}>
            {n}
          </Label>
        ))}
        <path d={`M${mx + 24},146 h-7 v84 h7`} fill="none" stroke={C.muted} strokeWidth={1.4} />
        <path d={`M${mx + 184},146 h7 v84 h-7`} fill="none" stroke={C.muted} strokeWidth={1.4} />
        {R.map((row, i) =>
          row.map((v, j) => (
            <Label key={`${i}${j}`} x={colX[j]! + 18} y={rowY[i]!} size={13} color={AXIS_COLOR[j]} anchor="end" mono>
              {fx(v, 2)}
            </Label>
          )),
        )}
        <Label x={mx + 104} y={250} size={11} color={C.faint}>
          each column is a body axis
        </Label>
        <Label x={mx + 104} y={266} size={11} color={C.faint}>
          written in N, E, D
        </Label>
        {locked &&
          ["GIMBAL LOCK", `${first} axis = ${last} axis`].map((text, i) => (
            <Label key={i} x={mx + 104} y={288 + 16 * i} size={12.5} color={C.bad} bold>
              {text}
            </Label>
          ))}
        </g>
      </Svg>
          );
        }}
      </Sized>
    </Figure>
  );
}
