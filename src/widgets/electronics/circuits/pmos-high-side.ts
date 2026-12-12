import type { CircuitSpec } from "../sim/types";

/** A P-MOSFET high-side switch, its gate pulled up to the battery and pulled down by a small N-MOSFET. */
const circuit: CircuitSpec = {
  title: "High-side switch with a P-MOSFET",
  description:
    "Q1 sits between the 12 V battery and the load, so the load's lower end stays at ground. RPU holds Q1's gate at 12 V (VGS = 0, off). Close S1 (the microcontroller pin going high) and Q2 pulls the gate to ground: VGS = −12 V and Q1 turns fully on. Watch the VGS read-out: a 3.3 V pin could never take the gate high enough to turn Q1 off on its own.",
  width: 11,
  height: 10,
  components: [
    { id: "VBAT", type: "rail", x: 8, y: 1, value: 12 },
    { id: "RPU", type: "resistor", x: 6, y: 3, rot: 270, value: 10e3, flip: true },
    { id: "Q1", type: "pmos", x: 6, y: 3, value: 1.5, kp: 2 },
    { id: "RL", type: "resistor", x: 8, y: 4, rot: 90, value: 24, label: "load 24 Ω" },
    { id: "Q2", type: "nmos", x: 4, y: 7, value: 1.5, kp: 0.2 },
    { id: "B1", type: "battery", x: 1, y: 9, rot: 270, value: 3.3 },
    { id: "S1", type: "switch", x: 1, y: 7, closed: false },
    { id: "RPD", type: "resistor", x: 3, y: 7, rot: 90, value: 100e3 },
    { id: "GND", type: "ground", x: 1, y: 9 },
    { id: "GND2", type: "ground", x: 6, y: 8 },
    { id: "GND3", type: "ground", x: 8, y: 6 },
  ],
  wires: [
    [6, 1, 8, 1],
    [8, 1, 8, 2],
    [6, 3, 6, 6],
    [3, 7, 4, 7],
    [3, 9, 1, 9],
  ],
  probes: [
    { id: "il", label: "Load current", part: "RL", kind: "current" },
    { id: "vgs", label: "VGS of Q1", at: [6, 3], ref: [8, 2], tag: "nw" },
    { id: "vload", label: "Load voltage", at: [8, 4] },
  ],
  controls: [{ part: "S1", param: "closed", label: "S1 (pin high)" }],
};

export default circuit;
