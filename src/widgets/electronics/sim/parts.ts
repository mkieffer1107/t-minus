/**
 * The parts catalogue: terminals, parameters and how each part becomes solver
 * devices. Shared by the simulation (circuit.ts) and the schematic drawing.
 */
import { Bjt, Capacitor, Device, Diode, Inductor, ISource, Mosfet, OpAmp, R_SERIES, Resistor, Switch, VSource, VT, type Wave } from "./engine";
import type { LedColor, PartSpec, PartType } from "./types";

export interface ParamDef {
  key: "value" | "frequency" | "duty" | "offset" | "phase" | "low" | "delay" | "vf" | "kp" | "gain" | "vmax" | "vmin";
  label: string;
  unit: string;
  def: number;
  /** Slider range. */
  min: number;
  max: number;
  log?: boolean;
  /** Snap slider values to the E24 series (resistors, capacitors, inductors). */
  e24?: boolean;
}

export interface TerminalDef {
  name: string;
  /** Offset from the part's position, in grid cells, before rotation. */
  x: number;
  y: number;
}

export interface PartDef {
  type: PartType;
  /** Human name for the palette and inspector. */
  name: string;
  /** Id prefix for new parts ("R" → R1, R2 …). */
  prefix: string;
  terminals: TerminalDef[];
  params: ParamDef[];
  /** Has a `closed` toggle. */
  toggle?: boolean;
  /** Shown in the palette. */
  palette?: boolean;
}

const two: TerminalDef[] = [
  { name: "a", x: 0, y: 0 },
  { name: "b", x: 2, y: 0 },
];

const V = (def: number, min = 0, max = 24, label = "Voltage"): ParamDef => ({ key: "value", label, unit: "V", def, min, max });

export const LED_VF: Record<LedColor, number> = { red: 1.9, orange: 2.0, yellow: 2.1, green: 2.2, blue: 3.0, white: 3.0 };
export const LED_COLORS: readonly LedColor[] = ["red", "orange", "yellow", "green", "blue", "white"];
/** Above this an LED is shown as overloaded. */
export const LED_IMAX = 0.03;

