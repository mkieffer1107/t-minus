import { useMemo, useState } from "react";
import { Arrow, C, Figure, Label, Plot, Readout, Segmented, Slider, Svg, Toggle, formatNumber } from "../lib";
import { LOST, SHELL, THRUST, climb, drag, fly, holdHeight, speed } from "./_starlink";

/**
 * A satellite's thruster against the drag, low in the atmosphere; the sums are in _starlink.ts. The thruster is taken to
 * run without a break. Numbers for the lighter Starlink V2 Mini as publicly described: 575 kg, 170 mN, 116 m² broadside.
 * Edge-on, about 8 m²: 1 m² for the body's front, about 1 m² for the edges of the wings and 6 m² for the air that rubs
 * along the flat sides (worked out in the lesson).
 */
const AREA = { edge: 8, broad: 116 } as const;
type Attitude = keyof typeof AREA;
const STORM = 1.5;
const DAYS = 10;

const W = 680;
const H = 196;
const X0 = 372; // the satellite
const Y0 = 98;
const M = 4.9; // drawing units per meter
const PER_N = 96 / THRUST; // length of the force arrows, per newton
const FAR = 262; // the longest arrow that fits

/** A duration in days, in the unit a person would use. */
const span = (days: number) => (days * 24 < 1.5 ? `${Math.round(days * 1440)} min` : days < 1.5 ? `${Math.round(days * 24)} h` : `${days.toFixed(1)} days`);
/** Kilometers per day, no finer than the numbers deserve. */
const perDay = (r: number) => (r < 0.95 ? r.toFixed(1) : formatNumber(r < 100 ? Math.round(r) : Number(r.toPrecision(2)), "int"));

