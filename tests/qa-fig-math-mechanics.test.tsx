/**
 * Regression tests from the editor's pass over the proofreader's report on the math, mechanics and preflight figures.
 * Each test names the symptom it guards against.
 */
import { describe, expect, test } from "bun:test";
import { createElement } from "react";
import { renderToString } from "react-dom/server";

const render = (component: (props: any) => any, props: Record<string, unknown> = {}) => renderToString(createElement(component, props));
/** The text a reader sees: the markup stripped, with ¦ between text nodes. */
const text = (html: string) => html.replace(/<[^>]+>/g, "¦").replace(/¦+/g, "¦");

describe("free-body-rocket", () => {
  test("says 'no liftoff' only on the pad, and there the rocket sits still with the crew at 1 g", async () => {
    const { default: FreeBody } = await import("../src/widgets/mechanics/free-body-rocket");
    // Throttled to 60% on the pad: thrust 4,564 kN against a weight of 5,384 kN.
    const pad = text(render(FreeBody, { throttle: 60 }));
    expect(pad).toContain("¦thrust &lt; weight:¦no liftoff¦");
    expect(pad).toContain("Along the path¦0¦");
    expect(pad).toContain("Crew feel¦1¦");
    // Thrust above weight (T/W 1.02) but drag makes the net force negative: it used to say "thrust < weight: no liftoff".
    const draggy = text(render(FreeBody, { throttle: 72, drag: 100 }));
    expect(draggy).toContain("Thrust ÷ weight¦1.02¦");
    expect(draggy).toContain("¦thrust − drag &lt; weight:¦slowing down¦");
    expect(draggy).not.toContain("no liftoff");
    // Half the propellant gone, so the rocket is flying: it slows down rather than failing to lift off.
    const flying = text(render(FreeBody, { throttle: 40, burned: 50 }));
    expect(flying).toContain("¦thrust &lt; weight:¦slowing down¦");
    expect(flying).not.toContain("no liftoff");
    // The default liftoff state shows neither.
    const liftoff = text(render(FreeBody));
    expect(liftoff).not.toContain("no liftoff");
    expect(liftoff).not.toContain("slowing down");
    expect(liftoff).toContain("Crew feel¦1.41¦");
  });
});

describe("taylor-approximation", () => {
  const legend = (html: string) => text(html).match(/exact [^¦]+¦([^¦]+)¦/)?.[1];
  const band = (html: string) => text(html).match(/Within 1% for x from¦([^¦]+)¦/)?.[1];

  test("names each approximation by what it is: sin x about 0 has no x² term, cos x about 0 no x³ term", async () => {
    const { default: Taylor } = await import("../src/widgets/math/taylor-approximation");
    // It used to call the 2nd order of sin x a parabola, though it is the same straight line as the 1st.
    expect(legend(render(Taylor, { fn: "sin", order: 1 }))).toBe("tangent line (1st order)");
    expect(legend(render(Taylor, { fn: "sin", order: 2 }))).toBe("2nd order: still the tangent line");
    expect(legend(render(Taylor, { fn: "sin", order: 3 }))).toBe("cubic (3rd order)");
    expect(legend(render(Taylor, { fn: "cos", order: 2 }))).toBe("parabola (2nd order)");
    expect(legend(render(Taylor, { fn: "cos", order: 3 }))).toBe("3rd order: still the parabola");
    expect(legend(render(Taylor, { fn: "exp", order: 2 }))).toBe("parabola (2nd order)");
    expect(legend(render(Taylor, { fn: "inv2", order: 3 }))).toBe("cubic (3rd order)");
  });

  test("the 1% band stays put when the new term is zero, as the caption says, and widens otherwise", async () => {
    const { default: Taylor } = await import("../src/widgets/math/taylor-approximation");
    const b = (fn: string, order: number) => band(render(Taylor, { fn, order }));
    expect(b("sin", 2)).toBe(b("sin", 1));
    expect(b("cos", 3)).toBe(b("cos", 2));
    expect(b("sin", 3)).not.toBe(b("sin", 2));
    expect(b("cos", 2)).not.toBe(b("cos", 1));
    expect(text(render(Taylor))).toContain("usually widens, but not when the new term is zero");
  });
});

