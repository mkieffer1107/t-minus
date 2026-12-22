import { useState } from "react";
import { Button, C, ControlRow, Figure, Label, M, Readout, Segmented, Select, Slider, Svg, clamp, pathFrom } from "../lib";
import { CRYOGENS, kelvinAndCelsius, withPrefix, type CryogenId } from "./_thermal";

/**
 * Build a tank wall out of layers and read off the steady-state temperature profile.
 * A cryogenic liquid sits on the left, outside air at 300 K on the right. Every element is a
 * thermal resistance per unit area (m²·K/W) in series:
 *   liquid film 1/h_in  →  each layer L/k  →  air film 1/h_out
 * The same heat flux crosses them all, so each takes a share of the temperature drop equal to its
 * share of the total resistance.
 */

type MatId = "al" | "steel" | "foam" | "cork" | "aerogel" | "frost";
interface Layer {
  mat: MatId;
  mm: number;
}

const MATS: Record<MatId, { option: string; short: string; k: number; color: string }> = {
  al: { option: "Aluminum alloy · k ≈ 120", short: "Aluminum", k: 120, color: C.muted },
  steel: { option: "Stainless steel · k ≈ 15", short: "Steel", k: 15, color: C.s5 },
  foam: { option: "Spray-on foam · k ≈ 0.03", short: "Foam", k: 0.03, color: C.s4 },
  cork: { option: "Cork · k ≈ 0.05", short: "Cork", k: 0.05, color: C.s1 },
  aerogel: { option: "Aerogel blanket · k ≈ 0.015", short: "Aerogel", k: 0.015, color: C.s3 },
  frost: { option: "Frost · k ≈ 0.2", short: "Frost", k: 0.2, color: C.fg },
};
const MAT_OPTIONS = (Object.keys(MATS) as MatId[]).map((m) => ({ value: m, label: MATS[m].option }));
const NEXT_LAYER: Layer[] = [
  { mat: "al", mm: 5 },
  { mat: "foam", mm: 25 },
  { mat: "frost", mm: 3 },
];

const T_AIR = 300;
const H_IN = 500; // boiling / natural convection on the liquid side, W/m²·K
const FROST = 273.15;
const LIQUID_AIR = 82;

const W = 640;
const H = 298;
const PX0 = 50;
const PX1 = 630;
const PY0 = 14;
const PY1 = 208;
const X_WALL = PX0 + 78; // inner face of the wall
const WALL_W = 318;
const FILM_W = 86;
const MIN_W = 48;

