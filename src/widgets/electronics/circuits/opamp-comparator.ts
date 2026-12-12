import type { CircuitSpec } from "../sim/types";

/** With no feedback, an op-amp compares its inputs and slams its output to a rail. */
const circuit: CircuitSpec = {
  title: "Op-amp comparator",
  description:
    "No feedback: the huge open-loop gain drives the output to the 5 V rail whenever Vin is above the threshold, and to 0 V when it is below. Move the threshold and watch the LED's on-time change.",
  width: 12,
  height: 10,
  timeScale: 1,
  components: [
    { id: "U1", type: "opamp", x: 4, y: 4, vmax: 5, vmin: 0 },
    { id: "V1", type: "sine", x: 4, y: 9, rot: 270, value: 2, frequency: 0.5 },
    { id: "B1", type: "battery", x: 2, y: 5, rot: 270, value: 1, label: "Vref" },
    { id: "R1", type: "resistor", x: 8, y: 4, value: 330 },
    { id: "D1", type: "led", x: 10, y: 4, rot: 90, color: "green" },
    { id: "GND1", type: "ground", x: 4, y: 9 },
    { id: "GND2", type: "ground", x: 2, y: 5 },
    { id: "GND3", type: "ground", x: 10, y: 6 },
  ],
  wires: [
    [4, 7, 4, 5],
    [4, 3, 2, 3],
    [7, 4, 8, 4],
  ],
  probes: [
    { id: "vin", label: "Vin", at: [4, 6] },
    { id: "vref", label: "Vref", at: [2, 3] },
    { id: "vout", label: "Vout", at: [7, 4], tag: "se" },
  ],
  scope: { traces: ["vin", "vref", "vout"], window: 4 },
  controls: [
    { part: "B1", label: "Threshold", min: 0, max: 3 },
    { part: "V1", label: "Input amplitude", min: 0, max: 3 },
  ],
};

export default circuit;
