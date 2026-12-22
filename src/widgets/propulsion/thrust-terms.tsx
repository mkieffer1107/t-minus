import { useMemo, useState } from "react";
import { Arrow, C, Figure, Label, M, Plot, Readout, Slider, Svg, atmosphere, clamp, sample } from "../lib";
import { P_SEA_LEVEL } from "./_propa-gas";

/**
 * A Merlin-1D-like engine built from approximate public figures: 845 kN at sea level,
 * 914 kN in vacuum, about 300 kg/s. The exit pressure is an ideal-nozzle estimate.
 */
const ENGINE = {
  /** Mass flow, kg/s */
  mdot: 300,
  /** Gas speed at the exit plane, m/s */
  vExit: 2888,
  /** Gas pressure at the exit plane, Pa */
  pe: 70_000,
  /** Exit area, m² */
  Ae: 0.681,
};
const MOMENTUM = ENGINE.mdot * ENGINE.vExit;
const thrustAt = (pa: number) => MOMENTUM + (ENGINE.pe - pa) * ENGINE.Ae;

/**
 * The two terms of the thrust equation, F = ṁ·v_exit + (p_e − p_a)·A_e, as the engine climbs.
 * The drawing is the control volume of the derivation; the plot is the result.
 */
export default function ThrustTerms({ altitude = 0 }: { altitude?: number }) {
  const [alt, setAlt] = useState(clamp(altitude, 0, 60));
  const pa = atmosphere(alt * 1000).p;
  const pressure = (ENGINE.pe - pa) * ENGINE.Ae;
  const thrust = MOMENTUM + pressure;
  const curve = useMemo(() => sample((h) => thrustAt(atmosphere(h * 1000).p) / 1000, 0, 60, 121), []);

  return (
    <Figure
      title="The two terms of thrust"
      caption={
        <>
          Drag the <strong>altitude</strong> up from the pad. The air's squeeze on the box (blue) fades away; the exhaust's own
          pressure at the exit plane (orange) and the momentum it carries do not change. Thrust climbs although the engine is
          doing nothing different. Find the altitude where the pressure thrust crosses zero.
        </>
      }
      readouts={
        <>
          <Readout label={<>Ambient <M>{"p_a"}</M></>} value={`${(pa / 1000).toFixed(pa < 10_000 ? 2 : 1)}`} unit="kPa" />
          <Readout
            label="Pressure thrust"
            value={Math.abs(pressure / 1000) < 0.05 ? "0.0" : `${pressure >= 0 ? "+" : "−"}${Math.abs(pressure / 1000).toFixed(1)}`}
            unit="kN"
            tone={pressure >= 0 ? "good" : "bad"}
          />
          <Readout label={<>Thrust <M>{"F"}</M></>} value={(thrust / 1000).toFixed(1)} unit="kN" />
          <Readout label={<>Effective <M>{"v_e = F/\\dot m"}</M></>} value={Math.round(thrust / ENGINE.mdot).toLocaleString("en-US")} unit="m/s" />
        </>
      }
      controls={<Slider label="Altitude" value={alt} onChange={setAlt} min={0} max={60} step={0.5} unit="km" format={(v) => v.toFixed(1)} />}
    >
      <EngineBox pa={pa} thrust={thrust} />
      <Plot
        height={200}
        x={{ label: "Altitude (km)", domain: [0, 60] }}
        y={{ label: "Thrust (kN)", domain: [830, 925] }}
        series={[{ points: curve, color: C.fg }]}
        lines={[{ y: MOMENTUM / 1000, label: `momentum thrust ${(MOMENTUM / 1000).toFixed(0)} kN`, color: 1 }]}
        markers={[{ x: alt, y: thrust / 1000, color: C.fg }]}
        overlay={({ sx, sy, plot }) => {
          const [x, y, base] = [sx(alt), sy(thrust / 1000), sy(MOMENTUM / 1000)];
          // The curve only rises, so the space below it is free on either side of the marker. Where the
          // momentum line runs just under the marker, the label goes below that line too.
          const left = x > plot.x + plot.w * 0.72;
          return (
            <>
              <line x1={x} x2={x} y1={base} y2={y} stroke={pressure >= 0 ? C.good : C.bad} strokeWidth={5} opacity={0.85} />
              <text x={x + (left ? -10 : 10)} y={base > y && base < y + 22 ? base + 14 : y + 17} textAnchor={left ? "end" : "start"} className="w-marker-label">
                {`${(thrust / 1000).toFixed(0)} kN`}
              </text>
            </>
          );
        }}
      />
    </Figure>
  );
}

