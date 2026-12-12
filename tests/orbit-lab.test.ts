/**
 * Physics checks for the orbit lab (src/widgets/labs/orbit-*): the propagator
 * conserves what it must, a scripted Hohmann lands where the formulas say, and
 * the Earth→Mars planner reproduces the course's reference numbers.
 */
import { describe, expect, test } from "bun:test";
import { hohmann, orbitalPeriod } from "../src/widgets/lib/math";
import { elements, lvlh, propagate, rk4Step, type State } from "../src/widgets/labs/_orbit-core";
import { A_M, DAY, MARS_SOI, closestApproach, marsHohmann, shipAt } from "../src/widgets/labs/_orbit-helio";
import { MU, RE, Z_LEO, advance, burnNow, newSim, scheduleBurn, shipState, targetState } from "../src/widgets/labs/_orbit-sim";

const rel = (a: number, b: number) => Math.abs(a - b) / Math.abs(b);

/** Run the sim the way the widget does: many uneven frames. */
function fly(sim: ReturnType<typeof newSim>, seconds: number, frame = 37.3) {
  let s = sim;
  let left = seconds;
  while (left > 0) {
    const d = Math.min(frame, left);
    s = advance(s, d);
    left -= d;
  }
  return s;
}

describe("propagator", () => {
  const s0: State = { r: [RE + 600e3, 0], v: [0, 8400] }; // an ellipse, e ≈ 0.12
  const el0 = elements(MU, s0);

  test("Kepler arc conserves energy and angular momentum over 200 orbits", () => {
    let s = s0;
    const dt = el0.period / 97.3;
    for (let i = 0; i < 97.3 * 200; i++) s = propagate(MU, s, dt);
    const el = elements(MU, s);
    expect(rel(el.energy, el0.energy)).toBeLessThan(1e-9);
    expect(rel(el.h, el0.h)).toBeLessThan(1e-9);
  });

  test("the sim's frame-by-frame flight keeps energy exactly (no drift)", () => {
    const sim = fly(newSim(), 100 * orbitalPeriod(MU, RE + Z_LEO), 41.7);
    const el = elements(MU, shipState(sim));
    expect(rel(el.energy, sim.energy0)).toBeLessThan(1e-11);
    expect(sim.status).toBe("flying");
  });

  test("fixed-step RK4 (20 s) drifts by less than 1e-6 over 50 orbits", () => {
    let s = s0;
    for (let i = 0; i < Math.round((50 * el0.period) / 20); i++) s = rk4Step(MU, s, 20);
    const el = elements(MU, s);
    expect(rel(el.energy, el0.energy)).toBeLessThan(1e-6);
    expect(rel(el.h, el0.h)).toBeLessThan(1e-6);
  });

  test("period matches orbitalPeriod and the orbit closes", () => {
    expect(rel(el0.period, orbitalPeriod(MU, el0.a))).toBeLessThan(1e-12);
    const s = propagate(MU, s0, el0.period * 0.999999999);
    expect(Math.hypot(s.r[0] - s0.r[0], s.r[1] - s0.r[1])).toBeLessThan(50);
    const half = propagate(MU, s0, el0.period / 2);
    expect(rel(Math.hypot(half.r[0], half.r[1]), el0.ra)).toBeLessThan(1e-9);
  });

  test("hyperbolic coast conserves energy too", () => {
    const h0: State = { r: [RE + 400e3, 0], v: [0, 12000] };
    const e0 = elements(MU, h0);
    const s = propagate(MU, h0, 3 * DAY);
    expect(rel(elements(MU, s).energy, e0.energy)).toBeLessThan(1e-10);
  });
});

