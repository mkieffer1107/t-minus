/**
 * The circuit-lab solver against analytic results, plus a smoke test of every
 * preset in src/widgets/electronics/circuits/.
 */
import { describe, expect, test } from "bun:test";
import { readdirSync } from "node:fs";
import { join, resolve } from "node:path";
import { Simulation } from "../src/widgets/electronics/sim/circuit";
import { VT } from "../src/widgets/electronics/sim/engine";
import type { CircuitSpec, PartSpec, WireSpec } from "../src/widgets/electronics/sim/types";
import { formatValue, parseEng } from "../src/widgets/electronics/sim/units";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import CircuitLab from "../src/widgets/electronics/circuit-lab";
import { ScopeBuffer, statSpan } from "../src/widgets/electronics/_scope";
import mosfetPwm from "../src/widgets/electronics/circuits/mosfet-pwm";
import rlKick from "../src/widgets/electronics/circuits/rl-kick";

const spec = (components: PartSpec[], wires: WireSpec[] = [], extra: Partial<CircuitSpec> = {}): CircuitSpec => ({
  title: "test",
  components,
  wires,
  ...extra,
});

const rel = (a: number, b: number) => Math.abs(a - b) / Math.max(Math.abs(b), 1e-15);

/** Every number the simulation exposes is finite. */
function allFinite(sim: Simulation): boolean {
  for (const v of sim.engine.x) if (!Number.isFinite(v)) return false;
  for (const p of sim.parts) {
    const m = sim.part(p.spec.id);
    if (![m.v, m.i, m.p, ...m.terms].every(Number.isFinite)) return false;
  }
  for (const c of sim.segmentCurrents()) if (!Number.isFinite(c)) return false;
  return Number.isFinite(sim.time);
}

/**
 * A source (battery, vertical, + at top) at x=1 between y=4 and y=2, ground at the bottom,
 * a top rail at y=2 and a bottom rail at y=4. Parts are placed by the caller.
 */
function divider(r1: number, r2: number, load?: number) {
  const comps: PartSpec[] = [
    { id: "B1", type: "battery", x: 1, y: 6, rot: 270, value: 10 },
    { id: "R1", type: "resistor", x: 3, y: 2, rot: 90, value: r1 },
    { id: "R2", type: "resistor", x: 3, y: 4, rot: 90, value: r2 },
    { id: "G", type: "ground", x: 1, y: 6 },
  ];
  const wires: WireSpec[] = [
    [1, 4, 1, 2],
    [1, 2, 3, 2],
    [3, 6, 1, 6],
  ];
  if (load !== undefined) {
    comps.push({ id: "RL", type: "resistor", x: 5, y: 4, rot: 90, value: load });
    wires.push([3, 4, 5, 4], [5, 6, 3, 6]);
  }
  return new Simulation(spec(comps, wires, { startDC: true }));
}

describe("units", () => {
  test("format and parse engineering values", () => {
    expect(formatValue(4700, "Ω")).toBe("4.7 kΩ");
    expect(formatValue(100e-9, "F")).toBe("100 nF");
    expect(parseEng("4.7k")).toBeCloseTo(4700);
    expect(parseEng("4k7")).toBeCloseTo(4700);
    expect(parseEng("100n")).toBeCloseTo(100e-9);
    expect(parseEng("100 nF")).toBeCloseTo(100e-9);
    expect(parseEng("2.2 µH")).toBeCloseTo(2.2e-6);
    expect(parseEng("1M")).toBeCloseTo(1e6);
    expect(parseEng("1meg")).toBeCloseTo(1e6);
    expect(parseEng("3 mA")).toBeCloseTo(3e-3);
    expect(parseEng("10 F")).toBeCloseTo(10);
    expect(parseEng("5 V")).toBeCloseTo(5);
    expect(parseEng("abc")).toBeUndefined();
  });
});

