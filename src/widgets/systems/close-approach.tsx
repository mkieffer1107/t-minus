import { useId, useMemo, useState } from "react";
import { C, Figure, Label, Plot, Readout, Slider, Svg, Toggle, formatNumber } from "../lib";
import { TARGET as R, hitChance } from "./_starlink";

/**
 * A close pass, seen along the direction the other object comes from. Our satellite sits at the center, drawn to
 * scale as a disk of radius R (both radii added). The other object is predicted to go through the ring, and each dot is a
 * place where it might really be: Gaussian errors of standard deviation σ both ways. The probability is the lesson's
 * P = R²/(2σ²) · exp(−d²/2σ²), good while σ is much larger than R (hitChance in _starlink.ts).
 */
const USUAL = 1e-4;
const STARLINK = 3e-7;
const BOX = { side: 1500, up: 100 }; // m, half-widths of Starlink's box
const DOTS = 700;

const VIEW = { x: 1700, y: 800 }; // m, half-widths of the view
const W = 680;
const K = W / (2 * VIEW.x);
const H = 2 * VIEW.y * K;
const X = (m: number) => W / 2 + m * K;
const Y = (m: number) => H / 2 - m * K;

/** The same standard normal errors every time, so that only the sliders move the dots. */
const ERRORS: readonly (readonly [number, number])[] = (() => {
  let s = 20261222;
  const next = () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  return Array.from({ length: DOTS }, () => {
    const r = Math.sqrt(-2 * Math.log(1 - next()));
    const a = 2 * Math.PI * next();
    return [r * Math.cos(a), r * Math.sin(a)] as const;
  });
})();

/** "24 million", with two figures. */
function oneIn(p: number): string {
  const n = 1 / p;
  const two = (v: number) => (v < 10 ? v.toFixed(1).replace(/\.0$/, "") : formatNumber(Number(v.toPrecision(2)), "int"));
  if (!Number.isFinite(n) || n >= 1e15) return "over 10¹⁵";
  if (n >= 1e12) return `${two(n / 1e12)} trillion`;
  if (n >= 1e9) return `${two(n / 1e9)} billion`;
  if (n >= 1e6) return `${two(n / 1e6)} million`;
  return two(n);
}

/** "3.8 × 10⁻⁸"; below 10⁻¹⁵ only that, like "over 10¹⁵" beside it. */
const hit = (p: number) => (p < 1e-15 ? "under 10⁻¹⁵" : formatNumber(p, "e1"));

const LO = 1e-10;
const HI = 1e-1;
/** Tick labels of the probability axis: 10⁻⁴, not 1.0 × 10⁻⁴. */
const power = (v: number) => formatNumber(v, "e0").replace("1 × ", "");
const distance = (m: number) => (m >= 1000 ? `${formatNumber(m, "int")} m` : `${Math.round(m)} m`);

