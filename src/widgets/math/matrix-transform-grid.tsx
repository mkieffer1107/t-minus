import { useId, useState } from "react";
import { Arrow, Button, C, ControlRow, Figure, Label, M, Readout, Segmented, Slider, Svg, clamp, pathFrom, useSvgDrag } from "../lib";
import { MatrixLabel, pair, signed } from "./_matha-shared";

const W = 640;
const H = 400;
const OX = 320;
const OY = 210;
/** Pixels per unit. */
const S = 52;
const LIMIT = 3;

type Mat = [number, number, number, number]; // a, b, c, d  →  [[a, b], [c, d]]

const PRESETS: { key: string; label: string; m: Mat }[] = [
  // Exact cos 30°, so the determinant reads 1.00: a rotation keeps areas.
  { key: "rotate", label: "Rotate 30°", m: [Math.cos(Math.PI / 6), -0.5, 0.5, Math.cos(Math.PI / 6)] },
  { key: "stretch", label: "Stretch", m: [2, 0, 0, 1] },
  { key: "shear", label: "Shear", m: [1, 1, 0, 1] },
  { key: "flip", label: "Flip", m: [-1, 0, 0, 1] },
  { key: "squash", label: "Squash", m: [1, 2, 0.5, 1] },
];

/** A small rocket standing in the unit square, with a fin on one side only so a mirror flip is visible. */
const ROCKET: [number, number][] = [
  [0.5, 0.96], [0.62, 0.74], [0.62, 0.3], [0.86, 0.06], [0.62, 0.14], [0.38, 0.14], [0.38, 0.74],
];

const sx = (x: number) => OX + S * x;
const sy = (y: number) => OY - S * y;
/** Unit vector (in the drawing) from the origin to a point; to the right when the point is the origin. */
const outward = ([x, y]: readonly [number, number]): [number, number] => {
  const r = Math.hypot(x - OX, y - OY);
  return r > 1 ? [(x - OX) / r, (y - OY) / r] : [1, 0];
};

const snap = (v: number) => clamp(Math.round(v * 10) / 10, -LIMIT, LIMIT);

/**
 * A 2×2 matrix as a machine: its columns are where the unit vectors x̂ and ŷ
 * land, the grid shows what it does to the whole plane, and the shaded
 * parallelogram's area is the determinant.
 */
