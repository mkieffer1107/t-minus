import type { CircuitSpec } from "../sim/types";

/** Inverting amplifier: gain −Rf/Rin, the − input held at a virtual ground. */
const circuit: CircuitSpec = {
  title: "Inverting amplifier",
  description:
    "The + input is grounded, so feedback holds the −\u00a0input at 0 V too: a virtual ground. All of Rin's current must then flow on through Rf, which gives Vout = −Vin · Rf/Rin: the output is upside down. Change Rf and Rin and watch the gain and the inverted phase on the scope. All this holds as long as the output stays within its ±12 V rails.",
  width: 12,
  height: 9,
  timeScale: 0.004,
  components: [
    { id: "U1", type: "opamp", x: 4, y: 4, vmax: 12, vmin: -12 },
    { id: "V1", type: "sine", x: 1, y: 7, rot: 270, value: 0.5, frequency: 500 },
    { id: "Rin", type: "resistor", x: 2, y: 3, value: 10e3 },
    { id: "Rf", type: "resistor", x: 4, y: 1, value: 22e3 },
    { id: "GND1", type: "ground", x: 1, y: 7 },
    { id: "GND2", type: "ground", x: 4, y: 5 },
  ],
  wires: [
    [1, 5, 1, 3],
    [1, 3, 2, 3],
    [4, 3, 4, 1],
    [6, 1, 8, 1],
    [8, 1, 8, 4],
    [7, 4, 8, 4],
    [8, 4, 9, 4],
  ],
  probes: [
    { id: "vin", label: "Vin", at: [1, 4], tag: "se" },
    { id: "vout", label: "Vout", at: [9, 4] },
    { id: "vminus", label: "V at − input", at: [4, 3], tag: "nw", hidden: true },
    { id: "ain", label: "Input amplitude", at: [1, 4], stat: "amplitude" },
    { id: "aout", label: "Output amplitude", at: [9, 4], stat: "amplitude" },
  ],
  scope: { traces: ["vin", "vout"] },
  controls: [
    { part: "Rf", label: "Rf", min: 1e3, max: 220e3, log: true },
    { part: "Rin", label: "Rin", min: 1e3, max: 100e3, log: true },
    { part: "V1", label: "Input amplitude", min: 0, max: 2 },
  ],
  goals: [
    {
      key: "opamp-inverting-gain-10",
      label: "Set an inverting gain of 10 (output amplitude 10× the input, ±5%)",
      test: (s) => {
        const a = s.probe("ain");
        const g = a > 0.01 ? s.probe("aout") / a : 0;
        return Math.abs(g - 10) < 0.5;
      },
      hold: 1,
    },
  ],
};

export default circuit;
