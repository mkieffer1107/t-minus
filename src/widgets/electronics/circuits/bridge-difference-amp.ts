import type { CircuitSpec } from "../sim/types";

/** A strain-gauge bridge read by a difference amplifier, output centred on a 2.5 V reference for a 0–5 V ADC. */
const circuit: CircuitSpec = {
  title: "Bridge sensor and difference amplifier",
  description:
    "Four 1 kΩ arms make a balanced bridge; the gauge arm RG grows by ΔR when it is stretched. The difference amplifier multiplies the few-millivolt bridge output by about 100 and adds it to the reference (2.5 V at first), so the output suits a 0–5 V ADC. Drag ΔR and watch the bridge output and Vout.",
  width: 21,
  height: 13,
  components: [
    { id: "VEX", type: "rail", x: 4, y: 2, value: 5 },
    { id: "R1", type: "resistor", x: 3, y: 2, rot: 90, value: 1e3 },
    { id: "R2", type: "resistor", x: 3, y: 6, rot: 90, value: 1e3 },
    { id: "RG", type: "resistor", x: 6, y: 2, rot: 90, value: 1e3, label: "gauge 1 kΩ" },
    { id: "DR", type: "resistor", x: 6, y: 4, rot: 90, value: 0.01, label: "ΔR" },
    { id: "R3", type: "resistor", x: 6, y: 6, rot: 90, value: 1e3 },
    { id: "Ra1", type: "resistor", x: 8, y: 6, value: 10e3 },
    { id: "Rf1", type: "resistor", x: 10, y: 4, value: 1e6 },
    { id: "Ra2", type: "resistor", x: 8, y: 8, value: 10e3 },
    { id: "Rf2", type: "resistor", x: 10, y: 8, rot: 90, value: 1e6 },
    { id: "VREF", type: "battery", x: 10, y: 12, rot: 270, value: 2.5, label: "ref" },
    { id: "U1", type: "opamp", x: 11, y: 7, vmax: 5, vmin: 0 },
    { id: "GND1", type: "ground", x: 4, y: 8 },
    { id: "GND2", type: "ground", x: 10, y: 12 },
  ],
  wires: [
    [3, 2, 6, 2],
    [3, 4, 3, 6],
    [3, 8, 6, 8],
    [6, 6, 8, 6],
    [10, 6, 11, 6],
    [10, 6, 10, 4],
    [12, 4, 16, 4],
    [16, 4, 16, 7],
    [14, 7, 16, 7],
    [16, 7, 17, 7],
    [3, 5, 2, 5],
    [2, 5, 2, 10],
    [2, 10, 8, 10],
    [8, 10, 8, 8],
    [10, 8, 11, 8],
  ],
  probes: [
    { id: "vbr", label: "Bridge output", at: [2, 10], ref: [6, 6], tag: "se" },
    { id: "vout", label: "Vout", at: [17, 7], tag: "sw" },
    { id: "va", label: "Left mid-point", at: [3, 4], hidden: true },
    { id: "vb", label: "Right mid-point", at: [7, 6], hidden: true },
  ],
  controls: [
    { part: "DR", label: "ΔR (strain)", min: 0.01, max: 20, log: true },
    { part: "VREF", label: "Reference", min: 0, max: 5 },
  ],
  goals: [
    {
      key: "bridge-read",
      label: "Strain the gauge until Vout reaches 3.5 V (±0.1 V)",
      test: (s) => s.param("DR") > 1 && Math.abs(s.v([17, 7]) - 3.5) < 0.1,
      hold: 0.5,
    },
  ],
};

export default circuit;
