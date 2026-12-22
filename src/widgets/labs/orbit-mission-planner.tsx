import { useEffect, useId, useMemo, useRef, useState, type CSSProperties } from "react";
import { Button, C, ControlRow, Figure, Label, M, MU_SUN, Plot, Readout, Segmented, Slider, Svg, Toggle, arcPath, formatNumber, pathFrom, useLab, usePlayback } from "../lib";
import {
  A_E, A_M, DAY, MARS_SOI, N_E, N_M, closestApproach, departureState, marsHohmann, phaseOnDay, windowScan,
} from "./_orbit-helio";
import { propagate } from "./_orbit-core";
import { starField } from "./_orbit-ui";

/**
 * Earth → Mars mission planner. Earth and Mars on circular, coplanar orbits;
 * pick a departure day (which sets the phase angle) and a prograde departure
 * v∞, launch, and watch the transfer fly. Reports "mars-arrival" when the
 * flown spacecraft passes within Mars's sphere of influence (≈ 577,000 km).
 */

const W = 640;
const H = 440;
const CX = W / 2;
const CY = H / 2;
const VIEW_AU = 1.72;
const K = (H / 2 - 12) / (VIEW_AU * A_E);
const DAY_MAX = 1200;
const TAU_MAX_DAYS = 600;
/** The first Hohmann window falls on this day. */
const WINDOW_DAY = 300;
const HOH = marsHohmann();
/** Mars's lead over Earth on day 0. */
const PHI0 = HOH.phase + (N_E - N_M) * WINDOW_DAY * DAY;
const STARS = starField(80, W, H, 5);
const DEG = 180 / Math.PI;
/** Close enough that a small mid-course correction could finish the job: highlighted as the window. */
const WINDOW_KM = 2e6;

const X = (x: number) => CX + x * K;
const Y = (y: number) => CY - y * K;
const rot = (p: readonly [number, number], a: number): [number, number] => [
  p[0] * Math.cos(a) - p[1] * Math.sin(a),
  p[0] * Math.sin(a) + p[1] * Math.cos(a),
];
const deg360 = (rad: number) => ((((rad * DEG) % 360) + 360) % 360);
/** Lettering that a line may run through: its outline in the page's color cuts the line first. */
const OVER_LINES: CSSProperties = { paintOrder: "stroke", stroke: C.surface, strokeWidth: 4, strokeLinejoin: "round" };
/** Height of a planet's name: outside its orbit, and clear of the lines of text at the top and bottom. */
const nameY = (y: number) => Math.min(H - 46, Math.max(34, y <= CY ? y - 10 : y + 13));

