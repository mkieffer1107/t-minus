import { useId, useMemo, useState } from "react";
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
  const dl = Math.hypot(dvx, dvy);
  // Arrow length ∝ speed, shortened if needed so its head (and label) stay inside the drawing.
  const arrowPx = (() => {
    const L = 12 * v;
    if (dl <= 0) return L;
    const ux = dvx / dl;
    const uy = -dvy / dl;
    const fitX = ux > 0 ? (W - 40 - sx) / ux : ux < 0 ? (sx - 40) / -ux : Infinity;
    const fitY = uy > 0 ? (H - 30 - sy) / uy : uy < 0 ? (sy - 30) / -uy : Infinity;
    return Math.max(18, Math.min(L, fitX, fitY));
  })();

  const periX = view.sx(rp);
  const apoX = view.sx(-ra);
  const apoOnScreen = Number.isFinite(ra) && apoX > 12;
  const centreX = e < 1 ? view.sx(rp - a) : e > 1 ? view.sx(rp + Math.abs(a)) : NaN;
  const pTop = view.sy(p);
  // The bar marking a sits just above the top of the ellipse, clear of the semi-latus rectum.
  const aBarY = Math.max(24, view.sy(e < 1 ? a * Math.sqrt(1 - e * e) : 0) - 14);

  const footnote = `${kind === "hyperbola" ? `v∞ = ${vInf.toFixed(2)} km/s · dashed: asymptotes · ` : ""}Earth and orbit to scale`;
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
            Slide the spacecraft round the orbit. Its speed always comes from <M>{"v^2 = \\mu(2/r - 1/a)"}</M>. Compare it with the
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

          {/* semi-latus rectum: from the focus straight up to the curve */}
          {mode === "shape" && (
            <>
              <line x1={FX} y1={FY} x2={FX} y2={pTop} stroke={C.s3} strokeWidth={1.6} />
              <Label x={FX + 6} y={Math.min(FY - R_BODY * K - 12, Math.max(16, pTop + 12))} anchor="start" color={C.s3} size={12}>p = {km(p)} km</Label>
            </>
          )}

          {/* centre and empty focus of an ellipse */}
          {kind === "ellipse" && centreX > 8 && FX - centreX > 36 && (
            <>
              <circle cx={centreX} cy={FY} r={3} fill={C.muted} />
              <Label x={centreX} y={FY + 14} size={11} color={C.muted}>center</Label>
              {view.sx(rp - 2 * a) > 8 && <circle cx={view.sx(rp - 2 * a)} cy={FY} r={4} fill="none" stroke={C.muted} strokeWidth={1.4} />}
              {mode === "shape" && (
                <>
                  <line x1={centreX} y1={aBarY} x2={periX} y2={aBarY} stroke={C.s4} strokeWidth={1.2} />
                  <line x1={centreX} y1={aBarY - 6} x2={centreX} y2={aBarY + 6} stroke={C.s4} strokeWidth={1.2} />
                  <line x1={periX} y1={aBarY - 6} x2={periX} y2={aBarY + 6} stroke={C.s4} strokeWidth={1.2} />
                  <Label x={(centreX + periX) / 2} y={aBarY - 12} color={C.s4} size={12}>a</Label>
                </>
              )}
            </>
          )}

          <circle cx={periX} cy={FY} r={4.5} fill={C.accent} />
          <Label x={periX + 8} y={FY + 14} anchor="start" size={12}>periapsis</Label>
          {apoOnScreen && (
            <>
              <circle cx={apoX} cy={FY} r={4.5} fill={C.accent} />
              <Label x={apoX > 70 ? apoX - 8 : apoX + 8} y={FY + 14} anchor={apoX > 70 ? "end" : "start"} size={12}>apoapsis</Label>
            </>
          )}
          {Number.isFinite(ra) && !apoOnScreen && (
            <Label x={14} y={FY - 12} anchor="start" size={12} color={C.muted}>← apoapsis off-screen, {km(ra)} km</Label>
          )}

          {mode === "speed" && (
            <>
              <line x1={FX} y1={FY} x2={sx} y2={sy} stroke={C.muted} strokeWidth={1.2} strokeDasharray="3 3" />
              {dl > 0 && <Arrow x1={sx} y1={sy} x2={sx + (dvx / dl) * arrowPx} y2={sy - (dvy / dl) * arrowPx} color={C.accent2} label={`${v.toFixed(2)} km/s`} />}
              <circle cx={sx} cy={sy} r={6} fill={C.accent2} stroke={C.surface} strokeWidth={2} />
            </>
          )}
        </g>
        {/* top-left: the corner the curves almost never reach */}
        <Label x={10} y={14} anchor="start" size={11} color={C.faint}>
          {footnote}
        </Label>
      </Svg>
    </Figure>
  );
}