export const PARTS: Record<PartType, PartDef> = {
  ground: { type: "ground", name: "Ground", prefix: "GND", terminals: [{ name: "g", x: 0, y: 0 }], params: [], palette: true },
  rail: { type: "rail", name: "Supply rail", prefix: "VCC", terminals: [{ name: "a", x: 0, y: 0 }], params: [V(5, 0, 24)], palette: true },
  battery: { type: "battery", name: "Battery / DC source", prefix: "B", terminals: two, params: [V(5, 0, 24)], palette: true },
  sine: {
    type: "sine", name: "Sine source", prefix: "V", terminals: two, palette: true,
    params: [
      V(1, 0, 20, "Amplitude"),
      { key: "frequency", label: "Frequency", unit: "Hz", def: 1000, min: 1, max: 1e6, log: true },
      { key: "offset", label: "Offset", unit: "V", def: 0, min: -10, max: 10 },
      { key: "phase", label: "Phase", unit: "°", def: 0, min: 0, max: 360 },
    ],
  },
  square: {
    type: "square", name: "Square / PWM source", prefix: "V", terminals: two, palette: true,
    params: [
      V(5, 0, 24, "High level"),
      { key: "low", label: "Low level", unit: "V", def: 0, min: -24, max: 24 },
      { key: "frequency", label: "Frequency", unit: "Hz", def: 1000, min: 0.1, max: 1e6, log: true },
      { key: "duty", label: "Duty cycle", unit: "", def: 0.5, min: 0, max: 1 },
    ],
  },
  step: {
    type: "step", name: "Step source", prefix: "V", terminals: two, palette: false,
    params: [
      V(5, 0, 24, "High level"),
      { key: "low", label: "Low level", unit: "V", def: 0, min: -24, max: 24 },
      { key: "delay", label: "Step at", unit: "s", def: 0, min: 0, max: 1 },
    ],
  },
  isource: {
    type: "isource", name: "Current source", prefix: "I", terminals: two, palette: false,
    params: [{ key: "value", label: "Current", unit: "A", def: 1e-3, min: 1e-6, max: 1, log: true }],
  },
  resistor: {
    type: "resistor", name: "Resistor", prefix: "R", terminals: two, palette: true,
    params: [{ key: "value", label: "Resistance", unit: "Ω", def: 1000, min: 1, max: 1e7, log: true, e24: true }],
  },
  capacitor: {
    type: "capacitor", name: "Capacitor", prefix: "C", terminals: two, palette: true,
    params: [{ key: "value", label: "Capacitance", unit: "F", def: 10e-6, min: 1e-11, max: 1e-2, log: true, e24: true }],
  },
  inductor: {
    type: "inductor", name: "Inductor", prefix: "L", terminals: two, palette: true,
    params: [{ key: "value", label: "Inductance", unit: "H", def: 10e-3, min: 1e-6, max: 10, log: true, e24: true }],
  },
  switch: { type: "switch", name: "Switch", prefix: "S", terminals: two, params: [], toggle: true, palette: true },
  spdt: {
    type: "spdt", name: "Changeover switch", prefix: "S", toggle: true, palette: false, params: [],
    terminals: [
      { name: "com", x: 0, y: 0 },
      { name: "t1", x: 2, y: -1 },
      { name: "t2", x: 2, y: 1 },
    ],
  },
  diode: { type: "diode", name: "Diode", prefix: "D", terminals: two, params: [], palette: true },
  led: {
    type: "led", name: "LED", prefix: "D", terminals: two, palette: true,
    params: [{ key: "vf", label: "Forward voltage at 10\u00a0mA", unit: "V", def: 1.9, min: 1.5, max: 3.6 }],
  },
  zener: {
    type: "zener", name: "Zener diode", prefix: "D", terminals: two, palette: false,
    params: [{ key: "value", label: "Zener voltage", unit: "V", def: 5.1, min: 1, max: 50, log: true }],
  },
  npn: {
    type: "npn", name: "NPN transistor", prefix: "Q", palette: true,
    terminals: [
      { name: "b", x: 0, y: 0 },
      { name: "c", x: 2, y: -1 },
      { name: "e", x: 2, y: 1 },
    ],
    params: [{ key: "value", label: "Current gain β", unit: "", def: 100, min: 10, max: 1000, log: true }],
  },
  pnp: {
    type: "pnp", name: "PNP transistor", prefix: "Q", palette: false,
    terminals: [
      { name: "b", x: 0, y: 0 },
      { name: "e", x: 2, y: -1 },
      { name: "c", x: 2, y: 1 },
    ],
    params: [{ key: "value", label: "Current gain β", unit: "", def: 100, min: 10, max: 1000, log: true }],
  },
  nmos: {
    type: "nmos", name: "N-MOSFET", prefix: "Q", palette: true,
    terminals: [
      { name: "g", x: 0, y: 0 },
      { name: "d", x: 2, y: -1 },
      { name: "s", x: 2, y: 1 },
    ],
    params: [
      { key: "value", label: "Threshold Vth", unit: "V", def: 1.5, min: 0.3, max: 5 },
      { key: "kp", label: "k", unit: "A/V²", def: 2, min: 0.01, max: 100, log: true },
    ],
  },
  pmos: {
    type: "pmos", name: "P-MOSFET", prefix: "Q", palette: false,
    terminals: [
      { name: "g", x: 0, y: 0 },
      { name: "s", x: 2, y: -1 },
      { name: "d", x: 2, y: 1 },
    ],
    params: [
      { key: "value", label: "Threshold |Vth|", unit: "V", def: 1.5, min: 0.3, max: 5 },
      { key: "kp", label: "k", unit: "A/V²", def: 2, min: 0.01, max: 100, log: true },
    ],
  },
  opamp: {
    type: "opamp", name: "Op-amp", prefix: "U", palette: true,
    terminals: [
      { name: "inn", x: 0, y: -1 },
      { name: "inp", x: 0, y: 1 },
      { name: "out", x: 3, y: 0 },
    ],
    params: [
      { key: "vmax", label: "Upper rail", unit: "V", def: 12, min: 0, max: 30 },
      { key: "vmin", label: "Lower rail", unit: "V", def: -12, min: -30, max: 0 },
      { key: "gain", label: "Open-loop gain", unit: "", def: 1e5, min: 10, max: 1e7, log: true },
    ],
  },
};

export const PART_TYPES = Object.keys(PARTS) as PartType[];

export function isPartType(t: unknown): t is PartType {
  return typeof t === "string" && Object.prototype.hasOwnProperty.call(PARTS, t);
}

/** Read a numeric parameter with its default, rejecting non-finite values and absurd magnitudes. */
export function paramOf(spec: PartSpec, key: ParamDef["key"]): number {
  const def = PARTS[spec.type]?.params.find((p) => p.key === key);
  let fallback = def?.def ?? 0;
  if (spec.type === "led" && key === "vf") fallback = LED_VF[spec.color ?? "red"] ?? 1.9;
  const raw = spec[key];
  if (typeof raw !== "number" || !Number.isFinite(raw)) return fallback;
  if (def?.log) return Math.min(def.max * 1e3, Math.max(def.min * 1e-3, raw));
  if (key === "duty") return Math.min(1, Math.max(0, raw));
  return Math.max(-1e6, Math.min(1e6, raw));
}

