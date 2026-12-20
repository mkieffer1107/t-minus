import { useMemo, useState } from "react";
import { C, Figure, G0, Label, M, Plot, Readout, Segmented, Slider, Svg, clamp, linspace } from "../lib";
import { PROPELLANTS, bulkDensity, chamberGas, nozzle, ofMax, ofMin, type Propellant } from "./_propb-chem";

type Family = Propellant["id"];

const FAMILIES: { value: Family; label: string }[] = [
  { value: "methalox", label: "Methane" },
  { value: "kerolox", label: "Kerosene" },
  { value: "hydrolox", label: "Hydrogen" },
];

/** Nozzle area ratio assumed for the "ideal vacuum Isp" read-out. */
const EPS = 40;

function idealVacIsp(p: Propellant, of: number): number {
  const gas = chamberGas(p, of);
  return (gas.cStar * nozzle(EPS, gas.gamma).cfVac) / G0;
}

/**
 * Mixture ratio → flame temperature, molar mass and c*.
 * The point: exhaust speed goes as √(T/M). Running fuel-rich costs a little T
 * and saves a lot of M, so the best mixture is never the stoichiometric one.
 */
export default function MixtureRatioExplorer({ family: family0 = "methalox" }: { family?: Family }) {
  const start: Family = family0 in PROPELLANTS ? family0 : "methalox";
  const [family, setFamily] = useState<Family>(start);
  const [of, setOf] = useState(PROPELLANTS[start].typical);
  const p = PROPELLANTS[family];
  const lo = ofMin(p);
  const hi = ofMax(p);
  const r = clamp(of, lo, hi);

  const curves = useMemo(() => {
    const xs = linspace(lo, hi, 140);
    let best = xs[0]!;
    let bestIsp = -Infinity;
    const T: [number, number][] = [];
    const Mw: [number, number][] = [];
    const cs: [number, number][] = [];
    for (const x of xs) {
      const g = chamberGas(p, x);
      T.push([x, g.Tc]);
      Mw.push([x, g.M]);
      cs.push([x, g.cStar]);
      const isp = idealVacIsp(p, x);
      if (isp > bestIsp) {
        bestIsp = isp;
        best = x;
      }
    }
    const cv = cs.map((c) => c[1]);
    const csDomain: [number, number] = [Math.floor(Math.min(...cv) / 50) * 50 - 50, Math.ceil(Math.max(...cv) / 50) * 50 + 50];
    return { T, Mw, cs, best, csDomain };
  }, [p, lo, hi]);

  const gas = chamberGas(p, r);
  const isp = idealVacIsp(p, r);
  const rho = bulkDensity(p, r);
  const domain = [lo, hi] as const;
  const stoichLine = { x: p.stoich, color: C.faint };
  const rich = r < p.stoich - 0.02;
  const lean = r > p.stoich + 0.02;

  const pick = (f: Family) => {
    setFamily(f);
    setOf(PROPELLANTS[f].typical);
  };

  return (
    <Figure
      title="What the mixture ratio does"
      caption={
        <>
          Start at the <strong>stoichiometric</strong> line and drag O/F to the left. The flame temperature barely moves at first,
          but the molar mass keeps falling, so <M>{"c^* \\propto \\sqrt{T_c/\\mathcal{M}}"}</M> climbs. Then switch propellant: hydrogen's exhaust
          is far lighter (12 to 14 g/mol against 22 to 23), which is its whole advantage. Curves are ideal equilibrium values at about 150 bar (vacuum <M>{"I_{sp}"}</M> for a 40:1 nozzle); real
          engines deliver a few percent less.
        </>
      }
      readouts={
        <>
          <Readout label={<M>{"T_c"}</M>} value={Math.round(gas.Tc)} unit="K" />
          <Readout label={<M>{"\\mathcal{M}"}</M>} value={gas.M.toFixed(1)} unit="g/mol" />
          <Readout label={<M>{"c^*"}</M>} value={Math.round(gas.cStar)} unit="m/s" tone="accent" />
          <Readout label={<>Ideal vacuum <M>{"I_{sp}"}</M></>} value={Math.round(isp)} unit="s" />
          <Readout label="Mixture is" value={rich ? "fuel-rich" : lean ? "oxidizer-rich" : "stoichiometric"} tone={rich ? "good" : lean ? "warn" : "default"} />
          <Readout label="Real engines" value={p.typicalNote} />
        </>
      }
      controls={
        <>
          <Segmented label="Fuel (+ LOX)" value={family} onChange={pick} options={FAMILIES} />
          <Slider label="O/F" value={r} onChange={setOf} min={lo} max={hi} step={0.05} format={(v) => v.toFixed(2)} />
        </>
      }
    >
      <Plot
        height={128}
        hover={false}
        x={{ domain }}
        y={{ label: "Flame temp. (K)", domain: [2300, 4400], ticks: 4 }}
        series={[{ points: curves.T, color: 1 }]}
        markers={[{ x: r, y: gas.Tc, label: `${Math.round(gas.Tc)} K`, color: 1 }]}
        lines={[{ ...stoichLine, label: `stoich. ${p.stoich.toFixed(1)}` }]}
        bands={[{ x1: p.stoich, color: 3, label: "fuel-rich" }]}
      />
      <Plot
        height={128}
        hover={false}
        x={{ domain }}
        y={{ label: "Molar mass (g/mol)", domain: [6, 30], ticks: 4 }}
        series={[{ points: curves.Mw, color: 2 }]}
        markers={[{ x: r, y: gas.M, label: `${gas.M.toFixed(1)} g/mol`, color: 2 }]}
        lines={[stoichLine]}
      />
      <Plot
        height={150}
        hover={false}
        x={{ label: "Mixture ratio O/F (oxidizer mass ÷ fuel mass)", domain }}
        y={{ label: "c* (m/s)", domain: curves.csDomain, ticks: 4 }}
        series={[{ points: curves.cs, color: 3, fill: false }]}
        markers={[{ x: r, y: gas.cStar, label: `${Math.round(gas.cStar)} m/s`, color: 3 }]}
        lines={[stoichLine, { x: curves.best, label: `best Isp at O/F ≈ ${curves.best.toFixed(2)}`, color: C.accent }]}
      />
      <TankBar p={p} of={r} rho={rho} />
    </Figure>
  );
}