describe("eigenvector-finder", () => {
  test("a shear has one eigen-direction: the ones beside it are turned by less than a degree, and are not eigenvectors", async () => {
    const { default: Finder } = await import("../src/widgets/math/eigenvector-finder");
    const at = (angle: number) => text(render(Finder, { matrix: "shear", angle }));
    // It used to call 5° an eigenvector with λ = 1.09.
    expect(at(5)).toContain("not this direction");
    expect(at(174)).toContain("not this direction");
    expect(at(0)).toContain("Av = 1.00 v: an eigenvector");
    expect(at(180)).toContain("Av = 1.00 v: an eigenvector");
  });
});

describe("integrator-orbit-drift", () => {
  test("a run thrown past r = 12 while still bound is 'flung out', not 'escaped'", async () => {
    const { default: Drift } = await import("../src/widgets/math/integrator-orbit-drift");
    const rows = (props: Record<string, unknown>) => {
      const m = text(render(Drift, props)).match(/Euler: worst energy error¦([^¦]+)¦.*?RK4¦([^¦]+)¦.*?Leapfrog¦([^¦]+)¦/);
      return { euler: m?.[1], rk4: m?.[2], leapfrog: m?.[3] };
    };
    // 10 steps per orbit at e = 0.4: leapfrog passes r = 12 with ε = −0.0045, still bound. It used to read "escaped".
    expect(rows({ steps: 10, orbits: 30, ecc: 0.4 }).leapfrog).toBe("flung out");
    // 20 steps per orbit: Euler spirals out past r = 12 with ε ≈ −0.058.
    expect(rows({ steps: 20, orbits: 8, ecc: 0 }).euler).toBe("flung out");
    // 8 steps per orbit: Euler gains energy until it is unbound before it gets that far.
    expect(rows({ steps: 8, orbits: 30, ecc: 0 }).euler).toBe("escaped");
    // The defaults still show numbers.
    expect(rows({})).toEqual({ euler: "71%", rk4: "1.8 × 10⁻⁵", leapfrog: "3.0 × 10⁻⁵" });
  });
});

describe("pendulum-linearization", () => {
  test("the undamped hanging pendulum's eigenvalues are marked marginal, not unstable", async () => {
    const { default: Pendulum } = await import("../src/widgets/math/pendulum-linearization");
    const tone = (c: number) => render(Pendulum, { c }).match(/data-tone="(\w+)"><span class="w-readout-label">Eigenvalues/)?.[1];
    expect(tone(0)).toBe("warn");
    expect(tone(0.15)).toBe("good");
  });
});

describe("oscillator-resonance", () => {
  test("the free decay stays inside its envelope and touches it", async () => {
    const { freeDecay } = await import("../src/widgets/mechanics/oscillator-resonance");
    // The envelope used to be e^(−ζωt), without the 1/√(1 − ζ²): the curve crossed it, by 5% at ζ = 0.3 and 40% at ζ = 0.7.
    for (const zeta of [0.02, 0.1, 0.3, 0.7, 0.95]) {
      const { x, env } = freeDecay(zeta);
      expect(x(0)).toBeCloseTo(1, 12);
      let closest = 0;
      for (let i = 0; i <= 8000; i++) closest = Math.max(closest, Math.abs(x(i / 4000)) / env(i / 4000));
      expect(closest).toBeLessThan(1 + 1e-9);
      expect(closest).toBeGreaterThan(0.9999);
    }
  });
});

describe("rocket-anatomy data", () => {
  test("the engines' propellant flow agrees with 7,607 kN at 282 s and with the lessons' 2.8 t/s", async () => {
    const { PARTS, VEHICLE } = await import("../src/widgets/preflight/_anatomy-data");
    const flow = VEHICLE.liftoffThrust / (282 * 9.80665); // t/s
    expect(flow).toBeCloseTo(2.75, 2);
    const engines = PARTS.find((p) => p.id === "engines")!;
    expect(engines.facts).toContain(`About ${flow.toFixed(1)} t of propellant burned every second`);
    expect(flow.toFixed(1)).toBe("2.8");
  });
});
