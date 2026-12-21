import { useMemo, useState } from "react";
import { Figure, M, Plot, Readout, Slider, clamp, formatNumber, linspace } from "../lib";

const FLOOR = -40;

const sinDeg = (deg: number) => Math.sin((deg * Math.PI) / 180);
const asinDeg = (u: number) => (Math.asin(clamp(u, -1, 1)) * 180) / Math.PI;

/** |AF| / N for N isotropic elements, spacing d wavelengths, at a distance u = sin θ − sin θ0 from the main beam. */
function af(u: number, n: number, d: number): number {
  const half = Math.PI * d * u;
  const s = Math.sin(half);
  return Math.abs(s) < 1e-9 ? 1 : Math.abs(Math.sin(n * half) / (n * s));
}

/** The same in dB (0 dB = main-beam peak) at theta degrees, steered to th0 degrees. */
function afDb(theta: number, n: number, d: number, th0: number): number {
  return clamp(20 * Math.log10(Math.max(af(sinDeg(theta) - sinDeg(th0), n, d), 1e-6)), FLOOR, 0);
}

/** Angles to plot at: an even grid, and every null, which a narrow lobe's grid points would straddle. */
function angles(n: number, d: number, th0: number): number[] {
  const nulls: number[] = [];
  for (let j = Math.ceil((-1 - sinDeg(th0)) * n * d); j <= (1 - sinDeg(th0)) * n * d; j++) nulls.push(asinDeg(sinDeg(th0) + j / (n * d)));
  return [...linspace(-90, 90, 1441), ...nulls].sort((a, b) => a - b);
}

/**
 * Array factor of a uniform linear array against angle. Steering angle, element count and spacing sliders
 * show the beam swinging with phase alone, narrowing as N grows, and grating lobes once spacing passes λ/2.
 */
export default function ArrayFactor({ n: n0 = 8, spacing: d0 = 0.5, steer: s0 = 30 }: { n?: number; spacing?: number; steer?: number }) {
  const [n, setN] = useState(clamp(Math.round(n0), 2, 32));
  const [d, setD] = useState(clamp(d0, 0.25, 2));
  const [th0, setTh0] = useState(clamp(s0, -80, 80));

  const pts = useMemo(() => angles(n, d, th0).map((t) => [t, afDb(t, n, d, th0)] as [number, number]), [n, d, th0]);

  // Visible beams: sin(theta) = sin(th0) + m / d, |sin| <= 1.
  const s0r = sinDeg(th0);
  const beams: { m: number; th: number }[] = [];
  for (let m = -6; m <= 6; m++) {
    const sv = s0r + m / d;
    if (Math.abs(sv) <= 1) beams.push({ m, th: asinDeg(sv) });
  }
  const grating = beams.filter((b) => b.m !== 0);

  // Half-power width of the main lobe: how far from sin θ0 the response has fallen 3 dB, as an angle on each side.
  const half = useMemo(() => {
    let lo = 0;
    let hi = 1 / (n * d); // the first null
    for (let i = 0; i < 50; i++) {
      const u = (lo + hi) / 2;
      if (af(u, n, d) > Math.SQRT1_2) lo = u;
      else hi = u;
    }
    return lo;
  }, [n, d]);
  // If the −3 dB point lies beyond ±90° the beam spills out of real space: report a lower bound.
  const hpbw = { w: asinDeg(s0r + half) - asinDeg(s0r - half), open: Math.abs(s0r) + half > 1 };

  // A grating lobe whose peak lies just past ±90° is not a beam in real space, but its near side is still in the plot.
  const past = [-1, 1].filter((side) => { const u = Math.abs(s0r + side / d); return u > 1 && u - 1 < half; });
  const gratingAt = grating.length
    ? grating.map((g) => `${formatNumber(g.th, "int")}°`).join(", ")
    : past.length === 2 ? "just past ±90°" : past.length ? `just past ${past[0] < 0 ? "−" : ""}90°` : "none";
  const gratingTone = grating.length ? "bad" : past.length ? "warn" : "good";

  // Phase step between neighbours, wrapped to (−180°, 180°]: a step of 350° is the same as −10°.
  const beta = 180 - ((((180 - 360 * d * s0r) % 360) + 360) % 360);

  return (
    <Figure
      title="A phased array steers by phase alone"
      caption={
        <>
          The plot is the array&rsquo;s response against angle from broadside, 0 dB at the main beam. Slide the steering angle: no
          element moves, only the phase step changes (it&rsquo;s given between −180° and 180°, since a whole turn changes
          nothing). Add elements and the beam narrows. Then widen the spacing. Past half a wavelength a second full-strength
          beam, a grating lobe, can appear on the other side, and how soon it does depends on how far the beam is steered.
        </>
      }
      readouts={
        <>
          <Readout label="Phase step per element" value={formatNumber(beta, "int")} unit="°" tone="accent" />
          <Readout label="Beamwidth (−3 dB)" value={`${hpbw.open ? "> " : ""}${hpbw.w.toFixed(1)}`} unit="°" />
          <Readout label="Full-strength beams" value={beams.length} tone={gratingTone} />
          <Readout label="Grating lobes at" value={gratingAt} tone={gratingTone} />
        </>
      }
      controls={
        <>
          <Slider label={<>Steering angle <M>{"\\theta_0"}</M></>} value={th0} onChange={setTh0} min={-80} max={80} step={1} unit="°" />
          <Slider label={<>Elements <M>{"N"}</M></>} value={n} onChange={(v) => setN(Math.round(v))} min={2} max={32} step={1} />
          <Slider label={<>Spacing <M>{"d/\\lambda"}</M></>} value={d} onChange={setD} min={0.25} max={2} step={0.05} format={(v) => v.toFixed(2)} />
        </>
      }
    >
      <Plot
        height={300}
        x={{ label: "Angle from broadside θ (degrees)", domain: [-90, 90] }}
        y={{ label: "Relative gain (dB)", domain: [FLOOR, 2] }}
        series={[{ points: pts, fill: false }]}
        lines={[{ x: th0, dashed: true, color: "var(--text-3)" }]}
        markers={grating.map((g) => ({ x: g.th, y: 0, color: "var(--bad)" }))}
      />
    </Figure>
  );
}
