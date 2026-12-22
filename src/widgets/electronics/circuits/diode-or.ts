import type { CircuitSpec } from "../sim/types";

/** Two supplies OR-ed onto one load through diodes: the higher one carries the load, and neither can back-feed the other. */
const circuit: CircuitSpec = {
  title: "Diode OR-ing two supplies",
  description:
    "A 7.4 V battery (B1) and a 5 V bench or USB supply (B2) both feed the load, each through its own diode. Watch the diode currents: only the higher source conducts. While that is the battery, D2 is reverse biased, so the battery cannot push current back into B2. Open S1 (unplug the battery) and B2 takes over without a gap; the load loses one diode drop either way.",
  width: 11,
  height: 9,
  components: [
    { id: "B1", type: "battery", x: 1, y: 7, rot: 270, value: 7.4 },
    { id: "S1", type: "switch", x: 1, y: 1, closed: true },
    { id: "D1", type: "diode", x: 3, y: 1 },
    { id: "B2", type: "battery", x: 5, y: 7, rot: 270, value: 5 },
    { id: "S2", type: "switch", x: 5, y: 5, rot: 270, closed: true },
    { id: "D2", type: "diode", x: 5, y: 3 },
    { id: "RL", type: "resistor", x: 9, y: 1, rot: 90, value: 47, label: "load 47 Ω" },
    { id: "GND", type: "ground", x: 1, y: 7 },
  ],
  wires: [
    [1, 5, 1, 1],
    [5, 1, 9, 1],
    [7, 3, 7, 1],
    [9, 3, 9, 7],
    [9, 7, 1, 7],
  ],
  probes: [
    { id: "vload", label: "Vload", at: [9, 1] },
    { id: "i1", label: "I through D1", part: "D1", kind: "current" },
    { id: "i2", label: "I through D2", part: "D2", kind: "current" },
  ],
  controls: [
    { part: "S1", param: "closed", label: "S1 (battery connected)" },
    { part: "S2", param: "closed", label: "S2 (5 V supply connected)" },
    { part: "B1", label: "Battery voltage", min: 3, max: 8.4 },
  ],
};

export default circuit;
