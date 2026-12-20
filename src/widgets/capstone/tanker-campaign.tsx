import { useMemo, useState } from "react";
import { Figure, Plot, Readout, Slider, clamp, formatNumber } from "../lib";
import { campaignHistory, tankerCampaign } from "./_cap2-tanker";

/** Shown-but-fixed transfer loss: chill-down of lines, venting and residuals, per delivery. */
const LOSS = 0.02;
/** Cap on the flights drawn when the campaign cannot finish. */
const MAX_DRAWN = 40;

/**
 * Tanker calculator: payload per tanker, boil-off per day and launch cadence → how many tanker
 * flights and how many days it takes to fill a ship in orbit, and the ceiling that boil-off imposes.
 */
export default function TankerCampaign({ target: target0 = 1200, perTanker: p0 = 100, boil: b0 = 0.5, cadence: c0 = 7 }: { target?: number; perTanker?: number; boil?: number; cadence?: number }) {
  const [target, setTarget] = useState(clamp(target0, 200, 1600));
  const [per, setPer] = useState(clamp(p0, 30, 200));
  const [boil, setBoil] = useState(clamp(b0, 0, 3));
  const [cad, setCad] = useState(clamp(c0, 1, 30));

  const c = tankerCampaign(target, per, LOSS, boil / 100, cad);
  const finite = Number.isFinite(c.flights);
  const drawn = finite ? c.flights : MAX_DRAWN;
  const pts = useMemo(() => campaignHistory(per, LOSS, boil / 100, cad, drawn), [per, boil, cad, drawn]);
  const tEnd = Math.max(cad, (drawn - 1) * cad);
  const yMax = Math.max(target * 1.15, ...pts.map((p) => p[1])) * 1.05;
  // Labels sit at the left, where the stored mass is still low, so the rising sawtooth never covers them.
  const lines: { y: number; label: string; dashed?: boolean; color?: number | string; labelAt?: "start" | "end" }[] = [
    { y: target, label: `needed ${formatNumber(target, "int")} t`, color: 2, labelAt: "start" },
  ];
  if (Number.isFinite(c.ceiling) && c.ceiling < yMax) lines.push({ y: c.ceiling, label: "boil-off ceiling", dashed: true, color: "var(--bad)", labelAt: "start" });

  return (
    <Figure
      title="How many tankers?"
      caption={
        <>
          Each tooth is one tanker docking; between dockings the stored propellant boils away. Start with no boil-off and note the flight count, then raise
          the boil-off and slow the cadence. Look for the point where the ceiling (the level at which one tanker's delivery just replaces what boils off
          between flights) drops below the line you need: then no number of tankers is enough. Each transfer loses {Math.round(LOSS * 100)}%. The boil-off
          rates are illustrative; real ones for large orbital tanks are not well known.
        </>
      }
      readouts={
        <>
          <Readout label="Tanker flights" value={finite ? formatNumber(c.flights, "int") : "never fills"} tone={finite ? "accent" : "bad"} />
          <Readout label="Campaign length" value={finite ? formatNumber(c.days, "int") : "—"} unit={finite ? "days" : ""} />
          <Readout label="With no losses" value={String(c.ideal)} unit="flights" />
          <Readout label="Boil-off ceiling" value={Number.isFinite(c.ceiling) ? formatNumber(c.ceiling, "int") : "none"} unit={Number.isFinite(c.ceiling) ? "t" : ""} tone={Number.isFinite(c.ceiling) && c.ceiling < target ? "bad" : "default"} />
        </>
      }
      controls={
        <>
          <Slider label="Propellant needed in orbit" value={target} onChange={setTarget} min={200} max={1600} step={50} unit="t" format={(v) => formatNumber(v, "int")} />
          <Slider label="Propellant per tanker" value={per} onChange={setPer} min={30} max={200} step={5} unit="t" />
          <Slider label="Boil-off" value={boil} onChange={setBoil} min={0} max={3} step={0.05} unit="%/day" format={(v) => v.toFixed(2)} />
          <Slider label="Days between tanker launches" value={cad} onChange={setCad} min={1} max={30} step={1} unit="days" />
        </>
      }
    >
      <Plot
        height={260}
        x={{ label: "Days since the first tanker docked", domain: [0, tEnd * 1.04] }}
        y={{ label: "Propellant stored (t)", domain: [0, yMax] }}
        series={[{ points: pts, fill: true }]}
        lines={lines}
      />
    </Figure>
  );
}
