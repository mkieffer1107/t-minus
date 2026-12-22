import { useMemo, useState, type PointerEvent } from "react";
import { Button, ControlRow, Figure, M, PlayControls, Readout, Segmented, Slider, useCanvas, usePlayback } from "../lib";
import { contour, type Seg } from "./_orbits3-shared";

/**
 * Circular restricted three-body problem in the frame rotating with the primaries.
 * Units: separation 1, total mass 1, angular rate 1 (one revolution = 2π time units).
 * Large mass 1 − μ at (−μ, 0), small mass μ at (1 − μ, 0).
 *
 *   U(x, y) = −(1−μ)/r₁ − μ/r₂ − ½(x² + y²)        effective potential per unit mass
 *   ẍ =  2ẏ − ∂U/∂x,   ÿ = −2ẋ − ∂U/∂y              (Coriolis + effective-potential force)
 *
 * The background shades U; contours mark the levels of L1, L2 and L3. A test particle released
 * at rest can never enter the region where U is higher than its own starting value (faded).
 */

const SPAN = 1.6; // plot from −SPAN to +SPAN in x and y
const NG = 150; // background grid
const T_MAX = 60; // time units of simulated motion (≈ 9.5 revolutions)

function U(x: number, y: number, mu: number): number {
  const r1 = Math.hypot(x + mu, y);
  const r2 = Math.hypot(x - 1 + mu, y);
  return -(1 - mu) / Math.max(r1, 1e-4) - mu / Math.max(r2, 1e-4) - 0.5 * (x * x + y * y);
}

/** ∂U/∂x along the x-axis (y = 0), for locating the collinear points. */
function dUdx(x: number, mu: number): number {
  const a = x + mu;
  const b = x - 1 + mu;
  return ((1 - mu) * a) / Math.abs(a) ** 3 + (mu * b) / Math.abs(b) ** 3 - x;
}

function bisect(f: (x: number) => number, lo: number, hi: number): number {
  let flo = f(lo);
  for (let k = 0; k < 80; k++) {
    const mid = 0.5 * (lo + hi);
    const fm = f(mid);
    if (flo * fm <= 0) hi = mid;
    else {
      lo = mid;
      flo = fm;
    }
  }
  return 0.5 * (lo + hi);
}

/** A contour's segments joined end to end: a dash must run along the line, not start anew in every cell of the grid. */
function joined(segs: Seg[]): [number, number][][] {
  const id = (x: number, y: number) => `${x.toFixed(6)} ${y.toFixed(6)}`;
  const meet = new Map<string, number[]>(); // the segments that end at a point, two at most
  segs.forEach(([x1, y1, x2, y2], k) => {
    for (const p of [id(x1, y1), id(x2, y2)]) meet.set(p, [...(meet.get(p) ?? []), k]);
  });
  const used = new Set<number>();
  const lines: [number, number][][] = [];
  segs.forEach(([x1, y1, x2, y2], first) => {
    if (used.has(first)) return;
    used.add(first);
    const line: [number, number][] = [[x1, y1], [x2, y2]];
    // to one end of the line, then to the other
    for (let way = 0; way < 2; way++) {
      for (;;) {
        const [x, y] = line[line.length - 1]!;
        const k = meet.get(id(x, y))!.find((m) => !used.has(m));
        if (k === undefined) break;
        used.add(k);
        const [a, b, c, d] = segs[k]!;
        line.push(id(a, b) === id(x, y) ? [c, d] : [a, b]);
      }
      line.reverse();
    }
    lines.push(line);
  });
  return lines;
}

/**
 * The upper half of the contour through L3: a crescent around L4, followed along rays from the center of mass (its
 * mirror image goes around L5). On the background's grid this line breaks up, because toward L3 its two arms run
 * closer together than a cell. Every ray meets the crescent in one interval around the highest point on the ray.
 */