describe("linear DC", () => {
  test("voltage divider", () => {
    const sim = divider(1000, 3000);
    expect(sim.pointV(3, 4)).toBeCloseTo(7.5, 5);
    expect(sim.part("R1").i).toBeCloseTo(10 / 4000, 8);
    expect(sim.part("B1").v).toBeCloseTo(10, 6);
    expect(sim.part("B1").i).toBeCloseTo(10 / 4000, 8);
    expect(sim.part("B1").p).toBeCloseTo(-10 * (10 / 4000), 6);
    expect(sim.part("R2").p).toBeCloseTo(7.5 * 7.5 / 3000, 6);
  });

  test("Thévenin loading of a divider", () => {
    const sim = divider(10e3, 10e3, 10e3);
    // V_th = 5 V, R_th = 5 kΩ → 5 · 10/15
    expect(sim.pointV(3, 4)).toBeCloseTo((5 * 10) / 15, 5);
  });

  test("current source into a resistor", () => {
    const sim = new Simulation(
      spec(
        [
          { id: "I1", type: "isource", x: 1, y: 4, rot: 270, value: 2e-3 },
          { id: "R1", type: "resistor", x: 3, y: 2, rot: 90, value: 1000 },
          { id: "G", type: "ground", x: 1, y: 4 },
        ],
        [
          [1, 2, 3, 2],
          [3, 4, 1, 4],
        ],
      ),
    );
    expect(sim.pointV(3, 2)).toBeCloseTo(2, 5);
  });

  test("wire currents follow the part currents", () => {
    const sim = divider(1000, 1000);
    const segs = sim.segmentCurrents();
    // The top wire from the battery's + (1,2) to R1 (3,2) carries the full 5 mA.
    const top = sim.segments.findIndex((s) => s.y1 === 2 && s.y2 === 2);
    expect(Math.abs(segs[top]!)).toBeCloseTo(5e-3, 8);
    expect(segs[top]!).toBeGreaterThan(0); // from (1,2) towards (3,2)
  });
});

describe("transients", () => {
  /** Step source → R → C to ground. */
  function rc(r: number, c: number) {
    return new Simulation(
      spec(
        [
          { id: "V1", type: "step", x: 1, y: 4, rot: 270, value: 5, low: 0, delay: 0 },
          { id: "R1", type: "resistor", x: 1, y: 2, value: r },
          { id: "C1", type: "capacitor", x: 3, y: 2, rot: 90, value: c },
          { id: "G", type: "ground", x: 1, y: 4 },
        ],
        [[3, 4, 1, 4]],
      ),
    );
  }

  test("RC time constant", () => {
    const sim = rc(1000, 1e-6);
    const tau = 1e-3;
    sim.run(1000, tau / 1000);
    expect(sim.time).toBeCloseTo(tau, 9);
    expect(rel(sim.part("C1").v, 5 * (1 - Math.exp(-1)))).toBeLessThan(2e-3);
    sim.run(4000, tau / 1000);
    expect(rel(sim.part("C1").v, 5 * (1 - Math.exp(-5)))).toBeLessThan(1e-3);
  });

  test("RL time constant", () => {
    const sim = new Simulation(
      spec(
        [
          { id: "V1", type: "battery", x: 1, y: 4, rot: 270, value: 10 },
          { id: "R1", type: "resistor", x: 1, y: 2, value: 100 },
          { id: "L1", type: "inductor", x: 3, y: 2, rot: 90, value: 10e-3 },
          { id: "G", type: "ground", x: 1, y: 4 },
        ],
        [[3, 4, 1, 4]],
      ),
    );
    const tau = 10e-3 / 100;
    expect(Math.abs(sim.part("L1").i)).toBeLessThan(1e-6); // current cannot jump
    sim.run(1000, tau / 1000);
    expect(rel(sim.part("L1").i, 0.1 * (1 - Math.exp(-1)))).toBeLessThan(2e-3);
  });

  test("series RLC rings at the damped frequency and decays at R/2L", () => {
    const R = 10;
    const L = 1e-3;
    const C = 1e-6;
    const sim = new Simulation(
      spec(
        [
          { id: "V1", type: "step", x: 1, y: 4, rot: 270, value: 1, low: 0 },
          { id: "R1", type: "resistor", x: 1, y: 2, value: R },
          { id: "L1", type: "inductor", x: 3, y: 2, value: L },
          { id: "C1", type: "capacitor", x: 5, y: 2, rot: 90, value: C },
          { id: "G", type: "ground", x: 1, y: 4 },
        ],
        [[5, 4, 1, 4]],
      ),
    );
    const alpha = R / (2 * L);
    const w0 = 1 / Math.sqrt(L * C);
    const wd = Math.sqrt(w0 * w0 - alpha * alpha);
    const dt = 2e-7;
    // Record peaks of v_C − 1 (the step's final value).
    const peaks: { t: number; v: number }[] = [];
    let prev2 = 0;
    let prev1 = 0;
    let tPrev = 0;
    sim.run(5000, dt, (s) => {
      const v = s.part("C1").v - 1;
      if (prev1 > prev2 && prev1 > v && prev1 > 0) peaks.push({ t: tPrev, v: prev1 });
      prev2 = prev1;
      prev1 = v;
      tPrev = s.time;
    });
    expect(peaks.length).toBeGreaterThanOrEqual(3);
    const T = peaks[2]!.t - peaks[1]!.t;
    expect(rel(T, (2 * Math.PI) / wd)).toBeLessThan(0.01);
    const ratio = peaks[2]!.v / peaks[1]!.v;
    expect(rel(Math.log(ratio), -alpha * T)).toBeLessThan(0.03);
  });

  test("square wave PWM average is exact", () => {
    const sim = new Simulation(
      spec(
        [
          { id: "V1", type: "square", x: 1, y: 4, rot: 270, value: 5, low: 0, frequency: 1000, duty: 0.3 },
          { id: "R1", type: "resistor", x: 1, y: 2, value: 1000 },
          { id: "C1", type: "capacitor", x: 3, y: 2, rot: 90, value: 100e-6 },
          { id: "G", type: "ground", x: 1, y: 4 },
        ],
        [[3, 4, 1, 4]],
      ),
    );
    sim.run(100000, 7e-6); // 0.7 s = 7 τ; dt does not divide the period
    expect(sim.part("C1").v).toBeGreaterThan(1.45);
    expect(sim.part("C1").v).toBeLessThan(1.55);
  });

  test("a transistor driven by PWM is on for exactly its share of the time, however few steps a cycle has", () => {
    const average = (frequency: number) => {
      const c = { ...mosfetPwm, components: mosfetPwm.components.map((p) => (p.id === "V1" ? { ...p, frequency, duty: 0.25 } : p)) };
      const sim = new Simulation(c);
      sim.run(7500, 2e-6); // 15 time constants of the motor
      let sum = 0;
      sim.run(5000, 2e-6, (s) => (sum += s.part("L1").i)); // whole cycles, 10 ms of them
      return sum / 5000;
    };
    expect(rel(average(20e3), average(1e3))).toBeLessThan(2e-3); // 25 steps a cycle against 500
  });

  test("a coil: no voltage while its current is steady, and the whole kick in the first instant after it is cut off", () => {
    const on = new Simulation(rlKick);
    expect(rel(on.part("L1").i, 0.12)).toBeLessThan(1e-4); // the preset opens with the current its caption gives
    expect(Math.abs(on.part("L1").v)).toBeLessThan(1e-9);
    expect(Math.abs(on.part("L1").p)).toBeLessThan(1e-9);
    const cut = { ...rlKick, components: rlKick.components.map((p) => (p.id === "S1" ? { ...p, closed: false } : p)) };
    const off = new Simulation(cut, on.memory());
    expect(rel(off.pointV(5, 5), 0.12 * 10e3)).toBeLessThan(1e-3);
    // As the lab does it: the first instant goes to the buffer too, so the peak holds what is gone a time step later.
    const b = new ScopeBuffer();
    b.push(on.time, { v: on.pointV(5, 5) }, 0);
    b.push(off.time, { v: off.pointV(5, 5) }, Number.POSITIVE_INFINITY);
    off.run(100, 2e-6, (s) => b.push(s.time, { v: s.pointV(5, 5) }, 25e-6));
    expect(rel(b.stat("v", 0, "peak"), 0.12 * 10e3)).toBeLessThan(1e-3);
    expect(off.pointV(5, 5)).toBeLessThan(12);
  });
});

