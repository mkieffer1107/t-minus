import { useId, useMemo, useState } from "react";
import { C, Figure, Label, M, Plot, Readout, Segmented, Slider, Svg, clamp, integrate, pathFrom, useSvgDrag, labelSize } from "../lib";
import { overLines } from "./_matha-shared";
import { arrowheadsAlong, classify2, eig2, eigText, fx } from "./_mathb-util";

/**
 * Phase portrait of the mass–spring–damper in state-space form,
 *   d/dt [x₁, x₂] = [[0, 1], [−k, −c]] [x₁, x₂]      (k = stiffness/mass, c = damping/mass)
 * with the eigenvalues of A read out live and a draggable initial state.
 * Negative stiffness gives the inverted pendulum (a saddle); negative damping pumps energy in.
 */

const W = 640;
const H = 330;
const BOX = { x: 46, y: 10, w: 580, h: 282 };
const XR = 2.5; // x₁ axis runs −XR … XR
const VR = 4; // x₂ axis runs −VR … VR
const T_END = 12;

const sx = (x: number) => BOX.x + ((x + XR) / (2 * XR)) * BOX.w;
const sy = (v: number) => BOX.y + ((VR - v) / (2 * VR)) * BOX.h;

type Preset = "under" | "over" | "undamped" | "inverted" | "pumped";
const PRESETS: Record<Preset, { k: number; c: number; label: string }> = {
  under: { k: 2, c: 0.6, label: "Underdamped" },
  over: { k: 1, c: 3, label: "Overdamped" },
  undamped: { k: 2, c: 0, label: "Undamped" },
  inverted: { k: -1, c: 0.5, label: "Inverted" },
  pumped: { k: 2, c: -0.4, label: "Negative damping" },
};

