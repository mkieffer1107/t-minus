import { useMemo, useState } from "react";
import { C, Figure, G0, M, Plot, Readout, Segmented, Slider } from "../lib";
import { FALCON, HOPPER, land, stoppingDistance, type Lander, type Landing } from "./_gnc1-lander";

type Which = "falcon" | "hopper";
const VEHICLES: Record<Which, { L: Lander; hMin: number; hMax: number; h0: number }> = {
  falcon: { L: FALCON, hMin: 300, hMax: 12_000, h0: 2_500 },
  hopper: { L: HOPPER, hMin: 20, hMax: 400, h0: 120 },
};

const niceCeil = (v: number) => {
  const p = 10 ** Math.floor(Math.log10(v));
  return ([1, 1.5, 2, 3, 4, 5, 6, 8, 10].find((k) => k * p >= v) ?? 10) * p;
};

const fmtAlt = (m: number) => (m >= 1000 ? `${(m / 1000).toFixed(2)} km` : `${Math.round(m)} m`);

/** `canStop`: some ignition altitude would do at this throttle. If none would, a crash isn't a matter of lighting too late. */
function describe(r: Landing, L: Lander, tw: number, canStop: boolean): { text: string; tone: "good" | "bad" | "warn" } {
  switch (r.outcome) {
    case "soft":
      return { text: `Soft touchdown, ${r.vTouch.toFixed(1)}\u00a0m/s`, tone: "good" };
    case "crash":
      if (tw <= 1) return { text: `Thrust below weight: hits at ${Math.round(r.vTouch)}\u00a0m/s`, tone: "bad" };
      return { text: `${canStop ? "Too late" : "Too little thrust to stop"}: hits at ${Math.round(r.vTouch)}\u00a0m/s`, tone: "bad" };
    case "stopped-high":
      return { text: `Too early: stops ${fmtAlt(r.hStop)} up, can't hover, falls at ${Math.round(r.vTouch)}\u00a0m/s`, tone: "bad" };
    case "hover-down":
      return { text: `Too early: stops ${fmtAlt(r.hStop)} up, hovers down safely`, tone: "warn" };
    case "hover-out":
      return { text: `Too early: hovers until empty, falls at ${Math.round(r.vTouch)}\u00a0m/s`, tone: "bad" };
    case "out-of-propellant":
      return { text: `Out of propellant ${fmtAlt(r.hStop)} up, hits at ${Math.round(r.vTouch)}\u00a0m/s`, tone: "bad" };
  }
  return { text: L.name, tone: "warn" };
}

/**
 * A one-dimensional landing burn at constant throttle. Pick the ignition altitude and see whether the
 * stage stops exactly at the ground, too high, or not at all.
 */
export default function SuicideBurnLander({ vehicle = "falcon" }: { vehicle?: Which }) {
  const [which, setWhich] = useState<Which>(VEHICLES[vehicle] ? vehicle : "falcon");
  const cfg = VEHICLES[which];
  const L = cfg.L;
  const [hIgnBy, setHIgnBy] = useState<Record<Which, number>>({ falcon: VEHICLES.falcon.h0, hopper: VEHICLES.hopper.h0 });
  const [throttle, setThrottle] = useState(100);
  const hIgn = hIgnBy[which];
  const p = throttle / 100;

  const ideal = useMemo(() => stoppingDistance(L, p), [L, p]);
  const run = useMemo(() => land(L, hIgn, p), [L, hIgn, p]);
  const idealRun = useMemo(() => (Number.isFinite(ideal.d) ? land(L, ideal.d, p) : null), [L, ideal.d, p]);
  const tw = (L.Fmax * p) / (L.mIgn * G0);
  // The caption's sentence is about the Falcon 9 stage whichever vehicle is selected.
  const twMinLand = (FALCON.Fmax * FALCON.minThrottle) / (FALCON.mDry * G0);
  const verdict = describe(run, L, tw, Number.isFinite(ideal.d));
  // A mouse moves the altitude slider about 3% per pixel and an arrow key 8%, while a soft landing allows less than a meter.
  // So the slider stops on the ideal altitude when it comes this close to it, or steps across it.
  const settle = (v: number) =>
    Math.abs(v / ideal.d - 1) < 0.016 || (Math.abs(v / hIgn - 1) < 0.09 && (v - ideal.d) * (hIgn - ideal.d) < 0) ? ideal.d : v;
  // Fit the altitude axis to the burn being shown, in coarse steps so it does not twitch while dragging.
  const hTop = Math.min(cfg.hMax * 1.15, niceCeil(1.2 * Math.max(hIgn, Number.isFinite(ideal.d) ? ideal.d : 0)));

  return (
    <Figure
      title="Light the engine at the right moment"
      caption={
        <>
          The stage falls at {L.v0} m/s until ignition, then burns at a constant throttle (drag after ignition is ignored; mass
          loss is not). Slide the ignition altitude until it stops exactly at the ground; the dashed curve is that ideal burn.
          Then lower the throttle: the ideal altitude rises and the burn costs more propellant. The Falcon 9 stage
          (here {FALCON.mIgn / 1000} t at ignition) cannot hover even at minimum throttle (<M>{`F_{\\min}/W = ${twMinLand.toFixed(2)}`}</M> at its {(FALCON.mDry / 1000).toFixed(1)} t dry mass),
          so stopping high is fatal; the test rocket (here {HOPPER.mIgn.toLocaleString("en-US")} kg at ignition, {HOPPER.mIgn - HOPPER.mDry} kg of propellant left)
          can hover, so stopping high wastes propellant, and stopping too high runs its tanks dry before it gets down.
        </>
      }
      readouts={
        <>
          <Readout label="Outcome" value={verdict.text} tone={verdict.tone} />
          <Readout label="Ideal ignition altitude" value={Number.isFinite(ideal.d) ? fmtAlt(ideal.d) : tw <= 1 ? "none: thrust below weight" : "none: runs out of propellant"} tone="accent" />
          <Readout label={<>Thrust-to-weight at ignition</>} value={tw} sig={3} />
          <Readout label="Propellant used" value={Math.round(run.propUsed)} unit="kg" />
        </>
      }
      controls={
        <>
          <Segmented
            label="Vehicle"
            value={which}
            onChange={setWhich}
            options={[
              { value: "falcon", label: "Falcon 9 booster" },
              { value: "hopper", label: "Test rocket" },
            ]}
          />
          <Slider
            label="Ignition altitude"
            value={hIgn}
            onChange={(v) => setHIgnBy((s) => ({ ...s, [which]: settle(v) }))}
            min={cfg.hMin}
            max={cfg.hMax}
            log
            format={fmtAlt}
          />
          <Slider label="Throttle" value={throttle} onChange={setThrottle} min={40} max={100} step={5} unit="%" format={(v) => v.toFixed(0)} />
        </>
      }
    >
      <Plot
        height={320}
        x={{ label: "Descent speed (m/s)", domain: [0, Math.max(L.v0 * 1.25, niceCeil(run.vTouch))] }}
        y={{ label: "Altitude (m)", domain: [0, hTop] }}
        series={[
          ...(idealRun ? [{ points: idealRun.path, color: 2, dashed: true, label: "ideal ignition" }] : []),
          { points: run.path, color: 1, label: "this burn" },
        ]}
        lines={Number.isFinite(ideal.d) && ideal.d < hTop ? [{ y: ideal.d, color: C.accent2, dashed: true, label: "ideal" }] : []}
        markers={[{ x: L.v0, y: Math.min(hIgn, hTop), color: 1, label: "ignition" }]}
      />
    </Figure>
  );
}
