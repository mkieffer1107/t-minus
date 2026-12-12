import type { CircuitSpec } from "../sim/types";

/** A bulk capacitor keeps a load running for a short while after its supply drops out. */
const circuit: CircuitSpec = {
  title: "Riding through a brown-out",
  description:
    "RL stands for a flight computer drawing about 50 mA from 5 V; C1 is its bulk capacitor. Open S1 to cut the supply and watch Vload on the scope: the capacitor carries the load, sagging exponentially with τ = RL·C1. Close S1 to recover. Try a bigger C1 and see how much longer the load survives.",
  width: 13,
  height: 7,
  timeScale: 0.25,
  dt: 1e-4,
  startDC: true,
  components: [
    { id: "B1", type: "battery", x: 1, y: 5, rot: 270, value: 5 },
    { id: "S1", type: "switch", x: 1, y: 1, closed: true },
    { id: "RS", type: "resistor", x: 3, y: 1, value: 1, label: "1 Ω supply" },
    { id: "C1", type: "capacitor", x: 6, y: 1, rot: 90, value: 1000e-6 },
    { id: "RL", type: "resistor", x: 10, y: 1, rot: 90, value: 100, label: "100 Ω load" },
    { id: "GND", type: "ground", x: 1, y: 5 },
  ],
  wires: [
    [1, 3, 1, 1],
    [5, 1, 10, 1],
    [6, 3, 6, 5],
    [10, 3, 10, 5],
    [10, 5, 1, 5],
  ],
  probes: [
    { id: "vload", label: "Vload", part: "RL", kind: "voltage" },
    { id: "iload", label: "Load current", part: "RL", kind: "current" },
    { id: "ic", label: "C1 current", part: "C1", kind: "current" },
  ],
  scope: { traces: ["vload"], window: 0.5 },
  controls: [
    { part: "S1", param: "closed", label: "S1 (supply connected)" },
    { part: "C1", label: "C1", min: 10e-6, max: 10e-3, log: true },
  ],
};

export default circuit;
