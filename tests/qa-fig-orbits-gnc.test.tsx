/**
 * Regression tests from the editor's pass over the proofreader's report on the orbits and guidance figures.
 * Each test names the symptom it guards against.
 */
import { describe, expect, test } from "bun:test";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { keplerE } from "../src/widgets/lib";
import { newtonSteps } from "../src/widgets/orbits/kepler-anomalies";

const render = (component: (props: any) => any, props: Record<string, unknown> = {}) => renderToString(createElement(component, props));
/** The text a reader sees: the markup stripped (KaTeX's MathML copy too), with ¦ between text nodes. */
const text = (html: string) =>
  html
    .replace(/<span class="katex-mathml">[\s\S]*?<\/math><\/span>/g, "")
    .replace(/<[^>]+>/g, "¦")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .replace(/¦+/g, "¦");
/** A readout's value as shown, from its label. */
const readout = (t: string, label: string) => t.split(`${label}¦`)[1]?.split("¦")[0];

describe("suicide-burn-lander", () => {
  test("the caption's F_min/W is the Falcon 9's, whichever vehicle is selected", async () => {
    const { default: Lander } = await import("../src/widgets/gnc/suicide-burn-lander");
    // 40% of 845 kN against 25.6 t: 1.35. With the test rocket selected it used to show the test rocket's 1.02.
    // The caption names the mass, because the lesson works the same ratio at 28 t, where it is 1.23.
    for (const vehicle of ["falcon", "hopper"]) {
      const t = text(render(Lander, { vehicle })).replaceAll("\u00a0", " "); // "25.6 t" is held on one line
      expect(t).toContain("W¦=¦1.35¦ at its ¦25.6¦ t dry mass");
      expect(t).not.toContain("1.02");
    }
  });
});

describe("kepler-anomalies", () => {
  test("Newton steps start from the lesson's E₀ = M + e sin M and count until E is within 1e-10", () => {
    for (const e of [0, 0.3, 0.6, 0.9]) {
      for (let i = 0; i < 360; i++) {
        const M = (2 * Math.PI * i) / 360;
        const root = keplerE(M, e);
        const k = newtonSteps(M, e, root);
        // Redo the iteration: after k steps E is within 1e-10 of the root, after k − 1 it was not.
        let E = M + e * Math.sin(M);
        const errs = [Math.abs(E - root)];
        for (let j = 0; j < k; j++) {
          E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
          errs.push(Math.abs(E - root));
        }
        expect(errs[k]!).toBeLessThan(1e-10);
        if (k > 0) expect(errs[k - 1]!).toBeGreaterThanOrEqual(1e-10);
        // The lesson's "three or four steps": never more than four at the figure's default e = 0.6.
        if (e <= 0.6) expect(k).toBeLessThanOrEqual(4);
      }
    }
    // A circle needs none: E = M.
    expect(newtonSteps(1, 0, 1)).toBe(0);
  });
});

describe("lagrange-points", () => {
  test("the Hill estimate is the lesson's (m/3M)^(1/3)", async () => {
    const { default: Lagrange } = await import("../src/widgets/orbits/lagrange-points");
    // Earth–Moon: 61,500 km of 384,400 km is 0.160 (∛(μ/3) gave 0.159). Pluto–Charon: 0.344 (it gave 0.331).
    expect(text(render(Lagrange))).toContain("(Hill estimate)¦0.151 (0.160)");
    expect(text(render(Lagrange, { system: "pc" }))).toContain("(Hill estimate)¦0.298 (0.344)");
  });
});

describe("sun-sync-designer", () => {
  test("a Sun-synchronous orbit drifts 0.0°, never −0.0°, and negative rates have a real minus", async () => {
    const { default: SunSync } = await import("../src/widgets/orbits/sun-sync-designer");
    // What "Make it Sun-synchronous" does: set i to the Sun-sync inclination, rounded to 0.01°.
    // At 400 km that leaves a 90-day drift of −0.0002°, which used to read "−0.0".
    for (const z of [400, 700, 1000]) {
      const iSso = Number(readout(text(render(SunSync, { z })), "Sun-sync inclination here"));
      const drift = readout(text(render(SunSync, { z, i: iSso })), "Node vs Sun after 90 days");
      expect(drift).not.toMatch(/^[−-]0\.0$/);
      expect(drift).toMatch(/^[+−]?0\.[01]$/);
    }
    const t = text(render(SunSync, { i: 50 }));
    expect(t).toContain("¦−4.449¦");
    expect(t).not.toMatch(/(^|¦)-\d/);
  });
});

describe("bang-bang-landing", () => {
  test("a polynomial cost within half a percent of the optimum reads 0%, not −0 or +0", async () => {
    const { default: BangBang } = await import("../src/widgets/gnc/bang-bang-landing");
    // v0 = 20 m/s, t_go = 14 s: the polynomial costs 0.2% less than the optimum (it asks for 102%).
    expect(readout(text(render(BangBang, { v0: 20, tgo: 14 })), "Polynomial extra")).toBe("0");
    // A real cost keeps its plus sign.
    expect(readout(text(render(BangBang)), "Polynomial extra")).toBe("+47");
  });
});

describe("minus signs", () => {
  test("negative angles and perigees print a real minus sign", async () => {
    const { default: Hohmann } = await import("../src/widgets/orbits/hohmann-transfer");
    const { default: Upper } = await import("../src/widgets/gnc/upper-stage-guidance");
    // Lowering from GEO to 200 km: the target starts 23.6° behind.
    expect(text(render(Hohmann, { z1: 35786, z2: 200 }))).toContain("phase angle at burn 1: −23.6°");
    // Open loop at the default 20% loss at 100 s: perigee 654 km inside the Earth.
    const t = text(render(Upper, { closed: false }));
    expect(t).toContain("Outcome¦suborbital (perigee −654 km)");
    expect(t).not.toContain("Orbit achieved");
  });
});
