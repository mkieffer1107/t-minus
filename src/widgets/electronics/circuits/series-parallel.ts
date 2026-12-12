import type { CircuitSpec } from "../sim/types";

/** Series and parallel resistors; the currents at a junction add up (KCL). */
const circuit: CircuitSpec = {
  title: "Series and parallel",
  description:
    "All of R1's current reaches the junction, then splits between R2 and R3: I(R1) = I(R2) + I(R3). Close S1 to add R3 in parallel and watch the total current rise and V across R2 fall. Then make R3 take exactly half of R1's current.",
  width: 12,
  height: 7,
  components: [
    { id: "B1", type: "battery", x: 1, y: 5, rot: 270, value: 9 },
    { id: "R1", type: "resistor", x: 2, y: 1, value: 1000 },
    { id: "R2", type: "resistor", x: 5, y: 1, rot: 90, value: 2200 },
    { id: "S1", type: "switch", x: 8, y: 1, rot: 90, closed: false },
    { id: "R3", type: "resistor", x: 8, y: 3, rot: 90, value: 4700 },
    { id: "GND", type: "ground", x: 1, y: 5 },
  ],
  wires: [
    [1, 3, 1, 1],
    [1, 1, 2, 1],
    [4, 1, 8, 1],
    [5, 3, 5, 5],
    [8, 5, 1, 5],
  ],
  probes: [
    { id: "i1", label: "I(R1)", part: "R1", kind: "current" },
    { id: "i2", label: "I(R2)", part: "R2", kind: "current" },
    { id: "i3", label: "I(R3)", part: "R3", kind: "current" },
    { id: "v2", label: "V across R2", part: "R2", kind: "voltage" },
  ],
  controls: [
    { part: "S1", param: "closed", label: "Connect R3" },
    { part: "R3", label: "R3", min: 100, max: 100e3, log: true },
  ],
  goals: [
    {
      key: "parallel-equal-split",
      label: "Make R3 carry the same current as R2",
      test: (s) => s.closed("S1") && s.i("R2") > 0 && Math.abs(s.i("R3") - s.i("R2")) < 0.02 * s.i("R2"),
    },
  ],
};

export default circuit;
