/** The virtual IMU's maths: register decoding, specific force, tilt, and gyro drift. */
import { describe, expect, test } from "bun:test";
import {
  ACC_LSB_PER_G, DT, FS, GYRO_LSB_PER_DPS, accelTilt, initialState, integrateGyro, meanStd, rng, specificForce, step, toCounts, toSigned16,
} from "../src/widgets/electronics/_e5-imu";

describe("imu-bench model", () => {
  test("register bytes decode as two's complement", () => {
    expect(toSigned16(0x40, 0x00)).toBe(16384);
    expect(toSigned16(0xff, 0xff)).toBe(-1);
    expect(toSigned16(0x80, 0x00)).toBe(-32768);
    expect(toSigned16(0x7f, 0xff)).toBe(32767);
    expect(toSigned16(0xc0, 0x00)).toBe(-16384);
  });

  test("counts use the default scale factors and saturate", () => {
    expect(toCounts(1, ACC_LSB_PER_G)).toBe(16384);
    expect(toCounts(-0.5, ACC_LSB_PER_G)).toBe(-8192);
    expect(toCounts(3, ACC_LSB_PER_G)).toBe(32767);
    expect(toCounts(250, GYRO_LSB_PER_DPS)).toBe(32750);
  });

  test("a still board reads 1 g up, and atan2 recovers its tilt", () => {
    for (const deg of [-80, -30, 0, 15, 45, 89]) {
      const th = (deg * Math.PI) / 180;
      const f = specificForce(th, 0, 0);
      expect(Math.hypot(f.fx, f.fz)).toBeCloseTo(1, 12);
      expect(accelTilt(f.fx, f.fz)).toBeCloseTo(deg, 9);
    }
  });

  test("turning the board corrupts the accelerometer tilt", () => {
    const f = specificForce(0, 2, 30); // 2 rad/s, 30 rad/s² at 8 cm
    expect(Math.abs(accelTilt(f.fx, f.fz))).toBeGreaterThan(1);
  });

  test("integrating a biased gyro drifts by bias × time; subtracting the bias stops it", () => {
    const b = 1.5; // °/s
    const counts = Math.round(b * GYRO_LSB_PER_DPS);
    let raw = 0;
    let fixed = 0;
    for (let k = 0; k < 10 * FS; k++) {
      raw = integrateGyro(raw, counts, 0);
      fixed = integrateGyro(fixed, counts, counts / GYRO_LSB_PER_DPS);
    }
    expect(raw).toBeCloseTo(-(counts / GYRO_LSB_PER_DPS) * 10, 6); // the y gyro reads −dθ/dt
    expect(fixed).toBeCloseTo(0, 9);
  });

  test("averaging a still sensor measures its bias, and the noise matches the datasheet figure", () => {
    const r = rng(42);
    const s = initialState(1.2);
    const gy: number[] = [];
    const az: number[] = [];
    for (let k = 0; k < 5 * FS; k++) {
      const smp = step(s, r);
      gy.push(smp.gy / GYRO_LSB_PER_DPS);
      az.push(smp.az / ACC_LSB_PER_G);
    }
    const g = meanStd(gy);
    expect(Math.abs(g.mean - 1.2)).toBeLessThan(0.05);
    expect(g.std).toBeGreaterThan(0.05);
    expect(g.std).toBeLessThan(0.12); // 0.005 °/s/√Hz × √256 Hz = 0.08 °/s
    const a = meanStd(az);
    expect(a.std * 1000).toBeGreaterThan(4.5);
    expect(a.std * 1000).toBeLessThan(8.5); // 400 µg/√Hz × √260 Hz ≈ 6.5 mg
    expect(DT).toBeCloseTo(0.01, 12);
  });

  test("however fast the board is swung, the gyro stays on its range and its integral follows the tilt", () => {
    const r = rng(3);
    const s = initialState(0);
    let g = 0;
    let truth = 0;
    for (const deg of [90, -90, 60, 0]) {
      s.target = (deg * Math.PI) / 180;
      for (let k = 0; k < 2 * FS; k++) {
        const smp = step(s, r);
        expect(Math.abs(smp.gy)).toBeLessThan(32767);
        g = integrateGyro(g, smp.gy, 0);
        truth = smp.thetaTrue;
      }
      expect(Math.abs(g - truth)).toBeLessThan(0.5); // it used to lose 80° on a swing from +90° to −90°
    }
  });

  test("the board follows a target tilt", () => {
    const r = rng(1);
    const s = initialState(0);
    s.target = (30 * Math.PI) / 180;
    let last = step(s, r);
    for (let k = 0; k < 3 * FS; k++) last = step(s, r);
    expect(last.thetaTrue).toBeCloseTo(30, 1);
  });
});
