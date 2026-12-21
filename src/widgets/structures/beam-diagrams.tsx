import { useMemo, useState } from "react";
import { Arrow, C, Figure, Label, Readout, Segmented, Slider, Svg, formatNumber, pathFrom } from "../lib";
import { fx } from "./_materials";
import { beamCurves, caseMax, clampPosition, peak, type LoadKind, type Support } from "./_struct1-beam";

/**
 * A beam, a load you can slide along it, and the three pictures an engineer draws:
 * the shear-force diagram, the bending-moment diagram and the deflected shape.
 * Everything is in normalised units (span 1, total load 1, EI = 1), so the numbers read as
 * multiples of P L, P L³/EI and so on, whatever the real beam is.
 */

const W = 640;
const H = 400;
const X0 = 70;
const LX = 500;
const sx = (x: number) => X0 + x * LX;

export default function BeamDiagrams({ support: s0 = "cantilever", load: l0 = "point", position = 0.6 }: { support?: Support; load?: LoadKind; position?: number }) {
  const [support, setSupport] = useState<Support>(s0);
  const [load, setLoad] = useState<LoadKind>(l0);
  const [pos, setPos] = useState(position);

  const a = clampPosition(support, pos);
  const curves = useMemo(() => beamCurves(support, load, a), [support, load, a]);
  const scale = caseMax(support, load);
  const pkV = peak(curves.V.map((p) => p[1]), curves.V.map((p) => p[0]));
  const pkM = peak(curves.M, curves.x);
  const pkY = peak(curves.y, curves.x);
  const sym = load === "point" ? "P" : "W";
  // Up to a point load the shear is the same everywhere, so its largest value belongs to a stretch of the beam, not to one x.
  const bothSides = support === "simple" && (load === "uniform" || Math.abs(a - 0.5) < 1e-9);
  const shearPlace = load === "uniform" ? (bothSides ? "at the supports" : "at the wall") : bothSides ? "on each side of P" : pkV.v > 0 ? "left of P" : "right of P";
  const nearest = (x: number) => Math.round(x * (curves.x.length - 1));

  // Drawing geometry.
  const yBeam = 78;
  const dpx = (y: number) => 32 * (y / scale.y);
  const deflected: [number, number][] = curves.x.map((x, i) => [sx(x), yBeam + dpx(curves.y[i])]);
  const yV = 205;
  const yM = 335;
  const ampV = 40;
  const ampM = 42;
  const vPts: [number, number][] = curves.V.map(([x, v]) => [sx(x), yV - (ampV * v) / scale.V]);
  const mPts: [number, number][] = curves.x.map((x, i) => [sx(x), yM - (ampM * curves.M[i]) / scale.M]);
  const area = (pts: [number, number][], y0: number) => pathFrom([[sx(0), y0], ...pts, [sx(1), y0]], true);



  return (
    <Figure
      title="Load, shear, moment, deflection"
      caption={
        <>
          Slide the load along the beam. Notice that the shear diagram is flat between loads and steps by the size of the load where it sits, that the
          moment diagram is the running total of the shear (its slope at any point is the shear there), and that the beam is bent most tightly where the
          moment is largest. A cantilever is worst at the wall; a simply supported beam is worst under the load. Moment is plotted positive when the beam sags.
          Deflection is exaggerated.
        </>
      }
      readouts={
        <>
          <Readout label="Peak shear |V|" value={fx(Math.abs(pkV.v), 3)} unit={sym} />
          <Readout label="Peak moment |M|" value={fx(Math.abs(pkM.v), 3)} unit={`${sym}·L`} tone="accent" />
          <Readout label="Peak deflection δ" value={formatNumber(pkY.v, "3")} unit={`${sym}·L³/EI`} />
          <Readout label="Where the moment peaks" value={`x = ${fx(pkM.x, 2)} L`} />
        </>
      }
      controls={
        <>
          <Segmented<Support> value={support} onChange={setSupport} options={[{ value: "cantilever", label: "Cantilever" }, { value: "simple", label: "Simply supported" }]} />
          <Segmented<LoadKind> value={load} onChange={setLoad} options={[{ value: "point", label: "Point load P" }, { value: "uniform", label: "Uniform load (total W)" }]} />
          <Slider label="Load position a / L" value={a} onChange={setPos} min={0.03} max={support === "simple" ? 0.97 : 1} step={0.01} disabled={load === "uniform"} format={(v) => v.toFixed(2)} />
        </>
      }
    >
      <Svg width={W} height={H} label={`${support === "cantilever" ? "Cantilever" : "Simply supported beam"} with a ${load} load, and its shear, moment and deflection`}>
        {/* beam panel */}
        <line x1={sx(0)} x2={sx(1)} y1={yBeam} y2={yBeam} stroke={C.faint} strokeWidth={1.2} strokeDasharray="5 4" />
        {support === "cantilever" ? (
          <g>
            <rect x={X0 - 14} y={yBeam - 30} width={14} height={60} fill={C.surface2} stroke={C.faint} strokeWidth={1.2} />
            {[-24, -12, 0, 12, 24].map((d) => (
              <line key={d} x1={X0 - 14} y1={yBeam + d + 6} x2={X0 - 22} y2={yBeam + d - 2} stroke={C.faint} strokeWidth={1.2} />
            ))}
          </g>
        ) : (
          [0, 1].map((e) => (
            <g key={e}>
              <path d={`M${sx(e)},${yBeam + 5}l-10,17h20z`} fill={C.surface2} stroke={C.faint} strokeWidth={1.2} />
              <line x1={sx(e) - 16} x2={sx(e) + 16} y1={yBeam + 24} y2={yBeam + 24} stroke={C.faint} strokeWidth={1.5} />
            </g>
          ))
        )}
        <path d={pathFrom(deflected)} fill="none" stroke={C.accent} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
        {load === "point" ? (
          <Arrow x1={sx(a)} y1={yBeam - 50} x2={sx(a)} y2={yBeam + dpx(curves.y[nearest(a)]) - 6} color="var(--warn)" width={2.6} label="P" labelAt={0} labelOffset={13} />
        ) : (
          <g>
            {Array.from({ length: 11 }, (_, i) => (i + 0.5) / 11).map((x) => {
              const k = nearest(x);
              return <Arrow key={x} x1={sx(x)} y1={yBeam - 34} x2={sx(x)} y2={yBeam + dpx(curves.y[k]) - 6} color="var(--warn)" width={1.8} head={7} />;
            })}
            <Label x={sx(1)} y={yBeam - 44} anchor="end" size={12} color={C.warn}>
              total W = w·L
            </Label>
          </g>
        )}
        <circle cx={sx(pkY.x)} cy={yBeam + dpx(pkY.v)} r={4} fill={C.surface} stroke={C.fg} strokeWidth={1.6} />
        <Label x={sx(1)} y={yBeam + 46} anchor="end" size={11} color={C.faint}>
          dashed line: undeformed beam · dot: largest deflection
        </Label>

        {/* shear panel */}
        <Label x={X0} y={144} anchor="start" size={12} bold>
          Shear force V
        </Label>
        <line x1={sx(0)} x2={sx(1)} y1={yV} y2={yV} stroke={C.faint} strokeWidth={1} />
        <path d={area(vPts, yV)} fill={C.accent} opacity={0.16} />
        <path d={pathFrom(vPts)} fill="none" stroke={C.accent} strokeWidth={2.2} strokeLinejoin="round" />
        <Label x={sx(1)} y={144} anchor="end" size={11.5} mono color={C.fg}>
          {`largest: V = ${bothSides ? `±${fx(Math.abs(pkV.v), 3)}` : fx(pkV.v, 3)} ${sym}, ${shearPlace}`}
        </Label>

        {/* moment panel */}
        <Label x={X0} y={272} anchor="start" size={12} bold>
          Moment M (sagging +)
        </Label>
        <line x1={sx(0)} x2={sx(1)} y1={yM} y2={yM} stroke={C.faint} strokeWidth={1} />
        <path d={area(mPts, yM)} fill={C.accent2} opacity={0.18} />
        <path d={pathFrom(mPts)} fill="none" stroke={C.accent2} strokeWidth={2.2} strokeLinejoin="round" />
        <circle cx={sx(pkM.x)} cy={yM - (ampM * pkM.v) / scale.M} r={4} fill={C.surface} stroke={C.fg} strokeWidth={1.6} />
        <Label x={sx(1)} y={272} anchor="end" size={11.5} mono color={C.fg}>
          {`largest: M = ${fx(pkM.v, 3)} ${sym}·L at x = ${fx(pkM.x, 2)} L`}
        </Label>
        <Label x={sx(0)} y={H - 10} size={11} color={C.faint}>
          x = 0
        </Label>
        <Label x={sx(1)} y={H - 10} size={11} color={C.faint}>
          x = L
        </Label>
      </Svg>
    </Figure>
  );
}
