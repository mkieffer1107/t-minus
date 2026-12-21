import { useMemo, useState } from "react";
import { Figure, M, Plot, Readout, Slider, clamp, formatNumber, type Series } from "../lib";
import { payloadFor, split, starship } from "./_cap1-model";

/**
 * Payload of a two-stage, fully reusable Starship-like stack against ship dry mass, for a few
 * ship Isp values. Illustrative: approximate public figures (still changing) and ideal Δv only.
 */

const DRY_MIN = 60;
const DRY_MAX = 200;

function payloadLine(isp: number, needed: number): [number, number][] {
  // Payload and ship dry mass enter only as their sum, so the line is exactly straight.
  const pts: [number, number][] = [];
  for (const dry of [DRY_MIN, DRY_MAX]) pts.push([dry, payloadFor(starship(dry, isp), needed)]);
  const [[xa, ya], [xb, yb]] = pts as [[number, number], [number, number]];
  if (yb >= 0) return pts;
  if (ya <= 0) return [];
  const xz = xa + (ya * (xb - xa)) / (ya - yb);
  return [[xa, ya], [xz, 0]];
}

export default function StarshipPayloadSensitivity({ dry: dry0 = 120, isp: isp0 = 365 }: { dry?: number; isp?: number }) {
  const [dry, setDry] = useState(clamp(dry0, DRY_MIN, DRY_MAX));
  const [isp, setIsp] = useState(clamp(isp0, 330, 380));
  const [needed, setNeeded] = useState(9500);

  const payload = payloadFor(starship(dry, isp), needed);
  const s = split(starship(dry, isp), Math.max(payload, 0));
  // One metric ton on the 250 t baseline, as the label says: ten at a time gives a slightly smaller share each.
  const boosterCost = payload - payloadFor(starship(dry, isp, 251), needed);

  const series = useMemo<Series[]>(() => {
    const out: Series[] = [];
    for (const ref of [350, 380]) {
      if (Math.abs(ref - isp) > 2) out.push({ points: payloadLine(ref, needed), color: ref === 380 ? 2 : 3, dashed: true, label: `${ref} s` });
    }
    out.push({ points: payloadLine(isp, needed), color: 1, width: 3, label: `${isp} s (selected)` });
    return out;
  }, [isp, needed]);

  return (
    <Figure
      title="Starship: payload against ship dry mass"
      caption={
        <>
          Illustrative model built from approximate public figures that keep changing (booster 3,400 t propellant, 250 t dry, about
          220 t kept for its return; ship 1,200 t propellant plus 15 t of landing propellant). The lines are straight with slope
          &minus;1: every metric ton added to the ship removes a metric ton of payload. Compare that with the readout for a metric ton added to the
          booster. Then try the ship <M>{"I_{sp}"}</M> and the Δv the ascent needs, which is the least certain input of all.
        </>
      }
      readouts={
        <>
          <Readout label="Payload to orbit" value={payload > 0 ? payload.toFixed(0) : "none: Δv short"} unit={payload > 0 ? "t" : undefined} tone={payload > 0 ? "accent" : "bad"} />
          <Readout label={<>Booster <M>{"\\Delta v"}</M></>} value={formatNumber(s.dv1, "int")} unit="m/s" />
          <Readout label={<>Ship <M>{"\\Delta v"}</M></>} value={formatNumber(s.dv2, "int")} unit="m/s" />
          <Readout label="Payload lost per metric ton added to the booster" value={payload > 0 ? boosterCost : "—"} unit={payload > 0 ? "t" : undefined} sig={2} />
        </>
      }
      controls={
        <>
          <Slider label="Ship dry mass" value={dry} onChange={setDry} min={DRY_MIN} max={DRY_MAX} step={5} unit="t" />
          <Slider label={<>Ship effective <M>{"I_{sp}"}</M></>} value={isp} onChange={setIsp} min={330} max={380} step={1} unit="s" />
          <Slider
            label={<>Ideal <M>{"\\Delta v"}</M> the ascent needs</>}
            value={needed}
            onChange={setNeeded}
            min={9000}
            max={10200}
            step={50}
            unit="m/s"
            format={(v) => v.toLocaleString("en-US")}
          />
        </>
      }
    >
      <Plot
        height={300}
        x={{ label: "Ship dry mass (t)", domain: [DRY_MIN, DRY_MAX] }}
        y={{ label: "Payload to orbit (t)", domain: [0, 260] }}
        series={series}
        // No label: it would lie on the line above or on the dot's own, and the first readout gives the payload.
        markers={payload > 0 ? [{ x: dry, y: payload }] : []}
      />
    </Figure>
  );
}
