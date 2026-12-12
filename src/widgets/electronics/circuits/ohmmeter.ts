import type { CircuitSpec } from "../sim/types";

/** An ohmmeter pushes a known test current and reads the voltage — so the part must be unpowered. */
const circuit: CircuitSpec = {
  title: "Inside an ohmmeter",
  description:
    "I1 is the meter's 1 mA test current; the meter divides the voltage it sees by that current, so 1 V on the read-out means 1 kΩ. Change RX and check. Then switch on Power the circuit (S1): battery B2 drives its own current through RX, against the meter's, and the “resistance” reads −3.3 kΩ. Nonsense: the part must be unpowered.",
  width: 12,
  height: 7,
  components: [
    { id: "I1", type: "isource", x: 1, y: 5, rot: 270, value: 1e-3, label: "meter 1 mA" },
    { id: "RX", type: "resistor", x: 4, y: 1, rot: 90, value: 4700 },
    { id: "S1", type: "switch", x: 6, y: 1, closed: false },
    { id: "B2", type: "battery", x: 9, y: 1, rot: 90, value: 5 },
    { id: "R2", type: "resistor", x: 9, y: 3, rot: 90, value: 1000 },
    { id: "GND", type: "ground", x: 1, y: 5 },
  ],
  wires: [
    [1, 3, 1, 1],
    [1, 1, 6, 1],
    [4, 3, 4, 5],
    [8, 1, 9, 1],
    [9, 5, 1, 5],
  ],
  probes: [
    { id: "vm", label: "Meter voltage (1 V = 1 kΩ)", part: "RX", kind: "voltage" },
    { id: "ix", label: "Current in RX", part: "RX", kind: "current" },
  ],
  controls: [
    { part: "RX", label: "RX (the part under test)", min: 100, max: 10e3, log: true },
    { part: "S1", param: "closed", label: "Power the circuit" },
  ],
};

export default circuit;
