/**
 * GPS lab numerics: Gauss–Newton fix, autodiff vs analytic Jacobian, DOP,
 * Monte-Carlo scatter, and the damage done by ignoring the clock.
 */
import { beforeAll, describe, expect, test } from "bun:test";
import * as jaxModule from "@jax-js/jax";
import { makeJaxEngine, type JaxEngine } from "../src/widgets/labs/_gps-jax";
import {
  analyticEngine, analyticJacobian, cov2, DEFAULT_SKY, dopFromQ, flatFit, losFromAzEl, makeProblem, modelRanges,
  NO_FIX_DOP, normalMatrix, invert, satFromSky, solveFix, TRUTH, type Vec3,
} from "../src/widgets/labs/_gps-model";

let jaxEng: JaxEngine;

beforeAll(async () => {
  await jaxModule.init("wasm");
  jaxModule.defaultDevice("wasm");
  jaxEng = makeJaxEngine(jaxModule);
});

const sky6 = DEFAULT_SKY.slice(0, 6);
const err3 = (p: readonly number[]) => Math.hypot(p[0]! - TRUTH[0]!, p[1]! - TRUTH[1]!, p[2]! - TRUTH[2]!);

describe("Gauss–Newton fix", () => {
  test("noise-free pseudoranges recover position and clock from the centre of the Earth (both engines)", () => {
    const { sats, rho } = makeProblem(sky6, 0, 1);
    for (const eng of [analyticEngine, jaxEng]) {
      const its = solveFix(sats, rho, [0, 0, 0, 0], eng);
      const p = its[its.length - 1]!;
      expect(err3(p)).toBeLessThan(1e-6); // < 1 mm
      expect(Math.abs(p[3]! - TRUTH[3]!)).toBeLessThan(1e-6);
      expect(its.length).toBeGreaterThanOrEqual(5);
      expect(its.length).toBeLessThanOrEqual(9);
      // the error falls by orders of magnitude: quadratic convergence near the end
      const e = its.map(err3);
      expect(e[0]!).toBeGreaterThan(6000);
      expect(e[3]!).toBeLessThan(1); // under 1 km by the third step
    }
    expect(jaxEng.broken).toBe(false);
  });

  test("works with four satellites and a far-off, biased start", () => {
    const { sats, rho } = makeProblem(DEFAULT_SKY.slice(0, 4), 0, 3);
    const its = solveFix(sats, rho, [5000, -8000, 2000, -500], jaxEng);
    expect(err3(its[its.length - 1]!)).toBeLessThan(1e-6);
  });
});

describe("Jacobian", () => {
  test("jacfwd orientation is detected on a known function", () => {
    // jax-js returns [n_in, n_out]; the engine must cope either way
    expect(typeof jaxEng.transposed).toBe("boolean");
    const sats: Vec3[] = [[10, 0, 0], [0, 10, 0], [0, 0, 10], [5, 5, 5]];
    const H = jaxEng.jacobian(sats, [0, 0, 0, 0]);
    expect(H.length).toBe(4);
    expect(H[0]).toEqual([-1, 0, 0, 1]);
    expect(H[1]![1]).toBeCloseTo(-1, 12);
  });

  test("autodiff Jacobian matches the analytic one, with and without the clock column", () => {
    const { sats } = makeProblem(sky6, 0, 1);
    for (const p of [[0, 0, 0, 0], [100, -50, 6300, 20], [...TRUTH]]) {
      const A = analyticJacobian(sats, p);
      const J = jaxEng.jacobian(sats, p);
      A.forEach((row, i) => row.forEach((v, j) => expect(J[i]![j]!).toBeCloseTo(v, 10)));
    }
    const A3 = analyticJacobian(sats, [1, 2, 6000]);
    const J3 = jaxEng.jacobian(sats, [1, 2, 6000]);
    expect(J3[0]!.length).toBe(3);
    A3.forEach((row, i) => row.forEach((v, j) => expect(J3[i]![j]!).toBeCloseTo(v, 10)));
  });

  test("rows are minus the unit line-of-sight vector, then a 1", () => {
    const s = sky6[0]!;
    const sat = satFromSky(TRUTH, s);
    const row = analyticJacobian([sat], TRUTH)[0]!;
    const u = losFromAzEl(s.az, s.el);
    for (let k = 0; k < 3; k++) expect(row[k]!).toBeCloseTo(-u[k]!, 3); // frame tilt at the site ≈ 0.03°
    expect(row[3]).toBe(1);
  });
});

