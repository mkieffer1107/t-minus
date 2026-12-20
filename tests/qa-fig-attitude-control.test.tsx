/**
 * Regression tests from settling the proofreader's report on the attitude and control figures.
 * Each test names the symptom it guards against.
 */
import { describe, expect, test } from "bun:test";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { DEG, WARP, advance, command, phaseOf, restState, slewTime } from "../src/widgets/attitude/_momentum-exchange-model";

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
