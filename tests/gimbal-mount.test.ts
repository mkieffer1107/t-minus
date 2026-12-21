import { describe, expect, test } from "bun:test";
import { anglesForOffset, axisOf, clampAngles, deflectionOf, forcesOf, lengthOf, rotate } from "../src/widgets/propulsion/_gimbal-mount-model";
import { MIDDLE, MOUNTS, movingItems } from "../src/widgets/propulsion/_gimbal-mount-art";

describe("gimbal-mount model", () => {
  test("the lesson's worked example at 8°", () => {
    const f = forcesOf(8, 0);
    expect(f.side).toBeCloseTo(4175, 0);
    expect(f.torque).toBeCloseTo(12525, -1);
    expect(30000 - f.loss).toBeCloseTo(29708, 0);
  });
  test("rotations keep lengths and compose into one deflection", () => {
    const v = rotate([3, -4, 12], 5, -7);
    expect(Math.hypot(...v)).toBeCloseTo(13, 9);
    expect(deflectionOf(6, 0)).toBeCloseTo(6, 9);
    expect(deflectionOf(0, -6)).toBeCloseTo(6, 9);
    const a = axisOf(3, 4);
    expect(Math.acos(-a[2]) * (180 / Math.PI)).toBeCloseTo(deflectionOf(3, 4), 9);
  });
  test("commands stay inside the 8° cone", () => {
    const [p, y] = clampAngles(8, 8);
    expect(deflectionOf(p, y)).toBeLessThanOrEqual(8 + 1e-6);
    expect(deflectionOf(p, y)).toBeGreaterThan(7.99);
  });
  test("a drag offset maps back to the same nozzle position", () => {
    const [p, y] = anglesForOffset(-10, 6, 140);
    const exit = rotate([0, 0, -140], p, y);
    expect(exit[0]).toBeCloseTo(-10, 6);
    expect(exit[1]).toBeCloseTo(6, 6);
  });
  test("each actuator responds to its own axis", () => {
    const yaw = MOUNTS.find((m) => m.name === "yaw")!.mount;
    const pitch = MOUNTS.find((m) => m.name === "pitch")!.mount;
    expect(Math.abs(lengthOf(yaw, 0, 4) - lengthOf(yaw, 0, 0))).toBeGreaterThan(2);
    expect(Math.abs(lengthOf(yaw, 4, 0) - lengthOf(yaw, 0, 0))).toBeLessThan(0.3);
    expect(Math.abs(lengthOf(pitch, 4, 0) - lengthOf(pitch, 0, 0))).toBeGreaterThan(2);
  });
  test("every pose draws without NaN", () => {
    for (const [p, y] of [[0, 0], [8, 0], [-5.6, 5.6], [0, -8]]) {
      const svg = movingItems(p, y).map((item) => item.svg).join("");
      expect(svg).not.toContain("NaN");
    }
  });
});

describe("gimbal-mount target", () => {
  test("the target's rings sit where the thrust line lands at 4° and 8°", async () => {
    const { landingRadius } = await import("../src/widgets/propulsion/_gimbal-mount-art");
    for (const deg of [4, 8]) {
      const a = axisOf(deg, 0);
      const exit = rotate([0, 0, -140], deg, 0);
      const plateZ = -landingRadius(45);
      const t = (plateZ - exit[2]) / a[2];
      expect(Math.hypot(exit[0] + a[0] * t, exit[1] + a[1] * t)).toBeCloseTo(landingRadius(deg), 6);
    }
  });
});

describe("gimbal-mount protractor", () => {
  /** Screen x of the first point of every line drawn in an item, in drawing order. */
  const lineStarts = (svg: string) => [...svg.matchAll(/ d="([^"]+)"/g)].flatMap((m) => [...m[1]!.matchAll(/M\s*(-?[\d.]+)[ ,]/g)].map((n) => Number(n[1])));
  const plumb = lineStarts(MIDDLE.find((item) => item.id === "plumb-line")!.svg)[0]!;
  test("the plumb line reads the pitch on the scale as it is drawn", () => {
    for (const pitch of [-8, -4, 0, 4, 8]) {
      const scale = lineStarts(movingItems(pitch, 0).find((item) => item.id === "protractor")!.svg);
      // The plate is drawn first, then 16 ticks for the even degrees but 0 and ±10, two for ±10, and the zero tick last.
      const zero = scale.at(-1)!;
      const minor = scale.slice(-19, -3);
      const even = [-18, -16, -14, -12, -8, -6, -4, -2, 2, 4, 6, 8, 12, 14, 16, 18];
      const tick = (deg: number) => (deg === 0 ? zero : minor[even.indexOf(deg)]!);
      expect(Math.abs(tick(-pitch) - plumb)).toBeLessThan(0.15);
      // The next tick toward zero is well clear of the line, so the reading is not a matter of a pixel.
      expect(Math.abs(tick(pitch === 0 ? 2 : -pitch + 2 * Math.sign(pitch)) - plumb)).toBeGreaterThan(1);
    }
  });
});
