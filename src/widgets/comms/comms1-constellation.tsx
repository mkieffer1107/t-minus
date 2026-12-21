import { useMemo, useState } from "react";
import { C, Figure, Label, M, Readout, Segmented, Slider, Svg } from "../lib";
import { gaussPairs, qfunc } from "./_comms1-math";

type Mod = 2 | 4 | 16 | 64;
const N_SYM = 600;

/** Points of an M-ary constellation normalised to unit average symbol energy, with Gray-free index order. */
function points(m: Mod): [number, number][] {
  if (m === 2) return [[-1, 0], [1, 0]];
  const L = Math.sqrt(m);
  const es = (2 * (m - 1)) / 3; // average energy for odd-integer levels
  const scale = 1 / Math.sqrt(es);
  const out: [number, number][] = [];
  for (let a = 0; a < L; a++) for (let b = 0; b < L; b++) out.push([(2 * a - (L - 1)) * scale, (2 * b - (L - 1)) * scale]);
  return out;
}

/** Theoretical bit-error rate for Gray-coded M-ary signalling against Eb/N0 (linear). */
function berTheory(m: Mod, ebn0: number): number {
  if (m <= 4) return qfunc(Math.sqrt(2 * ebn0));
  const k = Math.log2(m);
  return ((4 / k) * (1 - 1 / Math.sqrt(m))) * qfunc(Math.sqrt(((3 * k) / (m - 1)) * ebn0));
}

const NOISE = gaussPairs(N_SYM, 20240611);

export default function ConstellationNoise({ m: m0 = 4, ebn0: e0 = 10 }: { m?: number; ebn0?: number }) {
  const [m, setM] = useState<Mod>(([2, 4, 16, 64] as number[]).includes(m0) ? (m0 as Mod) : 4);
  const [ebn0dB, setE] = useState(Math.min(24, Math.max(0, e0)));

  const k = Math.log2(m);
  const pts = useMemo(() => points(m), [m]);
  const ebn0 = Math.pow(10, ebn0dB / 10);
  const sigma = Math.sqrt(1 / (2 * k * ebn0)); // Es = 1, per-component noise std

  const { cloud, errors } = useMemo(() => {
    let errs = 0;
    const cl = NOISE.map(([nx, ny], i) => {
      const idx = i % pts.length;
      const [sx, sy] = pts[idx];
      const rx = sx + sigma * nx;
      const ry = sy + sigma * ny;
      let best = 0;
      let bd = Infinity;
      for (let j = 0; j < pts.length; j++) {
        const d = (rx - pts[j][0]) ** 2 + (ry - pts[j][1]) ** 2;
        if (d < bd) { bd = d; best = j; }
      }
      const wrong = best !== idx;
      if (wrong) errs++;
      return { rx, ry, wrong };
    });
    return { cloud: cl, errors: errs };
  }, [pts, sigma]);

  const W = 420, H = 420, R = 1.6; // plot half-range
  const px = (x: number) => W / 2 + (x / R) * (W / 2 - 14);
  const py = (y: number) => H / 2 - (y / R) * (H / 2 - 14);
  const ber = berTheory(m, ebn0);
  const L = m === 2 ? 2 : Math.sqrt(m);
  const lvl = m === 2 ? 1 : 1 / Math.sqrt((2 * (m - 1)) / 3);
  const bounds = Array.from({ length: L - 1 }, (_, a) => (2 * a - (L - 1) + 1) * lvl);
  const names: Record<number, string> = { 2: "BPSK", 4: "QPSK", 16: "16-QAM", 64: "64-QAM" };

  return (
    <Figure
      title="Constellation in noise"
      caption={<>Each dot is one received symbol: a transmitted point plus Gaussian noise. The dashed lines are the decision boundaries; dots shown in red have crossed one and would be decoded as the wrong symbol. Lower <M>{"E_b/N_0"}</M>, or pack in more points, and the clouds start to overlap.</>}
      readouts={
        <>
          <Readout label="Bits per symbol" value={k} sig={1} />
          <Readout label="Theoretical BER" value={ber} sig={2} tone={ber < 1e-4 ? "good" : ber < 1e-2 ? "warn" : "bad"} />
          <Readout label={`Symbol errors in ${N_SYM}`} value={errors} sig={4} />
        </>
      }
      controls={
        <>
          <Segmented value={m} onChange={setM} options={[{ value: 2, label: "BPSK" }, { value: 4, label: "QPSK" }, { value: 16, label: "16-QAM" }, { value: 64, label: "64-QAM" }]} />
          <Slider label={<M>{"E_b/N_0"}</M>} value={ebn0dB} onChange={setE} min={0} max={24} step={0.5} unit="dB" />
        </>
      }
    >
      {/* In heavy noise some symbols land outside the drawing: cut them off at its edge, short of the title and the read-outs. */}
      <div style={{ overflow: "hidden" }}>
        <Svg width={W} height={H} maxWidth={520} label={`${names[m]} constellation with noise at Eb/N0 of ${ebn0dB} dB`}>
          <line x1={14} y1={H / 2} x2={W - 14} y2={H / 2} stroke={C.grid} />
          <line x1={W / 2} y1={14} x2={W / 2} y2={H - 14} stroke={C.grid} />
          {/* decision boundaries: half-way between neighbouring points */}
          {bounds.map((b) => (
            <g key={`b${b}`}>
              {m !== 2 && <line x1={14} x2={W - 14} y1={py(b)} y2={py(b)} stroke={C.faint} strokeDasharray="4 4" strokeWidth={1} opacity={0.6} />}
              <line x1={px(b)} x2={px(b)} y1={14} y2={H - 14} stroke={C.faint} strokeDasharray="4 4" strokeWidth={1} opacity={0.6} />
            </g>
          ))}
          {cloud.map((c, i) => (
            <circle key={i} cx={px(c.rx)} cy={py(c.ry)} fill={c.wrong ? C.bad : C.s2} opacity={c.wrong ? 0.95 : 0.45} r={c.wrong ? 2.4 : 2} />
          ))}
          {pts.map(([x, y], i) => (
            <circle key={i} cx={px(x)} cy={py(y)} r={4} fill="none" stroke={C.fg} strokeWidth={1.5} />
          ))}
          <Label x={W - 18} y={H / 2 - 6} anchor="end" size={12} color={C.muted}>I</Label>
          <Label x={W / 2 + 8} y={22} anchor="start" size={12} color={C.muted}>Q</Label>
          <Label x={18} y={H - 12} anchor="start" size={12} color={C.muted}>{names[m]}</Label>
        </Svg>
      </div>
    </Figure>
  );
}
