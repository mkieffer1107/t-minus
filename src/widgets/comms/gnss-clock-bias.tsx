import { useMemo, useState } from "react";
import { C, Figure, Label, M, Readout, Segmented, Slider, Svg } from "../lib";

/**
 * 2-D toy of GNSS positioning. Three beacons broadcast their position and the time they sent the
 * signal. The receiver's clock is wrong by a fixed amount, so every *measured* range (pseudorange)
 * is too long by the same c·b. The learner subtracts a trial bias from all three ranges and sees
 * the circles shrink together; they meet at one point only when the trial bias equals the true one.
 * Units are arbitrary "range units" (one unit = the distance light covers in the corresponding time).
 */
const TRUE_BIAS = 18; // range units
const RX: [number, number] = [8, -6]; // true receiver position (x right, y up)
const GEOMS: Record<string, { label: string; sats: [number, number][] }> = {
  spread: {
    label: "Spread out",
    sats: [[10, 95], [-85, -40], [82, -62]],
  },
  clustered: {
    label: "Clustered",
    sats: [[-12, 92], [22, 98], [58, 84]],
  },
};

function fit(sats: [number, number][], d: number[]) {
  let px = sats.reduce((a, s) => a + s[0], 0) / sats.length;
  let py = sats.reduce((a, s) => a + s[1], 0) / sats.length - 20;
  for (let it = 0; it < 40; it++) {
    let a = 1e-9, b = 0, c = 1e-9, gx = 0, gy = 0;
    for (let i = 0; i < sats.length; i++) {
      const dx = px - sats[i][0], dy = py - sats[i][1];
      const r = Math.max(1e-6, Math.hypot(dx, dy));
      const ux = dx / r, uy = dy / r;
      const res = r - d[i];
      a += ux * ux; b += ux * uy; c += uy * uy;
      gx += ux * res; gy += uy * res;
    }
    const det = a * c - b * b;
    if (Math.abs(det) < 1e-12) break;
    const sx = -(c * gx - b * gy) / det;
    const sy = -(-b * gx + a * gy) / det;
    const k = Math.min(1, 30 / Math.max(1e-9, Math.hypot(sx, sy)));
    px += k * sx;
    py += k * sy;
  }
  const rms = Math.sqrt(sats.reduce((s, q, i) => s + (Math.hypot(px - q[0], py - q[1]) - d[i]) ** 2, 0) / sats.length);
  return { px, py, rms };
}

/** An × centered on a point. */
const cross = (x: number, y: number) => `M${x - 7},${y - 7}l14,14m-14,0l14,-14`;

export default function GnssClockBias({ geometry: g0 = "spread" }: { geometry?: string }) {
  const [bias, setBias] = useState(0);
  const [geom, setGeom] = useState<string>(GEOMS[g0] ? g0 : "spread");
  const sats = GEOMS[geom].sats;

  const measured = useMemo(() => sats.map((s) => Math.hypot(s[0] - RX[0], s[1] - RX[1]) + TRUE_BIAS), [sats]);
  const d = measured.map((m) => Math.max(0.5, m - bias));
  const sol = useMemo(() => fit(sats, d), [sats, bias]); // eslint-disable-line react-hooks/exhaustive-deps
  const err = Math.hypot(sol.px - RX[0], sol.py - RX[1]);

  const W = 480, H = 440, sc = 1, cx = 240, cy = 232;
  const X = (x: number) => cx + x * sc;
  const Y = (y: number) => cy - y * sc;
  const cols = [C.s1, C.s2, C.s3];
  // Round away solver noise (~1e-15) so the read-outs show a clean zero.
  const tidy = (v: number) => (v < 0.005 ? 0 : v);
  // Green only when the circles do meet: with the clustered beacons a misfit of 0.03 still leaves an error of a whole unit.
  const good = tidy(sol.rms) === 0;

  return (
    <Figure
      title="One unknown too many: the receiver clock"
      caption={
        <>
          Each circle is a measured range, drawn around its beacon. Because the receiver clock is wrong, all three are too big
          by the same amount. Slide the trial bias: the circles shrink together and meet in a single point when you have
          removed exactly the clock error. Then set the trial bias a unit or two off, switch to the clustered geometry, and see
          how a small misfit throws the fix much further.
        </>
      }
      readouts={
        <>
          <Readout label="Trial bias removed" value={bias} sig={3} unit="units" />
          <Readout label="Circle misfit (rms)" value={tidy(sol.rms)} sig={3} unit="units" tone={good ? "good" : "warn"} />
          <Readout label="Position error of best fit" value={tidy(err)} sig={3} unit="units" tone={err < 1 ? "good" : "bad"} />
        </>
      }
      controls={
        <>
          <Slider label={<>Trial bias <M>{"c\\,b"}</M></>} value={bias} onChange={setBias} min={0} max={40} step={0.5} unit="units" />
          <Segmented
            label="Beacon geometry"
            value={geom}
            onChange={setGeom}
            options={Object.entries(GEOMS).map(([value, v]) => ({ value, label: v.label }))}
          />
        </>
      }
    >
      <Svg width={W} height={H} maxWidth={520} label="Three range circles around three beacons; they meet in one point only when the clock bias is removed">
        {sats.map((s, i) => (
          <g key={i}>
            <circle cx={X(s[0])} cy={Y(s[1])} r={d[i] * sc} fill="none" stroke={cols[i]} strokeWidth={2} opacity={0.9} />
            <polygon points={`${X(s[0])},${Y(s[1]) - 8} ${X(s[0]) - 7},${Y(s[1]) + 6} ${X(s[0]) + 7},${Y(s[1]) + 6}`} fill={cols[i]} />
          </g>
        ))}
        {/* The other beacons' circles sweep over these names in the clustered layout, so each has a paper edge. */}
        <g stroke={C.bg} strokeWidth={4} strokeLinejoin="round" style={{ paintOrder: "stroke" }}>
          {sats.map((s, i) => (
            <Label key={i} x={X(s[0])} y={i === 1 ? Y(s[1]) - 18 : Y(s[1]) + 22} size={13} color={cols[i]}>{`beacon ${i + 1}`}</Label>
          ))}
        </g>
        <path d={cross(X(RX[0]), Y(RX[1]))} stroke={C.fg} strokeWidth={2} />
        <circle cx={X(sol.px)} cy={Y(sol.py)} r={5} fill={C.s5} />
        {/* The two marks are named below the circles, which at some setting run through any place nearer to them. */}
        <path d={cross(150, 426)} stroke={C.fg} strokeWidth={2} />
        <Label x={164} y={426} anchor="start" size={13} color={C.fg}>true position</Label>
        <circle cx={276} cy={426} r={5} fill={C.s5} />
        <Label x={288} y={426} anchor="start" size={13} color={C.s5}>best fit</Label>
      </Svg>
    </Figure>
  );
}
