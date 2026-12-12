import type { CircuitSpec } from "../sim/types";

/** An emitter follower: the output copies the input less one VBE, but the source supplies only the base current. */
const circuit: CircuitSpec = {
  title: "Emitter follower (buffer)",
  description:
    "B1 with its 10 kΩ source resistance RS stands for a weak signal, such as a divider. Q1 copies the base voltage to the emitter, about 0.7 V lower, and the 12 V rail supplies the load. Compare the load current with IB: the source provides only about 1/101 of it. Drag the input, then lower the load toward 100 Ω and watch Vout start to sag as even the reduced base current loads RS.",
  width: 10,
  height: 9,
  components: [
    { id: "B1", type: "battery", x: 1, y: 7, rot: 270, value: 5 },
    { id: "RS", type: "resistor", x: 2, y: 4, value: 10e3 },
    { id: "Q1", type: "npn", x: 5, y: 4, value: 100 },
    { id: "VCC", type: "rail", x: 7, y: 1, value: 12 },
    { id: "RL", type: "resistor", x: 7, y: 5, rot: 90, value: 1000, label: "load" },
    { id: "GND", type: "ground", x: 1, y: 7 },
  ],
  wires: [
    [1, 5, 1, 4],
    [1, 4, 2, 4],
    [4, 4, 5, 4],
    [7, 1, 7, 3],
    [7, 7, 1, 7],
  ],
  probes: [
    { id: "vin", label: "Vin", at: [1, 5], tag: "nw" },
    { id: "vout", label: "Vout", at: [7, 5], tag: "se" },
    { id: "ib", label: "IB", part: "Q1", kind: "current", terminal: "b" },
    { id: "il", label: "Load current", part: "RL", kind: "current" },
  ],
  controls: [
    { part: "B1", label: "Input voltage", min: 0, max: 10 },
    { part: "RL", label: "Load", min: 22, max: 10e3, log: true },
  ],
};

export default circuit;
