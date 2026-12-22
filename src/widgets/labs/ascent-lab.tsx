import { useEffect, useId, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import {
  Button,
  C,
  ControlRow,
  Figure,
  Label,
  M,
  Plot,
  PlayControls,
  Readout,
  Segmented,
  Slider,
  Svg,
  Toggle,
  formatNumber,
  loadJax,
  orbitPoints,
  pathFrom,
  useLab,
  usePlayback,
  type Jax,
  type RefLine,
} from "../lib";
import { R_EARTH } from "../lib/math";
import {
  DEFAULT_PARAMS,
  VEHICLE,
  LOW_LOSS_TARGET,
  ORBIT_PERIGEE,
  RANGES,
  SPACE_APOGEE,
  TARGET_ALT,
  isLowLoss,
  optimiseAscent,
  simulate,
  type AscentParams,
  type Flight,
  type Ledger,
  type Sample,
} from "./_ascent-model";
import { SWEEP_GRID, sweepAscent, type SweepCell } from "./_ascent-jax";

/**
 * "Fly to Orbit": design a two-stage ascent (vertical rise, pitch kick, upper-stage
 * steering, payload, Max-Q throttling), fly it, replay it, and audit the Δv.
 * The whole flight is re-integrated on every change; a jax-js sweep flies the
 * full kick × upper-stage-pitch grid at once.
 */
export default function AscentLab({
  tVertical = DEFAULT_PARAMS.tVertical,
  kick = DEFAULT_PARAMS.kick,
  pitch2 = DEFAULT_PARAMS.pitch2,
  levelTime = DEFAULT_PARAMS.levelTime,
  payload = DEFAULT_PARAMS.payload,
}: {
  tVertical?: number;
  kick?: number;
  pitch2?: number;
  levelTime?: number;
  payload?: number;
}) {
  const lab = useLab();
  const [P, setP] = useState<AscentParams>(() => {
    const pick = (v: unknown, d: number, [lo, hi]: readonly [number, number]) => {
      const n = Number(v);
      return Number.isFinite(n) ? Math.min(hi, Math.max(lo, n)) : d;
    };
    const D = DEFAULT_PARAMS;
    return {
      ...D,
      tVertical: pick(tVertical, D.tVertical, RANGES.tVertical),
      kick: pick(kick, D.kick, RANGES.kick),
      pitch2: pick(pitch2, D.pitch2, RANGES.pitch2),
      levelTime: pick(levelTime, D.levelTime, RANGES.levelTime),
      payload: pick(payload, D.payload, RANGES.payload),
    };
  });
  const [touched, setTouched] = useState(false);
  const [got, setGot] = useState<Record<string, boolean>>({});
  const set = (patch: Partial<AscentParams>) => {
    setTouched(true);
    setOptNote(null);
    setP((p) => ({ ...p, ...patch }));
  };

  const flight = useMemo(() => simulate(P), [P]);

  // ── achievements (only once the learner has flown something themselves)
  const report = (key: string) => {
    lab.report(key);
    setGot((g) => (g[key] ? g : { ...g, [key]: true }));
  };
  const playback = usePlayback({ duration: flight.tEnd, speed: 40 });
  // A new design shows its whole flight, not the replay clock of the previous one.
  const { reset: resetPlayback } = playback;
  useEffect(() => resetPlayback(), [P, resetPlayback]);

  // ── replay
  const tNow = Math.min(playback.t > 0 ? playback.t : flight.tEnd, flight.tEnd);
  const now = sampleAt(flight.samples, tNow);

  // A design the learner set is flown at once (the whole flight is shown). The
  // design the figure opened with counts only as far as it has been replayed.
  const replayed = playback.t > 0;
  const passed100 = touched ? flight.reachedSpace : replayed && now.h >= SPACE_APOGEE;
  const finished = touched || (replayed && tNow >= flight.tEnd - 1e-6);
  useEffect(() => {
    if (passed100) report("reached-space");
    if (!finished) return;
    if (flight.inOrbit) report("orbit-reached");
    if (isLowLoss(flight, P)) report("low-losses");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [flight, passed100, finished]);

  // ── optimiser
  const [optimising, setOptimising] = useState(false);
  const [optNote, setOptNote] = useState<string | null>(null);
  const optRef = useRef<{ stop: boolean } | null>(null);
  useEffect(() => () => {
    if (optRef.current) optRef.current.stop = true;
  }, []);
  const optimise = () => {
    if (optRef.current) {
      optRef.current.stop = true;
      optRef.current = null;
      setOptimising(false);
      return;
    }
    const token = { stop: false };
    optRef.current = token;
    setOptimising(true);
    setTouched(true);
    const start = P;
    const before = flight;
    const gen = optimiseAscent(start);
    setOptNote(null);
    const tick = () => {
      if (token.stop) return;
      const t0 = performance.now();
      let r = gen.next();
      while (!r.done && performance.now() - t0 < 30) r = gen.next();
      if (!r.done) {
        setP(r.value);
        setTimeout(tick, 0);
        return;
      }
      optRef.current = null;
      setOptimising(false);
      const after = simulate(r.value);
      // Never hand back something worse than the design it started from.
      const better = after.inOrbit && (!before.inOrbit || after.totalLoss < before.totalLoss - 2);
      if (better) {
        setP(r.value);
        report("optimised");
        setOptNote(
          before.inOrbit
            ? `Optimizer: losses ${commas(before.totalLoss)} → ${commas(after.totalLoss)} m/s.`
            : `Optimizer: reached orbit with ${commas(after.totalLoss)} m/s of losses.`,
        );
      } else {
        setP(start);
        if (before.inOrbit) report("optimised");
        setOptNote(
          before.inOrbit
            ? "Optimizer found nothing better: your design is already at a minimum."
            : "Optimizer could not reach orbit from here. Lower the payload or start nearer the green band.",
        );
      }
    };
    setTimeout(tick, 0);
  };

  const L = flight.ledger;
  const verdict = verdictOf(flight);

  return (
    <Figure
      kicker="Simulation lab"
      title="Fly to Orbit"
      caption={
        <>
          A planar two-stage ascent over a round, non-rotating Earth. The upper stage cuts off once its orbit's semi-major
          axis reaches that of a {TARGET_ALT / 1000} km circular orbit; it is an orbit if the perigee is at least{" "}
          {ORBIT_PERIGEE / 1000} km. Change one thing at a time and read the ledger: every meter per second the rocket
          equation gave you is accounted for.
        </>
      }
    >
      <TrajectoryView flight={flight} now={now} t={tNow} />
      <ControlRow>
        <PlayControls playback={playback} label="Replay" />
        <div style={{ flex: "1 1 260px" }}>
          <Slider label="Mission time" value={tNow} onChange={(v) => playback.setT(Math.max(0.01, v))} min={0} max={Math.max(1, flight.tEnd)} step={0.5} unit="s" format={(v) => formatNumber(v, ".0f")} />
        </div>
        <span style={{ fontSize: 13, color: C.muted }}>
          {`h ${commas(now.h / 1000)} km · v ${formatNumber(now.v / 1000, ".2f")} km/s · γ ${fix1((now.gamma * 180) / Math.PI)}° · ${formatNumber(now.gload, ".1f")} g`}
        </span>
      </ControlRow>
      {/* The design panel sits between the picture and the ledger, so both stay in view while you steer. */}
      <div className="w-readouts" style={{ margin: "10px calc(-1 * var(--w-stage-x, 1.1rem)) 0" }}>
          <Readout label="Perigee × apogee" value={orbitText(flight)} unit={flight.end === "crash" ? undefined : "km"} tone={flight.inOrbit ? "good" : flight.end !== "crash" && flight.reachedSpace ? "warn" : "bad"} />
          <Readout label={<M>{"\\Delta v\\ \\text{spent}"}</M>} value={commas(L.total.ideal)} unit="m/s" />
          <Readout label="Total losses" value={commas(flight.totalLoss)} unit="m/s" tone={isLowLoss(flight, P) ? "good" : "default"} />
          <Readout label="Verdict" value={verdict.text} tone={verdict.tone} />
      </div>
      <div className="w-controls" style={{ margin: "0 calc(-1 * var(--w-stage-x, 1.1rem))", borderBottom: `1px solid var(--border)` }}>
          <ControlRow>
            <Slider label="Vertical rise" value={P.tVertical} onChange={(v) => set({ tVertical: v })} min={RANGES.tVertical[0]} max={RANGES.tVertical[1]} step={0.5} unit="s" />
            <Slider label="Pitch kick" value={P.kick} onChange={(v) => set({ kick: v })} min={RANGES.kick[0]} max={RANGES.kick[1]} step={0.05} unit="°" format={(v) => formatNumber(v, ".2f")} />
          </ControlRow>
          <ControlRow>
            <Slider label={<>Upper-stage pitch <M>{"\\theta_2"}</M></>} value={P.pitch2} onChange={(v) => set({ pitch2: v })} min={RANGES.pitch2[0]} max={RANGES.pitch2[1]} step={0.5} unit="°" format={(v) => formatNumber(v, ".1f")} />
            <Slider label="Level-off time" value={P.levelTime} onChange={(v) => set({ levelTime: v })} min={RANGES.levelTime[0]} max={RANGES.levelTime[1]} step={5} unit="s" format={(v) => formatNumber(v, ".0f")} />
          </ControlRow>
          <ControlRow>
            <Slider label="Payload" value={P.payload / 1000} onChange={(v) => set({ payload: v * 1000 })} min={RANGES.payload[0] / 1000} max={RANGES.payload[1] / 1000} step={0.5} unit="t" format={(v) => formatNumber(v, ".1f")} />
            <Toggle label="Throttle down through Max-Q" checked={P.throttleQ} onChange={(v) => set({ throttleQ: v })} />
          </ControlRow>
          <ControlRow>
            <Button variant="primary" onClick={optimise} title="Nelder–Mead search over the four steering controls, minimizing losses while keeping perigee above 150 km">
              {optimising ? "Stop optimizer" : "Optimize from here"}
            </Button>
            <Button
              variant="ghost"
              onClick={() => {
                if (optRef.current) optRef.current.stop = true;
                optRef.current = null;
                setOptimising(false);
                setP({ ...DEFAULT_PARAMS });
                setTouched(true);
              }}
            >
              Reset design
            </Button>
            {optNote && !optimising && <span style={{ fontSize: 12.5, color: C.muted }}>{optNote}</span>}
            <Goals got={(k) => got[k] || lab.done(k)} />
          </ControlRow>
      </div>
      <LedgerView flight={flight} />
      <SweepView params={P} onPick={(k, p) => set({ kick: k, pitch2: p })} />
    </Figure>
  );
}

// ───────────────────────────── helpers ─────────────────────────────

const km = (m: number) => m / 1000;
/** A whole number with thousands separators and a real minus sign: "−2,741". */
const commas = (v: number) => formatNumber(v, "int");
/** One decimal, with a real minus sign and without a "−0.0". */
const fix1 = (v: number) => formatNumber(v, ".1f");

function orbitText(f: Flight): string {
  if (f.end === "crash") return "impact";
  const a = Number.isFinite(f.apogee) ? commas(km(f.apogee)) : "∞";
  return `${commas(km(f.perigee))} × ${a}`;
}

function verdictOf(f: Flight): { text: string; tone: "good" | "warn" | "bad" | "default" } {
  if (f.end === "crash") return { text: "Hit the ground", tone: "bad" };
  if (f.inOrbit) return { text: f.end === "seco" ? "In orbit" : "In orbit (tanks dry)", tone: "good" };
  if (f.perigee > 0) return { text: "Perigee too low", tone: "warn" };
  if (f.reachedSpace) return { text: "Space, then back down", tone: "warn" };
  return { text: "Never left the air", tone: "bad" };
}

function sampleAt(s: readonly Sample[], t: number): Sample {
  let lo = 0;
  let hi = s.length - 1;
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1;
    if (s[mid]!.t <= t) lo = mid;
    else hi = mid;
  }
  return s[hi]!.t <= t ? s[hi]! : s[lo]!;
}

const GOALS: { key: string; label: string }[] = [
  { key: "reached-space", label: "Space" },
  { key: "orbit-reached", label: "Orbit" },
  { key: "low-losses", label: `Losses < ${formatNumber(LOW_LOSS_TARGET / 1000, ".1f")} km/s` },
  { key: "optimised", label: "Optimized" },
];

function Goals({ got }: { got: (k: string) => boolean }) {
  return (
    <span style={{ display: "inline-flex", gap: 6, flexWrap: "wrap", marginLeft: "auto" }} aria-label="Goals">
      {GOALS.map((g) => {
        const on = got(g.key);
        const style: CSSProperties = {
          fontSize: 12,
          padding: "2px 7px",
          borderRadius: 2,
          border: `1px solid ${on ? C.good : C.grid}`,
          color: on ? C.good : C.faint,
          whiteSpace: "nowrap",
        };
        return (
          <span key={g.key} style={style}>
            {on ? "✓ " : ""}
            {g.label}
          </span>
        );
      })}
    </span>
  );
}

// ───────────────────────────── trajectory ─────────────────────────────

function TrajectoryView({ flight, now, t }: { flight: Flight; now: Sample; t: number }) {
  const [view, setView] = useState<"ascent" | "orbit" | "hist">("ascent");
  const W = 640;
  const H = 300;
  const s = flight.samples;

  const geo = useMemo(() => {
    let x0 = 0;
    let x1 = 0;
    let y0 = R_EARTH;
    let y1 = R_EARTH;
    if (view === "ascent") {
      for (const p of s) {
        x0 = Math.min(x0, p.x);
        x1 = Math.max(x1, p.x);
        y0 = Math.min(y0, p.y);
        y1 = Math.max(y1, p.y);
      }
      // include the ground below the end of the flight and keep a sensible minimum size
      x1 = Math.max(x1, 6e5);
      y1 = Math.max(y1, R_EARTH + 2e5);
      const endAng = Math.atan2(s[s.length - 1]!.x, s[s.length - 1]!.y);
      y0 = Math.min(y0, R_EARTH * Math.cos(Math.max(endAng, x1 / R_EARTH)));
      x0 -= 1e5;
      y1 += 0.1 * (y1 - y0); // headroom for the labels along the top
    } else {
      const ra = Number.isFinite(flight.orbit.ra) && flight.orbit.ra < 3 * R_EARTH ? flight.orbit.ra : R_EARTH + 1e6;
      const ext = Math.max(ra, R_EARTH + 6e5) * 1.04;
      x0 = -ext;
      x1 = ext;
      y0 = -ext;
      y1 = ext;
    }
    const pad = 0.06;
    const dx = (x1 - x0) * (1 + 2 * pad);
    const dy = (y1 - y0) * (1 + 2 * pad);
    const k = Math.min(W / dx, H / dy);
    const cx = (x0 + x1) / 2;
    const cy = (y0 + y1) / 2;
    return { k, map: (x: number, y: number): [number, number] => [W / 2 + (x - cx) * k, H / 2 - (y - cy) * k] };
  }, [s, view, flight.orbit.ra]);

  const { k, map } = geo;
  const [ex, ey] = map(0, 0);
  const pts = useMemo(() => s.map((p) => map(p.x, p.y)), [s, map]);
  const split = s.findIndex((p) => p.phase !== 1);
  const stage1 = split < 0 ? pts : pts.slice(0, split + 1);
  const stage2 = split < 0 ? [] : pts.slice(split);
  const orbitPath = useMemo(() => {
    if (flight.end === "crash") return "";
    const o = flight.orbit;
    const raw = orbitPoints(o.a, o.e, 360, o.argp);
    return pathFrom(raw.map(([x, y]) => (Math.hypot(x, y) < R_EARTH ? ([NaN, NaN] as [number, number]) : map(x, y))));
  }, [flight, map]);
  // An orbit that never clears the atmosphere is all but hidden by the ground: nothing to name.
  const showsOrbit = flight.end !== "crash" && flight.apogee >= SPACE_APOGEE;
  const [vx, vy] = map(now.x, now.y);
  const clipId = `ascent-clip-${useId().replace(/:/g, "")}`;

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        <Segmented
          value={view}
          onChange={setView}
          options={[
            { value: "ascent", label: "Ascent" },
            { value: "orbit", label: "Whole orbit" },
            { value: "hist", label: "Time histories" },
          ]}
        />
      </div>
      {view === "hist" ? (
        <Histories flight={flight} t={t} />
      ) : (
      <Svg width={W} height={H} label="Ascent trajectory over the curved Earth, true scale">
        <defs>
          <clipPath id={clipId}>
            <rect x={0} y={0} width={W} height={H} />
          </clipPath>
        </defs>
        <g clipPath={`url(#${clipId})`}>
          <circle cx={ex} cy={ey} r={(R_EARTH + 100e3) * k} fill="none" stroke={C.faint} strokeDasharray="3 5" strokeWidth={1} opacity={0.7} />
          <circle cx={ex} cy={ey} r={R_EARTH * k} fill={C.surface2} stroke={C.muted} strokeWidth={1.2} />
          {orbitPath && <path d={orbitPath} fill="none" stroke={flight.inOrbit ? C.good : C.warn} strokeWidth={1.4} strokeDasharray="6 5" opacity={0.85} />}
          <path d={pathFrom(stage1)} fill="none" stroke={C.s1} strokeWidth={2.2} />
          {stage2.length > 1 && <path d={pathFrom(stage2)} fill="none" stroke={C.s2} strokeWidth={2.2} />}
          {flight.events
            .filter((e) => e.key !== "maxq")
            .map((e) => {
              const p = sampleAt(s, e.t);
              const [x, y] = map(p.x, p.y);
              return <circle key={e.key} cx={x} cy={y} r={3} fill={C.bg} stroke={C.fg} strokeWidth={1.2} />;
            })}
          <circle cx={vx} cy={vy} r={5} fill={C.accent} />
        </g>
        <Label x={10} y={14} anchor="start" size={11} color={C.faint}>
          {`true scale${view === "ascent" ? " · dotted: 100 km" : ""}${showsOrbit ? " · dashed: final orbit" : ""}`}
        </Label>
        <g>
          <line x1={W - 186} y1={14} x2={W - 168} y2={14} stroke={C.s1} strokeWidth={2.2} />
          <Label x={W - 164} y={14} anchor="start" size={11}>
            stage 1
          </Label>
          <line x1={W - 104} y1={14} x2={W - 86} y2={14} stroke={C.s2} strokeWidth={2.2} />
          <Label x={W - 82} y={14} anchor="start" size={11}>
            stage 2
          </Label>
        </g>
      </Svg>
      )}
    </div>
  );
}