export default function CloseApproach() {
  const [up, setUp] = useState(500);
  const [side, setSide] = useState(0);
  const [sigma, setSigma] = useState(100);
  const [edge, setEdge] = useState(false);
  const clip = `encounter-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;

  const area = edge ? 0.1 : 1;
  const d = Math.hypot(up, side);
  const p = hitChance(d, sigma, area);
  const inBox = up < BOX.up && side < BOX.side;

  const dots = useMemo(() => {
    let path = "";
    for (const [a, b] of ERRORS) {
      const x = side + a * sigma;
      const y = up + b * sigma;
      if (Math.abs(x) < VIEW.x && Math.abs(y) < VIEW.y) path += `M${X(x).toFixed(1)} ${Y(y).toFixed(1)}h0`;
    }
    return path;
  }, [up, side, sigma]);
  const curve = (a: number) =>
    Array.from({ length: 161 }, (_, k) => {
      const s = 50 * Math.pow(200, k / 160);
      return [s, hitChance(d, s, a)] as const;
    });
  const now = useMemo(() => curve(area), [d, area]); // eslint-disable-line react-hooks/exhaustive-deps
  const broad = useMemo(() => curve(1), [d]); // eslint-disable-line react-hooks/exhaustive-deps
  const halo = { paintOrder: "stroke", stroke: C.surface, strokeWidth: 4, strokeLinejoin: "round" } as const;
  const right = X(side) < W - 170; // room for the lettering to the right of the ring

  return (
    <Figure
      title="Do we have to move?"
      caption={
        <>
          The view along the other object's path, to scale. We're the dot in the middle, a disk of radius 15 m. The ring marks where the other one is predicted
          to go by, and every small dot is a place where it might really be. Take 100 m off the miss in height and see what the probability does. Put them back,
          and let the tracking get worse and worse. Then look for a pass that the probability would let go and the box wouldn't.
        </>
      }
      readouts={
        <>
          <Readout label="Probability of a hit" value={hit(p)} tone="accent" />
          <Readout label="That's one in" value={oneIn(p)} />
          <Readout label="Most operators" value={p > USUAL ? "move" : "stay"} tone={p > USUAL ? "bad" : "default"} />
          <Readout label="A Starlink" value={p > STARLINK ? "moves" : inBox ? "moves: in the box" : "stays"} tone={p > STARLINK || inBox ? "bad" : "default"} />
        </>
      }
      controls={
        <>
          <Slider label="Predicted miss in height" value={up} onChange={setUp} min={0} max={700} step={10} unit="m" />
          <Slider label="Predicted miss sideways" value={side} onChange={setSide} min={0} max={1600} step={20} unit="m" />
          <Slider label="Uncertainty σ" value={sigma} onChange={(v) => setSigma(Number(v.toPrecision(2)))} min={50} max={10000} log unit="m" format={(v) => formatNumber(v, "int")} />
          <Toggle label="Turn our satellite edge-on: a tenth of the area" checked={edge} onChange={setEdge} />
        </>
      }
    >
      <Svg
        width={W}
        height={H}
        style={{ marginBottom: "0.6rem" }}
        label={`The encounter plane. The other object is predicted ${d < R ? "to hit our satellite" : `to pass ${distance(d)} from our satellite`}, with an uncertainty of ${formatNumber(sigma, "int")} meters each way. The probability of a hit is ${hit(p)}.`}
      >
        <clipPath id={clip}>
          <rect x={0} y={0} width={W} height={H} />
        </clipPath>
        <g clipPath={`url(#${clip})`}>
          <rect x={X(-BOX.side)} y={Y(BOX.up)} width={2 * BOX.side * K} height={2 * BOX.up * K} fill={C.surface2} stroke={C.accent2} strokeWidth={1.3} strokeDasharray="6 4" />
          <path d={dots} stroke={C.muted} strokeWidth={3} strokeLinecap="round" fill="none" opacity={0.6} />
          <line x1={X(0)} y1={Y(0)} x2={X(side)} y2={Y(up)} stroke={C.fg} strokeWidth={1.1} />
        </g>
        <rect x={0.5} y={0.5} width={W - 1} height={H - 1} fill="none" stroke={C.grid} strokeWidth={1} />
        <circle cx={X(side)} cy={Y(up)} r={7} fill="none" stroke={C.accent} strokeWidth={2.4} />
        {edge ? <rect x={X(-R)} y={Y(0) - 0.7} width={2 * R * K} height={1.4} fill={C.accent2} /> : <circle cx={X(0)} cy={Y(0)} r={R * K} fill={C.accent2} />}
        <g style={halo}>
          <Label x={X(0) - 12} y={Y(0)} anchor="end" color={C.accent2} size={13}>our satellite</Label>
          <Label x={X(-BOX.side) + 6} y={Y(-BOX.up) + 14} anchor="start" color={C.accent2} size={12}>Starlink's box</Label>
          <Label x={X(side) + (right ? 14 : -14)} y={Math.max(14, Y(up) - (right ? 4 : 10))} anchor={right ? "start" : "end"} color={C.accent} size={13}>{d < R ? "predicted to hit" : `misses by ${distance(d)}`}</Label>
        </g>
        <line x1={W - 20 - 500 * K} y1={H - 16} x2={W - 20} y2={H - 16} stroke={C.muted} strokeWidth={2} />
        <g style={halo}>
          <Label x={W - 20 - 500 * K - 8} y={H - 16} anchor="end" size={12} mono>500 m</Label>
        </g>
      </Svg>
      <Plot
        height={230}
        x={{ label: "Uncertainty σ (m)", domain: [50, 10000], log: true, format: (v) => formatNumber(v, "int") }}
        y={{ label: "Probability of a hit", domain: [LO, HI], log: true, ticks: 5, format: power, read: (v) => formatNumber(v, "e1") }}
        series={[
          { points: now, label: edge ? "probability, edge-on" : "probability, broadside", color: 1, width: 2.4 },
          ...(edge ? [{ points: broad, label: "broadside", color: C.faint, dashed: true, width: 1.6 }] : []),
          { points: [[50, USUAL], [10000, USUAL]], label: "above this most operators move", color: C.muted, dashed: true, width: 1.4 },
          { points: [[50, STARLINK], [10000, STARLINK]], label: "above this Starlinks move", color: 2, dashed: true, width: 1.4 },
        ]}
        markers={p >= LO ? [{ x: sigma, y: p }] : []}
      />
    </Figure>
  );
}
