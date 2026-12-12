import type { CircuitSpec } from "../sim/types";

/** A small base current switches a larger collector current. */
const circuit: CircuitSpec = {
  title: "NPN transistor as a switch",
  description:
    "Close the base switch: a small base current lets a collector current β times larger flow through the LED. With RB = 100 kΩ the transistor is only partly on (VCE is large, the LED is dim). Lower RB until VCE falls below 0.2 V (saturated, fully on) and notice that IC stops growing.",
  width: 10,
  height: 9,
  components: [
    { id: "VCC1", type: "rail", x: 1, y: 6, value: 5 },
    { id: "S1", type: "switch", x: 1, y: 6, closed: false },
    { id: "RB", type: "resistor", x: 3, y: 6, value: 100e3 },
    { id: "Q1", type: "npn", x: 5, y: 6, value: 100 },
    { id: "D1", type: "led", x: 7, y: 3, rot: 90, color: "green" },
    { id: "RC", type: "resistor", x: 7, y: 1, rot: 90, value: 330 },
    { id: "VCC2", type: "rail", x: 7, y: 1, value: 5 },
    { id: "GND", type: "ground", x: 7, y: 7 },
  ],
  wires: [],
  probes: [
    { id: "ib", label: "IB", part: "Q1", kind: "current", terminal: "b" },
    { id: "ic", label: "IC", part: "Q1", kind: "current" },
    { id: "vce", label: "VCE", part: "Q1", kind: "voltage" },
  ],
  controls: [
    { part: "S1", param: "closed", label: "Base switch" },
    { part: "RB", label: "RB", min: 1e3, max: 1e6, log: true },
  ],
  goals: [
    {
      key: "npn-saturated",
      label: "Saturate the transistor: VCE below 0.2 V",
      test: (s) => s.closed("S1") && s.v("Q1") < 0.2 && s.i("Q1") > 0.004,
    },
  ],
};

export default circuit;
