import { useMemo, useState, type ReactNode } from "react";
import { C, Figure, Label, M, Plot, Readout, Slider, Svg, clamp, useElementSize } from "../lib";
import { Hold } from "./_ctrla-splane";
import { simulateTvc, tvcMargins, type TvcLoop } from "./_ctrlb-tvc";
import { dbText, fx } from "./_ctrlb-util";

/**
 * Thrust-vector-control loop designer for the pitch-plane model  θ̈ = μ_α(θ + α_w) + μ_c δ.
 * PD attitude/rate feedback → delay → gimbal limit → first-order actuator → vehicle.
 * Shows the response to a step of wind-induced angle of attack, the stability margins of the
 * conditionally stable loop, and the frequency window the crossover has to fit in:
 * above ≈ 2√μ_α (or the vehicle falls faster than the loop reacts) and below ≈ 0.5/τ (or lag eats the phase).
 */

const T_END = 3;
const T_GUST = 0.3;
const LIMIT = 8;

// Frequency ruler geometry (log axis, rad/s). Its width follows the container (drawn at 1:1 so the
// text stays readable on a phone instead of being scaled down with a fixed viewBox).
const RW_MAX = 640;
const RW_MIN = 300;
const RH = 106;
const RX0 = 16;
const W_MIN = 0.3;
const W_MAX = 300;
const BAR_Y = 36;
const BAR_H = 22;

/** A symbol with a subscript, inside a label. */
const sub = (base: string, index: string): ReactNode => (
  <>
    {base}
    <tspan dy="0.27em" style={{ fontSize: "0.75em" }}>
      {index}
    </tspan>
    <tspan dy="-0.2em">{"\u200b"}</tspan>
  </>
);

/** Measures its own width and hands it to the drawing, so the ruler is drawn 1:1 at any width. */
function Sized({ children }: { children: (width: number) => ReactNode }) {
  const [ref, box] = useElementSize({ width: RW_MAX, height: RH });
  return <div ref={ref}>{children(box.width)}</div>;
}