describe("nonlinear devices", () => {
  /** 5 V → R → device(a→b) → ground. */
  function series(r: number, dev: PartSpec) {
    return new Simulation(
      spec(
        [
          { id: "B1", type: "battery", x: 1, y: 4, rot: 270, value: 5 },
          { id: "R1", type: "resistor", x: 1, y: 2, value: r },
          { ...dev, x: 3, y: 2, rot: 90 },
          { id: "G", type: "ground", x: 1, y: 4 },
        ],
        [[3, 4, 1, 4]],
        { startDC: true },
      ),
    );
  }

  test("diode drop obeys the Shockley equation", () => {
    const sim = series(1000, { id: "D1", type: "diode", x: 0, y: 0 });
    const vd = sim.part("D1").v;
    const id = sim.part("D1").i;
    expect(vd).toBeGreaterThan(0.6);
    expect(vd).toBeLessThan(0.75);
    expect(id).toBeCloseTo((5 - vd) / 1000, 7);
    expect(rel(id, 1e-14 * (Math.exp(vd / VT) - 1))).toBeLessThan(1e-3);
  });

  test("reverse diode blocks", () => {
    const sim = series(1000, { id: "D1", type: "diode", x: 0, y: 0, rot: 270 });
    // rotated part: placed with rot 90 by `series`, so flip the battery instead
    expect(Number.isFinite(sim.part("D1").i)).toBe(true);
    const rev = new Simulation(
      spec(
        [
          { id: "B1", type: "battery", x: 1, y: 2, rot: 90, value: 5 },
          { id: "R1", type: "resistor", x: 1, y: 2, value: 1000 },
          { id: "D1", type: "diode", x: 3, y: 2, rot: 90 },
          { id: "G", type: "ground", x: 1, y: 4 },
        ],
        [[3, 4, 1, 4]],
        { startDC: true },
      ),
    );
    expect(Math.abs(rev.part("D1").i)).toBeLessThan(1e-9);
    expect(rev.part("D1").v).toBeCloseTo(-5, 4);
  });

  test("LED current with a series resistor", () => {
    const sim = series(220, { id: "D1", type: "led", x: 0, y: 0, color: "red" });
    const v = sim.part("D1").v;
    const i = sim.part("D1").i;
    expect(v).toBeGreaterThan(1.8);
    expect(v).toBeLessThan(2.0);
    expect(i).toBeCloseTo((5 - v) / 220, 7);
    expect(i).toBeGreaterThan(0.013);
    expect(i).toBeLessThan(0.015);
  });

  test("Zener regulates in reverse breakdown", () => {
    // Zener with cathode up: a = anode at the bottom.
    const sim = new Simulation(
      spec(
        [
          { id: "B1", type: "battery", x: 1, y: 4, rot: 270, value: 12 },
          { id: "R1", type: "resistor", x: 1, y: 2, value: 1000 },
          { id: "Z1", type: "zener", x: 3, y: 4, rot: 270, value: 5.1 },
          { id: "G", type: "ground", x: 1, y: 4 },
        ],
        [[3, 4, 1, 4]],
        { startDC: true },
      ),
    );
    expect(sim.pointV(3, 2)).toBeGreaterThan(4.9);
    expect(sim.pointV(3, 2)).toBeLessThan(5.4);
  });

  /** NPN common emitter: base via RB from 5 V, collector via RC from 5 V. */
  function npn(rb: number, rc: number, type: "npn" | "pnp" = "npn") {
    return new Simulation(
      spec(
        [
          { id: "VB", type: "rail", x: 1, y: 4, value: 5 },
          { id: "RB", type: "resistor", x: 1, y: 4, value: rb },
          { id: "Q1", type, x: 3, y: 4, value: 100 },
          { id: "VC", type: "rail", x: 5, y: 1, value: 5 },
          { id: "RC", type: "resistor", x: 5, y: 1, rot: 90, value: rc },
          { id: "G", type: "ground", x: 5, y: 5 },
        ],
        [],
        { startDC: true },
      ),
    );
  }

  test("BJT active region: I_C = β I_B", () => {
    const sim = npn(1e6, 1000);
    const ib = sim.probe({ id: "", part: "Q1", kind: "current", terminal: "b" });
    const ic = sim.part("Q1").i;
    expect(ib).toBeCloseTo((5 - 0.6) / 1e6, 6);
    expect(rel(ic / ib, 100)).toBeLessThan(0.02);
    expect(sim.part("Q1").v).toBeGreaterThan(1);
  });

  test("BJT saturation", () => {
    const sim = npn(10e3, 1000);
    expect(sim.part("Q1").v).toBeLessThan(0.2);
    expect(sim.part("Q1").v).toBeGreaterThan(0);
    expect(sim.part("Q1").i).toBeGreaterThan(4.7e-3);
    expect(sim.part("Q1").i).toBeLessThan(5e-3);
  });

  test("PNP high-side switch", () => {
    // Emitter at +5 V, base pulled to ground through RB, collector load to ground.
    const sim = new Simulation(
      spec(
        [
          { id: "VE", type: "rail", x: 5, y: 3, value: 5 },
          { id: "RB", type: "resistor", x: 1, y: 4, value: 10e3 },
          { id: "Q1", type: "pnp", x: 3, y: 4, value: 100 },
          { id: "RC", type: "resistor", x: 5, y: 5, rot: 90, value: 1000 },
          { id: "G1", type: "ground", x: 1, y: 4 },
          { id: "G2", type: "ground", x: 5, y: 7 },
        ],
        [],
        { startDC: true },
      ),
    );
    // e at (5,3), c at (5,5): saturated, collector near 5 V
    expect(sim.pointV(5, 5)).toBeGreaterThan(4.8);
    expect(sim.part("Q1").i).toBeLessThan(0); // current flows out of a PNP collector
  });

  /** N-MOSFET low-side switch: gate from a rail, drain via RD from 5 V. */
  function nmos(vg: number) {
    return new Simulation(
      spec(
        [
          { id: "VG", type: "rail", x: 3, y: 4, value: vg },
          { id: "Q1", type: "nmos", x: 3, y: 4, value: 1.5, kp: 2 },
          { id: "VD", type: "rail", x: 5, y: 1, value: 5 },
          { id: "RD", type: "resistor", x: 5, y: 1, rot: 90, value: 100 },
          { id: "G", type: "ground", x: 5, y: 5 },
        ],
        [],
        { startDC: true },
      ),
    );
  }

  test("MOSFET off and on", () => {
    const off = nmos(0);
    expect(Math.abs(off.part("Q1").i)).toBeLessThan(1e-9);
    expect(off.part("Q1").v).toBeCloseTo(5, 4);
    const on = nmos(5);
    // triode: R_on ≈ 1 / (k (V_GS − V_th)) = 1/7 Ω
    expect(on.part("Q1").v).toBeLessThan(0.1);
    expect(on.part("Q1").i).toBeGreaterThan(0.049);
    // saturation (partly on): I_D = k/2 (V_GS − V_th)² = 1·(0.2)² = 40 mA → V_DS = 1 V
    const half = nmos(1.7);
    expect(half.part("Q1").i).toBeCloseTo(0.04, 4);
  });

  test("P-MOSFET high-side switch", () => {
    const sim = new Simulation(
      spec(
        [
          { id: "VS", type: "rail", x: 5, y: 3, value: 5 },
          { id: "Q1", type: "pmos", x: 3, y: 4, value: 1.5, kp: 2 },
          { id: "RD", type: "resistor", x: 5, y: 5, rot: 90, value: 100 },
          { id: "G1", type: "ground", x: 3, y: 4 },
          { id: "G2", type: "ground", x: 5, y: 7 },
        ],
        [],
        { startDC: true },
      ),
    );
    expect(sim.pointV(5, 5)).toBeGreaterThan(4.9);
  });

  /** Op-amp: inn (4,3), inp (4,5), out (7,4); Rf from inn to out, Rg from (2,3) to inn. */
  function opamp(kind: "noninv" | "inv", vin: number, rf = 9000, rg = 1000) {
    const comps: PartSpec[] = [
      { id: "U1", type: "opamp", x: 4, y: 4, vmax: 12, vmin: -12 },
      { id: "Rf", type: "resistor", x: 4, y: 1, value: rf },
      { id: "Rg", type: "resistor", x: 2, y: 3, value: rg },
    ];
    const wires: WireSpec[] = [
      [4, 3, 4, 1],
      [6, 1, 7, 1],
      [7, 1, 7, 4],
    ];
    if (kind === "noninv") comps.push({ id: "G", type: "ground", x: 2, y: 3 }, { id: "VIN", type: "rail", x: 4, y: 5, value: vin });
    else comps.push({ id: "VIN", type: "rail", x: 2, y: 3, value: vin }, { id: "G", type: "ground", x: 4, y: 5 });
    return new Simulation(spec(comps, wires, { startDC: true }));
  }

  test("op-amp non-inverting gain", () => {
    const sim = opamp("noninv", 0.3);
    expect(sim.pointV(7, 4)).toBeCloseTo(3, 3);
  });

  test("op-amp inverting gain", () => {
    const sim = opamp("inv", 0.5);
    expect(sim.pointV(7, 4)).toBeCloseTo(-4.5, 3);
  });

  test("op-amp saturates at the rails", () => {
    expect(opamp("noninv", 2).pointV(7, 4)).toBeCloseTo(12, 3);
    expect(opamp("inv", 3).pointV(7, 4)).toBeCloseTo(-12, 3);
  });

  test("comparator switches between rails", () => {
    const make = (vin: number) =>
      new Simulation(
        spec(
          [
            { id: "U1", type: "opamp", x: 4, y: 4, vmax: 5, vmin: 0 },
            { id: "VREF", type: "rail", x: 4, y: 3, value: 2.5 },
            { id: "VIN", type: "rail", x: 4, y: 5, value: vin },
            { id: "R1", type: "resistor", x: 7, y: 4, value: 1000 },
            { id: "G", type: "ground", x: 9, y: 4 },
          ],
          [],
          { startDC: true },
        ),
      );
    expect(make(3).pointV(7, 4)).toBeCloseTo(5, 3);
    expect(make(2).pointV(7, 4)).toBeCloseTo(0, 3);
    expect(make(2.5001).pointV(7, 4)).toBeGreaterThan(2.5);
  });

  test("comparator follows a sine input over time", () => {
    const sim = new Simulation(
      spec(
        [
          { id: "U1", type: "opamp", x: 4, y: 4, vmax: 5, vmin: 0 },
          { id: "G1", type: "ground", x: 4, y: 3 },
          { id: "V1", type: "sine", x: 4, y: 7, rot: 270, value: 1, frequency: 10 },
          { id: "G2", type: "ground", x: 4, y: 7 },
          { id: "R1", type: "resistor", x: 7, y: 4, value: 1000 },
          { id: "G3", type: "ground", x: 9, y: 4 },
        ],
        [],
      ),
    );
    let high = 0;
    let n = 0;
    sim.run(769, 1.3e-4, (s) => {
      n++;
      if (s.pointV(7, 4) > 4.9) high++;
      else expect(s.pointV(7, 4)).toBeLessThan(0.1);
    });
    expect(high / n).toBeGreaterThan(0.45);
    expect(high / n).toBeLessThan(0.55);
  });
});

