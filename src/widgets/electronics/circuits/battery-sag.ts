import type { CircuitSpec } from "../sim/types";

/** A real battery is an ideal source plus an internal resistance: its terminal voltage sags under load. */
const circuit: CircuitSpec = {
  title: "Battery sag",
  description:
    "B1 and RINT together are one LiPo cell: 3.7 V behind 50 mΩ of internal resistance. Close S1 to connect the load RL and watch the terminal voltage sag. Lower RL toward a dead short and watch where the power goes.",
  width: 11,
  height: 7,
  components: [
    { id: "B1", type: "battery", x: 1, y: 5, rot: 270, value: 3.7 },
    { id: "RINT", type: "resistor", x: 2, y: 1, value: 0.05, label: "internal 50 mΩ" },
    { id: "S1", type: "switch", x: 5, y: 1, closed: false },
    { id: "RL", type: "resistor", x: 9, y: 1, rot: 90, value: 1 },
    { id: "GND", type: "ground", x: 1, y: 5 },
  ],
  wires: [
    [1, 3, 1, 1],
    [1, 1, 2, 1],
    [4, 1, 5, 1],
    [7, 1, 9, 1],
    [9, 3, 9, 5],
    [9, 5, 1, 5],
  ],
  probes: [
    { id: "vt", label: "Terminal voltage", at: [4, 1], tag: "se" },
    { id: "i", label: "Current", part: "RL", kind: "current" },
    { id: "pint", label: "Power heating the cell", part: "RINT", kind: "power" },
    { id: "pl", label: "Power in the load", part: "RL", kind: "power" },
  ],
  controls: [
    { part: "S1", param: "closed", label: "Connect the load" },
    { part: "RL", label: "Load RL", min: 0.01, max: 100, log: true },
  ],
  goals: [
    {
      key: "battery-sag-seen",
      label: "Load the cell until its terminal voltage drops below 3 V",
      test: (s) => s.closed("S1") && s.v([4, 1]) < 3,
    },
  ],
};

export default circuit;
