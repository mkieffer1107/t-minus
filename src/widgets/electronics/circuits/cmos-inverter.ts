import type { CircuitSpec } from "../sim/types";

/** A CMOS inverter: one P-MOSFET pulls up, one N-MOSFET pulls down; only one is on at a time. */
const circuit: CircuitSpec = {
  title: "CMOS inverter",
  description:
    "Both gates are driven by Vin. Near 0 V the P-MOSFET (top) is on and the N-MOSFET off, so Vout is pulled to 5 V; near 5 V it is the other way around. Either way no path exists from the supply to ground, and the supply current is zero. Sweep Vin slowly and watch the supply current: it flows only in the middle, while both transistors are partly on. C1 stands in for the gates this inverter drives.",
  width: 12,
  height: 9,
  startDC: true,
  components: [
    { id: "VDD", type: "rail", x: 6, y: 1, value: 5 },
    { id: "QP", type: "pmos", x: 4, y: 3, value: 1.5, kp: 0.002 },
    { id: "QN", type: "nmos", x: 4, y: 6, value: 1.5, kp: 0.002 },
    { id: "VIN", type: "battery", x: 1, y: 7, rot: 270, value: 0, label: "input" },
    { id: "C1", type: "capacitor", x: 9, y: 4, rot: 90, value: 1e-9, label: "load 1 nF" },
    { id: "GND1", type: "ground", x: 1, y: 7 },
    { id: "GND2", type: "ground", x: 6, y: 7 },
    { id: "GND3", type: "ground", x: 9, y: 6 },
  ],
  wires: [
    [6, 1, 6, 2],
    [6, 4, 6, 5],
    [4, 3, 4, 6],
    [1, 5, 1, 4],
    [1, 4, 4, 4],
    [6, 4, 9, 4],
  ],
  probes: [
    { id: "vin", label: "Vin", at: [1, 4], tag: "se" },
    { id: "vout", label: "Vout", at: [8, 4] },
    { id: "idd", label: "Supply current", part: "VDD", kind: "current" },
  ],
  controls: [{ part: "VIN", label: "Input voltage Vin", min: 0, max: 5 }],
  goals: [
    {
      key: "cmos-shoot-through",
      label: "Find the input voltage where the supply current peaks (above 0.75 mA)",
      test: (s) => s.i("VDD") > 0.75e-3,
    },
  ],
};

export default circuit;
