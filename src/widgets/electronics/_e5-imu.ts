/**
 * Model of a virtual MPU-6050-class IMU on a board that tilts about one axis
 * (the sensor's y axis), for the imu-bench lab figure.
 *
 * Conventions (they match a real MPU-6050 lying chip-up):
 *  - θ is the tilt that raises the board's +x end. At rest the accelerometer
 *    reads f_x = g sin θ, f_z = g cos θ, so θ = atan2(f_x, f_z).
 *  - Raising +x towards +z is a rotation about −y (right-hand rule), so the
 *    y gyro reads −dθ/dt. Gyro tilt is therefore θ_g = −∫ gy dt.
 *  - Default full-scale ranges: ±2 g → 16384 counts/g, ±250 °/s → 131 counts/(°/s).
 *  - Noise: 400 µg/√Hz over ≈260 Hz and 0.005 °/s/√Hz over ≈256 Hz (filter off).
 */

export const G0 = 9.80665;
export const ACC_LSB_PER_G = 16384;
export const GYRO_LSB_PER_DPS = 131;
export const FS = 100; // samples per second
export const DT = 1 / FS;
export const R_SENSOR = 0.08; // m from the pivot to the chip
export const ACC_NOISE_G = 400e-6 * Math.sqrt(260);
export const GYRO_NOISE_DPS = 0.005 * Math.sqrt(256);
export const BIAS_WALK = 0.004; // °/s per √s: slow wander of the gyro bias
const WN = 10; // rad/s: how briskly the board follows the hand
const ZETA = 1;
const DEG = Math.PI / 180;
const W_MAX = 240 * DEG; // rad/s: the hand never turns the board past what the gyro can read on its ±250 °/s range

/** Deterministic PRNG (mulberry32) and a Gaussian from it. */
export function rng(seed: number) {
  let a = seed >>> 0;
  const uniform = () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const gauss = () => {
    const u = Math.max(1e-12, uniform());
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * uniform());
  };
  return { uniform, gauss };
}

/** Two register bytes (high, low) → a signed 16-bit reading (two's complement). */
export function toSigned16(hi: number, lo: number): number {
  const u = ((hi & 0xff) << 8) | (lo & 0xff);
  return u >= 0x8000 ? u - 0x10000 : u;
}

/** A physical value → the integer the chip would report, saturating at the 16-bit limits. */
export function toCounts(value: number, lsbPerUnit: number): number {
  return Math.max(-32768, Math.min(32767, Math.round(value * lsbPerUnit)));
}

/** Tilt in degrees from accelerometer readings (any consistent unit). */
export const accelTilt = (fx: number, fz: number) => Math.atan2(fx, fz) / DEG;

/**
 * Specific force on the chip, in g, along body x and z. The chip sits R_SENSOR
 * out along the board, so turning the board adds centripetal (−rω²) and
 * tangential (rα) terms; shake is an extra world-frame acceleration in m/s².
 */
export function specificForce(theta: number, omega: number, alpha: number, shakeX = 0, shakeZ = 0, r = R_SENSOR) {
  const s = Math.sin(theta);
  const c = Math.cos(theta);
  const fx = s + (-r * omega * omega + shakeX * c + shakeZ * s) / G0;
  const fz = c + (r * alpha - shakeX * s + shakeZ * c) / G0;
  return { fx, fz };
}

export interface Sample {
  t: number;
  /** Raw counts as read from the registers. */
  ax: number; ay: number; az: number; gx: number; gy: number; gz: number;
  /** Truth, which only a simulator knows (degrees). */
  thetaTrue: number;
  rateTrue: number;
}

export interface ImuState {
  t: number;
  theta: number; // rad
  omega: number; // rad/s
  alpha: number; // rad/s²
  target: number; // rad
  shakeLeft: number; // s
  gyroBias: number; // °/s on gy
  accelBiasX: number; // g
}

export function initialState(gyroBias: number, accelBiasX = 0.012): ImuState {
  return { t: 0, theta: 0, omega: 0, alpha: 0, target: 0, shakeLeft: 0, gyroBias, accelBiasX };
}

/** Advance the board one sample period and read the sensor. Mutates `s`. */
export function step(s: ImuState, r: ReturnType<typeof rng>): Sample {
  const sub = 10;
  const h = DT / sub;
  for (let k = 0; k < sub; k++) {
    const before = s.omega;
    const pull = WN * WN * (s.target - s.theta) - 2 * ZETA * WN * before;
    s.omega = Math.max(-W_MAX, Math.min(W_MAX, before + pull * h));
    s.alpha = (s.omega - before) / h;
    s.theta += s.omega * h;
  }
  s.t += DT;
  let shX = 0;
  let shZ = 0;
  if (s.shakeLeft > 0) {
    s.shakeLeft = Math.max(0, s.shakeLeft - DT);
    const A = 0.5 * G0;
    shX = A * (Math.sin(2 * Math.PI * 7 * s.t) + 0.6 * r.gauss());
    shZ = A * (0.7 * Math.sin(2 * Math.PI * 11 * s.t + 1) + 0.6 * r.gauss());
  }
  s.gyroBias += BIAS_WALK * Math.sqrt(DT) * r.gauss();
  const f = specificForce(s.theta, s.omega, s.alpha, shX, shZ);
  const rate = s.omega / DEG;
  return {
    t: s.t,
    ax: toCounts(f.fx + s.accelBiasX + ACC_NOISE_G * r.gauss(), ACC_LSB_PER_G),
    ay: toCounts(-0.008 + ACC_NOISE_G * r.gauss(), ACC_LSB_PER_G),
    az: toCounts(f.fz + 0.02 + ACC_NOISE_G * r.gauss(), ACC_LSB_PER_G),
    gx: toCounts(-0.6 + GYRO_NOISE_DPS * r.gauss(), GYRO_LSB_PER_DPS),
    gy: toCounts(-rate + s.gyroBias + GYRO_NOISE_DPS * r.gauss(), GYRO_LSB_PER_DPS),
    gz: toCounts(0.9 + GYRO_NOISE_DPS * r.gauss(), GYRO_LSB_PER_DPS),
    thetaTrue: s.theta / DEG,
    rateTrue: rate,
  };
}

/** One step of gyro integration: θ_g ← θ_g − (gy − bias)·dt, in degrees. */
export function integrateGyro(thetaG: number, gyCounts: number, biasDps: number, dt = DT): number {
  return thetaG - (gyCounts / GYRO_LSB_PER_DPS - biasDps) * dt;
}

/** Mean and standard deviation of a list. */
export function meanStd(xs: readonly number[]): { mean: number; std: number } {
  const n = xs.length;
  if (n === 0) return { mean: 0, std: 0 };
  let m = 0;
  for (const x of xs) m += x;
  m /= n;
  let v = 0;
  for (const x of xs) v += (x - m) * (x - m);
  return { mean: m, std: n > 1 ? Math.sqrt(v / (n - 1)) : 0 };
}
