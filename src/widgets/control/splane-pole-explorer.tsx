import { useMemo, useState } from "react";
import { C, Figure, M, Plot, Readout, Segmented, Slider, clamp, useSvgDrag } from "../lib";
import { fx } from "./_ctrla-sim";
import { Hold, PoleMark, SPlaneFrame, splaneGeom } from "./_ctrla-splane";

/**
 * A complex pole pair  s = σ ± jω_d  dragged around the s-plane, with the response of
 *   G(s) = ω_n² / (s² − 2σ s + ω_n²),   ω_n² = σ² + ω_d²
 * (unit DC gain) drawn beside it. The responses are the exact closed forms.
 */

const GEOM = splaneGeom(-4.4, 1.6, 3.6, 46);
const S_LO = -4.2;
const S_HI = 1.4;
const W_HI = 3.4;
const T_END = 10;

type View = "step" | "impulse";

/** Step and impulse responses of the unit-DC-gain second-order system with poles σ ± jω_d. */
function response(sigma: number, wd: number, view: View, t: number): number {
  const wn2 = sigma * sigma + wd * wd;
  const env = Math.exp(sigma * t);
  if (wd < 1e-6) {
    // double real pole
    return view === "step" ? 1 - env * (1 - sigma * t) : wn2 * t * env;
  }
  if (view === "step") return 1 - env * (Math.cos(wd * t) - (sigma / wd) * Math.sin(wd * t));
  return (wn2 / wd) * env * Math.sin(wd * t);
}

/** Keep the pair off the origin, where both poles merge into a double integrator and ζ is undefined. */
function offOrigin(s: number, w: number): [number, number] {
  if (Math.hypot(s, w) >= 0.25) return [s, w];
  return [s > 0 ? 0.25 : -0.25, w];
}