export default function StatePhasePortrait({ k: k0 = 2, c: c0 = 0.6, x0 = 1.5, v0 = 0 }: { k?: number; c?: number; x0?: number; v0?: number }) {
  const [k, setK] = useState(k0);
  const [c, setC] = useState(c0);
  const [ic, setIc] = useState<[number, number]>([clamp(x0, -XR, XR), clamp(v0, -VR, VR)]);
  const clipId = useId();

  const eig = eig2(0, 1, -k, -c);
  const kind = classify2(eig);

  // Direction field: arrows of fixed pixel length, fading where the state moves slowly.
  const field = useMemo(() => {
    const out: { x: number; y: number; ux: number; uy: number; o: number }[] = [];
    const nx = 17;
    const ny = 9;
    const kx = BOX.w / (2 * XR);
    const ky = BOX.h / (2 * VR);
    for (let i = 0; i < nx; i++) {
      for (let j = 0; j < ny; j++) {
        const x = -XR + ((i + 0.5) / nx) * 2 * XR;
        const v = -VR + ((j + 0.5) / ny) * 2 * VR;
        const dx = v * kx;
        const dy = -(-k * x - c * v) * ky;
        const len = Math.hypot(dx, dy);
        if (len < 1e-6) continue;
        out.push({ x: sx(x), y: sy(v), ux: dx / len, uy: dy / len, o: clamp(0.25 + len / 420, 0.25, 0.85) });
      }
    }
    return out;
  }, [k, c]);

  const traj = useMemo(() => {
    const run = integrate(
      (_t, y) => [y[1]!, -k * y[0]! - c * y[1]!],
      [ic[0], ic[1]],
      0,
      T_END,
      0.02,
      (_t, y) => Math.abs(y[0]!) > 60 || Math.abs(y[1]!) > 60,
    );
    const px: [number, number][] = run.y.map((y) => [sx(y[0]!), sy(y[1]!)]);
    const inside = (p: readonly [number, number]) => p[0] >= BOX.x && p[0] <= BOX.x + BOX.w && p[1] >= BOX.y && p[1] <= BOX.y + BOX.h;
    const heads = arrowheadsAlong(px.filter((p) => Math.abs(p[0]) < 5000 && Math.abs(p[1]) < 5000), 85, 8, 36).filter((s) => {
      const [hx, hy] = s.split(" ")[0]!.split(",").map(Number) as [number, number];
      return inside([hx, hy]);
    });
    return {
      d: pathFrom(px.map((p) => [clamp(p[0], -5000, 5000), clamp(p[1], -5000, 5000)] as [number, number])),
      heads,
      pos: run.t.map((t, i) => [t, run.y[i]![0]!] as [number, number]),
      vel: run.t.map((t, i) => [t, run.y[i]![1]!] as [number, number]),
    };
  }, [k, c, ic]);

  const drag = useSvgDrag((p) => {
    const x = ((p.x - BOX.x) / BOX.w) * 2 * XR - XR;
    const v = VR - ((p.y - BOX.y) / BOX.h) * 2 * VR;
    setIc([Math.round(clamp(x, -XR, XR) * 50) / 50, Math.round(clamp(v, -VR, VR) * 50) / 50]);
  });

  // Real eigenvectors of this A are [1, λ]: straight-line trajectories through the origin.
  const eigLines = eig.complex ? [] : eig.re1 === eig.re2 ? [eig.re1] : [eig.re1, eig.re2];
  const lamColor = (lam: number) => (lam < -1e-9 ? C.good : lam > 1e-9 ? C.bad : C.warn);
  // Name each one near where it leaves the box on the right, on the upper side of its line; the second of two that
  // slope the same way goes below, since they can lie close together.
  const eigNames = eigLines.map((lam, i) => {
    const xe = (Math.abs(lam) * XR <= VR ? XR : VR / Math.abs(lam)) * 0.78;
    const dx = BOX.w / (2 * XR);
    const dy = (-lam * BOX.h) / (2 * VR);
    const len = Math.hypot(dx, dy);
    // Unit normal of the line in pixel space, pointing up the screen (or down it), and far enough along it to clear the letters.
    const side = i === 1 && eig.det > 1e-9 ? -1 : 1;
    const nx = (side * dy) / len;
    const ny = (-side * dx) / len;
    const off = Math.max(15, 30 * Math.abs(nx) + 6 * Math.abs(ny) + 4);
    return {
      lam,
      x: clamp(sx(xe) + nx * off, BOX.x + 40, BOX.x + BOX.w - 40),
      y: clamp(sy(xe * lam) + ny * off, BOX.y + 10, BOX.y + BOX.h - 10),
    };
  });
  // x(0) is written in the top left corner, or in the other one while the dot itself is there.
  const icAtRight = ic[0] < -0.9 && ic[1] > 2.9;
  // The arrows of the field leave room for the names written on it (half-widths as on a phone, where letters are larger).
  const names = [
    { x: icAtRight ? BOX.x + BOX.w - 92 : BOX.x + 92, y: BOX.y + 14, half: 82 },
    ...eigNames.map((n) => ({ x: n.x, y: n.y, half: 33 })),
  ];
  const covered = (a: { x: number; y: number; ux: number; uy: number }) =>
    names.some((n) => Math.abs(a.x - n.x) < n.half + 8 * Math.abs(a.ux) && Math.abs(a.y - n.y) < 8 + 8 * Math.abs(a.uy));

  const active = (Object.keys(PRESETS) as Preset[]).find((p) => Math.abs(PRESETS[p].k - k) < 1e-9 && Math.abs(PRESETS[p].c - c) < 1e-9) ?? "custom";

  return (
    <Figure
      title="Phase portrait of a mass–spring–damper"
      caption={
        <>
          The system is <M>{"\\ddot x + \\tfrac{c}{m}\\,\\dot x + \\tfrac{k}{m}\\,x = 0"}</M>. <strong>Drag the dot</strong> to choose an initial state: position <M>{"x_1"}</M> across, velocity <M>{"x_2"}</M> up. The
          faint arrows are <M>{"\\dot{\\mathbf{x}} = A\\mathbf{x}"}</M>; the bright curve follows them. Slide the damping to zero, then
          below zero. Make the stiffness negative and watch one eigenvector direction pull everything away.
        </>
      }
      readouts={
        <>
          <Readout label="Eigenvalues of A" value={eigText(eig)} tone="accent" />
          <Readout label="Behavior" value={kind.name} tone={kind.tone} />
          <Readout label={<M>{"\\operatorname{tr}A = -c/m"}</M>} value={fx(eig.tr)} />
          <Readout label={<M>{"\\det A = k/m"}</M>} value={fx(eig.det)} />
        </>
      }
      controls={
        <>
          <Slider label={<>Stiffness <M>{"k/m"}</M></>} value={k} onChange={setK} min={-2} max={6} step={0.1} format={(v) => fx(v, 1)} />
          <Slider label={<>Damping <M>{"c/m"}</M></>} value={c} onChange={setC} min={-1} max={4} step={0.05} format={(v) => fx(v, 2)} />
          <Segmented<Preset | "custom">
            value={active}
            onChange={(p) => {
              if (p === "custom") return;
              setK(PRESETS[p].k);
              setC(PRESETS[p].c);
            }}
            options={(Object.keys(PRESETS) as Preset[]).map((p) => ({ value: p, label: PRESETS[p].label }))}
          />
        </>
      }
    >
      <Svg interactive width={W} height={H} label="Phase plane: position on the horizontal axis, velocity on the vertical axis, with the direction field and one trajectory">
        <defs>
          <clipPath id={clipId}>
            <rect x={BOX.x} y={BOX.y} width={BOX.w} height={BOX.h} />
          </clipPath>
        </defs>
        <rect x={BOX.x} y={BOX.y} width={BOX.w} height={BOX.h} fill={C.surface2} opacity={0.35} rx={4} />

        {/* axes */}
        <line x1={BOX.x} x2={BOX.x + BOX.w} y1={sy(0)} y2={sy(0)} stroke={C.faint} strokeWidth={1} opacity={0.7} />
        <line x1={sx(0)} x2={sx(0)} y1={BOX.y} y2={BOX.y + BOX.h} stroke={C.faint} strokeWidth={1} opacity={0.7} />
        {[-2, -1, 1, 2].map((x) => (
          <Label key={`tx${x}`} x={sx(x)} y={BOX.y + BOX.h + 11} size={10.5} color={C.faint} mono>
            {fx(x, 0)}
          </Label>
        ))}
        {[-3, -2, -1, 1, 2, 3].map((v) => (
          <Label key={`ty${v}`} x={BOX.x - 7} y={sy(v)} size={10.5} color={C.faint} anchor="end" mono>
            {fx(v, 0)}
          </Label>
        ))}
        <Label x={BOX.x + BOX.w / 2} y={H - 9} size={11.5}>
          position x₁
        </Label>
        <text transform={`translate(13 ${BOX.y + BOX.h / 2}) rotate(-90)`} textAnchor="middle" className="w-svg-label" fill={C.muted} style={{ fontSize: labelSize(11.5) }}>
          velocity x₂
        </text>

        <g clipPath={`url(#${clipId})`}>
          {/* direction field */}
          {field.filter((a) => !covered(a)).map((a, i) => {
            const L = 8;
            const x1 = a.x - a.ux * L;
            const y1 = a.y - a.uy * L;
            const x2 = a.x + a.ux * L;
            const y2 = a.y + a.uy * L;
            const hx = x2 - a.ux * 5;
            const hy = y2 - a.uy * 5;
            return (
              <g key={i} opacity={a.o}>
                <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={C.faint} strokeWidth={1.1} />
                <polygon points={`${x2.toFixed(1)},${y2.toFixed(1)} ${(hx - a.uy * 2.6).toFixed(1)},${(hy + a.ux * 2.6).toFixed(1)} ${(hx + a.uy * 2.6).toFixed(1)},${(hy - a.ux * 2.6).toFixed(1)}`} fill={C.faint} />
              </g>
            );
          })}

          {/* eigenvector lines (only when the eigenvalues are real) */}
          {eigLines.map((lam, i) => (
            <line
              key={`e${i}`}
              x1={sx(-XR)}
              y1={sy(-XR * lam)}
              x2={sx(XR)}
              y2={sy(XR * lam)}
              stroke={lamColor(lam)}
              strokeWidth={1.6}
              strokeDasharray="7 5"
              opacity={0.9}
            />
          ))}

          {/* the trajectory */}
          <path d={traj.d} fill="none" stroke={C.s1} strokeWidth={2.4} strokeLinejoin="round" strokeLinecap="round" />
          {traj.heads.map((p, i) => (
            <polygon key={`h${i}`} points={p} fill={C.s1} />
          ))}
        </g>

        <g style={overLines()}>
          {eigNames.map((n, i) => (
            <Label key={`el${i}`} x={n.x} y={n.y} size={11} color={lamColor(n.lam)} bold>
              {`λ = ${fx(n.lam)}`}
            </Label>
          ))}
          <Label x={icAtRight ? BOX.x + BOX.w - 10 : BOX.x + 10} y={BOX.y + 14} size={11} anchor={icAtRight ? "end" : "start"} color={C.fg} mono>
            {`x(0) = (${fx(ic[0])}, ${fx(ic[1])})`}
          </Label>
        </g>

        {/* equilibrium and the draggable initial state */}
        <circle cx={sx(0)} cy={sy(0)} r={3.5} fill={C.fg} />
        <rect x={BOX.x} y={BOX.y} width={BOX.w} height={BOX.h} fill="transparent" style={{ cursor: "crosshair" }} onPointerDown={drag} />
        <circle cx={sx(ic[0])} cy={sy(ic[1])} r={8} fill={C.accent} stroke={C.surface} strokeWidth={2.5} style={{ cursor: "grab" }} onPointerDown={drag} />
      </Svg>

      <Plot
        height={150}
        x={{ label: "time t", domain: [0, T_END] }}
        y={{ domain: [-VR, VR], ticks: 4 }}
        series={[
          { points: traj.pos, color: 1, label: "position x₁(t)" },
          { points: traj.vel, color: 2, dashed: true, width: 1.6, label: "velocity x₂(t)" },
        ]}
        legend
      />
    </Figure>
  );
}