export default function ClimbOrFall() {
  const [height, setHeight] = useState(210);
  const [attitude, setAttitude] = useState<Attitude>("edge");
  const [storm, setStorm] = useState(false);
  const area = AREA[attitude];
  const thicker = storm ? STORM : 1;
  const d = drag(height, area, thicker);
  const rate = climb(height, area, thicker);
  const hold = useMemo(() => holdHeight(area, thicker), [area, thicker]);
  const run = useMemo(() => fly(height, area, thicker, DAYS), [height, area, thicker]);

  const mN = d * 1000;
  const dragText = mN >= 1000 ? `${(d).toFixed(mN >= 10000 ? 0 : 1)} N` : `${mN.toFixed(mN < 10 ? 1 : 0)} mN`;
  const long = d * PER_N > FAR;
  const len = Math.min(FAR, Math.max(7, d * PER_N));
  const up = rate >= 0;
  const soon = run.lost !== null && run.lost < 1.5 / 24; // down again within a lap: a rate per day means nothing
  const reach = attitude === "edge" ? 15 * M : 6; // how far the satellite sticks out along the direction of flight
  const yArrow = Y0;

  return (
    <Figure
      title="Thruster against drag"
      caption={
        <>
          A V2 Mini of 575 kg flies to the right with its thruster on, and the air pushes back. Above, the two forces to one scale. Below, what the
          height does over the next ten days. Look for the lowest start from which it still climbs, edge-on and then broadside, and see how far a storm
          raises that limit, the dashed line. (The thruster runs without a break until the satellite reaches its shell, which takes more power than it
          can usually spare. Below 120 km I count it as lost.)
        </>
      }
      readouts={
        <>
          <Readout label="Drag" value={dragText} tone="accent" />
          <Readout label="Thrust" value="170 mN" />
          {soon ? <Readout label="Lost after" value={`${Math.round(run.lost! * 1440)}`} unit="min" tone="bad" /> : <Readout label={up ? "Climbs by" : "Sinks by"} value={perDay(Math.abs(rate))} unit="km/day" tone={up ? "good" : "bad"} />}
          <Readout label="Can hold its height above" value={`${Math.round(hold)}`} unit="km" />
        </>
      }
      controls={
        <>
          <Slider label="Starting height" value={height} onChange={setHeight} min={130} max={400} step={5} unit="km" />
          <Segmented
            label="It flies"
            value={attitude}
            onChange={setAttitude}
            options={[
              { value: "edge", label: "Edge-on (8 m²)" },
              { value: "broad", label: "Broadside (116 m²)" },
            ]}
          />
          <Toggle label="Magnetic storm: air 1.5 times as dense" checked={storm} onChange={setStorm} />
        </>
      }
    >
      <Svg width={W} height={H} label={`The satellite flying ${attitude === "edge" ? "edge-on" : "broadside"}: thrust 170 millinewtons forward, drag ${dragText} backward.`}>
        {/* the oncoming air */}
        {[28, 63, 133, 168].map((y) => (
          <Arrow key={y} x1={W - 14} y1={y} x2={W - 74} y2={y} color={C.faint} width={storm ? 2 : 1.1} head={7} />
        ))}
        <Label x={W - 14} y={H - 8} anchor="end" size={12}>{`air at ${speed(height).toFixed(1)} km/s`}</Label>
        {/* forces, from the satellite's edge */}
        <Arrow x1={X0 + reach} y1={yArrow} x2={X0 + reach + THRUST * PER_N} y2={yArrow} color={C.accent2} width={3} head={11} />
        <Label x={X0 + reach + (THRUST * PER_N) / 2 + (attitude === "edge" ? 4 : 10)} y={yArrow - 16} color={C.accent2} size={13}>thrust 170 mN</Label>
        <Arrow x1={X0 - reach} y1={yArrow} x2={X0 - reach - len} y2={yArrow} color={C.accent} width={3} head={11} />
        {long && (
          <g>
            <polygon points={`${X0 - reach - 128},${yArrow - 9} ${X0 - reach - 118},${yArrow - 9} ${X0 - reach - 128},${yArrow + 9} ${X0 - reach - 138},${yArrow + 9}`} fill={C.surface} />
            <line x1={X0 - reach - 118} y1={yArrow - 9} x2={X0 - reach - 128} y2={yArrow + 9} stroke={C.accent} strokeWidth={1.4} />
            <line x1={X0 - reach - 128} y1={yArrow - 9} x2={X0 - reach - 138} y2={yArrow + 9} stroke={C.accent} strokeWidth={1.4} />
          </g>
        )}
        <Label x={X0 - reach - Math.max(len / 2, attitude === "edge" ? 24 : 50)} y={yArrow - 16} color={C.accent} size={13}>{`drag ${dragText}`}</Label>
        {long && <Label x={X0 - reach - len / 2} y={yArrow + 20} size={12}>{`${d / THRUST < 9.95 ? (d / THRUST).toFixed(1) : formatNumber(Math.round(d / THRUST), "int")} times the thrust`}</Label>}
        {/* the satellite, 30 m from tip to tip, seen from the side */}
        <g transform={`translate(${X0} ${Y0}) rotate(${attitude === "edge" ? 0 : 90})`} stroke={C.fg}>
          <line x1={-15 * M} y1={0} x2={15 * M} y2={0} strokeWidth={2.2} strokeLinecap="round" />
          <rect x={-1.35 * M} y={-2} width={2.7 * M} height={4} fill={C.surface} strokeWidth={1.4} />
        </g>
        <line x1={14} y1={H - 14} x2={14 + 10 * M} y2={H - 14} stroke={C.muted} strokeWidth={2} />
        <Label x={14 + 10 * M + 8} y={H - 14} anchor="start" size={12} mono>10 m</Label>
      </Svg>
      <Plot
        height={230}
        x={{ label: "Days with the thruster on", domain: [0, DAYS] }}
        y={{ label: "Height (km)", domain: [100, 600], ticks: 5 }}
        series={[{ points: run.pts, color: up ? C.good : C.bad, width: 2.6 }]}
        lines={[
          { y: SHELL, label: "its shell, 550 km", dashed: true, color: C.faint, labelAt: "start" },
          { y: hold, label: "the lowest it can hold", dashed: true, color: C.fg, labelAt: "end" },
        ]}
        markers={run.lost !== null ? [{ x: run.lost, y: LOST, label: `lost after ${span(run.lost)}`, color: C.bad }] : []}
      />
    </Figure>
  );
}
