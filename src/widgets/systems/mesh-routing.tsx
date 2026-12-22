import { useMemo, useState } from "react";
import { Button, C, Figure, PlayControls, Plot, Readout, Select, Slider, useCanvas, usePlayback } from "../lib";
import { LAKES, LAND } from "./_coasts";
import { CITIES, COUNT, KM_PER_MS, PARTNERS, RE, dot, groundDistance, place, positions, quickest, type City, type Route, type V3 } from "./_mesh";

/**
 * The quickest route between two cities through a shell laid out like Starlink's first one, found again at every moment
 * (the model is in _mesh.ts). The view looks straight down on the middle of the great circle between them, in axes that
 * turn with the Earth, so the ground stands still and the satellites drift over it.
 */
const PAIRS: readonly (readonly [City, City])[] = [
  ["london", "newyork"],
  ["tokyo", "losangeles"],
  ["london", "singapore"],
  ["singapore", "sydney"],
  ["london", "johannesburg"],
  ["newyork", "saopaulo"],
];
const DURATION = 600; // s
const STEP = 2.5; // s between the points of the graph
const GLASS = 0.67; // speed of light in fiber over c, as in the satellite networks lesson

const unit = (a: V3): V3 => {
  const n = Math.hypot(a[0], a[1], a[2]);
  return [a[0] / n, a[1] / n, a[2] / n];
};
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

/** Coasts as unit vectors, with steps of at most 2.5° so that they follow the sphere. */
const RINGS: V3[][] = [...LAND, ...LAKES].map((ring) => {
  const out: V3[] = [];
  ring.forEach((a, k) => {
    const b = ring[(k + 1) % ring.length]!;
    const n = Math.max(1, Math.ceil(Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1])) / 2.5));
    for (let j = 0; j < n; j++) out.push(place(a[1] + ((b[1] - a[1]) * j) / n, a[0] + ((b[0] - a[0]) * j) / n));
  });
  return out;
});
/** Parallels and meridians every 15°. */
const GRATICULE: V3[][] = [
  ...Array.from({ length: 11 }, (_, k) => Array.from({ length: 121 }, (_, j) => place(-75 + 15 * k, -180 + 3 * j))),
  ...Array.from({ length: 24 }, (_, k) => Array.from({ length: 51 }, (_, j) => place(-75 + 3 * j, 15 * k))),
];

/** Travel time through the mesh at every step of the ten minutes, and how often the route changes. */
function record(from: V3, to: V3, out: ReadonlySet<number>) {
  const pts: [number, number][] = [];
  let changes = 0;
  let last = "";
  const pos = new Float64Array(3 * COUNT);
  for (let t = 0; t <= DURATION; t += STEP) {
    const r = quickest(positions(t, pos), from, to, out);
    const key = r ? r.sats.join() : "none";
    if (last && key !== last) changes++;
    last = key;
    pts.push([t / 60, r ? r.ms : NaN]);
  }
  return { pts, changes };
}

/** Which satellite to lose: of those between the first and the last, the one the route can spare least. */
function dearest(pos: Float64Array, from: V3, to: V3, route: Route, out: readonly number[]): number {
  const inner = route.sats.length > 2 ? route.sats.slice(1, -1) : route.sats;
  const without = inner.map((s) => quickest(pos, from, to, new Set([...out, s]))?.ms ?? Infinity);
  return inner[without.indexOf(Math.max(...without))]!;
}

const NONE: readonly number[] = [];