export default function MatrixTransformGrid({ a: a0 = 1.5, b: b0 = 0.5, c: c0 = 0.5, d: d0 = 1 }: { a?: number; b?: number; c?: number; d?: number }) {
  const [m, setM] = useState<Mat>([a0, b0, c0, d0]);
  const [a, b, c, d] = m;
  const clipId = useId();
  const det = a * d - b * c;
  const flat = Math.abs(det) < 0.005;

  const apply = (x: number, y: number): [number, number] => [sx(a * x + b * y), sy(c * x + d * y)];
  const set = (i: number, v: number) => setM((prev) => prev.map((old, k) => (k === i ? v : old)) as Mat);

  const dragCol1 = useSvgDrag((p) => setM((prev) => [snap((p.x - OX) / S), prev[1], snap((OY - p.y) / S), prev[3]]));
  const dragCol2 = useSvgDrag((p) => setM((prev) => [prev[0], snap((p.x - OX) / S), prev[2], snap((OY - p.y) / S)]));

  // Images of the grid lines x = k and y = k, long enough to leave the frame even when a column is short.
  const lines: { d: string; axis: boolean }[] = [];
  for (let k = -9; k <= 9; k++) {
    lines.push({ d: pathFrom([apply(k, -60), apply(k, 60)]), axis: k === 0 });
    lines.push({ d: pathFrom([apply(-60, k), apply(60, k)]), axis: k === 0 });
  }
  const background: number[] = [];
  for (let k = -7; k <= 7; k++) background.push(k);

  const active = PRESETS.find((p) => p.m.every((v, i) => Math.abs(v - m[i]!) < 1e-9))?.key ?? "";
  const col1: [number, number] = [sx(a), sy(c)];
  const col2: [number, number] = [sx(b), sy(d)];
  const areaFill = det < 0 ? C.s6 : C.s4;

  // An arrow's name stands past its tip and to the side away from the other arrow: off the shaded shape, off the line
  // that carries the arrow on, and off the other name when the two arrows line up.
  const side = det < 0 ? -1 : 1;
  const nameAt = (tip: [number, number], away: number) => {
    const [ux, uy] = outward(tip);
    return { x: tip[0] + 17 * (ux - away * uy), y: tip[1] + 17 * (uy + away * ux) };
  };

  return (
    <Figure
      title="A matrix transforms the whole plane"
      caption={
        <>
          Drag the two arrow tips (or use the sliders). The orange arrow is where <M>{"\\hat{\\mathbf{x}}"}</M> lands, the
          first column of <M>{"A"}</M>; the blue arrow is where <M>{"\\hat{\\mathbf{y}}"}</M> lands, the second column.
          The grid follows, and the shaded parallelogram, which started as a unit square, has area{" "}
          <M>{"|\\det A|"}</M>. Line the two arrows up and watch the plane collapse onto a line.
        </>
      }
      readouts={
        <>
          <Readout label={<>First column, <M>{"A\\hat{\\mathbf{x}}"}</M></>} value={pair(a, c)} tone="accent" />
          <Readout label={<>Second column, <M>{"A\\hat{\\mathbf{y}}"}</M></>} value={pair(b, d)} />
          <Readout label={<M>{"\\det A = ad - bc"}</M>} value={signed(det)} tone={flat ? "bad" : "default"} />
          <Readout
            label="Areas are"
            value={flat ? "crushed to zero" : `×${Math.abs(det).toFixed(2)}${det < 0 ? ", mirrored" : ""}`}
            tone={flat ? "bad" : det < 0 ? "warn" : "good"}
          />
        </>
      }
      controls={
        <>
          <ControlRow>
            <Segmented label="Try" value={active} onChange={(k) => setM(PRESETS.find((p) => p.key === k)!.m)} options={PRESETS.map((p) => ({ value: p.key, label: p.label }))} />
            <Button variant="ghost" onClick={() => setM([1, 0, 0, 1])}>↺ Identity</Button>
          </ControlRow>
          <Slider label={<M>{"a"}</M>} value={a} onChange={(v) => set(0, v)} min={-LIMIT} max={LIMIT} step={0.05} format={(v) => signed(v)} />
          <Slider label={<M>{"b"}</M>} value={b} onChange={(v) => set(1, v)} min={-LIMIT} max={LIMIT} step={0.05} format={(v) => signed(v)} />
          <Slider label={<M>{"c"}</M>} value={c} onChange={(v) => set(2, v)} min={-LIMIT} max={LIMIT} step={0.05} format={(v) => signed(v)} />
          <Slider label={<M>{"d"}</M>} value={d} onChange={(v) => set(3, v)} min={-LIMIT} max={LIMIT} step={0.05} format={(v) => signed(v)} />
        </>
      }
    >
      <Svg interactive width={W} height={H} label="A square grid and a small rocket shape transformed by a two-by-two matrix whose columns are draggable arrows">
        <defs>
          <clipPath id={clipId}>
            <rect x={0} y={0} width={W} height={H} rx={6} />
          </clipPath>
        </defs>
        <g clipPath={`url(#${clipId})`}>
          {/* where the grid started */}
          <g stroke={C.grid} strokeWidth={1}>
            {background.map((k) => (
              <g key={k}>
                <line x1={sx(k)} y1={0} x2={sx(k)} y2={H} />
                <line x1={0} y1={sy(k)} x2={W} y2={sy(k)} />
              </g>
            ))}
          </g>
          <polygon points={`${sx(0)},${sy(0)} ${sx(1)},${sy(0)} ${sx(1)},${sy(1)} ${sx(0)},${sy(1)}`} fill="none" stroke={C.faint} strokeWidth={1} strokeDasharray="4 4" />

          {/* where it ends up */}
          {lines.map((l, i) => (
            <path key={i} d={l.d} fill="none" stroke={C.accent2} strokeWidth={l.axis ? 1.6 : 1} opacity={l.axis ? 0.75 : 0.32} />
          ))}
          <path d={pathFrom([apply(0, 0), apply(1, 0), apply(1, 1), apply(0, 1)], true)} fill={areaFill} opacity={0.22} />
          <path d={pathFrom([apply(0, 0), apply(1, 0), apply(1, 1), apply(0, 1)], true)} fill="none" stroke={areaFill} strokeWidth={1.4} />
          <path d={pathFrom(ROCKET.map(([x, y]) => apply(x, y)), true)} fill={C.fg} opacity={0.82} />
        </g>

        {/* under the arrows, so that a tip dragged into this corner can still be picked up */}
        <MatrixLabel x={22} y={26} m={[[a, b], [c, d]]} />

        <Arrow x1={OX} y1={OY} x2={col1[0]} y2={col1[1]} color={1} width={3} head={11} />
        <Arrow x1={OX} y1={OY} x2={col2[0]} y2={col2[1]} color={2} width={3} head={11} />
        <circle cx={OX} cy={OY} r={3} fill={C.fg} />
        <circle cx={col1[0]} cy={col1[1]} r={9} fill={C.s1} fillOpacity={0.25} stroke={C.s1} strokeWidth={2} style={{ cursor: "grab" }} onPointerDown={dragCol1} />
        <circle cx={col2[0]} cy={col2[1]} r={9} fill={C.s2} fillOpacity={0.25} stroke={C.s2} strokeWidth={2} style={{ cursor: "grab" }} onPointerDown={dragCol2} />
        {/* no single character is an x with a hat, and a combining one lands beside the letter: set the hat over it */}
        <Label {...nameAt(col1, side)} size={12} color={1} bold>Ax<tspan dx="-0.514em">ˆ</tspan></Label>
        <Label {...nameAt(col2, -side)} size={12} color={2} bold>Aŷ</Label>
      </Svg>
    </Figure>
  );
}
