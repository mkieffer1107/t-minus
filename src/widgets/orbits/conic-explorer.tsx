import { useId, useMemo, useState, type CSSProperties } from "react";
import { Arrow, Button, C, ControlRow, Figure, Label, M, Readout, Slider, Svg, clamp, pathFrom } from "../lib";
import { MU, conicPolyline, fx, km } from "./_orbitsa-geom";
import { perifocalVelocity, viewAt } from "./_orbits1-plane";

const W = 640;
const H = 400;
/** Earth's mean radius, km (drawn to scale). */
const R_BODY = 6371;
/** Screen position of the focus (the Earth's centre) and the drawing scale. */
const FX = 430;
const FY = 200;
const K = 1 / 160; // px per km
/** Room for the labels that get out of each other's way, as wide as they are on a phone. */
const SPEED_W = 66;
const APSE_W = 64;
const P_W = 96;

/** Lettering that may fall on a dashed asymptote: the page colour behind it interrupts the line. */
const OVER_LINES: CSSProperties = { paintOrder: "stroke", stroke: C.surface, strokeWidth: 4, strokeLinejoin: "round" };

type Kind = "circle" | "ellipse" | "parabola" | "hyperbola";
const kindOf = (e: number): Kind => (e < 0.005 ? "circle" : Math.abs(e - 1) < 0.005 ? "parabola" : e < 1 ? "ellipse" : "hyperbola");

/**
 * One formula, four curves: r = p / (1 + e cos ν) with the focus at the Earth's centre.
 * Eccentricity and periapsis radius are the controls. With `mode="speed"` a spacecraft rides the
 * curve and the vis-viva speed is compared with the local circular and escape speeds.
 */
