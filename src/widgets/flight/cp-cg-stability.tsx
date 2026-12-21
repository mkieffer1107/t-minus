import { useState } from "react";
import { Arrow, C, Figure, Label, M, Readout, Slider, Svg, arcPath, clamp, formatNumber, useSvgDrag } from "../lib";

/**
 * Static stability of a slender rocket: where the centre of pressure sits relative to the centre of gravity.
 * Lengths are in calibers (body diameters) measured from the nose tip. The normal-force model is a
 * Barrowman-style estimate for a model rocket: an ogive nose of slope 2 per radian, a body tube that adds
 * nothing, and four rectangular fins.
 */
const L_BODY = 14; // overall length, calibers
const L_NOSE = 3;
const NOSE_CP = 0.466 * L_NOSE; // ogive nose: centre of pressure at 0.466 of its length
const NOSE_CN = 2;
const FIN_CHORD = 1.5;
const FIN_LE = L_BODY - FIN_CHORD;
const N_FINS = 4;

/** Normal-force slope of the fin set (per radian, referred to the body cross-section) and its location. */
function finSet(span: number) {
  if (span <= 0) return { cn: 0, x: FIN_LE + 0.25 * FIN_CHORD };
  const R = 0.5;
  const interference = 1 + R / (span + R);
  const cn = (interference * 4 * N_FINS * span * span) / (1 + Math.sqrt(1 + (span / FIN_CHORD) ** 2));
  return { cn, x: FIN_LE + 0.25 * FIN_CHORD };
}

const W = 720;
const H = 250;
const XN = 640; // screen x of the nose tip
const PX = 38; // px per caliber
const YC = 135;

const sx = (cal: number) => XN - cal * PX;

function momentArc(cx: number, cy: number, clockwise: boolean, color: string) {
  const r = 30;
  const a0 = clockwise ? (55 * Math.PI) / 180 : (-55 * Math.PI) / 180;
  const a1 = -a0;
  const tip = { x: cx + r * Math.cos(a1), y: cy - r * Math.sin(a1) };
  // Tangent direction at the tip (screen coordinates, y down).
  const th = a1;
  const tx = clockwise ? Math.sin(th) : -Math.sin(th);
  const ty = clockwise ? Math.cos(th) : -Math.cos(th);
  const hx = tip.x + tx * 9;
  const hy = tip.y + ty * 9;
  return (
    <g>
      <path d={arcPath(cx, cy, r, a0, a1)} fill="none" stroke={color} strokeWidth={2.4} strokeLinecap="round" />
      <polygon points={`${hx},${hy} ${tip.x - ty * 5},${tip.y + tx * 5} ${tip.x + ty * 5},${tip.y - tx * 5}`} fill={color} />
    </g>
  );
}