function crescent(L3: number, level: number, mu: number): [number, number][] {
  const inner: [number, number][] = [[L3, 0]];
  const outer: [number, number][] = [[L3, 0]];
  const RAYS = 240;
  for (let k = 1; k <= RAYS; k++) {
    const th = Math.PI * (1 - k / RAYS);
    const c = Math.cos(th);
    const s = Math.sin(th);
    const u = (r: number) => U(r * c, r * s, mu) - level;
    let top = 0.4;
    for (let r = 0.4; r <= 1.6; r += 0.02) if (u(r) > u(top)) top = r;
    for (let h = 0.01; h > 1e-6; h /= 2) top = [top - h, top, top + h].reduce((a, b) => (u(b) > u(a) ? b : a));
    if (u(top) <= 0) break; // past the crescent's tip
    let lo = top;
    while (u(lo) > 0) lo -= 0.02;
    let hi = top;
    while (u(hi) > 0) hi += 0.02;
    const r1 = bisect(u, lo, top);
    const r2 = bisect(u, top, hi);
    inner.push([r1 * c, r1 * s]);
    outer.push([r2 * c, r2 * s]);
  }
  return [...inner, ...outer.reverse()];
}

interface LPoints {
  L: [number, number][];
}

/** A point a little way along the circle through L4 (rotated by 0.05 rad), for releasing a particle. */
function nearL4(L: [number, number][]): [number, number] {
  const [x, y] = L[3]!;
  const r = Math.hypot(x, y);
  const a = Math.atan2(y, x) + 0.05;
  return [r * Math.cos(a), r * Math.sin(a)];
}

function lagrangePoints(mu: number): LPoints {
  const f = (x: number) => dUdx(x, mu);
  const e = 1e-9;
  const L1 = bisect(f, -mu + e, 1 - mu - e);
  const L2 = bisect(f, 1 - mu + e, 2);
  const L3 = bisect(f, -2, -mu - e);
  const h = Math.sqrt(3) / 2;
  return { L: [[L1, 0], [L2, 0], [L3, 0], [0.5 - mu, h], [0.5 - mu, -h]] };
}

type State = [number, number, number, number];

function deriv(s: State, mu: number): State {
  const [x, y, vx, vy] = s;
  const dx1 = x + mu;
  const dx2 = x - 1 + mu;
  const r1 = Math.hypot(dx1, y);
  const r2 = Math.hypot(dx2, y);
  const k1 = (1 - mu) / (r1 * r1 * r1);
  const k2 = mu / (r2 * r2 * r2);
  const ax = 2 * vy + x - k1 * dx1 - k2 * dx2;
  const ay = -2 * vx + y - k1 * y - k2 * y;
  return [vx, vy, ax, ay];
}

interface Run {
  t: number[];
  x: number[];
  y: number[];
  end: string | null;
}

/** RK4 with a step that shrinks near the primaries. Bounded: at most 40,000 steps. */
function simulate(x0: number, y0: number, mu: number): Run {
  let s: State = [x0, y0, 0, 0];
  let t = 0;
  const out: Run = { t: [0], x: [x0], y: [y0], end: null };
  const add = (a: State, b: State, k: number): State => [a[0] + k * b[0], a[1] + k * b[1], a[2] + k * b[2], a[3] + k * b[3]];
  for (let n = 0; n < 40000 && t < T_MAX; n++) {
    const r1 = Math.hypot(s[0] + mu, s[1]);
    const r2 = Math.hypot(s[0] - 1 + mu, s[1]);
    if (r1 < 0.012 || r2 < 0.004) {
      out.end = "hit a primary";
      break;
    }
    if (Math.hypot(s[0], s[1]) > 3) {
      out.end = "escaped";
      break;
    }
    const h = Math.min(0.01, Math.max(2e-4, 0.03 * Math.min(r1, r2) ** 1.5));
    const k1 = deriv(s, mu);
    const k2 = deriv(add(s, k1, h / 2), mu);
    const k3 = deriv(add(s, k2, h / 2), mu);
    const k4 = deriv(add(s, k3, h), mu);
    s = [
      s[0] + (h / 6) * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]),
      s[1] + (h / 6) * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]),
      s[2] + (h / 6) * (k1[2] + 2 * k2[2] + 2 * k3[2] + k4[2]),
      s[3] + (h / 6) * (k1[3] + 2 * k2[3] + 2 * k3[3] + k4[3]),
    ];
    t += h;
    if (n % 3 === 0) {
      out.t.push(t);
      out.x.push(s[0]);
      out.y.push(s[1]);
    }
  }
  return out;
}

