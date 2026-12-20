import { useMemo, useState } from "react";
import { Figure, G0, M, Plot, Readout, Segmented, Toggle, DEG, rk4 } from "../lib";

type Grade = "consumer" | "tactical" | "navigation";

/** Representative (order-of-magnitude) bias levels for each IMU grade. */
const GRADES: Record<Grade, { b: number; eps: number; label: string }> = {
  consumer: { b: 10e-3 * G0, eps: (100 * DEG) / 3600, label: "Consumer MEMS" },
  tactical: { b: 1e-3 * G0, eps: (1 * DEG) / 3600, label: "Tactical" },
  navigation: { b: 50e-6 * G0, eps: (0.01 * DEG) / 3600, label: "Navigation" },
};

const T_END = 600;
const DT = 0.1;
const GPS_SIGMA = 5;

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

interface Run {
  accel: [number, number][];
  gyro: [number, number][];
  total: [number, number][];
  aided: [number, number][];
  final: { accel: number; gyro: number; total: number; aided: number };
}

/**
 * One horizontal channel of a stationary (or level-cruising) strapdown INS:
 * tilt grows as θ̇ = ε, the mis-resolved gravity adds to the bias, δv̇ = b + gθ, δẋ = δv.
 * Aided: a three-state Kalman filter (position, velocity, acceleration error) fed by 1 Hz GPS fixes.
 */
export function simulate(grade: Grade): Run {
  const { b, eps } = GRADES[grade];
  const f = (_t: number, y: number[]) => [eps, b + G0 * y[0]!, y[1]!];
  let y = [0, 0, 0];
  const accel: [number, number][] = [];
  const gyro: [number, number][] = [];
  const total: [number, number][] = [];
  const aided: [number, number][] = [];
  // Kalman filter on the error state [p, v, a].
  let x = [0, 0, 0];
  let P = [
    [1, 0, 0],
    [0, 0.01, 0],
    [0, 0, (b * 3) ** 2 + 1e-8],
  ];
  const qa = (G0 * eps) ** 2 * 4 + 1e-10; // random-walk strength of the acceleration error, (m/s³)²·s
  const rand = mulberry32(7);
  const gauss = () => Math.sqrt(-2 * Math.log(rand() + 1e-12)) * Math.cos(2 * Math.PI * rand());
  const window: number[] = [];
  const steps = Math.round(T_END / DT);
  for (let i = 1; i <= steps; i++) {
    const t = i * DT;
    y = rk4(f, t - DT, y, DT);
    // Predict.
    const [p, v, a] = x as [number, number, number];
    x = [p + v * DT + 0.5 * a * DT * DT, v + a * DT, a];
    const Fm = [
      [1, DT, 0.5 * DT * DT],
      [0, 1, DT],
      [0, 0, 1],
    ];
    const FP = Fm.map((row) => [0, 1, 2].map((j) => row.reduce((s, fk, k) => s + fk * P[k]![j]!, 0)));
    P = FP.map((row) => [0, 1, 2].map((j) => row.reduce((s, pk, k) => s + pk * Fm[j]![k]!, 0)));
    P[2]![2]! += qa * DT;
    // Update with a GPS position fix once a second.
    if (i % 10 === 0) {
      const z = y[2]! + GPS_SIGMA * gauss();
      const S = P[0]![0]! + GPS_SIGMA ** 2;
      const K = [P[0]![0]! / S, P[1]![0]! / S, P[2]![0]! / S];
      const innov = z - x[0]!;
      x = x.map((xi, k) => xi + K[k]! * innov);
      const row0 = [...P[0]!];
      P = P.map((row, r) => row.map((pij, c) => pij - K[r]! * row0[c]!));
      window.push((y[2]! - x[0]!) ** 2);
      if (window.length > 10) window.shift();
    }
    if (i % 10 === 0) {
      accel.push([t, 0.5 * b * t * t]);
      gyro.push([t, (G0 * eps * t * t * t) / 6]);
      total.push([t, Math.abs(y[2]!)]);
      if (window.length) aided.push([t, Math.max(1e-3, Math.sqrt(window.reduce((s, e) => s + e, 0) / window.length))]);
    }
  }
  const last = aided.at(-1)?.[1] ?? 0;
  return {
    accel,
    gyro,
    total,
    aided,
    final: { accel: 0.5 * b * T_END ** 2, gyro: (G0 * eps * T_END ** 3) / 6, total: Math.abs(y[2]!), aided: last },
  };
}

/** Two significant figures without exponent notation or trailing zeros: 100, 1, 0.01. */
const sig2 = (v: number) => String(Number(v.toPrecision(2)));

const fmtDist = (m: number) => (m >= 1000 ? `${(m / 1000).toPrecision(3)} km` : `${m.toPrecision(3)} m`);

/** Position error of a free-running INS versus time, by IMU grade, with and without GPS aiding. */
export default function InsDriftGrowth({ grade: grade0 = "tactical" }: { grade?: Grade }) {
  const [grade, setGrade] = useState<Grade>(GRADES[grade0] ? grade0 : "tactical");
  const [gps, setGps] = useState(false);
  const run = useMemo(() => simulate(grade), [grade]);
  const g = GRADES[grade];
  return (
    <Figure
      title="How a free-running INS drifts"
      caption={
        <>
          Both axes are logarithmic, so a power law is a straight line: the accelerometer-bias error grows as{" "}
          <M>{"t^2"}</M> (slope 2), the gyro-bias error as <M>{"t^3"}</M> (slope 3), so the gyro wins eventually. Compare the grades, then turn on GPS: a Kalman filter fed one 5 m-accurate fix a second keeps the
          error within a few meters whatever the grade. One horizontal channel of a level, non-accelerating INS over 10 minutes;
          the Schuler effect and scale-factor errors are left out.
        </>
      }
      readouts={
        <>
          <Readout label="From accelerometer bias" value={fmtDist(run.final.accel)} />
          <Readout label="From gyro bias" value={fmtDist(run.final.gyro)} />
          <Readout label="Unaided error at 10 min" value={fmtDist(run.final.total)} tone="warn" />
          <Readout label="GPS-aided error (rms)" value={gps ? fmtDist(run.final.aided) : "—"} tone={gps ? "good" : "default"} />
        </>
      }
      controls={
        <>
          <Segmented
            label="IMU grade"
            value={grade}
            onChange={setGrade}
            options={(Object.keys(GRADES) as Grade[]).map((k) => ({ value: k, label: GRADES[k].label }))}
          />
          <Toggle label="GPS aiding" checked={gps} onChange={setGps} />
        </>
      }
    >
      <Plot
        height={300}
        x={{ label: "Time (s)", log: true, domain: [1, T_END] }}
        y={{ label: "Position error (m)", log: true, domain: [1e-3, 1e6] }}
        series={[
          { points: run.accel, color: 2, dashed: true, label: `½bt², b = ${(g.b / G0) * 1e3 >= 1 ? `${sig2((g.b / G0) * 1e3)} mg` : `${sig2((g.b / G0) * 1e6)} µg`}` },
          { points: run.gyro, color: 3, dashed: true, label: `⅙gεt³, ε = ${sig2((g.eps / DEG) * 3600)} °/h` },
          { points: run.total, color: 1, label: "simulated, unaided" },
          ...(gps ? [{ points: run.aided, color: 4, label: "simulated, GPS-aided" }] : []),
        ]}
        legend
      />
    </Figure>
  );
}
