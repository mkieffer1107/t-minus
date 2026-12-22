import { useEffect, useMemo, useState } from "react";
import { Button, C, Figure, M, Plot, Readout, Slider, Toggle, formatNumber, useLab } from "../lib";
import { correctedIgnition, F9, flyRule, formulaIgnition, G, START_1D } from "./_landing-model";
import { PlotGrid, PlotTitle } from "./_landing-ui";

/**
 * Stage 2 of "Stick the Landing": an ignition rule. Choose the altitude at which the
 * engine lights; it then burns at constant throttle until the vertical speed reaches zero.
 * The formula h = v²/(2(F/m − g)) assumes constant mass; switch on mass depletion to see
 * the vehicle stop high, and find the corrected altitude.
 */
export default function LandingByRule({ deplete: deplete0 = false }: { deplete?: boolean }) {
  const lab = useLab();
  const [throttle, setThrottle] = useState(1);
  const [deplete, setDeplete] = useState(deplete0);
  const [hIgn, setHIgn] = useState(1400);

  const formula = formulaIgnition(F9, throttle);
  const corrected = useMemo(() => correctedIgnition(F9, throttle, true), [throttle]);
  const run = useMemo(() => flyRule(F9, hIgn, throttle, deplete), [hIgn, throttle, deplete]);
  const soft = run.outcome === "soft";

  // the corrected altitude is revealed once the learner has found it (for that throttle)
  const [solvedAt, setSolvedAt] = useState<number[]>([]);
  const solved = solvedAt.includes(throttle);
  useEffect(() => {
    if (!(soft && deplete)) return;
    lab.report("landed-by-rule");
    setSolvedAt((s) => (s.includes(throttle) ? s : [...s, throttle]));
  }, [soft, deplete, lab, throttle]);

  const aNet = (throttle * F9.fMax) / F9.m0 - G;
  const zv = useMemo(() => run.t.map((t, i) => [t, run.z[i]!] as [number, number]), [run]);
  const vv = useMemo(() => run.t.map((t, i) => [t, run.v[i]!] as [number, number]), [run]);
  const phase = useMemo(() => run.z.map((z, i) => [-run.v[i]!, z] as [number, number]), [run]);
  // constant-deceleration parabola through the ground: v² = 2 a z  (here z on the y-axis)
  const parabola = useMemo(() => {
    if (aNet <= 0) return [];
    const pts: [number, number][] = [];
    for (let i = 0; i <= 60; i++) {
      const v = (i / 60) * 300;
      pts.push([v, (v * v) / (2 * aNet)]);
    }
    // one point above the plot, so that the curve runs out through its top edge
    return pts.filter((p) => p[1] <= START_1D.z * 1.12);
  }, [aNet]);
  // free fall from the start: v² = v₀² + 2 g (z₀ − z)
  const fall = useMemo(() => {
    const pts: [number, number][] = [];
    for (let i = 0; i <= 40; i++) {
      const z = START_1D.z * (1 - i / 40);
      pts.push([Math.sqrt(START_1D.v ** 2 + 2 * G * (START_1D.z - z)), z]);
    }
    return pts;
  }, []);

  const outcome =
    run.outcome === "soft"
      ? { text: `Landed, ${formatNumber(run.vTouch, ".1f")}\u00a0m/s`, tone: "good" as const }
      : run.outcome === "stopped-high"
        ? { text: `Stopped ${formatNumber(run.zStop, "int")}\u00a0m up, fell: ${formatNumber(run.vTouch, run.vTouch < 10 ? ".1f" : "int")}\u00a0m/s`, tone: "bad" as const }
        : run.outcome === "dry"
          ? { text: `Ran dry, hit at ${formatNumber(run.vTouch, run.vTouch < 10 ? ".1f" : "int")}\u00a0m/s`, tone: "bad" as const }
          : { text: `Hit at ${formatNumber(run.vTouch, run.vTouch < 10 ? ".1f" : "int")}\u00a0m/s`, tone: "bad" as const };

  // the altitude curve starts in the top left corner: a line that early carries its label at the bottom
  const early = Number.isFinite(run.tIgn) && hIgn > 2000;
  const nudge = (d: number) => setHIgn((h) => Math.min(START_1D.z, Math.max(300, Math.round(h + d))));

  return (
    <Figure
      title="Stage 2: land it by rule"
      caption={
        <>
          Set the ignition altitude; the engine burns at constant throttle until the booster stops. First use the formula with mass depletion
          off and check that it lands: in the phase plot the burn rides the dashed constant-deceleration parabola down to the origin. Then
          switch depletion on. The burning stage gets lighter, so it decelerates harder than the formula assumes; find the altitude that
          lands it now.
        </>
      }
      readouts={
        <>
          <Readout label={<>Formula <M>{"h_{\\text{ign}}"}</M></>} value={formula ?? "cannot stop"} unit={formula ? "m" : undefined} sig={4} tone="accent" />
          <Readout
            label="Corrected (with depletion)"
            value={!deplete ? "switch depletion on" : !corrected ? "cannot stop" : soft || solved ? corrected : "land it to see"}
            unit={deplete && corrected && (soft || solved) ? "m" : undefined}
            sig={4}
            tone={deplete && corrected && (soft || solved) ? "good" : "default"}
          />
          <Readout label="Outcome" value={outcome.text} tone={outcome.tone} />
          <Readout label="Burn / propellant" value={run.tBurn > 0 ? `${formatNumber(run.tBurn, ".1f")} s · ${formatNumber(run.prop / 1000, ".2f")} t` : "—"} />
        </>
      }
      controls={
        <>
          <Slider label={<>Ignition altitude <M>{"h_{\\text{ign}}"}</M></>} value={hIgn} onChange={(v) => setHIgn(Math.round(v))} min={300} max={START_1D.z} step={1} unit="m" format={(v) => formatNumber(v, "int")} />
          <div className="w-play" style={{ flexWrap: "wrap" }}>
            {[-10, -1, 1, 10].map((d) => (
              <Button key={d} variant="ghost" onClick={() => nudge(d)}>
                {d > 0 ? `+${d}` : `−${-d}`} m
              </Button>
            ))}
            <Button onClick={() => formula && setHIgn(formula)} disabled={!formula}>
              Use formula
            </Button>
          </div>
          <Slider label="Throttle" value={throttle * 100} onChange={(v) => setThrottle(v / 100)} min={40} max={100} step={5} unit="%" />
          <Toggle label="Mass depletion" checked={deplete} onChange={setDeplete} />
        </>
      }
    >
      <PlotGrid>
        <div>
          <PlotTitle>Altitude (m) vs time (s)</PlotTitle>
          <Plot
            height={200}
            series={[{ points: zv, color: 1 }]}
            x={{ label: "t (s)" }}
            y={{ domain: [0, START_1D.z] }}
            lines={Number.isFinite(run.tIgn) ? [{ x: run.tIgn, label: early ? undefined : "ignition", dashed: true }] : []}
            overlay={({ sx, plot }) =>
              early && (
                <text x={sx(run.tIgn) + 5} y={plot.y + plot.h - 8} className="w-plot-note" fill={C.faint}>
                  ignition
                </text>
              )
            }
          />
        </div>
        <div>
          <PlotTitle>Vertical velocity (m/s) vs time (s)</PlotTitle>
          <Plot
            height={200}
            series={[{ points: vv, color: 2 }]}
            x={{ label: "t (s)" }}
            y={{ domain: [-300, 20] }}
            lines={[{ y: 0 }, ...(Number.isFinite(run.tIgn) ? [{ x: run.tIgn, dashed: true }] : [])]}
          />
        </div>
      </PlotGrid>
      <PlotTitle>Phase plot: altitude vs downward speed (dot: ignition)</PlotTitle>
      <Plot
        height={240}
        series={[
          { points: fall, label: "free fall", color: 6, dashed: true },
          { points: parabola, label: "constant deceleration (F/m₀ − g)", color: 3, dashed: true },
          { points: phase, label: "this flight", color: 1, width: 2.4 },
        ]}
        x={{ label: "downward speed (m/s)", domain: [0, 300] }}
        y={{ label: "altitude (m)", domain: [0, START_1D.z] }}
        markers={Number.isFinite(run.tIgn) ? [{ x: -run.v[20]!, y: run.z[20]!, color: 1 }] : []}
      />
    </Figure>
  );
}

