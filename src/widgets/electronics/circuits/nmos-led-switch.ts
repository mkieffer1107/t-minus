import type { CircuitSpec } from "../sim/types";

/** The simplest MOSFET low-side switch: a pin drives the gate, a pull-down holds it off, an LED is the load. */
const circuit: CircuitSpec = {
  title: "N-MOSFET low-side switch",
  description:
    "B1 and S1 are a microcontroller pin; RPD holds the gate at 0 V when the pin is not driving. Close S1: the gate goes to 3.3 V, Q1 turns on and VDS falls to a few millivolts. Then drag the pin voltage down slowly from 3.3 V and find where the LED goes out: that is near the threshold, 1.5 V for this model.",
  width: 11,
  height: 10,
  components: [
    { id: "VCC", type: "rail", x: 8, y: 1, value: 5 },
    { id: "RD", type: "resistor", x: 8, y: 1, rot: 90, value: 220 },
    { id: "D1", type: "led", x: 8, y: 3, rot: 90, color: "red" },
    { id: "Q1", type: "nmos", x: 6, y: 6, value: 1.5, kp: 2 },
    { id: "B1", type: "battery", x: 1, y: 9, rot: 270, value: 3.3 },
    { id: "S1", type: "switch", x: 1, y: 6, closed: false },
    { id: "RG", type: "resistor", x: 3, y: 6, value: 220 },
    { id: "RPD", type: "resistor", x: 5, y: 6, rot: 90, value: 100e3, flip: true },
    { id: "GND", type: "ground", x: 1, y: 9 },
    { id: "GND2", type: "ground", x: 5, y: 8 },
    { id: "GND3", type: "ground", x: 8, y: 7 },
  ],
  wires: [
    [1, 7, 1, 6],
    [5, 6, 6, 6],
  ],
  probes: [
    { id: "id", label: "ID", part: "Q1", kind: "current" },
    { id: "vds", label: "VDS", part: "Q1", kind: "voltage" },
    { id: "vgs", label: "VGS", at: [6, 6], tag: "nw" },
  ],
  controls: [
    { part: "S1", param: "closed", label: "S1 (pin high)" },
    { part: "B1", label: "Pin voltage", min: 0, max: 5 },
    { part: "RD", label: "RD", min: 47, max: 10e3, log: true },
  ],
  goals: [
    {
      key: "nmos-on",
      label: "Turn Q1 fully on: VDS below 50 mV with the LED lit",
      test: (s) => s.closed("S1") && s.v("Q1") < 0.05 && s.i("Q1") > 0.005,
    },
  ],
};

export default circuit;
