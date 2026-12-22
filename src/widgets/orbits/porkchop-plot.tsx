import { useMemo, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { AU, C, Figure, Label, M, Readout, Segmented, Svg, Toggle, pathFrom, useCanvas } from "../lib";
import {
  EARTH, MARS, dateLabel, daysFromDate, lambertArc, monthTicks, planetState, porkchop, transfer, type PorkchopGrid,
} from "./_orbitsb-lambert";
import { contour } from "./_orbits3-shared";

/**
 * Earth→Mars porkchop plot, computed live with a Lambert solver on a 64 × 64 grid of
 * departure and arrival dates. Default model: circular, coplanar planets (same mean
 * longitudes as the real ones); the toggle switches to JPL mean elements (eccentric, inclined).
 */

const WINDOWS = [
  { key: "2026", opp: [2027, 2, 19] },
  { key: "2028–29", opp: [2029, 3, 25] },
  { key: "2031", opp: [2031, 5, 4] },
  { key: "2033", opp: [2033, 6, 27] },
] as const;

const N = 64;
const LEVELS = [9, 10, 12, 15, 20, 30];
const cache = new Map<string, PorkchopGrid>();

function grid(w: number, real: boolean): PorkchopGrid {
  const key = `${w}-${real}`;
  const hit = cache.get(key);
  if (hit) return hit;
  const [y, m, d] = WINDOWS[w]!.opp;
  const O = daysFromDate(y, m, d);
  const g = porkchop(EARTH, MARS, O - 220, O + 20, O - 60, O + 330, N, N, !real);
  if (cache.size > 8) cache.clear();
  cache.set(key, g);
  return g;
}

function alphaFor(c3: number): number {
  if (c3 < 9) return 0.85;
  if (c3 < 10) return 0.68;
  if (c3 < 12) return 0.52;
  if (c3 < 15) return 0.38;
  if (c3 < 20) return 0.25;
  if (c3 < 30) return 0.14;
  return 0.05;
}

const PAD = { l: 62, r: 8, t: 10, b: 34 };

/** Lettering over thin lines: a rim of the paper's color round the letters interrupts the lines. */
const OVER_LINES: CSSProperties = { paintOrder: "stroke", stroke: C.surface, strokeWidth: 4, strokeLinejoin: "round" };

type XY = [number, number];

/** Centre for a label of half-width hw beside the dot p: the nearest place that covers the fewest of the points in `busy`. */
function clearSpot(p: XY, hw: number, busy: XY[], size: number): XY {
  let best: XY = [p[0], p[1] + 15];
  let least = Infinity;
  for (const [dx, dy] of [
    [0, 15], [0, -14], [hw + 9, 0], [-hw - 9, 0], [24, 15], [-24, 15], [24, -14], [-24, -14],
    [hw + 6, 11], [-hw - 6, 11], [hw + 6, -11], [-hw - 6, -11],
  ] as const) {
    const x = p[0] + dx;
    const y = p[1] + dy;
    if (x < hw + 2 || x > size - hw - 2 || y < 10 || y > size - 24) continue;
    const hits = busy.filter(([bx, by]) => Math.abs(bx - x) < hw + 2 && Math.abs(by - y) < 8).length;
    if (hits < least) {
      least = hits;
      best = [x, y];
    }
  }
  return best;
}

export default function PorkchopPlot({ window: w0 = 0 }: { window?: number }) {
  const [w, setW] = useState(Math.max(0, Math.min(WINDOWS.length - 1, Math.round(w0))));
  const [real, setReal] = useState(false);
  const g = useMemo(() => grid(w, real), [w, real]);
  const [pick, setPick] = useState<{ i: number; j: number; key: string } | null>(null);
  const key = `${w}-${real}`;
  const sel = pick && pick.key === key ? pick : g.best ? { i: g.best.i, j: g.best.j, key } : { i: N >> 1, j: N >> 1, key };
  const dep = g.dep[sel.i]!;
  const arr = g.arr[sel.j]!;
  const tr = useMemo(() => transfer(EARTH, MARS, dep, arr, !real), [dep, arr, real]);

  // The line between Type I and Type II: for each arrival date, the departure date that finds the Earth opposite the
  // arrival point, seen from the Sun (r₁ × r₂ has no component along the ecliptic's pole). In grid coordinates.
  const line180 = useMemo(() => {
    const e = g.dep.map((d) => planetState(EARTH, d, !real).r);
    const pts: XY[] = [];
    g.arr.forEach((d, j) => {
      const m = planetState(MARS, d, !real).r;
      const cross = e.map((r) => r[0] * m[1] - r[1] * m[0]);
      const i = cross.findIndex((c, q) => q < N - 1 && c > 0 !== cross[q + 1]! > 0 && e[q]![0] * m[0] + e[q]![1] * m[1] < 0);
      if (i >= 0) pts.push([i + cross[i]! / (cross[i]! - cross[i + 1]!), j]);
    });
    return pts;
  }, [g, real]);

  const d0 = g.dep[0]!;
  const d1 = g.dep[N - 1]!;
  const a0 = g.arr[0]!;
  const a1 = g.arr[N - 1]!;

  const canvas = useCanvas(
    ({ ctx, width, height, colors }) => {
      const pw = width - PAD.l - PAD.r;
      const ph = height - PAD.t - PAD.b;
      const X = (d: number) => PAD.l + ((d - d0) / (d1 - d0)) * pw;
      const Y = (d: number) => PAD.t + (1 - (d - a0) / (a1 - a0)) * ph;
      const cw = pw / (N - 1);
      const ch = ph / (N - 1);
      ctx.fillStyle = colors.surface;
      ctx.fillRect(PAD.l, PAD.t, pw, ph);
      ctx.save();
      ctx.beginPath();
      ctx.rect(PAD.l, PAD.t, pw, ph);
      ctx.clip();
      ctx.fillStyle = colors.accent;
      // Cells meet on whole pixels of the canvas, whose scale need not be a whole number, so translucent fills leave no seams.
      const scale = ctx.getTransform().a;
      const snap = (v: number) => Math.round(v * scale) / scale;
      for (let j = 0; j < N; j++) {
        const y0 = snap(Y(g.arr[j]!) - ch / 2);
        const y1 = snap(Y(g.arr[j]!) + ch / 2);
        for (let i = 0; i < N; i++) {
          const c = g.cells[j]![i];
          if (!c) continue;
          ctx.globalAlpha = alphaFor(c.c3);
          const x0 = snap(X(g.dep[i]!) - cw / 2);
          ctx.fillRect(x0, y0, snap(X(g.dep[i]!) + cw / 2) - x0, y1 - y0);
        }
      }
      ctx.globalAlpha = 1;
      // grid coordinates → pixels
      const gx = (fi: number) => PAD.l + (fi / (N - 1)) * pw;
      const gy = (fj: number) => PAD.t + (1 - fj / (N - 1)) * ph;
      // C3 contours
      const fC3 = (i: number, j: number) => g.cells[j]![i]?.c3 ?? NaN;
      ctx.strokeStyle = colors.fg;
      ctx.globalAlpha = 0.55;
      ctx.lineWidth = 1;
      for (const lv of LEVELS) {
        ctx.beginPath();
        for (const [x1, y1, x2, y2] of contour(fC3, N, N, lv)) {
          ctx.moveTo(gx(x1), gy(y1));
          ctx.lineTo(gx(x2), gy(y2));
        }
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      // the 180° line between Type I and Type II
      ctx.strokeStyle = colors.accent2;
      ctx.lineWidth = 1.6;
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      line180.forEach(([i, j], q) => (q ? ctx.lineTo(gx(i), gy(j)) : ctx.moveTo(gx(i), gy(j))));
      ctx.stroke();
      ctx.setLineDash([]);
      // lines of constant time of flight, named where they leave the frame, clear of the basin: the short flights above
      // their line at the right edge, the long ones below it at the left
      ctx.font = "10px ui-monospace, monospace";
      ctx.lineJoin = "round";
      for (const tof of [150, 200, 250, 300, 350, 400]) {
        ctx.strokeStyle = colors.faint;
        ctx.lineWidth = 1.6;
        ctx.globalAlpha = 0.8;
        ctx.beginPath();
        ctx.setLineDash([2, 4]);
        ctx.moveTo(X(d0), Y(d0 + tof));
        ctx.lineTo(X(d1), Y(d1 + tof));
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.globalAlpha = 1;
        const right = tof <= 250;
        const lx = right ? X(d1) - 16 : X(d0) + 15;
        const ly = right ? Y(d1 + tof) + 4 : Y(d0 + tof) + 4;
        ctx.textAlign = right ? "right" : "left";
        ctx.strokeStyle = colors.surface;
        ctx.lineWidth = 3;
        ctx.strokeText(`${tof} d`, lx, ly);
        ctx.fillStyle = colors.muted;
        ctx.fillText(`${tof} d`, lx, ly);
      }
      ctx.restore();
      // selection
      const sx = X(dep);
      const sy = Y(arr);
      ctx.strokeStyle = colors.fg;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(sx, sy, 6, 0, 2 * Math.PI);
      ctx.stroke();
      // axes
      ctx.strokeStyle = colors.faint;
      ctx.lineWidth = 1;
      ctx.strokeRect(PAD.l, PAD.t, pw, ph);
      ctx.fillStyle = colors.muted;
      ctx.font = "10px ui-monospace, monospace";
      ctx.textAlign = "center";
      for (const t of monthTicks(d0, d1, 2)) {
        ctx.fillRect(X(t.days), PAD.t + ph, 1, 4);
        ctx.fillText(t.label, X(t.days), PAD.t + ph + 15);
      }
      ctx.textAlign = "right";
      for (const t of monthTicks(a0, a1, 2)) {
        ctx.fillRect(PAD.l - 4, Y(t.days), 4, 1);
        ctx.fillText(t.label, PAD.l - 6, Y(t.days) + 3);
      }
      ctx.textAlign = "center";
      ctx.fillText("Departure date", PAD.l + pw / 2, height - 4);
      ctx.save();
      ctx.translate(10, PAD.t + ph / 2);
      ctx.rotate(-Math.PI / 2);
      ctx.fillText("Arrival date", 0, 0);
      ctx.restore();
    },
    [g, line180, dep, arr],
  );

  /** Only a cell that holds a solution can be picked: the blank corners are flights too short or too long to compute. */
  const choose = (i: number, j: number) => {
    if (g.cells[j]![i]) setPick({ i, j, key });
  };
  const pickAt = (e: PointerEvent<HTMLCanvasElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const pw = r.width - PAD.l - PAD.r;
    const ph = r.height - PAD.t - PAD.b;
    const fx = (e.clientX - r.left - PAD.l) / pw;
    const fy = 1 - (e.clientY - r.top - PAD.t) / ph;
    if (fx < -0.02 || fx > 1.02 || fy < -0.02 || fy > 1.02) return;
    const i = Math.max(0, Math.min(N - 1, Math.round(fx * (N - 1))));
    const j = Math.max(0, Math.min(N - 1, Math.round(fy * (N - 1))));
    choose(i, j);
  };
  const onKey = (e: KeyboardEvent<HTMLCanvasElement>) => {
    const step: Record<string, [number, number]> = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] };
    const s = step[e.key];
    if (!s) return;
    e.preventDefault();
    choose(Math.max(0, Math.min(N - 1, sel.i + s[0])), Math.max(0, Math.min(N - 1, sel.j + s[1])));
  };

  // ── the transfer, seen from ecliptic north ──
  const S = 300;
  const k = 128 / (1.7 * AU);
  const P = (v: readonly number[]): [number, number] => [S / 2 + v[0]! * k, S / 2 - v[1]! * k];
  const orbitOf = (pl: typeof EARTH, period: number) => {
    const pts: XY[] = [];
    for (let q = 0; q <= 120; q++) pts.push(P(planetState(pl, dep + (period * q) / 120, !real).r));
    return pts;
  };
  const earthOrbit = orbitOf(EARTH, 365.26);
  const marsOrbit = orbitOf(MARS, 687);
  const arc = tr ? lambertArc(tr.p1.r, tr.sol, 90).map(P) : [];
  const eDep = P(planetState(EARTH, dep, !real).r);
  const mDep = P(planetState(MARS, dep, !real).r);
  const mArr = P(planetState(MARS, arr, !real).r);
  const eArr = P(planetState(EARTH, arr, !real).r);
  // the two names go where the drawing leaves room for them
  const sunLines = Array.from({ length: 16 }, (_, q) => q / 15).flatMap((f): XY[] =>
    [eDep, mDep].map((p): XY => [S / 2 + (p[0] - S / 2) * f, S / 2 + (p[1] - S / 2) * f]),
  );
  const busy: XY[] = [...earthOrbit, ...marsOrbit, ...arc, ...arc, ...sunLines, eDep, mDep, mArr, eArr, eDep, mDep, mArr, eArr];
  const eName = clearSpot(eDep, 34, busy, S);
  const mName = clearSpot(mArr, 34, [...busy, eName, [eName[0] - 30, eName[1]], [eName[0] + 30, eName[1]]], S);
  const tof = arr - dep;
  const dthDeg = tr ? (tr.sol.dtheta * 180) / Math.PI : NaN;

  return (
    <Figure
      title="Earth → Mars porkchop plot"
      caption={
        <>
          Every cell is one Lambert solution: leave Earth on the date across the bottom, reach Mars on the date up the side. Stronger
          color means less launch energy C3; contours at 9, 10, 12, 15, 20 and 30 km²/s². Flights under 60 or over 520 days are left
          blank. Click or use the arrow keys to fly a transfer. The dashed blue line is a 180° transfer: Type I below it, Type II
          above. The planets’ orbits are circular and coplanar unless you switch on the real ones; do that and watch a ridge rise
          along that line.
        </>
      }
      readouts={
        <>
          <Readout label="Depart → arrive" value={`${dateLabel(dep)} → ${dateLabel(arr)}`} />
          <Readout label="Time of flight" value={tof} unit="days" sig={3} />
          <Readout label="C3 at departure" value={tr ? tr.c3 : "—"} unit={tr ? "km²/s²" : undefined} sig={3} tone="accent" />
          <Readout label={<><M>{"v_\\infty"}</M> at Mars</>} value={tr ? tr.vinfArr / 1000 : "—"} unit={tr ? "km/s" : undefined} sig={3} />
          <Readout
            label="Transfer angle"
            value={
              !tr ? "—" : Math.abs(dthDeg - 180) < 2.5 ? `${Math.round(dthDeg)}° · Hohmann-like` : `${Math.round(dthDeg)}° · Type ${dthDeg < 180 ? "I" : "II"}`
            }
          />
        </>
      }
      controls={
        <>
          <Segmented label="Launch window" value={w} onChange={setW} options={WINDOWS.map((x, i) => ({ value: i, label: x.key }))} />
          <Toggle label="Real planetary orbits (eccentric, inclined)" checked={real} onChange={setReal} />
        </>
      }
    >
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center" }}>
        <canvas
          ref={canvas.ref}
          tabIndex={0}
          role="img"
          aria-label="Porkchop plot of launch energy against departure and arrival date; arrow keys move the selected transfer"
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture?.(e.pointerId);
            pickAt(e);
          }}
          onPointerMove={(e) => {
            if (e.buttons & 1) pickAt(e);
          }}
          onKeyDown={onKey}
          style={{ flex: "1 1 340px", minWidth: 0, aspectRatio: "1 / 1", maxHeight: 420, cursor: "crosshair", touchAction: "none" }}
        />
        <div style={{ flex: "1 1 240px", minWidth: 0, maxWidth: 360 }}>
          <Svg interactive width={S} height={S} label="The selected transfer seen from above the ecliptic">
            <path d={pathFrom(earthOrbit, true)} fill="none" stroke={C.s2} strokeWidth={1.2} opacity={0.6} />
            <path d={pathFrom(marsOrbit, true)} fill="none" stroke={C.bad} strokeWidth={1.2} opacity={0.6} />
            <circle cx={S / 2} cy={S / 2} r={6} fill={C.warn} />
            {arc.length > 1 && <path d={pathFrom(arc)} fill="none" stroke={C.accent} strokeWidth={2.4} />}
            <line x1={S / 2} y1={S / 2} x2={eDep[0]} y2={eDep[1]} stroke={C.faint} strokeDasharray="3 3" />
            <line x1={S / 2} y1={S / 2} x2={mDep[0]} y2={mDep[1]} stroke={C.faint} strokeDasharray="3 3" />
            <circle cx={eArr[0]} cy={eArr[1]} r={3.5} fill="none" stroke={C.s2} strokeWidth={1.4} opacity={0.7} />
            <circle cx={mDep[0]} cy={mDep[1]} r={4} fill="none" stroke={C.bad} strokeWidth={1.4} />
            <circle cx={eDep[0]} cy={eDep[1]} r={5} fill={C.s2} />
            <circle cx={mArr[0]} cy={mArr[1]} r={5} fill={C.bad} />
            <g style={OVER_LINES}>
              <Label x={eName[0]} y={eName[1]} size={11} color={C.s2}>
                Earth, launch
              </Label>
              <Label x={mName[0]} y={mName[1]} size={11} color={C.bad}>
                Mars, arrival
              </Label>
            </g>
            <Label x={S / 2} y={S - 8} size={11} color={C.faint}>
              hollow: Mars at launch, Earth at arrival
            </Label>
          </Svg>
        </div>
      </div>
    </Figure>
  );
}
