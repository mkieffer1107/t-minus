import { useMemo, useState } from "react";
import { Figure, G0, M, Plot, Readout, Slider, clamp, linspace } from "../lib";

/** Δv the course uses for launch to low Earth orbit, m/s. */
const DV_LEO = 9400;

/**
 * Overall payload fraction m_payload / m_0 for N identical stages (same ε and v_e) splitting
 * Δv equally — the optimum for identical stages. NaN when the stack cannot do it.
 */
function payloadFraction(dv: number, n: number, eps: number, ve: number): number {
  const inv = Math.exp(-dv / (n * ve)); // 1 / (mass ratio of each stage)
  const per = (inv - eps) / (1 - eps);
  return per > 0 ? Math.pow(per, n) : Number.NaN;
}

/** The same relation the other way round: the Δv, m/s, at which the payload fraction has fallen to `p`. */
const dvForFraction = (p: number, n: number, eps: number, ve: number) => -n * ve * Math.log(eps + (1 - eps) * Math.pow(p, 1 / n));

const fmtPct = (p: number) =>
  Number.isFinite(p) ? (p >= 0.1 ? `${(100 * p).toFixed(1)}` : `${(100 * p).toPrecision(2)}`) : "none";

/**
 * Payload fraction against total Δv for one, two and three equal stages. The structural
 * coefficient and I_sp sliders show how quickly a single stage runs out of road.
 */
export default function StagingPayload({ eps: eps0 = 0.08, isp: isp0 = 340 }: { eps?: number; isp?: number }) {
  const [eps, setEps] = useState(clamp(eps0, 0.03, 0.2));
  const [isp, setIsp] = useState(clamp(isp0, 250, 460));
  const ve = isp * G0;

  const series = useMemo(
    () =>
      [1, 2, 3].map((n) => ({
        label: `${n} stage${n > 1 ? "s" : ""}`,
        color: n,
        // Each curve ends exactly where it meets the bottom of the plot, at a fraction of 0.1%.
        points: linspace(1, Math.min(16, dvForFraction(1e-3, n, eps, ve) / 1000), 301).map((x) => [x, payloadFraction(x * 1000, n, eps, ve)] as [number, number]),
      })),
    [eps, ve],
  );

  const p = [1, 2, 3].map((n) => payloadFraction(DV_LEO, n, eps, ve));
  const ssto = ve * Math.log(1 / eps);

  return (
    <Figure
      title="Why rockets come in stages"
      caption={
        <>
          Each curve is the fraction of liftoff mass that can be payload, for a stack of identical stages sharing the
          Δv equally. Start at <M>{"\\varepsilon = 0.08"}</M> and watch the single stage fail to reach the 9.4 km/s line.
          Then lower <M>{"\\varepsilon"}</M> until it just makes it, and compare its payload with two stages. Notice
          how little a third stage adds.
        </>
      }
      readouts={
        <>
          {["1 stage, payload", "2 stages", "3 stages"].map((label, i) => (
            <Readout key={label} label={label} value={fmtPct(p[i])} unit={Number.isFinite(p[i]) ? "%" : ""} tone={Number.isFinite(p[i]) ? "default" : "bad"} />
          ))}
          <Readout label={<>Single stage, max <M>{"\\Delta v"}</M></>} value={(ssto / 1000).toFixed(2)} unit="km/s" />
        </>
      }
      controls={
        <>
          <Slider
            label={<>Structural coefficient <M>{"\\varepsilon"}</M></>}
            value={eps}
            onChange={setEps}
            min={0.03}
            max={0.2}
            step={0.005}
            format={(v) => v.toFixed(3)}
          />
          <Slider label={<M>{"I_{sp}"}</M>} value={isp} onChange={setIsp} min={250} max={460} step={5} unit="s" />
        </>
      }
    >
      <Plot
        height={300}
        legend
        x={{ label: "Total Δv (km/s)", domain: [1, 16] }}
        y={{ label: "Payload fraction of liftoff mass", domain: [0.001, 1], log: true, format: (v) => `${+(100 * v).toPrecision(2)}%`, read: (v) => `${+(100 * v).toPrecision(3)}%` }}
        series={series}
        lines={[{ x: DV_LEO / 1000, label: "LEO ≈ 9.4 km/s", dashed: true, color: "var(--text-3)" }]}
        markers={p
          .map((v, i) => ({ x: DV_LEO / 1000, y: v, color: i + 1 }))
          .filter((m) => Number.isFinite(m.y) && m.y >= 1e-3)}
      />
    </Figure>
  );
}