export default function MeshRouting() {
  const [pair, setPair] = useState("0");
  const [out, setOut] = useState<readonly number[]>(NONE);
  const pb = usePlayback({ duration: DURATION, speed: 12 });
  const t = pb.t;
  const [fromId, toId] = PAIRS[Number(pair)]!;
  const from = CITIES[fromId];
  const to = CITIES[toId];

  const down = useMemo(() => new Set(out), [out]);
  const pos = useMemo(() => positions(t), [t]);
  const route = useMemo(() => quickest(pos, from.at, to.at, down), [pos, from, to, down]);
  const whole = useMemo(() => record(from.at, to.at, new Set()), [from, to]);
  const now = useMemo(() => (down.size ? record(from.at, to.at, down) : whole), [from, to, down, whole]);
  const ground = groundDistance(from.at, to.at);
  const glass = ground / (GLASS * KM_PER_MS);
  const vacuum = ground / KM_PER_MS;

  const view = useMemo(() => {
    const m = unit([from.at[0] + to.at[0], from.at[1] + to.at[1], from.at[2] + to.at[2]]);
    const e = unit(cross([0, 0, 1], m));
    const n = cross(m, e);
    return { m, e, n, dx: RE * Math.abs(dot(from.at, e)), dy: RE * Math.abs(dot(from.at, n)) };
  }, [from, to]);

  const canvas = useCanvas(
    ({ ctx, width: w, height: h, colors }) => {
      const { m, e, n } = view;
      const cx = w / 2;
      const cy = h / 2;
      // Pixels per km. The last term keeps the first and the last satellite in the picture: at 25° above the horizon one
      // stands 8.5° of ground from the city, up to 1,120 km as drawn here.
      const k = Math.min((w / 2 - Math.max(44, 0.14 * w)) / view.dx, (h / 2 - 40) / view.dy, h / 2 / (view.dy + 1200));
      const X = (v: V3, r = RE) => cx + k * r * dot(v, e);
      const Y = (v: V3, r = RE) => cy - k * r * dot(v, n);
      const small = w < 480;
      ctx.lineJoin = "round";
      ctx.lineCap = "round";

      // the globe
      ctx.beginPath();
      ctx.arc(cx, cy, k * RE, 0, 2 * Math.PI);
      ctx.fillStyle = colors.surface;
      ctx.fill();
      const lines = (paths: V3[][], closed: boolean) => {
        ctx.beginPath();
        for (const p of paths) {
          let was = false;
          for (let i = 0; i < p.length + (closed ? 1 : 0); i++) {
            const v = p[i % p.length]!;
            const seen = dot(v, m) > 0;
            if (seen && was) ctx.lineTo(X(v), Y(v));
            else if (seen) ctx.moveTo(X(v), Y(v));
            was = seen;
          }
        }
        ctx.stroke();
      };
      // land: a point on the far side is moved out to the edge of the disk, which closes the shape along the edge
      ctx.beginPath();
      for (const ring of RINGS) {
        if (!ring.some((v) => dot(v, m) > 0)) continue;
        ring.forEach((v, i) => {
          let a = dot(v, e);
          let b = dot(v, n);
          if (dot(v, m) <= 0) {
            const q = Math.hypot(a, b) || 1;
            a /= q;
            b /= q;
          }
          if (i) ctx.lineTo(cx + k * RE * a, cy - k * RE * b);
          else ctx.moveTo(cx + k * RE * a, cy - k * RE * b);
        });
        ctx.closePath();
      }
      ctx.fillStyle = colors.grid;
      ctx.fill("evenodd");
      ctx.strokeStyle = colors.grid;
      ctx.lineWidth = 1;
      lines(GRATICULE, false);
      ctx.strokeStyle = colors.faint;
      ctx.lineWidth = 0.9;
      lines(RINGS, true);
      ctx.beginPath();
      ctx.arc(cx, cy, k * RE, 0, 2 * Math.PI);
      ctx.lineWidth = 1.2;
      ctx.stroke();

      // satellites and their links
      const at = (s: number): readonly [number, number, boolean] => {
        const x = pos[3 * s]! * e[0] + pos[3 * s + 1]! * e[1] + pos[3 * s + 2]! * e[2];
        const y = pos[3 * s]! * n[0] + pos[3 * s + 1]! * n[1] + pos[3 * s + 2]! * n[2];
        const z = pos[3 * s]! * m[0] + pos[3 * s + 1]! * m[1] + pos[3 * s + 2]! * m[2];
        return [cx + k * x, cy - k * y, z > 0 || x * x + y * y > RE * RE];
      };
      const spots = Array.from({ length: COUNT }, (_, s) => at(s));
      const near = (p: readonly [number, number, boolean]) => p[2] && p[0] > -60 && p[0] < w + 60 && p[1] > -60 && p[1] < h + 60;
      ctx.strokeStyle = colors.accent2;
      ctx.globalAlpha = 0.28;
      ctx.lineWidth = small ? 0.6 : 0.8;
      ctx.beginPath();
      for (let s = 0; s < COUNT; s++) {
        const a = spots[s]!;
        if (down.has(s) || !a[2]) continue;
        for (const q of [PARTNERS[4 * s]!, PARTNERS[4 * s + 2]!]) {
          const b = spots[q]!;
          if (down.has(q) || !b[2] || !(near(a) || near(b))) continue;
          ctx.moveTo(a[0], a[1]);
          ctx.lineTo(b[0], b[1]);
        }
      }
      ctx.stroke();
      ctx.globalAlpha = 1;
      ctx.fillStyle = colors.accent2;
      for (let s = 0; s < COUNT; s++) {
        const a = spots[s]!;
        if (down.has(s) || !near(a)) continue;
        ctx.beginPath();
        ctx.arc(a[0], a[1], small ? 1.4 : 1.9, 0, 2 * Math.PI);
        ctx.fill();
      }

      // the great circle on the ground
      ctx.strokeStyle = colors.fg;
      ctx.lineWidth = 1.3;
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      const angle = ground / RE;
      for (let i = 0; i <= 60; i++) {
        const f = i / 60;
        const a = Math.sin((1 - f) * angle) / Math.sin(angle);
        const b = Math.sin(f * angle) / Math.sin(angle);
        const v: V3 = [a * from.at[0] + b * to.at[0], a * from.at[1] + b * to.at[1], a * from.at[2] + b * to.at[2]];
        if (i) ctx.lineTo(X(v), Y(v));
        else ctx.moveTo(X(v), Y(v));
      }
      ctx.stroke();
      ctx.setLineDash([]);

      // the route
      if (route) {
        const first = spots[route.sats[0]!]!;
        const last = spots[route.sats[route.sats.length - 1]!]!;
        ctx.strokeStyle = colors.accent;
        ctx.lineWidth = small ? 1.4 : 1.7;
        ctx.beginPath();
        ctx.moveTo(X(from.at), Y(from.at));
        ctx.lineTo(first[0], first[1]);
        ctx.moveTo(last[0], last[1]);
        ctx.lineTo(X(to.at), Y(to.at));
        ctx.stroke();
        ctx.lineWidth = small ? 2.6 : 3.4;
        ctx.beginPath();
        route.sats.forEach((s, i) => (i ? ctx.lineTo(spots[s]![0], spots[s]![1]) : ctx.moveTo(spots[s]![0], spots[s]![1])));
        ctx.stroke();
        ctx.fillStyle = colors.accent;
        for (const s of route.sats) {
          ctx.beginPath();
          ctx.arc(spots[s]![0], spots[s]![1], small ? 3.2 : 4.4, 0, 2 * Math.PI);
          ctx.fill();
        }
      }
      // satellites that are out, in ink: red would lie on the orange of the route
      ctx.strokeStyle = colors.fg;
      ctx.lineWidth = 2.2;
      for (const s of down) {
        const a = spots[s]!;
        if (!near(a)) continue;
        const r = small ? 4 : 5;
        ctx.beginPath();
        ctx.moveTo(a[0] - r, a[1] - r);
        ctx.lineTo(a[0] + r, a[1] + r);
        ctx.moveTo(a[0] - r, a[1] + r);
        ctx.lineTo(a[0] + r, a[1] - r);
        ctx.stroke();
      }

      // the two cities
      const family = getComputedStyle(ctx.canvas).fontFamily || "sans-serif";
      ctx.font = `600 ${small ? 12.5 : 14}px ${family}`;
      for (const c of [from, to]) {
        const x = X(c.at);
        const y = Y(c.at);
        ctx.fillStyle = colors.fg;
        ctx.strokeStyle = colors.surface;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(x, y, small ? 4 : 5, 0, 2 * Math.PI);
        ctx.fill();
        ctx.stroke();
        // The name stands beside its dot, where the quickest route doesn't come in: on the outer side for a pair that
        // lies east and west, and for one that lies north and south right of the northern city, left of the southern
        // one. Without room there (a phone) it goes above the northern city and below the southern one.
        const left = view.dx >= view.dy ? x < cx : y > cy;
        const gap = small ? 9 : 11;
        const long = ctx.measureText(c.name).width;
        const beside = left ? x - gap - long > 2 : x + gap + long < w - 2;
        const half = long / 2 + 5;
        ctx.textAlign = beside ? (left ? "right" : "left") : "center";
        const tx = beside ? x + (left ? -gap : gap) : Math.min(w - half, Math.max(half, x));
        const ty = beside ? y + (small ? 4.5 : 5) : y < cy ? y - 13 : y + (small ? 19 : 23);
        ctx.lineWidth = 4;
        ctx.strokeText(c.name, tx, ty);
        ctx.fillText(c.name, tx, ty);
      }
    },
    [pos, route, view, down, from, to, ground],
  );

  const top = Math.max(glass, ...now.pts.map((p) => (Number.isFinite(p[1]) ? p[1] : 0)));
  const ms = route ? route.ms : NaN;
  return (
    <Figure
      title="The quickest way through the mesh"
      caption={
        <>
          A shell laid out like Starlink's first one, 72 planes of 22 satellites at 550 km, with four laser links to each: ahead, behind, and to the satellites
          level with it on either side. The thick line is the quickest route, found afresh for every picture, with the radio links up and down at its ends. The
          dashed line is the great circle on the ground. Let the clock run, then knock out one satellite after another. A cross marks each one that's gone, and
          the new route may run right past it. Then choose a pair that lies north and south, and compare the mesh with the glass. (Only the light's own travel
          time is counted, and a terminal can use any satellite more than 25° above its horizon.)
        </>
      }
      readouts={
        <>
          <Readout label="Quickest route, one way" value={route ? ms.toFixed(1) : "none"} unit={route ? "ms" : undefined} tone="accent" />
          <Readout label="Straight cable of glass" value={glass.toFixed(1)} unit="ms" />
          <Readout label="Laser links used" value={route ? `${route.sats.length - 1}` : "–"} />
          <Readout label="Route changes in 10 min" value={`${now.changes}`} />
        </>
      }
      controls={
        <>
          <Select
            label="From and to"
            value={pair}
            onChange={(v) => {
              setPair(v);
              setOut(NONE);
            }}
            options={PAIRS.map(([a, b], i) => ({ value: String(i), label: `${CITIES[a].name} – ${CITIES[b].name}` }))}
          />
          <Slider label="Time" value={t} onChange={pb.setT} min={0} max={DURATION} step={1} unit="min" format={(v) => (v / 60).toFixed(1)} />
          <PlayControls playback={pb} label="Let the clock run" />
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
            <Button onClick={() => route && setOut([...out, dearest(pos, from.at, to.at, route, out)])} disabled={!route}>
              Knock out a satellite on the route
            </Button>
            <Button onClick={() => setOut(NONE)} disabled={!out.length}>
              {out.length > 2 ? `Bring all ${out.length} back` : out.length === 2 ? "Bring both back" : "Bring it back"}
            </Button>
          </div>
        </>
      }
    >
      <canvas
        ref={canvas.ref}
        role="img"
        aria-label={`The Earth seen from above the middle of the way from ${from.name} to ${to.name}, with the satellites and their links. ${route ? `The quickest route uses ${route.sats.length} satellites and takes ${ms.toFixed(1)} milliseconds; a straight glass cable would take ${glass.toFixed(1)}.` : "There is no route."}`}
        style={{ width: "100%", height: "clamp(270px, 56vw, 400px)", display: "block", marginBottom: "0.6rem" }}
      />
      <Plot
        height={210}
        x={{ label: "Minutes", domain: [0, DURATION / 60], ticks: 6 }}
        y={{ label: "One way (ms)", domain: [Math.floor(vacuum - 1), Math.ceil(top + 1.5)], ticks: 5 }}
        series={[
          ...(down.size ? [{ points: whole.pts, label: "with every satellite", color: C.faint, dashed: true, width: 1.6 }] : []),
          { points: now.pts, label: "through the mesh", color: 1, width: 2.4 },
        ]}
        lines={[
          { y: glass, label: "in glass, straight", color: C.fg, dashed: true, labelAt: "start" },
          { y: vacuum, label: "in vacuum, straight along the ground", color: C.faint, dashed: false, labelAt: "start" },
        ]}
        markers={route ? [{ x: t / 60, y: ms }] : []}
      />
    </Figure>
  );
}
