import type { CircuitSpec } from "../sim/types";

/** A CMOS NAND gate: two P-MOSFETs in parallel pull up, two N-MOSFETs in series pull down. */
const circuit: CircuitSpec = {
  title: "CMOS NAND gate",
  description:
    "Flip the input switches A and B between 0 V and 5 V. The two N-MOSFETs (QNA, QNB) are in series, so the output is pulled low only when A and B are both high; the two P-MOSFETs (QPA, QPB) are in parallel, so either input low pulls it high. Check all four combinations against the NAND truth table, and watch the supply current stay at zero in every one.",
  width: 15,
  height: 12,
  startDC: true,
  components: [
    { id: "VDD", type: "rail", x: 5, y: 1, value: 5 },
    { id: "QPA", type: "pmos", x: 3, y: 3, value: 1.5, kp: 0.002 },
    { id: "QPB", type: "pmos", x: 11, y: 3, rot: 180, flip: true, value: 1.5, kp: 0.002 },
    { id: "QNA", type: "nmos", x: 3, y: 6, value: 1.5, kp: 0.002 },
    { id: "QNB", type: "nmos", x: 7, y: 9, rot: 180, flip: true, value: 1.5, kp: 0.002 },
    { id: "SA", type: "spdt", x: 3, y: 5, rot: 180, closed: false, label: "A" },
    { id: "SB", type: "spdt", x: 11, y: 6, flip: true, closed: false, label: "B" },
    { id: "VA", type: "rail", x: 1, y: 4, value: 5 },
    { id: "VB", type: "rail", x: 13, y: 5, value: 5 },
    { id: "C1", type: "capacitor", x: 7, y: 4, rot: 90, value: 1e-9, label: "load" },
    { id: "GND1", type: "ground", x: 5, y: 10 },
    { id: "GND2", type: "ground", x: 1, y: 6 },
    { id: "GND3", type: "ground", x: 13, y: 7 },
    { id: "GND4", type: "ground", x: 7, y: 6 },
  ],
  wires: [
    [5, 1, 5, 2],
    [5, 2, 9, 2],
    [5, 4, 9, 4],
    [5, 4, 5, 5],
    [5, 7, 5, 8],
    [3, 3, 3, 6],
    [11, 3, 11, 9],
    [11, 9, 7, 9],
  ],
  probes: [
    { id: "va", label: "A", at: [3, 3], tag: "nw" },
    { id: "vb", label: "B", at: [11, 9] },
    { id: "vout", label: "Output", at: [7, 4], tag: "se" },
    { id: "idd", label: "Supply current", part: "VDD", kind: "current" },
  ],
  controls: [
    { part: "SA", param: "closed", label: "Input A high" },
    { part: "SB", param: "closed", label: "Input B high" },
  ],
  goals: [
    {
      key: "nand-low",
      label: "Make the output go low",
      test: (s) => s.v([8, 4]) < 0.5,
    },
  ],
};

export default circuit;
