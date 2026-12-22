import { useEffect, useId, useMemo, useRef, useState, type CSSProperties } from "react";
import {
  Arrow, Button, C, ControlRow, DEG, Figure, Label, M, Readout, Segmented, Slider, StepButton, Svg, Toggle,
  formatNumber, hohmann, pathFrom, useAnimationFrame, useLab,
} from "../lib";
import { applyBurn, burnVector, conicPath, elements, fmtDuration, fmtInt, lvlh, radius, speed, type BurnDir } from "./_orbit-core";
import {
  MU, RE, R_SOI, Z_LEO, Z_REENTRY, advance, burnNow, newSim, scheduleBurn, setIntegrator, shipState, targetState,
  type Integrator, type Sim,
} from "./_orbit-sim";
import { fmtDv, fmtKm, niceCeil, roundDv, starField, useVisible } from "./_orbit-ui";

/**
 * Orbit sandbox: a live two-body propagator around a to-scale Earth.
 * Impulsive burns (now / next periapsis / next apoapsis), time warp, the
 * osculating orbit and its numbers, and two missions:
 *   A · Hohmann by hand → reports "hohmann-done" and "hohmann-efficient"
 *   B · Rendezvous with a target in the same orbit → reports "rendezvous-done"
 * Any mission also reports "apoapsis-raised" for a prograde burn that lifts the
 * far side of the 400 km orbit to 1,000 km or more.
 */

type Mission = "free" | "hohmann" | "rendezvous";

const W = 640;
const H = 400;
const CX = W / 2;
const CY = H / 2 + 6;
const RPX = 172;
const IW = 640;
const IH = 190;

const TARGETS = [1000, 5000, 20200, 35786] as const;
const LEADS = [3, 10, -5] as const;
const WARPS = [0, 30, 300, 3000] as const;
const DIRS: { value: BurnDir; label: string }[] = [
  { value: "prograde", label: "Prograde" },
  { value: "retrograde", label: "Retrograde" },
  { value: "radial-out", label: "Radial out" },
  { value: "radial-in", label: "Radial in" },
];

// Δv slider: 0–4000 ticks, log-mapped onto 0.1–3,000 m/s.
const DV_MIN = 0.1;
const DV_MAX = 3000;
const TICKS = 4000;
const dvFromTick = (u: number) => roundDv(DV_MIN * Math.pow(DV_MAX / DV_MIN, u / TICKS));
const tickFromDv = (dv: number) => Math.round((TICKS * Math.log(dv / DV_MIN)) / Math.log(DV_MAX / DV_MIN));
/** One unit of the shown precision (0.01, 0.1 or 1 m/s), for the fine-tune buttons. */
const dvUnit = (dv: number, up: boolean) => (up ? (dv < 10 ? 0.01 : dv < 100 ? 0.1 : 1) : dv <= 10 ? 0.01 : dv <= 100 ? 0.1 : 1);
const nudgeDv = (dv: number, up: boolean) =>
  Math.min(DV_MAX, Math.max(DV_MIN, roundDv(dv + (up ? 1 : -1) * dvUnit(dv, up))));

const STARS = starField(70, W, H, 11);

/** Lettering that a line may run through: its outline in the page's color cuts the line first. */
const OVER_LINES: CSSProperties = { paintOrder: "stroke", stroke: C.surface, strokeWidth: 4, strokeLinejoin: "round" };

function makeSim(mission: Mission, leadDeg: number, integ: Integrator): Sim {
  if (mission === "rendezvous") return newSim(Z_LEO, leadDeg * DEG);
  return newSim(Z_LEO, null, mission === "free" ? integ : "kepler");
}

/** Radius (m) the view should span for this flight. */
function viewTarget(sim: Sim, mission: Mission, rT: number): number {
  const s = shipState(sim);
  const el = elements(MU, s);
  const r = radius(s);
  let R = el.bound && el.ra < R_SOI ? el.ra : r * 1.4;
  R = Math.max(R, r, RE * 1.12);
  if (mission === "hohmann") R = Math.max(R, rT);
  return R * 1.06;
}

