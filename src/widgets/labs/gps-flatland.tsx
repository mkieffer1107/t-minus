import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { C, Figure, Label, M, Plot, Readout, Segmented, Slider, Svg, Toggle, useLab, useSvgDrag } from "../lib";
import { C_KM_S, flatFit, gaussians } from "./_gps-model";

/**
 * GPS in two dimensions. A receiver sits somewhere on a plane; three or four
 * transmitters broadcast time-stamped signals. The receiver's clock is off by
 * an unknown b, so every measured range is too long by the same c·b. Guessing
 * c·b shrinks or grows every circle together: only the right guess makes them
 * meet at one point. Units: km, with the clock bias as the range c·b in km.
 */

const W = 640;
const H = 380;
const PX = 2; // px per km → a 320 km × 190 km patch
const X0 = W / 2;
const Y0 = H / 2;
/** Hidden truth. */
const RX: [number, number] = [18, -12];
const CB_TRUE = 23.4;
const TX0: [number, number][] = [[-110, 55], [95, 70], [-20, -80], [125, -45]];
const SEED = 11;
/** RMS miss (km) that counts as "the circles meet": about 2 px on the map, a few px of slider travel. */
const FIX_TOL = 1;
/** Range of the clock-bias guess, km. */
const CB_MIN = 0;
const CB_MAX = 50;

/** Lettering over the circles: an outline in the color of the ground (the tinted rectangle below) keeps the lines out of it. */
const OVER_LINES: CSSProperties = { paintOrder: "stroke", stroke: `color-mix(in srgb, ${C.surface2} 35%, ${C.surface})`, strokeWidth: 4, strokeLinejoin: "round" };
/** To the nearest 10 m, a fraction of a line's width on the map: the solver's rounding error is not a distance. */
const to10m = (km: number) => Math.round(km * 100) / 100;

const toPx = (p: readonly [number, number]) => [X0 + p[0] * PX, Y0 - p[1] * PX] as const;
const clampKm = (v: number, lim: number) => Math.max(-lim, Math.min(lim, v));

