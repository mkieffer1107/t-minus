import type { CircuitSpec } from "../sim/types";

/** One valve channel of a flight board: low-side N-MOSFET, flyback diode, gate pull-down and a continuity-sense resistor. */
const circuit: CircuitSpec = {
  title: "A valve driver channel",
  description:
    "S1 is the FIRE command from a 3.3 V pin; RPD keeps the gate low when the pin lets go. Close S1: the coil current rises over a few milliseconds. Open it: D1 carries the coil's current round while it decays, so the drain stops at about 0.8 V above the battery. With S1 open, RCS lets a trickle through the valve: the drain sits near 12 V if the harness is intact. Open S2 (a broken harness) and watch the drain fall to 0 V.",
  width: 16,
  height: 12,
  timeScale: 0.005,
  dt: 2e-6,
  components: [
    { id: "VBAT", type: "rail", x: 8, y: 1, value: 12 },
    { id: "S2", type: "switch", x: 8, y: 1, rot: 90, closed: true, label: "harness" },
    { id: "L1", type: "inductor", x: 8, y: 3, rot: 90, value: 50e-3, label: "valve coil" },
    { id: "RV", type: "resistor", x: 8, y: 5, rot: 90, value: 24 },
    { id: "D1", type: "diode", x: 11, y: 5, rot: 270 },
    { id: "RCS", type: "resistor", x: 13, y: 7, rot: 90, value: 10e3 },
    { id: "Q1", type: "nmos", x: 6, y: 8, value: 1.5, kp: 2 },
    { id: "B1", type: "battery", x: 1, y: 11, rot: 270, value: 3.3 },
    { id: "S1", type: "switch", x: 1, y: 8, closed: false, label: "FIRE" },
    { id: "RG", type: "resistor", x: 3, y: 8, value: 100 },
    { id: "RPD", type: "resistor", x: 5, y: 8, rot: 90, value: 100e3, flip: true },
    { id: "GND", type: "ground", x: 1, y: 11 },
    { id: "GND2", type: "ground", x: 5, y: 10 },
    { id: "GND3", type: "ground", x: 8, y: 9 },
  ],
  wires: [
    [1, 9, 1, 8],
    [5, 8, 6, 8],
    [11, 3, 11, 1],
    [11, 1, 8, 1],
    [11, 5, 11, 7],
    [8, 7, 13, 7],
    [8, 9, 13, 9],
  ],
  probes: [
    { id: "iv", label: "Valve current", part: "L1", kind: "current" },
    { id: "vd", label: "Drain (sense)", at: [8, 7], tag: "se" },
    { id: "vg", label: "Gate", at: [6, 8], hidden: true },
  ],
  scope: { traces: ["vd", "iv"] },
  controls: [
    { part: "S1", param: "closed", label: "S1 (FIRE)" },
    { part: "S2", param: "closed", label: "S2 (harness connected)" },
  ],
  goals: [
    { key: "valve-fired", label: "Open the valve: coil current above 0.45 A", test: (s) => s.i("L1") > 0.45 },
    {
      key: "continuity-open",
      label: "Detect a broken harness: drain below 1 V with S1 open",
      test: (s) => !s.closed("S1") && !s.closed("S2") && s.v([8, 7]) < 1,
    },
  ],
};

export default circuit;
