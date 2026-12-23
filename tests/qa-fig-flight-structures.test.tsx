/**
 * Regression tests from the editor's pass over the proofreader's report on the flight, structures and capstone
 * figures. Each test names the symptom it guards against.
 */
import { describe, expect, test } from "bun:test";
import { createElement } from "react";
import { renderToString } from "react-dom/server";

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
/** A number as shown (true minus, thousands commas) back to a number. */
const num = (s: string) => Number(s.replace("\u2212", "-").replace(/,/g, ""));
/** Every readout value and every slider value, as shown. */
const shownValues = (html: string) => [
  ...[...html.matchAll(/<span class="w-readout-value">([\s\S]*?)<\/span><\/div>/g)].map((m) => text(m[1]!).replace(/¦/g, "")),
  ...[...html.matchAll(/aria-valuetext="([^"]*)"/g)].map((m) => m[1]!),
];

describe("stress-strain-curve", () => {
  test("the state agrees with the stretch kept: elastic keeps nothing, yielded keeps at least the 0.2% offset", async () => {
    const { default: StressStrain } = await import("../src/widgets/structures/stress-strain-curve");
    for (const material of ["alli", "ss-soft", "ss-hard", "ti", "cfrp"]) {
      for (let i = 0; i <= 80; i++) {
        const t = text(render(StressStrain, { material, strain: i / 50 }));
        const state = readout(t, "State")!;
        const kept = readout(t, "Stretch kept if released")!;
        if (state.startsWith("Elastic")) expect(kept).toBe("0.00");
        if (state.startsWith("Starting to yield")) {
          expect(num(kept)).toBeGreaterThan(0);
          expect(num(kept)).toBeLessThan(0.2);
        }
        if (state.startsWith("Yielded")) expect(num(kept)).toBeGreaterThanOrEqual(0.2);
      }
    }
  });

  test("Al–Li at 0.68% keeps 0.01% and says so (it used to say “Elastic: springs back”); it has yielded at σy", async () => {
    const { default: StressStrain } = await import("../src/widgets/structures/stress-strain-curve");
    const before = text(render(StressStrain, { material: "alli", strain: 0.68 }));
    expect(readout(before, "Stretch kept if released")).toBe("0.01");
    expect(readout(before, "State")).toBe("Starting to yield: keeps a little");
    // The 0.2% offset is where σ reaches the yield line: the lesson's definition of σy.
    const at = text(render(StressStrain, { material: "alli", strain: 0.92 }));
    expect(readout(at, "Stretch kept if released")).toBe("0.20");
    expect(readout(at, "State")).toBe("Yielded: stretched for good");
    expect(at).toContain("¦550¦ MPa¦");
    expect(at).toContain("yield 550 MPa");
  });
});

describe("gravity-turn-ascent", () => {
  test("each result is true for its perigee: no “skims the air” for a perigee under the ground or deep in the air", async () => {
    const { default: GravityTurn } = await import("../src/widgets/flight/gravity-turn-ascent");
    // 16 t with a 0.8° kick ends the burn at 195 km and 7.73 km/s with its perigee 12 km under the ground.
    const t = text(render(GravityTurn, { payload: 16, kick: 0.8 }));
    expect(readout(t, "Perigee")).toBe("\u221212");
    expect(readout(t, "Result")).toBe("suborbital");
    for (let payload = 2; payload <= 18; payload += 2) {
      for (let k = 0; k <= 50; k++) {
        const t = text(render(GravityTurn, { payload, kick: k / 10 }));
        const result = readout(t, "Result")!;
        const shown = readout(t, "Perigee")!;
        const perigee = shown === "underground" ? -Infinity : num(shown);
        if (result === "orbit") expect(perigee).toBeGreaterThanOrEqual(100);
        if (result === "skims the air") {
          expect(perigee).toBeGreaterThanOrEqual(80);
          expect(perigee).toBeLessThanOrEqual(100);
        }
        if (result === "suborbital") expect(perigee).toBeLessThanOrEqual(80);
      }
    }
  });

  test("no readout shows a negative zero (10 t with a 2.5° kick reached cutoff at a path angle of “−0°”)", async () => {
    const { default: GravityTurn } = await import("../src/widgets/flight/gravity-turn-ascent");
    for (const [payload, kick] of [[10, 2.5], [2, 3], [5, 2.8], [7, 2.7], [12, 2.4], [17, 2.1]] as const) {
      const html = render(GravityTurn, { payload, kick });
      expect(readout(text(html), "Path angle at cutoff")).toBe("0");
      for (const v of shownValues(html)) expect(v).not.toMatch(/[−-]0(?![.\d])/);
    }
  });
});