/** Tank volume needed per tonne of propellant, split into fuel and oxidizer. */
function TankBar({ p, of, rho }: { p: Propellant; of: number; rho: number }) {
  const W = 640;
  const H = 62;
  const x0 = 62;
  const full = W - x0 - 14;
  const scale = full / 4.5; // px per m³ per tonne
  const vFuel = 1000 / (1 + of) / p.rhoFuel;
  const vOx = (1000 * of) / (1 + of) / p.rhoOx;
  const wf = vFuel * scale;
  const wo = vOx * scale;
  return (
    <Svg width={W} height={H} label="Tank volume per metric ton of propellant, split into fuel and oxidizer">
      <rect x={x0} y={8} width={full} height={20} rx={4} fill={C.surface2} />
      <rect x={x0} y={8} width={wf} height={20} rx={4} fill={C.s1} opacity={0.85} />
      <rect x={x0 + wf} y={8} width={wo} height={20} rx={4} fill={C.s2} opacity={0.85} />
      <Label x={x0 + wf / 2} y={18.5} size={11} bold color={"var(--accent-ink)"}>
        {wf > 44 ? `${p.fuel} tank` : ""}
      </Label>
      <Label x={x0 + wf + wo / 2} y={18.5} size={11} bold color={"var(--accent-ink)"}>
        {wo > 60 ? "LOX tank" : ""}
      </Label>
      <Label x={x0} y={42} anchor="start" size={10.5} color={C.faint}>
        tank volume per metric ton of propellant
      </Label>
      {/* Two short pairs, not one long one: on a phone the lettering is drawn about half as large again. */}
      <Label x={x0 + full} y={42} anchor="end" size={10.5} color={C.faint} mono>
        {`${(vFuel + vOx).toFixed(2)} m³/t`}
      </Label>
      <Label x={x0} y={56} anchor="start" size={10.5} color={C.faint} mono>
        {`fuel ${((100 * vFuel) / (vFuel + vOx)).toFixed(0)}% of the volume, ${(100 / (1 + of)).toFixed(0)}% of the mass`}
      </Label>
      <Label x={x0 + full} y={56} anchor="end" size={10.5} color={C.faint} mono>
        {`bulk density ${Math.round(rho)} kg/m³`}
      </Label>
    </Svg>
  );
}