/** Grid position of terminal `t` of a part, after flip and rotation. */
export function terminalPos(spec: PartSpec, t: TerminalDef): [number, number] {
  const dx = t.x;
  const dy = spec.flip ? -t.y : t.y;
  const [rx, ry] = rotate(dx, dy, spec.rot ?? 0);
  return [spec.x + rx, spec.y + ry];
}

/** Rotate a local offset clockwise (screen coordinates) by 0/90/180/270°. */
export function rotate(dx: number, dy: number, rot: number): [number, number] {
  switch (((rot % 360) + 360) % 360) {
    case 90:
      return [-dy, dx];
    case 180:
      return [-dx, -dy];
    case 270:
      return [dy, -dx];
    default:
      return [dx, dy];
  }
}

export function terminalsOf(spec: PartSpec): { name: string; x: number; y: number }[] {
  const def = PARTS[spec.type];
  if (!def) return [];
  return def.terminals.map((t) => {
    const [x, y] = terminalPos(spec, t);
    return { name: t.name, x, y };
  });
}

/** The waveform of a voltage source part. */
export function waveOf(spec: PartSpec): Wave {
  const p = (k: ParamDef["key"]) => paramOf(spec, k);
  switch (spec.type) {
    case "sine":
      return { kind: "sine", amplitude: p("value"), frequency: Math.max(0, p("frequency")), offset: p("offset"), phase: (p("phase") * Math.PI) / 180 };
    case "square":
      return { kind: "square", high: p("value"), low: p("low"), frequency: Math.max(1e-6, p("frequency")), duty: p("duty"), phase: 0 };
    case "step":
      return { kind: "pulse", high: p("value"), low: p("low"), delay: Math.max(0, p("delay")), width: 0 };
    default:
      return { kind: "dc", v: p("value") };
  }
}

/**
 * Build the solver devices of a part. `n` are the solver indices of its
 * terminals' nodes (−1 = ground), in the order of PARTS[type].terminals.
 */
export function buildDevices(spec: PartSpec, n: number[]): Device[] {
  const p = (k: ParamDef["key"]) => paramOf(spec, k);
  const [a = -1, b = -1, c = -1] = n;
  switch (spec.type) {
    case "ground":
      return [];
    case "rail":
      return [new VSource(-1, a, waveOf(spec))];
    case "battery":
    case "sine":
    case "square":
    case "step":
      return [new VSource(a, b, waveOf(spec))];
    case "isource":
      return [new ISource(a, b, p("value"))];
    case "resistor":
      return [new Resistor(a, b, p("value"))];
    case "capacitor":
      return [new Capacitor(a, b, Math.max(1e-15, p("value")))];
    case "inductor":
      return [new Inductor(a, b, Math.max(1e-12, p("value")))];
    case "switch":
      return [new Switch(a, b, !!spec.closed)];
    case "spdt":
      return [new Switch(a, b, !spec.closed), new Switch(a, c, !!spec.closed)];
    case "diode":
      return [new Diode(a, b, 1e-14, VT)];
    case "led": {
      const nvt = 2 * VT;
      const vf = Math.min(5, Math.max(0.5, p("vf")));
      return [new Diode(a, b, 0.01 / Math.exp(vf / nvt), nvt)];
    }
    case "zener":
      return [new Diode(a, b, 1e-14, VT, Math.max(0.5, p("value")))];
    case "npn":
    case "pnp": {
      // terminals: npn [b, c, e], pnp [b, e, c]
      const q = spec.type === "npn" ? new Bjt(b, a, c, false) : new Bjt(c, a, b, true);
      q.setModel(Math.max(1, p("value")));
      return [q];
    }
    case "nmos":
    case "pmos": {
      // terminals: nmos [g, d, s], pmos [g, s, d]
      const m = spec.type === "nmos" ? new Mosfet(b, a, c, false) : new Mosfet(c, a, b, true);
      m.vth = Math.max(0.05, Math.abs(p("value")));
      m.kp = Math.max(1e-6, p("kp"));
      return [m];
    }
    case "opamp": {
      // terminals [inn, inp, out]
      const u = new OpAmp(b, a, c);
      u.gain = Math.max(1, p("gain"));
      u.vmax = p("vmax");
      u.vmin = p("vmin");
      return [u];
    }
  }
}

export interface PartMeasure {
  /** Current flowing from the node into each terminal, in terminal order. */
  terms: number[];
  /** The part's headline voltage (across a→b, VCE, VDS, Vout …). */
  v: number;
  /** The part's headline current (a → b, IC, ID, output current …). */
  i: number;
  /** Power absorbed (negative = delivered). */
  p: number;
}

const ZERO: PartMeasure = { terms: [], v: 0, i: 0, p: 0 };

