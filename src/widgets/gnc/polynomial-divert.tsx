import { useMemo, useState } from "react";
import { C, Figure, M, Plot, Readout, Slider, clamp } from "../lib";
import { BOOSTER, flyPolynomial } from "./_gnc2-landing";

/**
 * Polynomial (constant-jerk) landing guidance for a Falcon-9-like booster on one engine:
 * start 1,500 m up, falling at 200 m/s, offset sideways by the divert distance.
 * The plan is the law flown without limits; the dashed track is the same law with the
 * throttle clamped to 40–100 % and the thrust never pointing down.
 */
const H0 = 1500;
const V0 = -200;

export default function PolynomialDivert({ tgo: tgo0 = 15, divert: div0 = 300 }: { tgo?: number; divert?: number }) {
  const [tgo, setTgo] = useState(clamp(tgo0, 8, 30));
  const [divert, setDivert] = useState(clamp(div0, 0, 600));

  const sim = useMemo(() => {
    const s0 = { x: -divert, z: H0, vx: 0, vz: V0 };
    const plan = flyPolynomial(BOOSTER, s0, tgo, false);
    const real = flyPolynomial(BOOSTER, s0, tgo, true);
    const lo = BOOSTER.minThrottle;
    const ok: [number, number][] = [];
    const bad: [number, number][] = [];
    let peak = 0;
    let low = Infinity;
    let maxTilt = 0;
    let violated = false;
    plan.t.forEach((t, i) => {
      const thr = plan.throttle[i]!;
      const tilt = plan.tilt[i]!;
      const out = thr > 1.0001 || thr < lo - 1e-4 || tilt > 90;
      if (out) violated = true;
      const pct = clamp(thr * 100, 0, 300);
      ok.push([t, out ? NaN : pct]);
      bad.push([t, out ? pct : NaN]);
      // stitch the two so the line is continuous where it changes colour
      if (i > 0 && Number.isNaN(ok[i - 1]![1]) !== Number.isNaN(ok[i]![1])) {
        if (out) ok[i] = [t, pct];
        else bad[i] = [t, pct];
      }
      peak = Math.max(peak, thr);
      low = Math.min(low, thr);
      maxTilt = Math.max(maxTilt, tilt);
    });
    const plannedTrack = plan.x.map((x, i) => [x, plan.z[i]!] as [number, number]);
    const realTrack = real.x.map((x, i) => [x, real.z[i]!] as [number, number]);
    return { plan, real, ok, bad, peak, low, maxTilt, violated, plannedTrack, realTrack };
  }, [tgo, divert]);

  const r = sim.real;
  const landed = r.zEnd < 2 && r.vEnd < 3;
  const outcome = landed
    ? { text: `lands, ${Math.abs(r.xEnd).toFixed(0)} m off`, tone: "good" as const }
    : r.zEnd >= 2
      ? { text: `still ${r.zEnd.toFixed(0)} m up`, tone: "bad" as const }
      : { text: `hits at ${r.vEnd.toFixed(0)} m/s`, tone: "bad" as const };

  return (
    <Figure
      title="A divert under polynomial guidance"
      caption={
        <>
          A booster on one engine starts 1.5 km up, falling at 200 m/s, and must also move sideways by the divert distance.
          The solid lines are what the law <em>asks for</em>; red marks where that is impossible (above 100%, below the 40%
          minimum throttle, or thrust pointing down). The dashed track is what happens when the engine's limits are enforced.
          Start at <M>{"t_{go} = 15\\,\\text{s}"}</M> (the constant-deceleration value <M>{"2h/|v|"}</M>), then shorten it, then lengthen it.
        </>
      }
      controls={
        <>
          <Slider label={<M>{"t_{go}"}</M>} value={tgo} onChange={setTgo} min={8} max={30} step={0.5} unit="s" />
          <Slider label="Divert distance" value={divert} onChange={setDivert} min={0} max={600} step={25} unit="m" />
        </>
      }
      readouts={
        <>
          <Readout label="Peak throttle asked" value={Math.round(sim.peak * 100)} unit="%" tone={sim.peak > 1.0001 ? "bad" : "default"} />
          <Readout label="Lowest throttle asked" value={Math.round(sim.low * 100)} unit="%" tone={sim.low < BOOSTER.minThrottle - 1e-4 ? "bad" : "default"} />
          <Readout label="Max tilt from vertical" value={Math.round(sim.maxTilt)} unit="°" tone={sim.maxTilt > 90 ? "bad" : sim.maxTilt > 30 ? "warn" : "default"} />
          <Readout label="With limits" value={outcome.text} tone={outcome.tone} />
        </>
      }
    >
      <Plot
        height={230}
        x={{ label: "Downrange position (m)", domain: [-650, 60] }}
        y={{ label: "Altitude (m)", domain: [sim.plan.zMin < -1 ? -200 : 0, 1600] }}
        lines={sim.plan.zMin < -1 ? [{ y: 0, label: "ground", labelAt: "start", color: C.faint }] : []}
        series={[
          { points: sim.plannedTrack, label: "planned", color: C.accent2 },
          { points: sim.realTrack, label: "with limits", color: landed ? C.good : C.bad, dashed: true },
        ]}
        markers={[{ x: 0, y: 0, label: "pad", color: C.fg }]}
      />
      <Plot
        height={210}
        x={{ label: "Time (s)", domain: [0, Math.max(10, tgo)] }}
        y={{ label: "Throttle asked (%)", domain: [0, 160] }}
        // A short plan ends with a climb and a long one with a sag: each leaves one lower corner of the band free.
        bands={[{ y0: 40, y1: 100, color: C.good, label: "engine can do this", labelAt: tgo < 15 ? "bottom-right" : "bottom-left" }]}
        series={[
          { points: sim.ok, color: C.accent2 },
          { points: sim.bad, color: C.bad, width: 3 },
        ]}
        legend={false}
      />
    </Figure>
  );
}