export default function ConicExplorer({ e: e0 = 0.5, rp: rp0 = 8000, mode = "shape" }: { e?: number; rp?: number; mode?: "shape" | "speed" }) {
  const clipId = useId().replace(/:/g, "");
  const [eRaw, setE] = useState(clamp(e0, 0, 2));
  const [rp, setRp] = useState(clamp(rp0, 6700, 20000));
  const [nuDeg, setNu] = useState(60);
  const kind = kindOf(eRaw);
  // Snap to the exact special cases so the readouts say "circle" and "parabola" honestly.
  const e = kind === "circle" ? 0 : kind === "parabola" ? 1 : eRaw;
  const p = rp * (1 + e);
  const a = kind === "parabola" ? Infinity : p / (1 - e * e); // negative for hyperbolas
  const ra = e < 1 ? p / (1 - e) : Infinity;
  const eps = (-MU * (1 - e * e)) / (2 * p); // km²/s² = MJ/kg
  const vInf = e > 1 ? Math.sqrt(2 * eps) : 0;
  const nuMax = e < 1 ? Math.PI : Math.acos(-1 / e);

  const view = viewAt(FX, FY, K);
  const curve = useMemo(() => pathFrom(conicPolyline(p, e, 400_000, 360).map(([x, y]) => [view.sx(x), view.sy(y)] as [number, number]), e < 1 && p / (1 - e) <= 400_000), [p, e]);

  // The spacecraft (speed mode).
  const nuLim = (nuMax * 180) / Math.PI - (e < 1 ? 0 : 4);
  const nu = (clamp(nuDeg, -nuLim, nuLim) * Math.PI) / 180;
  const r = p / (1 + e * Math.cos(nu));
  const sx = view.sx(r * Math.cos(nu));
  const sy = view.sy(r * Math.sin(nu));
  const v = Math.sqrt(Math.max(0, MU * (2 / r - (Number.isFinite(a) ? 1 / a : 0))));
  const vCirc = Math.sqrt(MU / r);
  const vEsc = Math.SQRT2 * vCirc;
  const [dvx, dvy] = perifocalVelocity(e, nu);
  // Never zero where the spacecraft can go: a parabola's velocity vanishes only at ν = 180°, 4° beyond the slider's stop.
  const dl = Math.max(1e-9, Math.hypot(dvx, dvy));
  // Direction of travel on the screen (y down); the outside of the orbit is on its right-hand side, (−uy, ux).
  const ux = dvx / dl;
  const uy = -dvy / dl;
  // Arrow length ∝ speed, shortened if needed so its head stays inside the drawing.
  const arrowPx = (() => {
    const fitX = ux > 0 ? (W - 10 - sx) / ux : ux < 0 ? (sx - 10) / -ux : Infinity;
    const fitY = uy > 0 ? (H - 22 - sy) / uy : uy < 0 ? (sy - 22) / -uy : Infinity;
    return Math.max(18, Math.min(12 * v, fitX, fitY));
  })();
  const tip = { x: sx + ux * arrowPx, y: sy + uy * arrowPx };
  // The speed is written beside the tip, outside the orbit, where neither the arrow nor the curve runs.
  const speedAt = (() => {
    const y = tip.y + ux * 8;
    // Centered over a nearly level arrow; on the side its shaft climbs toward, only over a very level one.
    if (Math.abs(uy) < (ux * uy < 0 ? 0.2 : 0.6)) return { x: tip.x - uy * 14, y: tip.y + ux * 14, anchor: "middle" as const, x0: tip.x - uy * 14 - SPEED_W / 2 };
    const right = uy < 0 || tip.x - 8 - SPEED_W < 4;
    return right
      ? { x: tip.x + (uy < 0 ? -uy * 8 : 16), y, anchor: "start" as const, x0: tip.x }
      : { x: tip.x - uy * 8, y, anchor: "end" as const, x0: tip.x - SPEED_W };
  })();
  // Is a line of lettering from x0 to x1 at height y clear of the arrow and its number?
  const clear = (x0: number, x1: number, y: number) =>
    mode !== "speed" ||
    (!(speedAt.x0 < x1 && speedAt.x0 + SPEED_W + 8 > x0 && Math.abs(speedAt.y - y) < 14) &&
      Array.from({ length: 25 }, (_, i) => i / 24).every((f) => {
        const x = sx + (tip.x - sx) * f;
        return x < x0 - 4 || x > x1 + 4 || Math.abs(sy + (tip.y - sy) * f - y) > 9;
      }));

  const periX = view.sx(rp);
  const apoX = view.sx(-ra);
  const apoOnScreen = Number.isFinite(ra) && apoX > 12;
  const centreX = e < 1 ? view.sx(rp - a) : e > 1 ? view.sx(rp + Math.abs(a)) : NaN;
  const emptyX = 2 * centreX - FX;
  // Below the axis, unless the velocity arrow is in the way: then above it, or a little further out.
  const periAt = [
    { x: periX + 8, y: FY + 14 },
    { x: periX + 8, y: FY - 14 },
    { x: periX + 30, y: FY + 14 },
  ].find((s) => clear(s.x, s.x + APSE_W, s.y)) ?? { x: periX + 8, y: FY + 14 };
  const apoLeft = apoX > 70;
  const apoY = [FY + 14, FY - 14].find((y) => (apoLeft ? clear(apoX - 8 - APSE_W, apoX - 8, y) : clear(apoX + 8, apoX + 8 + APSE_W, y))) ?? FY + 14;

  // The semi-latus rectum's label: inside the orbit, left of its line, wherever the curve leaves room; else outside, above its top.
  const pTop = view.sy(p);
  const earthTop = FY - R_BODY * K;
  const pMid = (Math.max(0, pTop) + earthTop) / 2;
  const pInside = (() => {
    const x = -(P_W + 10) / K;
    const y = (FY - pMid + 7) / K;
    return pMid + 8 < earthTop && Math.hypot(x, y) < p - e * x;
  })();
  // The bar marking a sits just above the top of the ellipse; when the ellipse reaches the top of the drawing, below the Earth.
  const aAbove = view.sy(e < 1 ? a * Math.sqrt(1 - e * e) : 0) - 14;
  const aBarY = aAbove >= 24 ? aAbove : FY + R_BODY * K + 22;

  const name = { circle: "Circle", ellipse: "Ellipse", parabola: "Parabola", hyperbola: "Hyperbola" }[kind];
  const tone = kind === "hyperbola" ? "warn" : kind === "parabola" ? "bad" : "good";

  // Hyperbola asymptotes, through the centre at angles ±ν∞ from the apse line.
  const asym =
    kind === "hyperbola"
      ? [1, -1].map((s) => {
          const L = 2000;
          const cx = centreX;
          return { x1: cx, y1: FY, x2: cx + L * Math.cos(nuMax), y2: FY - s * L * Math.sin(nuMax) };
        })
      : [];

  return (
    <Figure
      title={mode === "speed" ? "Speed around a conic orbit" : "One equation, four orbits"}
      caption={
        mode === "speed" ? (
          <>
            Slide the spacecraft around the orbit. Its speed always comes from <M>{"v^2 = \\mu(2/r - 1/a)"}</M>. Compare it with the
            speed a <em>circular</em> orbit would need at the same radius, and the escape speed there. On an ellipse the craft is
            faster than circular at periapsis and slower at apoapsis; raise <M>{"e"}</M> past 1 and it beats the local escape speed
            everywhere.
          </>
        ) : (
          <>
            Drag the eccentricity from 0 to 2 and watch the circle stretch into ellipses, open into a parabola at exactly{" "}
            <M>{"e = 1"}</M>, then flatten into ever more open hyperbolas. The periapsis stays put: every curve passes the same closest
            point. The Earth sits at a focus, drawn to scale.
          </>
        )
      }
      readouts={
        mode === "speed" ? (
          <>
            <Readout label={<>Radius <M>{"r"}</M></>} value={km(r)} unit="km" />
            <Readout label={<>Speed <M>{"v"}</M></>} value={v} unit="km/s" sig={3} tone="accent" />
            <Readout label="Circular speed here" value={vCirc} unit="km/s" sig={3} />
            <Readout label="Escape speed here" value={vEsc} unit="km/s" sig={3} />
          </>
        ) : (
          <>
            <Readout label="Orbit" value={name} tone={tone} />
            <Readout label={<>Semi-major axis <M>{"a"}</M></>} value={Number.isFinite(a) ? km(a) : "∞"} unit="km" />
            <Readout label={<>Apoapsis <M>{"r_a"}</M></>} value={Number.isFinite(ra) ? km(ra) : "∞ (never returns)"} unit={Number.isFinite(ra) ? "km" : undefined} />
            <Readout label={<>Energy <M>{"\\varepsilon"}</M></>} value={fx(eps, 2)} unit="MJ/kg" tone={eps < 0 ? "default" : "warn"} />
          </>
        )
      }
      controls={
        <>
          <Slider label={<>Eccentricity <M>{"e"}</M></>} value={eRaw} onChange={setE} min={0} max={2} step={0.01} format={(x) => x.toFixed(2)} />
          <Slider label={<>Periapsis radius <M>{"r_p"}</M></>} value={rp} onChange={setRp} min={6700} max={20000} step={100} unit="km" format={(x) => km(x)} />
          {mode === "speed" && (
            <Slider label={<>True anomaly <M>{"\\nu"}</M></>} value={nuDeg} onChange={setNu} min={-180} max={180} step={1} unit="°" format={(x) => fx(clamp(x, -nuLim, nuLim), 0)} />
          )}
          <ControlRow>
            <Button onClick={() => setE(0)}>Circle</Button>
            <Button onClick={() => setE(0.7)}>Ellipse</Button>
            <Button onClick={() => setE(1)}>Parabola</Button>
            <Button onClick={() => setE(1.5)}>Hyperbola</Button>
          </ControlRow>
        </>
      }
    >
      <Svg width={W} height={H} label={`An orbit around the Earth with eccentricity ${e.toFixed(2)} (${kind})`}>
        <defs>
          <clipPath id={clipId}>
            <rect x={0} y={0} width={W} height={H} />
          </clipPath>
        </defs>
        <g clipPath={`url(#${clipId})`}>
          <line x1={0} y1={FY} x2={W} y2={FY} stroke={C.grid} strokeWidth={1} strokeDasharray="4 4" />
          {asym.map((l, i) => (
            <line key={i} {...l} stroke={C.faint} strokeWidth={1} strokeDasharray="6 5" />
          ))}
          <path d={curve} fill="none" stroke={C.accent} strokeWidth={2.6} strokeLinejoin="round" />
          <circle cx={FX} cy={FY} r={R_BODY * K} fill={C.s2} fillOpacity={0.35} stroke={C.s2} strokeWidth={1.2} />
          {mode === "speed" && <line x1={FX} y1={FY} x2={sx} y2={sy} stroke={C.muted} strokeWidth={1.2} strokeDasharray="3 3" />}

          {/* semi-latus rectum: from the focus straight up to the curve */}
          {mode === "shape" && (
            <>
              <line x1={FX} y1={FY} x2={FX} y2={pTop} stroke={C.s3} strokeWidth={1.6} />
              <Label x={pInside ? FX - 6 : FX + 6} y={pInside ? pMid : pTop - 8} anchor={pInside ? "end" : "start"} color={C.s3} size={12}>p = {km(p)} km</Label>
            </>
          )}

          {/* centre and empty focus of an ellipse */}
          {kind === "ellipse" && centreX > 8 && FX - centreX > 36 && (
            <>
              <circle cx={centreX} cy={FY} r={3} fill={C.muted} />
              {emptyX > 8 && <circle cx={emptyX} cy={FY} r={4} fill="none" stroke={C.muted} strokeWidth={1.4} />}
              {/* the names, kept off the Earth's disk and off the curve */}
              <g style={OVER_LINES}>
                <Label x={Math.min(centreX, FX - R_BODY * K - 23)} y={FY + 14} size={11} color={C.muted}>center</Label>
                {emptyX > 8 && <Label x={Math.max(emptyX, (apoOnScreen ? apoX : 0) + 44)} y={apoOnScreen ? FY - 14 : FY + 14} size={11} color={C.muted}>empty focus</Label>}
              </g>
              {mode === "shape" && (
                <>
                  <line x1={centreX} y1={aBarY} x2={periX} y2={aBarY} stroke={C.s4} strokeWidth={1.2} />
                  <line x1={centreX} y1={aBarY - 6} x2={centreX} y2={aBarY + 6} stroke={C.s4} strokeWidth={1.2} />
                  <line x1={periX} y1={aBarY - 6} x2={periX} y2={aBarY + 6} stroke={C.s4} strokeWidth={1.2} />
                  <Label x={(centreX + periX) / 2} y={aBarY < FY ? aBarY - 12 : aBarY + 13} color={C.s4} size={12}>a</Label>
                </>
              )}
            </>
          )}

          <circle cx={periX} cy={FY} r={4.5} fill={C.accent} />
          <g style={OVER_LINES}>
            <Label x={periAt.x} y={periAt.y} anchor="start" size={12}>periapsis</Label>
          </g>
          {apoOnScreen && (
            <>
              <circle cx={apoX} cy={FY} r={4.5} fill={C.accent} />
              <Label x={apoLeft ? apoX - 8 : apoX + 8} y={apoY} anchor={apoLeft ? "end" : "start"} size={12}>apoapsis</Label>
            </>
          )}
          {Number.isFinite(ra) && !apoOnScreen && (
            <Label x={14} y={FY - 12} anchor="start" size={12} color={C.muted}>← apoapsis off-screen, {km(ra)} km</Label>
          )}

          {mode === "speed" && (
            <>
              <Arrow x1={sx} y1={sy} x2={tip.x} y2={tip.y} color={C.accent2} />
              {/* only while the spacecraft itself is in the drawing */}
              {sx > 0 && sx < W && sy > 0 && sy < H && (
                <g style={OVER_LINES}>
                  <Label x={speedAt.x} y={speedAt.y} anchor={speedAt.anchor} color={C.accent2}>{v.toFixed(2)} km/s</Label>
                </g>
              )}
              <circle cx={sx} cy={sy} r={6} fill={C.accent2} stroke={C.surface} strokeWidth={2} />
            </>
          )}
        </g>
        {/* top-left: the corner the curves almost never reach */}
        <Label x={10} y={14} anchor="start" size={11} color={C.faint}>
          Earth and orbit to scale
        </Label>
        {kind === "hyperbola" && (
          <Label x={10} y={31} anchor="start" size={11} color={C.faint}>
            dashed: asymptotes · v∞ = {vInf.toFixed(2)} km/s
          </Label>
        )}
      </Svg>
    </Figure>
  );
}
