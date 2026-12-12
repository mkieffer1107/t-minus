import type { CircuitSpec } from "../sim/types";

/** A resistor network and its Thévenin equivalent behave identically at their terminals. */
const circuit: CircuitSpec = {
  title: "Find the Thévenin equivalent",
  description:
    "Left: a network with output A. Right: a battery VTH and a resistor RTH with output B. Set VTH and RTH so that B behaves exactly like A: the same voltage with the load switched off and with it on (S1 and S2 add identical 1 kΩ loads).",
  width: 17,
  height: 7,
  components: [
    { id: "B1", type: "battery", x: 1, y: 5, rot: 270, value: 12 },
    { id: "R1", type: "resistor", x: 2, y: 1, value: 2000 },
    { id: "R2", type: "resistor", x: 4, y: 1, rot: 90, value: 2000 },
    { id: "R3", type: "resistor", x: 5, y: 1, value: 1200 },
    { id: "S1", type: "switch", x: 7, y: 1, rot: 90, closed: false },
    { id: "RL1", type: "resistor", x: 7, y: 3, rot: 90, value: 1000 },
    { id: "VTH", type: "battery", x: 10, y: 5, rot: 270, value: 5 },
    { id: "RTH", type: "resistor", x: 11, y: 1, value: 1000 },
    { id: "S2", type: "switch", x: 14, y: 1, rot: 90, closed: false },
    { id: "RL2", type: "resistor", x: 14, y: 3, rot: 90, value: 1000 },
    { id: "GND", type: "ground", x: 1, y: 5 },
    { id: "GND2", type: "ground", x: 10, y: 5 },
  ],
  wires: [
    [1, 3, 1, 1],
    [1, 1, 2, 1],
    [4, 1, 5, 1],
    [4, 3, 4, 5],
    [7, 5, 1, 5],
    [10, 3, 10, 1],
    [10, 1, 11, 1],
    [13, 1, 14, 1],
    [14, 5, 10, 5],
  ],
  probes: [
    { id: "va", label: "VA", at: [7, 1] },
    { id: "vb", label: "VB", at: [14, 1] },
  ],
  controls: [
    { part: "VTH", label: "VTH", min: 0, max: 12 },
    { part: "RTH", label: "RTH", min: 100, max: 10e3, log: true },
    { part: "S1", param: "closed", label: "Load on A" },
    { part: "S2", param: "closed", label: "Load on B" },
  ],
  goals: [
    {
      key: "thevenin-matched",
      label: "Match VTH and RTH to the network",
      test: (s) => Math.abs(s.param("VTH") - 6) < 0.1 && Math.abs(s.param("RTH") - 2200) < 0.03 * 2200,
    },
  ],
};

export default circuit;