export default function SplanePoleExplorer({ sigma: sigma0 = -1, omega: omega0 = 2 }: { sigma?: number; omega?: number }) {
  const [sigma, setSigma] = useState(clamp(sigma0, S_LO, S_HI));
  const [wd, setWd] = useState(clamp(omega0, 0, W_HI));
  const [view, setView] = useState<View>("step");

  const drag = useSvgDrag((p) => {
    let s = clamp(GEOM.re(p.x), S_LO, S_HI);
    let w = clamp(Math.abs(GEOM.im(p.y)), 0, W_HI);
    if (w < 0.12) w = 0; // snap to the real axis
    if (Math.abs(s) < 0.06) s = 0; // snap to the imaginary axis
    [s, w] = offOrigin(s, w);
    setSigma(Math.round(s * 20) / 20);
    setWd(Math.round(w * 20) / 20);
  });

  const wn = Math.hypot(sigma, wd);
  const zeta = wn > 0 ? -sigma / wn : 0;
  const stable = sigma < 0;
  const marginal = sigma === 0;
  const tone = stable ? C.accent : marginal ? C.warn : C.bad;

  const curve = useMemo(() => {
    const pts: [number, number][] = [];
    const n = 500;
    for (let i = 0; i <= n; i++) {
      const t = (T_END * i) / n;
      pts.push([t, clamp(response(sigma, wd, view, t), -50, 50)]);
    }
    return pts;
  }, [sigma, wd, view]);

  // The exponential envelope e^{σt} that the oscillation rides inside (drawn only when clearly oscillatory).
  const envelope = useMemo(() => {
    if (wn === 0 || wd < 0.35 * wn) return null;
    const amp = view === "step" ? wn / wd : (wn * wn) / wd;
    const base = view === "step" ? 1 : 0;
    const up: [number, number][] = [];
    const dn: [number, number][] = [];
    for (let i = 0; i <= 160; i++) {
      const t = (T_END * i) / 160;
      const e = clamp(amp * Math.exp(sigma * t), 0, 50);
      up.push([t, base + e]);
      dn.push([t, base - e]);
    }
    return { up, dn };
  }, [sigma, wd, wn, view]);

  const overshoot = stable && wd > 1e-6 ? Math.exp((sigma * Math.PI) / wd) : 0;
  const tPeak = wd > 1e-6 ? Math.PI / wd : Infinity;
  const behaviour = marginal
    ? "oscillates forever"
    : stable
      ? wd === 0
        ? "decays, no oscillation"
        : "decaying oscillation"
      : wd === 0
        ? "runs away"
        : "growing oscillation";

  return (
    <Figure
      title="Pole positions and what the system does"
      caption={
        <>
          <strong>Drag either ×</strong> (or use the sliders). Moving left or right changes how fast the dashed envelope decays:
          that is the real part <M>{"\\sigma"}</M>. Moving up or down changes how fast the response oscillates: the imaginary
          part <M>{"\\omega_d"}</M>. Slide along a blue ray and the <em>shape</em> stays the same while the time scale
          changes: a ray is a line of constant <M>{"\\zeta"}</M>. Then cross the imaginary axis.
        </>
      }
      readouts={
        <>
          <Readout label="Poles" value={wd === 0 ? `${fx(sigma)} (double)` : `${fx(sigma)} ± ${fx(wd)}j`} tone={stable ? "accent" : marginal ? "warn" : "bad"} />
          <Readout label={<M>{"\\omega_n = |s|"}</M>} value={fx(wn)} unit="rad/s" />
          <Readout label={<M>{"\\zeta = -\\sigma/\\omega_n"}</M>} value={fx(zeta)} tone={stable ? "default" : marginal ? "warn" : "bad"} />
          <Readout
            label={<Hold width="7.6rem">{stable ? <>Envelope <M>{"1/|\\sigma|"}</M></> : marginal ? "Envelope" : <>Doubles every <M>{"\\ln 2/\\sigma"}</M></>}</Hold>}
            value={marginal ? "constant" : stable ? fx(1 / -sigma) : fx(Math.LN2 / sigma)}
            unit={marginal ? undefined : "s"}
            tone={stable ? "good" : marginal ? "warn" : "bad"}
          />
          <Readout label={<Hold width="13.5rem">Behavior</Hold>} value={behaviour} tone={stable ? "good" : marginal ? "warn" : "bad"} />
        </>
      }
      controls={
        <>
          <Slider
            label={<>Real part <M>{"\\sigma"}</M></>}
            value={sigma}
            onChange={(v) => setSigma(offOrigin(v, wd)[0])}
            min={S_LO}
            max={S_HI}
            step={0.05}
            unit="1/s"
            format={(v) => fx(v, 2)}
          />
          <Slider
            label={<>Imaginary part <M>{"\\omega_d"}</M></>}
            value={wd}
            onChange={(v) => setWd(Math.hypot(sigma, v) < 0.25 ? 0.25 : v)}
            min={0}
            max={W_HI}
            step={0.05}
            unit="rad/s"
            format={(v) => fx(v, 2)}
          />
          <Segmented<View> label="Response to" value={view} onChange={setView} options={[{ value: "step", label: "a step" }, { value: "impulse", label: "an impulse (a kick)" }]} />
        </>
      }
    >
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 250px), 1fr))", gap: "0.4rem 1rem", alignItems: "center" }}>
        <SPlaneFrame
          geom={GEOM}
          maxWidth={360}
          label="The s-plane with a draggable pair of complex-conjugate poles, rays of constant damping ratio and arcs of constant natural frequency"
          footnote="dotted arcs: constant ωₙ (rad/s) · blue rays: constant ζ"
        >
          {/* radius from the origin to the upper pole: its length is ωₙ */}
          <line x1={GEOM.px(0)} y1={GEOM.py(0)} x2={GEOM.px(sigma)} y2={GEOM.py(wd)} stroke={tone} strokeWidth={1.4} opacity={0.7} />
          {[wd, -wd].map((w, i) => (
            <g key={i} style={{ cursor: "grab" }} onPointerDown={drag}>
              <circle cx={GEOM.px(sigma)} cy={GEOM.py(w)} r={16} fill="transparent" />
              <PoleMark x={GEOM.px(sigma)} y={GEOM.py(w)} color={tone} />
            </g>
          ))}
        </SPlaneFrame>

        <Plot
          height={300}
          x={{ label: "time (s)", domain: [0, T_END] }}
          y={{ label: view === "step" ? "step response" : "impulse response", domain: view === "step" ? [-0.6, 2.4] : [-4.6, 4.6] }}
          series={[
            ...(envelope
              ? [
                  { points: envelope.up, color: C.faint, dashed: true, width: 1.2 },
                  { points: envelope.dn, color: C.faint, dashed: true, width: 1.2 },
                ]
              : []),
            { points: curve, color: tone, width: 2.4 },
          ]}
          lines={[{ y: view === "step" ? 1 : 0, color: C.faint }]}
          markers={view === "step" && overshoot > 0.005 && tPeak < T_END ? [{ x: tPeak, y: 1 + overshoot, label: `overshoot ${(overshoot * 100).toFixed(0)}%`, color: tone }] : []}
          legend={false}
        />
      </div>
    </Figure>
  );
}
