import { useEffect, useRef, useState } from "react";
import { Arrow, Button, C, Figure, Label, M, Plot, Readout, Slider, Svg, Toggle, useAnimationFrame, useLab, formatNumber, useSvgDrag } from "../lib";
import {
  ACC_LSB_PER_G, DT, FS, GYRO_LSB_PER_DPS, accelTilt, initialState, integrateGyro, meanStd, rng, step,
  type ImuState, type Sample,
} from "./_e5-imu";

/**
 * A virtual MPU-6050-class IMU on a board you tilt by dragging. It streams raw
 * register counts (like a serial monitor) and converts them to g and °/s, then
 * computes the tilt two ways: from the accelerometer with atan2 (noisy, fooled
 * by motion, never drifts) and by integrating the gyro (smooth, drifts with the
 * bias). Holding still measures the bias; subtracting it stops most of the drift.
 *
 * Lab achievements: imu-tilt-30, imu-bias, imu-drift-10, imu-drift-fixed.
 */

const W = 360;
const H = 322; // leaves a line under the board for its true tilt, even when it stands on end
const PX = 180;
const PY = 150;
const HALF = 140; // px, half the board length
const CHIP = 80; // px from the pivot to the chip
const WINDOW = 10; // s of history shown
const BIAS_TIME = 5; // s of stillness to measure the bias
const FIX_TIME = 20; // s with bias subtracted
const DEG = Math.PI / 180;

interface Row { t: number; acc: number; gyro: number; truth: number; axg: number; azg: number; gyd: number }

interface Sim {
  r: ReturnType<typeof rng>;
  s: ImuState;
  last: Sample;
  hist: Row[];
  thetaG: number;
  corrOn: boolean;
  biasEst: number | null;
  noise: { gy: number; az: number } | null;
  win: { gy: number[]; az: number[] };
  stillFor: number;
  accRecent: number[];
  corrSince: number;
  lines: number[][];
  n: number;
  /** The learner has touched a control or the board (so a bias measured on page load does not tick the step). */
  interacted: boolean;
  /** Re-zero was pressed with the bias still in (the drift step asks for it). */
  rezeroed: boolean;
}

/** Right-hand edges of the serial monitor's six columns (ax ay az gx gy gz). */
const COLS = [408, 452, 496, 540, 584, 626];
/** Always signed, with a real minus sign; a value that rounds to zero reads "+0.0", not "−0.0". */
const fmt = (v: number, d: number) => {
  const a = Math.abs(v).toFixed(d);
  return (v < 0 && Number(a) !== 0 ? "−" : "+") + a;
};

function advance(sim: Sim, report: (k: string) => void) {
  const shaken = sim.s.shakeLeft > 0; // asked before the step, which may end the shake but still shakes this sample
  const smp = step(sim.s, sim.r);
  sim.last = smp;
  sim.n++;
  const acc = accelTilt(smp.ax, smp.az);
  sim.thetaG = integrateGyro(sim.thetaG, smp.gy, sim.corrOn && sim.biasEst !== null ? sim.biasEst : 0);
  sim.accRecent.push(acc);
  if (sim.accRecent.length > FS / 2) sim.accRecent.shift();
  const accAvg = meanStd(sim.accRecent).mean;

  const still = Math.abs(smp.rateTrue) < 0.3 && Math.abs(sim.s.target - sim.s.theta) < 0.2 * DEG && !shaken;
  if (still) {
    sim.stillFor += DT;
    sim.win.gy.push(smp.gy / GYRO_LSB_PER_DPS);
    sim.win.az.push(smp.az / ACC_LSB_PER_G);
    if (sim.win.gy.length > 30 * FS) { sim.win.gy.shift(); sim.win.az.shift(); }
    if (sim.stillFor >= BIAS_TIME) {
      const g = meanStd(sim.win.gy);
      if (sim.biasEst === null && sim.corrOn) {
        sim.thetaG = accAvg; // first measurement with the correction already on: start clean
        sim.corrSince = smp.t;
      }
      sim.biasEst = g.mean;
      sim.noise = { gy: g.std, az: meanStd(sim.win.az).std };
      if (sim.interacted) report("imu-bias");
    }
  } else {
    sim.stillFor = 0;
    sim.win.gy.length = 0;
    sim.win.az.length = 0;
  }
  if (sim.stillFor >= 1 && Math.abs(Math.abs(accAvg) - 30) <= 1.5) report("imu-tilt-30");
  if (!sim.corrOn && sim.rezeroed && sim.stillFor >= 0.5 && Math.abs(sim.thetaG - accAvg) >= 10) report("imu-drift-10");
  if (sim.corrOn && sim.biasEst !== null && smp.t - sim.corrSince >= FIX_TIME && sim.stillFor >= 0.5 && Math.abs(sim.thetaG - accAvg) < 1) {
    report("imu-drift-fixed");
  }

  sim.hist.push({ t: smp.t, acc, gyro: sim.thetaG, truth: smp.thetaTrue, axg: smp.ax / ACC_LSB_PER_G, azg: smp.az / ACC_LSB_PER_G, gyd: smp.gy / GYRO_LSB_PER_DPS });
  while (sim.hist.length && sim.hist[0]!.t < smp.t - WINDOW) sim.hist.shift();
  if (sim.n % 10 === 0) {
    sim.lines.push([smp.ax, smp.ay, smp.az, smp.gx, smp.gy, smp.gz]);
    if (sim.lines.length > 6) sim.lines.shift();
  }
}

