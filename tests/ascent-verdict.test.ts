/**
 * What the ascent simulator says a flight achieved, on the flights that come close:
 * "reached space" is a height the vehicle passes, and the propellant left over is worth
 * what the upper stage alone could make of it.
 */
import { describe, expect, test } from "bun:test";
import { DEFAULT_PARAMS as P, SPACE_APOGEE, VE2, VEHICLE, simulate, type Flight } from "../src/widgets/labs/_ascent-model";

const top = (f: Flight) => f.samples.reduce((m, p) => Math.max(m, p.h), 0);

describe("the ascent simulator's verdict", () => {
  test("a flight that climbs past 100 km under power has reached space, even if it ends coming down", () => {
    const f = simulate({ ...P, tVertical: 4, kick: 0.5, pitch2: 0, levelTime: 100, payload: 15_000 });
    expect(top(f)).toBeGreaterThan(140e3);
    expect(f.reachedSpace).toBe(true);
    expect(f.inOrbit).toBe(false);
  });

  test("an apogee above 100 km that the vehicle never climbs to does not count", () => {
    const f = simulate({ ...P, tVertical: 4, kick: 1, pitch2: 35, levelTime: 300, payload: 5_000, throttleQ: false });
    expect(top(f)).toBeLessThan(SPACE_APOGEE);
    expect(f.apogee).toBeGreaterThan(SPACE_APOGEE);
    expect(f.perigee).toBeLessThan(0);
    expect(f.reachedSpace).toBe(false);
  });

  test("the lab's own flights: straight up reaches space, 2° reaches orbit, 4° does neither", () => {
    const at = (kick: number) => simulate({ ...P, kick });
    expect([at(0).reachedSpace, at(0).inOrbit]).toEqual([true, false]);
    expect([at(2).reachedSpace, at(2).inOrbit]).toEqual([true, true]);
    expect([at(4).reachedSpace, at(4).inOrbit]).toEqual([false, false]);
  });

  test("after a crash on the first stage, the upper stage's full tank is worth its own ideal Δv", () => {
    const f = simulate({ ...P, kick: 8 });
    expect(f.end).toBe("crash");
    expect(f.propLeft).toBeCloseTo(VEHICLE.s2.prop, 0);
    const empty = VEHICLE.s2.dry + P.payload;
    expect(f.marginDv).toBeCloseTo(VE2 * Math.log((empty + VEHICLE.s2.prop) / empty), 0);
    expect(f.marginDv).toBeGreaterThan(6_400);
  });
});
