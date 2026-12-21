import { useMemo, useState, type CSSProperties } from "react";
import { C, Figure, Label, M, PlayControls, Plot, Readout, Slider, Svg, arcPath, clamp, keplerE, pathFrom, trueFromEccentric, usePlayback } from "../lib";
import { TAU, wrap } from "./_orbitsa-geom";
import { ellipseAtE, fitBox, sweptSector } from "./_orbits1-plane";

const W = 640;
const H = 330;
/** Seconds of animation per orbit. */
const LOOP = 10;
const A = 1;
/** Lettering over thin lines: a rim of the paper's color round the letters interrupts the lines. */
const OVER_LINES: CSSProperties = { paintOrder: "stroke", stroke: C.surface, strokeWidth: 4, strokeLinejoin: "round" };

/**
 * Newton steps on Kepler's equation from the lesson's starting guess E₀ = M + e sin M, counted until E is
 * within tol of the root `Eroot` (keplerE's answer, good to machine precision). A start that is already
 * that close (a circle, or either apse) counts 0.
 */
export function newtonSteps(Mrad: number, e: number, Eroot: number, tol = 1e-10): number {
  const m = wrap(Mrad);
  let E = m + e * Math.sin(m);
  for (let k = 0; k < 50; k++) {
    if (Math.abs(E - Eroot) < tol) return k;
    E -= (E - e * Math.sin(E) - m) / (1 - e * Math.cos(E));
  }
  return 50;
}

const deg = (x: number) => (x * 180) / Math.PI;

/**
 * Mean, eccentric and true anomaly on one picture. Time sets M (the angle of a fictitious point moving
 * uniformly round the auxiliary circle); Kepler's equation gives E (the angle, at the centre, of the
 * circle point straight above the spacecraft); E gives ν (the real angle at the focus).
 */
