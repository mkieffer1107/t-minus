import type { CircuitSpec } from "../sim/types";

/** A diode passes only the positive half-cycles; a capacitor smooths what is left. */
const circuit: CircuitSpec = {
  title: "Half-wave rectifier",
  description:
    "The diode lets current through only while the input is about 0.7 V above the output, so the load sees positive humps. Switch in the smoothing capacitor: it charges on each peak and feeds the load in between. A bigger C or a lighter load (bigger R) means less ripple.",
  width: 10,
  height: 7,
  timeScale: 0.02,
  components: [
    { id: "V1", type: "sine", x: 1, y: 5, rot: 270, value: 10, frequency: 50 },
    { id: "D1", type: "diode", x: 1, y: 1 },
    { id: "S1", type: "switch", x: 4, y: 1, rot: 90, closed: false },
    { id: "C1", type: "capacitor", x: 4, y: 3, rot: 90, value: 100e-6 },
    { id: "RL", type: "resistor", x: 7, y: 1, rot: 90, value: 1000 },
    { id: "GND", type: "ground", x: 1, y: 5 },
  ],
  wires: [
    [1, 3, 1, 1],
    [3, 1, 7, 1],
    [7, 3, 7, 5],
    [7, 5, 1, 5],
  ],
  probes: [
    { id: "vin", label: "Vin", at: [1, 3] },
    { id: "vout", label: "Vout", at: [7, 1] },
    { id: "avg", label: "Average Vout", at: [7, 1], stat: "mean" },
    { id: "ripple", label: "Ripple (peak-to-peak)", at: [7, 1], stat: "pp" },
  ],
  scope: { traces: ["vin", "vout"] },
  controls: [
    { part: "S1", param: "closed", label: "Smoothing capacitor" },
    { part: "C1", label: "C", min: 1e-6, max: 1000e-6, log: true },
    { part: "RL", label: "Load", min: 100, max: 100e3, log: true },
  ],
};

export default circuit;
