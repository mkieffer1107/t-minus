import { useMemo, useState } from "react";
import { ControlRow, C, Figure, Label, M, Plot, Readout, Segmented, Slider, Svg, Toggle, formatNumber, pathFrom, seriesColor } from "../lib";
import { MATERIALS, fx, stressAt, stressStrainCurve, type Material, type MaterialId } from "./_materials";

/**
 * A tensile test you can run by hand: pull a specimen to a chosen strain and read
 * the stress off the material's curve. Shows the elastic line, yield, work
 * hardening, necking and fracture, and where the specimen ends up if you let go.
 * Curves are idealised (Ramberg–Osgood through typical handbook values).
 */

const ORDER: MaterialId[] = ["alli", "ss-soft", "ss-hard", "ti", "cfrp"];
const ZOOM_MAX = 1.6; // % strain shown in the zoomed (elastic) view
const FULL_MAX = 60; // % strain shown in the full view

type Phase = "elastic" | "yielding" | "plastic" | "necking" | "broken";

/**
 * `keptPct` is the stretch kept on release, in percent, as the readout shows it, so the state and the readout
 * always agree. The curve bends over gradually, so the bar keeps a little before it reaches σy, which is by
 * definition the stress that leaves 0.2 % behind.
 */
function phaseOf(m: Material, eps: number, keptPct: number): Phase {
  if (eps > m.ef) return "broken";
  if (m.sy === null) return "elastic";
  if (eps >= m.eu) return "necking";
  return keptPct === 0 ? "elastic" : keptPct < 0.2 ? "yielding" : "plastic";
}

const PHASE_TEXT: Record<Phase, { text: string; tone: "good" | "warn" | "bad" }> = {
  elastic: { text: "Elastic: springs back", tone: "good" },
  yielding: { text: "Starting to yield: keeps a little", tone: "warn" },
  plastic: { text: "Yielded: stretched for good", tone: "warn" },
  necking: { text: "Necking: about to break", tone: "warn" },
  broken: { text: "Broken", tone: "bad" },
};

