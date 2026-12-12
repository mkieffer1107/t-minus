/**
 * The data format of a circuit-lab circuit. Presets in ../circuits/<name>.ts
 * default-export one `CircuitSpec`. See ../CIRCUITS.md for the full reference.
 *
 * Coordinates are in grid cells (one cell = 40 px on screen), y pointing down.
 */

export type PartType =
  | "ground"
  | "rail"
  | "battery"
  | "sine"
  | "square"
  | "step"
  | "isource"
  | "resistor"
  | "capacitor"
  | "inductor"
  | "switch"
  | "spdt"
  | "diode"
  | "led"
  | "zener"
  | "npn"
  | "pnp"
  | "nmos"
  | "pmos"
  | "opamp";

/** Clockwise rotation in degrees: 0 = the part points right, 90 = down, 180 = left, 270 = up. */
export type Rotation = 0 | 90 | 180 | 270;

export type LedColor = "red" | "orange" | "yellow" | "green" | "blue" | "white";

/** One component. Only `id`, `type`, `x`, `y` are required; everything else has a default. */
export interface PartSpec {
  /** Unique name shown on hover and used by probes, controls and goals, e.g. "R1". */
  id: string;
  type: PartType;
  /** Grid position of the part's first terminal. */
  x: number;
  y: number;
  rot?: Rotation;
  /** Mirror the part across its own axis (swaps e.g. an op-amp's + and − inputs, a transistor's top and bottom legs). */
  flip?: boolean;
  /** The main value (Ω, F, H, V, A, β, V_th …; see the component table). */
  value?: number;
  /** Text shown next to the part instead of its value; "" hides the label. */
  label?: string;

  // Extra parameters (only meaningful for some types)
  /** sine / square: frequency in Hz. */
  frequency?: number;
  /** square: fraction of each period spent high (0–1). */
  duty?: number;
  /** sine: DC offset in V. */
  offset?: number;
  /** sine: phase in degrees. */
  phase?: number;
  /** square / step: the low level in V (value is the high level). */
  low?: number;
  /** step: time of the step in s. */
  delay?: number;
  /** switch: closed? spdt: false = common↔t1, true = common↔t2. */
  closed?: boolean;
  /** led: colour; sets the default forward voltage. */
  color?: LedColor;
  /** led: forward voltage at 10 mA. */
  vf?: number;
  /** nmos / pmos: transconductance parameter k in A/V². */
  kp?: number;
  /** opamp: open-loop gain. */
  gain?: number;
  /** opamp: output rails in V. */
  vmax?: number;
  vmin?: number;
}

/** A straight wire from (x1, y1) to (x2, y2), in grid cells. Wires connect at their ends and at any terminal or wire end lying on them. */
export type WireSpec = readonly [number, number, number, number];

export type ProbeStat = "peak" | "min" | "pp" | "amplitude" | "mean" | "rms";

/**
 * Something to measure. Either a node voltage (`at`, optionally relative to `ref`)
 * or a quantity of a part (`part` + `kind`).
 */
export interface ProbeSpec {
  id: string;
  /** Short label for the read-out and the scope legend. */
  label?: string;
  /** Voltage at this grid point (relative to ground, or to `ref`). */
  at?: readonly [number, number];
  ref?: readonly [number, number];
  /** Measure this part instead. */
  part?: string;
  /** For a part probe: "voltage" (default) across it, "current" through it, or "power" it absorbs. */
  kind?: "voltage" | "current" | "power";
  /** For a part probe: the terminal whose current to read (e.g. "b" for a transistor's base). */
  terminal?: string;
  /** Show a statistic over the scope window instead of the instantaneous value. */
  stat?: ProbeStat;
  /** Where the probe's tag sits relative to its point: "ne" (default), "nw", "se", "sw". */
  tag?: "ne" | "nw" | "se" | "sw";
  /** Hide from the read-out row (still usable by the scope and by goals). */
  hidden?: boolean;
}

export interface ScopeSpec {
  /** Probe ids to plot, in order. */
  traces: readonly string[];
  /** Width of the screen in simulated seconds (default: 2 real seconds' worth). */
  window?: number;
}

/** A slider/toggle shown under the figure that edits one parameter of one part. */
export interface ControlSpec {
  part: string;
  /** Default "value". "closed" gives a toggle, "color" a menu. */
  param?: string;
  label?: string;
  min?: number;
  max?: number;
  log?: boolean;
}

/** What a goal's test can look at. All functions return 0 (never NaN) for unknown names. */
export interface SimState {
  /** Simulated time in s. */
  t: number;
  /** Voltage across a part (by id) or at a grid point (relative to ground). */
  v(where: string | readonly [number, number]): number;
  /** Current through a part (a → b), or into one of its terminals. */
  i(part: string, terminal?: string): number;
  /** Power absorbed by a part in W (negative for a source delivering power). */
  p(part: string): number;
  /** The value a probe currently shows (including its `stat`). */
  probe(id: string): number;
  /** Is the switch closed? */
  closed(part: string): boolean;
  /** A parameter of a part (default "value"). */
  param(part: string, key?: string): number;
}

export interface GoalSpec {
  /** Lab achievement key, reported with useLab().report(key) when the test passes. */
  key: string;
  /** Shown under the figure with a tick when met. */
  label: string;
  test(s: SimState): boolean;
  /** Seconds (real time) the test must keep passing (default 0.4). */
  hold?: number;
}

export interface CircuitSpec {
  title: string;
  /** One or two sentences: what to try, what to notice. Shown as the caption. */
  description?: string;
  /** Canvas size in grid cells (default: fitted to the parts). */
  width?: number;
  height?: number;
  components: PartSpec[];
  wires: WireSpec[];
  probes?: ProbeSpec[];
  scope?: ScopeSpec;
  /** Simulated seconds per real second (default 1). */
  timeScale?: number;
  /** Time step in simulated seconds (default timeScale / 600). */
  dt?: number;
  controls?: ControlSpec[];
  goals?: GoalSpec[];
  /** Start from the DC operating point instead of with every capacitor discharged (default false). */
  startDC?: boolean;
}
