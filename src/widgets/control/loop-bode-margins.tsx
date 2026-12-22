import { useMemo, useState, type CSSProperties } from "react";
import { C, Figure, Label, M, Plot, Readout, Slider, logspace } from "../lib";
import { fx, pdMag, pdMargins, pdPhase, series, simulateLoop, type PdLoop, type Plant } from "./_ctrla-sim";

/**
 * Open-loop Bode plot of the Hopper H-1 pitch loop
 *   L(s) = k · μc (Kp + Kd s) e^{−s·Td} / s²      with μc·Kp = 9 s⁻², μc·Kd = 4.2 s⁻¹ at k = 1
 * (the PD design ω_n = 3 rad/s, ζ = 0.7), with gain and phase margins marked, next to the
 * closed-loop step response obtained by integrating the delayed loop.
 */

const A0 = 9; // μc·Kp
const B0 = 4.2; // μc·Kd
const W_LO = 0.1;
const W_HI = 100;
const T_END = 6;
const DOUBLE_INT: Plant = { f: (x, u) => [x[1]!, u], out: (x) => x[0]!, rate: (x) => x[1]!, x0: [0, 0] };
const FREQS = logspace(W_LO, W_HI, 260);
const dB = (x: number) => 20 * Math.log10(x);
/** Lettering that stands on a line: a rim of the paper's color breaks the line behind it. */
const OVER_LINES: CSSProperties = { paintOrder: "stroke", stroke: C.bg, strokeWidth: 4, strokeLinejoin: "round" };

/** A margin's name on the vertical line it is read at. It stands at the top of the plot, where neither curve ever comes. */
function LineName({ at, plot, color, text }: { at: number; plot: { x: number; y: number; w: number }; color: string; text: string }) {
  const half = text.length * 3.1 + 4;
  return (
    <g style={OVER_LINES}>
      <Label x={Math.min(plot.x + plot.w - half, Math.max(plot.x + half, at))} y={plot.y + 11} size={11} color={color} bold>
        {text}
      </Label>
    </g>
  );
}