describe("scripted manoeuvres", () => {
  test("ideal Hohmann 400 km → GEO lands on GEO and costs the analytic Δv", () => {
    const r1 = RE + Z_LEO;
    const r2 = 42164e3;
    const ideal = hohmann(MU, r1, r2);
    let sim = burnNow(newSim(), "prograde", ideal.dv1);
    const el1 = elements(MU, shipState(sim));
    expect(rel(el1.ra, r2)).toBeLessThan(1e-9);
    sim = scheduleBurn(sim, "prograde", ideal.dv2, "apo")!;
    expect(sim).not.toBeNull();
    expect(rel(sim.pending!.at, ideal.tof)).toBeLessThan(1e-9);
    sim = fly(sim, ideal.tof + 3600, 113);
    expect(sim.pending).toBeNull();
    const el = elements(MU, shipState(sim));
    expect(rel(el.rp, r2)).toBeLessThan(1e-6);
    expect(rel(el.ra, r2)).toBeLessThan(1e-6);
    expect(sim.dvUsed).toBeCloseTo(ideal.total, 6);
    expect(ideal.total).toBeGreaterThan(3800);
    expect(ideal.total).toBeLessThan(3900);
  });

  test("a one-orbit phasing manoeuvre closes a 3° gap to within 2 km", () => {
    const lead = (3 * Math.PI) / 180;
    const r = RE + Z_LEO;
    const T = orbitalPeriod(MU, r);
    const Tph = T * (1 - lead / (2 * Math.PI));
    const aph = Math.cbrt(MU * (Tph / (2 * Math.PI)) ** 2);
    const dv = Math.sqrt(MU / r) - Math.sqrt(MU * (2 / r - 1 / aph));
    let sim = burnNow(newSim(Z_LEO, lead), "retrograde", dv);
    sim = scheduleBurn(sim, "prograde", dv, "apo")!;
    sim = fly(sim, Tph + 1);
    const q = lvlh(targetState(sim)!, shipState(sim));
    expect(q.range).toBeLessThan(2000);
    expect(q.speed).toBeLessThan(1);
    expect(dv).toBeGreaterThan(15);
    expect(dv).toBeLessThan(30);
  });

  test("a big retrograde burn ends in re-entry", () => {
    const sim = fly(burnNow(newSim(), "retrograde", 300), 2 * 3600);
    expect(sim.status).toBe("reentry");
  });
});

describe("Earth → Mars", () => {
  const H = marsHohmann();

  test("Hohmann numbers match the course: v∞ ≈ 2.94 km/s, ≈ 259 days", () => {
    expect(H.vinfDep / 1000).toBeCloseTo(2.94, 1);
    expect(Math.abs(H.vinfDep - 2945)).toBeLessThan(10);
    expect(Math.abs(H.tof / DAY - 259)).toBeLessThan(1);
    expect((H.phase * 180) / Math.PI).toBeCloseTo(44.3, 0);
  });

  test("the propagated transfer reaches Mars's orbit radius at ≈ 259 days", () => {
    const at = shipAt(H.vinfDep, H.tof);
    expect(rel(Math.hypot(at.r[0], at.r[1]), A_M)).toBeLessThan(1e-9);
    const before = shipAt(H.vinfDep, H.tof - 5 * DAY);
    expect(Math.hypot(before.r[0], before.r[1])).toBeLessThan(A_M);
  });

  test("at the Hohmann phase angle the spacecraft meets Mars", () => {
    const ca = closestApproach(H.vinfDep, H.phase);
    expect(ca.dist).toBeLessThan(1e6); // 1,000 km — essentially a hit
    expect(Math.abs(ca.tau / DAY - 259)).toBeLessThan(1);
    expect(ca.vinfArr / 1000).toBeCloseTo(2.65, 1);
    // ten days late, Mars has moved on by well over its sphere of influence
    const late = closestApproach(H.vinfDep, H.phase - (10 * DAY) * (2 * Math.PI) / (780 * DAY));
    expect(late.dist).toBeGreaterThan(MARS_SOI);
  });
});

describe("numerical integrators in the sandbox", () => {
  test("Euler and RK4 take whole 20 s steps whatever the frame size", () => {
    for (const integ of ["euler", "rk4"] as const) {
      const T = elements(MU, shipState(newSim(Z_LEO, null, integ))).period;
      const energies = [5, 37.3, 1000].map((frame) => elements(MU, shipState(fly(newSim(Z_LEO, null, integ), T, frame))).energy);
      expect(rel(energies[1]!, energies[0]!)).toBeLessThan(1e-9);
      expect(rel(energies[2]!, energies[0]!)).toBeLessThan(1e-9);
    }
  });

  test("Euler gains nearly 20% in energy on the first lap; RK4 about 1e-9", () => {
    const e0 = elements(MU, shipState(newSim(Z_LEO))).energy;
    const T = elements(MU, shipState(newSim(Z_LEO))).period;
    const eE = elements(MU, shipState(fly(newSim(Z_LEO, null, "euler"), T))).energy;
    const eR = elements(MU, shipState(fly(newSim(Z_LEO, null, "rk4"), T))).energy;
    expect((eE - e0) / Math.abs(e0)).toBeGreaterThan(0.15);
    expect((eE - e0) / Math.abs(e0)).toBeLessThan(0.22);
    expect(rel(eR, e0)).toBeLessThan(1e-8);
  });
});
