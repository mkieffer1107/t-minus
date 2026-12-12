import type { CircuitSpec } from "../sim/types";

/** A floating MOSFET gate keeps its charge: what a valve driver does while the microcontroller is in reset. */
const circuit: CircuitSpec = {
  title: "Why the gate needs a pull-down",
  description:
    "B1 and S1 are a microcontroller pin: closed, the pin drives 3.3 V; open, the pin is high-impedance, as it is during reset or before the firmware configures it. CG is the MOSFET's own gate capacitance. Open S1: with no pull-down the gate keeps its charge and the valve stays on. Close S1, close S2 to fit the 100 kΩ pull-down, and open S1 again.",
  width: 15,
  height: 10,
  timeScale: 0.001,
  dt: 1e-6,
  components: [
    { id: "B1", type: "battery", x: 1, y: 8, rot: 270, value: 3.3 },
    { id: "S1", type: "switch", x: 1, y: 4, closed: true },
    { id: "RG", type: "resistor", x: 3, y: 4, value: 100 },
    { id: "S2", type: "switch", x: 6, y: 4, rot: 90, closed: false },
    { id: "RPD", type: "resistor", x: 6, y: 6, rot: 90, value: 100e3, flip: true },
    { id: "CG", type: "capacitor", x: 8, y: 4, rot: 90, value: 2e-9, label: "2 nF gate" },
    { id: "Q1", type: "nmos", x: 9, y: 4, value: 1.5, kp: 2 },
    { id: "RV", type: "resistor", x: 11, y: 1, rot: 90, value: 24, label: "valve 24 Ω" },
    { id: "VBAT", type: "rail", x: 11, y: 1, value: 12 },
    { id: "GND", type: "ground", x: 1, y: 8 },
  ],
  wires: [
    [1, 6, 1, 4],
    [5, 4, 9, 4],
    [8, 6, 8, 8],
    [11, 5, 11, 8],
    [11, 8, 1, 8],
  ],
  probes: [
    { id: "vg", label: "Gate", at: [9, 4], tag: "nw" },
    { id: "iv", label: "Valve current", part: "RV", kind: "current" },
  ],
  scope: { traces: ["vg", "iv"], window: 0.002 },
  controls: [
    { part: "S1", param: "closed", label: "S1 (pin driving high)" },
    { part: "S2", param: "closed", label: "S2 (pull-down fitted)" },
  ],
  goals: [
    {
      key: "gate-floating-on",
      label: "Let go of the gate with no pull-down: valve still on",
      test: (s) => !s.closed("S1") && !s.closed("S2") && s.i("RV") > 0.3,
    },
    {
      key: "gate-pulldown-off",
      label: "Let go of the gate with the pull-down fitted: valve off",
      test: (s) => !s.closed("S1") && s.closed("S2") && s.i("RV") < 0.001,
    },
  ],
};

export default circuit;