export default function StressStrainCurve({ material = "alli", strain = 0.5 }: { material?: MaterialId; strain?: number }) {
  const [id, setId] = useState<MaterialId>(ORDER.includes(material) ? material : "alli");
  const [zoom, setZoom] = useState(true);
  const [pull, setPull] = useState(strain);

  const m = MATERIALS[id];
  const maxPct = zoom ? ZOOM_MAX : Math.min(FULL_MAX, m.ef * 100 * 1.04);
  const pct = Math.min(Math.max(0, pull), maxPct);
  const eps = pct / 100;
  const sigma = stressAt(m, eps);
  // Unloading follows a line parallel to the elastic slope, so this is what stays behind (nothing is left to unload once broken).
  const permanent = eps > m.ef ? NaN : Math.max(0, eps - sigma / m.E);
  const kept = Number.isFinite(permanent) ? fx(permanent * 100, permanent < 0.02 ? 2 : 1) : "—";
  const phase = phaseOf(m, eps, Number(kept));

  const curves = useMemo(
    () => ORDER.map((k) => ({ k, pts: stressStrainCurve(MATERIALS[k]).map(([e, s]) => [e * 100, s] as [number, number]) })),
    [],
  );

  return (
    <Figure
      title="Pull until it breaks"
      caption={
        <>
          Drag <strong>Pull to strain</strong> slowly upward. While the dot is on the straight line the bar springs back when released. Past
          the yield line it does not: the dashed line shows the path back, and where it lands is the stretch the bar keeps. Then switch off the
          zoom to see the whole curve, and compare how far each material goes before it breaks. Curves are idealized from typical values.
        </>
      }
      readouts={
        <>
          <Readout label={<>Stress <M>{"\\sigma"}</M></>} value={phase === "broken" ? "0" : formatNumber(sigma / 1e6, "int")} unit="MPa" tone="accent" />
          <Readout label={<>Strain <M>{"\\varepsilon"}</M></>} value={fx(pct, pct < 2 ? 2 : 1)} unit="%" />
          <Readout label="Stretch kept if released" value={kept} unit={Number.isFinite(permanent) ? "%" : undefined} />
          <Readout label="State" value={PHASE_TEXT[phase].text} tone={PHASE_TEXT[phase].tone} />
        </>
      }
      controls={
        <>
          <ControlRow>
            {/* Scrolls sideways on a phone rather than being clipped. */}
            <div style={{ maxWidth: "100%", overflowX: "auto" }}>
              <Segmented<MaterialId> value={id} onChange={setId} options={ORDER.map((k) => ({ value: k, label: MATERIALS[k].short }))} />
            </div>
          </ControlRow>
          <Slider
            label="Pull to strain"
            value={pct}
            onChange={setPull}
            min={0}
            max={Number(maxPct.toFixed(2))}
            step={zoom ? 0.01 : 0.05}
            unit="%"
            format={(v) => v.toFixed(zoom ? 2 : 1)}
          />
          <Toggle label="Zoom in on the first 1.6% of strain" checked={zoom} onChange={setZoom} />
        </>
      }
    >
      <Plot
        height={290}
        x={{ label: "Strain ε (%)", domain: [0, zoom ? ZOOM_MAX : FULL_MAX] }}
        y={{ label: "Stress σ (MPa)", domain: [0, 1400] }}
        series={curves.map(({ k, pts }) => ({
          points: pts,
          label: MATERIALS[k].short,
          color: MATERIALS[k].color,
          width: k === id ? 3.2 : 1.3,
        }))}
        // No label on the dot: it would lie on the curve or on the notes at the right, and the first readout gives the stress.
        markers={
          phase === "broken"
            ? []
            : [{ x: pct, y: sigma / 1e6, color: m.color }, ...(permanent > 2e-5 ? [{ x: permanent * 100, y: 0, color: C.fg }] : [])]
        }
        overlay={({ sx, sy, plot }) => {
          const col = seriesColor(m.color);
          const right = plot.x + plot.w - 6;
          const fracX = sx(m.ef * 100);
          const fracY = sy((m.su * m.drop) / 1e6);
          // A paper-colored edge, so that a curve or the path back passing behind a note does not strike it out.
          const edge = { paintOrder: "stroke", stroke: C.surface, strokeWidth: 4, strokeLinejoin: "round" } as const;
          // With the zoom off the soft steel's curve ends just under aluminum–lithium's yield line, and the note there would
          // hide the end. The two notes then stand above the two lines, in the order of the lines.
          const stacked = !zoom && m.id === "alli";
          // Carbon fiber breaks on its ultimate line, so on a phone the cross stands under the note and needs room.
          const lift = stacked ? 18 : m.sy === null ? 10 : 5;
          return (
            <g>
              {/* unloading path; the marker on the axis is where it lands */}
              {phase !== "broken" && permanent > 2e-5 && (
                <line x1={sx(pct)} y1={sy(sigma / 1e6)} x2={sx(permanent * 100)} y2={sy(0)} stroke={C.fg} strokeWidth={1.4} strokeDasharray="5 4" opacity={0.75} />
              )}
              {m.sy !== null && (
                <g>
                  <line x1={plot.x} x2={plot.x + plot.w} y1={sy(m.sy / 1e6)} y2={sy(m.sy / 1e6)} stroke={col} strokeWidth={1} strokeDasharray="2 4" opacity={0.8} />
                  <text x={right} y={stacked ? sy(m.su / 1e6) - 5 : sy(m.sy / 1e6) + 13} textAnchor="end" className="w-plot-note" fill={col} style={edge}>
                    {`yield ${formatNumber(m.sy / 1e6, "int")} MPa`}
                  </text>
                </g>
              )}
              <line x1={plot.x} x2={plot.x + plot.w} y1={sy(m.su / 1e6)} y2={sy(m.su / 1e6)} stroke={col} strokeWidth={1} strokeDasharray="2 4" opacity={0.8} />
              <text x={right} y={sy(m.su / 1e6) - lift} textAnchor="end" className="w-plot-note" fill={col} style={edge}>
                {`ultimate ${formatNumber(m.su / 1e6, "int")} MPa`}
              </text>
              {/* fracture cross */}
              <path d={`M${fracX - 5},${fracY - 5}L${fracX + 5},${fracY + 5}M${fracX - 5},${fracY + 5}L${fracX + 5},${fracY - 5}`} stroke={col} strokeWidth={2.2} strokeLinecap="round" />
            </g>
          );
        }}
      />
      <Specimen m={m} eps={eps} permanent={Number.isFinite(permanent) ? permanent : 0} phase={phase} gain={zoom ? 30 : 1} />
    </Figure>
  );
}

