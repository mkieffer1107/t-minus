import { useMemo, useState } from "react";
import { Button, C, Figure, Label, M, Plot, Readout, Slider, Svg, clamp, formatNumber } from "../lib";
import { J2_EARTH, MU2, RE2, SSO_RATE } from "./_orbits2-util";

/**
 * Nodal regression and Sun-synchronous orbit design.
 * dΩ/dt = −(3/2) J2 (R/a)² n cos i for a circular orbit. Top: the orbit plane (drawn as its projection on the
 * equator) at eight points of Earth's year, seen from above the Sun. Bottom: dΩ/dt against inclination.
 * Earth's axial tilt is ignored in the sketch. Units: km, s, degrees.
 */
const DAY = 86400;
const YEAR = 365.2422;
const SSO_DEG_DAY = (SSO_RATE * DAY * 180) / Math.PI; // 0.9856

function nodeRate(z: number, iDeg: number) {
  const a = RE2 + z;
  const n = Math.sqrt(MU2 / (a * a * a));
  return -1.5 * J2_EARTH * (RE2 / a) ** 2 * n * Math.cos((iDeg * Math.PI) / 180); // rad/s
}

function ssoInclination(z: number) {
  const a = RE2 + z;
  const n = Math.sqrt(MU2 / (a * a * a));
  const c = -SSO_RATE / (1.5 * J2_EARTH * (RE2 / a) ** 2 * n);
  return (Math.acos(clamp(c, -1, 1)) * 180) / Math.PI;
}

/** Fixed decimals with a real minus sign, a plus sign when positive, and "0.0" (not "−0.0") for what rounds to zero. */
const signed = (x: number, decimals: number) => `${Number(x.toFixed(decimals)) > 0 ? "+" : ""}${formatNumber(x, `.${decimals}f`)}`;

const W = 640;
const H = 330;
const SUN = { x: W / 2, y: H / 2 };
const RING = 128;