/** The control volume: ambient pressure all round, exhaust pressure and momentum at the exit plane. */
function EngineBox({ pa, thrust }: { pa: number; thrust: number }) {
  const W = 640;
  const H = 250;
  const cy = 125;
  const box = { x0: 128, x1: 350, y0: 38, y1: 212 };
  const rExit = 58;
  const pxPerPa = 30 / P_SEA_LEVEL;
  const La = pa * pxPerPa;
  const Le = ENGINE.pe * pxPerPa;
  // The plume narrows a little when the exit pressure is below ambient and billows when it is above.
  const spread = clamp(Math.log(ENGINE.pe / Math.max(pa, 1)), -0.6, 3.2) * 13;
  // Thrust and momentum are both forces: one scale for the two arrows (1 kN is 0.17 units).
  const pxPerN = 1.7e-4;

  const gas =
    `M178,95 L226,95 L250,113 Q286,76 350,${cy - rExit} L350,${cy + rExit} Q286,174 250,137 L226,155 L178,155 ` +
    `Q168,155 168,145 L168,105 Q168,95 178,95 Z`;
  const wall =
    `M350,${cy - rExit} Q286,76 250,113 L226,95 L178,95 Q168,95 168,105 L168,145 Q168,155 178,155 L226,155 L250,137 ` +
    `Q286,174 350,${cy + rExit}`;
  const plume = `M350,${cy - rExit} L604,${cy - rExit - spread} L604,${cy + rExit + spread} L350,${cy + rExit} Z`;

  return (
    <Svg width={W} height={H} label="A rocket engine inside a control volume, with ambient pressure on the box and exhaust leaving through the exit plane">
      {/* A little to the right of the middle: on a phone the thrust label needs all the room there is on the left. */}
      <g transform="translate(8 0)">
        <path d={plume} fill={C.s1} fillOpacity={0.14} />
        <path d={gas} fill={C.s1} fillOpacity={0.5} />
        <path d={wall} fill="none" stroke={C.fg} strokeWidth={2.4} strokeLinejoin="round" strokeLinecap="round" />

        {/* control volume */}
        <rect
          x={box.x0}
          y={box.y0}
          width={box.x1 - box.x0}
          height={box.y1 - box.y0}
          fill="none"
          stroke={C.faint}
          strokeWidth={1.3}
          strokeDasharray="6 5"
        />
        <Label x={box.x0 + 8} y={box.y0 + 13} anchor="start" size={10.5} color={C.faint}>
          control volume
        </Label>
        <Label x={box.x1 - 4} y={box.y1 - 11} anchor="end" size={10.5} color={C.faint}>
          exit plane →
        </Label>

        {/* ambient pressure on every face except the exit plane */}
        {[55, 80, 170, 195].map((y) => (
          <Arrow key={`l${y}`} x1={box.x0 - La} y1={y} x2={box.x0} y2={y} color={2} width={1.8} head={7} />
        ))}
        {[160, 215, 270, 325].map((x) => (
          <g key={`t${x}`}>
            <Arrow x1={x} y1={box.y0 - La} x2={x} y2={box.y0} color={2} width={1.8} head={7} />
            <Arrow x1={x} y1={box.y1 + La} x2={x} y2={box.y1} color={2} width={1.8} head={7} />
          </g>
        ))}
        {[52, 198].map((y) => (
          <Arrow key={`r${y}`} x1={box.x1 + La} y1={y} x2={box.x1} y2={y} color={2} width={1.8} head={7} />
        ))}
        <Label x={10} y={14} anchor="start" size={11} color={2}>
          ambient pressure
        </Label>
        <Label x={10} y={30} anchor="start" size={12} color={2} mono>
          {`pₐ = ${(pa / 1000).toFixed(pa < 10_000 ? 2 : 1)} kPa`}
        </Label>

        {/* exhaust pressure on the exit plane */}
        {[82, 104, 146, 168].map((y) => (
          <Arrow key={`e${y}`} x1={box.x1 + Le} y1={y} x2={box.x1} y2={y} color={1} width={1.8} head={7} />
        ))}
        <Label x={box.x1 + Le + 8} y={160} anchor="start" size={12} color={1} mono>
          {`pₑ = ${(ENGINE.pe / 1000).toFixed(0)} kPa`}
        </Label>

        {/* momentum leaving */}
        <Arrow x1={392} y1={cy} x2={392 + MOMENTUM * pxPerN} y2={cy} color={1} width={4} head={14} />
        <Label x={384} y={cy - 16} anchor="start" size={12} color={1} bold>
          {`momentum out: ṁ·vₑₓᵢₜ = ${(MOMENTUM / 1000).toFixed(0)} kN`}
        </Label>

        {/* thrust on the engine */}
        <Arrow x1={166} y1={cy} x2={166 - thrust * pxPerN} y2={cy} color={C.fg} width={4} head={14} />
        <Label x={box.x0 - 4} y={cy - 17} anchor="end" size={12.5} color={C.fg} bold>
          {`thrust F = ${(thrust / 1000).toFixed(0)} kN`}
        </Label>
      </g>
    </Svg>
  );
}