const SYSTEMS: Record<string, { mu: number; label: string }> = {
  em: { mu: 0.01215, label: "Earth–Moon" },
  sj: { mu: 0.000954, label: "Sun–Jupiter" },
  pc: { mu: 0.1085, label: "Pluto–Charon" },
};

const ROUTH = 0.5 * (1 - Math.sqrt(23 / 27)); // 0.03852

/** μ to four figures, without trailing zeros: 0.01215, 0.000954. The slider and the readout must agree. */
const muText = (mu: number) => String(Number(mu.toPrecision(4)));

export default function LagrangePoints({ system: sys0 = "em" }: { system?: string }) {
  const [sys, setSys] = useState<string>(SYSTEMS[sys0] ? sys0 : "em");
  const [mu, setMu] = useState(SYSTEMS[sys0]?.mu ?? 0.01215);
  const lp = useMemo(() => lagrangePoints(mu), [mu]);
  const bg = useMemo<{ key: string; canvas: HTMLCanvasElement | null }>(() => ({ key: "", canvas: null }), []);
  const [start, setStart] = useState<[number, number]>(() => nearL4(lp.L));
  const pb = usePlayback({ duration: T_MAX / 2, speed: 1 }); // 2 time units per second
  const run = useMemo(() => simulate(start[0], start[1], mu), [start, mu]);
  const tNow = pb.t * 2;
  let iNow = 0;
  while (iNow + 1 < run.t.length && run.t[iNow + 1]! <= tNow) iNow++;

  const levels = useMemo(() => [0, 1, 2].map((k) => U(lp.L[k]![0], lp.L[k]![1], mu)), [lp, mu]);
  const uL4 = U(lp.L[3]![0], lp.L[3]![1], mu);
  const E = U(start[0], start[1], mu);

  const grid = useMemo(() => {
    const g = new Float64Array(NG * NG);
    for (let j = 0; j < NG; j++) {
      const y = SPAN - (2 * SPAN * j) / (NG - 1);
      for (let i = 0; i < NG; i++) g[j * NG + i] = U(-SPAN + (2 * SPAN * i) / (NG - 1), y, mu);
    }
    return g;
  }, [mu]);

  const segs = useMemo(() => {
    const f = (i: number, j: number) => grid[j * NG + i]!;
    return [levels[0]!, levels[1]!, E].map((lv) => joined(contour(f, NG, NG, lv)));
  }, [grid, levels, E]);
  const throughL3 = useMemo(() => crescent(lp.L[2]![0], levels[2]!, mu), [lp, levels, mu]);

  const choose = (k: string) => {
    setSys(k);
    const s = SYSTEMS[k];
    if (s) relaunch(s.mu, "L4");
  };
  const relaunch = (m: number, where: "L4" | "L1") => {
    setMu(m);
    const L = lagrangePoints(m).L;
    if (where === "L4") setStart(nearL4(L));
    else setStart([L[0]![0], 0.02]);
    pb.reset(false);
    pb.play();
  };

  const canvas = useCanvas(
    ({ ctx, width, height, colors }) => {
      const W = width;
      const H = height;
      const X = (x: number) => ((x + SPAN) / (2 * SPAN)) * W;
      const Y = (y: number) => ((SPAN - y) / (2 * SPAN)) * H;
      ctx.fillStyle = colors.surface;
      ctx.fillRect(0, 0, W, H);
      // potential shading (stronger blue = higher U) and the particle's forbidden region, one pixel per
      // grid cell on an offscreen canvas, cached until μ, the release point or the theme changes
      const key = `${mu}|${E}|${colors.accent2}|${colors.bg}`;
      if (bg.key !== key || !bg.canvas) {
        const off = bg.canvas ?? document.createElement("canvas");
        off.width = NG;
        off.height = NG;
        const o = off.getContext("2d");
        if (o) {
          const lo = levels[0]! - 0.3;
          const hi = uL4;
          o.clearRect(0, 0, NG, NG);
          for (let j = 0; j < NG; j++) {
            for (let i = 0; i < NG; i++) {
              const u = grid[j * NG + i]!;
              const t = Math.max(0, Math.min(1, (u - lo) / (hi - lo)));
              o.globalAlpha = 0.04 + 0.5 * t * t;
              o.fillStyle = colors.accent2;
              o.fillRect(i, j, 1, 1);
              if (u > E) {
                o.globalAlpha = 0.5;
                o.fillStyle = colors.bg;
                o.fillRect(i, j, 1, 1);
              }
            }
          }
        }
        bg.canvas = off;
        bg.key = key;
      }
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(bg.canvas, -W / (2 * NG), -H / (2 * NG), W + W / NG, H + H / NG);
      const gx = (fi: number) => (fi / (NG - 1)) * W;
      const gy = (fj: number) => (fj / (NG - 1)) * H;
      const drawLevel = (k: number, color: string, w: number, dash: number[] = []) => {
        ctx.strokeStyle = color;
        ctx.lineWidth = w;
        ctx.setLineDash(dash);
        ctx.beginPath();
        for (const line of segs[k]!) {
          line.forEach(([i, j], q) => (q ? ctx.lineTo(gx(i), gy(j)) : ctx.moveTo(gx(i), gy(j))));
        }
        ctx.stroke();
        ctx.setLineDash([]);
      };
      drawLevel(0, colors.accent, 1.3);
      drawLevel(1, colors.warn, 1.3);
      ctx.strokeStyle = colors.good;
      ctx.beginPath();
      for (const up of [1, -1]) {
        throughL3.forEach(([x, y], k) => (k ? ctx.lineTo(X(x), Y(up * y)) : ctx.moveTo(X(x), Y(up * y))));
      }
      ctx.stroke();
      drawLevel(2, colors.fg, 1.4, [4, 3]);
      // primaries
      ctx.fillStyle = colors.warn;
      ctx.beginPath();
      ctx.arc(X(-mu), Y(0), 7, 0, 2 * Math.PI);
      ctx.fill();
      ctx.fillStyle = colors.series[1]!;
      ctx.beginPath();
      ctx.arc(X(1 - mu), Y(0), 4, 0, 2 * Math.PI);
      ctx.fill();
      // Lagrange points
      ctx.font = "12px ui-monospace, monospace";
      ctx.lineJoin = "round";
      lp.L.forEach(([x, y], k) => {
        ctx.strokeStyle = colors.fg;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(X(x) - 4, Y(y) - 4);
        ctx.lineTo(X(x) + 4, Y(y) + 4);
        ctx.moveTo(X(x) - 4, Y(y) + 4);
        ctx.lineTo(X(x) + 4, Y(y) - 4);
        ctx.stroke();
        // L1 and L3 are named on their left and L2 on its right, so that L1 and L2 stay apart when μ is small; the rim
        // of the paper's color interrupts the contours under the letters.
        const side = [-1, 1, -1, 0, 0][k]!;
        ctx.textAlign = side < 0 ? "right" : side > 0 ? "left" : "center";
        const lx = X(x) + 7 * side;
        const ly = Y(y) + (k === 4 ? 18 : side ? -7 : -9);
        ctx.strokeStyle = colors.surface;
        ctx.lineWidth = 4;
        ctx.strokeText(`L${k + 1}`, lx, ly);
        ctx.fillStyle = colors.fg;
        ctx.fillText(`L${k + 1}`, lx, ly);
      });
      // trajectory so far
      ctx.strokeStyle = colors.accent;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      for (let k = 0; k <= iNow; k++) {
        if (k === 0) ctx.moveTo(X(run.x[k]!), Y(run.y[k]!));
        else ctx.lineTo(X(run.x[k]!), Y(run.y[k]!));
      }
      ctx.stroke();
      ctx.fillStyle = colors.accent;
      ctx.beginPath();
      ctx.arc(X(run.x[iNow]!), Y(run.y[iNow]!), 4.5, 0, 2 * Math.PI);
      ctx.fill();
    },
    [grid, segs, throughL3, levels, lp, E, run, iNow, mu, uL4],
  );

  const onPick = (e: PointerEvent<HTMLCanvasElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = -SPAN + ((e.clientX - r.left) / r.width) * 2 * SPAN;
    const y = SPAN - ((e.clientY - r.top) / r.height) * 2 * SPAN;
    if (Math.hypot(x + mu, y) < 0.03 || Math.hypot(x - 1 + mu, y) < 0.01) return;
    setStart([x, y]);
    pb.reset(false);
    pb.play();
  };

  const L1dist = 1 - mu - lp.L[0]![0];
  // The lesson's estimate r/a ≈ (m/3M)^(1/3), with m/M = μ/(1 − μ).
  const hill = Math.cbrt(mu / (3 * (1 - mu)));
  const stable = mu < ROUTH;
  const status = iNow + 1 >= run.t.length && run.end ? run.end : `t = ${(run.t[iNow]! / (2 * Math.PI)).toFixed(1)} rev`;

  return (
    <Figure
      title="The effective potential in the rotating frame"
      caption={
        <>
          The stronger the blue, the higher the effective potential: hills at L4 and L5, wells at the two bodies. Colored contours
          pass through L1 (orange), L2 (amber) and L3 (green). Click anywhere to release a particle at rest; it can never enter the
          faded region above its own starting level (dashed). Release one near L4 for Earth–Moon, then for Pluto–Charon, or raise μ
          past 0.0385.
        </>
      }
      readouts={
        <>
          <Readout label={<M>{"\\mu = m/(M+m)"}</M>} value={muText(mu)} />
          <Readout label="L4 / L5" value={stable ? "stable (μ < 0.0385)" : "unstable (μ > 0.0385)"} tone={stable ? "good" : "bad"} />
          <Readout label={<>L1 to small body, <M>{"r/a"}</M> (Hill estimate)</>} value={`${L1dist.toFixed(3)} (${hill.toFixed(3)})`} />
          <Readout label="Particle" value={status} />
        </>
      }
      controls={
        <>
          <ControlRow>
            <Segmented
              label="System"
              value={sys}
              onChange={choose}
              options={[...Object.entries(SYSTEMS).map(([k, v]) => ({ value: k, label: v.label })), { value: "custom", label: "Custom" }]}
            />
          </ControlRow>
          <Slider
            label="Mass ratio μ"
            value={mu}
            onChange={(v) => {
              setSys("custom");
              relaunch(v, "L4");
            }}
            min={0.0005}
            max={0.5}
            log
            format={muText}
          />
          <ControlRow>
            <Button onClick={() => relaunch(mu, "L4")}>Release near L4</Button>
            <Button onClick={() => relaunch(mu, "L1")}>Release near L1</Button>
            <PlayControls playback={pb} />
          </ControlRow>
        </>
      }
    >
      <canvas
        ref={canvas.ref}
        role="img"
        aria-label="Contours of the effective potential with the five Lagrange points; click to release a test particle"
        onPointerDown={onPick}
        style={{ width: "100%", maxWidth: 520, aspectRatio: "1 / 1", display: "block", margin: "0 auto", cursor: "crosshair", borderRadius: 6 }}
      />
    </Figure>
  );
}