export default function CpCgStability({ cg: cg0 = 8, span: span0 = 1 }: { cg?: number; span?: number }) {
  const [cg, setCg] = useState(cg0);
  const [span, setSpan] = useState(span0);

  const fins = finSet(span);
  const cnTotal = NOSE_CN + fins.cn;
  const cp = (NOSE_CN * NOSE_CP + fins.cn * fins.x) / cnTotal;
  // The words go by the margin as the readout shows it, so "0.00" never stands beside "tumbles", nor "1.00" beside "too little".
  const margin = Number((cp - cg).toFixed(2));
  const neutral = margin === 0;
  const stable = margin > 0;

  const verdict = neutral
    ? "neutral: nothing turns it back"
    : margin < 0 ? "unstable: tumbles" : margin < 1 ? "marginal: too little" : margin <= 3 ? "stable" : "over-stable: weathercocks hard";
  const tone = margin < 0 ? "bad" : margin < 1 ? "warn" : margin <= 3 ? "good" : "warn";
  const color = margin < 0 ? C.bad : margin < 1 ? C.warn : C.good;

  const drag = useSvgDrag((p) => setCg(clamp(Math.round(((XN - p.x) / PX) * 20) / 20, 3, 12)));

  // Rocket geometry in screen coordinates.
  const r = 0.5 * PX;
  const tail = sx(L_BODY);
  const shoulder = sx(L_NOSE);
  const finTop = YC - r - span * PX;
  const finBot = YC + r + span * PX;
  const cpx = sx(cp);
  const cgx = sx(cg);

  return (
    <Figure
      title="Center of pressure against center of gravity"
      caption={
        <>
          The rocket is flying nose-first, but the air arrives a little from below (the angle is exaggerated). The sideways aerodynamic force acts at
          the <strong>center of pressure</strong> (diamond). If it sits behind the <strong>center of gravity</strong> (circle, draggable) the force
          turns the nose back into the wind. Drag the circle forward and back, then shrink the fins until the diamond crosses it.
        </>
      }
      readouts={
        <>
          <Readout label="Center of pressure" value={cp.toFixed(2)} unit="cal" />
          <Readout label="Center of gravity" value={cg.toFixed(2)} unit="cal" />
          <Readout label="Static margin" value={formatNumber(margin, ".2f")} unit="cal" tone={tone} />
          <Readout label="Verdict" value={verdict} tone={tone} />
        </>
      }
      controls={
        <>
          <Slider label="CG from nose" value={cg} onChange={setCg} min={3} max={12} step={0.05} unit="cal" format={(v) => v.toFixed(2)} />
          <Slider label="Fin span" value={span} onChange={setSpan} min={0} max={1.6} step={0.05} unit="cal" format={(v) => v.toFixed(2)} />
        </>
      }
    >
      <Svg interactive width={W} height={H} label="A rocket in a slight crosswind with its center of pressure and center of gravity marked">
        {/* body tube and nose */}
        <rect x={tail} y={YC - r} width={shoulder - tail} height={2 * r} fill={C.surface2} stroke={C.fg} strokeWidth={1.5} />
        <path
          d={`M${shoulder},${YC - r} Q${shoulder + 1.6 * PX},${YC - r} ${XN},${YC} Q${shoulder + 1.6 * PX},${YC + r} ${shoulder},${YC + r}Z`}
          fill={C.surface2}
          stroke={C.fg}
          strokeWidth={1.5}
        />
        {/* fins */}
        {span > 0 && (
          <>
            <polygon points={`${sx(FIN_LE)},${YC - r} ${sx(FIN_LE)},${finTop} ${tail},${finTop} ${tail},${YC - r}`} fill={C.s4} fillOpacity={0.5} stroke={C.fg} strokeWidth={1.5} />
            <polygon points={`${sx(FIN_LE)},${YC + r} ${sx(FIN_LE)},${finBot} ${tail},${finBot} ${tail},${YC + r}`} fill={C.s4} fillOpacity={0.5} stroke={C.fg} strokeWidth={1.5} />
          </>
        )}
        {/* relative wind */}
        <Arrow x1={XN + 78} y1={YC + 24} x2={XN + 8} y2={YC + 2} color={C.faint} width={2} label="airflow" labelOffset={18} labelAt={0.45} />
        {/* normal force at the CP */}
        <Arrow x1={cpx} y1={YC} x2={cpx} y2={YC - 64} color={C.accent} width={2.6} />
        <Label x={cpx + 9} y={YC - 52} color={C.accent} anchor="start">
          normal force N
        </Label>
        {/* moment about the CG */}
        {!neutral && momentArc(cgx, YC, stable, color)}
        <Label x={span > 0 ? Math.max(cgx, sx(FIN_LE) + 150) : cgx} y={YC + 48} color={color} bold>
          {neutral ? "no moment" : stable ? "restoring moment: nose turns into the wind" : "diverging moment: nose turns away"}
        </Label>
        {/* CP diamond */}
        <polygon points={`${cpx},${YC - 9} ${cpx + 9},${YC} ${cpx},${YC + 9} ${cpx - 9},${YC}`} fill={C.accent} stroke={C.bg} strokeWidth={1.5} />
        {/* CG marker, draggable */}
        <g onPointerDown={drag} style={{ cursor: "ew-resize", touchAction: "none" }}>
          <circle cx={cgx} cy={YC} r={11} fill={C.bg} stroke={C.fg} strokeWidth={2} />
          <path d={`M${cgx},${YC - 11}A11,11 0 0 1 ${cgx + 11},${YC}L${cgx},${YC}ZM${cgx},${YC + 11}A11,11 0 0 1 ${cgx - 11},${YC}L${cgx},${YC}Z`} fill={C.fg} />
          <circle cx={cgx} cy={YC} r={20} fill="transparent" />
        </g>
        {/* caliber ruler */}
        {Array.from({ length: L_BODY + 1 }, (_, i) => (
          <g key={i}>
            <line x1={sx(i)} y1={H - 28} x2={sx(i)} y2={H - 22} stroke={C.faint} />
            {i % 2 === 0 && (
              <Label x={sx(i)} y={H - 10} size={11}>
                {String(i)}
              </Label>
            )}
          </g>
        ))}
        <Label x={sx(L_BODY / 2)} y={H - 42} size={11} color={C.faint}>
          calibers from the nose
        </Label>
      </Svg>
      <div style={{ fontSize: 12, color: C.muted, marginTop: 2 }}>
        Static margin = <M>{"(x_{cp} - x_{cg})/d"}</M>, measured aft from the nose; positive means stable.
      </div>
    </Figure>
  );
}