export default function KeplerAnomalies({ e: e0 = 0.6 }: { e?: number }) {
  const [e, setE] = useState(clamp(e0, 0, 0.9));
  const pb = usePlayback({ duration: LOOP, loop: true });
  const frac = (pb.t % LOOP) / LOOP;
  const Mrad = TAU * frac;
  const E = keplerE(Mrad, e);
  const nu = wrap(trueFromEccentric(E, e));
  const steps = newtonSteps(Mrad, e, E);

  // 22 px above and below hold the letters M and E when their points are at the top or bottom of the circle.
  const view = useMemo(() => fitBox(-A * (1 + e), A * (1 - e), -A, A, 30, 22, W - 60, H - 44), [e]);
  const b = A * Math.sqrt(1 - e * e);
  const cx = view.sx(-A * e);
  const cy = view.sy(0);
  const fx0 = view.sx(0);
  const R = A * view.k;

  const ellipse = useMemo(() => {
    const pts: [number, number][] = [];
    for (let k = 0; k <= 200; k++) {
      const [x, y] = ellipseAtE(A, e, (TAU * k) / 200);
      pts.push([view.sx(x), view.sy(y)]);
    }
    return pathFrom(pts, true);
  }, [view, e]);

  const [px, py] = ellipseAtE(A, e, E);
  const P = { x: view.sx(px), y: view.sy(py) };
  const Q = { x: cx + R * Math.cos(E), y: cy - R * Math.sin(E) };
  const Mbar = { x: cx + R * Math.cos(Mrad), y: cy - R * Math.sin(Mrad) };
  // Labels. M and E coincide at both apses, so each letter is pushed 9 px along the circle: the one whose point
  // is ahead (E on the way out, M on the way back) goes ahead of it, the other behind. ν sits just inside the
  // ellipse, so the three letters stay apart when all three points meet at periapsis or apoapsis.
  const tagM = Math.sin(E) >= 0 ? -9 : 9;
  const nOut = (() => {
    const gx = b * Math.cos(E);
    const gy = -A * Math.sin(E);
    const l = Math.hypot(gx, gy) || 1;
    return { x: gx / l, y: gy / l };
  })();

  const curve = useMemo(() => {
    const pts: [number, number][] = [];
    for (let k = 0; k <= 180; k++) {
      const m = (TAU * k) / 180;
      const nk = k === 180 ? TAU : wrap(trueFromEccentric(keplerE(m, e), e));
      pts.push([deg(m), deg(nk)]);
    }
    return pts;
  }, [e]);

  return (
    <Figure
      title="Three anomalies, one spacecraft"
      caption={
        <>
          Press play, or drag the time. The shaded area grows at a steady rate, and so does the mean anomaly{" "}
          <M>{"M"}</M>: a make-believe satellite going around the dashed circle at constant speed. Kepler's equation turns{" "}
          <M>{"M"}</M> into <M>{"E"}</M>, the angle to the circle point directly above or below the real spacecraft, and{" "}
          <M>{"E"}</M> gives the true angle <M>{"\\nu"}</M> at the focus. Raise <M>{"e"}</M> and watch the curve below: <M>{"\\nu"}</M> races through
          periapsis and barely creeps around apoapsis.
        </>
      }
      readouts={
        <>
          <Readout label={<>Mean anomaly <M>{"M"}</M></>} value={`${deg(Mrad).toFixed(1)}°`} />
          <Readout label={<>Eccentric anomaly <M>{"E"}</M></>} value={`${deg(E).toFixed(1)}°`} />
          <Readout label={<>True anomaly <M>{"\\nu"}</M></>} value={`${deg(nu).toFixed(1)}°`} tone="accent" />
          <Readout label="Newton steps to 10⁻¹⁰" value={String(steps)} />
        </>
      }
      controls={
        <>
          <PlayControls playback={pb} />
          <Slider label="Time since periapsis" value={frac * LOOP} onChange={(v) => pb.setT(v)} min={0} max={LOOP * 0.999} step={LOOP / 720} format={(v) => `${((100 * v) / LOOP).toFixed(1)}% of T`} />
          <Slider label={<>Eccentricity <M>{"e"}</M></>} value={e} onChange={setE} min={0} max={0.9} step={0.01} format={(v) => v.toFixed(2)} />
        </>
      }
    >
      <Svg width={W} height={H} label="An ellipse with its auxiliary circle, showing the mean, eccentric and true anomalies of a spacecraft">
        <line x1={cx - R - 10} y1={cy} x2={cx + R + 10} y2={cy} stroke={C.grid} strokeWidth={1} />
        <circle cx={cx} cy={cy} r={R} fill="none" stroke={C.faint} strokeWidth={1.2} strokeDasharray="5 4" />
        <path d={sweptSector(view, A, e, 0, Mrad)} fill={C.accent} fillOpacity={0.18} />
        <path d={ellipse} fill="none" stroke={C.fg} strokeWidth={1.8} />

        {/* M: the fictitious uniformly moving point */}
        <line x1={cx} y1={cy} x2={Mbar.x} y2={Mbar.y} stroke={C.s3} strokeWidth={1.4} strokeDasharray="4 3" />
        {Mrad > 0.02 && <path d={arcPath(cx, cy, 0.17 * R, 0, Mrad)} fill="none" stroke={C.s3} strokeWidth={2} />}
        <circle cx={Mbar.x} cy={Mbar.y} r={4.5} fill={C.s3} />

        {/* E: centre → circle point above the spacecraft */}
        <line x1={cx} y1={cy} x2={Q.x} y2={Q.y} stroke={C.s4} strokeWidth={1.6} />
        {E > 0.02 && <path d={arcPath(cx, cy, 0.27 * R, 0, E)} fill="none" stroke={C.s4} strokeWidth={2} />}
        <line x1={Q.x} y1={Q.y} x2={Q.x} y2={cy} stroke={C.s4} strokeWidth={1} strokeDasharray="2 3" />
        <circle cx={Q.x} cy={Q.y} r={4} fill={C.surface} stroke={C.s4} strokeWidth={2} />

        {/* ν: focus → spacecraft */}
        <line x1={fx0} y1={cy} x2={P.x} y2={P.y} stroke={C.accent2} strokeWidth={1.8} />
        {nu > 0.02 && <path d={arcPath(fx0, cy, 0.12 * R, 0, nu)} fill="none" stroke={C.accent2} strokeWidth={2} />}
        <circle cx={fx0} cy={cy} r={5} fill={C.s2} />
        {e > 0.08 && <circle cx={cx} cy={cy} r={2.5} fill={C.muted} />}
        <circle cx={P.x} cy={P.y} r={6} fill={C.accent2} stroke={C.surface} strokeWidth={2} />
        <g style={OVER_LINES}>
          <Label x={Mbar.x + 12 * Math.cos(Mrad) - tagM * Math.sin(Mrad)} y={Mbar.y - 12 * Math.sin(Mrad) - tagM * Math.cos(Mrad)} color={C.s3} size={12} bold>M</Label>
          <Label x={Q.x + 12 * Math.cos(E) + tagM * Math.sin(E)} y={Q.y - 12 * Math.sin(E) + tagM * Math.cos(E)} color={C.s4} size={12} bold>E</Label>
          {/* On a long ellipse the focus is close to periapsis, where the letters gather: label it on its other side. */}
          <Label x={e < 0.62 ? fx0 + 4 : fx0 - 4} y={cy + 14} anchor={e < 0.62 ? "start" : "end"} size={11} color={C.muted}>focus</Label>
          {e > 0.08 && <Label x={cx - 4} y={cy + 14} anchor="end" size={11} color={C.muted}>center</Label>}
          <Label x={P.x - 14 * nOut.x - 11 * Math.sin(E)} y={P.y - 14 * nOut.y - 11 * Math.cos(E)} color={C.accent2} size={12} bold>ν</Label>
          <Label x={view.sx(A * (1 - e)) + 24} y={cy} anchor="start" size={11} color={C.muted}>periapsis</Label>
        </g>
        <Label x={W - 12} y={H - 10} anchor="end" size={11} color={C.faint}>b/a = {b.toFixed(3)}</Label>
      </Svg>
      <Plot
        height={210}
        x={{ label: "Mean anomaly M (°), proportional to time", domain: [0, 360], ticks: 6 }}
        y={{ label: "True anomaly ν (°)", domain: [0, 360], ticks: 6 }}
        series={[
          { points: [[0, 0], [360, 360]], color: C.faint, dashed: true, label: "circular orbit" },
          { points: curve, color: 2, width: 2.4, label: `e = ${e.toFixed(2)}` },
        ]}
        markers={[{ x: deg(Mrad), y: deg(nu), color: C.accent2 }]}
      />
    </Figure>
  );
}
