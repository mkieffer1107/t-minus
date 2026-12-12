import { describe, expect, test } from "bun:test";
import {
  DEG,
  H_MAX,
  I_BODY,
  PUSH,
  RPM_MAX,
  advance,
  atRest,
  command,
  gasFor,
  phaseOf,
  push,
  restState,
  saturated,
  slewTime,
  startDump,
  totalOf,
  wheelRpm,
} from "../src/widgets/attitude/_momentum-exchange-model";

/** Run until at rest, recording whether the wheel ever saturated; returns the time taken. */
function run(s: ReturnType<typeof restState>, cap = 600) {
  const start = s.t;
  let sat = false;
  let maxH = 0;
  while (!atRest(s) && s.t - start < cap) {
    advance(s, 0.1);
    sat ||= saturated(s);
    maxH = Math.max(maxH, Math.abs(totalOf(s)));
  }
  return { time: s.t - start, sat, maxH };
}

describe("momentum-exchange model", () => {
  test("the lesson's slew formulas", () => {
    // Bang-bang, momentum not limiting: t = 2·sqrt(θI/τ) = 64.7 s for 30°.
    expect(2 * Math.sqrt((30 * DEG * I_BODY) / 0.02)).toBeCloseTo(64.7, 1);
    // With h_max = 0.5 the 30° slew must coast: 25 + 16.9 + 25 ≈ 67 s.
    const slew = slewTime(30 * DEG)!;
    expect(slew.limit).toBe("momentum");
    expect(slew.t).toBeCloseTo(66.9, 1);
    // A small slew stays torque-limited.
    expect(slewTime(10 * DEG)!.limit).toBe("torque");
    expect(wheelRpm(H_MAX)).toBeCloseTo(RPM_MAX, 6);
  });

  test("a 30° slew trades momentum and takes about the predicted time", () => {
    const s = restState();
    command(s, 30 * DEG);
    const { time, sat, maxH } = run(s);
    expect(sat).toBe(true);
    expect(maxH).toBeLessThan(1e-9);
    expect(time).toBeGreaterThan(66);
    expect(time).toBeLessThan(72);
    expect(s.theta / DEG).toBeCloseTo(30, 2);
    expect(Math.abs(s.h)).toBeLessThan(1e-4);
  });

  test("stored momentum makes one direction slower and blocks it when the wheel is full", () => {
    const s = restState();
    push(s, PUSH);
    push(s, PUSH);
    run(s);
    expect(s.h).toBeCloseTo(2 * PUSH, 3);
    // Turning positive sends the wheel negative: more room that way (0.8), less the other way (0.2).
    expect(slewTime(30 * DEG, totalOf(s))!.t).toBeLessThan(slewTime(-30 * DEG, totalOf(s))!.t);
    push(s, PUSH);
    push(s, PUSH);
    advance(s, 20);
    expect(phaseOf(s)).toBe("drifting");
    expect(slewTime(-30 * DEG, totalOf(s))).toBeNull();
  });

  test("a dump removes the momentum with the thrusters while the body holds still", () => {
    const s = restState();
    push(s, PUSH);
    push(s, PUSH);
    run(s);
    const H = totalOf(s);
    const theta = s.theta;
    startDump(s);
    let moved = 0;
    while (s.dumping && s.t < 500) {
      advance(s, 0.1);
      moved = Math.max(moved, Math.abs(s.theta - theta));
    }
    run(s);
    expect(Math.abs(totalOf(s))).toBeLessThan(2e-4);
    expect(Math.abs(s.h)).toBeLessThan(2e-4);
    expect(moved / DEG).toBeLessThan(0.5);
    expect(s.gas).toBeCloseTo(gasFor(H), 5);
  });
});
