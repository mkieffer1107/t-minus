import { useMemo, useState } from "react";
import { C, Figure, M, Plot, Readout, Slider, formatNumber } from "../lib";
import { T_KICK, simulateAscent } from "./_flight2-ascent";

/**
 * A two-stage, Falcon-9-like ascent flown as a gravity turn: vertical for 10 s, one small pitch kick,
 * then thrust along the velocity. The upper stage levels off with simple closed-loop steering.
 */
export default function GravityTurnAscent({ kick: kick0 = 1.0, payload: payload0 = 10 }: { kick?: number; payload?: number }) {
  const [kick, setKick] = useState(kick0);
  const [payload, setPayload] = useState(payload0);

  const run = useMemo(() => simulateAscent(kick, payload * 1000), [kick, payload]);

  const stage1 = run.path.filter((p) => p.stage === 1).map((p) => [p.x, p.h] as [number, number]);
  const stage2 = run.path.filter((p) => p.stage === 2).map((p) => [p.x, p.h] as [number, number]);
  // Join the two pieces so the line is continuous.
  if (stage1.length && stage2.length) stage2.unshift(stage1[stage1.length - 1]!);
  const angle = run.path.map((p) => [p.t, Math.max(-30, p.gamma)] as [number, number]);

  // Ending the burn below ~30 km at a few km/s means the vehicle is coming back down through the dense air.
  const crashed = run.end.h < 30;
  const mecoReached = run.meco !== run.end;
  const km = (h: number) => Math.max(0, h).toFixed(0);
  // A perigee between 80 and 100 km only skims the thin top of the air. Below 80 km a body at orbital speed is in the
  // hottest part of a reentry (at 40 km the dynamic pressure is several times Max-Q), and under the ground it hits:
  // either way it comes down on its first pass, so it is suborbital.
  const verdict = crashed ? "falls back" : run.perigee > 100 ? "orbit" : run.perigee > 80 ? "skims the air" : "suborbital";
  const tone = crashed ? "bad" : run.perigee > 100 ? "good" : "warn";
  const maxH = Math.max(150, ...run.path.map((p) => p.h)) * 1.05;

  return (
    <Figure
      title="A gravity turn, flown"
      caption={
        <>
          The vehicle climbs straight up for {T_KICK} s, then tips over by the <strong>pitch kick</strong> you set. After that its thrust follows the
          velocity and gravity alone bends the path (stage 1). With no kick it rises vertically until the upper stage has to do all the turning;
          with a few degrees it falls back to the sea. Find the range of kicks that ends at a safe perigee, and notice how a small change in the
          first seconds becomes a large change in the end state. (Non-rotating Earth, drag included, rough Falcon 9
          figures for a flight that recovers its booster.)
        </>
      }
      readouts={
        <>
          <Readout label="Stage 1 cutoff" value={mecoReached ? `${km(run.meco.h)} km · ${(run.meco.v / 1000).toFixed(2)} km/s` : "never: hits the ground"} tone={mecoReached ? "default" : "bad"} />
          <Readout label={<>Path angle at cutoff</>} value={mecoReached ? formatNumber(run.meco.gamma, ".0f") : "—"} unit={mecoReached ? "°" : undefined} />
          <Readout label={run.end.h <= 0 ? "At impact" : "End of burn"} value={`${km(run.end.h)} km · ${(run.end.v / 1000).toFixed(2)} km/s`} />
          <Readout label="Perigee" value={run.perigee > -100 ? formatNumber(run.perigee, ".0f") : "underground"} unit={run.perigee > -100 ? "km" : undefined} tone={tone} />
          <Readout label="Result" value={verdict} tone={tone} />
        </>
      }
      controls={
        <>
          <Slider label="Pitch kick at 10 s" value={kick} onChange={setKick} min={0} max={5} step={0.1} unit="°" format={(v) => v.toFixed(1)} />
          <Slider label="Payload" value={payload} onChange={setPayload} min={2} max={18} step={1} unit="t" />
        </>
      }
    >
      <Plot
        height={230}
        x={{ label: "Downrange distance (km)" }}
        y={{ label: "Altitude (km)", domain: [0, maxH] }}
        series={[
          { points: stage1, color: 1, label: "stage 1 (gravity turn)" },
          { points: stage2, color: 2, label: "stage 2 (levels off)" },
        ]}
        // MECO is named at the top of its line, as in the plot below: beside the marker the word would cover the path.
        lines={mecoReached ? [{ x: run.meco.x, color: C.muted, label: "MECO" }] : []}
        markers={mecoReached ? [{ x: run.meco.x, y: run.meco.h, color: C.muted }] : [{ x: run.end.x, y: 0, color: C.bad, label: "impact" }]}
      />
      <Plot
        height={160}
        x={{ label: "Time since liftoff (s)" }}
        y={{ label: "Flight-path angle (°)", domain: [-30, 90], ticks: 4 }}
        series={[{ points: angle, color: 3, label: "γ" }]}
        lines={[
          { y: 0, color: C.faint, dashed: true },
          // After a nearly vertical first stage the curve comes down on the right of the line, so the word goes on the left.
          ...(mecoReached ? [{ x: run.meco.t, color: C.muted, label: "MECO", labelAt: run.meco.gamma > 80 ? ("start" as const) : ("end" as const) }] : []),
        ]}
      />
      <div style={{ fontSize: 12, color: C.muted, marginTop: 4 }}>
        <M>{"\\gamma"}</M> is measured from the local horizontal: 90° is straight up, 0° is level.
      </div>
    </Figure>
  );
}
