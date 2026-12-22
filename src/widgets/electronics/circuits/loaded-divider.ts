import type { CircuitSpec } from "../sim/types";

/** A divider sags when you draw current from it: its output has a Thévenin resistance R1 ∥ R2. */
const circuit: CircuitSpec = {
  title: "A loaded divider",
  description:
    "Close the switch to connect the load RL. Vout drops, because the divider behaves like a 4.5 V source with R1 and R2 in parallel, 5 kΩ, in series. Make RL large (much more than 5 kΩ) and the sag disappears; make it small and Vout collapses.",
  width: 10,
  height: 7,
  components: [
    { id: "B1", type: "battery", x: 1, y: 5, rot: 270, value: 9 },
    { id: "R1", type: "resistor", x: 4, y: 1, rot: 90, value: 10e3 },
    { id: "R2", type: "resistor", x: 4, y: 3, rot: 90, value: 10e3 },
    { id: "S1", type: "switch", x: 5, y: 3, closed: false },
    { id: "RL", type: "resistor", x: 7, y: 3, rot: 90, value: 10e3 },
    { id: "GND", type: "ground", x: 1, y: 5 },
  ],
  wires: [
    [1, 3, 1, 1],
    [1, 1, 4, 1],
    [4, 5, 1, 5],
    [4, 3, 5, 3],
    [7, 5, 4, 5],
  ],
  probes: [
    { id: "vout", label: "Vout", at: [4, 3], tag: "nw" },
    { id: "il", label: "Load current", part: "RL", kind: "current" },
  ],
  controls: [
    { part: "S1", param: "closed", label: "Connect the load" },
    { part: "RL", label: "Load RL", min: 100, max: 1e6, log: true },
  ],
  goals: [
    {
      key: "loaded-divider-sag",
      label: "Load the divider so Vout sags below 4 V",
      test: (s) => s.closed("S1") && s.v([4, 3]) < 4,
    },
  ],
};

export default circuit;
