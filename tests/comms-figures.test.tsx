/**
 * The comms figures after the figure proofread: numbers agree between figures and with their lessons, and signed
 * numbers are printed with a real minus sign and never as "−0.0", "+0.0" or in e-notation.
 */
import { describe, expect, test } from "bun:test";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { PRESETS, budget, fmtDb, fmtRate, fsplDb } from "../src/widgets/comms/_comms2-link";
import { LINKS } from "../src/widgets/comms/_laser-terminal-model";
import { ALT, CROSSLINK_KM, GATEWAYS, HANDOVER, LAMBDA_C, PASS, R_E, RATE, SPACING, routeOf } from "../src/widgets/comms/_network-model-truth";
import ArrayFactor from "../src/widgets/comms/array-factor";
import LinkBudgetCalculator from "../src/widgets/comms/link-budget-calculator";

/** The text a reader sees: tags and TeX annotations dropped. */
const visible = (html: string) =>
  html
    .replace(/<annotation[^>]*>.*?<\/annotation>/g, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ");
const readouts = (html: string) => [...html.matchAll(/class="w-readout-value">([^<]*)/g)].map((m) => m[1]);
const BAD_NUMBER = /(?<![\w.])-\d|[−+]0\.0(?!\d)|\de[+-]?\d/;

describe("link budget", () => {
  test("a budget line prints a real minus sign, a plus on gains, and never −0.0 or +0.0", () => {
    expect(fmtDb(-175.31)).toBe("−175.3");
    expect(fmtDb(206.84, true)).toBe("+206.8");
    expect(fmtDb(-0.04)).toBe("0.0");
    expect(fmtDb(-0.04, true)).toBe("0.0");
    expect(fmtDb(0.04, true)).toBe("0.0");
    expect(fmtDb(5.52)).toBe("5.5");
  });

  test("rates never print in e-notation, and are rounded before their unit is chosen", () => {
    expect(fmtRate(1.07e-13)).toBe("1.07 × 10⁻¹³ bit/s");
    expect(fmtRate(999_700)).toBe("1.00 Mbit/s");
    expect(fmtRate(999.6)).toBe("1.00 kbit/s");
    expect(fmtRate(160)).toBe("160 bit/s");
    expect(fmtRate(budget(PRESETS.voyager.link).rmax)).toBe("286 bit/s");
    expect(fmtRate(budget(PRESETS.leo.link).rmax)).toBe("356 Mbit/s");
  });

  test("the caption's claim: the path loss is the largest loss for every setting of the sliders", () => {
    const leastPathLoss = fsplDb(300, 1);
    const largestOther = Math.max(12, 10 * Math.log10(1e9), 14, 10);
    expect(leastPathLoss).toBeGreaterThan(largestOther + 50);
  });

  test("the EIRP read-out is before line loss: the lesson's LEO satellite, 1 dB of whose 3 dB is its line, has 14 dBW", () => {
    const leo = budget(PRESETS.leo.link);
    expect(fmtDb(leo.eirp)).toBe("15.0");
    expect(fmtDb(leo.eirp - 1)).toBe("14.0");
    expect(fmtDb(budget(PRESETS.geo.link).eirp)).toBe("51.0");
  });

  test("every number drawn or read out at the three presets is well formed", () => {
    for (const preset of ["leo", "geo", "voyager"] as const) {
      const text = visible(renderToString(createElement(LinkBudgetCalculator, { preset })));
      expect(text).not.toMatch(BAD_NUMBER);
    }
  });
});

describe("crosslink and handover", () => {
  test("both laser figures use one crosslink: the straight chord between neighbors, 1,970 km", () => {
    const chord = 2 * (R_E + ALT) * Math.sin(Math.PI / 22);
    expect(CROSSLINK_KM).toBeCloseTo(chord, 9);
    expect(LINKS.isl.km).toBe(CROSSLINK_KM);
    expect(Math.round(LINKS.isl.km)).toBe(1970);
    expect(LINKS.isl.vPerp.toFixed(1)).toBe("2.2");
  });

  test("each satellite is above the mask for about 270 s, and the terminal hands over every 260 s", () => {
    expect(Math.round(PASS / 10) * 10).toBe(270);
    expect(Math.round(HANDOVER / 10) * 10).toBe(260);
    expect(HANDOVER).toBeCloseTo(SPACING / RATE, 9);
    // The "Next handover" read-out never shows more than one handover interval.
    let longest = 0;
    for (let s = LAMBDA_C - SPACING + 1e-6; s <= LAMBDA_C; s += 0.01) longest = Math.max(longest, routeOf(s, GATEWAYS.near).handoverIn);
    expect(longest).toBeLessThanOrEqual(HANDOVER);
    expect(longest).toBeGreaterThan(HANDOVER - 1);
    // The next satellite has risen about 9 s before the old one sets.
    expect(Math.round(PASS - HANDOVER)).toBe(9);
  });
});

describe("array factor", () => {
  test("phase steps and grating lobes print a real minus sign and no −0", () => {
    const left = readouts(renderToString(createElement(ArrayFactor, { steer: -30 })));
    expect(left[0]).toBe("−90");
    const wide = readouts(renderToString(createElement(ArrayFactor, { spacing: 2, steer: 30 })));
    expect(wide[0]).toBe("0");
    expect(wide).toContain("−90°, −30°, 0°, 90°");
  });
});