export default function LoopBodeMargins({ gain: gain0 = 1, delay: delay0 = 60 }: { gain?: number; delay?: number }) {
  const [k, setK] = useState(gain0);
  const [delayMs, setDelayMs] = useState(delay0);
  const loop: PdLoop = useMemo(() => ({ a: A0 * k, b: B0 * k, delay: delayMs / 1000 }), [k, delayMs]);
  const mar = useMemo(() => pdMargins(loop), [loop]);

  const mag = useMemo(() => FREQS.map((w) => [w, dB(pdMag(loop, w))] as [number, number]), [loop]);
  const phase = useMemo(() => FREQS.map((w) => [w, Math.max(-2000, pdPhase(loop, w))] as [number, number]), [loop]);

  const step = useMemo(() => {
    const run = simulateLoop({ plant: DOUBLE_INT, kp: loop.a, kd: loop.b, delay: loop.delay, ref: () => 1, tEnd: T_END, dt: 0.002, yBlow: 60 });
    return series(run.t, run.y, 800);
  }, [loop]);
  const nominal = useMemo(() => {
    const run = simulateLoop({ plant: DOUBLE_INT, kp: A0, kd: B0, ref: () => 1, tEnd: T_END, dt: 0.004 });
    return series(run.t, run.y, 300);
  }, []);

  const stable = mar.pm > 0;
  const pmTone = mar.pm >= 45 ? "good" : mar.pm >= 20 ? "warn" : "bad";
  const pmColor = mar.pm >= 45 ? C.good : mar.pm >= 20 ? C.warn : C.bad;
  const gmDb = mar.gm === Infinity ? Infinity : mar.gm > 0 ? dB(mar.gm) : -Infinity;
  const gmText = gmDb === Infinity ? "∞" : gmDb === -Infinity ? "none" : `${fx(gmDb, 1)} dB`;
  const gmTone = gmDb >= 6 ? "good" : gmDb > 0 ? "warn" : "bad";
  const phaseAtC = pdPhase(loop, mar.wc);
  const w180 = mar.w180 !== null && mar.w180 > W_LO && mar.w180 < W_HI ? mar.w180 : null;

  return (
    <Figure
      title="Reading margins off the loop's Bode plot"
      caption={
        <>
          Add <strong>delay</strong>: the gain curve does not move at all, but the phase curve sags, and the phase margin
          (the bar at the crossover frequency <M>{"\\omega_c"}</M>) shrinks until the step response rings and then diverges.
          Now try to fix it with <strong>gain</strong>. Raising it moves <M>{"\\omega_c"}</M> right, into the region where
          delay has eaten the phase; lowering it moves <M>{"\\omega_c"}</M> left, back toward the double integrator's −180°.
        </>
      }
      readouts={
        <>
          <Readout label={<>Crossover <M>{"\\omega_c"}</M></>} value={fx(mar.wc, 2)} unit="rad/s" tone="accent" />
          <Readout label="Phase margin" value={`${fx(mar.pm, 1)}°`} tone={pmTone} />
          <Readout label="Gain margin" value={gmText} tone={gmTone} />
          <Readout
            label={stable ? "Extra delay it could take" : "Delay over the limit by"}
            value={fx(Math.abs(mar.delayMargin) * 1000, 0)}
            unit="ms"
            tone={stable ? "default" : "bad"}
          />
        </>
      }
      controls={
        <>
          <Slider label={<>Loop gain <M>{"\\times k"}</M></>} value={k} onChange={setK} min={0.1} max={10} log format={(v) => `×${fx(v, v < 1 ? 2 : 1)}`} />
          <Slider label={<>Delay <M>{"T_d"}</M></>} value={delayMs} onChange={setDelayMs} min={0} max={400} step={5} unit="ms" format={(v) => v.toFixed(0)} />
        </>
      }
    >
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 290px), 1fr))", gap: "0.2rem 1.2rem", alignItems: "start" }}>
        <div>
          <Plot
            height={175}
            x={{ domain: [W_LO, W_HI], log: true }}
            y={{ label: "|L(jω)| (dB)", domain: [-60, 80], ticks: 5 }}
            series={[{ points: mag, color: 1 }]}
            lines={[
              { y: 0, color: C.faint, label: "0 dB" },
              { x: mar.wc, color: pmColor, dashed: true },
              ...(w180 ? [{ x: w180, color: C.accent2, dashed: true }] : []),
            ]}
            markers={[
              { x: mar.wc, y: 0, color: pmColor },
              ...(w180 ? [{ x: w180, y: dB(pdMag(loop, w180)), color: C.accent2 }] : []),
            ]}
            overlay={({ sx, sy, plot }) => {
              // "ω_c" stands left of the crossover, below the 0 dB line: the curve is above both there. If the blue
              // line runs just there, the name goes right of the crossover, lower down, where the curve is above it too.
              const blueLeft = w180 ? sx(mar.wc) - sx(w180) : 0;
              const right = blueLeft > 6 && blueLeft < 38;
              return (
                <g>
                  {w180 && <line x1={sx(w180)} x2={sx(w180)} y1={sy(0)} y2={sy(dB(pdMag(loop, w180)))} stroke={C.accent2} strokeWidth={4} opacity={0.75} />}
                  {w180 && <LineName at={sx(w180)} plot={plot} color={C.accent2} text={`gain margin ${gmText}`} />}
                  <g style={OVER_LINES}>
                    <Label x={sx(mar.wc) + (right ? 7 : -9)} y={sy(0) + (right ? 32 : 13)} anchor={right ? "start" : "end"} size={13} color={C.fg}>
                      ω
                      <tspan dy="0.28em" fontSize="0.75em">
                        c
                      </tspan>
                    </Label>
                  </g>
                </g>
              );
            }}
            legend={false}
          />
          <Plot
            height={185}
            x={{ label: "frequency ω (rad/s)", domain: [W_LO, W_HI], log: true }}
            y={{ label: "phase of L(jω) (°)", domain: [-315, -45], ticks: 6 }}
            series={[{ points: phase, color: 1 }]}
            lines={[
              { y: -180, color: C.bad },
              { x: mar.wc, color: pmColor, dashed: true },
              ...(w180 ? [{ x: w180, color: C.accent2, dashed: true }] : []),
            ]}
            markers={[{ x: mar.wc, y: Math.max(-315, phaseAtC), color: pmColor }]}
            overlay={({ sx, sy, plot }) => (
              <g>
                <line x1={sx(mar.wc)} x2={sx(mar.wc)} y1={sy(-180)} y2={sy(phaseAtC)} stroke={pmColor} strokeWidth={4} opacity={0.75} />
                <LineName at={sx(mar.wc)} plot={plot} color={pmColor} text={`phase margin ${fx(mar.pm, 0)}°`} />
              </g>
            )}
            legend={false}
          />
        </div>
        <Plot
          height={360}
          x={{ label: "time (s)", domain: [0, T_END] }}
          y={{ label: "closed-loop step response", domain: [-0.6, 2.6] }}
          series={[
            { points: nominal, color: C.faint, dashed: true, width: 1.6, label: "design: k = 1, no delay" },
            { points: step, color: stable ? 1 : C.bad, label: stable ? "this loop" : "unstable" },
          ]}
          lines={[{ y: 1, color: C.faint }]}
        />
      </div>
    </Figure>
  );
}