describe("dilution of precision", () => {
  test("symmetric sky: one at zenith, three at elevation e spaced 120° in azimuth", () => {
    // Hand calculation with unit LOS rows (−cos e sin a, −cos e cos a, −sin e, 1):
    //   Σ over the ring of sin²a = Σ cos²a = 3/2, cross terms 0, so
    //   HᵀH = [[1.5c², 0, 0, 0], [0, 1.5c², 0, 0], [0, 0, 1 + 3s², −1 − 3s], [0, 0, −1 − 3s, 4]]
    //   HDOP² = 2/(1.5c²),  the (U, clock) block has det = 4(1 + 3s²) − (1 + 3s)² = 3(1 − s)²
    //   VDOP² = 4/det,  TDOP² = (1 + 3s²)/det
    const e = 20 * Math.PI / 180;
    const c = Math.cos(e);
    const s = Math.sin(e);
    const H = [[0, 0, -1, 1], ...[0, 120, 240].map((a) => {
      const r = a * Math.PI / 180;
      return [-c * Math.sin(r), -c * Math.cos(r), -s, 1];
    })];
    const det = 3 * (1 - s) ** 2;
    const hdop = Math.sqrt(2 / (1.5 * c * c));
    const vdop = Math.sqrt(4 / det);
    const tdop = Math.sqrt((1 + 3 * s * s) / det);
    for (const eng of [analyticEngine, jaxEng]) {
      const d = dopFromQ(eng.cofactor(H));
      expect(d.hdop).toBeCloseTo(hdop, 9);
      expect(d.vdop).toBeCloseTo(vdop, 9);
      expect(d.tdop).toBeCloseTo(tdop, 9);
      expect(d.pdop).toBeCloseTo(Math.hypot(hdop, vdop), 9);
      expect(d.gdop).toBeCloseTo(Math.hypot(hdop, vdop, tdop), 9);
    }
  });

  test("the default sky is workable but improvable; a bunched sky is terrible", () => {
    const { sats } = makeProblem(sky6, 0, 1);
    const g = dopFromQ(invert(normalMatrix(analyticJacobian(sats, TRUTH)))).gdop;
    expect(g).toBeGreaterThan(2);
    expect(g).toBeLessThan(4);
    const bunched = makeProblem([{ az: 10, el: 60 }, { az: 30, el: 65 }, { az: 20, el: 50 }, { az: 50, el: 58 }, { az: 0, el: 70 }], 0, 1).sats;
    expect(dopFromQ(invert(normalMatrix(analyticJacobian(bunched, TRUTH)))).gdop).toBeGreaterThan(10);
  });

  test("satellites all at one elevation: height and clock are lost, the horizontal position is not", () => {
    // Rows (−c sin a, −c cos a, −s, 1) for four azimuths 90° apart: Σ sin² = Σ cos² = 2, so HDOP² = 2/(2c²).
    for (const first of [45, 40, 13]) {
      const { sats } = makeProblem([0, 90, 180, 270].map((a) => ({ az: a + first, el: 30 })), 0, 1);
      for (const eng of [analyticEngine, jaxEng]) {
        const d = dopFromQ(eng.cofactor(eng.jacobian(sats, TRUTH)));
        expect(d.hdop).toBeCloseTo(1 / Math.cos(Math.PI / 6), 6);
        expect(d.vdop).toBeGreaterThan(NO_FIX_DOP);
        expect(d.gdop).toBeGreaterThan(NO_FIX_DOP);
      }
    }
  });

  test("two of four satellites in one direction: every DOP is lost", () => {
    const { sats } = makeProblem([{ az: 40, el: 62 }, { az: 40, el: 62 }, { az: 200, el: 55 }, { az: 290, el: 30 }], 0, 1);
    for (const eng of [analyticEngine, jaxEng]) {
      const d = dopFromQ(eng.cofactor(eng.jacobian(sats, TRUTH)));
      for (const v of [d.gdop, d.pdop, d.hdop, d.vdop]) expect(v).toBeGreaterThan(NO_FIX_DOP);
    }
  });
});

