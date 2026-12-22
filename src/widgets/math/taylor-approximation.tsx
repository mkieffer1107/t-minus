import { useMemo, useState } from "react";
import { C, ControlRow, Figure, M, Plot, Readout, Segmented, Slider, clamp, formatNumber, linspace } from "../lib";
import { signed } from "./_matha-shared";

type FnKey = "sin" | "cos" | "exp" | "inv2";

interface Fn {
  label: string;
  tex: string;
  /** f, f′, f″, f‴ */
  d: readonly [(x: number) => number, (x: number) => number, (x: number) => number, (x: number) => number];
  /** Plotted x-range, y-range, and the allowed range of the operating point a. */
  x: readonly [number, number];
  y: readonly [number, number];
  a: readonly [number, number];
}

const FUNCS: Record<FnKey, Fn> = {
  sin: {
    label: "sin x",
    tex: "\\sin x",
    d: [Math.sin, Math.cos, (x) => -Math.sin(x), (x) => -Math.cos(x)],
    x: [-3.2, 3.2],
    y: [-1.6, 1.6],
    a: [-1.5, 1.5],
  },
  cos: {
    label: "cos x",
    tex: "\\cos x",
    d: [Math.cos, (x) => -Math.sin(x), (x) => -Math.cos(x), Math.sin],
    x: [-3.2, 3.2],
    y: [-1.6, 1.6],
    a: [-1.5, 1.5],
  },
  exp: {
    label: "eˣ",
    tex: "e^{x}",
    d: [Math.exp, Math.exp, Math.exp, Math.exp],
    x: [-2.5, 2.5],
    y: [-1, 8],
    a: [-1, 1.5],
  },
  inv2: {
    label: "(1+x)⁻²",
    tex: "(1+x)^{-2}",
    d: [(x) => (1 + x) ** -2, (x) => -2 * (1 + x) ** -3, (x) => 6 * (1 + x) ** -4, (x) => -24 * (1 + x) ** -5],
    x: [-0.5, 2.5],
    y: [0, 3],
    a: [0, 1.5],
  },
};

const ORDINAL = ["", "1st", "2nd", "3rd"];
const SHAPE = ["", "tangent line", "parabola", "cubic"];

/**
 * The approximation's name in the legend. Its shape is set by the last term that is not zero: sin x about 0
 * has no x² term, so its 2nd order is still the tangent line (and cos x about 0 has no x³ term).
 */
function orderName(fn: Fn, a: number, order: number): string {
  let shape = order;
  while (shape > 1 && Math.abs(fn.d[shape]!(a)) < 1e-9) shape--;
  return shape === order ? `${SHAPE[order]} (${ORDINAL[order]} order)` : `${ORDINAL[order]} order: still the ${SHAPE[shape]}`;
}

/** Taylor polynomial of `order` about `a`, evaluated at x. */
function taylor(fn: Fn, a: number, order: number, x: number): number {
  let sum = 0;
  let fact = 1;
  let pow = 1;
  for (let k = 0; k <= order; k++) {
    if (k > 0) {
      fact *= k;
      pow *= x - a;
    }
    sum += (fn.d[k]!(a) / fact) * pow;
  }
  return sum;
}

/**
 * A function, its Taylor approximation about a movable operating point, and the
 * error as you step away from that point. The shaded band is where the
 * approximation is within 1% of the true value.
 */
