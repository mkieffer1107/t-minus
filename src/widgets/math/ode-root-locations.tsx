import { useId, useMemo, useState } from "react";
import { C, Figure, Label, M, Plot, Readout, Slider, Svg, arcPath, clamp, sample } from "../lib";
import { complexText, signed } from "./_matha-shared";
import { FLAVOUR_NAME, characteristicRoots, flavour, freeResponse } from "./_matha-second-order";

const W = 320;
const H = 250;
const OX = 236;
const OY = 125;
/** Pixels per unit (1/s on the real axis, rad/s on the imaginary axis). */
const S = 26;
const T_MAX = 12;

const X = (re: number) => OX + S * re;
const Y = (im: number) => OY - S * im;

function Cross({ x, y }: { x: number; y: number }) {
  const k = 6;
  return (
    <g stroke={C.s1} strokeWidth={2.6} strokeLinecap="round">
      <line x1={x - k} y1={y - k} x2={x + k} y2={y + k} />
      <line x1={x - k} y1={y + k} x2={x + k} y2={y - k} />
    </g>
  );
}

/**
 * The two characteristic roots of x″ + 2ζωₙx′ + ωₙ²x = 0 in the complex plane,
 * beside the free response they produce. Real part = decay rate, imaginary
 * part = oscillation frequency, distance from the origin = ωₙ.
 */
