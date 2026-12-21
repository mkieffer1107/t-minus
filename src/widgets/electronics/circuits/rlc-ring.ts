import type { CircuitSpec } from "../sim/types";

/** A series RLC circuit driven by a square wave rings at f ≈ 1/(2π√(LC)) and decays at rate R/2L. */
const circuit: CircuitSpec = {
  title: "Series RLC ringing",
  description:
    "Each edge of the square wave kicks the LC pair into ringing at about 1/(2π√(LC)), 1.6 kHz at first; R drains the energy. Raise R until the overshoot just disappears (critical damping, R = 2√(L/C)); lower it and the ringing lasts longer.",
  width: 8,
  height: 7,
  timeScale: 0.01,
  dt: 3e-6,
  components: [
    { id: "V1", type: "square", x: 1, y: 5, rot: 270, value: 5, low: 0, frequency: 50 },
    { id: "R1", type: "resistor", x: 1, y: 1, value: 20 },
    { id: "L1", type: "inductor", x: 3, y: 1, value: 10e-3 },
    { id: "C1", type: "capacitor", x: 6, y: 1, rot: 90, value: 1e-6 },
    { id: "GND", type: "ground", x: 1, y: 5 },
  ],
  wires: [
    [1, 3, 1, 1],
    [5, 1, 6, 1],
    [6, 3, 6, 5],
    [6, 5, 1, 5],
  ],
  probes: [
    { id: "vin", label: "Vin", at: [1, 2] },
    { id: "vc", label: "VC", part: "C1", kind: "voltage" },
    { id: "il", label: "Current", part: "L1", kind: "current" },
  ],
  scope: { traces: ["vin", "vc"], window: 0.02 },
  controls: [
    { part: "R1", label: "R", min: 1, max: 1000, log: true },
    { part: "L1", label: "L", min: 1e-3, max: 100e-3, log: true },
    { part: "C1", label: "C", min: 100e-9, max: 10e-6, log: true },
  ],
  goals: [
    {
      key: "rlc-critical",
      label: "Find critical damping: R within 10% of 2√(L/C)",
      test: (s) => {
        const rc = 2 * Math.sqrt(s.param("L1") / s.param("C1"));
        return Math.abs(s.param("R1") - rc) < 0.1 * rc;
      },
    },
  ],
};

export default circuit;
