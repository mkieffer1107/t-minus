import { useMemo, useState } from "react";
import { Arrow, C, Figure, Label, M, PlayControls, Readout, Segmented, Slider, Svg, clamp, pathFrom, usePlayback } from "../lib";
import { MU, duration, ellipseAtM, km } from "./_orbitsa-geom";
import { fitBox, sweptSector } from "./_orbits1-plane";

const W = 640;
const H = 380;
/** Semi-major axis, km: a 12-hour orbit (half a sidereal day), like a Molniya satellite. */
const A = 26_562;
/** Earth's mean radius, km. */
const R_BODY = 6371;
/** Keep perigee at least ~300 km above the surface. */
const E_MAX = Math.floor((1 - (R_BODY + 300) / A) * 100) / 100;
/** Seconds of animation per orbit. */
const LOOP = 12;

/**
 * Kepler's second law, animated. A satellite moves on an ellipse; the orbit is cut into N slices
 * that each take the same time to cross. The slices look nothing alike but have equal areas,
 * because the radius vector sweeps area at the constant rate h/2.
 */
export default function EqualAreas({ e: e0 = 0.6, slices: n0 = 8 }: { e?: number; slices?: number }) {
  const [e, setE] = useState(clamp(e0, 0, E_MAX));
  const [n, setN] = useState<number>([6, 8, 12].includes(n0) ? n0 : 8);
  const pb = usePlayback({ duration: LOOP, loop: true });

  const b = A * Math.sqrt(1 - e * e);
  const T = 2 * Math.PI * Math.sqrt((A * A * A) / MU); // s
  const h = Math.sqrt(MU * A * (1 - e * e)); // km²/s
  // The 22 px above and below leave room for the velocity arrow where it leans out of the orbit.
  const view = useMemo(() => fitBox(-A * (1 + e), A * (1 - e), -A, A, 20, 22, W - 40, H - 44), [e]);

  const frac = (pb.t % LOOP) / LOOP;
  const Mnow = 2 * Math.PI * frac;
  const s = ellipseAtM(A, e, Mnow);
  const speed = Math.sqrt(MU * (2 / s.r - 1 / A));
  // Velocity in the perifocal frame: √(μ/p) (−sin ν, e + cos ν).
  const vk = Math.sqrt(MU / (A * (1 - e * e)));
  const vx = -vk * Math.sin(s.nu);
  const vy = vk * (e + Math.cos(s.nu));
  const arrowPx = 10 * speed; // one scale for every orbit and every moment: 10 px per km/s
  const vLen = Math.hypot(vx, vy);

  const slice = (2 * Math.PI) / n;
  const current = Math.floor(Mnow / slice);
  const sectors = useMemo(
    () => Array.from({ length: n }, (_, k) => sweptSector(view, A, e, k * slice, (k + 1) * slice)),
    [view, e, n, slice],
  );
  const orbit = useMemo(() => {
    const pts: [number, number][] = [];
    for (let k = 0; k <= 240; k++) {
      const E = (2 * Math.PI * k) / 240;
      pts.push([view.sx(A * (Math.cos(E) - e)), view.sy(b * Math.sin(E))]);
    }
    return pathFrom(pts, true);
  }, [view, e, b]);

  const fx = view.sx(0);
  const fy = view.sy(0);
  const px = view.sx(s.x);
  const py = view.sy(s.y);
  const periX = view.sx(A * (1 - e));
  const apoX = view.sx(-A * (1 + e));

  return (
    <Figure
      title="Equal areas in equal times"
      caption={
        <>
          Press play. Each shaded slice is the region the radius vector sweeps in the same time, 1/{n} of a period.
          Near perigee the slices are short and fat, near apogee long and thin, but their areas are equal. Watch the
          readout <M>{"h = r\\,v_\\perp"}</M>: distance and horizontal speed trade off so their product never changes. Push the
          eccentricity up and see how much of the period is spent far from the Earth.
        </>
      }
      readouts={
        <>
          <Readout label={<>Distance <M>{"r"}</M></>} value={km(s.r)} unit="km" />
          <Readout label={<>Speed <M>{"v"}</M></>} value={speed} unit="km/s" sig={3} />
          <Readout label={<><M>{"h = r v_\\perp"}</M> (constant)</>} value={km(h)} unit="km²/s" tone="accent" />
          <Readout label="Each slice takes" value={duration(T / n)} />
        </>
      }
      controls={
        <>
          <PlayControls playback={pb} />
          <Slider label="Time in orbit" value={frac * LOOP} onChange={(v) => pb.setT(v)} min={0} max={LOOP * 0.999} step={LOOP / 400} format={(v) => `${((100 * v) / LOOP).toFixed(0)}% of T`} />
          <Slider label={<>Eccentricity <M>{"e"}</M></>} value={e} onChange={setE} min={0} max={E_MAX} step={0.01} format={(v) => v.toFixed(2)} />
          <Segmented label="Slices" value={n} onChange={setN} options={[6, 8, 12]} />
        </>
      }
    >
      <Svg width={W} height={H} label="A satellite on an elliptical orbit around the Earth, with the orbit divided into slices of equal time and equal area">
        {sectors.map((d, k) => (
          <path key={k} d={d} fill={k % 2 ? C.s1 : C.s2} fillOpacity={k === current ? 0.1 : 0.2} stroke={C.surface} strokeWidth={1} />
        ))}
        <path d={sweptSector(view, A, e, current * slice, Mnow)} fill={C.accent} fillOpacity={0.42} />
        <path d={orbit} fill="none" stroke={C.fg} strokeWidth={1.6} />
        <circle cx={fx} cy={fy} r={R_BODY * view.k} fill={C.s2} fillOpacity={0.35} stroke={C.s2} strokeWidth={1.2} />
        <Label x={fx} y={fy + R_BODY * view.k + 11} size={11} color={C.muted}>Earth</Label>
        {e > 0.05 && (
          <>
            {/* the names stand on the line of apsides just beyond the arrow's reach, so it never crosses them */}
            <path d={`M${periX},${fy}h52M${apoX},${fy}h-24`} stroke={C.faint} strokeWidth={1} strokeDasharray="3 4" />
            <Label x={periX + 57} y={fy} anchor="start" size={12}>perigee</Label>
            <Label x={apoX - 29} y={fy} anchor="end" size={12}>apogee</Label>
          </>
        )}
        <line x1={fx} y1={fy} x2={px} y2={py} stroke={C.accent} strokeWidth={1.6} />
        {vLen > 0 && <Arrow x1={px} y1={py} x2={px + (vx / vLen) * arrowPx} y2={py - (vy / vLen) * arrowPx} color={C.accent2} width={2.2} label="v" />}
        <circle cx={px} cy={py} r={6} fill={C.accent} stroke={C.surface} strokeWidth={2} />
        <Label x={W - 12} y={H - 26} anchor="end" size={11} color={C.faint}>period {duration(T)}</Label>
        <Label x={W - 12} y={H - 10} anchor="end" size={11} color={C.faint}>a = {km(A)} km · Earth to scale</Label>
      </Svg>
    </Figure>
  );
}