export default function TvcLoopDesigner({
  muA: muA0 = 4,
  muC = 10,
  kp: kp0 = 4,
  kd: kd0 = 0.84,
  actuatorHz: fa0 = 10,
  delayMs: delay0 = 15,
  gustDeg = 5,
}: {
  muA?: number;
  muC?: number;
  kp?: number;
  kd?: number;
  actuatorHz?: number;
  delayMs?: number;
  gustDeg?: number;
}) {
  const [kp, setKp] = useState(kp0);
  const [kd, setKd] = useState(kd0);
  const [fa, setFa] = useState(fa0);
  const [delayMs, setDelayMs] = useState(delay0);
  const [muA, setMuA] = useState(muA0);

  const loop: TvcLoop = useMemo(
    () => ({ muA, muC, kp, kd, tauA: 1 / (2 * Math.PI * fa), delay: delayMs / 1000 }),
    [muA, muC, kp, kd, fa, delayMs],
  );
  const m = useMemo(() => tvcMargins(loop), [loop]);
  const run = useMemo(() => simulateTvc(loop, { tEnd: T_END, gustDeg, tGust: T_GUST, limitDeg: LIMIT, blowDeg: 40 }), [loop, gustDeg]);

  const tau = loop.tauA + loop.delay;
  const p = Math.sqrt(muA);
  const wLow = 2 * p; // slowest sensible crossover
  const wHigh = 0.5 / tau; // fastest sensible crossover
  const windowOpen = wHigh > wLow;

  // The gimbal itself, not its command: a slow actuator may never get as far as a command that was cut off at the stop.
  const atStop = run.peakDelta > LIMIT - 0.05;

  const pmTone = !m.stable ? "bad" : m.pm >= 45 ? "good" : m.pm >= 30 ? "warn" : "bad";
  // The marker is green only inside the window: a good phase margin does not make a crossover in a red zone right.
  const inWindow = m.wc > wLow && m.wc < wHigh;
  const crossColor = pmTone === "bad" ? C.bad : pmTone === "good" && inWindow ? C.good : C.warn;

  // Keep the pitch axis steady for well-tuned loops and let it grow only for poor ones.
  let thMin = 0;
  let thMax = 0;
  for (const pt of run.theta) {
    thMin = Math.min(thMin, pt[1]);
    thMax = Math.max(thMax, pt[1]);
  }
  const yTheta: [number, number] = [Math.max(-12, Math.min(-0.2, thMin * 1.15)), Math.min(12, Math.max(1, thMax * 1.15))];

  const ticks = [0.3, 1, 3, 10, 30, 100, 300];

  return (
    <Figure
      title="TVC loop designer: the test rocket in a gust"
      caption={
        <>
          At <M>{"t = 0.3\\,\\text{s}"}</M> a gust adds {gustDeg}° of angle of attack. <strong>Lower</strong> <M>{"K_p"}</M> toward{" "}
          <M>{"\\mu_\\alpha/\\mu_c"}</M> and the rocket leans further and further, then falls: too little gain is fatal here.{" "}
          <strong>Add delay</strong> or slow the actuator and watch the phase margin drain away. Then, with a long delay, raise{" "}
          <M>{"\\mu_\\alpha"}</M>: the two red zones on the frequency ruler close in on the crossover until no choice of gains
          fits between them. The traces stop where the lean passes 40°.
        </>
      }
      readouts={
        <>
          <Readout label={<Hold width="4.95rem">Phase margin</Hold>} value={m.stable ? `${fx(m.pm, 0)}°` : "unstable"} tone={pmTone} />
          <Readout
            label={<Hold width="6.15rem">Gain may fall by</Hold>}
            value={m.stable ? (Number.isFinite(m.gainDown) ? dbText(m.gainDown).replace("+", "") : "any amount") : "—"}
            tone={m.stable && m.gainDown < 2 ? "warn" : "default"}
          />
          <Readout
            label={<Hold width="6.15rem">Gain may rise by</Hold>}
            value={m.stable ? (Number.isFinite(m.gainUp) ? dbText(m.gainUp).replace("+", "") : "any amount") : "—"}
            tone={m.stable && m.gainUp < 2 ? "warn" : "default"}
          />
          <Readout label={<Hold width="5.35rem">Crossover <M>{"\\omega_c"}</M></Hold>} value={fx(m.wc, 1)} unit={Number.isFinite(m.wc) ? "rad/s" : undefined} />
          <Readout
            label="Peak gimbal"
            value={atStop ? `${fx(LIMIT, 0)}° stop` : `${fx(run.peakDelta, 1)}°`}
            tone={atStop ? "bad" : "default"}
          />
        </>
      }
      controls={
        <>
          <Slider label={<>Attitude gain <M>{"K_p"}</M></>} value={kp} onChange={setKp} min={0.2} max={12} step={0.1} format={(v) => fx(v, 1)} />
          <Slider label={<>Rate gain <M>{"K_d"}</M></>} value={kd} onChange={setKd} min={0} max={2} step={0.02} unit="s" format={(v) => fx(v, 2)} />
          <Slider label="Actuator bandwidth" value={fa} onChange={setFa} min={1} max={20} step={0.5} unit="Hz" format={(v) => fx(v, 1)} />
          <Slider label="Loop delay" value={delayMs} onChange={setDelayMs} min={0} max={80} step={1} unit="ms" format={(v) => fx(v, 0)} />
          <Slider label={<>Instability <M>{"\\mu_\\alpha"}</M></>} value={muA} onChange={setMuA} min={0} max={30} step={0.5} unit="s⁻²" format={(v) => fx(v, 1)} />
        </>
      }
    >
      <Plot
        height={190}
        x={{ domain: [0, T_END] }}
        y={{ label: "pitch error θ (°)", domain: yTheta }}
        series={[{ points: run.theta, color: 1 }]}
        lines={[
          { x: T_GUST, label: "gust arrives", color: C.faint },
          { y: 0, color: C.faint, dashed: false },
        ]}
      />
      <Plot
        height={170}
        x={{ label: "time (s)", domain: [0, T_END] }}
        y={{ label: "gimbal δ (°)", domain: [-LIMIT - 3, LIMIT + 3], ticks: 5 }}
        series={[{ points: run.delta, color: 2 }]}
        lines={[
          { y: LIMIT, label: "gimbal limit +8°", color: C.bad },
          { y: -LIMIT, color: C.bad },
          { y: 0, color: C.faint, dashed: false },
        ]}
        // Under its line: a gust can hold the gimbal just above the stop, right through a name put there.
        overlay={({ sy, plot }) => (
          <text x={plot.x + plot.w - 6} y={sy(-LIMIT) + 13} textAnchor="end" className="w-plot-note" fill={C.bad}>
            gimbal limit −8°
          </text>
        )}
      />
      <Sized>
        {(boxWidth) => {
          const RW = Math.round(clamp(boxWidth, RW_MIN, RW_MAX));
          const RX1 = RW - 16;
          const narrow = RW < 520;
          const rx = (w: number) => RX0 + (Math.log(clamp(w, W_MIN, W_MAX) / W_MIN) / Math.log(W_MAX / W_MIN)) * (RX1 - RX0);
          // The two limit labels sit above the bar; when the limits are close, push them apart.
          const limitsClose = p > 0 && Math.abs(rx(wHigh) - rx(wLow)) < 90;
          // A red zone's name goes in the part that neither the other zone nor the crossover marker covers.
          const xc = rx(m.wc);
          const clear = (a: number, b: number): [number, number] => (xc > a && xc < b ? (xc - a > b - xc ? [a, xc] : [xc, b]) : [a, b]);
          const slow = clear(RX0, Math.min(rx(wLow), rx(wHigh)));
          const fast = clear(Math.max(rx(wLow), rx(wHigh)), RX1);
          return (
      <Svg width={RW} height={RH} label="Frequency ruler showing where the loop crossover sits between the instability limit and the lag limit">
        <Label x={RX0} y={12} anchor="start" size={11.5} color={C.muted} bold>
          Where can the crossover go?
        </Label>
        <Label x={RX1} y={12} anchor="end" size={10.5} color={C.faint}>
          {narrow ? "rad/s, log scale" : "frequency, rad/s (log scale)"}
        </Label>
        {/* base bar */}
        <rect x={RX0} y={BAR_Y} width={RX1 - RX0} height={BAR_H} rx={4} fill={C.surface2} />
        {/* usable window */}
        {windowOpen && <rect x={rx(wLow)} y={BAR_Y} width={Math.max(0, rx(wHigh) - rx(wLow))} height={BAR_H} fill={C.good} opacity={0.28} />}
        {/* too slow */}
        {wLow > W_MIN && <rect x={RX0} y={BAR_Y} width={rx(wLow) - RX0} height={BAR_H} rx={4} fill={C.bad} opacity={0.3} />}
        {/* too fast */}
        {wHigh < W_MAX && <rect x={rx(wHigh)} y={BAR_Y} width={RX1 - rx(wHigh)} height={BAR_H} rx={4} fill={C.bad} opacity={0.3} />}
        {slow[1] - slow[0] > 50 && (
          <Label x={(slow[0] + slow[1]) / 2} y={BAR_Y + BAR_H / 2} size={10.5} color={C.fg}>
            {slow[1] - slow[0] > 165 ? "falls faster than the loop reacts" : "too slow"}
          </Label>
        )}
        {fast[1] - fast[0] > 50 && (
          <Label x={(fast[0] + fast[1]) / 2} y={BAR_Y + BAR_H / 2} size={10.5} color={C.fg}>
            {fast[1] - fast[0] > 140 ? "lag eats the phase margin" : "too fast"}
          </Label>
        )}
        {/* ticks */}
        {ticks.map((t) => (
          <g key={t}>
            <line x1={rx(t)} x2={rx(t)} y1={BAR_Y + BAR_H} y2={BAR_Y + BAR_H + 4} stroke={C.faint} strokeWidth={1} />
            <Label x={rx(t)} y={BAR_Y + BAR_H + 12} size={10} color={C.faint} mono>
              {String(t)}
            </Label>
          </g>
        ))}
        {/* limits */}
        {p > 0 && (
          <Label
            x={rx(wLow) + (limitsClose ? (wLow <= wHigh ? -4 : 4) : 0)}
            y={BAR_Y - 10}
            size={10}
            color={C.bad}
            anchor={limitsClose ? (wLow <= wHigh ? "end" : "start") : rx(wLow) < RX0 + 40 ? "start" : "middle"}
          >
            2√{sub("μ", "α")} = {fx(wLow, 1)}
          </Label>
        )}
        <Label
          x={limitsClose ? (wLow <= wHigh ? Math.min(rx(wHigh) + 4, RW - 80) : rx(wHigh) - 4) : rx(wHigh)}
          y={BAR_Y - 10}
          size={10}
          color={C.bad}
          anchor={limitsClose ? (wLow <= wHigh ? "start" : "end") : rx(wHigh) > RX1 - 40 ? "end" : "middle"}
        >
          0.5/({sub("τ", "a")}+τ) = {fx(wHigh, 1)}
        </Label>
        {/* crossover marker */}
        {Number.isFinite(m.wc) && (
          <g>
            <line x1={rx(m.wc)} x2={rx(m.wc)} y1={BAR_Y - 1} y2={BAR_Y + BAR_H + 3} stroke={crossColor} strokeWidth={3} strokeLinecap="round" />
            <polygon
              points={`${rx(m.wc)},${BAR_Y + BAR_H + 18} ${rx(m.wc) - 6},${BAR_Y + BAR_H + 28} ${rx(m.wc) + 6},${BAR_Y + BAR_H + 28}`}
              fill={crossColor}
            />
            <Label x={clamp(rx(m.wc), RX0 + (windowOpen ? 70 : 125), RX1 - (windowOpen ? 70 : 125))} y={BAR_Y + BAR_H + 39} size={11} color={crossColor} bold>
              {narrow ? "" : "crossover "}
              {sub("ω", "c")} = {fx(m.wc, 1)} rad/s{windowOpen ? "" : narrow ? " · no window" : " · no usable window"}
            </Label>
          </g>
        )}
        {!Number.isFinite(m.wc) && (
          <Label x={(RX0 + RX1) / 2} y={BAR_Y + BAR_H + 39} size={11} color={C.bad} bold>
            {windowOpen ? "no crossover: too little gain" : "no crossover · no usable window"}
          </Label>
        )}
      </Svg>
          );
        }}
      </Sized>
    </Figure>
  );
}