export default function GpsFlatland({ transmitters: n0 = 3 }: { transmitters?: number }) {
  const lab = useLab();
  const [n, setN] = useState<3 | 4>(n0 === 4 ? 4 : 3);
  const [tx, setTx] = useState<[number, number][]>(TX0);
  const [cb, setCb] = useState(0);
  const [sigma, setSigma] = useState(0);
  const [reveal, setReveal] = useState(false);
  const active = useRef(0);

  const used = tx.slice(0, n);
  const z = useMemo(() => gaussians(SEED, 4), []);
  /** What the receiver measures: true distance + c·b + noise. */
  const meas = useMemo(
    () => tx.slice(0, n).map((t, i) => Math.hypot(t[0] - RX[0], t[1] - RX[1]) + CB_TRUE + sigma * z[i]!),
    [tx, n, sigma, z],
  );
  const radii = meas.map((m) => m - cb);
  const fit = flatFit(used, radii.map((r) => Math.max(0, r)));

  // RMS miss vs guessed bias: the V-shaped curve whose bottom is the answer.
  const curve = useMemo(() => {
    const pts: [number, number][] = [];
    for (let g = CB_MIN; g <= CB_MAX + 1e-9; g += 0.5) pts.push([g, flatFit(used, meas.map((m) => Math.max(0, m - g))).rms]);
    return pts;
  }, [meas]); // eslint-disable-line react-hooks/exhaustive-deps -- meas already depends on tx and n

  const found = fit.rms < FIX_TOL && sigma === 0 && Math.abs(cb - CB_TRUE) < 2;
  useEffect(() => {
    if (found) lab.report("flatland-fix");
  }, [found, lab]);

  const drag = useSvgDrag((p) => {
    const i = active.current;
    const km: [number, number] = [clampKm((p.x - X0) / PX, 150), clampKm((Y0 - p.y) / PX, 88)];
    setTx((prev) => prev.map((t, k) => (k === i ? km : t)));
  });

  const [fx, fy] = toPx([fit.x, fit.y]);
  const [rx, ry] = toPx(RX);
  /** The cross's name goes on its left when the revealed receiver, or the frame's edge, is on its right; the receiver's name then goes right. */
  const fitLeft = fx > W - 70 || (reveal && fx < rx - 6);
  const missTone = found ? "good" : fit.rms < 3 ? "warn" : "default";

  return (
    <Figure
      kicker="Simulator"
      title="Flatland GPS: find the clock error"
      caption={
        <>
          Each circle is a measured range minus your guess of the clock error <M>{"c\\,b"}</M>. Slide the guess until the
          circles pass through one point: that point is the receiver and that guess is its clock error. Then switch on range
          noise with four transmitters, and watch the meeting point smear. Drag the transmitters to change the geometry.
        </>
      }
      readouts={
        <>
          <Readout label="Guessed c·b" value={cb} unit="km" sig={3} />
          <Readout label="…as a clock error" value={(cb / C_KM_S) * 1e6} unit="µs" sig={3} />
          <Readout label="RMS miss of the circles" value={to10m(fit.rms)} unit="km" sig={2} tone={missTone} />
          {reveal && <Readout label="Fix error" value={to10m(Math.hypot(fit.x - RX[0], fit.y - RX[1]))} unit="km" sig={2} tone="accent" />}
        </>
      }
      controls={
        <>
          <Slider label={<>Guessed clock error <M>{"c\\,b"}</M></>} value={cb} onChange={setCb} min={CB_MIN} max={CB_MAX} step={0.1} unit="km" />
          <Slider label="Range noise σ" value={sigma} onChange={setSigma} min={0} max={5} step={0.1} unit="km" />
          <Segmented label="Transmitters" value={n} onChange={setN} options={[3, 4] as const} />
          <Toggle label="Reveal the true position" checked={reveal} onChange={setReveal} />
        </>
      }
    >
      <Svg interactive width={W} height={H} style={{ overflow: "hidden" }} label="A plane with transmitters, the circles of measured range around each, and the best meeting point">
        <rect x={0} y={0} width={W} height={H} fill={C.surface2} opacity={0.35} />
        {/* 50 km scale bar */}
        <line x1={20} y1={H - 18} x2={20 + 50 * PX} y2={H - 18} stroke={C.muted} strokeWidth={2} />
        {used.map((t, i) => {
          const [cx, cy] = toPx(t);
          const r = radii[i]!;
          return (
            <circle key={`c${i}`} cx={cx} cy={cy} r={Math.max(0, r) * PX} fill="none" stroke={`var(--w-${i + 1})`}
              strokeWidth={1.8} strokeDasharray={r < 0 ? "4 4" : undefined} opacity={0.85} />
          );
        })}
        <g style={OVER_LINES}>
          <Label x={20 + 25 * PX} y={H - 30} size={11}>50 km</Label>
          <Label x={fitLeft ? fx - 10 : fx + 10} y={fy - 12} anchor={fitLeft ? "end" : "start"} size={11} color={found ? C.good : C.fg}>best fit</Label>
          {reveal && <Label x={fitLeft ? rx + 8 : rx - 8} y={ry + 14} anchor={fitLeft ? "start" : "end"} size={11} color={C.accent}>receiver</Label>}
        </g>
        {reveal && <circle cx={rx} cy={ry} r={5} fill={C.accent} />}
        {/* best meeting point, over the revealed receiver so that the two can be compared */}
        <g stroke={found ? C.good : C.fg} strokeWidth={2}>
          <line x1={fx - 7} y1={fy - 7} x2={fx + 7} y2={fy + 7} />
          <line x1={fx - 7} y1={fy + 7} x2={fx + 7} y2={fy - 7} />
        </g>
        {used.map((t, i) => {
          const [cx, cy] = toPx(t);
          return (
            <g key={`t${i}`} style={{ cursor: "grab", touchAction: "none" }}
              onPointerDown={(e) => {
                active.current = i;
                drag(e);
              }}>
              <circle cx={cx} cy={cy} r={14} fill="transparent" />
              <rect x={cx - 6} y={cy - 6} width={12} height={12} fill={`var(--w-${i + 1})`} stroke={C.fg} strokeWidth={1} />
              {/* above the transmitter, or below it at the top edge */}
              <g style={OVER_LINES}>
                <Label x={cx} y={cy < 28 ? cy + 17 : cy - 16} size={12} color={`var(--w-${i + 1})`} bold>{`T${i + 1}`}</Label>
              </g>
            </g>
          );
        })}
      </Svg>
      <Plot
        height={170}
        x={{ label: "Guessed c·b (km)", domain: [CB_MIN, CB_MAX] }}
        y={{ label: "RMS miss (km)" }}
        series={[{ points: curve, color: 2 }]}
        markers={[{ x: cb, y: fit.rms, color: C.accent }]}
        hover={false}
      />
    </Figure>
  );
}
