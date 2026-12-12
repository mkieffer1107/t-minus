/** The satellite-network model's numbers agree with the lesson "Starlink and Satellite Networks". */
import { describe, expect, test } from "bun:test";
import {
  ALT,
  C_KM_S,
  CROSSLINK_KM,
  GATEWAYS,
  LAMBDA_C,
  PASS,
  PERIOD,
  R_E,
  SPACING,
  elevationOf,
  msOf,
  routeOf,
  servingOf,
  slantOf,
} from "../src/widgets/comms/_network-model-truth";

describe("network model", () => {
  test("footprint, period and pass match the lesson's worked example", () => {
    expect(LAMBDA_C).toBeCloseTo(8.4, 0);
    expect(PERIOD / 60).toBeCloseTo(95.5, 1);
    expect(PASS).toBeGreaterThan(260);
    expect(PASS).toBeLessThan(280);
  });

  test("straight overhead the slant range is the altitude, and 2h/c is 3.7 ms", () => {
    expect(slantOf(90)).toBeCloseTo(ALT, 6);
    expect(msOf(2 * ALT)).toBeCloseTo(3.67, 2);
  });

  test("slant range from the elevation formula agrees with the law of cosines", () => {
    for (const gamma of [0.5, 3, 6, 8, LAMBDA_C]) {
      const g = (gamma * Math.PI) / 180;
      const rs = R_E + ALT;
      const chord = Math.sqrt(R_E * R_E + rs * rs - 2 * R_E * rs * Math.cos(g));
      expect(slantOf(elevationOf(gamma))).toBeCloseTo(chord, 6);
    }
    expect(elevationOf(LAMBDA_C)).toBeCloseTo(25, 6);
  });

  test("one satellite is always above the mask, and the serving one hands over at it", () => {
    expect(SPACING).toBeLessThan(2 * LAMBDA_C);
    for (let phase = -40; phase < 40; phase += 0.37) {
      const s = servingOf(phase);
      expect(elevationOf(s)).toBeGreaterThanOrEqual(25 - 1e-9);
      expect(routeOf(s, GATEWAYS.near).handoverIn).toBeGreaterThanOrEqual(0);
    }
  });

  test("near gateway: often a bent pipe; far gateway: always beyond the serving satellite's view", () => {
    let bent = 0;
    let total = 0;
    for (let s = LAMBDA_C - SPACING + 0.01; s <= LAMBDA_C; s += 0.1) {
      total++;
      const near = routeOf(s, GATEWAYS.near);
      if (near.hops === 0) bent++;
      const far = routeOf(s, GATEWAYS.far);
      expect(Math.abs(far.hops)).toBeGreaterThanOrEqual(1);
      expect(far.downElevation).toBeGreaterThanOrEqual(25 - 1e-9);
      expect(far.totalMs).toBeCloseTo(far.upMs + far.acrossMs + far.downMs, 9);
      expect(far.acrossMs).toBeCloseTo((Math.abs(far.hops) * CROSSLINK_KM * 1000) / C_KM_S, 9);
    }
    expect(bent / total).toBeGreaterThan(0.5);
    const overhead = routeOf(0, GATEWAYS.near);
    expect(overhead.hops).toBe(0);
    expect(overhead.totalMs).toBeGreaterThan(3.7);
    expect(overhead.totalMs).toBeLessThan(6);
  });
});
