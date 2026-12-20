import { useMemo, useState } from "react";
import { C, Figure, Label, M, PlayControls, Readout, Slider, Svg, pathFrom, usePlayback } from "../lib";
import { fx } from "./_materials";
import { modeFreq, modeShape, nodes } from "./_struct2-modes";

/**
 * The first three bending modes of a free-free tube, animated with mode 1 always at SHOWN_HZ on
 * screen (faster or slower than the real one), and their real frequencies. The tube is uniform (skin
 * stiffness only, mass smeared evenly), so numbers are illustrative: they show how f scales, not what
 * a real vehicle does.
 */

const W = 680;
const PANEL = 96;
const H = PANEL * 3 + 8;
const X_L = 56;
const X_R = W - 36;
const E_SKIN = 76e9; // Pa, aluminium–lithium
const R = 1.83; // m, a 3.66 m diameter tube
const SHOWN_HZ = 0.5; // how fast mode 1 oscillates on screen

const MODES = [1, 2, 3] as const;

export default function BendingModes({ length = 70, mass = 549, skin = 5 }: { length?: number; mass?: number; skin?: number }) {
  const [L, setL] = useState(length);
  const [m, setM] = useState(mass);
  const [t, setT] = useState(skin);
  const pb = usePlayback({ loop: false });

  const EI = E_SKIN * Math.PI * R ** 3 * (t / 1000); // thin tube, I ≈ π r³ t
  const f = MODES.map((n) => modeFreq(n, EI, m * 1000, L));
  const shapes = useMemo(
    () => MODES.map((n) => ({ n, pts: Array.from({ length: 121 }, (_, i) => [i / 120, modeShape(n, i / 120)] as [number, number]), nodes: nodes(n) })),
    [],
  );

  return (
    <Figure
      title="How a rocket rings"
      caption={
        <>
          Press play to watch the three lowest bending modes, with mode 1 always at 0.5 Hz on screen (the real frequencies are in the readouts).
          Open circles are nodes, points that stay still. Try cutting the mass to mimic a burned-out stage: every frequency rises as{" "}
          <M>{"m^{-1/2}"}</M>. Stretch the vehicle and they fall as <M>{"L^{-3/2}"}</M>. The tube is uniform, so this is a model of scaling, not of a real vehicle.
        </>
      }
      readouts={
        <>
          <Readout label={<>Mode 1, <M>{"f_1"}</M></>} value={fx(f[0], f[0] < 10 ? 2 : 1)} unit="Hz" tone="accent" />
          <Readout label={<>Mode 2, <M>{"f_2"}</M></>} value={fx(f[1], f[1] < 10 ? 2 : 1)} unit="Hz" />
          <Readout label={<>Mode 3, <M>{"f_3"}</M></>} value={fx(f[2], f[2] < 10 ? 2 : 1)} unit="Hz" />
          <Readout label={<>Stiffness <M>{"EI"}</M></>} value={fx(EI / 1e9, 1)} unit="GN·m²" />
        </>
      }
      controls={
        <>
          <Slider label="Length" value={L} onChange={setL} min={20} max={120} step={1} unit="m" />
          <Slider label="Mass" value={m} onChange={setM} min={30} max={600} step={5} unit="t" />
          <Slider label="Effective skin thickness" value={t} onChange={setT} min={2} max={12} step={0.5} unit="mm" />
          <PlayControls playback={pb} />
        </>
      }
    >
      <Svg width={W} height={H} label="First three free–free bending mode shapes of a tube, animated with mode 1 at 0.5 Hz">
        {shapes.map(({ n, pts, nodes: nd }, i) => {
          const yc = PANEL * i + PANEL / 2 + 10;
          const amp = PANEL * 0.32;
          const phase = 2 * Math.PI * SHOWN_HZ * (f[n - 1] / f[0]) * pb.t;
          const c = Math.cos(phase);
          const xp = (xi: number) => X_L + xi * (X_R - X_L);
          const line = pathFrom(pts.map(([xi, v]) => [xp(xi), yc - amp * v * c] as [number, number]));
          return (
            <g key={n}>
              <line x1={X_L} x2={X_R} y1={yc} y2={yc} stroke={C.faint} strokeWidth={1} strokeDasharray="3 5" />
              <path d={line} fill="none" stroke={`var(--w-${n})`} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" opacity={0.85} />
              {nd.map((xi) => (
                <circle key={xi} cx={xp(xi)} cy={yc} r={4.5} fill={C.surface} stroke={C.fg} strokeWidth={1.5} />
              ))}
              <Label x={6} y={PANEL * i + 12} size={11.5} anchor="start" bold color={`var(--w-${n})`}>
                {`Mode ${n}  ·  ${fx(f[n - 1], f[n - 1] < 10 ? 2 : 1)} Hz`}
              </Label>
            </g>
          );
        })}
      </Svg>
    </Figure>
  );
}