describe("malformed circuits never throw or go non-finite", () => {
  const cases: Record<string, CircuitSpec> = {
    empty: spec([]),
    "nothing at all": {} as CircuitSpec,
    "no ground": spec(
      [
        { id: "B1", type: "battery", x: 1, y: 4, rot: 270, value: 5 },
        { id: "R1", type: "resistor", x: 3, y: 2, rot: 90 },
      ],
      [
        [1, 2, 3, 2],
        [1, 4, 3, 4],
      ],
    ),
    "floating resistor": spec([
      { id: "R1", type: "resistor", x: 3, y: 2 },
      { id: "G", type: "ground", x: 9, y: 9 },
    ]),
    "shorted battery": spec(
      [
        { id: "B1", type: "battery", x: 1, y: 4, rot: 270, value: 5 },
        { id: "G", type: "ground", x: 1, y: 4 },
      ],
      [[1, 4, 1, 2]],
    ),
    "battery shorted by a switch": spec(
      [
        { id: "B1", type: "battery", x: 1, y: 4, rot: 270, value: 5 },
        { id: "S1", type: "switch", x: 3, y: 2, rot: 90, closed: true },
        { id: "G", type: "ground", x: 1, y: 4 },
      ],
      [
        [1, 2, 3, 2],
        [1, 4, 3, 4],
      ],
    ),
    "two batteries fighting": spec(
      [
        { id: "B1", type: "battery", x: 1, y: 4, rot: 270, value: 5 },
        { id: "B2", type: "battery", x: 3, y: 4, rot: 270, value: 9 },
        { id: "G", type: "ground", x: 1, y: 4 },
      ],
      [
        [1, 2, 3, 2],
        [1, 4, 3, 4],
      ],
    ),
    "inductor across a battery": spec(
      [
        { id: "B1", type: "battery", x: 1, y: 4, rot: 270, value: 5 },
        { id: "L1", type: "inductor", x: 3, y: 2, rot: 90, value: 1e-3 },
        { id: "G", type: "ground", x: 1, y: 4 },
      ],
      [
        [1, 2, 3, 2],
        [1, 4, 3, 4],
      ],
    ),
    "current source into nothing": spec([
      { id: "I1", type: "isource", x: 1, y: 4, rot: 270, value: 1 },
      { id: "G", type: "ground", x: 1, y: 4 },
    ]),
    "op-amp with positive feedback and nothing else": spec(
      [
        { id: "U1", type: "opamp", x: 4, y: 4 },
        { id: "R1", type: "resistor", x: 4, y: 5, value: 1000 },
      ],
      [[6, 5, 7, 4]],
    ),
    "garbage values": spec([
      { id: "R1", type: "resistor", x: 1, y: 1, value: Number.NaN },
      { id: "R1", type: "resistor", x: 3, y: 1, value: -5 },
      { id: "C1", type: "capacitor", x: 1, y: 1, value: Infinity },
      { id: "X", type: "flux-capacitor" as never, x: 0, y: 0 },
      { id: "Q", type: "npn", x: Number.NaN, y: 0 },
      { id: "V1", type: "sine", x: 1, y: 3, frequency: -1 },
      { id: "V2", type: "square", x: 3, y: 3, duty: 7, frequency: 0 },
      { id: "G", type: "ground", x: 1, y: 1 },
    ], [[0, 0, 0, 0], [1, 2, 3] as never, [Number.NaN, 0, 1, 1]]),
  };
  for (const [name, c] of Object.entries(cases)) {
    test(name, () => {
      const sim = new Simulation(c);
      expect(allFinite(sim)).toBe(true);
      sim.solveDC();
      expect(allFinite(sim)).toBe(true);
      sim.run(200, 1e-4);
      expect(allFinite(sim)).toBe(true);
      const msgs = sim.messages();
      for (const m of msgs) expect(m.text).not.toContain("undefined");
      for (const m of msgs) expect(m.text).not.toContain("NaN");
    });
  }

  test("the widget renders malformed circuits", () => {
    for (const c of Object.values(cases)) {
      const html = renderToString(createElement(CircuitLab, { spec: c, sandbox: true }));
      expect(html).not.toContain("NaN");
      expect(html).not.toContain(">undefined");
    }
    const html = renderToString(createElement(CircuitLab, { circuit: "no-such-circuit" }));
    expect(html).toContain("There is no circuit called");
  });

  test("friendly messages", () => {
    const has = (c: CircuitSpec, re: RegExp) => new Simulation(c).messages().some((m) => re.test(m.text));
    expect(has(cases["no ground"]!, /No ground/)).toBe(true);
    expect(has(cases["shorted battery"]!, /short-circuited/)).toBe(true);
    expect(has(cases["battery shorted by a switch"]!, /short-circuited/)).toBe(true);
    expect(has(cases["floating resistor"]!, /not connected/i)).toBe(true);
    expect(has(cases.empty!, /empty/)).toBe(true);
  });

  test("a supply rail is not called floating: it stands at its voltage above ground, joined to it by a part or not", () => {
    // +5 V, a resistor and an LED whose other end hangs in the air; the ground is elsewhere
    const open = new Simulation(
      spec([
        { id: "VCC", type: "rail", x: 1, y: 1, value: 5 },
        { id: "R1", type: "resistor", x: 1, y: 1, value: 1000 },
        { id: "D1", type: "led", x: 3, y: 1 },
        { id: "G", type: "ground", x: 9, y: 9 },
      ]),
    );
    expect(open.pointV(1, 1)).toBeCloseTo(5, 6);
    const text = open.messages().map((m) => m.text).join(" ");
    expect(text).toContain("Not connected at one or more terminals: D1");
    expect(text).not.toContain("not connected to ground through any part");
    // a battery's loop with no wire to the ground does float
    const loop = new Simulation(
      spec(
        [
          { id: "B1", type: "battery", x: 1, y: 4, rot: 270, value: 5 },
          { id: "R1", type: "resistor", x: 3, y: 2, rot: 90, value: 1000 },
          { id: "G", type: "ground", x: 9, y: 9 },
        ],
        [
          [1, 2, 3, 2],
          [1, 4, 3, 4],
        ],
      ),
    );
    expect(loop.messages().some((m) => m.text.startsWith("B1, R1 are not connected to ground through any part"))).toBe(true);
  });

  test("state survives a rebuild", () => {
    const c = spec(
      [
        { id: "B1", type: "battery", x: 1, y: 4, rot: 270, value: 5 },
        { id: "R1", type: "resistor", x: 1, y: 2, value: 1000 },
        { id: "C1", type: "capacitor", x: 3, y: 2, rot: 90, value: 1e-6 },
        { id: "G", type: "ground", x: 1, y: 4 },
      ],
      [[3, 4, 1, 4]],
    );
    const a = new Simulation(c);
    a.run(1000, 1e-6);
    const v = a.part("C1").v;
    const b = new Simulation({ ...c, components: c.components.map((p) => (p.id === "R1" ? { ...p, value: 2000 } : p)) }, a.memory());
    expect(b.part("C1").v).toBeCloseTo(v, 4);
    expect(b.time).toBeCloseTo(a.time, 12);
  });
});