export default function OdeRootLocations({ zeta: zeta0 = 0.25, wn: wn0 = 2 }: { zeta?: number; wn?: number }) {
  const [zeta, setZeta] = useState(clamp(zeta0, -0.2, 1.5));
  const [wn, setWn] = useState(clamp(wn0, 0.5, 3));
  const clipId = useId();

  const kind = flavour(zeta);
  const roots = characteristicRoots(zeta, wn);
  const complex = roots.im > 0;
  const theta = complex ? Math.acos(clamp(zeta, -1, 1)) : 0;

  const { response, upper, lower } = useMemo(() => {
    const env = Math.abs(zeta) < 0.995 && Math.abs(zeta) > 1e-9 ? 1 / Math.sqrt(1 - zeta * zeta) : null;
    return {
      response: sample((t) => freeResponse(zeta, wn, 1, 0, t), 0, T_MAX, 480),
      upper: env === null ? null : sample((t) => env * Math.exp(-zeta * wn * t), 0, T_MAX, 120),
      lower: env === null ? null : sample((t) => -env * Math.exp(-zeta * wn * t), 0, T_MAX, 120),
    };
  }, [zeta, wn]);

  // Positions of the ωₙ and ω_d labels, so an imaginary-axis tick label underneath them can be dropped.
  const wnLabel = { x: (OX + X(roots.re[0])) / 2 - 4, y: (OY + Y(roots.im)) / 2 - 11 };
  const wdLabel = { x: OX + 14, y: Y(roots.im) - 9 };
  const tickHidden = (v: number) =>
    complex && [wnLabel, wdLabel].some((l) => Math.abs(l.y - Y(v)) < 15 && l.x > OX - 8 && l.x < OX + 32);

  const rootsText = complex
    ? `${signed(roots.re[0])} ± ${roots.im.toFixed(2)}j`
    : kind === "critical"
      ? `${signed(roots.re[0])} (twice)`
      : `${signed(roots.re[0])} and ${signed(roots.re[1])}`;
  const sigma = zeta * wn;
  const decay =
    kind === "undamped"
      ? { label: "Decay", value: "never", unit: undefined }
      : kind === "unstable"
        ? { label: "Amplitude doubles every", value: (Math.log(2) / -sigma).toFixed(2), unit: "s" }
        : kind === "overdamped"
          ? { label: "Slow time constant", value: (-1 / roots.re[0]).toFixed(2), unit: "s" }
          : { label: "Envelope time constant", value: (1 / (kind === "critical" ? wn : sigma)).toFixed(2), unit: "s" };

  return (
    <Figure
      title="Where the roots are is what the system does"
      caption={
        <>
          Slide <M>{"\\zeta"}</M> from 0 to 1.5 and follow the two crosses: they travel around a circle of radius{" "}
          <M>{"\\omega_n"}</M>, meet on the real axis at <M>{"\\zeta = 1"}</M>, then split apart along it. Their distance to
          the left of the vertical axis sets how fast the response dies; their height above the horizontal axis sets how fast
          it oscillates. Push <M>{"\\zeta"}</M> below zero and the roots cross into the right half: the response grows.
        </>
      }
      readouts={
        <>
          <Readout label={<>Roots <M>{"s"}</M></>} value={rootsText} tone="accent" />
          <Readout label="Response" value={FLAVOUR_NAME[kind]} tone={kind === "unstable" ? "bad" : kind === "undamped" ? "warn" : "good"} />
          <Readout label={<>Oscillates at <M>{"\\omega_d"}</M></>} value={complex ? roots.im.toFixed(2) : "no oscillation"} unit={complex ? "rad/s" : undefined} />
          <Readout label={decay.label} value={decay.value} unit={decay.unit} />
        </>
      }
      controls={
        <>
          <Slider label={<>Damping ratio <M>{"\\zeta"}</M></>} value={zeta} onChange={setZeta} min={-0.2} max={1.5} step={0.01} format={(v) => signed(v)} />
          <Slider label={<>Natural frequency <M>{"\\omega_n"}</M></>} value={wn} onChange={setWn} min={0.5} max={3} step={0.1} unit="rad/s" format={(v) => v.toFixed(1)} />
        </>
      }
    >
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "4px 14px" }}>
        <div style={{ flex: "1 1 250px", minWidth: 220, maxWidth: 360 }}>
          <Svg width={W} height={H} label="The complex plane showing the two characteristic roots">
            <defs>
              <clipPath id={clipId}>
                <rect x={4} y={4} width={W - 8} height={H - 8} rx={6} />
              </clipPath>
            </defs>
            <g clipPath={`url(#${clipId})`}>
              <rect x={4} y={4} width={W - 8} height={H - 8} fill={C.surface2} opacity={0.35} />
              <rect x={OX} y={4} width={W - OX} height={H - 8} fill={C.bad} opacity={0.1} />
              {[-8, -6, -4, -2, 2].map((v) => (
                <g key={`r${v}`}>
                  <line x1={X(v)} y1={4} x2={X(v)} y2={H - 4} stroke={C.grid} strokeWidth={1} />
                  <Label x={X(v)} y={OY + 12} size={10} color={C.faint} mono>{signed(v, 0)}</Label>
                </g>
              ))}
              {[-4, -2, 2, 4].map((v) => (
                <g key={`i${v}`}>
                  <line x1={4} y1={Y(v)} x2={W - 4} y2={Y(v)} stroke={C.grid} strokeWidth={1} />
                  {!tickHidden(v) && (
                    <Label x={OX + 6} y={Y(v)} anchor="start" size={10} color={C.faint} mono>{`${signed(v, 0)}j`}</Label>
                  )}
                </g>
              ))}
              <line x1={4} y1={OY} x2={W - 4} y2={OY} stroke={C.faint} strokeWidth={1.2} />
              <line x1={OX} y1={4} x2={OX} y2={H - 4} stroke={C.faint} strokeWidth={1.2} />
              <circle cx={OX} cy={OY} r={S * wn} fill="none" stroke={C.accent2} strokeWidth={1.2} strokeDasharray="4 4" opacity={0.8} />

              {complex && (
                <>
                  <line x1={OX} y1={OY} x2={X(roots.re[0])} y2={Y(roots.im)} stroke={C.accent2} strokeWidth={1.4} />
                  <line x1={X(roots.re[0])} y1={Y(roots.im)} x2={X(roots.re[0])} y2={OY} stroke={C.s1} strokeWidth={1} strokeDasharray="3 3" />
                  <line x1={X(roots.re[0])} y1={Y(roots.im)} x2={OX} y2={Y(roots.im)} stroke={C.s1} strokeWidth={1} strokeDasharray="3 3" />
                  {theta > 0.12 && theta < Math.PI / 2 + 0.3 && (
                    <>
                      <path d={arcPath(OX, OY, 20, Math.PI - theta, Math.PI)} fill="none" stroke={C.muted} strokeWidth={1.2} />
                      <Label x={OX - 31 * Math.cos(theta / 2)} y={OY - 31 * Math.sin(theta / 2)} size={11} color={C.muted}>θ</Label>
                    </>
                  )}
                  <Label x={wnLabel.x} y={wnLabel.y} size={11} color={C.accent2}>ωₙ</Label>
                  <Label x={wdLabel.x - 6} y={wdLabel.y} anchor="start" size={11} color={1}>
                    ω<tspan dy={3} fontSize={8.5}>d</tspan>
                  </Label>
                  <Label x={X(roots.re[0])} y={OY + 25} size={11} color={1}>−ζωₙ</Label>
                </>
              )}
              <Cross x={X(roots.re[0])} y={Y(roots.im)} />
              <Cross x={X(roots.re[1])} y={Y(-roots.im)} />
            </g>
            <Label x={12} y={16} anchor="start" size={10.5} color={C.good}>decays</Label>
            <Label x={W - 10} y={16} anchor="end" size={10.5} color={C.bad}>grows</Label>
            <Label x={12} y={H - 13} anchor="start" size={10} color={C.faint}>real part (1/s) →</Label>
            <Label x={OX - 6} y={H - 13} anchor="end" size={10} color={C.faint}>imaginary part (rad/s) ↑</Label>
          </Svg>
        </div>
        <div style={{ flex: "1.4 1 300px", minWidth: 260 }}>
          <Plot
            height={250}
            x={{ label: "time (s)", domain: [0, T_MAX] }}
            y={{ label: "x(t), released from x = 1", domain: [-1.4, 1.4] }}
            series={[
              ...(upper && lower
                ? [
                    { points: upper, color: C.faint, dashed: true, width: 1.3 },
                    { points: lower, color: C.faint, dashed: true, width: 1.3 },
                  ]
                : []),
              { points: response, color: 1, width: 2.5 },
            ]}
            lines={[{ y: 0, dashed: false, color: C.faint }]}
            hover={false}
          />
        </div>
      </div>
    </Figure>
  );
}
