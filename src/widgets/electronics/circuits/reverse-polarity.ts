import type { CircuitSpec } from "../sim/types";

/** A series diode protects a board from a battery connected the wrong way around. */
const circuit: CircuitSpec = {
  title: "Reverse-polarity protection",
  description:
    "S1 chooses how the 9 V battery is plugged in: B1 the right way around, or B2 backward. Flip S1 and watch the board voltage: D1 blocks, and the board sees almost nothing. Now, with the battery still reversed, close S2 to bypass the diode (no protection): the board gets −9 V. The price of protection is the diode's drop, about 0.8 V here, all the time.",
  width: 15,
  height: 8,
  components: [
    { id: "B1", type: "battery", x: 1, y: 6, rot: 270, value: 9 },
    { id: "B2", type: "battery", x: 4, y: 2, rot: 180, value: 9 },
    { id: "S1", type: "spdt", x: 6, y: 3, rot: 180, closed: false },
    { id: "D1", type: "diode", x: 7, y: 3 },
    { id: "S2", type: "switch", x: 7, y: 1, closed: false },
    { id: "RL", type: "resistor", x: 10, y: 3, rot: 90, value: 100, label: "board" },
    { id: "GND", type: "ground", x: 1, y: 6 },
    { id: "GND2", type: "ground", x: 2, y: 2, rot: 180 },
  ],
  wires: [
    [1, 4, 4, 4],
    [6, 3, 7, 3],
    [7, 3, 7, 1],
    [9, 1, 9, 3],
    [9, 3, 10, 3],
    [10, 5, 10, 6],
    [10, 6, 1, 6],
  ],
  probes: [
    { id: "vb", label: "Board voltage", at: [10, 3] },
    { id: "ib", label: "Board current", part: "RL", kind: "current" },
    { id: "vd", label: "Diode drop", part: "D1", kind: "voltage" },
  ],
  controls: [
    { part: "S1", param: "closed", label: "S1 (battery reversed)" },
    { part: "S2", param: "closed", label: "S2 (bypass the diode)" },
  ],
  goals: [
    {
      key: "reverse-blocked",
      label: "Reverse the battery with the diode in place",
      test: (s) => s.closed("S1") && !s.closed("S2") && Math.abs(s.v([10, 3])) < 0.1,
    },
  ],
};

export default circuit;
