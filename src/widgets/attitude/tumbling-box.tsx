import { useMemo, useState } from "react";
import { C, DEG, Figure, M, PlayControls, Plot, Readout, Segmented, Slider, Svg, Toggle, clamp, usePlayback } from "../lib";
import { Q_IDENTITY, col, dot, mv, quatFromAxisAngle, quatToMat, rigidStep, scale, type Quat, type RigidState, type V3 } from "./_rot3d";
import { arrow3, boxModel, makeView, place, renderScene, useOrbit, type Item } from "./_scene3d";

/**
 * A free rigid box, integrated from Euler's equations (body rates) plus the quaternion
 * kinematic equation (attitude). Spin it about the axis of least, middle or greatest
 * moment of inertia with a small nudge off-axis: the two extreme axes wobble, the
 * middle one flips over and back — the intermediate-axis (tennis-racket) instability.
 */

type Axis = 0 | 1 | 2;

// Half-sizes of the box, and its principal moments for unit mass: I = (b² + c²)/3 about each axis.
const HALF: V3 = [1.0, 0.6, 0.18];
const INERTIA: V3 = [(HALF[1] ** 2 + HALF[2] ** 2) / 3, (HALF[0] ** 2 + HALF[2] ** 2) / 3, (HALF[0] ** 2 + HALF[1] ** 2) / 3];
const OMEGA = 2 * Math.PI; // spin rate: one turn per second
const T_END = 24;
const FPS = 60;
const SUB = 4; // integration steps per stored frame
const MODEL = boxModel(HALF[0], HALF[1], HALF[2]);
const AXIS_COLOR = [C.s1, C.s3, C.s2] as const;
const AXIS_NAME = ["least", "middle", "greatest"] as const;
/** The face each axis points out of takes that axis's colour; the opposite face is grey, so a flip shows. */
const FACE_COLORS: Record<string, string> = { "+x": C.s1, "+y": C.s3, "+z": C.s2, default: C.faint };
/** Initial attitude that stands each body axis upright (along world +z). */
const UPRIGHT: readonly Quat[] = [quatFromAxisAngle([0, 1, 0], -Math.PI / 2), quatFromAxisAngle([1, 0, 0], Math.PI / 2), Q_IDENTITY];

/** Linearised verdict for spin about axis k: s > 0 is a stable wobble at Ω√s, s < 0 grows at Ω√(−s). */
function stability(k: Axis) {
  const i = ((k + 1) % 3) as Axis;
  const j = ((k + 2) % 3) as Axis;
  return ((INERTIA[k] - INERTIA[i]) * (INERTIA[k] - INERTIA[j])) / (INERTIA[i] * INERTIA[j]);
}

