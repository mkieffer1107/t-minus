import { useMemo, useState, type CSSProperties } from "react";
import { Button, C, ControlRow, Figure, Label, M, PlayControls, Readout, Segmented, Slider, Svg, formatNumber, pathFrom, usePlayback } from "../lib";
import { MU2, RE2 } from "./_orbits2-util";

/**
 * LVLH relative-motion sandbox: a chaser near a target in a 400 km circular orbit, propagated with the
 * closed-form Clohessy–Wiltshire solution. x is radial (up), y is along-track (direction of flight → right).
 * Units: km, km/s, s. Impulses are applied at the current playback time.
 */
type State = [number, number, number, number]; // x, y, vx, vy
type Burn = { t: number; dx: number; dy: number }; // km/s

const Z = 400;
const R0 = RE2 + Z;
const N = Math.sqrt(MU2 / (R0 * R0 * R0));
const T = (2 * Math.PI) / N;
const ORBITS = 4;
const T_END = ORBITS * T;

/** Clohessy–Wiltshire state transition over time dt (in-plane). */
function cw([x, y, vx, vy]: State, dt: number): State {
  const s = Math.sin(N * dt);
  const c = Math.cos(N * dt);
  return [
    (4 - 3 * c) * x + (s / N) * vx + (2 / N) * (1 - c) * vy,
    6 * (s - N * dt) * x + y - (2 / N) * (1 - c) * vx + ((4 * s - 3 * N * dt) / N) * vy,
    3 * N * s * x + c * vx + 2 * s * vy,
    -6 * N * (1 - c) * x - 2 * s * vx + (4 * c - 3) * vy,
  ];
}

const PRESETS: Record<string, { label: string; init: State; note: string }> = {
  behind: { label: "Behind, same orbit", init: [0, -2, 0, 0], note: "2 km behind, same orbit: a free equilibrium." },
  lower: { label: "1 km lower", init: [-1, -15, 0, 1.5 * N * 1], note: "circular orbit 1 km lower, drifting 3π km ahead per lap." },
  loop: { label: "Fly-around", init: [0, 2 * 0.001 / N, 0.001, 0], note: "after a 1 m/s radial burn, a closed 2:1 ellipse." },
};

function simulate(init: State, burns: Burn[], tEnd: number, steps: number) {
  const sorted = [...burns].sort((a, b) => a.t - b.t);
  const pts: { t: number; s: State }[] = [];
  let cur: State = init;
  let tc = 0;
  let bi = 0;
  for (let k = 0; k <= steps; k++) {
    const tk = (k / steps) * tEnd;
    while (bi < sorted.length && sorted[bi]!.t <= tk) {
      const b = sorted[bi]!;
      cur = cw(cur, b.t - tc);
      cur = [cur[0], cur[1], cur[2] + b.dx, cur[3] + b.dy];
      tc = b.t;
      bi++;
    }
    cur = cw(cur, tk - tc);
    tc = tk;
    pts.push({ t: tk, s: cur });
  }
  return pts;
}

const W = 640;
const H = 380;
const PAD = 34;
/** Lettering over a thin line: a rim of the paper's color round the letters interrupts the line. */
const OVER_LINES: CSSProperties = { paintOrder: "stroke", stroke: C.surface, strokeWidth: 4, strokeLinejoin: "round" };

