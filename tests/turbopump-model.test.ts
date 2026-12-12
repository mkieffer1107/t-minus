import { describe, expect, test } from "bun:test";
import { N_DESIGN, OXYGEN, FUEL, NPSH_R_DESIGN, cavitationInlet, headOf, readingOf, tipSpeedOf } from "../src/widgets/propulsion/_turbopump-model";

describe("turbopump model", () => {
  test("design point matches the lesson's numbers", () => {
    expect(headOf(OXYGEN)).toBeCloseTo(2681, 0);
    expect(tipSpeedOf(OXYGEN)).toBeCloseTo(229, 0);
    const r = readingOf({ rpm: N_DESIGN, inlet: 4 });
    expect(r.dpOx).toBeCloseTo(300, 0);
    expect(r.powerOx / 1e6).toBeCloseTo((300 * 300e5) / (1141 * 0.7) / 1e6, 1);
    expect(r.powerFuel / 1e6).toBeCloseTo((120 * 330e5) / (810 * 0.7) / 1e6, 3);
    expect(r.cavitating).toBe(false);
    expect(FUEL.dp).toBe(330);
  });
  test("affinity laws: rise with N^2, power with N^3", () => {
    const a = readingOf({ rpm: N_DESIGN / 2, inlet: 6 });
    const b = readingOf({ rpm: N_DESIGN, inlet: 6 });
    expect(b.dpFuel / a.dpFuel).toBeCloseTo(4, 2);
    expect(b.power / a.power).toBeCloseTo(8, 1);
  });
  test("cavitation starts where NPSH available falls below NPSH required", () => {
    const edge = cavitationInlet(N_DESIGN);
    expect(readingOf({ rpm: N_DESIGN, inlet: edge + 0.01 }).cavitating).toBe(false);
    const below = readingOf({ rpm: N_DESIGN, inlet: edge - 0.01 });
    expect(below.cavitating).toBe(true);
    expect(below.npshR).toBeCloseTo(NPSH_R_DESIGN, 6);
    expect(readingOf({ rpm: N_DESIGN, inlet: 1.5 }).dpOx).toBeLessThan(100);
    // faster needs more suction head
    expect(cavitationInlet(33_000)).toBeGreaterThan(edge);
  });
});
