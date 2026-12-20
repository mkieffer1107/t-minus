import { useMemo, useState } from "react";
import { C, Figure, Label, M, PlayControls, Readout, Slider, Svg, clamp, pathFrom, useSvgDrag, usePlayback } from "../lib";
import {
  D2R, MU, RE, T_SIDEREAL, TAU, W_EARTH, add3, arc3, cross, duration, ellipseAtM, fromLonLat, fx, km, perifocalToInertial, project, scale3, splitPath, wrapPi,
  type Camera, type Vec3,
} from "./_orbitsa-geom";

const W = 640;
const SCENE_H = 370;
const MAP = { x: 70, y: 392, w: 500, h: 250 };
const H = MAP.y + MAP.h + 30;
/** Seconds of animation per orbit, and orbits shown on the ground track. */
const SEC_PER_ORBIT = 8;
const N_REV = 3;
/** Lowest allowed perigee altitude, km. */
const Z_MIN = 150;

const X_HAT: Vec3 = [1, 0, 0];
const Y_HAT: Vec3 = [0, 1, 0];
const Z_HAT: Vec3 = [0, 0, 1];

/**
 * The six classical elements made visible: an orbit around a (spinning) Earth, drawn in 3-D with the
 * three orientation angles marked — Ω in the equator from the vernal-equinox direction to the ascending
 * node, i at the node, ω in the orbit plane from the node to periapsis — and the ground track it traces.
 */
