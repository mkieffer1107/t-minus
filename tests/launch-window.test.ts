/** The launch-window globe's model against the numbers in the lesson `launch-windows`. */
import { describe, expect, test } from "bun:test";
import { azimuthOf, crossingsOf, nextOf, SIDEREAL_HOURS, statusOf, waitText } from "../src/widgets/orbits/_launch-window-model";

describe("launch-window model", () => {
  test("ISS from the Cape: 44.9° or 135.1°", () => {
    expect(azimuthOf(28.5, 51.64, "north")!).toBeCloseTo(44.9, 1);
    expect(azimuthOf(28.5, 51.64, "south")!).toBeCloseTo(135.1, 1);
  });

  test("a launch due east reaches i = φ, with one window a day", () => {
    expect(crossingsOf(28.5, 28.5).kind).toBe("one");
    expect(azimuthOf(28.5, 28.5, "north")!).toBeCloseTo(90, 6);
    expect(statusOf(crossingsOf(28.5, 28.5).at[0].lam, 28.5, 28.5).heading).toBe("due east");
  });

  test("an inclination below the latitude cannot be reached", () => {
    expect(crossingsOf(62.9, 51.64).kind).toBe("never");
    expect(azimuthOf(62.9, 51.64, "north")).toBeNull();
    const s = statusOf(0, 62.9, 51.64);
    expect(s.wait).toBe("never");
    expect(s.lowest).toBeCloseTo(62.9, 9);
  });

  test("sun-synchronous from Vandenberg: southbound azimuth 189.7°", () => {
    expect(azimuthOf(34.7, 98, "south")!).toBeCloseTo(189.7, 1);
  });

  test("the crossing really is in the plane, and the gap matches the window-spacing problem", () => {
    const lat = 45.9;
    const inc = 64;
    const [ne, se] = crossingsOf(lat, inc).at;
    const f = (lat * Math.PI) / 180;
    const i = (inc * Math.PI) / 180;
    for (const c of [ne, se]) {
      const l = (c.lam * Math.PI) / 180;
      // r · n with the node at λ = 0: −cos φ sin i sin λ + sin φ cos i
      expect(-Math.cos(f) * Math.sin(i) * Math.sin(l) + Math.sin(f) * Math.cos(i)).toBeCloseTo(0, 9);
    }
    const dl = (Math.asin(Math.tan(f) / Math.tan(i)) * 180) / Math.PI;
    const gap = ((180 - 2 * dl) / 360) * 23.934;
    const next = nextOf(ne.lam, lat, inc, true)!;
    expect(next.pass).toBe("south");
    expect((next.ahead / 360) * SIDEREAL_HOURS).toBeCloseTo(gap, 2);
  });

  test("time to the next window", () => {
    const [ne] = crossingsOf(28.5, 51.64).at;
    expect(statusOf(ne.lam, 28.5, 51.64).wait).toBe("now");
    expect(statusOf(ne.lam - 15, 28.5, 51.64).wait).toBe(waitText(15));
    expect(waitText(15)).toBe("1 h 00 min");
    expect(waitText(10)).toBe("40 min");
    expect(waitText(90)).toBe("5 h 59 min");
  });
});
