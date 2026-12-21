import { useMemo, useState } from "react";
import { C, Figure, G0, Label, M, Plot, Readout, Slider, Svg, atmosphere, clamp, formatNumber, linspace } from "../lib";
import { R_UNIVERSAL, cStar, idealExpansionRatio, nozzleExit, thrustCoefficient } from "./_propa-gas";
import { flowAlong, nozzleGeometry, wallPaths } from "./_prop1-nozzle";

/** Illustrative Merlin-like kerolox chamber (ideal gas). */
const GAMMA = 1.2;
const PC = 9.7e6;
const CSTAR = cStar(GAMMA, R_UNIVERSAL / 22, 3500);
/** Flow separation is likely once p_e falls below roughly this fraction of p_a (an empirical, Summerfield-type criterion; real nozzles vary between about 0.25 and 0.4). */
const SEP = 0.35;

const fmtKPa = (p: number) => (p >= 10_000 ? (p / 1000).toFixed(0) : p >= 1000 ? (p / 1000).toFixed(1) : (p / 1000).toPrecision(2));

/** Ideally expanded while pₑ is within about 10% of pₐ (|ln(pₑ/pₐ)| < 0.1). The read-out and the drawing's note both use this. */
function expansionOf(pe: number, pa: number): "ideally expanded" | "underexpanded" | "overexpanded" {
  const ratio = pe / Math.max(pa, 1e-6);
  return Math.abs(Math.log(ratio)) < 0.1 ? "ideally expanded" : ratio > 1 ? "underexpanded" : "overexpanded";
}

/**
 * One nozzle, many altitudes: the expansion ratio fixes the exit pressure, the altitude fixes the
 * ambient pressure, and the mismatch sets the thrust coefficient and the shape of the plume.
 */
export default function ExpansionAltitude({ eps: eps0 = 16, altitude = 0 }: { eps?: number; altitude?: number }) {
  const [eps, setEps] = useState(clamp(eps0, 3, 200));
  const [alt, setAlt] = useState(clamp(altitude, 0, 80));

  const noz = useMemo(() => nozzleExit(GAMMA, eps), [eps]);
  const pe = noz.pRatio * PC;
  const pa = atmosphere(alt * 1000).p;
  const cf = thrustCoefficient(noz, eps, pa / PC);
  const isp = (CSTAR * cf) / G0;
  const separated = pe < SEP * pa;
  const state = separated ? "separated" : expansionOf(pe, pa);

  const { curve, envelope, sepTop } = useMemo(() => {
    const hs = linspace(0, 80, 161);
    const c = hs.map((h) => [h, thrustCoefficient(noz, eps, atmosphere(h * 1000).p / PC)] as [number, number]);
    const env = hs.map((h) => {
      const r = atmosphere(h * 1000).p / PC;
      const e = idealExpansionRatio(GAMMA, r);
      return [h, thrustCoefficient(nozzleExit(GAMMA, e), e, r)] as [number, number];
    });
    // Highest altitude at which separation is predicted (pressure falls with height).
    let top = -1;
    for (const h of hs) if (noz.pRatio * PC < SEP * atmosphere(h * 1000).p) top = h;
    return { curve: c, envelope: env, sepTop: top };
  }, [noz, eps]);

  const yMin = Math.min(0, Math.floor(Math.min(...curve.map((p) => p[1])) * 2) / 2);

  return (
    <Figure
      title="One nozzle, every altitude"
      caption={
        <>
          Start with a sea-level nozzle (<M>{"\\varepsilon \\approx 16"}</M>) and drag the <strong>altitude</strong> up: the
          pinched, diamond-studded plume of an overexpanded nozzle straightens, then balloons as the air thins. Now set{" "}
          <M>{"\\varepsilon"}</M> to 165, like the Merlin Vacuum, and return to the ground: the exit pressure is so far below
          ambient that the flow would tear away from the wall. The dashed curve is a nozzle that could reshape itself to
          stay ideally expanded at every altitude. (Plume drawing is schematic.)
        </>
      }
      readouts={
        <>
          <Readout label={<>Exit <M>{"p_e"}</M></>} value={fmtKPa(pe)} unit="kPa" />
          <Readout label={<>Ambient <M>{"p_a"}</M></>} value={fmtKPa(pa)} unit="kPa" />
          <Readout label={separated ? <><M>{"C_F"}</M> if it flowed full</> : <M>{"C_F"}</M>} value={cf.toFixed(3).replace("-", "−")} tone={separated ? "bad" : "accent"} />
          <Readout
            label={separated ? <><M>{"I_{sp}"}</M> if it flowed full</> : <>Ideal <M>{"I_{sp}"}</M>, {state}</>}
            value={Math.round(isp).toString().replace("-", "−")}
            unit="s"
            tone={separated ? "bad" : state === "ideally expanded" ? "good" : "default"}
          />
        </>
      }
      controls={
        <>
          <Slider
            label={<>Expansion ratio <M>{"\\varepsilon"}</M></>}
            value={eps}
            onChange={setEps}
            min={3}
            max={200}
            log
          />
          <Slider label="Altitude" value={alt} onChange={setAlt} min={0} max={80} step={0.5} unit="km" format={(v) => v.toFixed(1)} />
        </>
      }
    >
      <PlumeView eps={eps} pe={pe} pa={pa} />
      <Plot
        height={210}
        x={{ label: "Altitude (km)", domain: [0, 80] }}
        y={{ label: "Thrust coefficient", domain: [yMin, 2.4] }}
        series={[
          { points: envelope, color: C.faint, dashed: true, label: "always ideally expanded" },
          { points: curve, color: 1, label: `ε = ${formatNumber(eps, undefined, { sig: 3 })}` },
        ]}
        bands={sepTop >= 0 ? [{ x0: 0, x1: Math.max(sepTop, 0.5), color: C.bad, label: "separation likely" }] : []}
        markers={[{ x: alt, y: cf, color: 1 }]}
        overlay={({ sx, sy, plot }) => {
          // Under the marker: the curve only rises, and the dashed one runs above it.
          const left = sx(alt) > plot.x + plot.w * 0.72;
          return (
            <text x={sx(alt) + (left ? -10 : 10)} y={sy(cf) + 17} textAnchor={left ? "end" : "start"} className="w-marker-label">
              {cf.toFixed(2).replace("-", "−")}
            </text>
          );
        }}
      />
    </Figure>
  );
}