describe("bending-modes", () => {
  test("the figure does not promise slow motion, which is false once mode 1 is below the 0.5 Hz it is shown at", async () => {
    const { default: BendingModes } = await import("../src/widgets/structures/bending-modes");
    const t = text(render(BendingModes, { length: 120 }));
    const f1 = Number(t.match(/Mode 1\s+·\s+([\d.]+) Hz/)![1]);
    expect(f1).toBeLessThan(0.5);
    expect(render(BendingModes, { length: 120 })).not.toContain("slow motion");
  });
});

describe("thousands separators", () => {
  test("readouts and sliders group numbers of four digits or more, as the lessons do", async () => {
    const cases: [string, Record<string, unknown>][] = [
      ["structures/tank-sizing", {}],
      ["structures/tank-sizing", { pressure: 1, volume: 1200 }],
      ["structures/material-chart", { temp: "cryo", material: "ti" }],
      ["structures/stress-strain-curve", { material: "ss-hard", strain: 1.2 }],
      ["capstone/tanker-campaign", {}],
      ["capstone/tanker-campaign", { target: 1600, perTanker: 30, boil: 0, cadence: 30 }],
      ["capstone/falcon9-dv-workbook", {}],
      ["capstone/starship-payload-sensitivity", {}],
      ["capstone/vehicle-workbook", { payload: 150 }],
      ["flight/terminal-fall", { beta: 10000, speed: 2000 }],
      ["flight/ballistic-entry", { beta: 1200 }],
    ];
    for (const [name, props] of cases) {
      const { default: Fig } = await import(`../src/widgets/${name}`);
      const html = render(Fig, props);
      for (const v of shownValues(html)) expect(`${name}: ${v}`).not.toMatch(/\d{4}/);
    }
    const { default: Workbook } = await import("../src/widgets/capstone/vehicle-workbook");
    expect(text(render(Workbook, { payload: 150 }))).toMatch(/stage 1 · \d{1,3},\d{3} t prop/);
  });
});

describe("cp-cg-stability", () => {
  test("a margin that rounds to zero reads 0.00, not −0.00", async () => {
    const { default: CpCg } = await import("../src/widgets/flight/cp-cg-stability");
    // The center of pressure is 0.0006 cal ahead of the center of gravity here.
    expect(readout(text(render(CpCg, { cg: 11.65, span: 1.4 })), "Static margin")).toBe("0.00");
  });
});

describe("beam-diagrams", () => {
  test("the peak moment of a point load between two supports is a(1 − a), at the load, for every slider position", async () => {
    const { beamCurves, peak } = await import("../src/widgets/structures/_struct1-beam");
    for (let i = 3; i <= 97; i++) {
      const a = i / 100;
      const { M, x } = beamCurves("simple", "point", a);
      expect(peak(M, x).v).toBeCloseTo(a * (1 - a), 10);
      expect(peak(M, x).x).toBeCloseTo(a, 10);
    }
  });
});

describe("terminal-fall", () => {
  test("the speed at the ground is right for a parachute and for a warhead (the steps were too long at both ends)", async () => {
    const { default: Fall } = await import("../src/widgets/flight/terminal-fall");
    const { stdAir } = await import("../src/widgets/flight/_atmo");
    for (const beta of [3, 30, 300, 2700, 5500, 10000]) {
      let h = 60_000;
      let v = 1200;
      while (h > 0) {
        v += (9.80665 - (stdAir(h).rho * v * v) / (2 * beta)) * 0.01;
        h -= v * 0.01;
      }
      const shown = num(readout(text(render(Fall, { beta, speed: 1200 })), "Speed at the ground")!);
      expect(Math.abs(shown / v - 1)).toBeLessThan(0.006);
    }
  });
});

