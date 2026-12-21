import { useMemo, useState } from "react";
import { C, Figure, Plot, Readout, Slider, clamp, formatNumber } from "../lib";
import { campaignHistory, tankerCampaign } from "./_cap2-tanker";

/** Shown-but-fixed transfer loss: chill-down of lines, venting and residuals, per delivery. */
const LOSS = 0.02;
/** Flights drawn when the campaign cannot finish: at least this many, and enough to come within 5% of the ceiling. */
const MIN_DRAWN = 40;
/** "1 day", "2 days": the unit for a count. */
const unitFor = (n: number, one: string) => (n === 1 ? one : `${one}s`);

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
  const drawn = finite ? c.flights : Math.max(MIN_DRAWN, Math.ceil(3 / ((boil / 100) * cad)));
  const pts = useMemo(() => campaignHistory(per, LOSS, boil / 100, cad, drawn), [per, boil, cad, drawn]);
  const tEnd = Math.max(cad, (drawn - 1) * cad);
  const yMax = Math.max(target * 1.15, ...pts.map((p) => p[1])) * 1.05;
  const ceilingDrawn = Number.isFinite(c.ceiling) && c.ceiling < yMax;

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
          <Readout label="Campaign length" value={finite ? formatNumber(c.days, "int") : "—"} unit={finite ? unitFor(c.days, "day") : ""} />
          <Readout label="With no losses" value={String(c.ideal)} unit={unitFor(c.ideal, "flight")} />
          <Readout label="Boil-off ceiling" value={Number.isFinite(c.ceiling) ? formatNumber(c.ceiling, "int") : "none"} unit={Number.isFinite(c.ceiling) ? "t" : ""} tone={Number.isFinite(c.ceiling) && c.ceiling < target ? "bad" : "default"} />
        </>
      }
      controls={
        <>
          <Slider label="Propellant needed in orbit" value={target} onChange={setTarget} min={200} max={1600} step={50} unit="t" format={(v) => formatNumber(v, "int")} />
          <Slider label="Propellant per tanker" value={per} onChange={setPer} min={30} max={200} step={5} unit="t" />
          <Slider label="Boil-off" value={boil} onChange={setBoil} min={0} max={3} step={0.05} unit="%/day" format={(v) => v.toFixed(2)} />
          <Slider label="Days between tanker launches" value={cad} onChange={setCad} min={1} max={30} step={1} unit={unitFor(cad, "day")} />
        </>
      }
    >
      <Plot
        height={260}
        x={{ label: "Days since the first tanker docked", domain: [0, tEnd * 1.04] }}
        y={{ label: "Propellant stored (t)", domain: [0, yMax] }}
        series={[{ points: pts, fill: true }]}
        lines={[{ y: target, color: 2 }, ...(ceilingDrawn ? [{ y: c.ceiling, color: C.bad }] : [])]}
        // The names sit at the left, where the stored mass is still low, so the rising sawtooth never covers them. The caption
        // sends the reader to the point where the two lines meet: there both names stand above the pair, side by side.
        overlay={({ sy, plot }) => {
          const yNeed = sy(target);
          const yCeil = ceilingDrawn ? sy(c.ceiling) : Infinity;
          const gap = Math.abs(yCeil - yNeed);
          const pair = Math.min(yNeed, yCeil) - 5;
          return (
            <g>
              <text x={plot.x + 6} y={gap < 16 ? pair : yNeed - 5} className="w-plot-note" fill={C.s2}>
                {`needed ${formatNumber(target, "int")} t`}
              </text>
              {ceilingDrawn && (
                <text x={plot.x + (gap < 32 ? 98 : 6)} y={gap < 16 ? pair : yCeil < plot.y + 15 ? yCeil + 13 : yCeil - 5} className="w-plot-note" fill={C.bad}>
                  boil-off ceiling
                </text>
              )}
            </g>
          );
        }}
      />
    </Figure>
  );
}
