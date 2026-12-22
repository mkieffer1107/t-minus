import type { CircuitSpec } from "../sim/types";

/** A Wheatstone bridge: two dividers side by side; the difference between their outputs measures a small change. */
const circuit: CircuitSpec = {
  title: "A Wheatstone bridge",
  description:
    "Two dividers from the same 5 V. RT is a Pt1000 temperature sensor: 1,000 Ω at 0 °C, here 1,100 Ω (about 26 °C). Vab = Va − Vb is the difference between the two midpoints. Adjust R3 until the bridge balances (Vab ≈ 0). Then click RT and type a value one ohm higher (1.101k, about a quarter of a degree) and watch Vab move off zero by about a millivolt.",
  width: 12,
  height: 7,
  components: [
    { id: "B1", type: "battery", x: 1, y: 6, rot: 270, value: 5 },
    { id: "R1", type: "resistor", x: 4, y: 1, rot: 90, value: 1000 },
    { id: "R2", type: "resistor", x: 4, y: 3, rot: 90, value: 1000 },
    { id: "R3", type: "resistor", x: 9, y: 1, rot: 90, value: 1000 },
    { id: "RT", type: "resistor", x: 9, y: 3, rot: 90, value: 1100 },
    { id: "GND", type: "ground", x: 1, y: 6 },
  ],
  wires: [
    [1, 4, 1, 1],
    [1, 1, 9, 1],
    [4, 5, 4, 6],
    [9, 5, 9, 6],
    [9, 6, 1, 6],
  ],
  probes: [
    { id: "va", label: "Va", at: [4, 3], tag: "nw" },
    { id: "vb", label: "Vb", at: [9, 3], tag: "nw" },
    { id: "vab", label: "Vab", at: [4, 3], ref: [9, 3], tag: "se" },
  ],
  controls: [
    { part: "R3", label: "R3 (balance)", min: 100, max: 10e3, log: true },
    { part: "RT", label: "RT (sensor)", min: 800, max: 1500, log: true },
  ],
  goals: [
    {
      key: "bridge-balanced",
      label: "Balance the bridge (|Vab| < 5 mV)",
      test: (s) => Math.abs(s.v([4, 3]) - s.v([9, 3])) < 0.005,
    },
  ],
};

export default circuit;
