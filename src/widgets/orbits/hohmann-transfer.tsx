import { useMemo, useState, type CSSProperties } from "react";
import {
  Arrow, C, ControlRow, Figure, Label, M, PlayControls, Readout, Segmented, Slider, Svg,
  arcPath, clamp, circularSpeed, formatNumber, hohmann, orbitPoints, orbitPosition, pathFrom, usePlayback,
} from "../lib";
import { MU2, RE2, fmtDuration } from "./_orbits2-util";

/**
 * Interactive Hohmann transfer between two coplanar circular orbits around Earth.
 * Choose the two altitudes; see both burns, the total Δv, the time of flight, and the
 * phase angle the target must have at the first burn so that the two meet at the far apsis.
 * Units: km, km/s, s.
 */
const PRESETS = [
  { key: "geo", label: "LEO → GEO", z1: 400, z2: 35786 },
  { key: "gps", label: "LEO → GPS", z1: 400, z2: 20200 },
  { key: "moon", label: "LEO → Moon", z1: 400, z2: 378000 },
  { key: "down", label: "GEO → LEO", z1: 35786, z2: 400 },
] as const;

const W = 640;
const H = 420;
const CX = 320;
const CY = 212;
const RMAX_PX = 182;
/** Lettering over thin lines: a rim of the paper's color round the letters interrupts the lines. */
const OVER_LINES: CSSProperties = { paintOrder: "stroke", stroke: C.surface, strokeWidth: 4, strokeLinejoin: "round" };

