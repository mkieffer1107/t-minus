/**
 * Burns planned "at periapsis" or "at apoapsis" in the orbit sandbox, in the cases the lab sends the reader into:
 * planned from the very apsis where the last burn was made, after a correction of a few tenths of a m/s, and with
 * another burn made in between.
 */
import { describe, expect, test } from "bun:test";
import { elements, lvlh, timeToApsis } from "../src/widgets/labs/_orbit-core";
import { MU, Z_LEO, advance, burnNow, newSim, scheduleBurn, shipState, targetState, type Sim } from "../src/widgets/labs/_orbit-sim";

const DEG = Math.PI / 180;
const T0 = 5544.9; // one lap at 400 km, s
/** Minutes of watching at 300×, a frame at a time, as in the page. */
const watch = (sim: Sim, seconds: number) => { let s = sim; while (s.t < seconds) s = advance(s, 5); return s; };
const gap = (sim: Sim) => lvlh(targetState(sim)!, shipState(sim));
const fly = (sim: Sim) => { let s = sim; while (s.pending) s = advance(s, 5); return advance(s, 60); };

describe("a burn planned for the next apsis", () => {
  test("right after a burn, the next apoapsis is one lap away, never now", () => {
    for (const wait of [0, 13, 777, 2000, 4321, 9000, 20000])
      for (const dv of [0.1, 0.5, 1, 21.5, 73.1]) {
        const s = burnNow(watch(newSim(Z_LEO, 3 * DEG), wait), "retrograde", dv);
        const plan = scheduleBurn(s, "prograde", dv, "apo");
        expect(plan).not.toBeNull();
        const lap = (plan!.pending!.at - s.t) / elements(MU, shipState(s)).period;
        expect(lap).toBeCloseTo(1, 6);
      }
  });

  test("a circular orbit still has no apsis to wait for", () => {
    expect(scheduleBurn(newSim(), "prograde", 10, "apo")).toBeNull();
    expect(scheduleBurn(watch(newSim(), 9000), "prograde", 10, "peri")).toBeNull();
  });

  test("the lab's second maneuver, a few tenths of a m/s, closes a gap of a few kilometers", () => {
    for (const first of [21.0, 21.2, 21.3]) {
      const a = burnNow(watch(newSim(Z_LEO, 3 * DEG), 2000), "retrograde", first);
      let s = fly(scheduleBurn(a, "prograde", first, "apo")!);
      const d = -gap(s).y;
      expect(d).toBeGreaterThan(2e3);
      expect(d).toBeLessThan(9e3);
      const dv = Math.round((100 * d) / (3 * T0)) / 100;
      s = burnNow(s, "retrograde", dv);
      s = fly(scheduleBurn(s, "prograde", dv, "apo")!);
      expect(gap(s).range).toBeLessThan(200);
    }
  });

  test("another burn in between moves the planned one to the new orbit's apoapsis", () => {
    let s = burnNow(newSim(), "prograde", 2000);
    s = scheduleBurn(s, "prograde", 1457, "apo")!;
    const before = s.pending!.at;
    s = burnNow(advance(s, 60), "prograde", 399);
    expect(s.pending!.at - s.t).toBeCloseTo(timeToApsis(MU, shipState(s), "apo")!, 3);
    expect(s.pending!.at).toBeGreaterThan(before + 3600);
    // and it is dropped when the new orbit has no apoapsis
    expect(burnNow(s, "prograde", 3000).pending).toBeNull();
  });
});
