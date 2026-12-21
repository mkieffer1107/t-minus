import type { CircuitSpec } from "../sim/types";

/** An RC high-pass filter: blocks DC and low frequencies, passes high ones; corner at 1/(2πRC). */
const circuit: CircuitSpec = {
  title: "RC high-pass filter",
  description:
    "The same R and C as the low-pass, swapped around: now the capacitor is in series and the output is taken across R1. Sweep the frequency up from 300 Hz. Below fc = 1/(2πRC), 1 kHz at first, the output shrinks (÷10 per decade) and leads the input; above it the output follows the input. Find the frequency where the output amplitude is 0.707 of the input.",
  width: 10,
  height: 7,
  timeScale: 0.002,
  dt: 1e-6,
  components: [
    { id: "V1", type: "sine", x: 1, y: 5, rot: 270, value: 1, frequency: 300 },
    { id: "C1", type: "capacitor", x: 1, y: 1, value: 100e-9 },
    { id: "R1", type: "resistor", x: 5, y: 1, rot: 90, value: 1600 },
    { id: "GND", type: "ground", x: 1, y: 5 },
  ],
  wires: [
    [1, 3, 1, 1],
    [3, 1, 5, 1],
    [5, 3, 5, 5],
    [5, 5, 1, 5],
    [5, 1, 7, 1],
  ],
  probes: [
    { id: "vin", label: "Vin", at: [1, 2] },
    { id: "vout", label: "Vout", at: [7, 1] },
    { id: "ain", label: "Input amplitude", at: [1, 2], stat: "amplitude" },
    { id: "aout", label: "Output amplitude", at: [7, 1], stat: "amplitude" },
  ],
  scope: { traces: ["vin", "vout"] },
  controls: [
    { part: "V1", param: "frequency", label: "Frequency", min: 200, max: 20e3, log: true },
    { part: "R1", label: "R", min: 100, max: 100e3, log: true },
    { part: "C1", label: "C", min: 1e-9, max: 10e-6, log: true },
  ],
  goals: [
    {
      key: "rc-highpass-corner",
      label: "Find the corner: output amplitude 0.68–0.74 × input",
      test: (s) => {
        const a = s.probe("ain");
        const r = a > 0.05 ? s.probe("aout") / a : 0;
        return r > 0.68 && r < 0.74;
      },
      // longer than half a period at 200 Hz: after a move the amplitude read-out passes through this range on its way
      hold: 1.5,
    },
  ],
};

export default circuit;