export default function HohmannTransfer({ z1: z10 = 400, z2: z20 = 35786 }: { z1?: number; z2?: number }) {
  const [z1, setZ1] = useState(clamp(z10, 200, 400000));
  const [z2, setZ2] = useState(clamp(z20, 200, 400000));
  const playback = usePlayback({ duration: 6 });

  const r1 = RE2 + z1;
  const r2 = RE2 + z2;
  const raising = r2 >= r1;
  const tr = hohmann(MU2, r1, r2);
  const v1 = circularSpeed(MU2, r1);
  const v2 = circularSpeed(MU2, r2);
  const e = Math.abs(r2 - r1) / (r1 + r2);
  // Target's mean motion and the phase angle it needs at burn 1 (wrapped to (−180°, 180°]).
  const n2 = Math.sqrt(MU2 / (r2 * r2 * r2));
  const leadRaw = Math.PI - n2 * tr.tof;
  const lead = Math.atan2(Math.sin(leadRaw), Math.cos(leadRaw));

  const s = RMAX_PX / Math.max(r1, r2);
  const X = (x: number) => CX + x * s;
  const Y = (y: number) => CY - y * s;

  // Transfer ellipse: periapsis on +x when raising (start at periapsis), on −x when lowering (start at apoapsis).
  const argp = raising ? 0 : Math.PI;
  const ellipse = useMemo(() => orbitPoints(tr.a, e, 240, argp).map(([x, y]) => [X(x), Y(y)] as [number, number]),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [tr.a, e, argp, s]);

  // Animation: fraction of the transfer completed.
  const f = clamp(playback.t / 6, 0, 1);
  const tau = f * tr.tof;
  const tPeri = raising ? tau : tau + tr.tof; // time since periapsis
  const sc = e < 1e-9 ? { x: r1 * Math.cos(n2 * tau), y: r1 * Math.sin(n2 * tau) } : orbitPosition(MU2, tr.a, e, tPeri, argp);
  const travelled = useMemo(() => {
    const pts: [number, number][] = [];
    const N = 80;
    for (let i = 0; i <= N; i++) {
      const ti = (i / N) * tau;
      const p = e < 1e-9 ? { x: r1 * Math.cos(n2 * ti), y: r1 * Math.sin(n2 * ti) } : orbitPosition(MU2, tr.a, e, raising ? ti : ti + tr.tof, argp);
      pts.push([X(p.x), Y(p.y)]);
    }
    return pts;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tau, tr.a, e, argp, s, raising, r1, n2, tr.tof]);
  const tgtAng = lead + n2 * tau;
  const tgt = { x: r2 * Math.cos(tgtAng), y: r2 * Math.sin(tgtAng) };

  // Δv arrows (px per km/s), drawn tangentially at each burn point.
  const k = 26;
  const len = (dv: number) => Math.max(10, dv * k);
  const b1 = { x: X(r1), y: Y(0) };
  const b2 = { x: X(-r2), y: Y(0) };
  const dir1 = raising ? -1 : 1; // SVG y: prograde at +x is up (−y)
  const dir2 = raising ? 1 : -1; // prograde at −x is down (+y)
  const arrived = f >= 1;
  const same = tr.total < 1e-6; // start and target on the same circle: nothing to burn
  // The phase angle's arc: inside the target's circle, or just outside it when that circle is too small to hold it.
  const arcR = r2 * s < 60 ? r2 * s + 14 : Math.min(r2 * s, 150) * 0.75;
  const arcTextR = arcR + 17;
  const preset = PRESETS.find((p) => p.z1 === z1 && p.z2 === z2)?.key ?? "custom";

  return (
    <Figure
      title="The Hohmann transfer"
      caption={
        <>
          Pick two circular orbits and press play. Both burns point <em>along</em> the motion when you go up, even though you
          arrive moving slower (the climb pays for it). Watch the hollow target: it must start ahead of you by the phase angle
          (behind you, when that's negative) so that you meet at the far side. Then push the outer orbit past about 15.6 times the inner radius and see the total{" "}
          <M>{"\\Delta v"}</M> start to <em>fall</em>.
        </>
      }
      readouts={
        <>
          <Readout label={<M>{"\\Delta v_1"}</M>} value={tr.dv1} unit="km/s" sig={3} />
          <Readout label={<M>{"\\Delta v_2"}</M>} value={tr.dv2} unit="km/s" sig={3} />
          <Readout label={<>Total <M>{"\\Delta v"}</M></>} value={tr.total} unit="km/s" sig={3} tone="accent" />
          <Readout label="Transfer time" value={fmtDuration(tr.tof)} />
        </>
      }
      controls={
        <>
          <ControlRow>
          <Segmented
            label="Preset"
            value={preset}
            onChange={(v) => {
              const p = PRESETS.find((q) => q.key === v);
              if (p) {
                setZ1(p.z1);
                setZ2(p.z2);
                playback.reset();
              }
            }}
            options={PRESETS.map((p) => ({ value: p.key as string, label: p.label }))}
          />
          </ControlRow>
          <Slider label="Start altitude" value={z1} onChange={(v) => { setZ1(v); playback.reset(); }} min={200} max={400000} log step={10} unit="km" format={(v) => Math.round(v).toLocaleString("en-US")} />
          <Slider label="Target altitude" value={z2} onChange={(v) => { setZ2(v); playback.reset(); }} min={200} max={400000} log step={10} unit="km" format={(v) => Math.round(v).toLocaleString("en-US")} />
          <PlayControls playback={playback} label={arrived ? "Replay" : undefined} />
        </>
      }
    >
      <Svg width={W} height={H} label="Hohmann transfer: two circular orbits joined by half an ellipse, with a burn at each end">
        {/* orbits */}
        <circle cx={CX} cy={CY} r={r1 * s} fill="none" stroke={C.s2} strokeWidth={1.6} opacity={0.85} />
        <circle cx={CX} cy={CY} r={r2 * s} fill="none" stroke={C.s3} strokeWidth={1.6} opacity={0.85} />
        <path d={pathFrom(ellipse, true)} fill="none" stroke={C.faint} strokeWidth={1.2} strokeDasharray="4 5" />
        <path d={pathFrom(travelled)} fill="none" stroke={C.accent} strokeWidth={2.6} strokeLinecap="round" />
        {/* Earth, to scale */}
        <circle cx={CX} cy={CY} r={Math.max(3, RE2 * s)} fill={C.surface2} stroke={C.faint} strokeWidth={1} />
        {/* apse line */}
        <line x1={X(-r2)} y1={CY} x2={X(r1)} y2={CY} stroke={C.grid} strokeWidth={1} />
        {/* phase angle arc */}
        {Math.abs(lead) > 0.02 && !arrived && f === 0 && (
          <g>
            <path d={arcPath(CX, CY, arcR, 0, lead)} fill="none" stroke={C.s3} strokeWidth={1.2} />
            <g style={OVER_LINES}>
              <Label x={CX + arcTextR * Math.cos(lead / 2)} y={CY - arcTextR * Math.sin(lead / 2)} size={11} color={C.s3} mono>
                {`${formatNumber(lead / (Math.PI / 180), ".0f")}°`}
              </Label>
            </g>
          </g>
        )}
        {/* burns */}
        {!same && (
          <>
            <Arrow x1={b1.x} y1={b1.y} x2={b1.x} y2={b1.y + dir1 * len(tr.dv1)} color={C.accent} />
            <Arrow x1={b2.x} y1={b2.y} x2={b2.x} y2={b2.y + dir2 * len(tr.dv2)} color={C.accent} />
          </>
        )}
        {/* target and spacecraft */}
        <circle cx={X(tgt.x)} cy={Y(tgt.y)} r={6} fill={C.bg} stroke={C.s3} strokeWidth={2} />
        <circle cx={X(sc.x)} cy={Y(sc.y)} r={5.5} fill={C.accent} />
        {/* the burns' names, on the side away from the Earth and past the dot */}
        {!same && (
          <g style={OVER_LINES}>
            <Label x={b1.x + 10} y={b1.y + dir1 * Math.max(18, len(tr.dv1) - 6)} anchor="start" color={C.accent}>Δv₁</Label>
            <Label x={b2.x - 10} y={b2.y + dir2 * Math.max(18, len(tr.dv2) - 6)} anchor="end" color={C.accent}>Δv₂</Label>
          </g>
        )}
        {/* text */}
        <Label x={14} y={18} anchor="start" size={12} color={C.s2}>{`start: circular, ${v1.toFixed(2)} km/s`}</Label>
        <Label x={14} y={36} anchor="start" size={12} color={C.s3}>{`target: circular, ${v2.toFixed(2)} km/s`}</Label>
        <Label x={14} y={54} anchor="start" size={12} color={C.faint}>{`transfer: a = ${Math.round(tr.a).toLocaleString("en-US")} km`}</Label>
        <Label x={14} y={72} anchor="start" size={12} color={C.faint}>{`e = ${e.toFixed(3)}`}</Label>
        <Label x={W - 14} y={18} anchor="end" size={12} mono color={C.muted}>{`t = ${fmtDuration(tau)}`}</Label>
        <Label x={W - 14} y={36} anchor="end" size={11} color={C.faint}>{same ? "same orbit, no burns" : raising ? "both burns prograde" : "both burns retrograde"}</Label>
        <Label x={W - 14} y={54} anchor="end" size={11} color={C.faint}>{`outer / inner radius: ${(Math.max(r1, r2) / Math.min(r1, r2)).toPrecision(3)}`}</Label>
        <Label x={W - 14} y={H - 14} anchor="end" size={11} color={C.faint}>{`phase angle at burn 1: ${formatNumber(lead / (Math.PI / 180), ".1f")}°`}</Label>
        <Label x={14} y={H - 14} anchor="start" size={11} color={C.faint}>Earth and orbits to scale</Label>
      </Svg>
    </Figure>
  );
}
