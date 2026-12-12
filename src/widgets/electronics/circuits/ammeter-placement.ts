import type { CircuitSpec } from "../sim/types";

/** An ammeter is a near-zero resistance: in series it reads the current; across a source it is a short. */
const circuit: CircuitSpec = {
  title: "Where the ammeter goes",
  description:
    "RA is the multimeter on its current range: inside it is a shunt of about 1 Ω. Wired in series with R1 it reads the circuit's 5 mA and changes almost nothing. Click S1 to move it across the battery instead and watch the reading and the power in the meter.",
  width: 12,
  height: 8,
  components: [
    { id: "B1", type: "battery", x: 1, y: 6, rot: 270, value: 5 },
    { id: "RA", type: "resistor", x: 2, y: 2, value: 1, label: "ammeter 1 Ω" },
    { id: "S1", type: "spdt", x: 5, y: 2, closed: false },
    { id: "R1", type: "resistor", x: 9, y: 1, rot: 90, value: 1000 },
    { id: "GND", type: "ground", x: 1, y: 6 },
  ],
  wires: [
    [1, 4, 1, 2],
    [1, 2, 2, 2],
    [4, 2, 5, 2],
    [7, 1, 9, 1],
    [9, 3, 9, 6],
    [7, 3, 7, 6],
    [9, 6, 1, 6],
  ],
  probes: [
    { id: "ia", label: "Ammeter reading", part: "RA", kind: "current" },
    { id: "pa", label: "Power in the meter", part: "RA", kind: "power" },
    { id: "vr", label: "V across R1", part: "R1", kind: "voltage" },
  ],
  controls: [
    { part: "S1", param: "closed", label: "Ammeter across the battery (the mistake)" },
    { part: "R1", label: "R1", min: 100, max: 10e3, log: true },
  ],
  goals: [
    {
      key: "ammeter-short-seen",
      label: "Put the ammeter across the battery and read the current",
      test: (s) => s.closed("S1") && s.i("RA") > 1,
    },
  ],
};

export default circuit;
