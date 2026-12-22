import type { CircuitSpec } from "../sim/types";

/** A servo and the electronics share one battery: the servo's current pulses drag the supply down. */
const circuit: CircuitSpec = {
  title: "A servo browns out the supply",
  description:
    "B1 and RINT are a 6 V pack with its internal and wiring resistance. RB stands for the electronics (about 60 mA); RS is a servo's motor, switched on by Q1 in 2 ms bursts, 50 times a second. Watch the supply dip on every burst. Suppose the electronics reset below 4.5 V: connect the bulk capacitor C1 with S1. It is empty, so for a moment it pulls the supply down to zero; once it has charged, the dips shrink. Then try a smaller C1, or a larger RINT (an old pack, thin wires).",
  width: 19,
  height: 12,
  timeScale: 0.04,
  dt: 5e-5,
  startDC: true,
  components: [
    { id: "B1", type: "battery", x: 1, y: 9, rot: 270, value: 6 },
    { id: "RINT", type: "resistor", x: 2, y: 1, value: 1.2, label: "pack + wires" },
    { id: "RB", type: "resistor", x: 6, y: 1, rot: 90, value: 100, label: "board" },
    { id: "S1", type: "switch", x: 9, y: 1, rot: 90, closed: false },
    { id: "C1", type: "capacitor", x: 9, y: 3, rot: 90, value: 2200e-6 },
    { id: "RS", type: "resistor", x: 12, y: 3, rot: 90, value: 3, label: "servo 3 Ω" },
    { id: "Q1", type: "nmos", x: 14, y: 6, rot: 180, flip: true, value: 1.5, kp: 2 },
    { id: "RG", type: "resistor", x: 14, y: 6, value: 100 },
    { id: "V2", type: "square", x: 16, y: 10, rot: 270, flip: true, value: 5, low: 0, frequency: 50, duty: 0.1 },
    { id: "GND", type: "ground", x: 1, y: 9 },
    { id: "GND2", type: "ground", x: 6, y: 3 },
    { id: "GND3", type: "ground", x: 9, y: 5 },
    { id: "GND4", type: "ground", x: 12, y: 7 },
    { id: "GND5", type: "ground", x: 16, y: 10 },
  ],
  wires: [
    [1, 7, 1, 1],
    [1, 1, 2, 1],
    [4, 1, 12, 1],
    [12, 1, 12, 3],
    [16, 6, 16, 8],
  ],
  probes: [
    { id: "vs", label: "Supply", at: [10, 1], tag: "ne" },
    { id: "vmin", label: "Lowest supply", at: [10, 1], stat: "min" },
    { id: "is", label: "Servo current", part: "RS", kind: "current" },
  ],
  scope: { traces: ["vs", "is"], window: 0.04 },
  controls: [
    { part: "S1", param: "closed", label: "Connect the bulk capacitor" },
    { part: "C1", label: "C1", min: 100e-6, max: 10e-3, log: true },
    { part: "RINT", label: "Pack + wiring resistance", min: 0.05, max: 3, log: true },
  ],
  goals: [
    {
      key: "brownout-avoided",
      label: "With the capacitor connected, keep the lowest supply voltage above 4.5 V",
      test: (s) => s.closed("S1") && s.probe("vmin") >= 4.5,
      hold: 1,
    },
  ],
};

export default circuit;
