import type { CircuitSpec } from "../sim/types";

/** An H-bridge built from two changeover switches: each leg ties one motor terminal to +12 V or to ground. */
const circuit: CircuitSpec = {
  title: "An H-bridge reverses a motor",
  description:
    "S1 and S2 are the two legs of an H-bridge: each ties one end of the motor (RM and LM) to +12 V or to ground. Left high and right low drives current one way; flip both and it flows the other way. Put both legs on the same side and the coil's current circulates through the bridge and dies away: that is braking. A changeover switch can never connect +12 V straight to ground, but a leg made of two transistors can, if both are on at once.",
  width: 14,
  height: 11,
  timeScale: 0.002,
  components: [
    { id: "B1", type: "battery", x: 1, y: 9, rot: 270, value: 12 },
    { id: "S1", type: "spdt", x: 5, y: 5, rot: 180, closed: true },
    { id: "RM", type: "resistor", x: 5, y: 5, value: 4, label: "motor 4 Ω" },
    { id: "LM", type: "inductor", x: 7, y: 5, value: 2e-3, label: "2 mH" },
    { id: "S2", type: "spdt", x: 10, y: 5, flip: true, closed: false },
    { id: "GND", type: "ground", x: 1, y: 9 },
  ],
  wires: [
    [1, 7, 1, 1],
    [1, 1, 12, 1],
    [1, 9, 12, 9],
    [3, 4, 3, 1],
    [3, 6, 3, 9],
    [9, 5, 10, 5],
    [12, 4, 12, 1],
    [12, 6, 12, 9],
  ],
  probes: [
    { id: "im", label: "Motor current", part: "RM", kind: "current" },
    { id: "vab", label: "VA − VB", at: [5, 5], ref: [9, 5], hidden: true },
  ],
  scope: { traces: ["im"], window: 0.004 },
  controls: [
    { part: "S1", param: "closed", label: "Left leg to +12 V" },
    { part: "S2", param: "closed", label: "Right leg to +12 V" },
  ],
  goals: [
    {
      key: "h-bridge-reversed",
      label: "Reverse the motor: current below −2 A",
      test: (s) => s.i("RM") < -2,
    },
  ],
};

export default circuit;
