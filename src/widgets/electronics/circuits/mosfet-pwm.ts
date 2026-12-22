import type { CircuitSpec } from "../sim/types";

/** Low-side MOSFET switching a motor with PWM; the flyback diode carries the current while the switch is off. */
const circuit: CircuitSpec = {
  title: "PWM motor drive with a MOSFET",
  description:
    "The square wave switches the MOSFET fully on and off, a thousand times a second at first. The motor's inductance smooths the current (better the faster the switching), so the motor feels the average: change the duty cycle and the average current follows. While the MOSFET is off, the current keeps flowing around through the flyback diode.",
  width: 12,
  height: 10,
  timeScale: 0.002,
  dt: 2e-6,
  components: [
    { id: "V1", type: "square", x: 1, y: 8, rot: 270, value: 5, low: 0, frequency: 1000, duty: 0.25 },
    { id: "RG", type: "resistor", x: 1, y: 6, value: 100 },
    { id: "Q1", type: "nmos", x: 5, y: 6, value: 1.5, kp: 2 },
    { id: "L1", type: "inductor", x: 7, y: 1, rot: 90, value: 10e-3, label: "motor" },
    { id: "RM", type: "resistor", x: 7, y: 3, rot: 90, value: 10 },
    { id: "D1", type: "diode", x: 10, y: 5, rot: 270 },
    { id: "VCC", type: "rail", x: 7, y: 1, value: 12 },
    { id: "GND1", type: "ground", x: 1, y: 8 },
    { id: "GND2", type: "ground", x: 7, y: 7 },
  ],
  wires: [
    [3, 6, 5, 6],
    [10, 3, 10, 1],
    [10, 1, 7, 1],
    [7, 5, 10, 5],
  ],
  probes: [
    { id: "vg", label: "Gate", at: [5, 6], tag: "nw" },
    { id: "im", label: "Motor current", part: "L1", kind: "current" },
    { id: "iavg", label: "Average current", part: "L1", kind: "current", stat: "mean" },
    { id: "vd", label: "Drain", at: [7, 5], hidden: true },
  ],
  scope: { traces: ["vg", "im"] },
  controls: [
    { part: "V1", param: "duty", label: "Duty cycle", min: 0, max: 1 },
    { part: "V1", param: "frequency", label: "PWM frequency", min: 100, max: 20e3, log: true },
  ],
  goals: [
    {
      key: "pwm-average",
      label: "Set the average motor current to 0.9 A (±0.05 A)",
      test: (s) => Math.abs(s.probe("iavg") - 0.9) < 0.05,
      // longer than the average, which looks back over four seconds of watching, takes to pass through this range on its way
      hold: 2,
    },
  ],
};

export default circuit;