export default function SunSyncDesigner({ z: z0 = 700, i: i0 = 90 }: { z?: number; i?: number }) {
  const [z, setZ] = useState(clamp(z0, 200, 1500));
  const [inc, setInc] = useState(clamp(i0, 0, 180));

  const rateDeg = (nodeRate(z, inc) * DAY * 180) / Math.PI; // °/day
  const iSso = ssoInclination(z);
  const drift90 = (rateDeg - SSO_DEG_DAY) * 90; // node relative to the Sun after 90 days, degrees
  const isSso = Math.abs(rateDeg - SSO_DEG_DAY) < 0.01;

  const curve = useMemo(() => {
    const pts: [number, number][] = [];
    for (let k = 0; k <= 180; k++) pts.push([k, (nodeRate(z, k) * DAY * 180) / Math.PI]);
    return pts;
  }, [z]);

  // Eight snapshots through the year. Node line starts perpendicular to the Sun line (a dawn–dusk orbit).
  const snaps = useMemo(() => {
    const out: { ex: number; ey: number; node: number; rel: number }[] = [];
    for (let k = 0; k < 8; k++) {
      const d = (k * YEAR) / 8;
      const lam = (2 * Math.PI * d) / YEAR; // Earth's position angle around the Sun
      // The node line's direction in inertial space: perpendicular to the Sun line at day 0, then turning at dΩ/dt.
      const node = Math.PI / 2 + nodeRate(z, inc) * d * DAY;
      out.push({ ex: SUN.x + RING * Math.cos(lam), ey: SUN.y - RING * Math.sin(lam), node, rel: node - lam });
    }
    return out;
  }, [z, inc]);

  const cosi = Math.abs(Math.cos((inc * Math.PI) / 180));
  const L = 26; // drawn orbit radius, px

  return (
    <Figure
      title="Designing a Sun-synchronous orbit"
      caption={
        <>
          The top view shows the orbit plane at eight moments in Earth's year, seen from above the Sun. A polar orbit (the
          start, <M>{"i = 90^\\circ"}</M>) keeps its plane fixed in space while Earth goes around, so the lighting changes through
          the year; below 90° the plane drifts the wrong way, to the west. Find the inclination where the
          plane turns exactly once a year with the Sun (<M>{"+0.9856^\\circ"}</M>/day): it is slightly <em>retrograde</em>.
          Then change the altitude and see how that inclination moves. (Earth's axial tilt is ignored in the sketch.)
        </>
      }
      readouts={
        <>
          <Readout label={<M>{"\\dot\\Omega"}</M>} value={formatNumber(rateDeg, ".3f")} unit="°/day" tone={isSso ? "good" : "accent"} />
          <Readout label="Sun-sync inclination here" value={iSso.toFixed(2)} unit="°" />
          <Readout label="Node vs Sun after 90 days" value={signed(drift90, 1)} unit="°" tone={isSso ? "good" : "default"} />
        </>
      }
      controls={
        <>
          <Slider label="Altitude" value={z} onChange={setZ} min={200} max={1500} step={10} unit="km" />
          <Slider label="Inclination" value={inc} onChange={setInc} min={0} max={180} step={0.05} unit="°" format={(v) => v.toFixed(2)} />
          <Button onClick={() => setInc(Number(iSso.toFixed(2)))}>Make it Sun-synchronous</Button>
        </>
      }
    >
      <Svg width={W} height={H} label="Orbit plane orientation through the year relative to the Sun">
        <circle cx={SUN.x} cy={SUN.y} r={RING} fill="none" stroke={C.grid} strokeWidth={1.2} strokeDasharray="3 5" />
        <circle cx={SUN.x} cy={SUN.y} r={14} fill={C.warn} opacity={0.9} />
        <Label x={SUN.x} y={SUN.y + 28} size={11} color={C.faint}>Sun</Label>
        {snaps.map((s, k) => {
          const ux = Math.cos(s.node);
          const uy = -Math.sin(s.node);
          // projected orbit: ellipse with major axis along the node line, minor axis L·|cos i|
          const angle = (Math.atan2(uy, ux) * 180) / Math.PI;
          const toSun = Math.atan2(SUN.y - s.ey, SUN.x - s.ex);
          return (
            <g key={k}>
              <line x1={s.ex} y1={s.ey} x2={s.ex + 18 * Math.cos(toSun)} y2={s.ey + 18 * Math.sin(toSun)} stroke={C.warn} strokeWidth={1} opacity={0.5} />
              <ellipse cx={s.ex} cy={s.ey} rx={L} ry={Math.max(0.8, L * cosi)} transform={`rotate(${angle} ${s.ex} ${s.ey})`} fill="none" stroke={C.accent} strokeWidth={1.6} />
              <line x1={s.ex - L * ux} y1={s.ey - L * uy} x2={s.ex + L * ux} y2={s.ey + L * uy} stroke={C.accent} strokeWidth={1} opacity={0.45} />
              <circle cx={s.ex} cy={s.ey} r={6} fill={C.s2} />
            </g>
          );
        })}
        <Label x={14} y={18} anchor="start" size={12} color={C.muted}>{`z = ${formatNumber(z, "int")} km, i = ${inc.toFixed(2)}°`}</Label>
        {/* Corner notes stay short (two lines where needed) so they clear the orbits at twelve and six o'clock on a phone. */}
        <Label x={14} y={H - 30} anchor="start" size={11} color={C.faint}>each orbit seen from above;</Label>
        <Label x={14} y={H - 14} anchor="start" size={11} color={C.faint}>the line across it is its line of nodes</Label>
        {isSso && (
          <Label x={W - 14} y={18} anchor="end" size={12} color={C.good}>
            Sun-synchronous:
          </Label>
        )}
        <Label x={W - 14} y={isSso ? 34 : 18} anchor="end" size={12} color={isSso ? C.good : C.faint}>
          {isSso
            ? "plane keeps its angle to the Sun"
            : Math.abs(rateDeg) < 0.005
              ? "plane stays fixed in space"
              : rateDeg < 0
                ? "plane turns westward (regresses)"
                : "plane turns eastward"}
        </Label>
      </Svg>
      <Plot
        height={210}
        x={{ label: "Inclination i (°)", domain: [0, 180] }}
        y={{ label: "dΩ/dt (°/day)" }}
        series={[{ points: curve, color: 1 }]}
        lines={[{ y: SSO_DEG_DAY, label: "Sun-synchronous", color: C.good, dashed: true }, { y: 0 }]}
        // No label on the marker: its value is the first readout, and here it would lie on the Sun-synchronous line.
        markers={[{ x: inc, y: rateDeg, color: 1 }]}
      />
    </Figure>
  );
}
