import { useState } from "react";
import { C, Figure, Label, M, Readout, Segmented, Slider, Svg, arcPath, clamp, formatNumber, linspace, pathFrom } from "../lib";
import { eclipseFraction, periodMinutes, R_EARTH_KM, S0 } from "./_power";

/**
 * Power system sizer for a circular Earth orbit, using exactly the formulas of the space-power lesson:
 *   f = (1/π) arccos( √(1 − (R/r)²) / cos β ),  0 when |β| > arcsin(R/r)
 *   C = P t_e / (η_d DoD)
 *   P_array = P_load (1 + t_e / (η_b t_s))
 *   A = P_array / (S η k)          (array face-on, cos θ = 1)
 * Fixed assumptions match the lesson's worked example: η_d = 0.90, η_b = 0.85, k = 0.80, 150 Wh/kg pack.
 */
const ETA_D = 0.9;
const ETA_B = 0.85;
const K_LOSS = 0.8;
const WH_PER_KG = 150;

const W = 640;
const H = 300;
const CX = 230;
const CY = 150;
const RPX = 100; // Earth radius in drawing pixels (orbit drawn to true scale)

/** Shade, darker than what it covers in both themes: gray (in percent) on the light page, black on the dark one, where gray would shine. */
const shade = (gray: number) => `light-dark(color-mix(in srgb, ${C.faint} ${gray}%, transparent), color-mix(in srgb, black 80%, transparent))`;

