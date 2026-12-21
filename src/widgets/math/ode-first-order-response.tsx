import { useMemo, useState } from "react";
import { C, Figure, M, Plot, Readout, Slider, clamp, sample } from "../lib";
import { signed } from "./_matha-shared";

const T_MAX = 10;

/**
 * The first-order response x(t) = x_ss + (x0 − x_ss)·e^(−t/τ): a start value,
 * a steady state and a time constant. The dashed tangent shows that the
 * initial slope aims at the steady state and would arrive after exactly one τ.
 */
export default function OdeFirstOrderResponse({ tau: tau0 = 1.5, start = 20, target = 80 }: { tau?: number; start?: number; target?: number }) {
  const [tau, setTau] = useState(clamp(tau0, 0.3, 4));
  const [x0, setX0] = useState(clamp(start, 0, 100));
  const [xs, setXs] = useState(clamp(target, 0, 100));

  const x = (t: number) => xs + (x0 - xs) * Math.exp(-t / tau);
  const curve = useMemo(() => sample((t) => xs + (x0 - xs) * Math.exp(-t / tau), 0, T_MAX, 240), [tau, x0, xs]);
  const gap = xs - x0;
  const passed = gap === 0 ? [] : [{ t: tau, label: "63% of the gap closed" }, { t: 3 * tau, label: "95%" }].filter((p) => p.t <= T_MAX);
  const marks = [
    { n: 1, label: "τ" },
    { n: 3, label: "3τ" },
    { n: 5, label: "5τ" },
  ].filter((mk) => mk.n * tau <= T_MAX);

  return (
    <Figure
      title="First-order response"
      caption={
        <>
          Change the <strong>start</strong> and the <strong>steady state</strong>: the curve stretches vertically but its
          shape never changes. It always covers 63% of the gap in one <M>{"\\tau"}</M> and 95% in three. Change{" "}
          <M>{"\\tau"}</M> and the same shape stretches in time. The dashed tangent is the initial slope: it aims straight
          at the steady state and would get there in exactly one <M>{"\\tau"}</M>.
        </>
      }
      readouts={
        <>
          <Readout label={<>Initial rate <M>{"(x_{ss} - x_0)/\\tau"}</M></>} value={signed(gap / tau, 1)} unit="per s" />
          <Readout label={<>After one <M>{"\\tau"}</M></>} value={signed(x(tau), 1)} tone="accent" />
          <Readout label="95% of the way at" value={gap === 0 ? "no gap" : (tau * Math.log(20)).toFixed(2)} unit={gap === 0 ? undefined : "s"} />
          <Readout label="99% of the way at" value={gap === 0 ? "no gap" : (tau * Math.log(100)).toFixed(2)} unit={gap === 0 ? undefined : "s"} />
        </>
      }
      controls={
        <>
          <Slider label={<>Time constant <M>{"\\tau"}</M></>} value={tau} onChange={setTau} min={0.3} max={4} step={0.1} unit="s" format={(v) => v.toFixed(1)} />
          <Slider label={<>Start <M>{"x_0"}</M></>} value={x0} onChange={setX0} min={0} max={100} step={5} format={(v) => v.toFixed(0)} />
          <Slider label={<>Steady state <M>{"x_{ss}"}</M></>} value={xs} onChange={setXs} min={0} max={100} step={5} format={(v) => v.toFixed(0)} />
        </>
      }
    >
      <Plot
        height={290}
        x={{ label: "time (s)", domain: [0, T_MAX] }}
        y={{ label: "x", domain: [-5, 110] }}
        series={[
          { points: curve, color: 1, width: 2.6 },
          { points: [[0, x0], [tau, xs]], color: C.faint, dashed: true, width: 1.6 },
        ]}
        lines={[
          { y: xs, label: "steady state", color: C.accent2 },
          ...marks.map((mk) => ({ x: mk.n * tau, label: mk.label })),
        ]}
        markers={[
          { x: 0, y: x0, color: C.fg },
          ...passed.map((p) => ({ x: p.t, y: x(p.t), color: 1 })),
        ]}
        // Under a curve that climbs, above one that falls, so that a name never lies across the curve or the steady state.
        overlay={({ sx, sy }) =>
          passed.map((p) => {
            const left = p.t > 0.85 * T_MAX;
            return (
              <text key={p.label} x={sx(p.t) + (left ? -10 : 10)} y={sy(x(p.t)) + (gap > 0 ? 18 : -9)} textAnchor={left ? "end" : "start"} className="w-marker-label">
                {p.label}
              </text>
            );
          })
        }
      />
    </Figure>
  );
}
