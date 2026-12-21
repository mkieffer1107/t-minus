import { useMemo, useState } from "react";
import { C, Figure, Label, M, Plot, Readout, Slider, Svg, clamp, formatNumber, logspace } from "../lib";
import { S0 } from "./_power";

/**
 * First-order sizing of a solar-powered computer in a dawn–dusk Sun-synchronous orbit (no eclipse, no battery),
 * exactly the model of the orbital-data-centers lesson. All fixed assumptions are listed here and in the caption.
 */
const SIGMA = 5.670374419e-8;
const OVERHEAD = 0.1; // bus power (pumps, pointing, comms) as a fraction of compute power
const K_LOSS = 0.8; // array packing, wiring, temperature, degradation
const EPS = 0.9; // radiator emissivity
const T_SINK = 200; // K, effective sink for a panel edge-on to the Sun that partly sees Earth (rough)
const RHO_ARRAY = (S0 * 0.3 * K_LOSS) / 100; // kg/m²: 100 W/kg with 30% cells ≈ 3.3 kg/m²
const RHO_RAD = 5; // kg/m², radiator panel with fluid loop
const ALPHA_COMPUTE = 100; // W/kg, computers with cold plates and packaging
const BUS_FRACTION = 0.25; // structure, power electronics, attitude control, comms, shielding
const PAYLOAD_T = 100; // t per launch, a hypothetical fully reusable heavy lifter
const LIFE_YR = 5;
// Ground reference, per kW of IT load: facility $10/W over 15 years, electricity $0.07/kWh at PUE 1.2.
const GROUND_FACILITY = 10000 / 15;
const GROUND_POWER = 1.2 * 8766 * 0.07;
const GROUND = GROUND_FACILITY + GROUND_POWER;

function model(PcMW: number, T: number, eta: number, launch: number, hw: number) {
  const PcW = PcMW * 1e6;
  const Pe = PcW * (1 + OVERHEAD);
  const Aarr = Pe / (S0 * eta * K_LOSS);
  const q = 2 * EPS * SIGMA * Math.max(1, T ** 4 - T_SINK ** 4); // W per m² of two-sided panel
  const Arad = Pe / q;
  const mArr = Aarr * RHO_ARRAY;
  const mRad = Arad * RHO_RAD;
  const mComp = PcW / ALPHA_COMPUTE;
  const mBus = BUS_FRACTION * (mArr + mRad + mComp);
  const mTot = mArr + mRad + mComp + mBus;
  const perKW = 1 / (PcMW * 1000);
  const launchPerKWyr = (mTot * launch * perKW) / LIFE_YR;
  const hwPerKWyr = ((mTot - mComp) * hw * perKW) / LIFE_YR;
  return { Aarr, Arad, q, mArr, mRad, mComp, mBus, mTot, launches: mTot / 1000 / PAYLOAD_T, launchPerKWyr, hwPerKWyr, space: launchPerKWyr + hwPerKWyr };
}

const money = (x: number) => (x >= 1e4 ? `$${Math.round(x / 1000)}k` : `$${Math.round(x).toLocaleString("en-US")}`);
const area = (a: number) => (a >= 1e6 ? `${(a / 1e6).toPrecision(3)} km²` : `${Math.round(a).toLocaleString("en-US")} m²`);
const tonnes = (kg: number) => (kg >= 999.5e3 ? `${Math.round(kg / 1000).toLocaleString("en-US")} t` : `${(kg / 1000).toPrecision(3)} t`);

const W = 640;
const H = 212;
const X0 = 150;
const BW = W - X0 - 80; // leave room for the total to the right of the longest bar

