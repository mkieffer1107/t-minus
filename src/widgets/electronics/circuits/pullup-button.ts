import type { CircuitSpec } from "../sim/types";

/** A push-button on an input pin with a pull-up resistor; RLEAK stands in for the pin's leakage. */
const circuit: CircuitSpec = {
  title: "A button with a pull-up",
  description:
    "R1 pulls the pin up to 3.3 V; pressing S1 shorts it to ground. Click S1 and watch the pin voltage and the current through R1. Then let go of it and make R1 huge: RLEAK (a 1 MΩ stand-in for the pin's leakage and noise pickup) starts to win, and the “high” level sags out of the valid range.",
  width: 11,
  height: 8,
  startDC: true,
  components: [
    { id: "VCC", type: "rail", x: 4, y: 1, value: 3.3 },
    { id: "R1", type: "resistor", x: 4, y: 1, rot: 90, value: 10e3, label: "pull-up" },
    { id: "S1", type: "switch", x: 2, y: 3, rot: 90, closed: false, label: "button" },
    { id: "RLEAK", type: "resistor", x: 7, y: 3, rot: 90, value: 1e6, label: "leak 1 MΩ" },
    { id: "GND1", type: "ground", x: 2, y: 5 },
    { id: "GND2", type: "ground", x: 7, y: 5 },
  ],
  wires: [
    [2, 3, 7, 3],
  ],
  probes: [
    { id: "vpin", label: "Pin voltage", at: [5, 3] },
    { id: "ipu", label: "Current in R1", part: "R1", kind: "current" },
  ],
  controls: [
    { part: "S1", param: "closed", label: "Press the button" },
    { part: "R1", label: "Pull-up R1", min: 1e3, max: 10e6, log: true },
  ],
};

export default circuit;
