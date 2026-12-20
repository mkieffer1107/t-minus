import { useEffect, useMemo, useState } from "react";
import { Arrow, C, Figure, Label, M, Plot, PlayControls, Readout, Segmented, Slider, Svg, Toggle, formatNumber, usePlayback, useLab } from "../lib";
import { flyGuidance, H1, LAND_2D, landed2D, preset, START_PRESETS, type PresetId } from "./_landing-model";
import { Booster, PlotGrid, PlotTitle } from "./_landing-ui";

/**
 * Stage 3 of "Stick the Landing": polynomial (constant-jerk) guidance flown on the Hopper H-1
 * in 2-D. The law asks for an acceleration; the engine delivers what it can — 40–100 %
 * throttle, at most 30° from vertical. Segments where a limit bites are drawn in red.
 */
const W = 640;
const H = 340;

export default function LandingByGuidance({ tgo: tgo0 = 15 }: { tgo?: number }) {
  const lab = useLab();
  const [T, setT] = useState(Math.min(40, Math.max(8, tgo0)));
  const [pid, setPid] = useState<PresetId>("divert");
  const [showPlan, setShowPlan] = useState(true);
  const s0 = preset(pid);

  const run = useMemo(() => flyGuidance(H1, s0, T, true), [s0, T]);
  const plan = useMemo(() => flyGuidance(H1, s0, T, false), [s0, T]);
  const ok = landed2D(run);
  // The lab step asks for a t_go that lands from the Divert start; the other starts land at the opening
  // t_go of 15 s, so picking one of them would tick the step without any searching.
  const earned = ok && pid === "divert";
  useEffect(() => {
    if (earned) lab.report("landed-by-guidance");
  }, [earned, lab]);

  const pb = usePlayback({ duration: run.tEnd, speed: 2 });
  const tNow = pb.t > 0 ? pb.t : run.tEnd;
  const idx = run.t.findIndex((t) => t >= tNow - 1e-9);
  const iNow = idx < 0 ? run.t.length - 1 : idx;

  // scene scale: fit start and pad, keep aspect 1:1
  const span = Math.max(Math.abs(s0.x) + 60, s0.z * 1.15, ...plan.x.map((x) => Math.abs(x) + 30), ...run.x.map((x) => Math.abs(x) + 30));
  const sc = Math.min((W - 60) / (span * 1.3), (H - 50) / (Math.max(s0.z, ...run.z, ...plan.z) * 1.1 + 10));
  const X = (x: number) => W * 0.62 + x * sc;
  const Z = (z: number) => H - 26 - Math.max(-30, z) * sc;

  const segs = useMemo(() => {
    const out: { d: string; sat: boolean }[] = [];
    for (let i = 1; i < run.t.length; i++) {
      const sat = run.sat[i - 1]!;
      const d = `M${X(run.x[i - 1]!).toFixed(1)},${Z(run.z[i - 1]!).toFixed(1)}L${X(run.x[i]!).toFixed(1)},${Z(run.z[i]!).toFixed(1)}`;
      const last = out[out.length - 1];
      if (last && last.sat === sat) last.d += d.replace(/^M[^L]+/, "");
      else out.push({ d, sat });
    }
    return out;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [run, sc]);

  const planPath = plan.x.map((x, i) => `${i ? "L" : "M"}${X(x).toFixed(1)},${Z(plan.z[i]!).toFixed(1)}`).join("");
  const arrows = [];
  const every = Math.max(1, Math.round(run.t.length / 14));
  const fScale = 26 / H1.fMax;
  for (let i = 0; i < run.t.length - 1; i += every) {
    const x0 = X(run.x[i]!);
    const z0 = Z(run.z[i]!);
    arrows.push(<Arrow key={i} x1={x0} y1={z0} x2={x0 + run.fx[i]! * fScale} y2={z0 - run.fz[i]! * fScale} color={run.sat[i] ? C.bad : C.accent2} width={1.4} head={5} />);
  }

  const thrA = run.t.map((t, i) => [t, run.throttle[i]! * 100] as [number, number]);
  // what the law asked for along the flight actually flown (engine on), and what the engine gave
  const on = run.t.map((t) => t < T - 1e-9);
  const thrC = run.t.flatMap((t, i) => (on[i] ? [[t, Math.min(200, run.throttleCmd[i]! * 100)] as [number, number]] : []));
  const tilA = run.t.map((t, i) => [t, run.tilt[i]!] as [number, number]);
  const tilC = run.t.flatMap((t, i) => (on[i] ? [[t, Math.max(-90, Math.min(90, run.tiltCmd[i]!))] as [number, number]] : []));
  const planUnder = Math.min(...plan.z) < -0.5;
  const miss = Math.abs(run.xEnd);
  const spd = Math.hypot(run.vxEnd, run.vzEnd);
  const verdict = ok
    ? { text: `Landed ${formatNumber(miss, ".1f")} m off at ${formatNumber(spd, ".1f")} m/s`, tone: "good" as const }
    : run.touched
      ? { text: `Hit ${formatNumber(miss, "int")} m off at ${formatNumber(spd, ".1f")} m/s`, tone: "bad" as const }
      : { text: "Never reached the ground", tone: "bad" as const };
  const tiltNow = (run.tilt[iNow]! * Math.PI) / 180;

  return (
    <Figure
      title="Stage 3: land it by guidance"
      caption={
        <>
          The law <M>{"\\mathbf a = 6(\\mathbf r_t-\\mathbf r)/t_{go}^2-(4\\mathbf v+2\\mathbf v_t)/t_{go}-\\mathbf g"}</M> is recomputed every
          step from the real state. The dashed path is what it would fly with no engine limits; in the plots the dashed line is what it asks for
          along the real flight. Red segments and arrows mark where the test rocket's 40–100 % throttle or 30° tilt limit clips the command. Shorten <M>{"t_{go}"}</M> until it fails; from the Late divert start, lengthen it until the plan dives below the ground, and find
          the window in between. Landing: within {LAND_2D.miss} m at under {LAND_2D.speed} m/s.
        </>
      }
      readouts={
        <>
          <Readout label="Outcome" value={verdict.text} tone={verdict.tone} />
          <Readout label="Propellant (limits on)" value={run.prop} unit="kg" sig={3} tone="accent" />
          <Readout label="Plan without limits" value={planUnder ? "goes underground" : plan.prop} unit={planUnder ? undefined : "kg"} sig={3} tone={planUnder ? "warn" : "default"} />
          <Readout label="Time saturated" value={`${Math.round(run.satFrac * 100)} %`} tone={run.satFrac > 0.3 ? "warn" : "default"} />
        </>
      }
      controls={
        <>
          <Slider label={<M>{"t_{go}"}</M>} value={T} onChange={setT} min={8} max={40} step={0.5} unit="s" />
          <Segmented label="Start" value={pid} onChange={(v) => setPid(v)} options={START_PRESETS.map((p) => ({ value: p.id, label: p.label }))} />
          <Toggle label="Show unconstrained plan" checked={showPlan} onChange={setShowPlan} />
          <PlayControls playback={pb} label="Replay" />
        </>
      }
    >
      <Svg width={W} height={H} label="Side view of the divert: trajectory, thrust arrows and landing pad">
        <rect x={0} y={Z(0)} width={W} height={H - Z(0)} fill={C.surface2} />
        <line x1={0} y1={Z(0)} x2={W} y2={Z(0)} stroke={C.muted} />
        <rect x={X(-LAND_2D.miss) - 4} y={Z(0) - 2} width={X(LAND_2D.miss) - X(-LAND_2D.miss) + 8} height={4} fill={C.accent2} />
        <Label x={X(0)} y={Z(0) + 13} size={11}>
          pad
        </Label>
        {showPlan && <path d={planPath} fill="none" stroke={C.faint} strokeDasharray="5 4" strokeWidth={1.4} />}
        {segs.map((s, i) => (
          <path key={i} d={s.d} fill="none" stroke={s.sat ? C.bad : C.good} strokeWidth={2.2} />
        ))}
        {arrows}
        {!ok && run.touched && (
          <g stroke={C.bad} strokeWidth={2}>
            <line x1={X(run.xEnd) - 6} y1={Z(0) - 6} x2={X(run.xEnd) + 6} y2={Z(0) + 6} />
            <line x1={X(run.xEnd) - 6} y1={Z(0) + 6} x2={X(run.xEnd) + 6} y2={Z(0) - 6} />
          </g>
        )}
        <Booster x={X(run.x[iNow]!)} y={Z(run.z[iNow]!)} h={22} tilt={tiltNow} flame={run.throttle[iNow]! * 0.8} />
        <Label x={12} y={16} anchor="start" size={11}>
          {`Test rocket · start ${formatNumber(Math.abs(s0.x), "int")} m off, ${formatNumber(s0.z, "int")} m up · t = ${formatNumber(run.t[iNow]!, ".1f")} s`}
        </Label>
      </Svg>
      <PlotGrid>
        <div>
          <PlotTitle>Throttle (%): what the law asks, and what the engine gives</PlotTitle>
          <Plot
            height={180}
            series={[
              { points: thrC, label: "law asks", color: C.muted, dashed: true },
              { points: thrA, label: "achieved", color: 1 },
            ]}
            x={{ label: "t (s)" }}
            y={{ domain: [0, Math.max(110, Math.min(200, Math.max(...thrC.map((p) => p[1])) + 10))] }}
            bands={[{ y0: 40, y1: 100, color: 3 }]}
          />
        </div>
        <div>
          <PlotTitle>Tilt from vertical (°)</PlotTitle>
          <Plot
            height={180}
            series={[
              { points: tilC, label: "law asks", color: C.muted, dashed: true },
              { points: tilA, label: "achieved", color: 2 },
            ]}
            x={{ label: "t (s)" }}
            y={{ domain: [-60, 60] }}
            bands={[{ y0: -30, y1: 30, color: 3 }]}
          />
        </div>
      </PlotGrid>
    </Figure>
  );
}
