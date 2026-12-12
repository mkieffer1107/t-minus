import type { CircuitSpec } from "../sim/types";

/** An LED needs a series resistor. Also the widget's default circuit. */
const circuit: CircuitSpec = {
  title: "An LED and its resistor",
  description:
    "The resistor sets the LED's current. Lower it until the LED glows properly (5–20 mA), but not so far that the current passes the LED's 30 mA rating. Click the switch to turn it off and on. Notice the LED's voltage hardly changes while its current changes a lot.",
  width: 9,
  height: 7,
  components: [
    { id: "B1", type: "battery", x: 1, y: 5, rot: 270, value: 5 },
    { id: "S1", type: "switch", x: 1, y: 1, closed: true },
    { id: "R1", type: "resistor", x: 4, y: 1, value: 1000 },
    { id: "D1", type: "led", x: 7, y: 1, rot: 90, color: "red" },
    { id: "GND", type: "ground", x: 1, y: 5 },
  ],
  wires: [
    [1, 3, 1, 1],
    [3, 1, 4, 1],
    [6, 1, 7, 1],
    [7, 3, 7, 5],
    [7, 5, 1, 5],
  ],
  probes: [
    { id: "iled", label: "LED current", part: "D1", kind: "current" },
    { id: "vled", label: "LED voltage", part: "D1", kind: "voltage" },
    { id: "vr", label: "V across R1", part: "R1", kind: "voltage" },
  ],
  controls: [
    { part: "R1", label: "Resistor", min: 47, max: 10e3, log: true },
    { part: "D1", param: "color", label: "LED color" },
  ],
  goals: [
    {
      key: "led-current",
      label: "Set the LED current between 5 mA and 20 mA",
      test: (s) => s.i("D1") >= 0.005 && s.i("D1") <= 0.02,
    },
  ],
};

export default circuit;
