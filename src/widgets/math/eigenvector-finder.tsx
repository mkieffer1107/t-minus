import { useMemo, useState } from "react";
import { Arrow, C, ControlRow, DEG, Figure, Label, M, Readout, Segmented, Slider, Svg, Toggle, pathFrom, useSvgDrag } from "../lib";
import { MatrixLabel, overLines, pair, signed } from "./_matha-shared";

const W = 640;
const H = 400;
const OX = 330;
const OY = 205;
/** Pixels per unit. */
const S = 56;

type Mat = readonly [readonly [number, number], readonly [number, number]];

const MATRICES: { key: string; label: string; m: Mat }[] = [
  { key: "sym", label: "Symmetric", m: [[2, 1], [1, 2]] },
  { key: "mixed", label: "One flips", m: [[1, 2], [1, 0]] },
  { key: "shear", label: "Shear", m: [[1, 1], [0, 1]] },
  { key: "rot", label: "Rotation", m: [[0.5, -0.866], [0.866, 0.5]] },
];

interface EigenDir {
  lambda: number;
  /** Direction of the eigenvector, degrees in [0, 180). */
  angle: number;
}

/** Real eigenvalues and eigen-directions of a 2×2 matrix (empty when they are complex). */
function realEigen(m: Mat): EigenDir[] {
  const [[a, b], [c, d]] = m;
  const tr = a + d;
  const det = a * d - b * c;
  const disc = tr * tr - 4 * det;
  if (disc < -1e-9) return [];
  const root = Math.sqrt(Math.max(0, disc));
  const lambdas = root < 1e-6 ? [tr / 2] : [(tr + root) / 2, (tr - root) / 2];
  return lambdas.map((lambda) => {
    let vx: number;
    let vy: number;
    if (Math.abs(b) > 1e-9) [vx, vy] = [b, lambda - a];
    else if (Math.abs(c) > 1e-9) [vx, vy] = [lambda - d, c];
    else [vx, vy] = Math.abs(lambda - a) < 1e-9 ? [1, 0] : [0, 1];
    const angle = (((Math.atan2(vy, vx) / DEG) % 180) + 180) % 180;
    return { lambda, angle };
  });
}

const px = (x: number) => OX + S * x;
const py = (y: number) => OY - S * y;

/** The name of the arrow to (x, y): just past its tip and `side` px off its line. */
function nameAt(text: string, x: number, y: number, side: number, color: string | number) {
  const len = Math.hypot(x, y);
  return <Label x={px(x) + (6 * x + side * y) / len} y={py(y) + (side * x - 6 * y) / len} color={color}>{text}</Label>;
}

/**
 * Turn a unit vector v around the circle and watch Av. For almost every
 * direction Av points somewhere else; in the eigen-directions it stays on v's
 * own line, stretched by the eigenvalue.
 */