/** The test bar itself: grips, the stretched gauge length, a neck, and the break. */
function Specimen({ m, eps, permanent, phase, gain }: { m: Material; eps: number; permanent: number; phase: Phase; gain: number }) {
  const W = 640;
  const H = 74;
  const x0 = 78;
  const L0 = 300;
  const yc = 30;
  const h0 = 20;
  const shown = Math.min(eps, m.ef);
  const len = L0 * (1 + gain * shown);
  const x1 = x0 + len;
  const h = h0 / Math.sqrt(1 + gain * shown);
  const xc = x0 + len / 2;
  const neckT = m.ef > m.eu ? Math.min(1, Math.max(0, (shown - m.eu) / (m.ef - m.eu))) : 0;
  const neck = 0.42 * h * neckT;
  const half = (x: number) => {
    const u = (x - xc) / 34;
    return h / 2 - (Math.abs(u) < 1 ? (neck / 2) * (1 + Math.cos(Math.PI * u)) : 0);
  };
  const outline = (a: number, b: number) => {
    const top: [number, number][] = [];
    const bottom: [number, number][] = [];
    const n = 48;
    for (let i = 0; i <= n; i++) {
      const x = a + ((b - a) * i) / n;
      top.push([x, yc - half(x)]);
      bottom.push([x, yc + half(x)]);
    }
    return pathFrom([...top, ...bottom.reverse()], true);
  };
  const broken = phase === "broken";
  const gap = broken ? 9 : 0;
  const col = seriesColor(m.color);
  const backX = x0 + L0 * (1 + gain * permanent);
  // The name goes left of its line once it would run past the edge on the right (it is widest on a phone).
  const backLeft = backX > W - 160;

  return (
    <Svg width={W} height={H} label={`Test bar of ${m.name} stretched to ${(eps * 100).toFixed(2)} percent strain`}>
      {/* original length */}
      <rect x={x0} y={yc - h0 / 2 - 5} width={L0} height={h0 + 10} fill="none" stroke={C.faint} strokeWidth={1} strokeDasharray="4 4" rx={2} />
      <Label x={x0 + L0 / 2} y={yc + h0 / 2 + 17} size={10.5} color={C.faint}>
        original length
      </Label>
      {/* bar */}
      {broken ? (
        <g>
          <path d={outline(x0, xc - 1)} fill={col} opacity={0.8} />
          <path d={outline(xc + 1, x1)} fill={col} opacity={0.8} transform={`translate(${gap} 0)`} />
        </g>
      ) : (
        <path d={outline(x0, x1)} fill={col} opacity={0.8} />
      )}
      {/* grips */}
      <rect x={x0 - 40} y={yc - 17} width={40} height={34} rx={4} fill={C.surface2} stroke={C.faint} strokeWidth={1.2} />
      <rect x={x1 + gap} y={yc - 17} width={40} height={34} rx={4} fill={C.surface2} stroke={C.faint} strokeWidth={1.2} />
      <path d={`M${x1 + gap + 46},${yc}h22m-7,-5l7,5l-7,5`} fill="none" stroke={C.muted} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M${x0 - 46},${yc}h-22m7,-5l-7,5l7,5`} fill="none" stroke={C.muted} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
      {/* where the free end returns to if the load is removed */}
      {!broken && permanent > 2e-4 && (
        <g>
          <line x1={backX} x2={backX} y1={yc - h0 / 2 - 9} y2={yc + h0 / 2 + 9} stroke={C.fg} strokeWidth={1.6} strokeDasharray="5 4" />
          <Label x={backX + (backLeft ? -6 : 6)} y={yc + h0 / 2 + 17} size={10.5} anchor={backLeft ? "end" : "start"} color={C.muted}>
            springs back to here
          </Label>
        </g>
      )}
      <Label x={4} y={H - 7} size={10.5} anchor="start" color={C.faint}>
        {gain > 1 ? `stretch drawn ×${gain}` : "stretch drawn to scale"}
      </Label>
    </Svg>
  );
}
