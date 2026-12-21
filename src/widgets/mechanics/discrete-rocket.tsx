import { useMemo, useState } from "react";
import { Arrow, C, Figure, Label, M, PlayControls, Plot, Readout, Slider, Svg, clamp, sample, usePlayback } from "../lib";

/**
 * A rocket made of throws. You sit on a frictionless sled with a crate of
 * "propellant" split into N pieces, and throw the pieces backwards one at a
 * time, each leaving at speed u relative to you. Momentum conservation gives
 * each kick; as N grows the staircase approaches u·ln(m0/mf).
 */

const M_DRY = 100; // kg: you and the sled
const U = 10; // m/s: speed of each piece relative to you after the throw
const SC = 8; // px per metre in the scene
const SLED_X = 400;
const GROUND_Y = 120;

export default function DiscreteRocket({ pieces = 4, load: load0 = 3 }: { pieces?: number; load?: number }) {
  const [n, setN] = useState(Math.round(clamp(pieces, 1, 64)));
  const [load, setLoad] = useState(clamp(load0, 0.5, 9));

  const duration = clamp(0.4 * n, 3, 7);
  const pb = usePlayback({ duration });
  const gap = duration / (n + 1); // seconds between throws

  const mp = load * M_DRY;
  const m0 = M_DRY + mp;
  const piece = mp / n;
  const limit = U * Math.log(m0 / M_DRY);

  // speed after each throw: v[0] = 0, v[k] after k throws
  const speeds = useMemo(() => {
    const v = [0];
    for (let k = 1; k <= n; k++) {
      const before = M_DRY + (n - k + 1) * piece; // mass just before throw k, the piece included
      v.push(v[k - 1]! + (piece * U) / before);
    }
    return v;
  }, [n, piece]);

  // Guard both ends: the playback clock can step slightly below zero on its first frame.
  const thrown = clamp(Math.floor(pb.t / gap + 1e-9), 0, n);
  const vNow = speeds[thrown]!;
  const vEnd = speeds[n]!;

  const stair = useMemo(() => {
    const pts: [number, number][] = [[0, 0]];
    for (let k = 1; k <= n; k++) pts.push([k / n, speeds[k - 1]!], [k / n, speeds[k]!]);
    return pts;
  }, [n, speeds]);
  const soFar = useMemo(() => stair.slice(0, 1 + 2 * thrown), [stair, thrown]);
  const smooth = useMemo(() => sample((x) => U * Math.log(m0 / (m0 - x * mp)), 0, 1, 120), [m0, mp]);

  // ── the scene, in a frame that follows the sled ──
  const sledPos = (t: number) => {
    // distance travelled: speed is speeds[i] between throw i and throw i + 1
    let x = 0;
    for (let i = 1; i <= n; i++) {
      const t0 = i * gap;
      if (t <= t0) break;
      const t1 = i === n ? t : Math.min(t, (i + 1) * gap);
      x += speeds[i]! * (t1 - t0);
    }
    return x;
  };
  const here = sledPos(pb.t);
  const crate = Math.sqrt(load / 9);
  const cw = 54 * crate;
  const ch = 62 * crate;
  const cols = Math.max(1, Math.ceil(Math.sqrt((n * cw) / ch)));
  const rows = Math.ceil(n / cols);
  const cellW = cw / cols;
  const cellH = ch / rows;
  const side = clamp(Math.sqrt(cellW * cellH), 2.5, 13);
  const crateX = SLED_X - 36 - cw;
  const crateY = GROUND_Y - 14 - ch;

  const flying: { x: number; forward: boolean }[] = [];
  for (let j = 1; j <= thrown; j++) {
    const tj = j * gap;
    const w = speeds[j]! - U; // ground-frame velocity of piece j
    const xGround = sledPos(tj) + w * (pb.t - tj);
    flying.push({ x: crateX - 6 - (here - xGround) * SC, forward: w > 0 });
  }
  const tickShift = (here * SC) % 40;

  return (
    <Figure
      title="A rocket, one throw at a time"
      caption={
        <>
          You are on a sled on frictionless ice with a crate of propellant. Press <strong>Throw</strong>: each kick is bigger than
          the one before, because the sled is lighter every time. Then cut the same propellant into <strong>more, smaller
          pieces</strong> and watch the staircase climb toward the dashed curve. Finally <strong>carry more propellant</strong>:
          the final speed grows, but each extra crate adds less than the last. Pieces drawn in yellow are moving <em>forward</em>{" "}
          over the ice: by then you have outrun your own exhaust.
        </>
      }
      readouts={
        <>
          <Readout label="Speed now" value={vNow} unit="m/s" sig={3} tone="accent" />
          <Readout label="After the last throw" value={vEnd} unit="m/s" sig={3} />
          <Readout label={<>Smooth limit <M>{"u\\ln(m_0/m_f)"}</M></>} value={limit} unit="m/s" sig={3} />
          <Readout label="Throws fall short by" value={`${((1 - vEnd / limit) * 100).toFixed(1)}%`} />
        </>
      }
      controls={
        <>
          <Slider
            label="Pieces"
            value={n}
            onChange={(v) => {
              setN(Math.round(v));
              pb.reset();
            }}
            min={1}
            max={64}
            step={1}
            log
            format={(v) => `${v.toFixed(0)} × ${Number((mp / v).toPrecision(3))} kg`}
          />
          <Slider
            label="Propellant carried"
            value={load}
            onChange={(v) => {
              setLoad(v);
              pb.reset();
            }}
            min={0.5}
            max={9}
            step={0.5}
            format={(v) => `${v.toFixed(1)} × your mass`}
          />
          <PlayControls playback={pb} label="Throw" />
        </>
      }
    >
      <Svg width={640} height={140} label="A person on a sled throwing pieces of propellant backward">
        {/* ice, with marks that slide past as the sled speeds up */}
        <line x1={0} y1={GROUND_Y} x2={640} y2={GROUND_Y} stroke={C.muted} strokeWidth={1.3} />
        {Array.from({ length: 18 }, (_, i) => {
          const x = i * 40 - tickShift;
          return x >= 0 && x <= 640 ? <line key={i} x1={x} y1={GROUND_Y} x2={x - 7} y2={GROUND_Y + 9} stroke={C.faint} strokeWidth={1} /> : null;
        })}

        {/* thrown pieces */}
        {flying.map((p, i) =>
          p.x > -20 ? (
            <rect key={i} x={p.x - side / 2} y={GROUND_Y - 38 - side / 2} width={side} height={side} rx={1.5} fill={p.forward ? C.s4 : C.s1} opacity={0.9} />
          ) : null,
        )}

        {/* sled */}
        <rect x={SLED_X - 96} y={GROUND_Y - 14} width={150} height={8} rx={3} fill={C.surface2} stroke={C.muted} strokeWidth={1.2} />
        <path d={`M${SLED_X - 100},${GROUND_Y - 1}h152q8,0 10,-7`} fill="none" stroke={C.muted} strokeWidth={1.6} strokeLinecap="round" />
        <path d={`M${SLED_X - 70},${GROUND_Y - 6}v5M${SLED_X + 20},${GROUND_Y - 6}v5`} stroke={C.muted} strokeWidth={1.4} />

        {/* you */}
        <rect x={SLED_X - 22} y={GROUND_Y - 52} width={24} height={38} rx={6} fill={C.s2} opacity={0.55} stroke={C.s2} strokeWidth={1.2} />
        <circle cx={SLED_X - 10} cy={GROUND_Y - 62} r={8.5} fill={C.s2} opacity={0.55} stroke={C.s2} strokeWidth={1.2} />
        <Label x={SLED_X + 9} y={GROUND_Y - 30} anchor="start" size={10.5} color={C.faint}>
          {`you + sled`}
        </Label>
        <Label x={SLED_X + 9} y={GROUND_Y - 44} anchor="start" size={10.5} color={C.faint} mono>
          {`${M_DRY} kg`}
        </Label>

        {/* crate of propellant: one cell per piece still on board */}
        <rect x={crateX - 1.5} y={crateY - 1.5} width={cw + 3} height={ch + 3} rx={2} fill="none" stroke={C.faint} strokeWidth={1} strokeDasharray="3 3" />
        {Array.from({ length: n - thrown }, (_, i) => {
          const idx = thrown + i; // pieces leave from the first cell on
          const col = idx % cols;
          const row = Math.floor(idx / cols);
          return (
            <rect
              key={idx}
              x={crateX + col * cellW + 0.6}
              y={crateY + row * cellH + 0.6}
              width={Math.max(0.5, cellW - 1.2)}
              height={Math.max(0.5, cellH - 1.2)}
              rx={1.2}
              fill={C.s1}
              opacity={0.85}
            />
          );
        })}

        {/* velocity */}
        <Arrow x1={SLED_X - 10} y1={24} x2={SLED_X - 10 + vNow * 5.5} y2={24} color={3} width={3} head={11} />
        <Label x={SLED_X - 18} y={24} anchor="end" size={12} color={C.s3} mono bold>
          {`v = ${vNow.toFixed(1)} m/s`}
        </Label>
        <Label x={8} y={14} anchor="start" size={10.5} color={C.faint}>
          {`each piece leaves at u = ${U} m/s`}
        </Label>
        <Label x={8} y={30} anchor="start" size={10.5} color={C.faint}>
          relative to you
        </Label>
        <Label x={8} y={47} anchor="start" size={10.5} color={C.faint} mono>
          {`thrown ${thrown} of ${n}`}
        </Label>
      </Svg>

      <Plot
        height={236}
        x={{ label: "Fraction of the propellant thrown", domain: [0, 1] }}
        y={{ label: "Your speed (m/s)", domain: [0, 24] }}
        series={[
          { points: smooth, color: 2, dashed: true, label: "smooth burn: u·ln(m₀/m)" },
          { points: stair, color: C.faint, width: 1.3, label: "all throws" },
          { points: soFar, color: 1, width: 2.8, label: "thrown so far" },
        ]}
        lines={[{ y: limit, label: `limit ${limit.toFixed(1)} m/s`, color: C.accent2, labelAt: "start" }]}
        markers={[
          // Label the end point only when it sits clear of the limit line's own label.
          ...(thrown < n ? [{ x: 1, y: vEnd, label: limit - vEnd > 2.2 ? `all thrown: ${vEnd.toFixed(1)} m/s` : undefined, color: C.faint }] : []),
          { x: thrown / n, y: vNow, label: `${vNow.toFixed(1)} m/s`, color: 1 },
        ]}
        hover={false}
      />
    </Figure>
  );
}
