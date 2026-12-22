import type { CircuitSpec } from "../sim/types";

/** The simplest circuit: a battery driving a resistor. Ohm's law, current flow, power. */
const circuit: CircuitSpec = {
  title: "A battery and a resistor",
  description:
    "Change the battery voltage and the resistance and watch the dots: their speed shows the current. Hover over a part, or tap it, to read its voltage, current and power. Ohm's law: I = V / R.",
  width: 8,
  height: 6,
  components: [
    { id: "B1", type: "battery", x: 1, y: 4, rot: 270, value: 9 },
    { id: "R1", type: "resistor", x: 5, y: 2, rot: 90, value: 1000 },
    { id: "GND", type: "ground", x: 1, y: 4 },
  ],
  wires: [
    [1, 2, 5, 2],
    [1, 4, 5, 4],
  ],
  probes: [
    { id: "v", label: "V across R1", part: "R1", kind: "voltage" },
    { id: "i", label: "Current", part: "R1", kind: "current" },
    { id: "p", label: "Power in R1", part: "R1", kind: "power" },
  ],
  controls: [
    { part: "B1", label: "Battery", min: 0, max: 20 },
    { part: "R1", label: "Resistance", min: 100, max: 100e3, log: true },
  ],
  goals: [
    {
      key: "one-milliamp",
      label: "Make exactly 1 mA flow (±5%)",
      test: (s) => Math.abs(s.i("R1") - 1e-3) < 0.05e-3,
    },
  ],
};

export default circuit;