export default function Orbit3D({
  a: a0 = 16_000, e: e0 = 0.3, i: i0 = 50, raan: raan0 = 40, argp: argp0 = 60,
}: { a?: number; e?: number; i?: number; raan?: number; argp?: number }) {
  const [a, setA] = useState(clamp(a0, 6800, 45_000));
  const [eSet, setE] = useState(clamp(e0, 0, 0.8));
  const [incDeg, setInc] = useState(clamp(i0, 0, 180));
  const [raanDeg, setRaan] = useState(clamp(raan0, 0, 360));
  const [argpDeg, setArgp] = useState(clamp(argp0, 0, 360));
  const [view, setView] = useState({ az: -20 * D2R, el: 28 * D2R });
  const [drag, setDrag] = useState<{ x: number; y: number; az: number; el: number } | null>(null);
  const pb = usePlayback({ duration: SEC_PER_ORBIT * N_REV, loop: true });

  const eMax = Math.max(0, 1 - (RE + Z_MIN) / a);
  const e = Math.min(eSet, eMax);
  const limited = eSet > eMax + 1e-9;
  const inc = incDeg * D2R;
  const raan = raanDeg * D2R;
  const argp = argpDeg * D2R;
  const T = TAU * Math.sqrt((a * a * a) / MU);
  const rp = a * (1 - e);
  const ra = a * (1 + e);

  // Simulation time: the animation clock scaled so one orbit takes SEC_PER_ORBIT seconds.
  const tau = (pb.t / SEC_PER_ORBIT) * T;
  const spin = W_EARTH * tau; // Earth's rotation angle since t = 0 (Greenwich on +x at t = 0)

  const reach = Math.max(ra, 1.7 * RE);
  const cam: Camera = { az: view.az, el: view.el, scale: 158 / reach, cx: W / 2, cy: SCENE_H / 2 + 6 };
  const P = (p: Vec3) => project(cam, p);

  const inertial = (x: number, y: number) => perifocalToInertial(x, y, inc, raan, argp);
  const orbitPts = useMemo(() => {
    const b = a * Math.sqrt(1 - e * e);
    const pts: Vec3[] = [];
    for (let k = 0; k <= 240; k++) {
      const E = (TAU * k) / 240;
      pts.push(perifocalToInertial(a * (Math.cos(E) - e), b * Math.sin(E), inc, raan, argp));
    }
    return pts;
  }, [a, e, inc, raan, argp]);

  // Split by depth: the far half is drawn before the globe (so the globe hides what it should).
  const depthClass = (p: Vec3) => (P(p).d >= 0 ? 0 : 1);
  const [orbitNear, orbitFar] = splitPath(cam, orbitPts, depthClass, 2);

  const graticule = useMemo(() => {
    const lines: Vec3[][] = [];
    for (let lon = 0; lon < 360; lon += 30) {
      const l: Vec3[] = [];
      for (let lat = -90; lat <= 90; lat += 6) l.push(fromLonLat(lon * D2R + spin, lat * D2R, RE));
      lines.push(l);
    }
    for (let lat = -60; lat <= 60; lat += 30) {
      const l: Vec3[] = [];
      for (let lon = 0; lon <= 360; lon += 6) l.push(fromLonLat(lon * D2R, lat * D2R, RE));
      lines.push(l);
    }
    return lines;
  }, [spin]);
  const gratNear = graticule.map((l) => splitPath(cam, l, depthClass, 2)[0]).join("");
  const equatorNear = splitPath(cam, graticule[12 + 2]!, depthClass, 2)[0];
  const greenwich = splitPath(cam, graticule[0]!, depthClass, 2)[0];

  // Equatorial reference disc and axes.
  const disc = arc3([0, 0, 0], X_HAT, Y_HAT, 1.12 * reach, 0, TAU, 96);
  const discPath = pathFrom(disc.map((p) => [P(p).x, P(p).y] as [number, number]), true);
  const axisLen = 1.18 * reach;

  // Node line, periapsis, angle arcs.
  const nHat: Vec3 = [Math.cos(raan), Math.sin(raan), 0];
  const hHat: Vec3 = [Math.sin(raan) * Math.sin(inc), -Math.cos(raan) * Math.sin(inc), Math.cos(inc)];
  const inPlane90 = cross(hHat, nHat); // in the orbit plane, 90° ahead of the node
  const p_ = a * (1 - e * e);
  const rAN = p_ / (1 + e * Math.cos(-argp));
  const rDN = p_ / (1 + e * Math.cos(Math.PI - argp));
  const AN = scale3(nHat, rAN);
  const DN = scale3(nHat, -rDN);
  const peri = inertial(rp, 0);
  // Angle arcs sit clear of the globe (radius RE) so they are not hidden by it or confused with it.
  const arcR = Math.max(0.42 * reach, 1.5 * RE);
  const arcPathOf = (pts: Vec3[]) => pathFrom(pts.map((p) => [P(p).x, P(p).y] as [number, number]));
  const raanArc = arc3([0, 0, 0], X_HAT, Y_HAT, arcR * 1.08, 0, raan, 64);
  const argpArc = arc3([0, 0, 0], nHat, inPlane90, arcR * 0.86, 0, argp, 64);
  const east: Vec3 = [-Math.sin(raan), Math.cos(raan), 0];
  const incArc = arc3(AN, east, Z_HAT, 0.2 * reach, 0, inc, 32);
  const mid = (pts: Vec3[]) => P(pts[Math.floor(pts.length / 2)]!);
  // At i = 0 (or 180°) the orbit lies in the equator: there is no line of nodes, Ω and ω are undefined,
  // and only their sum, which still places periapsis, means anything.
  const noNode = Math.abs(Math.sin(inc)) < 0.009;
  // The node's name goes on the far side of the node from the Earth's centre, clear of the Ω arc inside it.
  const anLabel = (() => {
    const q = P(AN);
    const dx = q.x - cam.cx;
    const dy = q.y - cam.cy;
    const l = Math.hypot(dx, dy) || 1;
    const ux = dx / l;
    const uy = dy / l;
    return { x: q.x + 10 * ux, y: q.y + 12 * uy + 4, anchor: (ux > 0.35 ? "start" : ux < -0.35 ? "end" : "middle") as "start" | "end" | "middle" };
  })();

  // The spacecraft now.
  const n = TAU / T;
  const st = ellipseAtM(a, e, n * tau);
  const sc = inertial(st.x, st.y);
  const scP = P(sc);
  const scFar = scP.d < 0;
  const foot = scale3(sc, RE / Math.max(st.r, 1));

  // Ground track over N_REV orbits: longitude relative to the rotating Earth, geocentric latitude.
  const track = useMemo(() => {
    const out: { lon: number; lat: number; t: number }[] = [];
    const steps = 720;
    for (let k = 0; k <= steps; k++) {
      const t = (N_REV * T * k) / steps;
      const s = ellipseAtM(a, e, n * t);
      const r = perifocalToInertial(s.x, s.y, inc, raan, argp);
      out.push({ lon: wrapPi(Math.atan2(r[1], r[0]) - W_EARTH * t), lat: Math.asin(clamp(r[2] / s.r, -1, 1)), t });
    }
    return out;
  }, [a, e, inc, raan, argp, T, n]);
  const mx = (lon: number) => MAP.x + ((lon / D2R + 180) / 360) * MAP.w;
  const my = (lat: number) => MAP.y + ((90 - lat / D2R) / 180) * MAP.h;
  const trackPath = (upTo: number) => {
    let d = "";
    let prev: { lon: number } | null = null;
    for (const q of track) {
      if (q.t > upTo) break;
      const jump = prev && Math.abs(q.lon - prev.lon) > Math.PI;
      d += `${!prev || jump ? "M" : "L"}${mx(q.lon).toFixed(1)},${my(q.lat).toFixed(1)}`;
      prev = q;
    }
    return d;
  };
  const tauTrack = tau % (N_REV * T);
  const subLon = wrapPi(Math.atan2(sc[1], sc[0]) - spin);
  const subLat = Math.asin(clamp(sc[2] / st.r, -1, 1));

  // Each lap the Earth turns 360°·T/T_sid under the orbit: the track's next lap starts that far west.
  const shiftRaw = ((360 * T) / T_SIDEREAL) % 360;
  const shiftText = shiftRaw < 0.05 || shiftRaw > 359.95 ? "0° (repeats)" : shiftRaw <= 180 ? `${fx(shiftRaw, 1)}° west` : `${fx(360 - shiftRaw, 1)}° east`;
  const maxLat = incDeg <= 90 ? incDeg : 180 - incDeg;

  const onPointerDown = useSvgDrag((pt, phase) => {
    if (phase === "start") setDrag({ x: pt.x, y: pt.y, az: view.az, el: view.el });
    else if (phase === "move" && drag) {
      setView({ az: drag.az - (pt.x - drag.x) * 0.008, el: clamp(drag.el + (pt.y - drag.y) * 0.008, -80 * D2R, 80 * D2R) });
    } else if (phase === "end") setDrag(null);
  });

  const lbl = (p: Vec3, text: string, color: string, dx = 0, dy = -10, anchor: "start" | "middle" | "end" = "middle") => {
    const q = P(p);
    return (
      <Label x={q.x + dx} y={q.y + dy} color={color} size={12} anchor={anchor}>
        {text}
      </Label>
    );
  };

  return (
    <Figure
      title="Six numbers, one orbit"
      caption={
        <>
          <M>{"a"}</M> and <M>{"e"}</M> set the size and shape. Three more are rotations: <M>{"\\Omega"}</M> swings the
          ascending node round the equator from the ♈︎ direction, <M>{"i"}</M> tilts the plane about the node line, and{" "}
          <M>{"\\omega"}</M> turns the ellipse within its plane. Drag the picture to look from another side, press play, and
          watch the ground track: its highest latitude is the inclination (<M>{"180^\\circ - i"}</M> for a retrograde orbit),
          and each lap lands further west as the Earth turns.
        </>
      }
      readouts={
        <>
          <Readout label={<>Period <M>{"T"}</M></>} value={duration(T)} />
          <Readout label="Perigee × apogee altitude" value={`${km(rp - RE)} × ${km(ra - RE)}`} unit="km" tone={limited ? "warn" : "default"} />
          <Readout label="Each lap starts" value={shiftText} />
          <Readout label="Track reaches latitude" value={`±${fx(maxLat, 0)}°`} tone="accent" />
        </>
      }
      controls={
        <>
          <PlayControls playback={pb} />
          <Slider label={<>Semi-major axis <M>{"a"}</M></>} value={a} onChange={setA} min={6800} max={45_000} log step={50} unit="km" format={(v) => km(v)} />
          <Slider label={<>Eccentricity <M>{"e"}</M>{limited ? " (capped: perigee)" : ""}</>} value={eSet} onChange={setE} min={0} max={0.8} step={0.01} format={(v) => Math.min(v, eMax).toFixed(2)} />
          <Slider label={<>Inclination <M>{"i"}</M></>} value={incDeg} onChange={setInc} min={0} max={180} step={1} unit="°" format={(v) => v.toFixed(0)} />
          <Slider label={<>RAAN <M>{"\\Omega"}</M></>} value={raanDeg} onChange={setRaan} min={0} max={360} step={1} unit="°" format={(v) => v.toFixed(0)} />
          <Slider label={<>Argument of periapsis <M>{"\\omega"}</M></>} value={argpDeg} onChange={setArgp} min={0} max={360} step={1} unit="°" format={(v) => v.toFixed(0)} />
        </>
      }
    >
      <Svg interactive
        width={W}
        height={H}
        label="A three-dimensional orbit around the Earth with its orbital elements marked, above a map of its ground track"
        svgProps={{ style: { touchAction: "none" } }}
      >
        <g onPointerDown={onPointerDown} style={{ cursor: drag ? "grabbing" : "grab" }}>
          <rect x={0} y={0} width={W} height={SCENE_H} fill="transparent" />
          {/* far side: equatorial disc, axes, far half of the orbit */}
          <path d={discPath} fill={C.s2} fillOpacity={0.06} stroke={C.s2} strokeOpacity={0.35} strokeWidth={1} />
          <line x1={P([0, 0, 0]).x} y1={P([0, 0, 0]).y} x2={P(scale3(X_HAT, axisLen)).x} y2={P(scale3(X_HAT, axisLen)).y} stroke={C.muted} strokeWidth={1.2} />
          <line x1={P([0, 0, 0]).x} y1={P([0, 0, 0]).y} x2={P(scale3(Z_HAT, axisLen * 0.8)).x} y2={P(scale3(Z_HAT, axisLen * 0.8)).y} stroke={C.muted} strokeWidth={1.2} />
          <path d={orbitFar} fill="none" stroke={C.accent} strokeWidth={2} strokeOpacity={0.55} />
          {scFar && <circle cx={scP.x} cy={scP.y} r={4.5} fill={C.accent2} opacity={0.6} />}

          {/* the Earth */}
          <circle cx={cam.cx} cy={cam.cy} r={RE * cam.scale} fill={C.surface2} fillOpacity={0.94} stroke={C.s2} strokeWidth={1.2} />
          <circle cx={cam.cx} cy={cam.cy} r={RE * cam.scale} fill={C.s2} fillOpacity={0.14} />
          <path d={gratNear} fill="none" stroke={C.s2} strokeOpacity={0.35} strokeWidth={0.8} />
          <path d={equatorNear} fill="none" stroke={C.s2} strokeOpacity={0.8} strokeWidth={1.3} />
          <path d={greenwich} fill="none" stroke={C.s2} strokeOpacity={0.8} strokeWidth={1.3} strokeDasharray="3 2" />

          {/* near side */}
          <path d={orbitNear} fill="none" stroke={C.accent} strokeWidth={2.4} />
          {!noNode && <line x1={P(DN).x} y1={P(DN).y} x2={P(AN).x} y2={P(AN).y} stroke={C.s3} strokeWidth={1.2} strokeDasharray="5 4" />}
          <path d={arcPathOf(raanArc)} fill="none" stroke={C.s3} strokeWidth={2} />
          <path d={arcPathOf(argpArc)} fill="none" stroke={C.s4} strokeWidth={2} />
          <path d={arcPathOf(incArc)} fill="none" stroke={C.s5} strokeWidth={2} />
          {raan > 0.15 && <Label x={mid(raanArc).x} y={mid(raanArc).y + 12} color={C.s3} size={13} bold>Ω</Label>}
          {argp > 0.15 && <Label x={mid(argpArc).x} y={mid(argpArc).y - 10} color={C.s4} size={13} bold>ω</Label>}
          {inc > 0.08 && <Label x={mid(incArc).x + 10} y={mid(incArc).y - 4} color={C.s5} size={13} bold anchor="start">i</Label>}
          {!noNode && (
            <>
              <circle cx={P(AN).x} cy={P(AN).y} r={4.5} fill={C.s3} />
              <Label x={anLabel.x} y={anLabel.y} color={C.s3} size={12} anchor={anLabel.anchor}>ascending node</Label>
            </>
          )}
          <circle cx={P(peri).x} cy={P(peri).y} r={4.5} fill={C.s4} />
          {lbl(peri, "periapsis", C.s4)}
          {lbl(scale3(X_HAT, axisLen), "♈\uFE0E x", C.muted, 4, 0, "start")}
          {lbl(scale3(Z_HAT, axisLen * 0.8), "z (north)", C.muted, 0, -8)}
          {!scFar && (
            <>
              <line x1={scP.x} y1={scP.y} x2={P(foot).x} y2={P(foot).y} stroke={C.accent2} strokeWidth={1} strokeDasharray="2 2" />
              <circle cx={scP.x} cy={scP.y} r={5.5} fill={C.accent2} stroke={C.surface} strokeWidth={2} />
            </>
          )}
          <Label x={12} y={18} anchor="start" size={11} color={C.faint}>drag to rotate the view</Label>
          {noNode && (
            <Label x={12} y={36} anchor="start" size={11} color={C.s3}>{`i = ${fx(incDeg, 0)}°: no node, so only Ω + ω means anything`}</Label>
          )}
        </g>

        {/* ground-track map */}
        <rect x={MAP.x} y={MAP.y} width={MAP.w} height={MAP.h} fill={C.s2} fillOpacity={0.05} stroke={C.grid} />
        {[-150, -120, -90, -60, -30, 0, 30, 60, 90, 120, 150].map((lon) => (
          <line key={`m${lon}`} x1={mx(lon * D2R)} y1={MAP.y} x2={mx(lon * D2R)} y2={MAP.y + MAP.h} stroke={C.grid} strokeWidth={lon === 0 ? 1.4 : 0.7} />
        ))}
        {[-60, -30, 0, 30, 60].map((lat) => (
          <line key={`p${lat}`} x1={MAP.x} y1={my(lat * D2R)} x2={MAP.x + MAP.w} y2={my(lat * D2R)} stroke={C.grid} strokeWidth={lat === 0 ? 1.4 : 0.7} />
        ))}
        {[-60, -30, 0, 30, 60].map((lat) => (
          <Label key={`l${lat}`} x={MAP.x - 6} y={my(lat * D2R)} anchor="end" size={10} color={C.faint}>{`${fx(lat, 0)}°`}</Label>
        ))}
        {[-180, -90, 0, 90, 180].map((lon) => (
          <Label key={`o${lon}`} x={mx(lon * D2R)} y={MAP.y + MAP.h + 12} size={10} color={C.faint}>{`${fx(lon, 0)}°`}</Label>
        ))}
        {maxLat > 0.5 && (
          <>
            <line x1={MAP.x} y1={my(maxLat * D2R)} x2={MAP.x + MAP.w} y2={my(maxLat * D2R)} stroke={C.s5} strokeDasharray="4 3" strokeWidth={1} />
            <line x1={MAP.x} y1={my(-maxLat * D2R)} x2={MAP.x + MAP.w} y2={my(-maxLat * D2R)} stroke={C.s5} strokeDasharray="4 3" strokeWidth={1} />
          </>
        )}
        <path d={trackPath(Infinity)} fill="none" stroke={C.accent} strokeOpacity={0.3} strokeWidth={1.4} />
        <path d={trackPath(tauTrack)} fill="none" stroke={C.accent} strokeWidth={2} />
        <circle cx={mx(subLon)} cy={my(subLat)} r={5} fill={C.accent2} stroke={C.surface} strokeWidth={2} />
        <Label x={MAP.x} y={MAP.y - 10} anchor="start" size={12} color={C.muted}>Ground track, {N_REV} orbits (longitude 0° = dashed meridian on the globe)</Label>
      </Svg>
    </Figure>
  );
}
