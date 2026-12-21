import type { CircuitSpec } from "../sim/types";

/** PWM into an RC low-pass: the capacitor averages the pulses; ripple falls as RC grows, and so does the response speed. */
const circuit: CircuitSpec = {
  title: "Smoothing PWM with an RC filter",
  description:
    "A 0–5 V, 490 Hz PWM signal (like an Arduino's analogWrite) drives R1 and C1. The output sits at about duty × 5 V with a sawtooth ripple on top. Raise R1 or C1 until the ripple readout is below 50 mV peak-to-peak, then move the duty slider and watch how long the output now takes to follow.",
  width: 10,
  height: 7,
  timeScale: 0.05,
  dt: 2e-5,
  components: [
    { id: "V1", type: "square", x: 1, y: 5, rot: 270, value: 5, low: 0, frequency: 490, duty: 0.5 },
    { id: "R1", type: "resistor", x: 1, y: 1, value: 1000 },
    { id: "C1", type: "capacitor", x: 5, y: 1, rot: 90, value: 1e-6 },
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
    { id: "vin", label: "PWM", at: [1, 2] },
    { id: "vout", label: "Vout", at: [7, 1] },
    { id: "mean", label: "Average Vout", at: [7, 1], stat: "mean" },
    { id: "ripple", label: "Ripple (peak-to-peak)", at: [7, 1], stat: "pp" },
  ],
  scope: { traces: ["vin", "vout"], window: 0.01 },
  controls: [
    { part: "V1", param: "duty", label: "Duty cycle", min: 0, max: 1 },
    // with C at its least, RC is still over two time steps: shorter than that and the ripple reads more than the pulses' 5 V
    { part: "R1", label: "R", min: 470, max: 100e3, log: true },
    { part: "C1", label: "C", min: 100e-9, max: 100e-6, log: true },
  ],
  goals: [
    {
      key: "pwm-ripple-low",
      label: "Get the ripple below 50 mV peak-to-peak (duty between 20% and 80%)",
      test: (s) => {
        const d = s.param("V1", "duty");
        return d >= 0.2 && d <= 0.8 && s.probe("mean") > 0.5 && s.probe("ripple") < 0.05;
      },
      hold: 1,
    },
  ],
};

export default circuit;
