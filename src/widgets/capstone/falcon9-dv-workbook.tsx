import { useMemo, useState } from "react";
import { C, Figure, Label, M, Readout, Slider, Svg, clamp, formatNumber, useElementSize } from "../lib";
import { F9_NEEDED, FALCON9, payloadFor, split } from "./_cap1-model";

/**
 * Falcon 9 as a two-line spreadsheet: each stage's ideal Δv from the reference masses,
 * stacked against the Δv that the published expendable payload implies.
 */

const VMAX = 16_000;
/** Drawing geometry: a wide canvas on desktop, a narrower one on a phone so the text stays legible. */
interface Geo {
  W: number;
  X0: number;
  X1: number;
  narrow: boolean;
}
const WIDE: Geo = { W: 640, X0: 150, X1: 615, narrow: false };
const NARROW: Geo = { W: 400, X0: 92, X1: 385, narrow: true };
const H = 250;
const sxOf = (g: Geo) => (v: number) => g.X0 + (clamp(v, 0, VMAX) / VMAX) * (g.X1 - g.X0);

function Bar({ g, y, dv1, dv2, ghost, title }: { g: Geo; y: number; dv1: number; dv2: number; ghost?: boolean; title: string }) {
  const h = 34;
  const sx = sxOf(g);
  const X0 = g.X0;
  const a = sx(dv1);
  const b = sx(dv1 + dv2);
  const op = ghost ? 0.35 : 0.9;
  // White numbers do not show on the pale reference bar.
  const ink = ghost ? C.muted : C.bg;
  return (
    <g>
      <Label x={X0 - 10} y={y + h / 2} anchor="end" size={12} color={ghost ? C.faint : C.fg}>
        {title}
      </Label>
      <rect x={X0} y={y} width={Math.max(a - X0, 0)} height={h} fill={C.s1} opacity={op} rx={3} />
      <rect x={a} y={y} width={Math.max(b - a, 0)} height={h} fill={C.s2} opacity={op} rx={3} />
      {a - X0 > (g.narrow ? 34 : 70) && (
        <Label x={(X0 + a) / 2} y={y + h / 2} size={12} color={ink}>
          {`${g.narrow ? "" : "stage 1: "}${(dv1 / 1000).toFixed(2)}`}
        </Label>
      )}
      {b - a > (g.narrow ? 34 : 70) && (
        // Centered in the part short of the line, which would otherwise run through it for a light payload.
        <Label x={(a + Math.min(b, sx(F9_NEEDED))) / 2} y={y + h / 2} size={12} color={ink}>
          {`${g.narrow ? "" : "stage 2: "}${(dv2 / 1000).toFixed(2)}`}
        </Label>
      )}
    </g>
  );
}

export default function Falcon9DvWorkbook({ payload: p0 = 22.8 }: { payload?: number }) {
  const [payload, setPayload] = useState(clamp(p0, 0, 30));
  const [reserve, setReserve] = useState(0);
  const [isp1, setIsp1] = useState(300);

  const veh = useMemo(() => ({ ...FALCON9, mr1: reserve, isp1 }), [reserve, isp1]);
  const s = split(veh, payload);
  const ref = split(FALCON9, 22.8);
  const maxPayload = payloadFor(veh, F9_NEEDED);
  const margin = s.total - F9_NEEDED;
  const [box, size] = useElementSize({ width: 680, height: 250 });
  const g = size.width < 520 ? NARROW : WIDE;
  const sx = sxOf(g);
  const xNeed = sx(F9_NEEDED);

  return (
    <Figure
      title="Falcon 9 workbook: the Δv stack"
      caption={
        <>
          Each bar is the ideal Δv (km/s) of the two stages, from the reference masses. The dashed line is the Δv that the published
          22.8 t expendable payload implies, so it stands in for &ldquo;what orbit needs&rdquo;. Set the payload to 17.5 t, then raise
          the recovery reserve until the stack just reaches the line again. Then move the stage-1 <M>{"I_{sp}"}</M> by five seconds
          and see how much payload that is worth.
        </>
      }
      readouts={
        <>
          <Readout label={<>Stage 1 <M>{"\\Delta v"}</M></>} value={formatNumber(s.dv1, "int")} unit="m/s" />
          <Readout label={<>Stage 2 <M>{"\\Delta v"}</M></>} value={formatNumber(s.dv2, "int")} unit="m/s" />
          <Readout label="Margin over the line" value={formatNumber(margin, "int")} unit="m/s" tone={margin >= 0 ? "good" : "bad"} />
          <Readout
            label="Payload that just reaches the line"
            value={maxPayload > 0 ? maxPayload.toFixed(1) : "none"}
            unit={maxPayload > 0 ? "t" : undefined}
            tone="accent"
          />
        </>
      }
      controls={
        <>
          <Slider label="Payload" value={payload} onChange={setPayload} min={0} max={30} step={0.1} unit="t" format={(v) => v.toFixed(1)} />
          <Slider label="Recovery reserve left in stage 1" value={reserve} onChange={setReserve} min={0} max={60} step={0.1} unit="t" format={(v) => v.toFixed(1)} />
          <Slider label={<>Stage-1 average <M>{"I_{sp}"}</M></>} value={isp1} onChange={setIsp1} min={282} max={311} step={1} unit="s" />
        </>
      }
    >
      <div ref={box}>
        <Svg width={g.W} height={H} label="Stacked bars of stage-1 and stage-2 delta-v compared with the delta-v the expendable payload implies">
          {[0, 2, 4, 6, 8, 10, 12, 14, 16].map((k) => (
            <g key={k}>
              <line x1={sx(k * 1000)} x2={sx(k * 1000)} y1={30} y2={150} stroke={C.grid} />
              <Label x={sx(k * 1000)} y={162} size={11} color={C.faint}>
                {String(k)}
              </Label>
            </g>
          ))}
          <Label x={(g.X0 + g.X1) / 2} y={180} size={11} color={C.faint}>
            ideal Δv (km/s)
          </Label>
          <Bar g={g} y={42} dv1={s.dv1} dv2={s.dv2} title={g.narrow ? "yours" : "this configuration"} />
          <Bar g={g} y={98} dv1={ref.dv1} dv2={ref.dv2} ghost title={g.narrow ? "22.8 t exp." : "expendable, 22.8 t"} />
          <line x1={xNeed} x2={xNeed} y1={22} y2={150} stroke={C.accent} strokeWidth={2} strokeDasharray="6 4" />
          <Label x={xNeed} y={14} size={11} color={C.accent}>
            {`line: ${(F9_NEEDED / 1000).toFixed(2)} km/s`}
          </Label>
          <Label x={20} y={206} anchor="start" size={12} color={C.muted}>
            {`Stage 2: ${s.m20.toFixed(1)} t → ${s.m2f.toFixed(1)} t (mass ratio ${(s.m20 / s.m2f).toFixed(2)})`}
          </Label>
          <Label x={20} y={230} anchor="start" size={12} color={C.muted}>
            {`Stage 1: ${s.m10.toFixed(1)} t → ${s.m1f.toFixed(1)} t (mass ratio ${(s.m10 / s.m1f).toFixed(2)})`}
          </Label>
        </Svg>
      </div>
    </Figure>
  );
}
