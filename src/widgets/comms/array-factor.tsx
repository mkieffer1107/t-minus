import { useMemo, useState } from "react";
import { Figure, M, Plot, Readout, Slider, clamp, formatNumber, linspace } from "../lib";

const FLOOR = -40;

/** |AF| in dB (0 dB = main-beam peak) for N isotropic elements, spacing d wavelengths, steered to th0 degrees. */
function afDb(theta: number, n: number, d: number, th0: number): number {
  const psi = 2 * Math.PI * d * (Math.sin((theta * Math.PI) / 180) - Math.sin((th0 * Math.PI) / 180));
  const half = psi / 2;
  const s = Math.sin(half);
  const mag = Math.abs(s) < 1e-9 ? 1 : Math.abs(Math.sin(n * half) / (n * s));
  return clamp(20 * Math.log10(Math.max(mag, 1e-6)), FLOOR, 0);
}

/**
 * Array factor of a uniform linear array against angle. Steering angle, element count and spacing sliders
 * show the beam swinging with phase alone, narrowing as N grows, and grating lobes once spacing passes λ/2.
 */
export default function ArrayFactor({ n: n0 = 8, spacing: d0 = 0.5, steer: s0 = 30 }: { n?: number; spacing?: number; steer?: number }) {
  const [n, setN] = useState(clamp(Math.round(n0), 2, 32));
  const [d, setD] = useState(clamp(d0, 0.25, 2));
  const [th0, setTh0] = useState(clamp(s0, -80, 80));

  const pts = useMemo(() => linspace(-90, 90, 1441).map((t) => [t, afDb(t, n, d, th0)] as [number, number]), [n, d, th0]);

  // Visible beams: sin(theta) = sin(th0) + m / d, |sin| <= 1.
  const s0r = Math.sin((th0 * Math.PI) / 180);
  const beams: { m: number; th: number }[] = [];
  for (let m = -6; m <= 6; m++) {
    const sv = s0r + m / d;
    if (Math.abs(sv) <= 1) beams.push({ m, th: (Math.asin(sv) * 180) / Math.PI });
  }
  const grating = beams.filter((b) => b.m !== 0);

  // Half-power width of the main lobe, found on the fine grid.
  const hpbw = useMemo(() => {
    const fine = linspace(-90, 90, 3601);
    const v = fine.map((t) => afDb(t, n, d, th0));
    let i0 = fine.findIndex((t) => t >= th0);
    if (i0 < 0) i0 = fine.length - 1;
    let a = i0;
    while (a > 0 && v[a] > -3.01) a--;
    let b = i0;
    while (b < fine.length - 1 && v[b] > -3.01) b++;
    // If the −3 dB point lies beyond ±90° the beam spills out of real space: report a lower bound.
    return { w: fine[b] - fine[a], open: v[a] > -3.01 || v[b] > -3.01 };
  }, [n, d, th0]);

  // Phase step between neighbours, wrapped to (−180°, 180°]: a step of 350° is the same as −10°.
  const beta = 180 - ((((180 - 360 * d * s0r) % 360) + 360) % 360);

  return (
    <Figure
      title="A phased array steers by phase alone"
      caption={
        <>
          The plot is the array&rsquo;s response against angle from broadside, 0 dB at the main beam. Slide the steering angle: no
          element moves, only the phase step changes. Add elements and the beam narrows. Then widen the spacing. Past half a
          wavelength a second full-strength beam, a grating lobe, can appear on the other side, and how soon it does depends on
          how far the beam is steered.
        </>
      }
      readouts={
        <>
          <Readout label="Phase step per element" value={formatNumber(beta, "int")} unit="°" tone="accent" />
          <Readout label="Beamwidth (−3 dB)" value={`${hpbw.open ? "> " : ""}${hpbw.w.toFixed(1)}`} unit="°" />
          <Readout label="Full-strength beams" value={beams.length} tone={grating.length ? "bad" : "good"} />
          <Readout label="Grating lobes at" value={grating.length ? grating.map((g) => `${formatNumber(g.th, "int")}°`).join(", ") : "none"} tone={grating.length ? "bad" : "good"} />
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