interface Done {
  apo: boolean;
  hoh: boolean;
  eff: boolean;
  rv: boolean;
  dvAtDone: number;
}
const NONE: Done = { apo: false, hoh: false, eff: false, rv: false, dvAtDone: 0 };

export default function OrbitSandbox({
  mission: mission0 = "free",
  target = 35786,
  lead = 3,
  rvRange = 2,
  rvSpeed = 2,
}: {
  /** Starting mission: "free", "hohmann" or "rendezvous". */
  mission?: string;
  /** Mission A target altitude, km. */
  target?: number;
  /** Mission B: how far the target leads you, degrees (negative = behind). */
  lead?: number;
  /** Mission B success: range, km. */
  rvRange?: number;
  /** Mission B success: relative speed, m/s. */
  rvSpeed?: number;
}) {
  const lab = useLab();
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const [mission, setMission] = useState<Mission>(mission0 === "hohmann" || mission0 === "rendezvous" ? mission0 : "free");
  const [zT, setZT] = useState<number>(TARGETS.includes(target as (typeof TARGETS)[number]) ? target : 35786);
  const [leadDeg, setLeadDeg] = useState<number>(LEADS.includes(lead as (typeof LEADS)[number]) ? lead : 3);
  const [integ, setInteg] = useState<Integrator>("kepler");
  const [sim, setSim] = useState<Sim>(() => makeSim(mission, leadDeg, integ));
  const [dir, setDir] = useState<BurnDir>("prograde");
  const [dv, setDv] = useState(100);
  const [warp, setWarp] = useState<number>(300);
  const [preview, setPreview] = useState(false);
  const [done, setDone] = useState<Done>(NONE);
  const rT = RE + zT * 1000;
  const tolA = 0.01 * rT;
  const ideal = useMemo(() => hohmann(MU, RE + Z_LEO, rT), [rT]);
  const [view, setView] = useState(() => viewTarget(sim, mission, rT));
  const [wrapRef, visible] = useVisible<HTMLDivElement>();
  const reported = useRef(new Set<string>());

  const vt = viewTarget(sim, mission, rT);
  const flying = sim.status === "flying";
  const easing = Math.abs(view / vt - 1) > 0.002;
  const simRef = useRef(sim);
  simRef.current = sim;
  const vtRef = useRef(vt);
  vtRef.current = vt;

  useAnimationFrame((dt) => {
    if (warp > 0 && simRef.current.status === "flying") setSim((s) => advance(s, dt * warp));
    setView((v) => {
      const target = vtRef.current;
      const k = 1 - Math.exp(-dt * 4);
      const next = v + (target - v) * k;
      return Math.abs(next / target - 1) < 0.002 ? target : next;
    });
  }, visible && ((warp > 0 && flying) || easing));

  const reset = (m: Mission = mission, ld = leadDeg, ig = integ) => {
    const s = makeSim(m, ld, ig);
    setSim(s);
    setDone(NONE);
    setView(viewTarget(s, m, rT));
  };

  // ── current state and orbit ──
  const s = shipState(sim);
  const el = elements(MU, s);
  const tgt = targetState(sim);
  const rel = tgt ? lvlh(tgt, s) : null;
  const zp = el.rp - RE;
  const za = el.ra - RE;

  // ── achievements ──
  useEffect(() => {
    if (sim.status !== "flying") return;
    const next: Done = { ...done };
    if (!done.apo && el.bound && Math.abs(zp - Z_LEO) < 15e3 && za >= 999.5e3) next.apo = true; // "1,000 km" as displayed
    if (mission === "hohmann" && !done.hoh && el.bound && Math.abs(el.rp - rT) <= tolA && Math.abs(el.ra - rT) <= tolA) {
      next.hoh = true;
      next.dvAtDone = sim.dvUsed;
      next.eff = sim.dvUsed <= 1.05 * ideal.total;
    }
    if (mission === "rendezvous" && !done.rv && rel && rel.range <= rvRange * 1000 && rel.speed <= rvSpeed) next.rv = true;
    const keys: [boolean, string][] = [
      [next.apo, "apoapsis-raised"], [next.hoh, "hohmann-done"], [next.eff, "hohmann-efficient"], [next.rv, "rendezvous-done"],
    ];
    for (const [ok, key] of keys) {
      if (ok && !reported.current.has(key)) {
        reported.current.add(key);
        lab.report(key);
      }
    }
    if (next.apo !== done.apo || next.hoh !== done.hoh || next.rv !== done.rv) setDone(next);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sim, mission, rT]);

  // ── drawing ──
  const k = RPX / view;
  const X = (x: number) => CX + x * k;
  const Y = (y: number) => CY - y * k;
  const rClip = view * 2.2;
  const orbitPx = useMemo(() => conicPath(el, rClip).map(([x, y]) => [X(x), Y(y)] as [number, number]),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [el.p, el.e, el.argp, k, rClip]);
  const previewPx = useMemo(() => {
    if (!preview || !flying) return null;
    const e2 = elements(MU, applyBurn(s, dir, dv));
    const pts = conicPath(e2, rClip).map(([x, y]) => [X(x), Y(y)] as [number, number]);
    return { pts, closed: e2.bound && e2.ra < rClip };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [preview, flying, s.r[0], s.r[1], s.v[0], s.v[1], dir, dv, k, rClip]);
  const trailPx = sim.trail.map(([x, y]) => [X(x), Y(y)] as [number, number]);
  const ux = Math.cos(el.argp);
  const uy = Math.sin(el.argp);
  const hasApsides = el.e > 1e-4;
  const pe = { x: X(el.rp * ux), y: Y(el.rp * uy) };
  const ap = Number.isFinite(el.ra) && el.ra < rClip ? { x: X(-el.ra * ux), y: Y(-el.ra * uy) } : null;
  const ship = { x: X(s.r[0]), y: Y(s.r[1]) };
  const bv = burnVector(s, dir, 1);
  const vh = burnVector(s, "prograde", 1);
  const pend = sim.pending;
  const pendPt = pend ? (pend.where === "peri" ? pe : ap) : null;
  const tPeriOk = flying && scheduleBurn(sim, dir, Math.max(dv, 0.01), "peri") !== null;
  const tApoOk = flying && scheduleBurn(sim, dir, Math.max(dv, 0.01), "apo") !== null;
  const labelAt = (p: { x: number; y: number }, text: string, key: string, color: string) => {
    // Put the label just outside the marker, on the side away from Earth, anchored so it never covers the marker.
    const dx = p.x - CX;
    const dy = p.y - CY;
    const d = Math.hypot(dx, dy) || 1;
    const ux0 = dx / d;
    const uy0 = dy / d;
    const side = Math.abs(ux0) > 0.35;
    const anchor = !side ? "middle" : ux0 > 0 ? "start" : "end";
    const tw = text.length * 6.8;
    let lx = p.x + ux0 * 12;
    let ly = p.y + uy0 * (side ? 12 : 16);
    // At the top and bottom there is no room between the orbit and the lines of text: write it inside the orbit.
    if (!side && (ly < 48 || ly > H - 44)) ly = p.y - uy0 * 26;
    // keep it on the canvas and clear of the HUD lines (top 44 px, bottom 40 px)
    if (anchor === "start") lx = Math.min(lx, W - 8 - tw);
    else if (anchor === "end") lx = Math.max(lx, 8 + tw);
    else lx = Math.min(W - 8 - tw / 2, Math.max(8 + tw / 2, lx));
    ly = Math.min(H - 44, Math.max(48, ly));
    const onEarth = Math.hypot(lx - CX, ly - CY) < RE * k - 8; // no lines there, and an outline in the page's color would show
    return (
      <g key={key}>
        <circle cx={p.x} cy={p.y} r={3.5} fill={C.bg} stroke={color} strokeWidth={1.6} />
        <g style={onEarth ? undefined : OVER_LINES}>
          <Label x={lx} y={ly} anchor={anchor} size={11} color={color} mono>{text}</Label>
        </g>
      </g>
    );
  };

  // ── text ──
  const drift = Math.abs(el.energy - sim.energy0) / Math.abs(sim.energy0);
  const integName = sim.integrator === "kepler" ? "Kepler (exact)" : sim.integrator === "rk4" ? "RK4, 20 s steps" : "Euler, 20 s steps";
  let status: { text: string; color: string };
  if (sim.status === "reentry") status = { text: "Reentered the atmosphere. Reset to try again.", color: C.bad };
  else if (sim.status === "escaped") status = { text: "Escaped Earth's sphere of influence. Reset to try again.", color: C.warn };
  else if (mission === "hohmann") {
    status = done.hoh
      ? {
          text: `✓ Circular at ${fmtInt(zT)} km. Your Δv ${fmtDv(done.dvAtDone)} m/s vs ideal ${fmtDv(ideal.total)} m/s (${
            Math.abs(done.dvAtDone / ideal.total - 1) < 0.0005
              ? "a match"
              : `${done.dvAtDone >= ideal.total ? "+" : "−"}${formatNumber(Math.abs(done.dvAtDone / ideal.total - 1) * 100, ".1f")}%`
          })`,
          color: done.eff ? C.good : C.warn,
        }
      : { text: `Mission A · reach a circular orbit at ${fmtInt(zT)} km (both apsides within ±${fmtInt(tolA / 1000)} km)`, color: C.muted };
  } else if (mission === "rendezvous") {
    status = done.rv
      ? { text: `✓ Rendezvous: within ${rvRange} km, under ${rvSpeed} m/s. Δv spent ${fmtDv(sim.dvUsed)} m/s`, color: C.good }
      : { text: `Mission B · close to within ${rvRange} km of the target, under ${rvSpeed} m/s relative`, color: C.muted };
  } else status = { text: `Free flight · ${integName}`, color: C.muted };

  const pendText = pend ? `planned: ${fmtDv(pend.dv)} m/s ${pend.dir.replace("-", " ")} at ${pend.where === "peri" ? "periapsis" : "apoapsis"}, in ${fmtDuration(pend.at - sim.t)}` : null;

  const caption =
    mission === "hohmann" ? (
      <>
        You start in a 400 km circular orbit; the dashed circle is the target. Work out the two Hohmann burns, make the first one
        now and plan the second for apoapsis. Small correction burns are allowed; they all count toward your Δv.
      </>
    ) : mission === "rendezvous" ? (
      <>
        The hollow marker is the target, in your own orbit. The strip under the main view shows you as seen from the target:
        along-track horizontally, up vertically. To catch up with something ahead of you, slow down, then watch the loops.
      </>
    ) : (
      <>
        Choose a direction and a <M>{"\\Delta v"}</M>, then burn now or at the next periapsis or apoapsis. The solid curve is
        the orbit you are on (with the exact Kepler propagator it changes only when you burn); the faint trail is where you have
        been. Earth and orbit are to scale. Try the Euler propagator and watch the energy.
      </>
    );

  // ── rendezvous inset ──
  let inset = null;
  if (mission === "rendezvous" && rel) {
    // Scale to the last ~third of a lap, so the strip zooms in (in 1-2-5 steps) as you close in.
    const recent = sim.rel.slice(-60);
    let ext = Math.max(Math.abs(rel.y), (Math.abs(rel.x) * IW) / IH, 200);
    for (const [a, b] of recent) ext = Math.max(ext, Math.abs(a), (Math.abs(b) * IW) / IH);
    const half = niceCeil(ext * 1.15);
    const kk = (IW / 2 - 14) / half;
    const IX = (a: number) => IW / 2 + a * kk;
    const IY = (b: number) => IH / 2 - b * kk;
    const bar = niceCeil(half / 4) / 2;
    const relPx = sim.rel.map(([a, b]) => [IX(a), IY(b)] as [number, number]);
    inset = (
      <Svg width={IW} height={IH} label="The chaser's path relative to the target, in the target's local frame" style={{ marginTop: 8 }}>
        <defs>
          <clipPath id={`${uid}-clip`}>
            <rect x={0} y={0} width={IW} height={IH} />
          </clipPath>
        </defs>
        <rect x={0.5} y={0.5} width={IW - 1} height={IH - 1} rx={6} fill={C.surface2} opacity={0.5} stroke={C.grid} />
        <line x1={0} y1={IH / 2} x2={IW} y2={IH / 2} stroke={C.grid} />
        <line x1={IW / 2} y1={0} x2={IW / 2} y2={IH} stroke={C.grid} />
        <g clipPath={`url(#${uid}-clip)`}>
          <path d={pathFrom(relPx)} fill="none" stroke={C.accent} strokeWidth={1.6} opacity={0.75} strokeLinejoin="round" />
          <circle cx={IX(rel.y)} cy={IY(rel.x)} r={4.5} fill={C.accent} />
        </g>
        <rect x={IW / 2 - 5} y={IH / 2 - 5} width={10} height={10} fill={C.bg} stroke={C.s3} strokeWidth={1.8} transform={`rotate(45 ${IW / 2} ${IH / 2})`} />
        <g style={OVER_LINES}>
          <Label x={IW - 10} y={IH / 2 - 10} anchor="end" size={11} color={C.faint}>V-bar · direction of flight →</Label>
          <Label x={IW / 2 + 8} y={12} anchor="start" size={11} color={C.faint}>R-bar · up (away from Earth)</Label>
          <Label x={10} y={14} anchor="start" size={11} color={C.muted}>Seen from the target</Label>
          <Label x={10} y={IH - 14} anchor="start" size={11} color={C.muted} mono>
            {`range ${fmtKm(rel.range)} · relative speed ${rel.speed < 100 ? formatNumber(rel.speed, ".2f") : fmtInt(rel.speed)} m/s`}
          </Label>
        </g>
        <line x1={IW - 14 - bar * kk} y1={IH - 14} x2={IW - 14} y2={IH - 14} stroke={C.muted} strokeWidth={1.5} />
        <Label x={IW - 14 - (bar * kk) / 2} y={IH - 26} size={10} color={C.muted} mono>{bar >= 1000 ? `${formatNumber(bar / 1000)} km` : `${formatNumber(bar)} m`}</Label>
      </Svg>
    );
  }

  const zpTone = zp < 150e3 ? "bad" : "default";
  const energyText = formatNumber(el.energy / 1e6, ".4f");

  return (
    <Figure
      title="Orbit sandbox"
      caption={caption}
      readouts={
        <>
          <Readout label={<>Periapsis <M>{"z_p"}</M></>} value={fmtKm(zp)} tone={zpTone} />
          <Readout label={<>Apoapsis <M>{"z_a"}</M></>} value={Number.isFinite(za) ? fmtKm(za) : "escape"} />
          <Readout label="Period" value={fmtDuration(el.period)} />
          <Readout label="Speed" value={formatNumber(speed(s) / 1000, ".3f")} unit="km/s" />
          <Readout label={<>Energy <M>{"\\varepsilon"}</M></>} value={energyText} unit="MJ/kg" />
          <Readout label="Δv used" value={fmtDv(sim.dvUsed)} unit="m/s" tone="accent" />
          {mission === "hohmann" && <Readout label="Ideal Hohmann" value={fmtDv(ideal.total)} unit="m/s" tone={done.hoh ? (done.eff ? "good" : "warn") : "default"} />}
        </>
      }
      controls={
        <>
          <ControlRow>
            <Segmented
              label="Mission"
              value={mission}
              onChange={(m) => {
                setMission(m);
                reset(m);
              }}
              options={[
                { value: "free" as Mission, label: "Free flight" },
                { value: "hohmann" as Mission, label: "A · Hohmann" },
                { value: "rendezvous" as Mission, label: "B · Rendezvous" },
              ]}
            />
            {mission === "hohmann" && (
              <Segmented
                label="Target altitude"
                value={zT}
                onChange={(z) => {
                  setZT(z);
                  const s2 = makeSim("hohmann", leadDeg, integ);
                  setSim(s2);
                  setDone(NONE);
                }}
                options={TARGETS.map((z) => ({ value: z as number, label: `${fmtInt(z)} km` }))}
              />
            )}
            {mission === "rendezvous" && (
              <Segmented
                label="Target starts"
                value={leadDeg}
                onChange={(d) => {
                  setLeadDeg(d);
                  reset("rendezvous", d);
                }}
                options={LEADS.map((d) => ({ value: d as number, label: d > 0 ? `${d}° ahead` : `${-d}° behind` }))}
              />
            )}
            {mission === "free" && (
              <Segmented
                label="Propagator"
                value={integ}
                onChange={(v) => {
                  setInteg(v);
                  setSim((s0) => setIntegrator(s0, v));
                }}
                options={[
                  { value: "kepler" as Integrator, label: "Kepler" },
                  { value: "rk4" as Integrator, label: "RK4" },
                  { value: "euler" as Integrator, label: "Euler" },
                ]}
              />
            )}
          </ControlRow>
          <ControlRow>
            <Segmented label="Burn direction" value={dir} onChange={setDir} options={DIRS} />
            <Toggle label="Preview burn" checked={preview} onChange={setPreview} />
          </ControlRow>
          <ControlRow>
            <Slider label="Δv" value={tickFromDv(dv)} onChange={(u) => setDv(dvFromTick(Math.round(u)))} min={0} max={TICKS} step={1} format={() => fmtDv(dv)} unit="m/s" />
            <StepButton title="Fine-tune: one step smaller. Hold to keep going." onStep={() => setDv((d) => nudgeDv(d, false))}>−</StepButton>
            <StepButton title="Fine-tune: one step larger. Hold to keep going." onStep={() => setDv((d) => nudgeDv(d, true))}>+</StepButton>
          </ControlRow>
          <ControlRow>
            <Button variant="primary" disabled={!flying} onClick={() => setSim((s0) => burnNow(s0, dir, dv))}>Burn now</Button>
            <Button disabled={!tPeriOk} title={tPeriOk ? undefined : "No periapsis ahead (circular or escaping orbit)"} onClick={() => setSim((s0) => scheduleBurn(s0, dir, dv, "peri") ?? s0)}>
              At periapsis
            </Button>
            <Button disabled={!tApoOk} title={tApoOk ? undefined : "No apoapsis (circular or escaping orbit)"} onClick={() => setSim((s0) => scheduleBurn(s0, dir, dv, "apo") ?? s0)}>
              At apoapsis
            </Button>
            {pend && <Button variant="ghost" onClick={() => setSim((s0) => ({ ...s0, pending: null }))}>Cancel planned burn</Button>}
          </ControlRow>
          <ControlRow>
            <Segmented
              label="Time warp"
              value={warp}
              onChange={setWarp}
              options={WARPS.map((w) => ({ value: w as number, label: w === 0 ? "❚❚ Pause" : `${fmtInt(w)}×` }))}
            />
            <Button variant="ghost" onClick={() => reset()}>↺ Reset</Button>
          </ControlRow>
        </>
      }
    >
      <div ref={wrapRef}>
        <Svg width={W} height={H} label="Spacecraft orbiting a to-scale Earth, with its current orbit, periapsis and apoapsis">
          <defs>
            <clipPath id={`${uid}-view`}>
              <rect x={0} y={0} width={W} height={H} />
            </clipPath>
          </defs>
          <g clipPath={`url(#${uid}-view)`}>
          {STARS.map(([x, y, r, o], i) => (
            <circle key={i} cx={x} cy={y} r={r} fill={C.faint} opacity={o} />
          ))}
          {/* Earth, to scale, with a hairline at the re-entry altitude */}
          <circle cx={CX} cy={CY} r={Math.max(RE * k, 3)} fill={C.s2} fillOpacity={0.16} stroke={C.s2} strokeWidth={1} strokeOpacity={0.7} />
          <circle cx={CX} cy={CY} r={(RE + Z_REENTRY) * k} fill="none" stroke={C.s2} strokeWidth={0.6} strokeOpacity={0.35} strokeDasharray="2 3" />
          {/* mission A target orbit */}
          {mission === "hohmann" && (
            <circle cx={CX} cy={CY} r={rT * k} fill="none" stroke={done.hoh ? C.good : C.s3} strokeWidth={1.4} strokeDasharray="6 5" opacity={0.85} />
          )}
          {/* trail, orbit, preview */}
          <path d={pathFrom(trailPx)} fill="none" stroke={C.accent} strokeWidth={2.5} opacity={0.3} strokeLinecap="round" strokeLinejoin="round" />
          <path d={pathFrom(orbitPx, el.bound && el.ra < rClip)} fill="none" stroke={C.accent} strokeWidth={1.7} opacity={0.9} />
          {previewPx && <path d={pathFrom(previewPx.pts, previewPx.closed)} fill="none" stroke={C.muted} strokeWidth={1.2} strokeDasharray="4 4" />}
          {/* apsides */}
          {hasApsides && labelAt(pe, `Pe ${fmtKm(zp)}`, "pe", C.s4)}
          {hasApsides && ap && labelAt(ap, `Ap ${fmtKm(za)}`, "ap", C.s4)}
          {/* planned burn */}
          {pend && pendPt && (
            <rect x={pendPt.x - 6} y={pendPt.y - 6} width={12} height={12} fill="none" stroke={C.warn} strokeWidth={1.8} transform={`rotate(45 ${pendPt.x} ${pendPt.y})`} />
          )}
          {/* target */}
          {tgt && (
            <g>
              <circle cx={X(tgt.r[0])} cy={Y(tgt.r[1])} r={6} fill={C.bg} stroke={C.s3} strokeWidth={2} />
              {(() => {
                // "target" tag, inside the orbit: outside it stand the names of the apsides and the lines of text
                const tr = Math.hypot(tgt.r[0], tgt.r[1]) || 1;
                const ox = tgt.r[0] / tr;
                const oy = tgt.r[1] / tr;
                const tx = X(tgt.r[0]) - ox * 18;
                const ty = Y(tgt.r[1]) + oy * 18;
                return <Label x={tx} y={ty} anchor={ox > 0.35 ? "end" : ox < -0.35 ? "start" : "middle"} size={11} color={C.s3}>target</Label>;
              })()}
            </g>
          )}
          {/* ship, velocity tick and burn direction */}
          {flying && (
            <>
              <line x1={ship.x} y1={ship.y} x2={ship.x + vh[0] * 14} y2={ship.y - vh[1] * 14} stroke={C.accent} strokeWidth={1.5} opacity={0.6} />
              <Arrow x1={ship.x} y1={ship.y} x2={ship.x + bv[0] * 30} y2={ship.y - bv[1] * 30} color={C.warn} width={1.8} head={7} opacity={0.9} />
            </>
          )}
          <circle cx={ship.x} cy={ship.y} r={5} fill={flying ? C.accent : C.bad} />
          </g>
          {/* HUD */}
          <g style={OVER_LINES}>
            <Label x={12} y={16} anchor="start" size={12} color={status.color}>{status.text}</Label>
            {pendText && <Label x={12} y={34} anchor="start" size={11} color={C.warn}>{pendText}</Label>}
            <Label x={W - 12} y={H - 30} anchor="end" size={11} mono color={C.faint}>
              {`h = ${fmtInt(el.h / 1e6)} km²/s`}
            </Label>
            <Label x={W - 12} y={H - 14} anchor="end" size={11} mono color={drift > 1e-6 ? C.warn : C.faint}>
              {`energy drift since last burn: ${drift < 1e-12 ? "< 10⁻¹²" : formatNumber(drift, "e1")}`}
            </Label>
            <Label x={12} y={H - 14} anchor="start" size={11} mono color={C.faint}>
              {`t = ${fmtDuration(sim.t)} · ${warp === 0 ? "paused" : `${fmtInt(warp)}×`}`}
            </Label>
          </g>
        </Svg>
        {inset}
      </div>
    </Figure>
  );
}