// ───────────────────────────── time histories ─────────────────────────────

type Hist = "h" | "v" | "gamma" | "q" | "g";
const HIST: Record<Hist, { label: string; axis: string; f: (s: Sample) => number }> = {
  h: { label: "Altitude", axis: "Altitude (km)", f: (s) => s.h / 1000 },
  v: { label: "Speed", axis: "Speed (km/s)", f: (s) => s.v / 1000 },
  gamma: { label: "Flight-path angle", axis: "γ above horizon (°)", f: (s) => (s.gamma * 180) / Math.PI },
  q: { label: "Dynamic pressure", axis: "q (kPa)", f: (s) => s.q / 1000 },
  g: { label: "g-load", axis: "Sensed acceleration (g)", f: (s) => s.gload },
};

function Histories({ flight, t }: { flight: Flight; t: number }) {
  const [which, setWhich] = useState<Hist>("h");
  const H = HIST[which];
  const pts = useMemo(() => {
    const s = flight.samples;
    const every = Math.max(1, Math.ceil(s.length / 400));
    const out: [number, number][] = [];
    for (let i = 0; i < s.length; i += every) out.push([s[i]!.t, H.f(s[i]!)]);
    const last = s[s.length - 1]!;
    out.push([last.t, H.f(last)]);
    return out;
  }, [flight, H]);
  // Headroom for the names of the events, which stand in one or two rows along the top of the plot.
  const domain = useMemo((): [number, number] => {
    const ys = pts.map((p) => p[1]);
    const lo = Math.min(...ys);
    const hi = Math.max(...ys);
    return [lo < 0 ? lo - 0.07 * (hi - lo) : 0, hi + 0.22 * (hi - lo)];
  }, [pts]);
  // Stage-2 ignition is 3 s after MECO: draw its line but let MECO carry the label.
  const lines: RefLine[] = flight.events.map((e) => ({ x: e.t, label: e.key === "ignition" ? undefined : e.label, color: e.key === "maxq" ? C.warn : C.faint, dashed: true }));
  const now = sampleAt(flight.samples, t);
  return (
    <div style={{ marginTop: 8 }}>
      <Segmented
        value={which}
        onChange={setWhich}
        options={(Object.keys(HIST) as Hist[]).map((k) => ({ value: k, label: HIST[k].label }))}
      />
      <Plot
        height={250}
        x={{ label: "Time since liftoff (s)", domain: [0, Math.max(10, flight.tEnd)] }}
        y={{ label: H.axis, domain }}
        series={[{ points: pts, color: 1 }]}
        lines={lines}
        markers={[{ x: now.t, y: H.f(now), color: C.accent }]}
      />
    </div>
  );
}

