/**
 * Regression tests from the editor's pass over the proofreader's report on the electronics and thermal figures.
 * Each test names the symptom it guards against.
 */
import { describe, expect, test } from "bun:test";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { Simulation } from "../src/widgets/electronics/sim/circuit";

const render = (component: (props: any) => any, props: Record<string, unknown> = {}) => renderToString(createElement(component, props));
/** The text a reader sees: the markup stripped, with ¦ between text nodes. */
const text = (html: string) => html.replace(/<[^>]+>/g, "¦").replace(/¦+/g, "¦");

describe("servo-gimbal-rig", () => {
  test("negative angles print a real minus sign, and never -0.0", async () => {
    const { default: Rig } = await import("../src/widgets/electronics/servo-gimbal-rig");
    // The default Kp 0.9 with no Kd has a phase margin of −8.6°: it used to read "-9".
    expect(text(render(Rig))).toContain("Phase margin (linear estimate)¦−9¦");
    // Kp 0.7 ends its run tilted the other way: θ = −6.2°, where the label used to say "θ = -6.2°".
    const t = text(render(Rig, { kp: 0.7 }));
    expect(t).toContain("θ = −6.2°");
    for (const props of [{}, { kp: 0.5 }, { kp: 0.7 }, { kp: 3.6, kd: 0.84 }]) {
      const s = text(render(Rig, props));
      expect(s).not.toMatch(/[θδ] = -/);
      expect(s).not.toMatch(/¦-\d/);
    }
  });

  test("the bell swings the way that pushes the rocket where the equation says", async () => {
    const { default: Rig } = await import("../src/widgets/electronics/servo-gimbal-rig");
    // The run ends at θ = 0.5°, δ = +5.5°, and θ̈ = +μc δ turns the nose to the right. So the thrust pushes the tail left, and
    // the bell points right: turned about the gimbal against the tilt (a positive SVG angle would swing it left, as it used to).
    const html = render(Rig);
    expect(text(html)).toContain("δ = 5.5°");
    expect(html).toMatch(/rotate\(0\.\d+ 160 118\)/);
    expect(html).toMatch(/rotate\(-5\.\d+ 160 178\)/);
  });
});

describe("serial-waveforms", () => {
  test("an I²C write takes the lesson's 20 clocks, and the UART data bits are D0 to D7", async () => {
    const { default: SerialWaveforms } = await import("../src/widgets/electronics/serial-waveforms");
    // 9 clocks of address, 9 of data, about 1 each for START and STOP: 200 µs at 100 kHz (it used to say 205).
    expect(text(render(SerialWaveforms, { bus: "i2c" }))).toContain("Time for this write¦200¦");
    const uart = text(render(SerialWaveforms));
    for (let i = 0; i < 8; i++) expect(uart).toContain(`¦D${i}¦`);
    expect(uart).not.toMatch(/¦b\d¦/);
  });
});

describe("circuit-lab messages", () => {
  test("a shorted-out part keeps its name's capitals, and a three-terminal part is not said to have two ends", () => {
    const shorted = (part: Record<string, unknown>, wires: [number, number, number, number][]) =>
      new Simulation({
        title: "test",
        components: [
          { id: "B1", type: "battery", x: 1, y: 6, rot: 270, value: 5 },
          { id: "R1", type: "resistor", x: 3, y: 2, rot: 90, value: 1000 },
          { id: "G", type: "ground", x: 1, y: 6 },
          part as never,
        ],
        wires: [[1, 4, 1, 2], [1, 2, 3, 2], ...wires],
      })
        .messages()
        .map((m) => m.text);
    // An LED below R1 with a wire across it.
    const led = shorted({ id: "D1", type: "led", x: 3, y: 4, rot: 90 }, [[3, 4, 3, 6], [3, 6, 1, 6]]);
    expect(led.some((m) => m.startsWith("LED D1 is shorted out"))).toBe(true);
    // An NPN transistor with its base, collector and emitter all wired together.
    const npn = shorted({ id: "Q1", type: "npn", x: 5, y: 4 }, [[7, 3, 7, 5], [5, 4, 7, 4], [3, 4, 5, 4]]);
    expect(npn.some((m) => m.startsWith("NPN transistor Q1 is shorted out"))).toBe(true);
    for (const m of [...led, ...npn]) {
      expect(m).not.toMatch(/\((led|npn transistor)\)/);
      expect(m).not.toContain("both its ends");
    }
  });
});
