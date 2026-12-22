import { useMemo, useState } from "react";
import { C, Figure, Label, M, Plot, Readout, Slider, Svg, pathFrom } from "../lib";

/**
 * One orbit, three integrators, the same time step.
 * Units: μ = 1 and semi-major axis a = 1, so the period is 2π. The orbit starts at periapsis.
 *   - forward Euler      (1st order, gains energy: spirals out)
 *   - classical RK4      (4th order, very accurate, slowly loses energy)
 *   - leapfrog           (2nd order, symplectic: energy error stays bounded)
 * The log plot shows the relative energy error |E − E₀| / |E₀| against time.
 */

type S4 = [number, number, number, number];

function accel(x: number, y: number): [number, number] {
  const r2 = x * x + y * y;
  const r3 = r2 * Math.sqrt(r2);
  return [-x / r3, -y / r3];
}

function stepEuler(s: S4, h: number): S4 {
  const [ax, ay] = accel(s[0], s[1]);
  return [s[0] + h * s[2], s[1] + h * s[3], s[2] + h * ax, s[3] + h * ay];
}

function deriv(s: S4): S4 {
  const [ax, ay] = accel(s[0], s[1]);
  return [s[2], s[3], ax, ay];
}

function stepRk4(s: S4, h: number): S4 {
  const add = (a: S4, b: S4, k: number): S4 => [a[0] + k * b[0], a[1] + k * b[1], a[2] + k * b[2], a[3] + k * b[3]];
  const k1 = deriv(s);
  const k2 = deriv(add(s, k1, h / 2));
  const k3 = deriv(add(s, k2, h / 2));
  const k4 = deriv(add(s, k3, h));
  return [
    s[0] + (h / 6) * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]),
    s[1] + (h / 6) * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]),
    s[2] + (h / 6) * (k1[2] + 2 * k2[2] + 2 * k3[2] + k4[2]),
    s[3] + (h / 6) * (k1[3] + 2 * k2[3] + 2 * k3[3] + k4[3]),
  ];
}

/** Kick – drift – kick. */
function stepLeapfrog(s: S4, h: number): S4 {
  let [ax, ay] = accel(s[0], s[1]);
  const vxh = s[2] + 0.5 * h * ax;
  const vyh = s[3] + 0.5 * h * ay;
  const x = s[0] + h * vxh;
  const y = s[1] + h * vyh;
  [ax, ay] = accel(x, y);
  return [x, y, vxh + 0.5 * h * ax, vyh + 0.5 * h * ay];
}

const energy = (s: S4) => 0.5 * (s[2] * s[2] + s[3] * s[3]) - 1 / Math.hypot(s[0], s[1]);

interface Run {
  path: [number, number][];
  err: [number, number][];
  worst: number;
  end: [number, number] | null;
  /**
   * Why the run was stopped early: flung out past r = 12 ("escaped" only if its energy is no longer negative;
   * a coarse step can throw it that far while it is still bound), or fallen into the central body.
   */
  lost: false | "escaped" | "flung out" | "fell in";
}

function simulate(step: (s: S4, h: number) => S4, s0: S4, n: number, h: number): Run {
  const e0 = energy(s0);
  const stride = Math.max(1, Math.ceil(n / 2400));
  const path: [number, number][] = [[s0[0], s0[1]]];
  const err: [number, number][] = [];
  let s = s0;
  let worst = 0;
  let lost: Run["lost"] = false;
  for (let i = 1; i <= n; i++) {
    s = step(s, h);
    const r = Math.hypot(s[0], s[1]);
    if (!Number.isFinite(r) || r > 12 || r < 0.03) {
      lost = r < 0.03 ? "fell in" : energy(s) >= 0 ? "escaped" : "flung out";
      break;
    }
    const de = Math.abs((energy(s) - e0) / e0);
    if (de > worst) worst = de;
    if (i % stride === 0 || i === n) {
      path.push([s[0], s[1]]);
      err.push([(i * h) / (2 * Math.PI), Math.max(de, 1e-16)]);
    }
  }
  return { path, err, worst, end: lost ? null : [s[0], s[1]], lost };
}

const SIZE = 300;
const VIEW = 2.4; // half-width of the orbit view, in units of a
const px = (x: number) => SIZE / 2 + (x / VIEW) * (SIZE / 2);
const py = (y: number) => SIZE / 2 - (y / VIEW) * (SIZE / 2);

const sci = (v: number) => {
  if (!(v > 0)) return "0";
  if (v >= 0.01) return `${(v * 100).toFixed(v >= 0.1 ? 0 : 1)}%`;
  const e = Math.floor(Math.log10(v));
  const m = v / Math.pow(10, e);
  const sup = String(e).replace("-", "⁻").replace(/\d/g, (d) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[Number(d)]!);
  return `${m.toFixed(1)} × 10${sup}`;
};

/** Label every second decade of the log axis: 10⁻¹², 10⁻¹⁰, … 1, 10². */
const logTick = (v: number) => {
  const e = Math.round(Math.log10(v));
  if (e % 2 !== 0) return "";
  if (e === 0) return "1";
  return `10${String(e).replace("-", "⁻").replace(/\d/g, (d) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[Number(d)]!)}`;
};

