import { useEffect, useState } from "react";
import { C, Figure, Label, M, Readout, Segmented, Slider, Svg, clamp, formatNumber, useLab } from "../lib";
import { METHALOX, sizeEngine, type EngineDesign } from "./_propb-chem";

type Ref = "sl" | "vac";

/** Summerfield-style rule of thumb: separation becomes likely once p_e falls below roughly 0.25–0.4 p_a. */
const SEP_WARN = 0.4;
const SEP_BAD = 0.25;
/** Achievement for the project lesson: an attached sea-level design with ideal SL Isp of at least this. */
const GOAL_ISP_SL = 330;

function sepStatus(d: EngineDesign): { text: string; tone: "good" | "warn" | "bad" | "default" } {
  const r = d.peOverPa;
  // Kept on one line of a phone by spaces that do not break.
  const ratio = `(pₑ = ${r.toFixed(2)} pₐ)`.replaceAll(" ", "\u00a0");
  if (r < SEP_BAD) return { text: `separated ${ratio}`, tone: "bad" };
  if (r < SEP_WARN) return { text: `at risk of separating ${ratio}`, tone: "warn" };
  if (r > 1.5) return { text: `attached, underexpanded ${ratio}`, tone: "good" };
  return { text: `attached ${ratio}`, tone: "good" };
}

/**
 * Engine design workbook: thrust, chamber pressure, mixture ratio and expansion
 * ratio in; c*, C_F, Isp, mass flow and the nozzle's size out. Ideal-rocket
 * theory with a constant effective γ and tabulated methalox T_c and M.
 */
export default function EngineWorkbook({ thrust: thrust0 = 1000, pc: pc0 = 100, of: of0 = 3.6, eps: eps0 = 40 }: { thrust?: number; pc?: number; of?: number; eps?: number }) {
  const [thrust, setThrust] = useState(clamp(thrust0, 50, 3000));
  const [pc, setPc] = useState(clamp(pc0, 30, 350));
  const [of, setOf] = useState(clamp(of0, 2.6, 4.4));
  const [eps, setEps] = useState(clamp(eps0, 4, 200));
  const [ref, setRef] = useState<Ref>("sl");
  const lab = useLab();

  const d = sizeEngine(METHALOX, thrust * 1000, pc, of, eps, ref);
  const sep = sepStatus(d);
  const slOk = d.cfSl > 0;
  /** Quoted at sea level but the nozzle gives no positive thrust there: no throat size can meet the requirement. */
  const noSize = ref === "sl" && !slOk;
  const goal = ref === "sl" && d.peOverPa >= SEP_WARN && d.ispSl >= GOAL_ISP_SL;

  useEffect(() => {
    if (goal) lab.report("engine-sl-attached");
  }, [goal, lab]);

  return (
    <Figure
      kicker="Workbook"
      title="Size a methalox engine"
      caption={
        <>
          Set the thrust you need and where it is quoted, then choose <M>{"p_c"}</M>, O/F and <M>{"\\varepsilon"}</M>. The mixture ratio sets the gas,
          and with it <M>{"c^*"}</M>; the nozzle sets <M>{"C_F"}</M>; together they fix <M>{"I_{sp} = c^* C_F / g_0"}</M>, the mass flow and the throat. Watch the
          separation check as you enlarge <M>{"\\varepsilon"}</M> or lower <M>{"p_c"}</M>. Ideal values (constant effective γ, equilibrium <M>{"T_c"}</M> and <M>{"\\mathcal{M}"}</M> at about
          150 bar, full-flowing nozzle): real engines deliver roughly 92–98% of the <M>{"I_{sp}"}</M>.
        </>
      }
      readouts={
        <>
          <Readout label="Chamber gas" value={`${formatNumber(Math.round(d.gas.Tc), "int")} K · ${d.gas.M.toFixed(1)} g/mol · γ ${d.gas.gamma.toFixed(3)}`} />
          <Readout label={<M>{"c^*"}</M>} value={Math.round(d.gas.cStar)} unit="m/s" />
          <Readout label={<><M>{"C_F"}</M> SL / vac</>} value={`${slOk ? d.cfSl.toFixed(3) : "< 0"} / ${d.cfVac.toFixed(3)}`} />
          <Readout label={<><M>{"I_{sp}"}</M> SL / vac</>} value={`${slOk ? Math.round(d.ispSl) : "—"} / ${Math.round(d.ispVac)}`} unit="s" tone="accent" />
          <Readout label={<M>{"\\dot m"}</M>} value={noSize ? "—" : d.mdot} unit="kg/s" sig={3} />
          <Readout label={<>Throat <M>{"D_t"}</M></>} value={noSize ? "—" : d.Dt * 100} unit="cm" sig={3} />
          <Readout label={<>Exit <M>{"D_e"}</M></>} value={noSize ? "—" : d.De} unit="m" sig={3} />
          <Readout label={<>Exit pressure <M>{"p_e"}</M></>} value={d.pe} unit="bar" sig={3} />
          <Readout label="At sea level, the flow is" value={sep.text} tone={sep.tone} />
        </>
      }
      controls={
        <>
          <Slider label="Thrust" value={thrust} onChange={(v) => setThrust(Math.round(v))} min={50} max={3000} log unit="kN" format={(v) => formatNumber(v, "int")} />
          <Segmented label="Thrust is quoted at" value={ref} onChange={setRef} options={[{ value: "sl", label: "Sea level" }, { value: "vac", label: "Vacuum" }]} />
          <Slider label={<>Chamber pressure <M>{"p_c"}</M></>} value={pc} onChange={setPc} min={30} max={350} step={5} unit="bar" />
          <Slider label="Mixture ratio O/F" value={of} onChange={setOf} min={2.6} max={4.4} step={0.05} format={(v) => v.toFixed(2)} />
          <Slider label={<>Expansion ratio <M>{"\\varepsilon = A_e/A_t"}</M></>} value={eps} onChange={(v) => setEps(v < 10 ? Math.round(v * 10) / 10 : Math.round(v))} min={4} max={200} log format={(v) => v.toFixed(v < 10 ? 1 : 0)} />
        </>
      }
    >
      <NozzleSketch d={noSize ? sizeEngine(METHALOX, thrust * 1000, pc, of, eps, "vac") : d} sepTone={sep.tone} noSize={noSize} />
    </Figure>
  );
}

