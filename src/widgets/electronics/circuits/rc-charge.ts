import type { CircuitSpec } from "../sim/types";

/** Charging and discharging a capacitor through a resistor: τ = RC. */
const circuit: CircuitSpec = {
  title: "Charging a capacitor",
  description:
    "Click the switch to connect the capacitor to the battery, then back to ground to discharge it. After one time constant τ = RC (1 s for 10 kΩ and 100 µF) it has covered 63% of the way; after 5τ it is essentially done. The current is largest at the start and dies away.",
  width: 11,
  height: 9,
  timeScale: 1,
  components: [
    { id: "B1", type: "battery", x: 1, y: 7, rot: 270, value: 5 },
    { id: "S1", type: "spdt", x: 5, y: 2, rot: 180, flip: true, closed: true },
    { id: "R1", type: "resistor", x: 5, y: 2, value: 10e3 },
    { id: "C1", type: "capacitor", x: 8, y: 2, rot: 90, value: 100e-6 },
    { id: "GND", type: "ground", x: 1, y: 7 },
  ],
  wires: [
    [1, 5, 1, 1],
    [1, 1, 3, 1],
    [3, 3, 3, 7],
    [7, 2, 8, 2],
    [8, 4, 8, 7],
    [8, 7, 1, 7],
  ],
  probes: [
    { id: "vc", label: "VC", part: "C1", kind: "voltage" },
    { id: "i", label: "Current", part: "R1", kind: "current" },
  ],
  scope: { traces: ["vc", "i"], window: 6 },
  controls: [
    { part: "S1", param: "closed", label: "Switch to ground (discharge)" },
    { part: "R1", label: "R", min: 1e3, max: 100e3, log: true },
    { part: "C1", label: "C", min: 10e-6, max: 1000e-6, log: true },
  ],
  goals: [
    {
      key: "rc-one-tau",
      label: "Charge the capacitor to 63% of the battery voltage",
      test: (s) => s.v("C1") >= 0.632 * s.param("B1"),
      hold: 0,
    },
  ],
};

export default circuit;
