/**
 * Regression tests from settling the proofreader's report on the attitude and control figures.
 * Each test names the symptom it guards against.
 */
import { describe, expect, test } from "bun:test";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { DEG, PUSH, WARP, advance, command, phaseOf, push, restState, slewTime, startDump, type State } from "../src/widgets/attitude/_momentum-exchange-model";

/** Server-rendered markup with React's separators between adjacent text nodes removed. */
const render = (component: (props: any) => any, props: Record<string, unknown> = {}) =>
  renderToString(createElement(component, props)).replaceAll("<!-- -->", "");

describe("momentum-exchange", () => {
  test("the lesson's 30° slew ends at the 67 s the readout and caption give, not at 70 s", () => {
    for (const target of [30, -30]) {
      const s = restState();
      command(s, target * DEG);
      const predicted = slewTime(target * DEG)!.t; // 66.9 s
      let done = Number.NaN;
      let overshoot = 0;
      // Stepped as the figure steps it at 60 frames a second.
      while (s.t < predicted + 10) {
        advance(s, WARP / 60);
        overshoot = Math.max(overshoot, (s.theta - s.target) * Math.sign(target));
        if (phaseOf(s) !== "holding") done = Number.NaN;
        else if (Number.isNaN(done)) done = s.t;
      }
      // The rate loop used to lag the braking curve: the body overshot by 0.02° and crept back until 70.3 s,
      // so the readout counted "70 of 66.9 s". Now the count stops at 67.
      expect(done - predicted).toBeGreaterThan(0);
      expect(done - predicted).toBeLessThan(0.6);
      expect(overshoot / DEG).toBeLessThan(0.01);
    }
  });

  test("the slew clock is right after a dragged slider, a push and a dump, not only for a command from rest", () => {
    const took = (s: State) => {
      while (phaseOf(s) !== "holding" && s.t < 5000) advance(s, WARP / 60);
      return s.t - s.slewFrom;
    };
    const s = restState();
    // A slider dragged to 30° sends a command at each step: together they are the lesson's 67 s slew.
    for (const deg of [10, 20, 30]) {
      command(s, deg * DEG);
      advance(s, 3);
    }
    expect(s.slewPredicted).toBeCloseTo(67.3, 0);
    expect(Math.abs(took(s) - s.slewPredicted)).toBeLessThan(0.3);
    // A push used to be counted from the last command: "20 of 7.6 s", rising.
    push(s, PUSH);
    expect(s.slewPredicted).toBeCloseTo(18.2, 0);
    expect(Math.abs(took(s) - s.slewPredicted)).toBeLessThan(0.3);
    // Four pushes fill the wheel and the body drifts; the thrusters let it come back, and the clock knows when.
    for (let k = 0; k < 3; k++) push(s, PUSH);
    advance(s, 60);
    expect(phaseOf(s)).toBe("drifting");
    expect(s.slewPredicted).toBe(Number.POSITIVE_INFINITY);
    startDump(s);
    expect(Math.abs(took(s) - s.slewPredicted)).toBeLessThan(0.3);
  });
});

describe("euler-angles", () => {
  test("gimbal lock is shown at a middle angle of ±90° only; at ±85° three rotations remain", async () => {
    const { default: EulerAngles } = await import("../src/widgets/attitude/euler-angles");
    for (const pitch of [85, -85]) {
      const html = render(EulerAngles, { pitch });
      expect(html).toContain("3 (nearly 2)");
      expect(html).not.toContain("gimbal lock");
      expect(html).not.toContain("GIMBAL LOCK");
    }
    for (const pitch of [90, -90]) {
      const html = render(EulerAngles, { pitch });
      expect(html).toContain("2 (gimbal lock)");
      expect(html).toContain("GIMBAL LOCK");
    }
  });
});

describe("sampled-pitch-loop", () => {
  test("the caption gives the loop rate to the same precision as the slider and the legend", async () => {
    const { default: SampledPitchLoop } = await import("../src/widgets/control/sampled-pitch-loop");
    // At 3.5 Hz the caption said "4 times a second" beside a legend reading "sampled at 3.5 Hz".
    const slow = render(SampledPitchLoop, { rateHz: 3.5 });
    expect(slow).toContain("updates the gimbal 3.5 times a second");
    expect(slow).toContain("sampled at 3.5 Hz");
    expect(render(SampledPitchLoop)).toContain("updates the gimbal 20 times a second");
  });
});

describe("kalman-1d-tracker", () => {
  test("a filter told its sensor is ten times worse than it is reads underconfident, not consistent", async () => {
    const { default: Kalman1dTracker } = await import("../src/widgets/control/kalman-1d-tracker");
    // It started 20 m off with σ = 10 m. At R = 400 m² the estimate spent the run climbing up to the truth, and that error made
    // the verdict "consistent". It now starts knowing nothing, as the caption says, so the first reading puts it right.
    const poor = render(Kalman1dTracker, { r: 400 });
    expect(poor).toContain("underconfident");
    expect(render(Kalman1dTracker)).toContain("consistent");
    expect(render(Kalman1dTracker, { q: 0.001 })).toContain("overconfident");
  });
});

describe("tvc-loop-designer", () => {
  test("the peak gimbal is the gimbal's own, and at the stop only when the gimbal gets there", async () => {
    const { default: TvcLoopDesigner } = await import("../src/widgets/control/tvc-loop-designer");
    // With a 2 Hz actuator the command is cut off at 8° but the gimbal peaks at 6.8°: the readout said "8° (at the stop)".
    const slow = render(TvcLoopDesigner, { actuatorHz: 2, kd: 2, muA: 8 });
    expect(slow).toContain("6.8°");
    expect(slow).not.toContain("8° stop");
    // The lesson's think block: with μ_α = 12 the gimbal does run into its stop.
    expect(render(TvcLoopDesigner, { muA: 12 })).toContain("8° stop");
  });
});