// ───────────────────────────── Δv ledger ─────────────────────────────

function LedgerView({ flight }: { flight: Flight }) {
  const L = flight.ledger;
  const W = 640;
  const H = 136;
  const x0 = 92;
  const scaleMax = Math.max(11_000, L.total.ideal + flight.marginDv + 200);
  const sx = (v: number) => ((W - x0 - 16) * v) / scaleMax;
  const supplied: Seg[] = [
    { v: L.s1.ideal, label: "stage 1", color: C.s1 },
    { v: L.s2.ideal, label: "stage 2", color: C.s2 },
    { v: flight.marginDv, label: "unused", color: C.faint, faint: true },
  ];
  const spent: Seg[] = [
    { v: L.total.grav, label: "gravity", color: C.s4 },
    { v: L.total.drag, label: "drag", color: C.s5 },
    { v: L.total.steer, label: "steering", color: C.s6 },
    { v: L.total.press, label: "back-pressure", color: C.muted }, // not a green: the final speed beside it is one
    { v: flight.finalSpeed, label: "final speed", color: C.good },
  ];
  const ref = 9400;
  return (
    <div style={{ marginTop: 10 }}>
      <Svg width={W} height={H} label="Delta-v ledger: what the rocket equation supplied and where it went">
        <Label x={x0 - 8} y={30} anchor="end" size={12}>
          supplied
        </Label>
        <Label x={x0 - 8} y={78} anchor="end" size={12}>
          spent on
        </Label>
        <Bar x={x0} y={20} h={22} segs={supplied} sx={sx} />
        <Bar x={x0} y={68} h={22} segs={spent} sx={sx} />
        <line x1={x0 + sx(ref)} y1={12} x2={x0 + sx(ref)} y2={98} stroke={C.accent2} strokeDasharray="4 3" strokeWidth={1.3} />
        <Label x={x0 + sx(ref)} y={110} size={11} color={C.accent2}>
          course figure ≈ 9.4 km/s
        </Label>
        {[0, 2000, 4000, 6000, 8000, 10000, 12000, 14000].filter((v) => v <= scaleMax - 700).map((v) => (
          <Label key={v} x={x0 + sx(v)} y={132} size={10} color={C.faint} mono>
            {v === 0 ? "0" : `${v / 1000} km/s`}
          </Label>
        ))}
      </Svg>
      <LedgerTable flight={flight} />
    </div>
  );
}

