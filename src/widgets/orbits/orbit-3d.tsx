import { useMemo, useState, type CSSProperties } from "react";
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
/** Lettering over thin lines: a rim of the paper's color round the letters interrupts the lines. */
const OVER_LINES: CSSProperties = { paintOrder: "stroke", stroke: C.surface, strokeWidth: 4, strokeLinejoin: "round" };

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
  // The two directions i is measured between: along the equator and along the orbit's plane, both square to the node line.
  const incLegs = [add3(AN, scale3(east, 0.2 * reach)), AN, add3(AN, scale3(inPlane90, 0.2 * reach))];
  const [raanNear, raanFar] = splitPath(cam, raanArc, depthClass, 2);
  const [argpNear, argpFar] = splitPath(cam, argpArc, depthClass, 2);
  // At i = 0 (or 180°) the orbit lies in the equator: there is no line of nodes, Ω and ω are undefined,
  // and only their sum means anything (at 180°, where ω runs westward, their difference): it still places periapsis.
  const noNode = Math.abs(Math.sin(inc)) < 0.009;
  // At e = 0 there is no periapsis either, and ω is only where the clock starts.
  const circle = e < 0.005;
  const plusMinus = incDeg > 90 ? "−" : "+";
  const note = noNode
    ? circle
      ? `i = ${fx(incDeg, 0)}°, e = 0: no node, no periapsis; only Ω ${plusMinus} ω ${plusMinus} ν means anything`
      : `i = ${fx(incDeg, 0)}°: no node, so only Ω ${plusMinus} ω means anything`
    : circle
      ? "e = 0: no periapsis, so ω only sets where the spacecraft starts"
      : "";

  // Lettering stands on the outer side of what it names. A direction on the screen, from one point through another:
  const away = (from: { x: number; y: number }, q: { x: number; y: number }) => {
    const l = Math.hypot(q.x - from.x, q.y - from.y) || 1;
    return [(q.x - from.x) / l, (q.y - from.y) / l] as const;
  };
  const centre = { x: cam.cx, y: cam.cy };
  // Labels are placed one after another; one that would land on an earlier one, on a dot (the node, or periapsis, where the
  // spacecraft starts) or on one of the `lines` takes its next choice.
  type Spot = { x: number; y: number; anchor?: "start" | "end" };
  const taken: (readonly [left: number, right: number, y: number])[] = [];
  const dots = [P(peri), ...(noNode ? [] : [P(AN)])];
  const place = (w: number, spots: Spot[], lines: { x: number; y: number }[] = []) => {
    const box = (s: Spot) => {
      const left = s.x - (s.anchor === "start" ? 0 : s.anchor === "end" ? w : w / 2);
      return [left, left + w, s.y] as const;
    };
    const free = (s: Spot) => {
      const [l, r, y] = box(s);
      return taken.every(([a, b, c]) => r < a || l > b || Math.abs(y - c) > 14);
    };
    const offDots = (s: Spot) => {
      const [l, r, y] = box(s);
      return free(s) && dots.every((q) => q.x < l - 6 || q.x > r + 6 || Math.abs(y - q.y) > 10);
    };
    const s =
      spots.find((s) => offDots(s) && lines.every((q) => Math.hypot(q.x - s.x, q.y - s.y) > 9)) ?? spots.find(offDots) ?? spots.find(free) ?? spots[0]!;
    taken.push(box(s));
    return s;
  };
  // An arc's letter: beside its middle, or, if the globe covers that, beside the part that stands farthest out.
  // Its other choices are elsewhere along the arc, then on the inner side, then farther from the line.
  const arcs = [raanArc, argpArc, ...(noNode ? [] : [incArc])].flat().map(P);
  const letterAt = (pts: Vec3[], from = centre, clear = RE * cam.scale + 6) => {
    const on = pts.map(P);
    const last = on.length - 1;
    const far = on.map((q) => Math.hypot(q.x - from.x, q.y - from.y));
    let k = Math.floor(on.length / 2);
    if (far[k]! < clear) for (let j = Math.floor(on.length / 4); j < (3 * on.length) / 4; j++) if (far[j]! > far[k]!) k = j;
    const beside = (j: number, gap: number) => {
      const q = on[j]!;
      const [tx, ty] = away(on[Math.max(0, j - 1)]!, on[Math.min(last, j + 1)]!);
      const out = (q.x - from.x) * ty - (q.y - from.y) * tx < 0 ? -gap : gap;
      return { x: q.x + out * ty, y: q.y - out * tx };
    };
    const along = [k, ...[0.7, 0.3, 0.85, 0.15].map((f) => Math.round(f * last)).filter((j) => far[j]! >= clear)];
    return place(14, [12, -12, 20, -20, 28, -28, 36, -36].flatMap((gap) => along.map((j) => beside(j, gap))), arcs);
  };
  // A point's name: beyond the point and beyond the end of the arc that leads to it, else a line lower or higher.
  const nameAt = (dir: Vec3, r: number, w: number) => {
    const q = P(scale3(dir, r));
    const [ux, uy] = away(centre, q);
    const s: Spot = { x: q.x + 12 * ux, y: q.y + 14 * uy, anchor: ux > 0.35 ? "start" : ux < -0.35 ? "end" : undefined };
    return place(w, [0, 16, -16, 32, -32, 48, -48].map((dy) => ({ ...s, y: s.y + dy })));
  };
  const nodeEnd = Math.max(rAN, arcR * 1.08);
  const xTip = P(scale3(X_HAT, axisLen));
  const zTip = P(scale3(Z_HAT, axisLen * 0.8));
  const xName = place(30, [{ x: xTip.x + 4, y: xTip.y, anchor: "start" }, { x: xTip.x - 4, y: xTip.y, anchor: "end" }]);
  const zName = place(62, [{ x: zTip.x, y: zTip.y - 8 }, { x: zTip.x + 10, y: zTip.y, anchor: "start" }, { x: zTip.x - 10, y: zTip.y, anchor: "end" }]);
  const incLetter = !noNode && inc > 0.08 && letterAt(incArc, P(AN), 0);
  const nodeName = !noNode && nameAt(nHat, nodeEnd, 104);
  const periName = !circle && nameAt(scale3(peri, 1 / rp), Math.max(rp, arcR * 0.86), 62);
  const argpLetter = argp > 0.15 && letterAt(argpArc);
  const raanLetter = raan > 0.15 && letterAt(raanArc);
  const paler = (p: Vec3) => (P(p).d < 0 ? 0.55 : 1); // like the far half of the orbit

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
      // Even steps of eccentric anomaly, not of time: at perigee a long ellipse would show corners.
      const E = (TAU * N_REV * k) / steps;
      const t = (E - e * Math.sin(E)) / n;
      const r = perifocalToInertial(a * (Math.cos(E) - e), a * Math.sqrt(1 - e * e) * Math.sin(E), inc, raan, argp);
      out.push({ lon: wrapPi(Math.atan2(r[1], r[0]) - W_EARTH * t), lat: Math.asin(clamp(r[2] / (a * (1 - e * Math.cos(E))), -1, 1)), t });
    }
    return out;
  }, [a, e, inc, raan, argp, n]);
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

  // Each lap the Earth turns 360°·T/T_sid under the orbit: the track's next lap starts that far west (whole turns dropped).
  const shiftRaw = ((360 * T) / T_SIDEREAL) % 360;
  const shiftText = shiftRaw < 0.05 || shiftRaw > 359.95 ? "0° (repeats)" : `${fx(shiftRaw, 1)}° west`;
  const maxLat = incDeg <= 90 ? incDeg : 180 - incDeg;

  const onPointerDown = useSvgDrag((pt, phase) => {
    if (phase === "start") setDrag({ x: pt.x, y: pt.y, az: view.az, el: view.el });
    else if (phase === "move" && drag) {
      setView({ az: drag.az - (pt.x - drag.x) * 0.008, el: clamp(drag.el + (pt.y - drag.y) * 0.008, -80 * D2R, 80 * D2R) });
    } else if (phase === "end") setDrag(null);
  });

  // The axes leave the globe at its surface; one that points toward us is drawn over the globe, else under it.
  const axis = (dir: Vec3, len: number, near: boolean) => {
    const from = P(scale3(dir, RE));
    const to = P(scale3(dir, len));
    return from.d >= 0 === near && <line x1={from.x} y1={from.y} x2={to.x} y2={to.y} stroke={C.muted} strokeWidth={1.2} />;
  };

  return (
    <Figure
      title="Six numbers, one orbit"
      caption={
        <>
          <M>{"a"}</M> and <M>{"e"}</M> set the size and shape. Three more are rotations: <M>{"\\Omega"}</M> swings the
          ascending node around the equator from the ♈︎ direction, <M>{"i"}</M> tilts the plane about the line of nodes, and{" "}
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
          {/* far side: equatorial disc, axes, far half of the orbit and of the arcs */}
          <path d={discPath} fill={C.s2} fillOpacity={0.06} stroke={C.s2} strokeOpacity={0.35} strokeWidth={1} />
          {axis(X_HAT, axisLen, false)}
          {axis(Z_HAT, axisLen * 0.8, false)}
          <path d={raanFar} fill="none" stroke={C.s3} strokeWidth={2} strokeOpacity={0.55} />
          <path d={argpFar} fill="none" stroke={C.s4} strokeWidth={2} strokeOpacity={0.55} />
          <path d={orbitFar} fill="none" stroke={C.accent} strokeWidth={2} strokeOpacity={0.55} />
          {scFar && <circle cx={scP.x} cy={scP.y} r={4.5} fill={C.accent2} opacity={0.6} />}

          {/* the Earth */}
          <circle cx={cam.cx} cy={cam.cy} r={RE * cam.scale} fill={C.surface2} fillOpacity={0.94} stroke={C.s2} strokeWidth={1.2} />
          <circle cx={cam.cx} cy={cam.cy} r={RE * cam.scale} fill={C.s2} fillOpacity={0.14} />
          <path d={gratNear} fill="none" stroke={C.s2} strokeOpacity={0.35} strokeWidth={0.8} />
          <path d={equatorNear} fill="none" stroke={C.s2} strokeOpacity={0.8} strokeWidth={1.3} />
          <path d={greenwich} fill="none" stroke={C.s2} strokeOpacity={0.8} strokeWidth={1.3} strokeDasharray="3 2" />

          {/* near side */}
          {axis(X_HAT, axisLen, true)}
          {axis(Z_HAT, axisLen * 0.8, true)}
          <path d={orbitNear} fill="none" stroke={C.accent} strokeWidth={2.4} />
          {!noNode && <line x1={P(DN).x} y1={P(DN).y} x2={P(scale3(nHat, nodeEnd)).x} y2={P(scale3(nHat, nodeEnd)).y} stroke={C.s3} strokeWidth={1.2} strokeDasharray="5 4" />}
          <path d={raanNear} fill="none" stroke={C.s3} strokeWidth={2} />
          <path d={argpNear} fill="none" stroke={C.s4} strokeWidth={2} />
          {!noNode && (
            <>
              <g opacity={paler(AN)} fill="none" stroke={C.s5}>
                <path d={arcPathOf(incLegs)} strokeWidth={1} />
                <path d={arcPathOf(incArc)} strokeWidth={2} />
              </g>
              <circle cx={P(AN).x} cy={P(AN).y} r={4.5} fill={C.s3} opacity={paler(AN)} />
            </>
          )}
          {!circle && <circle cx={P(peri).x} cy={P(peri).y} r={4.5} fill={C.s4} opacity={paler(peri)} />}
          {!scFar && (
            <>
              <line x1={scP.x} y1={scP.y} x2={P(foot).x} y2={P(foot).y} stroke={C.accent2} strokeWidth={1} strokeDasharray="2 2" />
              <circle cx={scP.x} cy={scP.y} r={5.5} fill={C.accent2} stroke={C.surface} strokeWidth={2} />
            </>
          )}
          <g style={OVER_LINES}>
            {raanLetter && <Label {...raanLetter} color={C.s3} size={13} bold>Ω</Label>}
            {argpLetter && <Label {...argpLetter} color={C.s4} size={13} bold>ω</Label>}
            {incLetter && <Label {...incLetter} color={C.s5} size={13} bold>i</Label>}
            {nodeName && <Label {...nodeName} color={C.s3} size={12}>ascending node</Label>}
            {periName && <Label {...periName} color={C.s4} size={12}>periapsis</Label>}
            <Label {...xName} color={C.muted} size={12}>{"♈\uFE0E x"}</Label>
            <Label {...zName} color={C.muted} size={12}>z (north)</Label>
            {note && <Label x={12} y={SCENE_H - 9} anchor="start" size={11} color={noNode ? C.s3 : C.s4}>{note}</Label>}
          </g>
          <Label x={12} y={18} anchor="start" size={11} color={C.faint}>drag to rotate the view</Label>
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
