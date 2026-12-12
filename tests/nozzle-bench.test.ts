import { describe, expect, test } from "bun:test";
import { bellAngles, contour, performance, readings } from "../src/widgets/propulsion/_nozzle-bench-model";

describe("nozzle-bench model", () => {
  test("ε = 16, γ = 1.2 matches the nozzle lessons", () => {
    const p = performance(16, 0.8);
    expect(p.Me).toBeCloseTo(3.6, 1); // nozzle-flow: M_e ≈ 3.6
    expect(p.pe * 97).toBeCloseTo(0.66, 1); // nozzle-performance: 0.66 bar from 97 bar
    expect(p.cfVac).toBeCloseTo(1.8, 2); // nozzle-performance: C_F,vac ≈ 1.80
  });

  test("the contour is continuous, smooth and monotone in the bell", () => {
    for (const eps of [4, 16, 120])
      for (const pct of [0.6, 0.8, 1]) {
        const c = contour(eps, pct);
        expect(c.r(0)).toBeCloseTo(1, 6);
        expect(c.r(c.xExit)).toBeCloseTo(Math.sqrt(eps), 6);
        expect(c.slope(c.xN - 1e-7)).toBeCloseTo(c.slope(c.xN + 1e-7), 4);
        let prev = 0;
        for (let i = 0; i <= 200; i++) {
          const r = c.r((c.xExit * i) / 200);
          expect(r).toBeGreaterThanOrEqual(prev - 1e-9);
          prev = r;
        }
      }
  });

  test("a shorter bell turns harder and leaves wider; doubling ε adds little C_F", () => {
    expect(bellAngles(16, 0.6).thetaN).toBeGreaterThan(bellAngles(16, 1).thetaN);
    expect(bellAngles(16, 0.6).thetaE).toBeGreaterThan(bellAngles(16, 1).thetaE);
    const a = readings({ Dt: 0.2, eps: 16, pct: 0.8 });
    const b = readings({ Dt: 0.2, eps: 32, pct: 0.8 });
    expect(b.cfVac / a.cfVac - 1).toBeLessThan(0.05);
    expect(b.length / a.length - 1).toBeGreaterThan(0.4);
    expect(a.De).toBeCloseTo(0.8, 6);
  });
});
