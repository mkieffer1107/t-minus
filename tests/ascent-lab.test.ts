/**
 * Physics checks for the "Fly to Orbit" lab: limiting cases against closed-form
 * results, the default design, the Δv ledger, and the jax-js batched integrator
 * against the TypeScript one.
 */
import { describe, expect, test } from "bun:test";
import { DEFAULT_PARAMS, MDOT1, VE1, VE2, VEHICLE, isLowLoss, optimiseAscent, simulate, type AscentParams } from "../src/widgets/labs/_ascent-model";
import { flyBatch } from "../src/widgets/labs/_ascent-jax";
import { G0, R_EARTH } from "../src/widgets/lib/math";
import { orbitOf } from "../src/widgets/labs/_ascent-model";

const P = DEFAULT_PARAMS;

describe("ascent model", () => {
  test("no gravity, no air: the rocket equation, stage by stage", () => {
    const f = simulate(P, { gravity: false, drag: false, backPressure: false, vertical: true, cutoff: false });
    const m1 = P.payload + VEHICLE.s2.dry + VEHICLE.s2.prop + VEHICLE.s1.dry + VEHICLE.s1.prop;
    const m2 = P.payload + VEHICLE.s2.dry + VEHICLE.s2.prop;
    const expected = VE1 * Math.log(m1 / (m1 - VEHICLE.s1.prop)) + VE2 * Math.log(m2 / (m2 - VEHICLE.s2.prop));
    expect(f.end).toBe("burnout");
    expect(Math.abs(f.finalSpeed - expected)).toBeLessThan(0.5);
    expect(f.totalLoss).toBeLessThan(1e-6);
  });

  test("vertical burn in uniform gravity: Δv = v_e ln(MR) − g t", () => {
    const f = simulate(P, { firstStageOnly: true, vertical: true, drag: false, backPressure: false, flatGravity: true });
    const m0 = P.payload + VEHICLE.s2.dry + VEHICLE.s1.dry + VEHICLE.s1.prop;
    const tb = VEHICLE.s1.prop / MDOT1;
    const expected = VE1 * Math.log(m0 / (m0 - VEHICLE.s1.prop)) - G0 * tb;
    const meco = f.events.find((e) => e.key === "meco")!;
    expect(Math.abs(meco.t - tb)).toBeLessThan(1e-6);
    expect(Math.abs(f.ledger.s1.gain - expected)).toBeLessThan(0.5);
    expect(Math.abs(f.ledger.s1.grav - G0 * tb)).toBeLessThan(0.5);
  });

  test("the default design reaches orbit", () => {
    const f = simulate(P);
    expect(f.end).toBe("seco");
    expect(f.inOrbit).toBe(true);
    expect(f.perigee).toBeGreaterThan(150e3);
    expect(f.apogee).toBeLessThan(1000e3);
  });

  test("the ledger closes: ideal Δv = losses + final speed = rocket equation", () => {
    const designs: AscentParams[] = [P, { ...P, kick: 3, pitch2: 28, levelTime: 400 }, { ...P, kick: 0 }, { ...P, throttleQ: true, payload: 5000 }];
    for (const d of designs) {
      const f = simulate(d);
      const L = f.ledger.total;
      expect(Math.abs(L.ideal - L.grav - L.drag - L.steer - L.press - f.finalSpeed)).toBeLessThan(1);
      // ideal = Σ v_e ln(m0/mf) over the propellant actually burned
      const m1 = d.payload + VEHICLE.s2.dry + VEHICLE.s2.prop + VEHICLE.s1.dry + VEHICLE.s1.prop;
      const m2 = d.payload + VEHICLE.s2.dry + VEHICLE.s2.prop;
      const rocket = VE1 * Math.log(m1 / (m1 - VEHICLE.s1.prop)) + VE2 * Math.log(m2 / (m2 - (VEHICLE.s2.prop - f.propLeft)));
      expect(Math.abs(L.ideal - rocket) / rocket).toBeLessThan(1e-3);
    }
  });

  test("the low-losses goal is reachable by the optimiser", () => {
    const gen = optimiseAscent(P);
    let r = gen.next();
    while (!r.done) r = gen.next();
    const f = simulate(r.value);
    expect(f.inOrbit).toBe(true);
    expect(isLowLoss(f, r.value)).toBe(true);
    expect(isLowLoss(simulate(P), P)).toBe(false);
  });
});

describe("jax-js batched integrator", () => {
  test(
    "agrees with the TypeScript integrator",
    async () => {
      const jax = await import("@jax-js/jax");
      await jax.init("wasm");
      jax.defaultDevice("wasm");
      const designs: AscentParams[] = [P, { ...P, kick: 3, pitch2: 28, levelTime: 400 }, { ...P, kick: 0 }, { ...P, kick: 5 }, { ...P, throttleQ: true }];

      // One step from the pad: identical RK4 step, identical numbers.
      const one = (await flyBatch(jax, designs, { dt: 1, maxSteps: 1 }))!;
      for (let i = 0; i < designs.length; i++) {
        const s = simulate(designs[i]!, { dt: 1 }).samples[1]!;
        expect(Math.abs(one[i]!.y - s.y)).toBeLessThan(1e-6);
        expect(Math.abs(Math.hypot(one[i]!.vx, one[i]!.vy) - s.v)).toBeLessThan(1e-6);
      }

      // Whole flights: same outcome, perigee within a few km, losses within a few m/s.
      const out = (await flyBatch(jax, designs))!;
      for (let i = 0; i < designs.length; i++) {
        const f = simulate(designs[i]!);
        const o = orbitOf(out[i]!.x, out[i]!.y, out[i]!.vx, out[i]!.vy);
        const end = ["timeout", "seco", "burnout", "crash"][out[i]!.end];
        expect(end).toBe(f.end);
        if (f.end !== "crash") expect(Math.abs(o.rp - R_EARTH - f.perigee)).toBeLessThan(5e3);
        expect(Math.abs(out[i]!.loss - f.totalLoss)).toBeLessThan(f.end === "crash" ? 150 : 10);
      }
    },
    60_000,
  );
});