export default function OrbitMissionPlanner({ day: day0 = 0, vinf: vinf0 = 2, arrive = 577000 }: {
  /** Initial departure day (0–1200). */
  day?: number;
  /** Initial departure v∞, km/s. */
  vinf?: number;
  /** Success distance from Mars, km (default: its sphere of influence). */
  arrive?: number;
}) {
  const lab = useLab();
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const [day, setDay] = useState(Math.min(DAY_MAX, Math.max(0, day0)));
  const [vinf, setVinf] = useState(Math.min(6, Math.max(0, vinf0)));
  const [warp, setWarp] = useState(40);
  const [showWindow, setShowWindow] = useState(false);
  const [arrived, setArrived] = useState(false);
  const reported = useRef(false);
  const arriveM = Math.max(1e5, (Number.isFinite(arrive) ? arrive : MARS_SOI / 1000) * 1000);

  const phi = phaseOnDay(PHI0, day);
  const ca = useMemo(() => closestApproach(vinf * 1000, phi, TAU_MAX_DAYS * DAY), [vinf, phi]);
  const hit = ca.dist <= arriveM;
  /**
   * The nearest point is an end of the search: the launch itself (Mars only falls behind from there) or the last
   * day (still closing in). Either way there is no real "closest approach" to report.
   */
  const atEdge = !hit && (ca.tau < DAY || ca.tau >= (TAU_MAX_DAYS - 1) * DAY);
  const flightDays = atEdge ? TAU_MAX_DAYS : Math.min(TAU_MAX_DAYS, ca.tau / DAY + 90);
  const pb = usePlayback({ duration: flightDays, speed: warp });
  const tau = pb.t; // days flown
  const launched = pb.t > 0 || pb.playing;

  // Transfer path in the departure frame (shape depends only on v∞).
  const path = useMemo(() => {
    const s0 = departureState(vinf * 1000);
    const pts: [number, number][] = [];
    const n = 360;
    for (let i = 0; i <= n; i++) {
      const s = propagate(MU_SUN, s0, (i / n) * TAU_MAX_DAYS * DAY);
      pts.push([s.r[0], s.r[1]]);
    }
    return pts;
  }, [vinf]);

  const resetFlight = () => {
    pb.reset();
    setArrived(false);
  };

  useEffect(() => {
    if (!launched || arrived) return;
    if (hit && tau * DAY >= ca.tau) {
      setArrived(true);
      if (!reported.current) {
        reported.current = true;
        lab.report("mars-arrival");
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tau, launched, hit, ca.tau]);

  // Window strip: closest approach vs departure day at this v∞.
  const days = useMemo(() => Array.from({ length: DAY_MAX + 1 }, (_, i) => i), []);
  const scan = useMemo(() => (showWindow ? windowScan(vinf * 1000, PHI0, days, TAU_MAX_DAYS * DAY) : null), [showWindow, vinf, days]);
  const bands = useMemo(() => {
    if (!scan) return [];
    const out: { x0: number; x1: number; color: string }[] = [];
    let start: number | null = null;
    scan.forEach((d, i) => {
      const inside = d <= WINDOW_KM * 1000;
      if (inside && start === null) start = days[i]!;
      if ((!inside || i === scan.length - 1) && start !== null) {
        out.push({ x0: start - 0.5, x1: days[i]! + 0.5, color: C.good });
        start = null;
      }
    });
    return out;
  }, [scan, days]);

  // ── geometry at the displayed moment ──
  const lamE0 = N_E * day * DAY; // Earth's angle at departure
  const tNow = (day + (launched ? tau : 0)) * DAY;
  const earth = [A_E * Math.cos(N_E * tNow), A_E * Math.sin(N_E * tNow)] as const;
  const marsAng = PHI0 + N_M * tNow;
  const mars = [A_M * Math.cos(marsAng), A_M * Math.sin(marsAng)] as const;
  const pathAbs = path.map((p) => rot(p, lamE0));
  const pathPx = pathAbs.map(([x, y]) => [X(x), Y(y)] as [number, number]);
  const flownIdx = Math.round((Math.min(tau, TAU_MAX_DAYS) / TAU_MAX_DAYS) * (path.length - 1));
  const shipDep = launched ? propagate(MU_SUN, departureState(vinf * 1000), tau * DAY).r : ([A_E, 0] as const);
  const ship = rot(shipDep, lamE0);
  const caMarsAng = PHI0 + N_M * (day * DAY + ca.tau);
  const caMars = [A_M * Math.cos(caMarsAng), A_M * Math.sin(caMarsAng)] as const;
  const caShip = rot(propagate(MU_SUN, departureState(vinf * 1000), ca.tau).r, lamE0);
  const marsLeadDeg = deg360(phi);
  const lead = marsLeadDeg / DEG;
  const midLead = lamE0 + lead / 2; // where φ is written: beyond the middle of its arc, farther out when it stands beside it
  const phiR = 62 + 14 * Math.abs(Math.cos(midLead));
  const caKm = ca.dist / 1000;

  const fmtMkm = (km: number) => (km >= 1e6 ? `${formatNumber(km / 1e6, ".2f")} million km` : `${formatNumber(km, "int")} km`);
  const status = arrived
    ? { text: `✓ Arrived: passed ${fmtMkm(caKm)} from Mars after ${Math.round(ca.tau / DAY)} days`, color: C.good }
    : launched && !hit && tau * DAY >= (atEdge ? (TAU_MAX_DAYS - 1) * DAY : ca.tau)
      ? {
          text: atEdge
            ? `Missed: no pass near Mars within ${TAU_MAX_DAYS} days. Adjust the day or v∞.`
            : `Missed by ${fmtMkm(caKm)} on day ${Math.round(ca.tau / DAY)} of the transfer. Adjust the day or v∞.`,
          color: C.warn,
        }
      : launched
      ? { text: `In flight · day ${Math.round(tau)} of the transfer`, color: C.muted }
      : { text: "Choose a departure day and v∞, then launch", color: C.muted };

  return (
    <Figure
      title="Mission planner: Earth → Mars"
      caption={
        <>
          Sun-centered view, with Earth and Mars on circular, coplanar orbits and planetary gravity ignored (patched conics: it
          only matters inside each planet's sphere of influence). You leave Earth along its direction of motion with the{" "}
          <M>{"v_\\infty"}</M> you choose. Slide the departure day to change how far Mars leads Earth, then launch. Reaching Mars means
          passing within {fmtMkm(arriveM / 1000)} of it{Math.abs(arriveM - MARS_SOI) < 2e6 ? " (its sphere of influence)" : ""}.
          {scan && " The strip under the orbits shows, for every departure day, how close this v∞ gets you to Mars; green bands are within 2 million km, and the line marked “you” is your chosen day."}
        </>
      }
      readouts={
        <>
          <Readout label="Mars leads Earth by" value={`${formatNumber(marsLeadDeg, ".1f")}°`} />
          <Readout label="Closest approach" value={fmtMkm(caKm)} tone={hit ? "good" : "default"} />
          <Readout label="Time of flight" value={atEdge ? "—" : `${Math.round(ca.tau / DAY)} days`} />
          <Readout label={<>Arrival <M>{"v_\\infty"}</M></>} value={atEdge ? "—" : formatNumber(ca.vinfArr / 1000, ".2f")} unit={atEdge ? undefined : "km/s"} tone={hit ? "accent" : "default"} />
        </>
      }
      controls={
        <>
          <ControlRow>
            <Slider
              label="Departure day"
              value={day}
              onChange={(d) => { setDay(d); resetFlight(); }}
              min={0}
              max={DAY_MAX}
              step={0.5}
              format={(d) => `day ${formatNumber(d, Number.isInteger(d) ? undefined : ".1f")} · φ ${formatNumber(deg360(phaseOnDay(PHI0, d)), ".1f")}°`}
            />
            <Slider
              label={<>Departure <M>{"v_\\infty"}</M></>}
              value={vinf}
              onChange={(v) => { setVinf(v); resetFlight(); }}
              min={0}
              max={6}
              step={0.01}
              unit="km/s"
              format={(v) => formatNumber(v, ".2f")}
            />
          </ControlRow>
          <ControlRow>
            <Button
              variant="primary"
              onClick={() => {
                if (pb.playing) return pb.pause();
                // "Fly again" starts the clock from day 0: the last flight's arrival is not this one's.
                if (tau >= flightDays) setArrived(false);
                pb.play();
              }}
            >
              {pb.playing ? "❚❚ Pause" : launched ? (tau >= flightDays ? "▶ Fly again" : "▶ Resume") : "▶ Launch"}
            </Button>
            <Button variant="ghost" onClick={resetFlight} disabled={!launched}>↺ Back to the pad</Button>
            <Segmented
              label="Time warp"
              value={warp}
              onChange={setWarp}
              options={[10, 40, 120].map((w) => ({ value: w, label: `${w} days/s` }))}
            />
            <Toggle label="Show me the window" checked={showWindow} onChange={setShowWindow} />
          </ControlRow>
        </>
      }
    >
      <Svg width={W} height={H} label="Sun-centered view of Earth's and Mars's orbits with the spacecraft's transfer orbit">
        <defs>
          <clipPath id={`${uid}-clip`}>
            <rect x={0} y={0} width={W} height={H} />
          </clipPath>
        </defs>
        {STARS.map(([x, y, r, o], i) => (
          <circle key={i} cx={x} cy={y} r={r} fill={C.faint} opacity={o} />
        ))}
        {/* the Sun: a flat disc, as everything in the figures is */}
        <circle cx={CX} cy={CY} r={6} fill={C.warn} />
        <circle cx={CX} cy={CY} r={A_E * K} fill="none" stroke={C.s2} strokeWidth={1.2} opacity={0.6} />
        <circle cx={CX} cy={CY} r={A_M * K} fill="none" stroke={C.s6} strokeWidth={1.2} opacity={0.6} />
        <g clipPath={`url(#${uid}-clip)`}>
          {/* planned transfer, and the part already flown */}
          <path d={pathFrom(pathPx)} fill="none" stroke={C.accent} strokeWidth={1.2} strokeDasharray="4 5" opacity={0.55} />
          {launched && <path d={pathFrom(pathPx.slice(0, flownIdx + 1).concat([[X(ship[0]), Y(ship[1])]]))} fill="none" stroke={C.accent} strokeWidth={2.4} strokeLinecap="round" />}
        </g>
        {/* phase angle at departure */}
        {!launched && (
          <g>
            <line x1={CX} y1={CY} x2={X(earth[0])} y2={Y(earth[1])} stroke={C.grid} />
            <line x1={CX} y1={CY} x2={X(mars[0])} y2={Y(mars[1])} stroke={C.grid} />
            <path d={arcPath(CX, CY, 46, lamE0, lamE0 + lead)} fill="none" stroke={C.muted} strokeWidth={1.2} />
            <g style={OVER_LINES}>
              <Label x={CX + phiR * Math.cos(midLead)} y={CY - phiR * Math.sin(midLead)} size={11} color={C.muted} mono>
                {`φ ${formatNumber(marsLeadDeg, ".0f")}°`}
              </Label>
            </g>
          </g>
        )}
        {/* where Mars will be at closest approach */}
        {!arrived && !atEdge && (
          <g opacity={0.8}>
            <circle cx={X(caMars[0])} cy={Y(caMars[1])} r={5} fill="none" stroke={C.s6} strokeWidth={1.2} strokeDasharray="2 2" />
            <circle cx={X(caShip[0])} cy={Y(caShip[1])} r={2.5} fill={C.accent} opacity={0.7} />
            {/* While Mars itself goes by, its own name stands here. */}
            {Math.hypot(mars[0] - caMars[0], mars[1] - caMars[1]) * K > 32 && (
              <g style={OVER_LINES}>
                <Label x={X(caMars[0]) + (caMars[0] >= 0 ? 12 : -12)} y={nameY(Y(caMars[1]))} anchor={caMars[0] >= 0 ? "start" : "end"} size={10} color={C.faint}>
                  closest approach
                </Label>
              </g>
            )}
          </g>
        )}
        {/* planets and spacecraft */}
        <g style={OVER_LINES}>
          <Label x={X(earth[0]) + (earth[0] >= 0 ? 10 : -10)} y={nameY(Y(earth[1]))} anchor={earth[0] >= 0 ? "start" : "end"} size={11} color={C.s2}>Earth</Label>
          <Label x={X(mars[0]) + (mars[0] >= 0 ? 10 : -10)} y={nameY(Y(mars[1]))} anchor={mars[0] >= 0 ? "start" : "end"} size={11} color={C.s6}>Mars</Label>
        </g>
        <circle cx={X(earth[0])} cy={Y(earth[1])} r={5.5} fill={C.s2} />
        <circle cx={X(mars[0])} cy={Y(mars[1])} r={4.5} fill={C.s6} />
        {arrived && <circle cx={X(mars[0])} cy={Y(mars[1])} r={10} fill="none" stroke={C.good} strokeWidth={1.5} />}
        {launched && <circle cx={X(ship[0])} cy={Y(ship[1])} r={4} fill={C.accent} />}
        {/* HUD */}
        <g style={OVER_LINES}>
          <Label x={12} y={16} anchor="start" size={12} color={status.color}>{status.text}</Label>
          <Label x={12} y={H - 30} anchor="start" size={11} color={C.faint}>Ideal Hohmann, for comparison:</Label>
          <Label x={12} y={H - 14} anchor="start" size={11} mono color={C.faint}>
            {`v∞ ${formatNumber(HOH.vinfDep / 1000, ".2f")} km/s · ${Math.round(HOH.tof / DAY)} days · φ ${formatNumber(HOH.phase * DEG, ".1f")}° · arrival v∞ ${formatNumber(HOH.vinfArr / 1000, ".2f")} km/s`}
          </Label>
          <Label x={W - 12} y={16} anchor="end" size={11} mono color={C.faint}>{`day ${formatNumber(Math.round(day + (launched ? tau : 0)), "int")}`}</Label>
        </g>
      </Svg>
      {scan && (
        <Plot
          height={190}
          x={{ label: "Departure day", domain: [0, DAY_MAX] }}
          y={{ label: "Miss (million km)", log: true, domain: [0.05, 400] }}
          series={[{ points: days.map((d, i) => [d, Math.max(0.05, scan[i]! / 1e9)] as [number, number]), color: C.accent }]}
          lines={[
            { y: arriveM / 1e9, label: "arrival", labelAt: "start", color: C.good, dashed: true },
            { x: day, label: "you", color: C.muted },
          ]}
          bands={bands}
        />
      )}
    </Figure>
  );
}
