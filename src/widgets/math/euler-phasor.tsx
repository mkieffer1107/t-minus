import { useMemo, useState } from "react";
import { Arrow, C, ControlRow, DEG, Figure, Label, M, PlayControls, Readout, Slider, Svg, arcPath, clamp, pathFrom, usePlayback } from "../lib";
import { complexText, signed } from "./_matha-shared";

const W = 640;
const H = 450;
/** Centre of the complex plane and pixels per unit amplitude. */
const CX = 140;
const CY = 140;
const R = 85;
/** The phasor turns once every 2 s; both strip charts show 4 s (two turns). */
const OMEGA = Math.PI;
const WINDOW = 4;
/** Right-hand strip (Im z against time, time running right). */
const X0 = 292;
const X1 = 622;
/** Lower strip (Re z against time, time running down). */
const Y0 = 292;
const Y1 = 436;
const N = 160;

/**
 * Euler's formula as a picture: the arrow A·e^{j(ωt+φ)} spinning in the complex
 * plane (the lesson keeps the word phasor for A·e^{jφ}, the part that does not turn), with its shadow on the real axis tracing a cosine and its shadow on
 * the imaginary axis tracing a sine.
 */
export default function EulerPhasor({ amplitude = 1, phase = 30 }: { amplitude?: number; phase?: number }) {
  const [amp, setAmp] = useState(clamp(amplitude, 0.2, 1.2));
  const [phi, setPhi] = useState(clamp(phase, -180, 180));
  const pb = usePlayback({ duration: WINDOW, loop: true });
  const t = pb.t;

  const angleAt = (tau: number) => OMEGA * tau + phi * DEG;
  const theta = angleAt(t);
  const re = amp * Math.cos(theta);
  const im = amp * Math.sin(theta);
  const tipX = CX + R * re;
  const tipY = CY - R * im;
  const pxR = (X1 - X0) / WINDOW;
  const pxB = (Y1 - Y0) / WINDOW;

  const { sine, cosine } = useMemo(() => {
    const s: [number, number, number][] = [];
    const c: [number, number, number][] = [];
    for (let i = 0; i <= N; i++) {
      const tau = (WINDOW * i) / N;
      const a = OMEGA * tau + phi * DEG;
      s.push([X0 + tau * ((X1 - X0) / WINDOW), CY - R * amp * Math.sin(a), tau]);
      c.push([CX + R * amp * Math.cos(a), Y0 + tau * ((Y1 - Y0) / WINDOW), tau]);
    }
    return { sine: s, cosine: c };
  }, [amp, phi]);

  // The part of each trace already "drawn" by the moving shadow, ending exactly at the current instant.
  const drawn = (pts: [number, number, number][], now: [number, number]) =>
    pathFrom([...pts.filter((p) => p[2] < t).map((p) => [p[0], p[1]] as [number, number]), now]);
  const whole = (pts: [number, number, number][]) => pathFrom(pts.map((p) => [p[0], p[1]] as [number, number]));

  const sineNow: [number, number] = [X0 + t * pxR, tipY];
  const cosNow: [number, number] = [tipX, Y0 + t * pxB];
  const wrapped = ((theta % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
  // in (−180°, 180°], so that a phase of 180° reads 180° and not −180°
  const angleDeg = 180 - ((((180 - theta / DEG) % 360) + 360) % 360);

  return (
    <Figure
      title="A spinning arrow and its two shadows"
      caption={
        <>
          Press <strong>Spin</strong>. The arrow is the complex number <M>{"A e^{j(\\omega t + \\varphi)}"}</M>. Its shadow on
          the real axis draws <M>{"A\\cos(\\omega t + \\varphi)"}</M>; its shadow on the imaginary axis draws{" "}
          <M>{"A\\sin(\\omega t + \\varphi)"}</M>. Change the <strong>amplitude</strong> and both waves grow; change the{" "}
          <strong>phase</strong> and both slide in time without changing shape.
        </>
      }
      readouts={
        <>
          <Readout label={<>Angle <M>{"\\omega t + \\varphi"}</M></>} value={`${signed(angleDeg, 0)}°`} />
          <Readout label={<M>{"\\operatorname{Re} z"}</M>} value={signed(re)} />
          <Readout label={<M>{"\\operatorname{Im} z"}</M>} value={signed(im)} />
          <Readout label={<M>{"z"}</M>} value={complexText(re, im)} tone="accent" />
        </>
      }
      controls={
        <>
          <ControlRow>
            <PlayControls playback={pb} label="Spin" />
          </ControlRow>
          <Slider label={<>Amplitude <M>{"A"}</M></>} value={amp} onChange={setAmp} min={0.2} max={1.2} step={0.05} format={(v) => v.toFixed(2)} />
          <Slider label={<>Phase <M>{"\\varphi"}</M></>} value={phi} onChange={setPhi} min={-180} max={180} step={5} unit="°" format={(v) => signed(v, 0)} />
        </>
      }
    >
      <Svg width={W} height={H} label="An arrow rotating in the complex plane, with its real part plotted against time below and its imaginary part plotted against time to the right">
        {/* complex plane */}
        <line x1={CX - 118} y1={CY} x2={CX + 118} y2={CY} stroke={C.faint} strokeWidth={1} />
        <line x1={CX} y1={CY + 118} x2={CX} y2={CY - 118} stroke={C.faint} strokeWidth={1} />
        <Label x={CX + 122} y={CY - 10} anchor="end" size={11} color={C.faint}>Re</Label>
        <Label x={CX + 8} y={CY - 116} anchor="start" size={11} color={C.faint}>Im</Label>
        <circle cx={CX} cy={CY} r={R} fill="none" stroke={C.grid} strokeWidth={1} />
        <circle cx={CX} cy={CY} r={R * amp} fill="none" stroke={C.faint} strokeWidth={1} strokeDasharray="3 4" opacity={0.7} />
        <Label x={CX + R + 4} y={CY + 11} anchor="start" size={10} color={C.faint} mono>1</Label>

        {/* strip charts: axes and second marks */}
        <line x1={X0} y1={CY} x2={X1} y2={CY} stroke={C.faint} strokeWidth={1} />
        <line x1={CX} y1={Y0} x2={CX} y2={Y1} stroke={C.faint} strokeWidth={1} />
        {[1, 2, 3, 4].map((s) => (
          <g key={s}>
            <line x1={X0 + s * pxR} y1={CY - 4} x2={X0 + s * pxR} y2={CY + 4} stroke={C.faint} strokeWidth={1} />
            <Label x={X0 + s * pxR} y={CY + 120} size={10} color={C.faint} mono>{`${s} s`}</Label>
            <line x1={CX - 4} y1={Y0 + s * pxB} x2={CX + 4} y2={Y0 + s * pxB} stroke={C.faint} strokeWidth={1} />
            <Label x={CX - 112} y={Y0 + s * pxB} anchor="end" size={10} color={C.faint} mono>{`${s} s`}</Label>
          </g>
        ))}
        <Label x={X1} y={CY - 112} anchor="end" size={11} color={C.s3}>Im z against time →</Label>
        <Label x={CX + 112} y={Y1 - 4} anchor="start" size={11} color={C.s2}>↓ Re z against time</Label>

        {/* traces: faint = still to come, solid = already drawn */}
        <path d={whole(sine)} fill="none" stroke={C.s3} strokeWidth={1.4} opacity={0.28} />
        <path d={whole(cosine)} fill="none" stroke={C.s2} strokeWidth={1.4} opacity={0.28} />
        <path d={drawn(sine, sineNow)} fill="none" stroke={C.s3} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
        <path d={drawn(cosine, cosNow)} fill="none" stroke={C.s2} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />

        {/* projections from the tip to the two strip charts */}
        <line x1={tipX} y1={tipY} x2={sineNow[0]} y2={sineNow[1]} stroke={C.s3} strokeWidth={1} strokeDasharray="4 4" opacity={0.75} />
        <line x1={tipX} y1={tipY} x2={cosNow[0]} y2={cosNow[1]} stroke={C.s2} strokeWidth={1} strokeDasharray="4 4" opacity={0.75} />

        {/* shadows on the axes */}
        <line x1={CX} y1={CY} x2={tipX} y2={CY} stroke={C.s2} strokeWidth={4} strokeLinecap="round" />
        <line x1={CX} y1={CY} x2={CX} y2={tipY} stroke={C.s3} strokeWidth={4} strokeLinecap="round" />

        {/* angle and phasor */}
        {wrapped > 0.02 && <path d={arcPath(CX, CY, 22, 0, wrapped)} fill="none" stroke={C.muted} strokeWidth={1.2} />}
        <Arrow x1={CX} y1={CY} x2={tipX} y2={tipY} color={1} width={3} head={11} />
        <circle cx={sineNow[0]} cy={sineNow[1]} r={4.5} fill={C.s3} stroke={C.surface} strokeWidth={1.5} />
        <circle cx={cosNow[0]} cy={cosNow[1]} r={4.5} fill={C.s2} stroke={C.surface} strokeWidth={1.5} />

        {/* legend */}
        <g>
          <rect x={300} y={318} width={12} height={4} rx={2} fill={C.s1} />
          <Label x={320} y={320} anchor="start" size={12} color={C.fg}>z, the arrow: length A, angle ωt + φ</Label>
          <rect x={300} y={344} width={12} height={4} rx={2} fill={C.s2} />
          <Label x={320} y={346} anchor="start" size={12} color={C.fg}>Re z = A cos(ωt + φ), its shadow on Re</Label>
          <rect x={300} y={370} width={12} height={4} rx={2} fill={C.s3} />
          <Label x={320} y={372} anchor="start" size={12} color={C.fg}>Im z = A sin(ωt + φ), its shadow on Im</Label>
          <Label x={320} y={398} anchor="start" size={11} color={C.faint}>One turn every 2 s (ω = π rad/s).</Label>
          <Label x={320} y={414} anchor="start" size={11} color={C.faint}>A real signal is the Re shadow.</Label>
        </g>
      </Svg>
    </Figure>
  );
}