export default function TumblingBox({ axis: axis0 = 1, nudge: nudge0 = 1 }: { axis?: number; nudge?: number }) {
  const [axis, setAxis] = useState<Axis>(axis0 === 0 || axis0 === 2 ? axis0 : 1);
  const [nudge, setNudge] = useState(clamp(nudge0, 0.1, 10));
  const [slow, setSlow] = useState(false);
  const playback = usePlayback({ duration: T_END, speed: slow ? 0.25 : 1 });
  const orbit = useOrbit(35, 16);

  const sim = useMemo(() => {
    const i = ((axis + 1) % 3) as Axis;
    const j = ((axis + 2) % 3) as Axis;
    const eps = nudge * DEG;
    const w0: [number, number, number] = [0, 0, 0];
    w0[axis] = OMEGA * Math.cos(eps);
    w0[i] = (OMEGA * Math.sin(eps)) / Math.SQRT2;
    w0[j] = (OMEGA * Math.sin(eps)) / Math.SQRT2;
    let s: RigidState = { q: UPRIGHT[axis]!, w: w0 };
    const frames: RigidState[] = [s];
    const dt = 1 / (FPS * SUB);
    const n = T_END * FPS;
    for (let f = 0; f < n; f++) {
      for (let k = 0; k < SUB; k++) s = rigidStep(s, INERTIA, dt);
      frames.push(s);
    }
    const series = ([0, 1, 2] as const).map((k) => ({
      points: frames.map((fr, f) => [f / FPS, fr.w[k] / OMEGA] as [number, number]),
      color: AXIS_COLOR[k],
      label: `ω${"₁₂₃"[k]} (axis of ${AXIS_NAME[k]} inertia)`,
      width: k === axis ? 2.4 : 1.6,
    }));
    // Times at which the spin-axis component changes sign: each one is a flip, the box turning over through half a turn.
    const flips: number[] = [];
    for (let f = 1; f < frames.length; f++) {
      if (Math.sign(frames[f]!.w[axis]) !== Math.sign(frames[f - 1]!.w[axis])) flips.push(f / FPS);
    }
    const L0 = Math.hypot(INERTIA[0] * w0[0], INERTIA[1] * w0[1], INERTIA[2] * w0[2]);
    const T0 = 0.5 * (INERTIA[0] * w0[0] ** 2 + INERTIA[1] * w0[1] ** 2 + INERTIA[2] * w0[2] ** 2);
    return { frames, series, flips, L0, T0 };
  }, [axis, nudge]);

  const frame = sim.frames[Math.min(sim.frames.length - 1, Math.max(0, Math.round(playback.t * FPS)))]!;
  const R = quatToMat(frame.q);
  const Lbody: V3 = [INERTIA[0] * frame.w[0], INERTIA[1] * frame.w[1], INERTIA[2] * frame.w[2]];
  const energy = 0.5 * (Lbody[0] * frame.w[0] + Lbody[1] * frame.w[1] + Lbody[2] * frame.w[2]);
  const Lmag = Math.hypot(Lbody[0], Lbody[1], Lbody[2]);
  const flipsSoFar = sim.flips.filter((t) => t <= playback.t).length;
  const s = stability(axis);

  const view = makeView({ az: orbit.cam.az, el: orbit.cam.el, cx: 330, cy: 167, scale: 92, dist: 9 });
  const items: Item[] = [];
  // Angular momentum is fixed in space; angular velocity is not.
  const Lworld = mv(R, Lbody);
  const wWorld = mv(R, frame.w);
  // L, ω and the spin axis start out aligned, so nudge their labels sideways to keep them apart.
  const nudgeLabel = (list: Item[], dx: number): Item[] => list.map((it) => (it.t === "text" ? { ...it, dx } : it));
  // An arrow from the center is drawn from where it leaves the box; where arrows coincide the shorter one is in front.
  const skin = (tip: V3): V3 => scale(tip, Math.min(...([0, 1, 2] as const).map((k) => HALF[k] / Math.max(1e-9, Math.abs(dot(tip, col(R, k)))))));
  const Ltip = scale(Lworld, 1.55 / sim.L0);
  const wTip = scale(wWorld, 1.3 / OMEGA);
  items.push(...nudgeLabel(arrow3(skin(Ltip), Ltip, C.fg, { width: 2, label: "L", n: 12 }), -13));
  const wLeft = view.project(wTip).x < view.project(Ltip).x - 8;
  items.push(...nudgeLabel(arrow3(skin(wTip), wTip, C.accent2, { width: 2, label: "ω", n: 12, bias: 0.05 }), wLeft ? -13 : 13));
  items.push(...place(MODEL, R, FACE_COLORS, { stroke: C.surface, strokeWidth: 1 }));
  for (const k of [0, 1, 2] as const) {
    const d = col(R, k);
    items.push(...arrow3(scale(d, HALF[k]), scale(d, HALF[k] + 0.55), AXIS_COLOR[k], { width: 2.4, n: 4, bias: 0.1 }));
    // The number goes behind the box with its arrow (on a face it would seem to name that face). The spin axis starts
    // out along L and ω, so its number sits beside the arrow, on the side away from L. Axis 1 reaches as high as ω, so
    // its number sits lower, or the name ω would cover it.
    const spin = k === axis;
    const reach = !spin ? 0.71 : k === 0 ? 0.25 : 0.45;
    const [o, a, l] = [view.project([0, 0, 0]), view.project(d), view.project(Ltip)];
    const side = (a.x - o.x) * (l.y - o.y) > (a.y - o.y) * (l.x - o.x) ? -13 : 13;
    items.push({ t: "text", at: scale(d, HALF[k] + reach), text: `${k + 1}`, color: AXIS_COLOR[k], size: 13, bold: true, side: spin ? side : 0, bias: -50 });
  }

  const lineUp = playback.t > 0 ? [{ x: playback.t, color: C.faint }] : [];
  const stable = s > 0;

  return (
    <Figure
      title="Spin a box about each of its three axes"
      caption={
        <>
          The box is thrown spinning about one principal axis, tilted off it by the nudge. <strong>Press Throw for each axis in turn.</strong> About
          the axes of least and greatest inertia the spin only wobbles. About the middle one, <M>{"\\omega_2"}</M> (green) collapses and reverses:
          the box flips, then flips back, forever, while <M>{"\\mathbf L"}</M> never moves. Make the nudge smaller: the flip is delayed, not
          prevented.
        </>
      }
      readouts={
        <>
          <Readout
            label="Linear prediction"
            value={stable ? `stable: wobbles at ${Math.sqrt(s).toFixed(2)}\u00a0Ω` : `unstable: grows as exp(${Math.sqrt(-s).toFixed(2)}\u00a0Ωt)`}
            tone={stable ? "good" : "bad"}
          />
          <Readout label="Flips so far" value={`${flipsSoFar}`} tone={flipsSoFar > 0 ? "warn" : "default"} />
          <Readout label="Kinetic energy" value={`${((100 * energy) / sim.T0).toFixed(2)}%`} />
          <Readout label={<M>{"|\\mathbf L|"}</M>} value={`${((100 * Lmag) / sim.L0).toFixed(2)}%`} />
        </>
      }
      controls={
        <>
          <Segmented<Axis>
            label="Spin about"
            value={axis}
            onChange={(a) => {
              setAxis(a);
              playback.reset();
            }}
            options={[
              { value: 0, label: "1 · least I" },
              { value: 1, label: "2 · middle I" },
              { value: 2, label: "3 · greatest I" },
            ]}
          />
          <Slider
            label="Nudge off-axis"
            value={nudge}
            onChange={(v) => {
              setNudge(v);
              playback.reset();
            }}
            min={0.1}
            max={10}
            log
            unit="°"
            format={(v) => (v < 1 ? v.toFixed(2) : v.toFixed(1))}
          />
          <PlayControls playback={playback} label="Throw" />
          <Toggle label="Slow motion (¼×)" checked={slow} onChange={setSlow} />
        </>
      }
    >
      <Svg interactive width={660} height={310} label="A flat box spinning in free space, with its three body axes, its angular velocity and its fixed angular momentum vector">
        <rect x={0} y={0} width={660} height={310} fill="transparent" style={{ cursor: "grab" }} onPointerDown={orbit.onPointerDown} />
        <g pointerEvents="none">{renderScene(view, items)}</g>
      </Svg>
      <Plot
        height={170}
        x={X_AXIS}
        y={Y_AXIS}
        series={sim.series}
        lines={lineUp}
        hover={false}
      />
    </Figure>
  );
}

const X_AXIS = { label: "time (s)", domain: [0, T_END] as const };
const Y_AXIS = { label: "body rate / Ω", domain: [-1.15, 1.15] as const, ticks: 4 };