export default function WallProfile({ inside = "lox", insulated = false }: { inside?: CryogenId; insulated?: boolean }) {
  const cryo = CRYOGENS[inside] ?? CRYOGENS.lox;
  const [layers, setLayers] = useState<Layer[]>(insulated ? NEXT_LAYER.slice(0, 2) : NEXT_LAYER.slice(0, 1));
  const [hOut, setHOut] = useState(15);

  // ── the thermal circuit ──
  const rIn = 1 / H_IN;
  const rLayers = layers.map((l) => l.mm / 1000 / MATS[l.mat].k);
  const rOut = 1 / hOut;
  const rTotal = rIn + rLayers.reduce((a, b) => a + b, 0) + rOut;
  const q = (T_AIR - cryo.T) / rTotal;
  // Node temperatures: inner wall face, then the outer face of each layer.
  const nodes: number[] = [cryo.T + q * rIn];
  for (const r of rLayers) nodes.push(nodes[nodes.length - 1]! + q * r);
  const tSurf = nodes[nodes.length - 1]!;

  const parts = [
    { name: "liquid film", r: rIn, color: C.s2 },
    ...layers.map((l, i) => ({ name: MATS[l.mat].short.toLowerCase(), r: rLayers[i]!, color: MATS[l.mat].color })),
    { name: "air film", r: rOut, color: C.faint },
  ];
  const biggest = parts.reduce((a, b) => (b.r > a.r ? b : a));

  // ── geometry ──
  const tLo = Math.floor((cryo.T - 15) / 50) * 50;
  const tHi = 320;
  const sy = (T: number) => PY1 - ((T - tLo) / (tHi - tLo)) * (PY1 - PY0);
  const totalMm = layers.reduce((a, l) => a + l.mm, 0);
  const widths = layers.map((l) => MIN_W + (WALL_W - MIN_W * layers.length) * (l.mm / totalMm));
  const xs: number[] = [X_WALL];
  for (const w of widths) xs.push(xs[xs.length - 1]! + w);
  const xSurf = xs[xs.length - 1]!;
  const xFilmEnd = xSurf + FILM_W;

  const profile: [number, number][] = [
    [PX0, sy(cryo.T)],
    [X_WALL - 14, sy(cryo.T)],
    ...nodes.map((T, i) => [xs[i]!, sy(T)] as [number, number]),
  ];
  // Air film: a boundary layer, drawn as a smooth approach to the free-stream temperature.
  for (let i = 1; i <= 24; i++) {
    const s = i / 24;
    const f = (1 - Math.exp(-3.2 * s)) / (1 - Math.exp(-3.2));
    profile.push([xSurf + s * FILM_W, sy(tSurf + (T_AIR - tSurf) * f)]);
  }
  profile.push([PX1, sy(T_AIR)]);

  const ticks: number[] = [];
  for (let T = Math.ceil((tLo + 1) / 50) * 50; T <= 300; T += 50) ticks.push(T);

  const status = tSurf < LIQUID_AIR ? "liquid air" : tSurf < FROST ? "frost" : "clear";
  // A layer of frost whose outer face is above 0 °C couldn't be there: say so rather than report "no frost" beside it.
  const melts = layers.some((l, i) => l.mat === "frost" && nodes[i + 1]! > FROST);
  const setLayer = (i: number, patch: Partial<Layer>) => setLayers((ls) => ls.map((l, k) => (k === i ? { ...l, ...patch } : l)));

  // resistance bar
  const BY = 270;
  const BH = 20;
  let bx = PX0;

  return (
    <Figure
      title="Build a tank wall, read its temperature profile"
      caption={
        <>
          The bare aluminum wall is nearly as cold as the propellant, so it frosts over: almost all of the temperature drop is in the
          thin film of air outside. Press <strong>Add layer</strong> to put 25 mm of foam on it and watch the drop move into
          the foam and the surface warm past freezing. Then try making the aluminum ten times thicker, or changing the wind,
          and predict first whether the heat flux will care.
        </>
      }
      readouts={
        <>
          <Readout label="Heat flux into the tank" value={withPrefix(q, "W/m²")} tone="accent" />
          <Readout
            label={melts ? "Outer surface · frost would melt" : status === "clear" ? "Outer surface · no frost" : status === "frost" ? "Outer surface · frost" : "Outer surface · liquid air"}
            value={kelvinAndCelsius(tSurf)}
            tone={melts ? "warn" : status === "clear" ? "good" : status === "frost" ? "warn" : "bad"}
          />
          <Readout label="Biggest resistance" value={`${biggest.name} · ${Math.round((100 * biggest.r) / rTotal)}%`} />
          <Readout label={<>Total <M>{"R''"}</M></>} value={rTotal} sig={3} unit="m²·K/W" />
        </>
      }
      controls={
        <>
          {layers.map((l, i) => [
            <Select<MatId> key={`m${i}`} label={`Layer ${i + 1}`} value={l.mat} onChange={(mat) => setLayer(i, { mat })} options={MAT_OPTIONS} />,
            <Slider
              key={`t${i}`}
              label="Thickness"
              value={l.mm}
              onChange={(mm) => setLayer(i, { mm })}
              min={1}
              max={100}
              step={1}
              log
              unit="mm"
              format={(v) => String(Math.round(v))}
            />,
          ])}
          <ControlRow>
            <Button variant="primary" onClick={() => setLayers((ls) => (ls.length < 3 ? [...ls, NEXT_LAYER[ls.length]!] : ls))} disabled={layers.length >= 3}>
              + Add layer
            </Button>
            <Button onClick={() => setLayers((ls) => (ls.length > 1 ? ls.slice(0, -1) : ls))} disabled={layers.length <= 1}>
              − Remove layer
            </Button>
            <Segmented<number>
              label="Outside"
              value={hOut}
              onChange={setHOut}
              options={[
                { value: 5, label: "Still air" },
                { value: 15, label: "Breeze" },
                { value: 40, label: "Wind" },
              ]}
            />
          </ControlRow>
        </>
      }
    >
      <Svg width={W} height={H} label={`Temperature profile from ${cryo.long} at ${Math.round(cryo.T)} kelvin through the wall layers to outside air at 300 kelvin`}>
        {/* temperature axis */}
        {ticks.map((T) => (
          <g key={T}>
            <line x1={PX0} x2={PX1} y1={sy(T)} y2={sy(T)} stroke={C.grid} strokeWidth={1} />
            <Label x={PX0 - 7} y={sy(T)} anchor="end" size={10.5} color={C.faint} mono>
              {`${T} K`}
            </Label>
          </g>
        ))}

        {/* liquid, wall layers, air */}
        <rect x={PX0} y={PY0} width={X_WALL - PX0} height={PY1 - PY0} fill={C.s2} opacity={0.13} />
        <Label x={PX0 + 8} y={PY0 + 14} anchor="start" size={12} color={C.s2} bold>
          {cryo.name}
        </Label>
        <Label x={PX0 + 8} y={PY0 + 30} anchor="start" size={11} color={C.s2} mono>
          {`${Math.round(cryo.T)} K`}
        </Label>
        {layers.map((l, i) => (
          <g key={i}>
            <rect x={xs[i]!} y={PY0} width={widths[i]!} height={PY1 - PY0} fill={MATS[l.mat].color} opacity={0.24} stroke={C.muted} strokeWidth={0.8} />
            <Label x={xs[i]! + widths[i]! / 2} y={PY1 + 13} size={10.5} color={C.muted}>
              {MATS[l.mat].short}
            </Label>
            <Label x={xs[i]! + widths[i]! / 2} y={PY1 + 30} size={10} color={C.faint} mono>
              {`${Math.round(l.mm)} mm`}
            </Label>
          </g>
        ))}
        <Label x={xSurf + FILM_W / 2} y={PY1 + 13} size={10.5} color={C.muted}>
          air film
        </Label>
        <Label x={xSurf + FILM_W / 2} y={PY1 + 30} size={10} color={C.faint} mono>
          {`h = ${hOut}`}
        </Label>
        <line x1={xFilmEnd} x2={xFilmEnd} y1={PY0} y2={PY1} stroke={C.faint} strokeWidth={1} strokeDasharray="2 5" />

        {/* thresholds */}
        {tLo < FROST && (
          <g>
            <line x1={X_WALL} x2={PX1} y1={sy(FROST)} y2={sy(FROST)} stroke={C.s2} strokeWidth={1.1} strokeDasharray="5 4" />
            <Label x={X_WALL + 6} y={sy(FROST) - 8} anchor="start" size={10} color={C.s2}>
              0 °C · frost below
            </Label>
          </g>
        )}
        {cryo.T < LIQUID_AIR && (
          <g>
            <line x1={X_WALL} x2={PX1} y1={sy(LIQUID_AIR)} y2={sy(LIQUID_AIR)} stroke={C.bad} strokeWidth={1.1} strokeDasharray="5 4" />
            <Label x={PX1 - 4} y={sy(LIQUID_AIR) - 8} anchor="end" size={10} color={C.bad}>
              ≈ 82 K · air liquefies below
            </Label>
          </g>
        )}

        {/* the profile */}
        <path d={pathFrom(profile)} fill="none" stroke={C.accent} strokeWidth={2.4} strokeLinejoin="round" strokeLinecap="round" />
        {nodes.map((T, i) => {
          const last = i === nodes.length - 1;
          const prev = i === 0 ? cryo.T : nodes[i - 1]!;
          const next = last ? T : nodes[i + 1]!;
          const show = last || Math.abs(T - prev) >= 3 || Math.abs(next - T) >= 3;
          return (
            <g key={i}>
              <circle cx={xs[i]!} cy={sy(T)} r={last ? 4.5 : 3.2} fill={last ? C.accent : C.fg} stroke={C.surface} strokeWidth={1.5} />
              {show && !last && (
                <Label x={xs[i]! - 6} y={clamp(sy(T) - 10, PY0 + 8, PY1 - 8)} anchor="end" size={10.5} color={C.fg} mono>
                  {`${Math.round(T)} K`}
                </Label>
              )}
            </g>
          );
        })}
        {/* a halo in the card colour keeps these two clear of the film's dotted edge */}
        <g stroke={C.surface} strokeWidth={5} strokeLinejoin="round" style={{ paintOrder: "stroke" }}>
          <Label x={xSurf + 9} y={clamp(sy(tSurf) + 14, PY0 + 44, PY1 - 8)} anchor="start" size={11.5} color={C.accent} bold mono>
            {`surface ${Math.round(tSurf)} K`}
          </Label>
          <Label x={PX1 - 4} y={sy(T_AIR) - 9} anchor="end" size={10.5} color={C.fg} mono>
            outside air · 300 K
          </Label>
        </g>

        {/* where the temperature drop goes */}
        <Label x={PX0} y={BY - 9} anchor="start" size={10.5} color={C.faint}>
          Share of the total resistance = share of the temperature drop
        </Label>
        {parts.map((p, i) => {
          const w = ((PX1 - PX0) * p.r) / rTotal;
          const x = bx;
          bx += w;
          const pct = Math.round((100 * p.r) / rTotal);
          return (
            <g key={i}>
              <rect x={x} y={BY} width={Math.max(0, w)} height={BH} fill={p.color} opacity={0.5} stroke={C.surface} strokeWidth={1} />
              {w > 74 && (
                <Label x={x + w / 2} y={BY + BH / 2} size={10.5} color={C.fg}>
                  {`${p.name} ${pct}%`}
                </Label>
              )}
            </g>
          );
        })}
      </Svg>
    </Figure>
  );
}