describe("vehicle-workbook", () => {
  test("the payload capacity uses up the required Δv exactly, even when a stage is close to its limit", async () => {
    const { DEFAULT_DESIGN, designVehicle } = await import("../src/widgets/capstone/_cap2-vehicle");
    const nearLimit = { ...DEFAULT_DESIGN, prop: "hydrolox", isp1: 385, isp2: 450, mat: "steel", pTank: 10, split: 0.2 } as const;
    for (const d of [DEFAULT_DESIGN, nearLimit]) {
      const { s1, s2, capacity } = designVehicle(d);
      const empty2 = capacity + s2.ms;
      const empty1 = empty2 + s2.mp + s1.ms;
      const dv = s2.ve * Math.log((empty2 + s2.mp) / empty2) + s1.ve * Math.log((empty1 + s1.mp) / empty1);
      expect(dv).toBeCloseTo(d.dvReq * 1000, 3);
    }
  });

  // The requirement the capstone lesson gives the reader. The workbook opens on the reference hardware set to it.
  const JOB = { payload: 25, dvReq: 9.75, margin: 0.1 };
  const PROPS = { payload: 25, dv: 9.75, margin: 10 };

  test("the lesson passes the requirement that these tests check", async () => {
    const lesson = await Bun.file(new URL("../content/14-capstone/06-capstone-design.md", import.meta.url)).text();
    expect(lesson).toContain('::widget{name="vehicle-workbook" payload=25 dv=9.75 margin=10}');
  });

  test("the hardware the reader is handed does the reference job and fails the reader's, so no step ticks untouched", async () => {
    const { DEFAULT_DESIGN, designVehicle, judge } = await import("../src/widgets/capstone/_cap2-vehicle");
    const easy = designVehicle(DEFAULT_DESIGN);
    expect(easy.tw1).toBeCloseTo(1.45, 2);
    expect(easy.muC).toBeGreaterThan(0.5);

    const start = { ...DEFAULT_DESIGN, ...JOB };
    const r = designVehicle(start);
    expect(r.closes).toBe(true);
    expect(r.tw1).toBeCloseTo(0.45, 2);
    expect(r.tw2).toBeCloseTo(0.47, 2);
    expect(r.muC).toBeCloseTo(0.2, 2);
    expect(r.fineness).toBeCloseTo(36, 0);
    expect(judge(start, JOB)).toEqual({ meets: true, closes: false, stagesClose: false, liftoffOk: false, designCloses: false, steers: false });

    const { default: Workbook } = await import("../src/widgets/capstone/vehicle-workbook");
    const t = text(render(Workbook, PROPS));
    expect(t).toContain("Design does not close yet");
    expect(t).toContain("that hardware isn't up to the job".replace("'", "&#x27;"));
    expect(t).not.toContain("every required check passes");
  });

  test("quite different vehicles meet the requirement", async () => {
    const { DEFAULT_DESIGN, designVehicle, judge } = await import("../src/widgets/capstone/_cap2-vehicle");
    const start = { ...DEFAULT_DESIGN, ...JOB };
    const designs = {
      "kerosene, nine large engines": { ...start, split: 0.38, f1: 1900, n1: 9, n2: 2, diam: 5.2 },
      "kerosene, twenty of the engines handed over": { ...start, split: 0.38, n1: 20, n2: 2, diam: 5.2 },
      "methane, the lesson's worked answer": { ...start, prop: "methalox", isp1: 320, isp2: 365, split: 0.36, f1: 2000, n1: 7, f2: 1600, n2: 1, diam: 6 },
      "methane in stainless steel": { ...start, prop: "methalox", isp1: 320, isp2: 365, split: 0.36, mat: "steel", f1: 2300, n1: 7, f2: 1300, n2: 1, diam: 6 },
      "hydrogen, four engines": { ...start, prop: "hydrolox", isp1: 385, isp2: 450, split: 0.4, f1: 1900, n1: 4, f2: 1000, n2: 1, diam: 7 },
    } as const;
    for (const [name, d] of Object.entries(designs)) {
      expect({ name, ...judge(d, JOB) }).toEqual({ name, meets: true, closes: true, stagesClose: true, liftoffOk: true, designCloses: true, steers: true });
    }
    // The numbers printed in the model answer to the design review.
    const r = designVehicle(designs["methane, the lesson's worked answer"]);
    expect(Math.round(r.gross)).toBe(972);
    expect([Math.round(r.s1.mp), Math.round(r.s2.mp), Math.round(r.s1.ms)]).toEqual([688, 205, 43]);
    expect(r.s2.ms).toBeCloseTo(10.4, 1);
    expect([r.tw1.toFixed(2), r.tw2.toFixed(2), r.muC.toFixed(1), r.length.toFixed(0)]).toEqual(["1.47", "0.68", "1.2", "70"]);
  });

  test("more engines alone lift it, but it stays too slender to steer and its stages aren't the reader's own", async () => {
    const { DEFAULT_DESIGN, judge } = await import("../src/widgets/capstone/_cap2-vehicle");
    const v = judge({ ...DEFAULT_DESIGN, ...JOB, n1: 20, n2: 2 }, JOB);
    expect(v).toEqual({ meets: true, closes: true, stagesClose: false, liftoffOk: true, designCloses: true, steers: false });
  });

  test("lowering the requirement earns nothing", async () => {
    const { DEFAULT_DESIGN, judge } = await import("../src/widgets/capstone/_cap2-vehicle");
    const good = { ...DEFAULT_DESIGN, ...JOB, split: 0.38, f1: 1900, n1: 9, n2: 2, diam: 5.2 };
    for (const easier of [{ payload: 10 }, { dvReq: 9.7 }, { margin: 0.095 }]) {
      expect(judge({ ...good, ...easier }, JOB)).toEqual({ meets: false, closes: true, stagesClose: false, liftoffOk: false, designCloses: false, steers: false });
    }
    // A slider that can't land on exactly 25 t still counts when it shows 25.
    expect(judge({ ...good, payload: 24.93 }, JOB).designCloses).toBe(true);
    expect(judge({ ...good, payload: 27, margin: 0.12 }, JOB).meets).toBe(true);
  });
});