describe("Monte-Carlo", () => {
  test("horizontal scatter ≈ σ·HDOP (vmap engine and analytic engine)", () => {
    const sigma = 0.003; // 3 m
    const { sats, rhoClean } = makeProblem(sky6, 0, 1);
    const Q = invert(normalMatrix(analyticJacobian(sats, TRUTH)));
    const hdop = dopFromQ(Q).hdop;
    const N = 400;
    for (const eng of [jaxEng, analyticEngine]) {
      const fixes = eng.monteCarlo(sats, rhoClean, TRUTH, sigma, N, 7);
      expect(fixes.length).toBe(N);
      const { mean, cov } = cov2(fixes.map((p) => [p[0]! - TRUTH[0]!, p[1]! - TRUTH[1]!]));
      const hrms = Math.sqrt(cov[0][0] + cov[1][1]);
      // Var of a sample variance ~ 2σ⁴/N: ±~10% on the RMS at N = 400 is > 3 standard errors
      expect(hrms / (sigma * hdop)).toBeGreaterThan(0.88);
      expect(hrms / (sigma * hdop)).toBeLessThan(1.12);
      expect(Math.hypot(mean[0], mean[1])).toBeLessThan(0.2 * sigma * hdop);
    }
  });
});

describe("ignoring the clock", () => {
  test("solving for position only lands tens of km away and leaves inconsistent residuals", () => {
    const { sats, rho } = makeProblem(sky6, 0, 1);
    const its = solveFix(sats, rho, [0, 0, 0], analyticEngine, 30);
    const p = its[its.length - 1]!;
    const e = err3(p);
    // the 64 km of clock bias goes mostly into the up direction (≈ c·b × a geometry factor)
    expect(e).toBeGreaterThan(20);
    expect(e).toBeLessThan(2000);
    const res = modelRanges(sats, p).map((r, i) => rho[i]! - r);
    expect(Math.max(...res.map(Math.abs))).toBeGreaterThan(1); // km-level residuals: the model does not fit
    // with the clock, residuals vanish
    const good = solveFix(sats, rho, [0, 0, 0, 0]);
    const g = good[good.length - 1]!;
    expect(Math.max(...modelRanges(sats, g).map((r, i) => Math.abs(rho[i]! - r)))).toBeLessThan(1e-9);
  });
});

describe("flatland", () => {
  test("circles meet only at the right bias", () => {
    const rx: [number, number] = [10, -5];
    const tx: [number, number][] = [[-60, 40], [70, 30], [0, -70]];
    const cb = 12;
    const meas = tx.map((t) => Math.hypot(t[0] - rx[0], t[1] - rx[1]) + cb);
    const right = flatFit(tx, meas.map((m) => m - cb));
    expect(right.rms).toBeLessThan(1e-6);
    expect(Math.hypot(right.x - rx[0], right.y - rx[1])).toBeLessThan(1e-4);
    expect(flatFit(tx, meas.map((m) => m - cb + 8)).rms).toBeGreaterThan(1);
  });

  test("at the right bias the best point is the receiver, wherever the transmitters are dragged", () => {
    const rx: [number, number] = [18, -12];
    const layouts: [number, number][][] = [
      [[-140, 80], [-120, 0], [-140, -80]], // all on one side: from the centroid alone the search ran off to 282 km
      [[-110, 88], [0, 88], [125, 88]], // on one line: a mirror-image point fits as well
      [[-115.3, -9.9], [-80.7, -9.3], [144, 3.8]], // nearly on one line: it fits almost as well
    ];
    for (const tx of layouts) {
      const fit = flatFit(tx, tx.map((t) => Math.hypot(t[0] - rx[0], t[1] - rx[1])));
      expect(fit.rms).toBeLessThan(1e-3);
      expect(Math.hypot(fit.x - rx[0], fit.y - rx[1])).toBeLessThan(0.1);
    }
  });
});