export default function CwRelativeMotion({ preset: preset0 = "behind" }: { preset?: string }) {
  const [preset, setPreset] = useState(PRESETS[preset0] ? preset0 : "behind");
  const [burns, setBurns] = useState<Burn[]>([]);
  const [size, setSize] = useState(0.5);
  const playback = usePlayback({ duration: T_END, speed: T / 7 });
  const init = PRESETS[preset]!.init;

  const path = useMemo(() => simulate(init, burns, T_END, 720), [init, burns]);
  const now = Math.min(playback.t, T_END);
  const nowIdx = Math.min(path.length - 1, Math.floor((now / T_END) * (path.length - 1)));
  const cur = useMemo(() => {
    // exact state at `now`
    let s: State = init;
    let tc = 0;
    for (const b of [...burns].sort((a, c) => a.t - c.t)) {
      if (b.t > now) break;
      s = cw(s, b.t - tc);
      s = [s[0], s[1], s[2] + b.dx, s[3] + b.dy];
      tc = b.t;
    }
    return cw(s, now - tc);
  }, [init, burns, now]);

  // Equal-aspect view that fits the whole planned path and the target.
  const view = useMemo(() => {
    let x0 = 0, x1 = 0, y0 = 0, y1 = 0;
    for (const p of path) {
      x0 = Math.min(x0, p.s[0]); x1 = Math.max(x1, p.s[0]);
      y0 = Math.min(y0, p.s[1]); y1 = Math.max(y1, p.s[1]);
    }
    const spanY = Math.max(1, y1 - y0);
    const spanX = Math.max(0.5, x1 - x0);
    const k = Math.min((W - 2 * PAD) / spanY, (H - 2 * PAD) / spanX);
    const cy = (y0 + y1) / 2;
    const cx = (x0 + x1) / 2;
    return { k, cx, cy };
  }, [path]);
  const SX = (y: number) => W / 2 + (y - view.cy) * view.k;
  const SY = (x: number) => H / 2 - (x - view.cx) * view.k;

  // The V-bar's name goes beside its axis, above or below, at the free place nearest the middle.
  const vbar = useMemo(() => {
    const pts = path.map((p) => [W / 2 + (p.s[1] - view.cy) * view.k, H / 2 - (p.s[0] - view.cx) * view.k] as const);
    const tx = W / 2 + (0 - view.cy) * view.k;
    const ty = H / 2 - (0 - view.cx) * view.k;
    let best = { x: W / 2, y: ty - 10, hits: Infinity };
    for (const dx of [0, 40, -40, 80, -80, 120, -120, 160, -160, 200, -200]) {
      for (const dy of [-10, 13]) {
        const x = W / 2 + dx;
        const y = ty + dy;
        let hits = Math.abs(x - tx) < 108 ? 400 : 0; // the target itself
        for (const [px, py] of pts) if (Math.abs(px - x) < 92 && Math.abs(py - y) < 10) hits++;
        if (hits < best.hits) best = { x, y, hits };
      }
    }
    return best;
  }, [path, view]);

  const past = path.slice(0, nowIdx + 1).map((p) => [SX(p.s[1]), SY(p.s[0])] as [number, number]);
  past.push([SX(cur[1]), SY(cur[0])]);
  const future = path.slice(nowIdx).map((p) => [SX(p.s[1]), SY(p.s[0])] as [number, number]);

  const done = now >= T_END;
  const spent = burns.reduce((a, b) => a + Math.hypot(b.dx, b.dy), 0) * 1000;
  const range = Math.hypot(cur[0], cur[1]);
  const burnPts = burns.map((b) => {
    const st = simulate(init, burns.filter((q) => q.t < b.t), b.t, 1).at(-1)!.s;
    return { x: SX(st[1]), y: SY(st[0]), b };
  });

  // Scale bar: a "nice" length near 1/5 of the width.
  const target = (W - 2 * PAD) / 5 / view.k;
  const mag = Math.pow(10, Math.floor(Math.log10(target)));
  const nice = [1, 2, 5, 10].map((m) => m * mag).reduce((a, b) => (Math.abs(b - target) < Math.abs(a - target) ? b : a));

  const fire = (dx: number, dy: number) => {
    if (done) return;
    setBurns((bs) => [...bs, { t: now, dx: (dx * size) / 1000, dy: (dy * size) / 1000 }]);
    if (!playback.playing) playback.play();
  };

  return (
    <Figure
      title="Relative motion near a space station"
      caption={
        <>
          The target sits at the center of its own rotating frame (up = away from Earth, right = direction of flight), in a
          400 km orbit. Press play, then fire small burns. Try thrusting <em>toward</em> the target from behind (prograde): you
          rise, slow down and fall behind. A radial burn instead traces a closed 2:1 ellipse. Out-of-plane motion is left out.
        </>
      }
      readouts={
        <>
          <Readout label="Time" value={`${(now / T).toFixed(2)} orbits`} />
          <Readout label="Range to target" value={range} unit="km" sig={3} />
          <Readout label={<M>{"\\Delta v"}</M>} value={`${spent.toFixed(1)}`} unit="m/s" tone="accent" />
        </>
      }
      controls={
        <>
          <ControlRow>
          <Segmented
            label="Start"
            value={preset}
            onChange={(v) => {
              setPreset(v);
              setBurns([]);
              playback.reset();
            }}
            options={Object.entries(PRESETS).map(([k, p]) => ({ value: k, label: p.label }))}
          />
          </ControlRow>
          <Slider label="Burn size" value={size} onChange={setSize} min={0.1} max={2} step={0.1} unit="m/s" />
          <PlayControls playback={playback} label={done ? "Replay" : undefined} />
          <ControlRow>
            <Button disabled={done} onClick={() => fire(0, 1)} title="Burn along the direction of flight">▶ prograde</Button>
            <Button disabled={done} onClick={() => fire(0, -1)} title="Burn against the direction of flight">◀ retrograde</Button>
            <Button disabled={done} onClick={() => fire(1, 0)} title="Burn away from Earth">▲ radial up</Button>
            <Button disabled={done} onClick={() => fire(-1, 0)} title="Burn toward Earth">▼ radial down</Button>
            <Button variant="ghost" onClick={() => { setBurns([]); playback.reset(); }}>clear burns</Button>
          </ControlRow>
        </>
      }
    >
      <Svg width={W} height={H} label="Chaser path relative to the target in the local vertical, local horizontal frame">
        {/* axes through the target */}
        <line x1={0} y1={SY(0)} x2={W} y2={SY(0)} stroke={C.grid} strokeWidth={1.2} strokeDasharray="6 5" />
        <line x1={SX(0)} y1={0} x2={SX(0)} y2={H - 18} stroke={C.grid} strokeWidth={1.2} strokeDasharray="6 5" />
        <Label x={vbar.x} y={vbar.y} size={11} color={C.faint}>V-bar · direction of flight →</Label>
        <Label x={SX(0) > W - 190 ? SX(0) - 6 : SX(0) + 6} y={12} anchor={SX(0) > W - 190 ? "end" : "start"} size={11} color={C.faint}>R-bar · up (away from Earth)</Label>
        {/* paths */}
        <path d={pathFrom(future)} fill="none" stroke={C.faint} strokeWidth={1.2} strokeDasharray="3 4" />
        <path d={pathFrom(past)} fill="none" stroke={C.accent} strokeWidth={2.2} strokeLinejoin="round" />
        {burnPts.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={3.2} fill="none" stroke={C.warn} strokeWidth={1.5} />
        ))}
        {/* target */}
        <rect x={SX(0) - 7} y={SY(0) - 5} width={14} height={10} rx={2} fill={C.surface2} stroke={C.s2} strokeWidth={1.6} />
        <line x1={SX(0) - 13} y1={SY(0)} x2={SX(0) + 13} y2={SY(0)} stroke={C.s2} strokeWidth={1.6} />
        {/* chaser */}
        <circle cx={SX(cur[1])} cy={SY(cur[0])} r={5} fill={C.accent} />
        {/* scale bar */}
        <line x1={PAD} y1={H - 25} x2={PAD + nice * view.k} y2={H - 25} stroke={C.muted} strokeWidth={2} />
        <Label x={PAD + nice * view.k + 6} y={H - 25} anchor="start" size={11} color={C.muted} mono>
          {`${nice >= 1 ? formatNumber(nice, "int") : nice.toPrecision(1)} km`}
        </Label>
        <g style={OVER_LINES}>
          <Label x={W - 8} y={H - 9} anchor="end" size={11} color={C.faint}>{`Start: ${PRESETS[preset]!.note}`}</Label>
        </g>
      </Svg>
    </Figure>
  );
}