export default function EigenvectorFinder({ matrix = "sym", angle = 20 }: { matrix?: string; angle?: number }) {
  const [key, setKey] = useState(MATRICES.some((x) => x.key === matrix) ? matrix : "sym");
  const [deg, setDeg] = useState(((angle % 360) + 360) % 360);
  const [reveal, setReveal] = useState(false);

  const m = MATRICES.find((x) => x.key === key)!.m;
  const eig = useMemo(() => realEigen(m), [m]);

  /** Snap to an eigen-direction when within 2°, so an exact hit is reachable by hand. */
  const snapped = (raw: number) => {
    const a = ((raw % 360) + 360) % 360;
    for (const e of eig) for (const cand of [e.angle, e.angle + 180]) {
      const diff = Math.abs(((a - cand + 540) % 360) - 180);
      if (diff < 2) return cand % 360;
    }
    return a;
  };

  /** The slider snaps only on the way in: otherwise the arrow keys could never leave an eigen-direction again. */
  const slide = (v: number) => {
    const s = snapped(v);
    setDeg(Math.abs(v - s) < Math.abs(deg - s) ? s : v);
  };

  const drag = useSvgDrag((p) => setDeg(snapped(Math.atan2(OY - p.y, p.x - OX) / DEG)));

  const vx = Math.cos(deg * DEG);
  const vy = Math.sin(deg * DEG);
  const ax = m[0][0] * vx + m[0][1] * vy;
  const ay = m[1][0] * vx + m[1][1] * vy;
  const dot = ax * vx + ay * vy;
  // Aligned means on an eigen-direction, where the snap has put v exactly. The angle between v and Av is no proof: a
  // shear turns every direction near its own by less than a degree.
  const aligned = eig.some((e) => Math.abs(((((deg - e.angle) % 180) + 270) % 180) - 90) < 1e-6);
  const turn = Math.atan2(vx * ay - vy * ax, dot) / DEG;
  const between = aligned ? (dot < 0 ? 180 : 0) : turn;
  const tone = aligned ? C.good : undefined;

  const image = useMemo(() => {
    const pts: [number, number][] = [];
    for (let i = 0; i <= 120; i++) {
      const t = (2 * Math.PI * i) / 120;
      pts.push([px(m[0][0] * Math.cos(t) + m[0][1] * Math.sin(t)), py(m[1][0] * Math.cos(t) + m[1][1] * Math.sin(t))]);
    }
    return pathFrom(pts, true);
  }, [m]);

  return (
    <Figure
      title="Hunting for eigenvectors"
      caption={
        <>
          Turn <M>{"\\mathbf{v}"}</M> (drag its tip, or use the slider) and watch <M>{"A\\mathbf{v}"}</M>. Usually the two
          point in different directions. Find the directions where <M>{"A\\mathbf{v}"}</M> lies along{" "}
          <M>{"\\mathbf{v}"}</M>'s own line; both arrows then turn green. Those are the eigenvectors, and the stretch factor is
          the eigenvalue. Then try the <strong>Rotation</strong> matrix: no direction survives.
        </>
      }
      readouts={
        <>
          <Readout label={<M>{"\\mathbf{v}"}</M>} value={pair(vx, vy)} tone="accent" />
          <Readout label={<M>{"A\\mathbf{v}"}</M>} value={pair(ax, ay)} />
          <Readout label={<>Angle from <M>{"\\mathbf{v}"}</M> to <M>{"A\\mathbf{v}"}</M></>} value={`${signed(between, 1)}°`} tone={aligned ? "good" : "default"} />
          <Readout
            label={aligned ? <>Eigenvalue <M>{"\\lambda"}</M></> : "Eigenvector?"}
            value={aligned ? signed(dot) : "not this direction"}
            tone={aligned ? "good" : "default"}
          />
        </>
      }
      controls={
        <>
          <ControlRow>
            <Segmented
              label="Matrix"
              value={key}
              onChange={(k) => {
                setKey(k);
                setDeg(20);
              }}
              options={MATRICES.map((x) => ({ value: x.key, label: x.label }))}
            />
            <Toggle label="Show the eigenvector lines" checked={reveal} onChange={setReveal} />
          </ControlRow>
          <Slider label={<>Direction of <M>{"\\mathbf{v}"}</M></>} value={deg} onChange={slide} min={0} max={360} step={1} unit="°" format={(v) => v.toFixed(0)} />
        </>
      }
    >
      <Svg interactive width={W} height={H} label="A unit vector v and its image Av under a two-by-two matrix; they line up only along the matrix's eigenvectors">
        <line x1={20} y1={OY} x2={W - 20} y2={OY} stroke={C.grid} strokeWidth={1} />
        <line x1={OX} y1={12} x2={OX} y2={H - 12} stroke={C.grid} strokeWidth={1} />
        <circle cx={OX} cy={OY} r={S} fill="none" stroke={C.faint} strokeWidth={1} strokeDasharray="3 4" />
        <path d={image} fill={C.s2} fillOpacity={0.06} stroke={C.s2} strokeWidth={1} opacity={0.6} />
        <Label x={22} y={H - 16} anchor="start" size={10} color={C.faint}>dashed: the unit circle</Label>

        {reveal &&
          eig.map((e, i) => {
            const dx = Math.cos(e.angle * DEG);
            const dy = Math.sin(e.angle * DEG);
            const far = 3.6;
            // The name of a line that climbs to the right goes under it: above, it would stand on the line itself.
            return (
              <g key={i}>
                <line x1={px(-far * dx)} y1={py(-far * dy)} x2={px(far * dx)} y2={py(far * dy)} stroke={C.good} strokeWidth={1.4} strokeDasharray="7 5" opacity={0.75} />
                <Label x={px(3.15 * dx) + 10} y={py(3.15 * dy) + (e.angle > 1 && e.angle < 90 ? 13 : -10)} anchor="start" size={11} color={C.good}>{`λ = ${signed(e.lambda)}`}</Label>
              </g>
            );
          })}
        {reveal && eig.length === 0 && (
          <Label x={OX} y={H - 22} size={12} color={C.warn}>No real eigenvectors: this matrix turns every direction.</Label>
        )}

        {/* the line through v, to judge alignment by eye */}
        <line x1={px(-3.6 * vx)} y1={py(-3.6 * vy)} x2={px(3.6 * vx)} y2={py(3.6 * vy)} stroke={tone ?? C.faint} strokeWidth={1} strokeDasharray="2 5" opacity={0.8} />

        <Arrow x1={OX} y1={OY} x2={px(ax)} y2={py(ay)} color={tone ?? 2} width={3} head={11} />
        <Arrow x1={OX} y1={OY} x2={px(vx)} y2={py(vy)} color={tone ?? 1} width={3} head={11} />
        {/* Each name goes on the side of its arrow away from the other arrow, so neither sits on the other's shaft; the
            ellipse runs through the tip of Av and the circle through the tip of v, so the names break those lines. */}
        <g style={overLines(C.bg)}>
          {nameAt("Av", ax, ay, between >= 0 ? -18 : 18, tone ?? 2)}
          {nameAt("v", vx, vy, between >= 0 ? 18 : -18, tone ?? 1)}
        </g>
        <circle cx={px(vx)} cy={py(vy)} r={10} fill={tone ?? C.s1} fillOpacity={0.22} stroke={tone ?? C.s1} strokeWidth={2} style={{ cursor: "grab" }} onPointerDown={drag} />
        <circle cx={OX} cy={OY} r={3} fill={C.fg} />

        {aligned && (
          <Label x={W - 24} y={30} anchor="end" size={13} color={C.good} bold>
            {`Av = ${signed(dot)} v: an eigenvector`}
          </Label>
        )}
        <MatrixLabel x={22} y={26} m={m} colors={[C.muted, C.muted]} />
      </Svg>
    </Figure>
  );
}
