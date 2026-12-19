/**
 * Regression tests from the bug-check pass over the orbits, comms, attitude, control, GNC, math, flight,
 * capstone and systems figures. Each test pins one bug that was found and fixed.
 */
import { describe, expect, test } from "bun:test";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { fractionText, lengthText } from "../src/widgets/comms/_laser-terminal-model";
import { SPlaneFrame, splaneGeom } from "../src/widgets/control/_ctrla-splane";
import { BOOSTER, flyPolynomial } from "../src/widgets/gnc/_gnc2-landing";

describe("polynomial landing guidance (flyPolynomial)", () => {
  // The plan the polynomial-divert figure flies: 1,500 m up, falling at 200 m/s.
  const s0 = { x: 0, z: 1500, vx: 0, vz: -200 };

  test("no jump in throttle in the last 0.4 s", () => {
    // The law used to be re-solved with t_go = 0.4 s when 0.38 s were left, then held: one step changed the
    // throttle by a fifth of its range (T = 10 s) just before touchdown.
    for (const T of [10, 12, 15, 20]) {
      const run = flyPolynomial(BOOSTER, s0, T, false);
      let jump = 0;
      for (let i = 1; i < run.throttle.length; i++) jump = Math.max(jump, Math.abs(run.throttle[i]! - run.throttle[i - 1]!));
      expect(jump).toBeLessThan(0.02);
    }
  });

  test("a plan the engine can fly ends at the pad, at rest", () => {
    for (const T of [8, 10, 12, 15]) {
      const run = flyPolynomial(BOOSTER, s0, T, false);
      expect(Math.abs(run.zEnd)).toBeLessThan(0.05);
      expect(run.vEnd).toBeLessThan(0.2);
    }
  });

  test("the acceleration follows the straight line of the constant-jerk plan to the end", () => {
    const T = 8;
    const run = flyPolynomial(BOOSTER, s0, T, false);
    const a0 = (-6 * s0.z) / T ** 2 - (4 * s0.vz) / T;
    const j = (12 * s0.z) / T ** 3 + (6 * s0.vz) / T ** 2;
    const i = run.t.length - 2; // the last step before t = T
    const a = (run.throttle[i]! * BOOSTER.fMax) / run.m[i]! - 9.81;
    expect(Math.abs(a - (a0 + j * run.t[i]!))).toBeLessThan(2);
  });

  test("the default divert still lands on the pad", () => {
    const real = flyPolynomial(BOOSTER, { x: -300, z: 1500, vx: 0, vz: -200 }, 15, true);
    expect(Math.abs(real.xEnd)).toBeLessThan(0.5);
    expect(real.vEnd).toBeLessThan(0.5);
  });
});

describe("laser-terminal read-outs", () => {
  test("a number that rounds up to the next unit or decade is written in it", () => {
    expect(lengthText(999.7)).toBe("1.00 km");
    expect(lengthText(9.996)).toBe("10.0 m");
    expect(lengthText(99.97)).toBe("100 m");
    expect(lengthText(99_960)).toBe("100 km");
    expect(lengthText(39.5)).toBe("39.5 m");
    expect(fractionText(9.97e-9)).toBe("1.0 × 10⁻⁸");
    expect(fractionText(0.00999)).toBe("0.01");
    expect(fractionText(5.56e-9)).toBe("5.6 × 10⁻⁹");
  });
});

describe("s-plane figures", () => {
  test("the drawing takes touch drags (its poles are dragged)", () => {
    const html = renderToString(createElement(SPlaneFrame, { geom: splaneGeom(-4, 1, 3, 40), label: "s-plane" }));
    expect(html).toContain("data-interactive");
  });
});
