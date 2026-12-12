import { describe, expect, test } from "bun:test";
import { LINKS, divergence, fractionOnAperture, linkState, pointAhead } from "../src/widgets/comms/_laser-terminal-model";

describe("laser-terminal model", () => {
  test("a 10 cm telescope at 1550 nm diverges by 9.9 µrad (the lesson's number)", () => {
    expect(divergence(0.1) * 1e6).toBeCloseTo(9.87, 2);
  });
  test("at the Moon the spot is 7.6 km across and a 40 cm receiver catches 2A/πw² of it", () => {
    const s = linkState(0.1, LINKS.moon, 0);
    expect(s.spot / 1000).toBeCloseTo(7.59, 1);
    expect(s.fraction).toBeCloseTo((2 * 0.126) / (Math.PI * 3790 ** 2), 10);
  });
  test("an error of one divergence costs 8.7 dB, and the exact integral agrees with the small-aperture form", () => {
    const s = linkState(0.1, LINKS.moon, divergence(0.1));
    expect(s.lossDb).toBeCloseTo(8.686, 2);
    const w = 1;
    const exact = fractionOnAperture(w, 0.5, 0.06 * 2 * 2);
    const small = ((2 * Math.PI * 0.12 ** 2) / Math.PI) * Math.exp(-0.5);
    expect(exact / small).toBeGreaterThan(0.97);
    expect(exact / small).toBeLessThan(1.03);
  });
  test("point-ahead for 7.6 km/s is about 51 µrad", () => {
    expect(pointAhead(7600) * 1e6).toBeCloseTo(50.7, 1);
  });
});