interface Seg {
  v: number;
  label: string;
  color: string;
  faint?: boolean;
}

function Bar({ x, y, h, segs, sx }: { x: number; y: number; h: number; segs: Seg[]; sx: (v: number) => number }) {
  let at = x;
  return (
    <g>
      {segs.map((s) => {
        const w = Math.max(0, sx(s.v));
        const el = (
          <g key={s.label}>
            <rect x={at} y={y} width={w} height={h} fill={s.color} opacity={s.faint ? 0.25 : 0.85} stroke={C.bg} strokeWidth={1} />
            {/* 7.6 units a letter: the width of the lettering on a phone */}
            {w > s.label.length * 7.6 + 4 && (
              <Label x={at + w / 2} y={y + h / 2} size={10.5} color={s.faint ? C.muted : "var(--accent-ink)"} bold={!s.faint}>
                {s.label}
              </Label>
            )}
          </g>
        );
        at += w;
        return el;
      })}
    </g>
  );
}

function LedgerTable({ flight }: { flight: Flight }) {
  const L = flight.ledger;
  const rows: { label: ReactNode; get: (l: Ledger) => number; strong?: boolean }[] = [
    { label: "Ideal Δv (rocket equation, vacuum)", get: (l) => l.ideal, strong: true },
    { label: "− gravity loss", get: (l) => l.grav },
    { label: "− drag loss", get: (l) => l.drag },
    { label: "− steering loss", get: (l) => l.steer },
    { label: "− back-pressure loss", get: (l) => l.press },
    { label: "= speed gained", get: (l) => l.gain, strong: true },
  ];
  const cell: CSSProperties = { padding: "3px 10px", textAlign: "right", fontVariantNumeric: "tabular-nums", borderBottom: `1px solid ${C.grid}` };
  const head: CSSProperties = { ...cell, color: C.muted, fontWeight: 600, whiteSpace: "nowrap" };
  const fmt = commas;
  const mecoT = flight.events.find((e) => e.key === "meco")?.t;
  const meco = mecoT === undefined ? null : sampleAt(flight.samples, mecoT);
  return (
    <div style={{ overflowX: "auto" }}>
      <table style={{ borderCollapse: "collapse", fontSize: 13, width: "100%", maxWidth: 560, margin: "4px auto 0", color: C.fg }}>
        <thead>
          <tr>
            <th style={{ ...head, textAlign: "left" }}>m/s</th>
            <th style={head}>Stage 1</th>
            <th style={head}>Stage 2</th>
            <th style={head}>Total</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} style={{ fontWeight: r.strong ? 600 : 400 }}>
              <td style={{ ...cell, textAlign: "left", color: r.strong ? C.fg : C.muted }}>{r.label}</td>
              <td style={cell}>{fmt(r.get(L.s1))}</td>
              <td style={cell}>{fmt(r.get(L.s2))}</td>
              <td style={cell}>{fmt(r.get(L.total))}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div style={{ fontSize: 12, color: C.faint, textAlign: "center", marginTop: 4 }}>
        {meco &&
          `MECO at ${commas(meco.t)}\u00a0s: ${commas(meco.h / 1000)}\u00a0km, ${formatNumber(meco.v / 1000, ".2f")}\u00a0km/s, γ\u00a0${fix1((meco.gamma * 180) / Math.PI)}°. `}
        {`Stage 2 column includes the ${VEHICLE.coast}\u00a0s coast after MECO. Unused upper-stage propellant: ${formatNumber(flight.propLeft / 1000, ".1f")}\u00a0t (≈\u00a0${fmt(flight.marginDv)}\u00a0m/s more).`}
      </div>
    </div>
  );
}

