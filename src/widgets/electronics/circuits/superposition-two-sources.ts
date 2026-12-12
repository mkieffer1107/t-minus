import type { CircuitSpec } from "../sim/types";

/** Two sources driving one node: the node voltage is the sum of what each source does alone. */
const circuit: CircuitSpec = {
  title: "Two sources, one node",
  description:
    "B1 and B2 both push current into the middle node X through R1 and R2; R3 carries it to ground. Read VX with both on. Turn B2 down to 0 V (a 0 V battery is a plain wire) and read it again; then put B2 back to 5 V and turn B1 down to 0. The two single-source readings add up to the first one.",
  width: 13,
  height: 7,
  components: [
    { id: "B1", type: "battery", x: 1, y: 5, rot: 270, value: 12 },
    { id: "R1", type: "resistor", x: 2, y: 1, value: 1000 },
    { id: "R3", type: "resistor", x: 5, y: 1, rot: 90, value: 3300 },
    { id: "R2", type: "resistor", x: 7, y: 1, value: 2200 },
    { id: "B2", type: "battery", x: 10, y: 5, rot: 270, value: 5 },
    { id: "GND", type: "ground", x: 1, y: 5 },
  ],
  wires: [
    [1, 3, 1, 1],
    [1, 1, 2, 1],
    [4, 1, 7, 1],
    [5, 3, 5, 5],
    [9, 1, 10, 1],
    [10, 3, 10, 1],
    [10, 5, 1, 5],
  ],
  probes: [
    { id: "vx", label: "VX", at: [5, 1] },
    { id: "i1", label: "I(R1)", part: "R1", kind: "current" },
    { id: "i2", label: "I(R2) (right to left)", part: "R2", kind: "current", hidden: true },
    { id: "i3", label: "I(R3)", part: "R3", kind: "current" },
  ],
  controls: [
    { part: "B1", label: "B1", min: 0, max: 20 },
    { part: "B2", label: "B2", min: 0, max: 20 },
  ],
  goals: [
    {
      key: "superposition-one-off",
      label: "Switch one source off (set it to 0 V) and read VX",
      test: (s) => (s.param("B1") < 0.05 && s.param("B2") > 0.5) || (s.param("B2") < 0.05 && s.param("B1") > 0.5),
    },
  ],
};

export default circuit;
