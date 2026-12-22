import { useId, useMemo, useState } from "react";
import { C, Figure, Label, M, Plot, Readout, Slider, Svg, arcPath, clamp, sample } from "../lib";
import { GROUND, overLines, signed } from "./_matha-shared";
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

/** The rim behind a label at x: the right half of the plane is tinted. */
const rimAt = (x: number) => overLines(x < OX ? GROUND : `color-mix(in srgb, ${C.bad} 10%, ${GROUND})`);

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

  // The upper root stands `left` pixels to the left of the imaginary axis and `up` pixels above the real one.
  const left = OX - X(roots.re[0]);
  const up = OY - Y(roots.im);
  const radius = S * wn;
  /** The side of the imaginary axis that faces away from the roots: its numbers and ω_d stand there. */
  const free = left < 0 ? -1 : 1;
  // ω_d is named across the imaginary axis from the root, −ζωₙ at the foot of the dashed line (under the lower root when that is in the way).
  const wdLabel = { x: OX + 15 * free, y: OY - up - 9 };
  const reLabel = { x: left < 0 ? Math.max(OX - left, OX + 18) : Math.min(OX - left, OX - 18), y: OY + (up < 28 ? up + 14 : 13) };
  // ωₙ stands between the radius and the dashed lines if there is room, else across the axis from the radius or above a flat one; a small circle is named beside it.
  const inside = Math.max(up / 2, (22 * up) / left + 6);
  const wnLabel =
    radius < 36
      ? { x: OX + Math.max(radius + 12, 33), y: OY - 10 }
      : left > 0 && inside <= up - 10
        ? { x: OX - 11, y: OY - inside }
        : zeta < 0.75
          ? { x: OX + 12 + Math.max(0, -left), y: OY - up / 2 }
          : { x: OX - left / 2, y: OY - up - 10 };
  // A tick label under one of those names, or under a root, is left out.
  const names = complex ? [wdLabel, reLabel, wnLabel] : [];
  const crosses = [{ x: X(roots.re[0]), y: Y(roots.im) }, { x: X(roots.re[1]), y: Y(-roots.im) }];
  const tickHidden = (x: number, y: number) =>
    names.some((l) => Math.abs(l.x - x) < 24 && Math.abs(l.y - y) < 12) || crosses.some((c) => Math.abs(c.x - x) < 13 && Math.abs(c.y - y) < 11);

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
          : kind === "critical"
            ? { label: "Time constant", value: (1 / wn).toFixed(2), unit: "s" }
            : { label: "Envelope time constant", value: (1 / sigma).toFixed(2), unit: "s" };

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
              {[-8, -6, -4, -2, 2].map((v) => <line key={v} x1={X(v)} y1={4} x2={X(v)} y2={H - 4} stroke={C.grid} strokeWidth={1} />)}
              {[-4, -2, 2, 4].map((v) => <line key={v} x1={4} y1={Y(v)} x2={W - 4} y2={Y(v)} stroke={C.grid} strokeWidth={1} />)}
              <line x1={4} y1={OY} x2={W - 4} y2={OY} stroke={C.faint} strokeWidth={1.2} />
              <line x1={OX} y1={4} x2={OX} y2={H - 4} stroke={C.faint} strokeWidth={1.2} />
              <circle cx={OX} cy={OY} r={radius} fill="none" stroke={C.accent2} strokeWidth={1.2} strokeDasharray="4 4" opacity={0.8} />
              {[-8, -6, -4, -2, 2].map((v) => !tickHidden(X(v), OY + 12) && (
                <g key={v} style={rimAt(X(v))}>
                  <Label x={X(v)} y={OY + 12} size={10} color={C.faint} mono>{signed(v, 0)}</Label>
                </g>
              ))}
              {/* On the left the axis's own name stands where −4j would go. */}
              {(free > 0 ? [-4, -2, 2, 4] : [-2, 2, 4]).map((v) => !tickHidden(OX + 13 * free, Y(v)) && (
                <g key={v} style={rimAt(OX + 13 * free)}>
                  <Label x={OX + 6 * free} y={Y(v)} anchor={free > 0 ? "start" : "end"} size={10} color={C.faint} mono>{`${signed(v, 0)}j`}</Label>
                </g>
              ))}

              {complex && (
                <>
                  <line x1={OX} y1={OY} x2={X(roots.re[0])} y2={Y(roots.im)} stroke={C.accent2} strokeWidth={1.4} />
                  <line x1={X(roots.re[0])} y1={Y(roots.im)} x2={X(roots.re[0])} y2={OY} stroke={C.s1} strokeWidth={1} strokeDasharray="3 3" />
                  <line x1={X(roots.re[0])} y1={Y(roots.im)} x2={OX} y2={Y(roots.im)} stroke={C.s1} strokeWidth={1} strokeDasharray="3 3" />
                  {/* The angle is drawn when the radius reaches past its arc and the gap is wide enough for the letter. */}
                  {radius > 34 && theta > Math.max(0.45, 20 / radius) && (
                    <>
                      <path d={arcPath(OX, OY, 20, Math.PI - theta, Math.PI)} fill="none" stroke={C.muted} strokeWidth={1.2} />
                      <g style={rimAt(0)}>
                        <Label x={OX - 31 * Math.cos(theta / 2)} y={OY - 31 * Math.sin(theta / 2)} size={11} color={C.muted}>θ</Label>
                      </g>
                    </>
                  )}
                  <g style={rimAt(wnLabel.x)}>
                    <Label x={wnLabel.x} y={wnLabel.y} size={11} color={C.accent2}>ωₙ</Label>
                  </g>
                  <g style={rimAt(wdLabel.x)}>
                    <Label x={wdLabel.x} y={wdLabel.y} size={11} color={1}>
                      ω<tspan dy={3} fontSize={8.5}>d</tspan>
                    </Label>
                  </g>
                  <g style={rimAt(reLabel.x)}>
                    <Label x={reLabel.x} y={reLabel.y} size={11} color={1}>−ζωₙ</Label>
                  </g>
                </>
              )}
              {crosses.map((c, i) => <Cross key={i} x={c.x} y={c.y} />)}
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