export default function PowerSystemSizer({ load = 1000, altitude = 550 }: { load?: number; altitude?: number }) {
  const [P, setP] = useState(clamp(load, 100, 20000));
  const [z, setZ] = useState(clamp(altitude, 300, 2000));
  const [beta, setBeta] = useState(0);
  const [eta, setEta] = useState<number>(0.3);
  const [dod, setDod] = useState(30);

  const r = R_EARTH_KM + z;
  const T = periodMinutes(r);
  const f = eclipseFraction(r, beta);
  const te = f * T;
  const ts = T - te;
  const betaStar = (Math.asin(R_EARTH_KM / r) * 180) / Math.PI;
  const Pa = P * (1 + te / (ETA_B * Math.max(ts, 1e-6)));
  const A = Pa / (S0 * eta * K_LOSS);
  const Cwh = (P * (te / 60)) / (ETA_D * (dod / 100));
  const mBatt = Cwh / WH_PER_KG;

  // ---- drawing: the orbit plane seen from above, Sun to the left ----
  const rpx = (RPX * r) / R_EARTH_KM;
  const sb = Math.sin((Math.abs(beta) * Math.PI) / 180);
  const XMAX = W - CX - 190; // shadow drawn out to just short of the inset
  // Shadow cylinder ∩ orbit plane: x² sin²β + y² < R², x > 0 (x measured anti-sunward), in even steps of angle: at β = 0 its edges are parallel.
  const shadow = [
    ...linspace(-Math.PI / 2, Math.PI / 2, 61).map((a) => [CX + Math.min(XMAX, (RPX * Math.cos(a)) / Math.max(sb, 1e-6)), CY + RPX * Math.sin(a)] as [number, number]),
    [CX, CY + RPX] as [number, number],
    [CX, CY - RPX] as [number, number],
  ];
  const halfArc = f * Math.PI; // eclipsed half-angle, radians
  const sunArrows = [-70, -20, 30, 80];
  // The Sun stands β above the page: its rays along the page shorten, and the night side seen from above narrows.
  const ray = 50 * Math.cos((Math.abs(beta) * Math.PI) / 180);
  const head = Math.min(8, ray);

  // inset: orbit plane edge-on, Sun direction at β
  const IX = 540;
  const IY = 160;
  const bRad = (beta * Math.PI) / 180;
  const L = 62;

  const fmtMin = (m: number) => `${m.toFixed(1)}`;

  return (
    <Figure
      title="Sizing the power system for one orbit"
      caption={
        <>
          Start at 550 km with β = 0 and 1 kW: you should see the lesson's example, about 36 minutes of eclipse, 1.7 kW of array and a 2.2 kWh
          battery. Now raise β. The shadow's footprint on the orbit plane shrinks, the eclipsed arc (red) shortens, and past{" "}
          <M>{"\\beta^* = \\arcsin(R/r)"}</M> it disappears along with the battery. Fixed assumptions: <M>{"\\eta_d = 0.90"}</M>,{" "}
          <M>{"\\eta_b = 0.85"}</M>, loss factor <M>{"k = 0.80"}</M>, array face-on, 150 Wh/kg battery pack.
        </>
      }
      readouts={
        <>
          <Readout label="Orbital period" value={fmtMin(T)} unit="min" />
          <Readout label={<>Eclipse (<M>{"f"}</M> = {f.toFixed(3)})</>} value={fmtMin(te)} unit="min" tone={te > 0 ? "warn" : "good"} />
          <Readout label="Array power in sunlight" value={Pa} unit="W" sig={3} tone="accent" />
          <Readout label="Array area" value={A} unit="m²" sig={3} />
          <Readout label="Battery capacity" value={Cwh} unit="Wh" sig={3} />
          <Readout label="Battery mass" value={mBatt} unit="kg" sig={3} />
        </>
      }
      controls={
        <>
          <Slider label="Load power" value={P} onChange={setP} min={100} max={20000} log unit="W" format={(v) => formatNumber(Math.round(v))} />
          <Slider label="Orbit altitude" value={z} onChange={setZ} min={300} max={2000} step={10} unit="km" />
          <Slider label={<>Beta angle <M>{"\\beta"}</M></>} value={beta} onChange={setBeta} min={0} max={90} step={1} unit="°" />
          <Segmented<number>
            label="Cells"
            value={eta}
            onChange={setEta}
            options={[
              { value: 0.22, label: "Silicon, 22%" },
              { value: 0.3, label: "Triple-junction, 30%" },
            ]}
          />
          <Slider label="Depth of discharge" value={dod} onChange={setDod} min={10} max={80} step={5} unit="%" />
        </>
      }
    >
      <Svg width={W} height={H} label="Earth, its shadow cut by the orbit plane, and the eclipsed arc of the orbit; inset shows the beta angle">
        {sunArrows.map((dy) => (
          <line key={dy} x1={70 - ray} y1={CY + dy} x2={70} y2={CY + dy} stroke={C.warn} strokeWidth={1.8} markerEnd="" />
        ))}
        {sunArrows.map((dy) => (
          <path key={`h${dy}`} d={`M70,${CY + dy} l${-head},${-head / 2} l0,${head} z`} fill={C.warn} />
        ))}
        <Label x={20} y={CY + 110} anchor="start" color={C.warn} size={12}>
          {beta > 0 ? "sunlight, from" : "sunlight"}
        </Label>
        {beta > 0 && (
          <Label x={20} y={CY + 126} anchor="start" color={C.warn} size={12}>
            {Math.round(beta)}° above the page
          </Label>
        )}
        <path d={pathFrom(shadow, true)} fill={shade(22)} />
        {/* Near β = 90° the cut is hidden under the Earth, and there is nothing to name. */}
        {sb < 0.98 && (
          <Label x={CX + Math.min(XMAX, RPX / Math.max(sb, 1e-6)) - 8} y={CY - Math.max(RPX, rpx) - 8} anchor="end" color={C.faint} size={11}>
            shadow (cut by orbit plane)
          </Label>
        )}
        <circle cx={CX} cy={CY} r={RPX} fill={C.surface2} stroke={C.s1} strokeWidth={1.5} />
        <path d={`M${CX},${CY - RPX} A${RPX},${RPX} 0 0 1 ${CX},${CY + RPX} A${RPX * sb},${RPX} 0 0 0 ${CX},${CY - RPX} Z`} fill={shade(35)} />
        <Label x={CX - 30} y={CY + 4} color={C.muted} size={12}>
          Earth
        </Label>
        <circle cx={CX} cy={CY} r={rpx} fill="none" stroke={C.s2} strokeWidth={2} />
        {halfArc > 1e-3 && <path d={arcPath(CX, CY, rpx, -halfArc, halfArc)} fill="none" stroke={C.bad} strokeWidth={5} strokeLinecap="round" />}
        <Label x={CX - rpx * 0.72 - 9} y={CY - rpx * 0.72 - 9} color={C.s2} size={11} anchor="end">
          orbit, {formatNumber(z, "int")} km
        </Label>
        {halfArc > 1e-3 ? (
          <Label x={CX + rpx + 8} y={CY + 4} anchor="start" color={C.bad} size={11}>
            eclipse {Math.round((2 * halfArc * 180) / Math.PI)}°
          </Label>
        ) : (
          <Label x={CX + rpx + 8} y={CY + 4} anchor="start" color={C.good} size={11}>
            no eclipse
          </Label>
        )}

        {/* inset: β seen edge-on */}
        <rect x={IX - 80} y={IY - 95} width={165} height={160} rx={8} fill="none" stroke={C.grid} />
        <Label x={IX + 2} y={IY - 78} color={C.muted} size={11}>
          edge-on view
        </Label>
        <line x1={IX - 70} y1={IY} x2={IX + 70} y2={IY} stroke={C.s2} strokeWidth={2} />
        <Label x={IX + 2} y={IY + 20} color={C.s2} size={11}>
          orbit plane
        </Label>
        <circle cx={IX} cy={IY} r={4} fill={C.s1} />
        <line x1={IX} y1={IY} x2={IX - L * Math.cos(bRad)} y2={IY - L * Math.sin(bRad)} stroke={C.warn} strokeWidth={2} />
        <circle cx={IX - L * Math.cos(bRad)} cy={IY - L * Math.sin(bRad)} r={6} fill={C.warn} />
        {beta > 2 && <path d={arcPath(IX, IY, 30, Math.PI - bRad, Math.PI)} fill="none" stroke={C.fg} strokeWidth={1.2} />}
        <Label x={IX + 42} y={IY - 14} size={12}>
          β = {Math.round(beta)}°
        </Label>
        <Label x={IX + 2} y={IY + 50} color={beta > betaStar ? C.good : C.faint} size={11}>
          β* = {betaStar.toFixed(1)}°
        </Label>
      </Svg>
    </Figure>
  );
}
