import type { CircuitSpec } from "../sim/types";

/** A Zener diode and a series resistor hold the output near 5.1 V while the input and the load change. */
const circuit: CircuitSpec = {
  title: "Zener regulator",
  description:
    "R1 drops whatever the input has to spare; the Zener DZ takes whatever current the load does not want, and holds Vout near 5.1 V. Drag the input from 7 V to 15 V and watch Vout barely move. Then set it back to 9 V and lower the load resistance: below about 290 Ω R1 can no longer supply the load, the Zener drops out and Vout sags.",
  width: 10,
  height: 7,
  components: [
    { id: "B1", type: "battery", x: 1, y: 5, rot: 270, value: 9 },
    { id: "R1", type: "resistor", x: 2, y: 1, value: 220 },
    { id: "DZ", type: "zener", x: 5, y: 3, rot: 270, value: 5.1 },
    { id: "RL", type: "resistor", x: 8, y: 1, rot: 90, value: 1000, label: "load" },
    { id: "GND", type: "ground", x: 1, y: 5 },
  ],
  wires: [
    [1, 3, 1, 1],
    [1, 1, 2, 1],
    [4, 1, 8, 1],
    [5, 3, 5, 5],
    [8, 3, 8, 5],
    [8, 5, 1, 5],
  ],
  probes: [
    { id: "vout", label: "Vout", at: [8, 1] },
    { id: "ir", label: "I through R1", part: "R1", kind: "current" },
    { id: "il", label: "Load current", part: "RL", kind: "current" },
    { id: "pz", label: "Zener power", part: "DZ", kind: "power" },
  ],
  controls: [
    { part: "B1", label: "Input voltage", min: 6, max: 15 },
    { part: "RL", label: "Load", min: 47, max: 10e3, log: true },
  ],
  goals: [
    {
      key: "zener-dropout",
      label: "Make the regulator drop out: Vout below 4.5 V",
      test: (s) => s.v([8, 1]) < 4.5 && s.v([8, 1]) > 0.5,
    },
  ],
};

export default circuit;