/**
 * Length of the sketch's scale bar, in meters, for a drawing scale of `pxPerM`. The same bars as before for
 * ordinary engines (25 cm, 50 cm, 1 m), with shorter and longer ones at the ends of the sliders' range.
 */
function scaleBarLength(pxPerM: number): number {
  return pxPerM > 2000 ? 0.05 : pxPerM > 800 ? 0.1 : pxPerM > 400 ? 0.25 : pxPerM > 160 ? 0.5 : pxPerM > 40 ? 1 : pxPerM > 16 ? 2 : 5;
}

/** Thrust-chamber outline to scale (contraction ratio 3, 80% bell), with a scale bar. */
function NozzleSketch({ d, sepTone, noSize = false }: { d: EngineDesign; sepTone: string; noSize?: boolean }) {
  const W = 640;
  const H = 230;
  const Rt = d.Dt / 2;
  const Re = d.De / 2;
  const Rc = Rt * Math.sqrt(3);
  const Lc = 2 * Rc;
  const Lconv = (Rc - Rt) / Math.tan((35 * Math.PI) / 180);
  const Ldiv = (0.8 * (Re - Rt)) / Math.tan((15 * Math.PI) / 180);
  const Ltot = Lc + Lconv + Ldiv;
  const s = Math.min(560 / Ltot, 170 / (2 * Math.max(Re, Rc)));
  const x0 = 48;
  const cy = 100;
  const X = (x: number) => x0 + x * s;
  const up = (r: number) => cy - r * s;
  const dn = (r: number) => cy + r * s;
  const xt = Lc + Lconv;
  const ctrl = [xt + 0.3 * Ldiv, Rt + 0.6 * (Re - Rt)] as const;
  const wall = (Y: (r: number) => number) =>
    `M${X(0)},${Y(Rc)} L${X(Lc)},${Y(Rc)} L${X(xt)},${Y(Rt)} Q${X(ctrl[0])},${Y(ctrl[1])} ${X(xt + Ldiv)},${Y(Re)}`;
  const outline = `${wall(up)} L${X(xt + Ldiv)},${dn(Re)} Q${X(ctrl[0])},${dn(ctrl[1])} ${X(xt)},${dn(Rt)} L${X(Lc)},${dn(Rc)} L${X(0)},${dn(Rc)} Z`;
  const bar = s; // px per metre
  // A bar between about 40 and 200 px: a small, high-pressure engine is drawn at well over 1000 px per metre,
  // where even 25 cm would run off the drawing; a big, low-pressure one at a few tens.
  const barLen = scaleBarLength(bar);
  const sepColor = sepTone === "bad" ? C.bad : C.warn;
  const xe = X(xt + Ldiv);
  return (
    <Svg width={W} height={H} label="Thrust chamber and nozzle outline drawn to scale">
      <path d={outline} fill={C.surface2} stroke="none" />
      <path d={wall(up)} fill="none" stroke={C.fg} strokeWidth={2} />
      <path d={wall(dn)} fill="none" stroke={C.fg} strokeWidth={2} />
      <line x1={X(0)} x2={X(0)} y1={up(Rc)} y2={dn(Rc)} stroke={C.fg} strokeWidth={2} />
      <line x1={X(0) - 6} x2={xe + 10} y1={cy} y2={cy} stroke={C.faint} strokeDasharray="4 4" />
      {noSize && (
        <Label x={W / 2} y={H - 8} size={11.5} color={C.bad} bold>
          this nozzle gives no thrust at sea level: shape only, not to scale
        </Label>
      )}
      {!noSize && (
        <>
          {/* Throat and exit dimension lines */}
          <line x1={X(xt)} x2={X(xt)} y1={up(Rt)} y2={dn(Rt)} stroke={C.accent} strokeWidth={1.5} />
          <Label x={Math.max(X(xt) + 6, 90)} y={dn(Math.max(Rt, Rc)) + 20} size={11} color={C.accent} mono anchor="end">
            {`Dₜ ${(d.Dt * 100).toFixed(d.Dt < 1 ? 1 : 0)} cm`}
          </Label>
          <line x1={xe + 6} x2={xe + 6} y1={up(Re)} y2={dn(Re)} stroke={C.accent} strokeWidth={1.5} />
          <Label x={Math.min(xe + 8, W - 4)} y={dn(Re) + 14} size={11} color={C.accent} mono anchor="end">
            {/* Under 10 cm, meters to two places would leave a single figure ("0.07 m"): give it in centimeters, as the throat is. */}
            {d.De < 0.1 ? `Dₑ ${(d.De * 100).toFixed(1)} cm` : `Dₑ ${d.De.toFixed(2)} m`}
          </Label>
        </>
      )}
      {(sepTone === "warn" || sepTone === "bad") && (
        <>
          <path
            d={`M${X(xt + 0.65 * Ldiv)},${up(Rt + 0.8 * (Re - Rt)) + 2} L${xe + 2},${up(0.72 * Re)} M${X(xt + 0.65 * Ldiv)},${dn(Rt + 0.8 * (Re - Rt)) - 2} L${xe + 2},${dn(0.72 * Re)}`}
            stroke={sepColor}
            strokeWidth={2}
            strokeDasharray="5 3"
            fill="none"
          />
          {/* In two lines, one on each side of the axis: a short bell has no room for it in one. */}
          <Label x={X(xt + 0.55 * Ldiv)} y={cy - 9} size={11} color={sepColor}>
            {sepTone === "bad" ? "flow detaches" : "flow may detach"}
          </Label>
          <Label x={X(xt + 0.55 * Ldiv)} y={cy + 11} size={11} color={sepColor}>
            at sea level
          </Label>
        </>
      )}
      <Label x={Math.min(X(Lc / 2), X(xt) - 24)} y={up(Rc) - 7} size={11} color={C.muted}>
        chamber
      </Label>
      {/* Scale bar */}
      {!noSize && (
        <>
          <line x1={40} x2={40 + barLen * bar} y1={H - 12} y2={H - 12} stroke={C.fg} strokeWidth={3} />
          <Label x={46 + barLen * bar} y={H - 8} size={11} anchor="start" color={C.muted}>
            {barLen >= 1 ? `${barLen} m` : `${Math.round(barLen * 100)} cm`}
          </Label>
        </>
      )}
    </Svg>
  );
}
