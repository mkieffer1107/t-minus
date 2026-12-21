import type { CircuitSpec } from "../sim/types";

/** A unity-gain buffer between a divider and its load: the divider no longer sags. */
const circuit: CircuitSpec = {
  title: "A buffered divider",
  description:
    "The same 9 V, 10 kΩ / 10 kΩ divider as the loaded divider, but an op-amp follower now sits between it and the load. Close S1 and turn RL down: Vout stays at 4.5 V, because the divider only has to drive the op-amp's input, which takes no current. The load current comes from the op-amp's output instead.",
  width: 14,
  height: 9,
  components: [
    { id: "B1", type: "battery", x: 1, y: 7, rot: 270, value: 9 },
    { id: "R1", type: "resistor", x: 3, y: 1, rot: 90, value: 10e3 },
    { id: "R2", type: "resistor", x: 3, y: 3, rot: 90, value: 10e3 },
    { id: "U1", type: "opamp", x: 6, y: 4, flip: true, vmax: 9, vmin: 0 },
    { id: "S1", type: "switch", x: 10, y: 4, closed: false },
    { id: "RL", type: "resistor", x: 12, y: 4, rot: 90, value: 10e3 },
    { id: "GND1", type: "ground", x: 1, y: 7 },
    { id: "GND2", type: "ground", x: 12, y: 6 },
  ],
  wires: [
    [1, 5, 1, 1],
    [1, 1, 3, 1],
    [3, 5, 3, 7],
    [3, 7, 1, 7],
    [3, 3, 6, 3],
    [6, 5, 6, 6],
    [6, 6, 10, 6],
    [10, 6, 10, 4],
    [9, 4, 10, 4],
  ],
  probes: [
    { id: "vdiv", label: "Vdiv", at: [3, 3] },
    { id: "vout", label: "Vout", at: [10, 5], tag: "sw" },
    { id: "il", label: "Load current", part: "RL", kind: "current" },
    { id: "iin", label: "Current into + input", part: "U1", kind: "current", terminal: "inp", hidden: true },
  ],
  controls: [
    { part: "S1", param: "closed", label: "Connect the load" },
    { part: "RL", label: "Load RL", min: 100, max: 1e6, log: true },
  ],
  goals: [
    {
      key: "buffer-holds",
      label: "Connect a load of 1 kΩ or less and keep Vout above 4.4 V",
      test: (s) => s.closed("S1") && s.param("RL") <= 1.05e3 && s.v([10, 4]) > 4.4,
    },
  ],
};

export default circuit;