/** Live readings of a built part. `tv` are its terminal voltages; `x` the solver solution. */
export function measure(spec: PartSpec, devs: readonly Device[], tv: number[], x: Float64Array): PartMeasure {
  const d = devs[0];
  const fin = (u: number) => (Number.isFinite(u) ? u : 0);
  const vab = (tv[0] ?? 0) - (tv[1] ?? 0);
  let terms: number[];
  let v = vab;
  let i = 0;
  switch (spec.type) {
    case "ground":
      return ZERO;
    case "rail": {
      i = d ? fin(x[d.k] ?? 0) : 0;
      terms = [-i];
      v = tv[0] ?? 0;
      break;
    }
    case "resistor":
      i = d instanceof Resistor ? d.current(x) : 0;
      break;
    case "capacitor":
      i = d instanceof Capacitor ? d.i : 0;
      break;
    case "inductor":
      i = d ? (x[d.k] ?? 0) : 0;
      v = vab - R_SERIES * i; // an ideal coil: with a steady current there is no voltage across it
      break;
    case "switch":
      i = d ? (x[d.k] ?? 0) : 0;
      break;
    case "battery":
    case "sine":
    case "square":
    case "step":
      // Sources: V is + minus −, I is the current delivered out of +.
      i = d ? (x[d.k] ?? 0) : 0;
      v = -vab;
      break;
    case "isource":
      i = d instanceof ISource ? d.i : 0;
      v = -vab;
      break;
    case "diode":
    case "led":
    case "zener":
      i = d instanceof Diode ? d.i : 0;
      break;
    case "spdt": {
      const i1 = devs[0] ? (x[devs[0].k] ?? 0) : 0;
      const i2 = devs[1] ? (x[devs[1].k] ?? 0) : 0;
      i = fin(i1 + i2);
      terms = [i, -fin(i1), -fin(i2)];
      v = (tv[0] ?? 0) - (spec.closed ? (tv[2] ?? 0) : (tv[1] ?? 0));
      break;
    }
    case "npn":
    case "pnp": {
      const q = d instanceof Bjt ? d : null;
      const ic = fin(q?.ic ?? 0);
      const ib = fin(q?.ib ?? 0);
      const ie = -(ic + ib);
      terms = spec.type === "npn" ? [ib, ic, ie] : [ib, ie, ic];
      const vc = spec.type === "npn" ? tv[1] : tv[2];
      const ve = spec.type === "npn" ? tv[2] : tv[1];
      v = (vc ?? 0) - (ve ?? 0);
      i = ic;
      break;
    }
    case "nmos":
    case "pmos": {
      const id = fin(d instanceof Mosfet ? d.id : 0);
      terms = spec.type === "nmos" ? [0, id, -id] : [0, -id, id];
      const vd = spec.type === "nmos" ? tv[1] : tv[2];
      const vs = spec.type === "nmos" ? tv[2] : tv[1];
      v = (vd ?? 0) - (vs ?? 0);
      i = id;
      break;
    }
    case "opamp": {
      i = d ? fin(x[d.k] ?? 0) : 0;
      terms = [0, 0, -i];
      v = tv[2] ?? 0;
      break;
    }
  }
  i = fin(i);
  v = fin(v);
  terms ??= [i, -i];
  let p = 0;
  for (let t = 0; t < terms.length; t++) p += (tv[t] ?? 0) * (terms[t] ?? 0);
  if (spec.type === "inductor") p = v * i;
  return { terms, v, i, p: fin(p) };
}

/** Short value text shown next to a part, e.g. "4.7 kΩ" or "5 V 1 kHz". */
export function valueText(spec: PartSpec, fmt: (x: number, unit: string) => string): string {
  if (typeof spec.label === "string") return spec.label;
  const p = (k: ParamDef["key"]) => paramOf(spec, k);
  switch (spec.type) {
    case "resistor":
      return fmt(p("value"), "Ω");
    case "capacitor":
      return fmt(p("value"), "F");
    case "inductor":
      return fmt(p("value"), "H");
    case "battery":
    case "rail":
      return fmt(p("value"), "V");
    case "sine":
      return `${fmt(p("value"), "V")} ${fmt(p("frequency"), "Hz")}`;
    case "square":
      return `${fmt(p("value"), "V")} ${fmt(p("frequency"), "Hz")}${Math.abs(p("duty") - 0.5) > 1e-9 ? ` ${Math.round(p("duty") * 100)}%` : ""}`;
    case "step":
      return `${fmt(p("low"), "V")}→${fmt(p("value"), "V")}`;
    case "isource":
      return fmt(p("value"), "A");
    case "zener":
      return fmt(p("value"), "V");
    case "npn":
    case "pnp":
      return `β ${Math.round(p("value"))}`;
    default:
      return "";
  }
}
