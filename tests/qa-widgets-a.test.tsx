/**
 * Regression tests from a bug-check pass over the propulsion, electronics, preflight, structures, thermal and
 * mechanics figures. Each test names the symptom it guards against.
 */
import { describe, expect, test } from "bun:test";
import { createElement } from "react";
import { renderToString } from "react-dom/server";

const render = (component: (props: any) => any, props: Record<string, unknown> = {}) => renderToString(createElement(component, props));

/** Every <line …/> in the markup as its numeric attributes. */
function lines(html: string): Record<string, number>[] {
  return [...html.matchAll(/<line ([^>]*)\/?>/g)].map((m) => {
    const out: Record<string, number> = {};
    for (const [, k, v] of m[1]!.matchAll(/([\w-]+)="([^"]*)"/g)) {
      const n = Number(v);
      if (Number.isFinite(n)) out[k!] = n;
    }
    return out;
  });
}

describe("engine-workbook", () => {
  test("the scale bar stays inside the 640-wide sketch at the ends of the sliders", async () => {
    const { default: EngineWorkbook } = await import("../src/widgets/propulsion/engine-workbook");
    // Smallest thrust at the highest chamber pressure and smallest ε: the sketch is drawn at ~2500 px per meter,
    // where the old 25 cm bar was 634 px long and ran off the drawing.
    for (const props of [
      { thrust: 50, pc: 350, eps: 4 },
      { thrust: 50, pc: 350, eps: 200 },
      { thrust: 3000, pc: 30, eps: 4 },
      { thrust: 1000, pc: 100, eps: 40 },
    ]) {
      const html = render(EngineWorkbook, props);
      const bar = lines(html).find((l) => l.x1 === 40 && l.y1 === 218 && l.y2 === 218);
      expect(bar).toBeDefined();
      const len = bar!.x2! - bar!.x1!;
      expect(len).toBeGreaterThan(15);
      expect(len).toBeLessThanOrEqual(200);
    }
  });
});

describe("filter-response", () => {
  test("the phase read-out never shows a negative zero", async () => {
    const { default: FilterResponse } = await import("../src/widgets/electronics/filter-response");
    // Far below a 1 kHz corner the low-pass phase is −0.006°: it used to read "−0.0°".
    const html = render(FilterResponse, { kind: "low", f: 0.1 });
    expect(html).not.toContain("−0.0°");
    expect(html).toContain("0.0°");
    // A real lead keeps its sign.
    expect(render(FilterResponse, { kind: "high", f: 300 })).toMatch(/\+\d+\.\d°/);
  });
});

describe("radiator-sizing", () => {
  test("a radiator of over a thousand tonnes reads in plain digits, not 1.61e+3 t", async () => {
    const { default: RadiatorSizing } = await import("../src/widgets/thermal/radiator-sizing");
    // 10 MW at 255 K against a 250 K sink: about 322,000 m² of panel, 1,610 t at 5 kg/m².
    const html = render(RadiatorSizing, { power: 10000, temperature: 255, sink: 250 });
    expect(html).not.toMatch(/\de\+\d/);
    expect(html).toContain("1,610 t");
  });
});

describe("free-free bending modes", () => {
  test("mode shapes keep a peak of 1 and the textbook node positions once their peaks are cached", async () => {
    const { modeShape, nodes } = await import("../src/widgets/structures/_struct2-modes");
    // Free-free beam nodes (Blevins): 0.224/0.776; 0.132/0.500/0.868; 0.094/0.356/0.644/0.906.
    const want = [[0.2242, 0.7758], [0.1321, 0.5, 0.8679], [0.0944, 0.3558, 0.6442, 0.9056]];
    for (const n of [1, 2, 3] as const) {
      const got = nodes(n);
      expect(got.length).toBe(want[n - 1]!.length);
      got.forEach((x, i) => expect(x).toBeCloseTo(want[n - 1]![i]!, 3));
      let peak = 0;
      for (let i = 0; i <= 200; i++) peak = Math.max(peak, Math.abs(modeShape(n, i / 200)));
      expect(peak).toBeCloseTo(1, 9);
    }
  });
});

describe("beam-diagrams", () => {
  test("the load's P sits at the arrow's tail, not on the bent beam at its head", async () => {
    const { default: BeamDiagrams } = await import("../src/widgets/structures/beam-diagrams");
    const html = render(BeamDiagrams, {});
    // The point-load arrow is drawn from above the beam down to it; its label must sit above the beam line.
    const m = html.match(/<text[^>]*\by="([\d.-]+)"[^>]*>P<\/text>/);
    expect(m).not.toBeNull();
    expect(Number(m![1])).toBeLessThan(40);
  });
});

describe("engine-workbook exit diameter", () => {
  test("a small engine's exit diameter is labeled to two figures, not as 0.07 m", async () => {
    const { default: EngineWorkbook } = await import("../src/widgets/propulsion/engine-workbook");
    const small = render(EngineWorkbook, { thrust: 50, pc: 350, eps: 4 });
    expect(small).not.toMatch(/Dₑ 0\.0\d m/);
    expect(small).toMatch(/Dₑ \d\.\d cm/);
    // The default engine keeps its label in meters.
    expect(render(EngineWorkbook, {})).toMatch(/Dₑ \d+\.\d\d m/);
  });
});