export default function TaylorApproximation({ fn: fn0 = "sin", order: order0 = 1 }: { fn?: FnKey; order?: number }) {
  const [key, setKey] = useState<FnKey>(fn0 in FUNCS ? fn0 : "sin");
  const [order, setOrder] = useState(clamp(Math.round(order0), 1, 3));
  const [a, setA] = useState(0);
  const [step, setStep] = useState(0.8);

  const fn = FUNCS[key];
  const aa = clamp(a, fn.a[0], fn.a[1]);
  // The step is limited to the plotted range, so the slider always shows the step actually taken.
  const stepMin = Math.max(-2, fn.x[0] - aa);
  const stepMax = Math.min(2, fn.x[1] - aa);
  const x = aa + clamp(step, stepMin, stepMax);
  const exact = fn.d[0](x);
  const approx = taylor(fn, aa, order, x);
  const err = approx - exact;
  const rel = Math.abs(exact) > 1e-6 ? err / Math.abs(exact) : null;

  const { exactCurve, approxCurve, band } = useMemo(() => {
    const f = FUNCS[key];
    const xs = linspace(f.x[0], f.x[1], 321);
    // Walk outwards from the operating point to the last x at which the approximation is within 1%. Where the exact
    // value passes through zero no percentage means anything, so a miss of less than 1e-4 there does not end the walk.
    const h = (f.x[1] - f.x[0]) / 16000;
    const edge = (dir: 1 | -1) => {
      let last = aa;
      for (let xx = aa + dir * h; xx >= f.x[0] && xx <= f.x[1]; xx += dir * h) {
        const over = Math.abs(taylor(f, aa, order, xx) - f.d[0](xx)) - 0.01 * Math.abs(f.d[0](xx));
        if (over > 1e-4) break;
        if (over <= 0) last = xx;
      }
      return last;
    };
    return {
      exactCurve: xs.map((xx) => [xx, f.d[0](xx)] as [number, number]),
      approxCurve: xs.map((xx) => [xx, taylor(f, aa, order, xx)] as [number, number]),
      band: [edge(-1), edge(1)] as const,
    };
  }, [key, aa, order]);

  const pct = rel === null ? null : Math.abs(rel) * 100;
  const tone = pct === null ? "default" : pct < 1 ? "good" : pct < 10 ? "warn" : "bad";

  return (
    <Figure
      title="A curve and its Taylor approximation"
      caption={
        <>
          Drag <strong>Step away</strong> outward: the red gap between the curve and its approximation opens slowly at
          first, then much faster than the step itself grows. Raise the <strong>order</strong> and the green band (within
          1%) usually widens, but not when the new term is zero: <M>{"\\sin x"}</M> about 0 has no <M>{"x^2"}</M> term,
          so its second-order approximation is still the tangent line. Then try <M>{"\\cos x"}</M> about{" "}
          <M>{"a = 0"}</M> at first order: the tangent is flat, so the approximation says nothing changes at all.
        </>
      }
      readouts={
        <>
          <Readout label={<>Exact <M>{fn.tex}</M></>} value={signed(exact, 4)} tone="accent" />
          <Readout label="Approximation" value={signed(approx, 4)} />
          <Readout label="Error" value={pct === null ? signed(err, 4) : `${pct < 0.01 ? "< 0.01" : formatNumber(pct, pct < 10 ? ".2f" : "int")}%`} tone={tone} />
          <Readout label="Within 1% for x from" value={`${signed(band[0])} to ${signed(band[1])}`} tone="good" />
        </>
      }
      controls={
        <>
          <ControlRow>
            <Segmented
              label="Function"
              value={key}
              onChange={(k) => {
                setKey(k);
                setA(0);
              }}
              options={(Object.keys(FUNCS) as FnKey[]).map((k) => ({ value: k, label: FUNCS[k].label }))}
            />
            <Segmented label="Order" value={order} onChange={setOrder} options={[1, 2, 3]} />
          </ControlRow>
          <Slider label={<>Operating point <M>{"a"}</M></>} value={aa} onChange={setA} min={fn.a[0]} max={fn.a[1]} step={0.05} format={(v) => signed(v)} />
          <Slider label={<>Step away, <M>{"x - a"}</M></>} value={x - aa} onChange={setStep} min={stepMin} max={stepMax} step={0.02} format={(v) => signed(v)} />
        </>
      }
    >
      <Plot
        height={300}
        x={{ label: key === "sin" || key === "cos" ? "x (radians)" : "x", domain: fn.x }}
        y={{ domain: fn.y }}
        series={[
          { points: exactCurve, label: `exact ${fn.label}`, color: 1, width: 2.6 },
          { points: approxCurve, label: orderName(fn, aa, order), color: 2, dashed: true },
        ]}
        bands={[{ x0: band[0], x1: band[1], color: C.good }]}
        markers={[
          { x: aa, y: fn.d[0](aa), color: C.fg },
          { x, y: approx, color: 2 },
          { x, y: exact, color: 1 },
        ]}
        overlay={({ sx, sy }) => {
          // Both labels keep clear of the curve: "a" on its free side, the band's name inside the band
          // or, when that is too narrow for it, beside it, where a curve climbing or falling through a leaves room.
          const rising = fn.d[1](aa) > 0;
          const fits = sx(band[1]) - sx(band[0]) > 66;
          const nameX = fits ? sx(band[0]) + 6 : rising ? sx(band[0]) - 5 : sx(band[1]) + 5;
          return (
            <>
              <line x1={sx(x)} x2={sx(x)} y1={sy(exact)} y2={sy(approx)} stroke={C.bad} strokeWidth={2.5} strokeLinecap="round" />
              <text x={sx(aa) + 10} y={sy(fn.d[0](aa)) + (rising ? 18 : -9)} className="w-marker-label">a</text>
              <text x={nameX} y={sy(fn.y[1]) + 14} textAnchor={fits || !rising ? "start" : "end"} className="w-marker-label" style={{ fill: C.good }}>
                within 1%
              </text>
            </>
          );
        }}
      />
    </Figure>
  );
}