describe("presets", () => {
  const dir = resolve(import.meta.dirname, "../src/widgets/electronics/circuits");
  const files = readdirSync(dir).filter((f) => f.endsWith(".ts"));
  const required = [
    "battery-resistor", "led-resistor", "voltage-divider", "loaded-divider", "rc-charge", "rl-kick", "rlc-ring",
    "rc-lowpass", "half-wave-rectifier", "npn-switch", "mosfet-pwm", "opamp-noninverting", "opamp-comparator",
  ];
  test("all required presets exist", () => {
    for (const r of required) expect(files).toContain(`${r}.ts`);
  });

  for (const f of files) {
    test(f, async () => {
      const mod = await import(join(dir, f));
      const c = mod.default as CircuitSpec;
      expect(typeof c.title).toBe("string");
      expect(Array.isArray(c.components)).toBe(true);
      const sim = new Simulation(c);
      // A preset should be a clean circuit.
      const bad = sim.staticMessages.filter((m) => m.level !== "info" || /Not connected|No ground/.test(m.text));
      expect(bad.map((m) => m.text)).toEqual([]);
      const ids = new Set(c.components.map((p) => p.id));
      for (const p of c.probes ?? []) if (p.part) expect(ids.has(p.part)).toBe(true);
      for (const k of c.controls ?? []) expect(ids.has(k.part)).toBe(true);
      const probeIds = new Set((c.probes ?? []).map((p) => p.id));
      for (const t of c.scope?.traces ?? []) expect(probeIds.has(t)).toBe(true);
      expect(allFinite(sim)).toBe(true);
      const dc = new Simulation(c);
      dc.solveDC();
      expect(allFinite(dc)).toBe(true);
      const dt = c.dt ?? (c.timeScale ?? 1) / 600;
      sim.run(600, dt);
      expect(allFinite(sim)).toBe(true);
      expect(sim.failed).toBe(false);
      const st = sim.state();
      for (const g of c.goals ?? []) expect(typeof g.test(st)).toBe("boolean");
      // The widget renders it, in run mode and (as a sandbox) in edit mode.
      for (const sandbox of [false, true]) {
        const html = renderToString(createElement(CircuitLab, { spec: c, sandbox }));
        expect(html).not.toContain("NaN");
        expect(html).not.toContain("undefined");
        expect(html).toContain(c.title.replace(/&/g, "&amp;").replace(/'/g, "&#x27;"));
      }
    });
  }
});

describe("probes and scope", () => {
  test("a probe in the middle of a wire reads that wire's node", () => {
    const sim = new Simulation(
      spec(
        [
          { id: "B1", type: "battery", x: 1, y: 4, rot: 270, value: 5 },
          { id: "R1", type: "resistor", x: 3, y: 1, rot: 90, value: 1000 },
          { id: "G", type: "ground", x: 1, y: 4 },
        ],
        [
          [1, 2, 1, 1],
          [1, 1, 3, 1],
          [3, 3, 3, 4],
          [3, 4, 1, 4],
        ],
      ),
    );
    expect(sim.probe({ id: "p", at: [2, 1] })).toBeCloseTo(5, 6);
    expect(sim.probe({ id: "p", at: [9, 9] })).toBe(0);
  });

  test("scope buffer statistics", () => {
    const b = new ScopeBuffer(1000);
    for (let k = 0; k <= 1000; k++) b.push(k * 1e-3, { s: 2 + 3 * Math.sin(2 * Math.PI * 5 * k * 1e-3) }, 0);
    expect(b.stat("s", 0.2, "amplitude")).toBeCloseTo(3, 2);
    expect(b.stat("s", 0.2, "mean")).toBeCloseTo(2, 1);
    expect(b.stat("s", 0.2, "pp")).toBeCloseTo(6, 2);
    expect(Number.isNaN(b.stat("nope", 0, "mean"))).toBe(true);
    b.push(0, { s: 1 }, 0); // time going backwards clears
    expect(b.count).toBe(1);
  });

  test("an average weighs by time, not by sample", () => {
    // a ramp from 0 to 1 in one second, sampled ten times as densely in its first half
    const b = new ScopeBuffer(1000);
    for (let k = 0; k <= 1000; k++) b.push(k * 1e-3, { s: k * 1e-3 }, k <= 500 ? 0 : 9.5e-3);
    expect(b.stat("s", 0, "mean")).toBeCloseTo(0.5, 6);
    expect(b.stat("s", 0.25, "mean")).toBeCloseTo(0.625, 5);
    expect(b.stat("s", 0.777, "mean")).toBeCloseTo(0.8885, 4); // from between two samples
    expect(b.stat("s", 0, "rms")).toBeCloseTo(Math.sqrt(1 / 3), 5);
  });

  test("statistics run over whole periods of the source", () => {
    expect(new Simulation(mosfetPwm).period).toBeCloseTo(1e-3, 12);
    expect(new Simulation(rlKick).period).toBe(0);
    expect(statSpan(4e-3, 1e-3)).toBeCloseTo(8e-3, 12); // two screens hold eight
    expect(statSpan(4e-3, 3e-3)).toBeCloseTo(6e-3, 12); // two
    expect(statSpan(4e-3, 10e-3)).toBeCloseTo(10e-3, 12); // not one, so wait for it
    expect(statSpan(4e-3, 1e-3, 3.4e-3)).toBeCloseTo(3e-3, 12); // three so far
    expect(statSpan(4e-3, 0)).toBe(8e-3); // nothing repeats
  });

  test("the scope draws a slope as a plain line and still visits a spike between two samples", () => {
    const b = new ScopeBuffer();
    for (let k = 0; k <= 100; k++) b.push(k, { ramp: k, spike: k === 55 ? 900 : 0 }, 10);
    const ramp = b.series("ramp", 0);
    expect(ramp).toEqual(Array.from({ length: 11 }, (_, k) => [10 * k, 10 * k]));
    const spike = b.series("spike", 0);
    expect(spike.length).toBe(12);
    expect(spike.filter(([, v]) => v === 900)).toEqual([[55, 900]]);
  });
});
