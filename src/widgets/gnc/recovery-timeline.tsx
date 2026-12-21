import { useMemo, useState } from "react";
import { C, Figure, Plot, Readout, Segmented, Toggle, type Band } from "../lib";
import { recover, type Mode, type Phase, type RecoveryRun } from "./_gnc2-recovery";

/**
 * An illustrative Falcon-9-like booster recovery from stage separation to touchdown, simulated
 * in `_gnc2-recovery.ts` (point mass, round non-rotating Earth, drag, no lift). Starting states
 * are rough reconstructions from public webcast figures, not SpaceX data.
 */

const BURN_COLOR: Record<Exclude<Phase, "coast">, string> = { boostback: C.s2, entry: C.warn, landing: C.s4 };
const BURN_LABEL: Record<Exclude<Phase, "coast">, string> = { boostback: "boostback", entry: "entry", landing: "landing" };

function burnBands(run: RecoveryRun, withLabels: boolean): Band[] {
  const bands: Band[] = [];
  // The caption asks where the propellant goes: each strip says what its burn used.
  const label = (ph: Exclude<Phase, "coast">) => (withLabels ? `${BURN_LABEL[ph]} ${(run.used[ph] / 1000).toFixed(1)} t` : undefined);
  let start = -1;
  for (let i = 0; i < run.phase.length; i++) {
    const ph = run.phase[i]!;
    const prev = i > 0 ? run.phase[i - 1]! : "coast";
    if (ph !== prev) {
      if (prev !== "coast" && start >= 0) bands.push({ x0: run.t[start]!, x1: run.t[i]!, color: BURN_COLOR[prev], label: label(prev) });
      start = ph === "coast" ? -1 : i;
    }
  }
  const last = run.phase[run.phase.length - 1]!;
  if (last !== "coast" && start >= 0) bands.push({ x0: run.t[start]!, x1: run.t[run.t.length - 1]!, color: BURN_COLOR[last], label: label(last) });
  return bands;
}

export default function RecoveryTimeline({ mode: mode0 = "asds" }: { mode?: Mode }) {
  const [mode, setMode] = useState<Mode>(mode0 === "rtls" ? "rtls" : "asds");
  const [entry, setEntry] = useState(true);

  const run = useMemo(() => recover(mode, entry), [mode, entry]);
  const ref = useMemo(() => recover(mode, true), [mode]);

  const alt = run.t.map((t, i) => [t, run.h[i]! / 1000] as [number, number]);
  const spd = run.t.map((t, i) => [t, run.v[i]! / 1000] as [number, number]);
  const bands = burnBands(run, true);
  const prop = run.used.boostback + run.used.entry + run.used.landing;
  const dvTot = run.dv.boostback + run.dv.entry + run.dv.landing;
  const heatRatio = run.peakHeat / Math.max(1, ref.peakHeat);
  const landed = run.touchdownSpeed < 5;
  const tMax = run.t[run.t.length - 1] ?? 300;

  return (
    <Figure
      title="Bringing a first stage home"
      caption={
        <>
          A simulated Falcon-9-like booster from stage separation to touchdown (illustrative: rough public numbers, drag but no
          body lift). Shaded strips are burns. Compare return-to-launch-site with a droneship landing: where does the
          propellant go? Then switch the entry burn off and watch peak dynamic pressure and the heating index.
        </>
      }
      controls={
        <>
          <Segmented
            label="Recovery"
            value={mode}
            onChange={setMode}
            options={[
              { value: "rtls", label: "Return to launch site" },
              { value: "asds", label: "Droneship" },
            ]}
          />
          <Toggle label="Entry burn" checked={entry} onChange={setEntry} />
        </>
      }
      readouts={
        <>
          <Readout label="Recovery propellant burned" value={prop / 1000} unit="t" sig={3} tone="accent" />
          <Readout label="Recovery Δv (all burns)" value={dvTot / 1000} unit="km/s" sig={2} />
          <Readout label="Peak dynamic pressure" value={run.peakQ / 1000} unit="kPa" sig={3} tone={run.peakQ > 250e3 ? "bad" : "default"} />
          <Readout label="Peak heating index vs. with entry burn" value={heatRatio.toFixed(1)} unit="×" tone={heatRatio > 1.5 ? "bad" : "default"} />
          <Readout label={landed ? "Touchdown" : "Hits the surface at"} value={landed ? (Math.abs(run.landedDown) < 5_000 ? "at the launch site" : `${(run.landedDown / 1000).toFixed(0)} km downrange`) :`${Math.round(run.touchdownSpeed)} m/s`} tone={landed ? "good" : "bad"} />
        </>
      }
    >
      <Plot height={220} x={{ domain: [0, tMax] }} y={{ label: "Altitude (km)", domain: [0, 150] }} bands={bands} series={[{ points: alt, color: C.accent, fill: true }]} legend={false} />
      <Plot height={200} x={{ label: "Time since stage separation (s)", domain: [0, tMax] }} y={{ label: "Speed (km/s)", domain: [0, 2.5] }} bands={burnBands(run, false)} series={[{ points: spd, color: C.s3 }]} legend={false} />
    </Figure>
  );
}
