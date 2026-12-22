import type { CircuitSpec } from "../sim/types";

/** Non-inverting amplifier: gain 1 + Rf/Rg, clipping at the supply rails. */
const circuit: CircuitSpec = {
  title: "Non-inverting amplifier",
  description:
    "The op-amp adjusts its output until its two inputs are equal, so Vout = Vin · (1 + Rf/Rg), a gain of 11 at first. Change Rf and Rg and compare the amplitudes. Push the gain or the input up and the output clips flat at the ±12 V rails.",
  width: 12,
  height: 10,
  timeScale: 0.004,
  components: [
    { id: "U1", type: "opamp", x: 4, y: 4, vmax: 12, vmin: -12 },
    { id: "V1", type: "sine", x: 4, y: 9, rot: 270, value: 0.5, frequency: 500 },
    { id: "Rg", type: "resistor", x: 2, y: 3, rot: 90, value: 1e3 },
    { id: "Rf", type: "resistor", x: 4, y: 1, value: 10e3 },
    { id: "GND1", type: "ground", x: 4, y: 9 },
    { id: "GND2", type: "ground", x: 2, y: 5 },
  ],
  wires: [
    [4, 7, 4, 5],
    [4, 3, 2, 3],
    [4, 3, 4, 1],
    [6, 1, 8, 1],
    [8, 1, 8, 4],
    [7, 4, 8, 4],
    [8, 4, 9, 4],
  ],
  probes: [
    { id: "vin", label: "Vin", at: [4, 6] },
    { id: "vout", label: "Vout", at: [9, 4] },
    { id: "ain", label: "Input amplitude", at: [4, 6], stat: "amplitude" },
    { id: "aout", label: "Output amplitude", at: [9, 4], stat: "amplitude" },
  ],
  scope: { traces: ["vin", "vout"] },
  controls: [
    { part: "Rf", label: "Rf", min: 1e3, max: 100e3, log: true },
    { part: "Rg", label: "Rg", min: 100, max: 100e3, log: true },
    { part: "V1", label: "Input amplitude", min: 0, max: 2 },
  ],
  goals: [
    {
      key: "opamp-gain-5",
      label: "Set a gain of 5 (output amplitude 5× the input, ±5%)",
      test: (s) => {
        const a = s.probe("ain");
        const g = a > 0.01 ? s.probe("aout") / a : 0;
        return Math.abs(g - 5) < 0.25;
      },
      hold: 1,
    },
  ],
};

export default circuit;
