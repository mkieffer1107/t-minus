import type { CircuitSpec } from "../sim/types";

/** Interrupting an inductor's current makes a large voltage spike, unless a flyback diode gives it a path. */
const circuit: CircuitSpec = {
  title: "Inductive kick and the flyback diode",
  description:
    "The coil (100 mH, 100 Ω) carries 120 mA. Open switch S1 and the coil forces its current on through the only path left (the 10 kΩ leakage path across the switch), so the switch node jumps to 1.2 kV. Now close S2 to add the flyback diode, then close S1 and open it again: the spike is clamped to about 0.8 V above the supply and the current dies away gently.",
  width: 10,
  height: 9,
  timeScale: 0.005,
  dt: 2e-6,
  startDC: true, // the coil has been on for a while: it opens at its 120 mA
  components: [
    { id: "B1", type: "battery", x: 1, y: 7, rot: 270, value: 12 },
    { id: "L1", type: "inductor", x: 5, y: 1, rot: 90, value: 0.1 },
    { id: "R1", type: "resistor", x: 5, y: 3, rot: 90, value: 100 },
    { id: "S1", type: "switch", x: 5, y: 5, rot: 90, closed: true },
    { id: "R2", type: "resistor", x: 7, y: 5, rot: 90, value: 10e3 },
    { id: "D1", type: "diode", x: 3, y: 5, rot: 270 },
    { id: "S2", type: "switch", x: 3, y: 3, rot: 270, closed: false },
    { id: "GND", type: "ground", x: 1, y: 7 },
  ],
  wires: [
    [1, 5, 1, 1],
    [1, 1, 5, 1],
    [5, 7, 1, 7],
    [5, 5, 7, 5],
    [7, 7, 5, 7],
    [3, 5, 5, 5],
  ],
  probes: [
    { id: "vsw", label: "Switch node", at: [5, 5] },
    { id: "il", label: "Coil current", part: "L1", kind: "current" },
    { id: "vpk", label: "Peak voltage", at: [5, 5], stat: "peak" },
  ],
  scope: { traces: ["vsw", "il"] },
  controls: [
    { part: "S1", param: "closed", label: "S1 (coil on)" },
    { part: "S2", param: "closed", label: "S2 (flyback diode in)" },
  ],
  goals: [
    { key: "rl-kick-seen", label: "See the kick: switch node above 100 V", test: (s) => s.v([5, 5]) > 100, hold: 0 },
    {
      key: "flyback-clamped",
      label: "Switch the coil off with the flyback diode in place",
      test: (s) => s.closed("S2") && !s.closed("S1") && s.i("L1") > 0.01 && s.v([5, 5]) < 15,
      hold: 0,
    },
  ],
};

export default circuit;
