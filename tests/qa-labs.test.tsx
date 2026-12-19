/**
 * Regression tests from the toolkit and lab review (Plot axes, playback clock, landing-lab facts the
 * lab steps rely on). Rendering is server-side, as in widgets.test.tsx: no DOM is needed.
 */
import { describe, expect, test } from "bun:test";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { Plot } from "../src/widgets/lib/Plot";
import { flyGuidance, H1, landed2D, preset } from "../src/widgets/labs/_landing-model";

const plot = (props: Parameters<typeof Plot>[0]) => renderToString(createElement(Plot, props));
const ticks = (html: string) => [...html.matchAll(/class="w-tick"[^>]*>([^<]*)</g)].map((m) => m[1]);

describe("Plot axes", () => {
  // A quantity that is constant up to rounding (energy along an exact orbit, say) used to make the
  // tick loop step by less than one unit in the last place, so it never ended and the tab froze.
  for (const base of [-3.0e7, 6.0e7, 1e10, 3.986004418e14, 1.5]) {
    test(`data a rounding error apart (${base}) renders a flat line with a handful of ticks`, () => {
      const y2 = base + Math.abs(base) * Number.EPSILON;
      const html = plot({ series: [{ points: [[0, base], [1, y2], [2, base]] }] });
      expect(html).not.toContain("NaN");
      const t = ticks(html);
      expect(t.length).toBeGreaterThan(2);
      expect(t.length).toBeLessThan(40);
    });
  }

  test("a fixed domain only a few rounding errors wide still ends", () => {
    const lo = 6.0e7;
    const html = plot({ series: [{ points: [[0, lo]] }], y: { domain: [lo, lo + 2 * lo * Number.EPSILON] } });
    expect(ticks(html).length).toBeLessThanOrEqual(200);
  });

  test("ordinary data keeps its ticks", () => {
    const html = plot({ series: [{ points: [[0, 0], [10, 100]] }], x: { domain: [0, 10] }, y: { domain: [0, 100] } });
    expect(ticks(html)).toEqual(["0", "20", "40", "60", "80", "100", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10"]);
  });

  test("log axes skip zero and negative values everywhere (scatter, reference lines)", () => {
    const html = plot({
      series: [
        { points: [[0, 1], [1, 10], [2, 0], [3, 100]], scatter: true },
        { points: [[1, -5], [2, 50], [3, 500]] },
      ],
      x: { log: true },
      y: { log: true },
      lines: [{ x: 0, label: "zero" }, { y: -1, label: "below" }, { y: 20, label: "twenty" }],
    });
    expect(html).not.toContain("NaN");
    expect(html).not.toContain("Infinity");
    expect(html).toContain("twenty");
    expect(html).not.toContain(">zero<");
  });
});

describe("landing by guidance: the lab step", () => {
  // The step "Find the t_go window" starts the learner at t_go = 15 s from the Divert start, which must fail,
  // and the figure only credits a landing from that start, because the other two land at 15 s already.
  test("from Divert, the opening t_go of 15 s does not land; a longer one does", () => {
    const s0 = preset("divert");
    expect(landed2D(flyGuidance(H1, s0, 15, true))).toBe(false);
    expect(landed2D(flyGuidance(H1, s0, 18, true))).toBe(true);
  });
  test("the Gentle and Late starts land at 15 s without any searching", () => {
    expect(landed2D(flyGuidance(H1, preset("gentle"), 15, true))).toBe(true);
    expect(landed2D(flyGuidance(H1, preset("late"), 15, true))).toBe(true);
  });
});

describe("Slider", () => {
  test("a log slider given a value it cannot place (≤ 0) renders no NaN", async () => {
    const { Slider } = await import("../src/widgets/lib/controls");
    for (const value of [0, -3]) {
      const html = renderToString(createElement(Slider, { label: "x", value, onChange: () => {}, min: 1, max: 100, log: true }));
      expect(html).not.toContain("NaN");
    }
  });
});