function makeSim(seed: number, bias: number): Sim {
  const r = rng(seed);
  const s = initialState(bias);
  const sim: Sim = {
    r, s, last: step(s, r), hist: [], thetaG: 0, corrOn: false, biasEst: null, noise: null,
    win: { gy: [], az: [] }, stillFor: 0, accRecent: [], corrSince: 0, lines: [], n: 0, interacted: false, rezeroed: false,
  };
  for (let k = 0; k < 2 * FS; k++) advance(sim, () => {});
  // Start the gyro angle on the accelerometer's, and the clocks at zero, with the warm-up left out of the plots.
  sim.thetaG = meanStd(sim.accRecent).mean;
  sim.hist.length = 0;
  sim.s.t = 0;
  sim.stillFor = 0;
  sim.win = { gy: [], az: [] };
  return sim;
}

export default function ImuBench({ seed = 7, bias = 1.6 }: { seed?: number; bias?: number }) {
  const lab = useLab();
  const labRef = useRef(lab);
  labRef.current = lab;
  const simRef = useRef<Sim | null>(null);
  if (!simRef.current) simRef.current = makeSim(seed, bias);
  const sim = simRef.current;

  const [, setTick] = useState(0);
  const [target, setTarget] = useState(0);
  const [corr, setCorr] = useState(false);
  const [running, setRunning] = useState(true);
  const [visible, setVisible] = useState(true);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const acc = useRef(0);
  const lastDraw = useRef(0);

  // A fresh board with its own random bias on every visit (client only, so the server render stays deterministic).
  useEffect(() => {
    const b = (0.8 + 1.7 * Math.random()) * (Math.random() < 0.5 ? -1 : 1);
    simRef.current = makeSim(Math.floor(Math.random() * 1e9), b);
    setTick((k) => k + 1);
  }, []);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver((es) => setVisible(es.some((e) => e.isIntersecting)));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useAnimationFrame((dt) => {
    const sm = simRef.current!;
    acc.current += dt;
    let k = 0;
    while (acc.current >= DT && k < 10) {
      advance(sm, (key) => labRef.current.report(key));
      acc.current -= DT;
      k++;
    }
    if (k === 10) acc.current = 0;
    const now = performance.now();
    if (now - lastDraw.current > 66) {
      lastDraw.current = now;
      setTick((x) => x + 1);
    }
  }, running && visible);

  const setTargetDeg = (d: number) => {
    const v = Math.max(-90, Math.min(90, d));
    setTarget(v);
    sim.s.target = v * DEG;
    sim.interacted = true;
  };
  const drag = useSvgDrag((p) => {
    const dx = p.x - PX;
    const dy = PY - p.y;
    const d = Math.abs(dx) < 1e-6 ? (dy >= 0 ? 90 : -90) : Math.atan(dy / dx) / DEG;
    setTargetDeg(Math.round(d));
  });
  const accAvg = meanStd(sim.accRecent).mean;
  const rezero = () => {
    sim.thetaG = accAvg;
    sim.corrSince = sim.s.t;
    sim.interacted = true;
    sim.rezeroed = !sim.corrOn;
  };
  const toggleCorr = (v: boolean) => {
    setCorr(v);
    sim.corrOn = v;
    sim.interacted = true;
    if (v) rezero();
    else sim.rezeroed = false;
  };

  const L = sim.last;
  const th = L.thetaTrue;
  const axg = L.ax / ACC_LSB_PER_G;
  const azg = L.az / ACC_LSB_PER_G;
  const gyd = L.gy / GYRO_LSB_PER_DPS;
  const accNow = accelTilt(L.ax, L.az);
  const tEnd = Math.max(WINDOW, L.t);
  const dec = sim.hist.filter((_, i) => i % 2 === 0);
  // Keep zero on the rate plot, so the bias shows as an offset from it.
  let gyLo = 0;
  let gyHi = 0;
  for (const r of dec) { gyLo = Math.min(gyLo, r.gyd); gyHi = Math.max(gyHi, r.gyd); }
  const gyPad = Math.max(0.3, 0.1 * (gyHi - gyLo));
  const gyDomain = [gyLo - gyPad, gyHi + gyPad] as const;
  const xAxis = { label: "time (s)", domain: [tEnd - WINDOW, tEnd] as const };

  // Board drawn in body axes, rotated by the true tilt; the arrow is what the accelerometer reads.
  const fxPx = axg * 55;
  const fzPx = azg * 55;
  const cx = PX + CHIP;

  return (
    <Figure
      kicker="Simulator"
      title="Virtual IMU bench"
      caption={
        <>
          Drag the board (or use the slider) to tilt it. The red arrow is what the accelerometer reads. It points up, not
          down, and it swings when you move the board quickly or shake it. Hold the board still for {BIAS_TIME} s to measure
          the gyro bias. Press <b>Re-zero gyro angle</b> and watch the gyro angle walk away from the accelerometer angle, then
          subtract the bias and see how much better it holds. Tilt from the accelerometer is <M>{"\\operatorname{atan2}(a_x, a_z)"}</M>;
          from the gyro it is <M>{"-\\int g_y\\,dt"}</M>.
        </>
      }
      readouts={
        <>
          <Readout label="Tilt from accelerometer" value={formatNumber(accNow, ".1f")} unit="°" tone="accent" />
          <Readout label="Tilt from gyro (integrated)" value={formatNumber(sim.thetaG, ".1f")} unit="°" />
          <Readout
            label="Measured gyro bias"
            value={sim.biasEst === null ? `hold still ${BIAS_TIME} s` : `${fmt(sim.biasEst, 3)}`}
            unit={sim.biasEst === null ? undefined : "°/s"}
            tone={sim.biasEst === null ? "default" : "good"}
          />
          <Readout label="Still for" value={formatNumber(sim.stillFor, ".1f")} unit="s" />
        </>
      }
      controls={
        <>
          <Slider label="Board tilt (target)" value={target} onChange={setTargetDeg} min={-90} max={90} step={1} unit="°" />
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <Button onClick={() => { sim.s.shakeLeft = 2; sim.interacted = true; }}>Shake for 2 s</Button>
            <Button onClick={rezero}>Re-zero gyro angle</Button>
            <Button variant="ghost" onClick={() => setRunning((r) => !r)}>{running ? "❚❚ Pause" : "▶ Run"}</Button>
          </div>
          <Toggle label={sim.biasEst === null ? "Subtract measured bias (measure it first)" : "Subtract measured bias"} checked={corr} onChange={toggleCorr} />
        </>
      }
    >
      <div ref={wrapRef} style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "flex-start" }}>
        <div style={{ flex: "1 1 300px", minWidth: 0 }}>
        <Svg interactive width={W} height={H} label="A circuit board tilted about a pivot, with the accelerometer reading drawn as an arrow">
          {[-60, -30, 0, 30, 60].map((a) => (
            <g key={a}>
              <line x1={PX + (HALF + 8) * Math.cos(a * DEG)} y1={PY - (HALF + 8) * Math.sin(a * DEG)} x2={PX + (HALF + 18) * Math.cos(a * DEG)} y2={PY - (HALF + 18) * Math.sin(a * DEG)} stroke={C.faint} strokeWidth={1.5} />
              <Label x={PX + (HALF + (a < 0 ? 33 : 28)) * Math.cos(a * DEG)} y={PY - (HALF + (a < 0 ? 33 : 28)) * Math.sin(a * DEG)} size={10} color={C.faint}>{`${a < 0 ? "−" : ""}${Math.abs(a)}°`}</Label>
            </g>
          ))}
          <line x1={PX - HALF} x2={PX + HALF} y1={PY} y2={PY} stroke={C.grid} strokeDasharray="4 5" />
          <line x1={PX} y1={PY} x2={PX + HALF * Math.cos(target * DEG)} y2={PY - HALF * Math.sin(target * DEG)} stroke={C.accent} strokeWidth={1} strokeDasharray="3 4" opacity={0.6} />
          <g transform={`rotate(${-th} ${PX} ${PY})`}>
            <rect x={PX - HALF} y={PY - 7} width={2 * HALF} height={14} rx={3} fill={C.s3} opacity={0.35} stroke={C.s3} style={{ cursor: "grab" }} onPointerDown={drag} />
            <rect x={cx - 14} y={PY - 13} width={28} height={12} rx={2} fill={C.fg} opacity={0.85} />
            <Arrow x1={cx} y1={PY - 13} x2={cx + 46} y2={PY - 13} color={C.muted} width={1.4} head={6} label="x" labelOffset={-12} />
            <Arrow x1={cx} y1={PY - 13} x2={cx} y2={PY - 59} color={C.muted} width={1.4} head={6} label="z" />
            <Arrow x1={cx} y1={PY - 7} x2={cx + fxPx} y2={PY - 7 - fzPx} color={C.bad} width={2.6} head={9} />
            <circle cx={PX + HALF - 10} cy={PY} r={9} fill={C.accent} opacity={0.85} style={{ cursor: "grab" }} onPointerDown={drag} />
            <circle cx={PX - HALF + 10} cy={PY} r={9} fill={C.accent} opacity={0.5} style={{ cursor: "grab" }} onPointerDown={drag} />
          </g>
          <circle cx={PX} cy={PY} r={5} fill={C.fg} />
          <Arrow x1={30} y1={40} x2={30} y2={90} color={C.muted} width={1.6} head={7} label="g" />
          <Label x={30} y={108} size={10} color={C.faint}>gravity</Label>
          <Label x={20} y={H - 10} anchor="start" size={10} color={C.faint}>{`true tilt (only a simulator knows): ${fmt(th, 1)}°`}</Label>
        </Svg>
        </div>
        <div style={{ flex: "1 1 260px", minWidth: 0 }}>
        <Svg width={282} height={240} label="Serial monitor of the raw counts, and the same readings converted to g and degrees per second">
          <g transform="translate(-356 -10)">
          <rect x={360} y={14} width={274} height={150} rx={6} fill={C.surface2} stroke={C.grid} />
          <Label x={368} y={28} anchor="start" size={10} color={C.faint}>Serial monitor: raw counts at 10 lines/s</Label>
          {["ax", "ay", "az", "gx", "gy", "gz"].map((h, j) => (
            <Label key={h} x={COLS[j]!} y={44} anchor="end" size={10} mono color={C.muted}>{h}</Label>
          ))}
          {sim.lines.map((ln, i) =>
            ln.map((v, j) => (
              <Label key={`${i}-${j}`} x={COLS[j]!} y={60 + i * 15} anchor="end" size={10.5} mono color={C.fg}>{String(v)}</Label>
            )),
          )}
          <rect x={360} y={172} width={274} height={74} rx={6} fill={C.surface2} stroke={C.grid} />
          <Label x={368} y={186} anchor="start" size={10} color={C.faint}>Converted (±2 g: 16,384/g · ±250 °/s: 131 per °/s)</Label>
          <Label x={368} y={204} anchor="start" size={11} mono color={C.fg}>{`ax ${fmt(axg, 3)} g\u00a0\u00a0 az ${fmt(azg, 3)} g`}</Label>
          <Label x={368} y={222} anchor="start" size={11} mono color={C.fg}>{`gy ${fmt(gyd, 2)} °/s`}</Label>
          <Label x={368} y={238} anchor="start" size={10} color={C.faint}>
            {sim.noise ? `noise σ: gy ${sim.noise.gy.toFixed(3)} °/s · az ${Math.round(sim.noise.az * ACC_LSB_PER_G)} counts (${(sim.noise.az * 1000).toFixed(1)} mg)` : "hold still to measure noise"}
          </Label>
          </g>
        </Svg>
        </div>
      </div>
      <Plot
        height={190}
        x={xAxis}
        y={{ label: "tilt (°)" }}
        legend
        series={[
          { points: dec.map((r) => [r.t, r.acc] as [number, number]), label: "from accelerometer", color: 1, width: 1.2 },
          { points: dec.map((r) => [r.t, r.gyro] as [number, number]), label: "from gyro", color: 2, width: 2 },
          { points: dec.map((r) => [r.t, r.truth] as [number, number]), label: "truth", color: C.faint, dashed: true, width: 1 },
        ]}
      />
      <Plot
        height={130}
        x={xAxis}
        y={{ label: "gyro gy (°/s)", domain: gyDomain }}
        series={[{ points: dec.map((r) => [r.t, r.gyd] as [number, number]), label: "gy", color: 3, width: 1.2 }]}
        lines={[{ y: 0, color: C.faint, dashed: true }]}
      />
      <Plot
        height={130}
        x={xAxis}
        y={{ label: "accel (g)", domain: [-2.1, 2.1] }}
        legend
        series={[
          { points: dec.map((r) => [r.t, r.axg] as [number, number]), label: "ax", color: 4, width: 1.2 },
          { points: dec.map((r) => [r.t, r.azg] as [number, number]), label: "az", color: 5, width: 1.2 },
        ]}
      />
    </Figure>
  );
}
