import { useMemo, useState } from "react";
import { C, Figure, Label, M, Plot, Readout, Slider, clamp, useSvgDrag } from "../lib";
import { fx, series, simulateLoop, type Plant } from "./_ctrla-sim";
import { Hold, PoleMark, SPlaneFrame, splaneGeom } from "./_ctrla-splane";

/**
 * Pole placement on the linearised inverted pendulum, written as a rocket's pitch axis:
 *   θ̈ = μα·θ + μc·δ,     δ = clamp(−Kθ·θ − Kω·θ̇, ±δmax)
 * Drag the desired closed-loop poles; the gains follow from matching coefficients,
 *   Kθ = (ωn² + μα)/μc,   Kω = −2σ/μc,
 * and the response from an initial tilt is integrated with the gimbal limit in place.
 */

const MU_C = 10; // Hopper H-1 at full thrust (1/s² per radian)
const D_MAX = 8; // gimbal limit (°)
const T_END = 4;
const GEOM = splaneGeom(-6.4, 3.6, 4.4, 34);
const S_LO = -6.2;
const S_HI = 2;
const W_HI = 4.2;

export default function PolePlacementPendulum({
  mualpha: mua0 = 4, tilt: tilt0 = 4, sigma: sigma0 = -2.1, omega: omega0 = 2.15,
}: { mualpha?: number; tilt?: number; sigma?: number; omega?: number }) {
  const [mua, setMua] = useState(clamp(mua0, 0, 9));
  const [tilt, setTilt] = useState(clamp(tilt0, 1, 25));
  const [sigma, setSigma] = useState(clamp(sigma0, S_LO, S_HI));
  const [wd, setWd] = useState(clamp(omega0, 0, W_HI));

  const drag = useSvgDrag((p) => {
    let s = clamp(GEOM.re(p.x), S_LO, S_HI);
    let w = clamp(Math.abs(GEOM.im(p.y)), 0, W_HI);
    if (w < 0.15) w = 0;
    if (Math.abs(s) < 0.08) s = 0;
    setSigma(Math.round(s * 20) / 20);
    setWd(Math.round(w * 20) / 20);
  });

  const a = Math.sqrt(mua);
  const wn2 = sigma * sigma + wd * wd;
  const kTheta = (wn2 + mua) / MU_C;
  const kOmega = (-2 * sigma) / MU_C;
  const designedStable = sigma < 0;

  const sim = useMemo(() => {
    const plant: Plant = { f: (x, u) => [x[1]!, mua * x[0]! + MU_C * u], out: (x) => x[0]!, rate: (x) => x[1]!, x0: [tilt, 0] };
    const run = simulateLoop({ plant, kp: kTheta, kd: kOmega, uMax: D_MAX, ref: () => 0, tEnd: T_END, dt: 0.002, yBlow: 60 });
    let peak = 0;
    let pinned = 0;
    for (const u of run.u) {
      const m = Math.abs(u);
      if (m > peak) peak = m;
      if (m >= D_MAX * 0.999) pinned++;
    }
    const free: [number, number][] = [];
    for (let i = 0; i <= 200; i++) {
      const t = (T_END * i) / 200;
      free.push([t, Math.min(200, a > 0 ? tilt * Math.cosh(a * t) : tilt)]);
    }
    return { theta: series(run.t, run.y, 700), delta: series(run.t, run.u, 700), free, peak, pinned: pinned > 0, fell: run.diverged };
  }, [mua, tilt, kTheta, kOmega, a]);

  const noReturn = mua > 0 ? (MU_C * D_MAX) / mua : Infinity;
  // At exactly this tilt the full gimbal just balances the air: the tilt neither grows nor shrinks.
  const onTheEdge = mua * tilt === MU_C * D_MAX;
  const outcome = sim.fell
    ? { text: designedStable ? "falls over: the gimbal ran out" : "falls over", tone: "bad" as const }
    : !designedStable
      ? { text: "never settles", tone: "bad" as const }
      : onTheEdge
        ? { text: "stuck at the point of no return", tone: "bad" as const }
        : sim.pinned
          ? { text: "recovers, gimbal pinned at first", tone: "warn" as const }
          : { text: "recovers", tone: "good" as const };

  return (
    <Figure
      title="Choose the closed-loop poles, get the gains"
      caption={
        <>
          The faint × marks are the open-loop poles at <M>{"\\pm\\sqrt{\\mu_\\alpha}"}</M>; unless <M>{"\\mu_\\alpha"}</M> is zero, one of
          them is in the unstable half.{" "}
          <strong>Drag the bright ×</strong> to say where you want the closed-loop poles, and the gains that put them there
          appear below. Drag left for a faster recovery and watch what it costs in gimbal angle. Then raise the initial tilt
          until the gimbal hits its ±8° stop: past the point of no return, no choice of poles can save it.
        </>
      }
      readouts={
        <>
          <Readout label={<M>{"K_\\theta = (\\omega_n^2 + \\mu_\\alpha)/\\mu_c"}</M>} value={fx(kTheta, 2)} tone="accent" />
          <Readout label={<M>{"K_\\omega = -2\\sigma/\\mu_c"}</M>} value={fx(kOmega, 2)} unit="s" tone="accent" />
          <Readout label="Peak gimbal" value={`${fx(sim.peak, 1)}°`} tone={sim.pinned ? "warn" : "default"} />
          <Readout label={<Hold width="19.6rem">Outcome</Hold>} value={outcome.text} tone={outcome.tone} />
        </>
      }
      controls={
        <>
          <Slider label={<>Instability <M>{"\\mu_\\alpha"}</M></>} value={mua} onChange={setMua} min={0} max={9} step={0.25} unit="1/s²" format={(v) => fx(v, 2)} />
          <Slider label={<>Initial tilt <M>{"\\theta_0"}</M></>} value={tilt} onChange={setTilt} min={1} max={25} step={0.5} unit="°" format={(v) => fx(v, 1)} />
          <Slider label={<>Pole real part <M>{"\\sigma"}</M></>} value={sigma} onChange={setSigma} min={S_LO} max={S_HI} step={0.05} unit="1/s" format={(v) => fx(v, 2)} />
          <Slider label={<>Pole imaginary part <M>{"\\omega_d"}</M></>} value={wd} onChange={setWd} min={0} max={W_HI} step={0.05} unit="rad/s" format={(v) => fx(v, 2)} />
        </>
      }
    >
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))", gap: "0.4rem 1rem", alignItems: "center" }}>
        <SPlaneFrame
          geom={GEOM}
          radii={[2, 4, 6]}
          maxWidth={400}
          label="The s-plane with the open-loop poles of the inverted pendulum and a draggable pair of desired closed-loop poles"
          footnote="faint ×: open loop · bright ×: where you want the closed loop"
        >
          {/* open-loop poles ±a (a double pole at the origin when μα = 0) */}
          {(a > 0 ? [a, -a] : [0]).map((p, i) => (
            <PoleMark key={`ol${i}`} x={GEOM.px(p)} y={GEOM.py(0)} color={p > 0 ? C.bad : C.muted} size={5} width={2.2} opacity={0.55} />
          ))}
          <Label x={GEOM.px(a) + (a > 0 ? 2 : 8)} y={GEOM.py(0) + 16} size={10} color={a > 0 ? C.bad : C.muted} anchor={a > 0 ? "middle" : "start"}>
            {a > 0 ? `+${fx(a, 2)}` : "double pole"}
          </Label>
          {/* desired closed-loop poles */}
          {(wd > 0 ? [wd, -wd] : [0]).map((w, i) => (
            <g key={`cl${i}`} style={{ cursor: "grab" }} onPointerDown={drag}>
              <circle cx={GEOM.px(sigma)} cy={GEOM.py(w)} r={16} fill="transparent" />
              <PoleMark x={GEOM.px(sigma)} y={GEOM.py(w)} color={designedStable ? C.accent : C.bad} />
            </g>
          ))}
        </SPlaneFrame>

        <div>
          <Plot
            height={300}
            x={{ label: "time (s)", domain: [0, T_END] }}
            y={{ label: "angle (°)", domain: [-12, Math.max(18, 1.25 * tilt)] }}
            series={[
              { points: sim.free, color: C.faint, dashed: true, width: 1.5, label: "no control" },
              { points: sim.delta, color: 2, width: 1.8, label: "gimbal δ" },
              { points: sim.theta, color: 1, label: "tilt θ" },
            ]}
            lines={[
              { y: D_MAX, color: C.bad, label: "gimbal limit" },
              { y: -D_MAX, color: C.bad },
              { y: 0, color: C.faint, dashed: false },
            ]}
          />
          <div style={{ font: "500 0.78rem/1.45 var(--font-ui)", color: "var(--text-2)", padding: "0 0 0.2rem 0.2rem" }}>
            Point of no return (from rest):{" "}
            {Number.isFinite(noReturn) ? <M>{"\\theta = \\mu_c\\,\\delta_\\text{max}/\\mu_\\alpha ="}</M> : <>none, since <M>{"\\mu_\\alpha = 0"}</M></>}{" "}
            {Number.isFinite(noReturn) && <strong style={{ color: "var(--text)" }}>{`${fx(noReturn, 1)}°`}</strong>}
          </div>
        </div>
      </div>
    </Figure>
  );
}
