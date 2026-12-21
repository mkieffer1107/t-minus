import { useMemo, useState } from "react";
import { C, Figure, M, Plot, Readout, Slider, clamp, formatNumber } from "../lib";
import { HOPPER, optimal1D, polynomial1D } from "./_gnc2-landing";

/**
 * 1-D vertical landing of the Hopper H-1 from 400 m with the engine already lit.
 * Fuel-optimal (free final time): minimum throttle, then full throttle, one switch, found by
 * bisection. Polynomial guidance: the constant-jerk law with a fixed time-to-go, unsaturated.
 * Both integrate the mass loss at I_sp = 250 s.
 */
const H0 = 400;

export default function BangBangLanding({ v0: v00 = 30, tgo: tgo0 = 20 }: { v0?: number; tgo?: number }) {
  const [v0, setV0] = useState(clamp(v00, 15, 50));
  const [tgo, setTgo] = useState(clamp(tgo0, 8, 40));

  const res = useMemo(() => {
    const opt = optimal1D(HOPPER, H0, -v0);
    const poly = polynomial1D(HOPPER, H0, -v0, tgo);
    const optPts = opt.t.map((t, i) => [t, 100 * opt.throttle[i]!] as [number, number]);
    const lo = HOPPER.minThrottle;
    let peak = 0;
    let low = Infinity;
    const ok: [number, number][] = [];
    const bad: [number, number][] = [];
    poly.t.forEach((t, i) => {
      // Signed: below zero the law wants the engine to push the vehicle down.
      const thr = poly.throttle[i]!;
      peak = Math.max(peak, thr);
      low = Math.min(low, thr);
      const out = thr > 1.0001 || thr < lo - 1e-4;
      const pct = clamp(100 * thr, -150, 250);
      ok.push([t, out ? NaN : pct]);
      bad.push([t, out ? pct : NaN]);
      // Stitch the two so the line stays continuous where it changes colour.
      if (i > 0 && Number.isNaN(ok[i - 1]![1]) !== Number.isNaN(ok[i]![1])) {
        if (out) ok[i] = [t, pct];
        else bad[i] = [t, pct];
      }
    });
    const feasible = peak <= 1.0001 && low >= lo - 1e-4;
    return { opt, poly, optPts, ok, bad, peak, low, feasible };
  }, [v0, tgo]);

  const extra = res.opt.ok ? (100 * (res.poly.prop - res.opt.prop)) / res.opt.prop : NaN;
  const tEnd = Math.max(tgo, res.opt.t[res.opt.t.length - 1] ?? 0);
  const pctText = (f: number) => formatNumber(f * 100, "int");
  // Room for what the law asks, in steps of 50 %, so the axis does not twitch with every slider step.
  const yLo = res.low < 0 ? Math.max(-150, Math.floor((res.low * 100) / 50) * 50) : 0;
  const yHi = Math.max(150, Math.min(250, Math.ceil((res.peak * 100) / 50) * 50));

  return (
    <Figure
      title="Fuel-optimal versus polynomial: the thrust profile"
      caption={
        <>
          The test rocket (about 1.7 t here) is 400 m up with its engine lit. The stepped line is the fuel-optimal profile:
          minimum throttle, then full throttle, switching exactly once. The smooth line is polynomial guidance with your{" "}
          <M>{"t_{go}"}</M>; red means the engine cannot do it (above 100%, below the 40% minimum, or below zero: pushing the vehicle down). Find the <M>{"t_{go}"}</M> that uses least propellant while
          staying inside the green band, and compare it with the optimum.
        </>
      }
      controls={
        <>
          <Slider label="Initial descent speed" value={v0} onChange={setV0} min={15} max={50} step={1} unit="m/s" />
          <Slider label={<M>{"t_{go}"}</M>} value={tgo} onChange={setTgo} min={8} max={40} step={0.5} unit="s" />
        </>
      }
      readouts={
        <>
          <Readout label="Fuel-optimal propellant" value={res.opt.ok ? res.opt.prop : "no solution"} unit={res.opt.ok ? "kg" : undefined} sig={3} tone="good" />
          <Readout label="Polynomial propellant" value={res.poly.prop} unit="kg" sig={3} tone={res.feasible ? "default" : "bad"} />
          <Readout label="Polynomial extra" value={Number.isFinite(extra) ? `${Math.round(extra) > 0 ? "+" : ""}${formatNumber(extra, "int")}` : "—"} unit="%" tone={res.feasible ? "default" : "bad"} />
          <Readout label="Polynomial throttle range" value={`${pctText(res.low)} to ${pctText(res.peak)}`} unit="%" tone={res.feasible ? "default" : "bad"} />
        </>
      }
    >
      <Plot
        height={280}
        x={{ label: "Time (s)", domain: [0, tEnd] }}
        y={{ label: "Throttle (% of 30 kN)", domain: [yLo, yHi] }}
        // On the left an early switch would run through the label; on the right the polynomial leaves one corner free.
        bands={[{ y0: 40, y1: 100, color: C.good, label: "engine range", labelAt: res.poly.throttle[res.poly.throttle.length - 1]! > 0.7 ? "bottom-right" : "top-right" }]}
        series={[
          { points: res.optPts, label: "fuel-optimal (min → max)", color: C.good, width: 2.6 },
          { points: res.ok, label: "polynomial guidance", color: C.accent2 },
          { points: res.bad, color: C.bad, width: 3 },
        ]}
        lines={res.opt.ok ? [{ x: res.opt.tSwitch, label: "switch", dashed: true, color: C.faint }] : []}
      />
    </Figure>
  );
}
