import { describe, expect, test } from "bun:test";
import { GRAINS, R_CASE, burnArea, starVertices, webMax, type GrainKind } from "../src/widgets/propulsion/_prop3-grain";

/** Area of a closed polygon, mm². */
const polygon = (v: [number, number][]) =>
  Math.abs(v.reduce((sum, [x, y], i) => sum + x * v[(i + 1) % v.length]![1] - y * v[(i + 1) % v.length]![0], 0)) / 2;

describe("solid-grain-burn", () => {
  test("the burning area, added up over the web, is the propellant that was there", () => {
    const disc = Math.PI * R_CASE ** 2;
    const port: Record<GrainKind, number> = { end: 0, tube: Math.PI * 15 ** 2, bates: Math.PI * 15 ** 2, star: polygon(starVertices()) };
    for (const kind of Object.keys(GRAINS) as GrainKind[]) {
      const steps = 4000;
      const dw = webMax(kind) / steps;
      let burned = 0;
      for (let i = 0; i < steps; i++) burned += burnArea(kind, (i + 0.5) * dw) * dw;
      expect(burned / ((disc - port[kind]) * GRAINS[kind].length)).toBeCloseTo(1, 3);
    }
  });

  test("the star starts with its own outline and falls without a ripple", () => {
    const v = starVertices();
    const outline = v.reduce((sum, [x, y], i) => sum + Math.hypot(x - v[(i + 1) % v.length]![0], y - v[(i + 1) % v.length]![1]), 0);
    expect(burnArea("star", 0) / GRAINS.star.length).toBeCloseTo(outline, 6);
    for (let w = 0.1; w < webMax("star"); w += 0.1) expect(burnArea("star", w)).toBeLessThan(burnArea("star", w - 0.1));
    // The points reach the case after 13 mm, with 94% of the area still burning.
    expect(burnArea("star", 13) / burnArea("star", 0)).toBeCloseTo(0.938, 3);
  });
});