// ───────────────────────────── jax-js sweep ─────────────────────────────

type JaxStatus = "loading" | "ready" | "failed";

function useJaxStatus(): { jax: Jax | null; status: JaxStatus } {
  const [state, setState] = useState<{ jax: Jax | null; status: JaxStatus }>({ jax: null, status: "loading" });
  useEffect(() => {
    let live = true;
    loadJax().then(
      (j) => live && setState({ jax: j, status: "ready" }),
      (e) => {
        console.error("jax-js failed to load", e);
        if (live) setState({ jax: null, status: "failed" });
      },
    );
    return () => {
      live = false;
    };
  }, []);
  return state;
}

function SweepView({ params, onPick }: { params: AscentParams; onPick: (kick: number, pitch2: number) => void }) {
  const { jax, status } = useJaxStatus();
  const [cells, setCells] = useState<SweepCell[] | null>(null);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const [mode, setMode] = useState<"perigee" | "loss">("perigee");
  const runId = useRef(0);
  useEffect(
    () => () => {
      runId.current++; // abandon any sweep still running
    },
    [],
  );
  const { tVertical, levelTime, payload, throttleQ } = params;

  useEffect(() => {
    if (!jax) return;
    const id = ++runId.current;
    setBusy(true);
    const timer = setTimeout(() => {
      sweepAscent(jax, { ...params }, () => id !== runId.current).then(
        (res) => {
          if (id !== runId.current || !res) return;
          setCells(res);
          setBusy(false);
        },
        (e) => {
          console.error("ascent sweep failed", e);
          if (id === runId.current) {
            setFailed(true);
            setBusy(false);
          }
        },
      );
    }, 250);
    return () => clearTimeout(timer);
    // Only the controls that are not on the map's axes trigger a new sweep.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [jax, tVertical, levelTime, payload, throttleQ]);

  if (status === "failed" || failed) return null;

  const { kicks, pitches } = SWEEP_GRID;
  const W = 640;
  const H = 300;
  const m = { l: 56, r: 12, t: 12, b: 40 };
  const cw = (W - m.l - m.r) / kicks.length;
  const ch = (H - m.t - m.b) / pitches.length;
  const dk = kicks[1]! - kicks[0]!;
  const dp = pitches[1]! - pitches[0]!;
  const px = (k: number) => m.l + ((k - kicks[0]! + dk / 2) / dk) * cw;
  const py = (p: number) => H - m.b - ((p - pitches[0]! + dp / 2) / dp) * ch;
  const inside = params.kick >= kicks[0]! - dk / 2 && params.kick <= kicks[kicks.length - 1]! + dk / 2 && params.pitch2 >= pitches[0]! - dp / 2 && params.pitch2 <= pitches[pitches.length - 1]! + dp / 2;
  const orbitLosses = cells?.filter((c) => c.perigee >= ORBIT_PERIGEE).map((c) => c.loss) ?? [];
  const lossLo = orbitLosses.length ? Math.min(...orbitLosses) : 0;
  const lossHi = orbitLosses.length ? Math.max(...orbitLosses) : 1;
  const nOrbit = orbitLosses.length;

  const fillOf = (c: SweepCell): { fill: string; opacity: number } => {
    if (c.end === "crash" || !Number.isFinite(c.perigee)) return { fill: C.surface2, opacity: 1 };
    const pk = c.perigee / 1000;
    if (mode === "loss") {
      if (c.perigee < ORBIT_PERIGEE) return { fill: C.surface2, opacity: 1 };
      const f = lossHi > lossLo ? (c.loss - lossLo) / (lossHi - lossLo) : 0;
      return { fill: C.accent, opacity: 0.95 - 0.75 * f };
    }
    if (c.perigee >= ORBIT_PERIGEE) return { fill: C.good, opacity: 0.45 + 0.5 * Math.min(1, (pk - 150) / 250) };
    if (c.perigee >= 0) return { fill: C.warn, opacity: 0.65 };
    return { fill: C.bad, opacity: 0.12 + 0.4 * Math.max(0, 1 + pk / 2000) };
  };

  return (
    <div style={{ marginTop: 14 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
        <strong style={{ fontSize: 14 }}>Every ascent you could have flown</strong>
        <span style={{ fontSize: 12, color: C.faint }}>
          {status === "loading"
            ? "loading numerical engine…"
            : busy
              ? `flying ${kicks.length * pitches.length} ascents at once…`
              : cells
                ? `${nOrbit} of ${cells.length} reach orbit · click a cell to fly it`
                : ""}
        </span>
        <span style={{ marginLeft: "auto" }}>
          <Segmented value={mode} onChange={setMode} options={[{ value: "perigee", label: "Perigee" }, { value: "loss", label: "Losses (orbits only)" }]} />
        </span>
      </div>
      <Svg width={W} height={H} label="Heat map of final perigee over pitch kick and upper-stage pitch">
        {cells
          ? cells.map((c, i) => {
              const { fill, opacity } = fillOf(c);
              const title =
                c.end === "crash"
                  ? `kick ${formatNumber(c.kick)}°, θ₂ ${formatNumber(c.pitch2)}°: hits the ground`
                  : `kick ${formatNumber(c.kick)}°, θ₂ ${formatNumber(c.pitch2)}°: perigee ${commas(c.perigee / 1000)} km, losses ${commas(c.loss)} m/s`;
              return (
                <rect
                  key={i}
                  x={px(c.kick) - cw / 2 + 0.5}
                  y={py(c.pitch2) - ch / 2 + 0.5}
                  width={cw - 1}
                  height={ch - 1}
                  rx={2}
                  fill={fill}
                  opacity={opacity}
                  style={{ cursor: "pointer" }}
                  onClick={() => onPick(c.kick, c.pitch2)}
                >
                  <title>{title}</title>
                </rect>
              );
            })
          : (
            <rect x={m.l} y={m.t} width={W - m.l - m.r} height={H - m.t - m.b} fill={C.surface2} rx={4} />
          )}
        {inside && <circle cx={px(params.kick)} cy={py(params.pitch2)} r={7} fill="none" stroke={C.fg} strokeWidth={2} pointerEvents="none" />}
        {kicks.filter((_, i) => i % 2 === 0).map((k) => (
          <Label key={k} x={px(k)} y={H - m.b + 12} size={10} color={C.faint} mono>
            {formatNumber(k, ".1f")}
          </Label>
        ))}
        {pitches.filter((_, i) => i % 2 === 0).map((p) => (
          <Label key={p} x={m.l - 6} y={py(p)} anchor="end" size={10} color={C.faint} mono>
            {`${formatNumber(p)}°`}
          </Label>
        ))}
        <Label x={m.l + (W - m.l - m.r) / 2} y={H - 8} size={11.5}>
          pitch kick (°)
        </Label>
        <Label x={14} y={m.t + (H - m.t - m.b) / 2} size={11.5}>
          θ₂
        </Label>
      </Svg>
      <div style={{ fontSize: 12, color: C.faint, textAlign: "center" }}>
        {mode === "perigee"
          ? "green: orbit (perigee ≥ 150 km, stronger = higher) · amber: perigee above ground but too low · red: falls back · gray: hits the ground"
          : cells && nOrbit === 0
            ? "orbits only: none of these designs reaches orbit"
            : `orbits only, stronger color = smaller losses${nOrbit ? ` (${commas(lossLo)}–${commas(lossHi)}\u00a0m/s)` : ""}`}
        {`${inside ? " · ring: your design" : ""} · other controls held at your values (payload ${formatNumber(params.payload / 1000, ".1f")}\u00a0t)`}
      </div>
    </div>
  );
}