export default function IntegratorOrbitDrift({ steps: steps0 = 60, orbits: orbits0 = 8, ecc: ecc0 = 0 }: { steps?: number; orbits?: number; ecc?: number }) {
  const [steps, setSteps] = useState(steps0);
  const [orbits, setOrbits] = useState(orbits0);
  const [ecc, setEcc] = useState(ecc0);

  const sim = useMemo(() => {
    const e = Math.min(0.7, Math.max(0, ecc));
    const n = Math.max(1, Math.round(steps * orbits));
    const h = (2 * Math.PI) / steps;
    const rp = 1 - e;
    const s0: S4 = [rp, 0, 0, Math.sqrt((1 + e) / rp)];
    // The exact ellipse (focus at the origin, periapsis on +x) and where the body really is at the end (a whole number of periods → back at periapsis).
    const exact: [number, number][] = [];
    for (let i = 0; i <= 180; i++) {
      const nu = (2 * Math.PI * i) / 180;
      const r = (1 - e * e) / (1 + e * Math.cos(nu));
      exact.push([px(r * Math.cos(nu)), py(r * Math.sin(nu))]);
    }
    const toPx = (r: Run) => r.path.map(([x, y]) => [px(x), py(y)] as [number, number]);
    const eu = simulate(stepEuler, s0, n, h);
    const rk = simulate(stepRk4, s0, n, h);
    const lf = simulate(stepLeapfrog, s0, n, h);
    return { exact, truth: [px(rp), py(0)] as [number, number], eu, rk, lf, paths: { eu: pathFrom(toPx(eu)), rk: pathFrom(toPx(rk)), lf: pathFrom(toPx(lf)) } };
  }, [steps, orbits, ecc]);

  const dot = (r: Run, color: string) => (r.end ? <circle cx={px(r.end[0])} cy={py(r.end[1])} r={4.5} fill={color} stroke={C.surface} strokeWidth={1.5} /> : null);
  const swatch = (color: string, text: string) => (
    <>
      <span style={{ display: "inline-block", width: 9, height: 9, borderRadius: 5, background: color, marginRight: 6 }} />
      {text}
    </>
  );

  return (
    <Figure
      title="Three integrators, one orbit, the same step"
      caption={
        <>
          All three methods take the <strong>same number of steps per orbit</strong>. Euler gains energy on every step and spirals away. RK4 hugs the true
          orbit but its energy creeps steadily down. Leapfrog is less accurate per step, yet its energy error never grows. Try 12 steps per
          orbit, then raise the eccentricity: a fixed step that was fine far out is far too coarse at closest approach.
        </>
      }
      readouts={
        <>
          <Readout label={<M>{"\\Delta t"}</M>} value={`T / ${steps}`} />
          <Readout label={swatch(C.s6, "Euler: worst energy error")} value={sim.eu.lost || sci(sim.eu.worst)} tone="bad" />
          <Readout label={swatch(C.s2, "RK4")} value={sim.rk.lost || sci(sim.rk.worst)} tone={sim.rk.lost ? "bad" : "default"} />
          <Readout label={swatch(C.s3, "Leapfrog")} value={sim.lf.lost || sci(sim.lf.worst)} tone={sim.lf.lost ? "bad" : "default"} />
        </>
      }
      controls={
        <>
          <Slider label="Steps per orbit" value={steps} onChange={(v) => setSteps(Math.round(v))} min={8} max={500} log format={(v) => String(Math.round(v))} />
          <Slider label="Orbits simulated" value={orbits} onChange={setOrbits} min={1} max={30} step={1} format={(v) => String(v)} />
          <Slider label="Eccentricity" value={ecc} onChange={setEcc} min={0} max={0.7} step={0.05} format={(v) => v.toFixed(2)} />
        </>
      }
    >
      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem 1rem", alignItems: "center" }}>
        <div style={{ flex: "1 1 240px", maxWidth: 330, minWidth: 220 }}>
          <Svg width={SIZE} height={SIZE + 38} label="The true orbit and the three numerical orbits">
            <rect x={0} y={0} width={SIZE} height={SIZE} rx={8} fill={C.surface2} opacity={0.35} />
            <svg x={0} y={0} width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`} overflow="hidden">
              <path d={sim.paths.eu} fill="none" stroke={C.s6} strokeWidth={1.4} opacity={0.9} strokeLinejoin="round" />
              <path d={sim.paths.lf} fill="none" stroke={C.s3} strokeWidth={1.4} opacity={0.9} strokeLinejoin="round" />
              <path d={sim.paths.rk} fill="none" stroke={C.s2} strokeWidth={1.4} opacity={0.9} strokeLinejoin="round" />
              {/* On top, since a good method covers it; and the central body is gray, so that it is nobody's end point. */}
              <path d={pathFrom(sim.exact, true)} fill="none" stroke={C.fg} strokeWidth={1.2} strokeDasharray="4 4" opacity={0.75} />
              <circle cx={px(0)} cy={py(0)} r={9} fill={C.muted} opacity={0.35} />
              <circle cx={px(0)} cy={py(0)} r={4} fill={C.muted} />
              <circle cx={sim.truth[0]} cy={sim.truth[1]} r={6.5} fill="none" stroke={C.fg} strokeWidth={1.6} />
              {dot(sim.eu, C.s6)}
              {dot(sim.lf, C.s3)}
              {dot(sim.rk, C.s2)}
            </svg>
            <Label x={4} y={SIZE + 14} anchor="start" size={10.5} color={C.faint}>
              dashed: true orbit · ring: true final position
            </Label>
            <Label x={4} y={SIZE + 30} anchor="start" size={10.5} color={C.faint}>
              dots: where each method ends up
            </Label>
          </Svg>
        </div>
        <div style={{ flex: "1 1 300px", minWidth: 260 }}>
          <Plot
            height={290}
            x={{ label: "time (orbits)", domain: [0, orbits] }}
            y={{ label: "energy error |ΔE / E₀|", log: true, domain: [1e-12, 100], format: logTick }}
            series={[
              { points: sim.eu.err, color: 6, label: "Euler" },
              { points: sim.rk.err, color: 2, label: "RK4" },
              { points: sim.lf.err, color: 3, label: "Leapfrog" },
            ]}
          />
        </div>
      </div>
    </Figure>
  );
}