/** The nozzle (to scale) and a schematic plume whose shape follows p_e/p_a. */
function PlumeView({ eps, pe, pa }: { eps: number; pe: number; pa: number }) {
  const W = 640;
  const H = 190;
  const cy = H / 2;
  const geom = useMemo(() => nozzleGeometry(eps), [eps]);
  // Keep the nozzle small enough that the plume has room to neck down or balloon out.
  const s = Math.min(170 / (geom.xe - geom.x0), 40 / Math.max(geom.re, 2));
  const left = 16;
  const map = (x: number, r: number): [number, number] => [left + (x - geom.x0) * s, cy - r * s];
  const walls = wallPaths(geom, map);
  const [xe] = map(geom.xe, 0);
  const re = geom.re * s;

  // Where would the flow leave the wall? First point where local pressure < SEP · p_a.
  const sepPoint = useMemo(() => {
    if (pe >= SEP * pa) return null;
    const flow = flowAlong(geom, GAMMA, 160);
    const hit = flow.find((f) => f.x > 0 && f.p * PC < SEP * pa);
    return hit ? map(hit.x, hit.r) : null;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [geom, pe, pa, s]);

  const q = clamp(Math.log(pe / Math.max(pa, 1)), -1.6, 6);
  const jet0 = sepPoint ? cy - sepPoint[1] : re; // jet half-width leaving the nozzle
  const Lp = W - xe - 8;
  const N = 240;
  const lam = Math.max(22, 1.8 * jet0);
  const half = (d: number) => {
    if (q >= 0) {
      // Underexpanded: the jet keeps expanding outside; more so the thinner the air.
      const A = Math.min(0.3 * q, 1);
      return jet0 * (1 + A * (1 - Math.exp(-d / (2.5 * Math.max(jet0, 1))))) + 0.02 * d;
    }
    // Overexpanded: the surrounding air squeezes the jet; it necks and recovers in cells.
    return jet0 * (1 + 0.3 * q * Math.pow(Math.sin((Math.PI * d) / lam), 2)) + 0.03 * d;
  };
  const top: string[] = [];
  const bot: string[] = [];
  for (let i = 0; i <= N; i++) {
    const d = (Lp * i) / N;
    const h = Math.min(half(d), cy - 4);
    top.push(`${(xe + d).toFixed(1)},${(cy - h).toFixed(1)}`);
    bot.unshift(`${(xe + d).toFixed(1)},${(cy + h).toFixed(1)}`);
  }
  const plume = `M${top.join(" L")} L${bot.join(" L")} Z`;
  const expansion = expansionOf(pe, pa);
  const diamonds = expansion !== "ideally expanded" && q < 1.6 ? Math.floor(Lp / lam) : 0;

  return (
    <Svg width={W} height={H} label="Rocket nozzle with a schematic exhaust plume whose shape depends on exit and ambient pressure">
      <path d={plume} fill={C.s1} fillOpacity={0.2} />
      {Array.from({ length: diamonds }, (_, k) => {
        const xc = xe + lam * (k + 0.5);
        const hh = Math.min(half(lam * (k + 0.5)), cy - 4) * 0.55;
        const w = lam * 0.28;
        return (
          <path
            key={k}
            d={`M${xc - w},${cy} L${xc},${cy - hh} L${xc + w},${cy} L${xc},${cy + hh} Z`}
            fill={C.s1}
            opacity={0.4 * Math.exp(-k / 2.5)}
          />
        );
      })}
      <path d={walls.outline} fill={C.surface2} opacity={0.6} />
      <path d={walls.upper} fill="none" stroke={C.fg} strokeWidth={2} />
      <path d={walls.lower} fill="none" stroke={C.fg} strokeWidth={2} />
      {sepPoint && (
        <>
          <line x1={sepPoint[0]} y1={sepPoint[1]} x2={xe} y2={sepPoint[1]} stroke={C.bad} strokeWidth={2} strokeDasharray="4 3" />
          <line x1={sepPoint[0]} y1={2 * cy - sepPoint[1]} x2={xe} y2={2 * cy - sepPoint[1]} stroke={C.bad} strokeWidth={2} strokeDasharray="4 3" />
          <circle cx={sepPoint[0]} cy={sepPoint[1]} r={4} fill={C.bad} />
          <circle cx={sepPoint[0]} cy={2 * cy - sepPoint[1]} r={4} fill={C.bad} />
          <Label x={Math.max(sepPoint[0], 58)} y={12} size={11} color={C.bad} bold>
            flow separates
          </Label>
        </>
      )}
      {/* under the nozzle: the plume can fill everything to the right of it */}
      <Label x={left} y={H - 24} anchor="start" size={11.5} color={C.muted}>
        {expansion === "underexpanded" ? "pₑ > pₐ: underexpanded" : expansion === "overexpanded" ? "pₑ < pₐ: overexpanded" : "pₑ ≈ pₐ: ideally expanded"}
      </Label>
    </Svg>
  );
}