export default function OrbitalDatacenter({ power = 10 }: { power?: number }) {
  const [Pc, setPc] = useState(clamp(power, 0.1, 1000));
  const [T, setT] = useState(320);
  const [eta, setEta] = useState(0.3);
  const [launch, setLaunch] = useState(1000);
  const [hw, setHw] = useState(500);

  const r = model(Pc, T, eta, launch, hw);
  const ratio = r.space / GROUND;
  const curve = useMemo(
    () => logspace(30, 10000, 80).map((L) => [L, model(1, T, eta, L, hw).space] as [number, number]),
    [T, eta, hw],
  );

  let endX = X0;
  const massParts = [
    { label: "compute", v: r.mComp, color: C.s1 },
    { label: "array", v: r.mArr, color: C.s3 },
    { label: "radiator", v: r.mRad, color: C.s2 },
    { label: "bus", v: r.mBus, color: C.muted },
  ].map((p) => {
    const w = (p.v / r.mTot) * BW;
    endX += w;
    return { ...p, w, x: endX - w };
  });
  const costMax = Math.max(r.space, GROUND);
  // Keep the ground reference line on the chart even when orbit is far more expensive, with room for the marker's value at both ends.
  const yDomain: [number, number] = [
    Math.min(GROUND, ...curve.map((p) => p[1])) * 0.35,
    Math.max(GROUND, ...curve.map((p) => p[1])) * 2,
  ];
  const sx = (v: number) => (v / costMax) * BW;

  return (
    <Figure
      title="An orbital data center, to first order"
      caption={
        <>
          Defaults: 10 MW of compute, a 320 K radiator, 30% cells, $1,000/kg launch and $500/kg for the spacecraft hardware (chips excluded on
          both sides). Lower the radiator temperature and watch which mass grows; then slide launch cost down to $100/kg and see that the
          hardware price takes over. Fixed: 10% bus power, loss factor 0.8, two-sided radiator with <M>{"\\varepsilon = 0.9"}</M> and a 200 K
          sink, 100 W/kg array (at 30% cells), 5 kg/m² radiator, 100 W/kg computers, 25% bus mass, 100 t per launch, 5-year life. Ground: $10/W
          facility over 15 years plus electricity at $0.07/kWh and PUE 1.2.
        </>
      }
      readouts={
        <>
          <Readout label="Solar array area" value={area(r.Aarr)} />
          <Readout label="Radiator panel area" value={area(r.Arad)} />
          <Readout label="Mass in orbit" value={tonnes(r.mTot)} />
          <Readout label="Launches (100 t each)" value={r.launches < 10 ? formatNumber(r.launches, "2") : Math.round(r.launches).toLocaleString("en-US")} />
          <Readout label="Space ÷ ground cost per kW·yr" value={`${ratio.toFixed(ratio < 10 ? 2 : 0)}×`} tone={ratio > 1.2 ? "bad" : ratio < 0.8 ? "good" : "warn"} />
        </>
      }
      controls={
        <>
          <Slider label="Compute power" value={Pc} onChange={setPc} min={0.1} max={1000} step={0.1} log unit="MW" format={(v) => (v < 10 ? v.toFixed(1) : formatNumber(Math.round(v)))} />
          <Slider label={<>Radiator temperature <M>{"T"}</M></>} value={T} onChange={setT} min={270} max={380} step={5} unit="K" />
          <Slider label={<>Cell efficiency <M>{"\\eta"}</M></>} value={eta} onChange={setEta} min={0.15} max={0.4} step={0.01} format={(v) => `${Math.round(v * 100)}%`} />
          <Slider label="Launch cost" value={launch} onChange={setLaunch} min={30} max={10000} log unit="$/kg" format={(v) => formatNumber(Math.round(v))} />
          <Slider label="Spacecraft hardware cost (excl. chips)" value={hw} onChange={setHw} min={30} max={5000} log unit="$/kg" format={(v) => formatNumber(Math.round(v))} />
        </>
      }
    >
      <Svg width={W} height={H} label="Mass breakdown in orbit, and cost per kilowatt-year of compute in orbit compared with a ground data center">
        <Label x={X0 - 10} y={30} anchor="end" size={12}>
          Mass ({tonnes(r.mTot)})
        </Label>
        {massParts.map((p) => (
          <rect key={p.label} x={p.x} y={8} width={p.w} height={36} fill={p.color} opacity={0.85} />
        ))}
        {/* The share goes under the name: side by side they are wider than the radiator's segment on a phone. */}
        {massParts.map(
          (p) =>
            p.w > 52 && (
              <g key={p.label}>
                <Label x={p.x + p.w / 2} y={22} size={11} color={C.bg}>
                  {p.label}
                </Label>
                <Label x={p.x + p.w / 2} y={36} size={11} color={C.bg}>
                  {`${Math.round((100 * p.v) / r.mTot)}%`}
                </Label>
              </g>
            ),
        )}

        <Label x={X0 - 10} y={92} anchor="end" size={12}>
          Orbit, $/kW·yr
        </Label>
        <rect x={X0} y={76} width={sx(r.launchPerKWyr)} height={26} fill={C.s4} opacity={0.85} />
        <rect x={X0 + sx(r.launchPerKWyr)} y={76} width={sx(r.hwPerKWyr)} height={26} fill={C.s5} opacity={0.85} />
        {sx(r.launchPerKWyr) > 60 && (
          <Label x={X0 + sx(r.launchPerKWyr) / 2} y={93} size={11} color={C.bg}>
            launch
          </Label>
        )}
        {sx(r.hwPerKWyr) > 70 && (
          <Label x={X0 + sx(r.launchPerKWyr) + sx(r.hwPerKWyr) / 2} y={93} size={11} color={C.bg}>
            hardware
          </Label>
        )}
        <Label x={Math.min(W - 70, X0 + sx(r.space) + 6)} y={93} anchor="start" size={12} bold>
          {money(r.space)}
        </Label>

        <Label x={X0 - 10} y={140} anchor="end" size={12}>
          Ground, $/kW·yr
        </Label>
        <rect x={X0} y={124} width={sx(GROUND_FACILITY)} height={26} fill={C.s6} opacity={0.85} />
        <rect x={X0 + sx(GROUND_FACILITY)} y={124} width={sx(GROUND_POWER)} height={26} fill={C.accent} opacity={0.6} />
        <Label x={Math.min(W - 70, X0 + sx(GROUND) + 6)} y={141} anchor="start" size={12} bold>
          {money(GROUND)}
        </Label>
        <Label x={X0} y={176} anchor="start" size={11} color={C.faint}>
          Orbit: launch + hardware over 5 years.
        </Label>
        <Label x={X0} y={193} anchor="start" size={11} color={C.faint}>
          Ground: facility share + electricity. Chips left out of both.
        </Label>
      </Svg>
      <Plot
        height={220}
        x={{ label: "Launch cost ($/kg)", log: true, domain: [30, 10000] }}
        y={{ label: "Cost ($ per kW·yr)", log: true, domain: yDomain }}
        series={[{ points: curve, color: 4, label: "orbit, current settings" }]}
        lines={[{ y: GROUND, label: `ground ≈ $${Math.round(GROUND).toLocaleString("en-US")}`, dashed: true, color: 6 }]}
        markers={[{ x: launch, y: r.space, color: 2 }]}
        // The curve climbs to the right, so the marker's value stands above it on the left, or under it on the right.
        overlay={(s) => {
          const X = s.sx(launch);
          const left = r.space >= GROUND && X > s.plot.x + 70;
          return (
            <text x={left ? X - 10 : X + 10} y={s.sy(r.space) + (left ? -9 : 17)} textAnchor={left ? "end" : "start"} className="w-marker-label">
              {money(r.space)}
            </text>
          );
        }}
      />
    </Figure>
  );
}
