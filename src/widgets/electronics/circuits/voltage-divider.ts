import type { CircuitSpec } from "../sim/types";

/** Two resistors in series split a voltage in proportion to their resistances. */
const circuit: CircuitSpec = {
  title: "Voltage divider",
  description:
    "Vout = Vin · R2 / (R1 + R2). Change R1 and R2 and check the formula against the read-out. Then try to make Vout exactly 3 V from the 9 V battery.",
  width: 9,
  height: 7,
  components: [
    { id: "B1", type: "battery", x: 1, y: 5, rot: 270, value: 9 },
    { id: "R1", type: "resistor", x: 4, y: 1, rot: 90, value: 10e3 },
    { id: "R2", type: "resistor", x: 4, y: 3, rot: 90, value: 10e3 },
    { id: "GND", type: "ground", x: 1, y: 5 },
  ],
  wires: [
    [1, 3, 1, 1],
    [1, 1, 4, 1],
    [4, 5, 1, 5],
    [4, 3, 6, 3],
  ],
  probes: [
    { id: "vout", label: "Vout", at: [6, 3] },
    { id: "i", label: "Current", part: "R1", kind: "current" },
  ],
  controls: [
    { part: "R1", label: "R1", min: 100, max: 1e6, log: true },
    { part: "R2", label: "R2", min: 100, max: 1e6, log: true },
  ],
  goals: [
    {
      key: "divider-3v",
      label: "Make Vout 3 V (±0.1 V)",
      test: (s) => Math.abs(s.v([6, 3]) - 3) < 0.1,
    },
  ],
};

export default circuit;
