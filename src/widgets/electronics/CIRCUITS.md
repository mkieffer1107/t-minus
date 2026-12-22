# Circuit lab — presets and reference

`circuit-lab` is a live circuit simulator in the style of Falstad's: a schematic
with current dots, hover read-outs, clickable switches, probes, an oscilloscope
and an editor. Lessons use it in two ways:

```markdown
::widget{name="circuit-lab" circuit="rc-charge"}     <!-- a preset from ./circuits/rc-charge.ts -->
::widget{name="circuit-lab" sandbox}                 <!-- an empty canvas, editor open -->
::widget{name="circuit-lab" circuit="npn-switch" sandbox}   <!-- a preset on a big canvas, editor open -->
::widget{name="circuit-lab" circuit="led-resistor" editable=false}   <!-- no Edit button -->
```

With no `circuit` the widget shows `led-resistor`. An unknown name shows the
default and a message naming the missing preset.

What the learner can do: **hover** over a part or wire for its voltage, current
and power; **click** a switch to flip it; **click** any part to open the
inspector (log sliders in engineering units, or type `4.7k`, `100n`, `2.2µ`);
**Pause / Restart** the clock; change the **time scale**; add parts to the scope;
and in **Edit** mode place, drag, rotate (R), flip (F) and delete (Del) parts,
draw wires and add probes. Wires attached to a part's terminals follow it when it
is dragged (squared up into an L when they would go diagonal). **Undo** (Ctrl/⌘ Z)
steps back through edits; "Reset to original" undoes all changes.

Switches flip on release, so a finger scrolling the page across the schematic does
not flip them; in Edit mode the schematic takes over touch drags. The scope plots
the first unit (usually volts) solid on the left scale and a second unit (amps)
dashed on the right scale.

---

## 1. Shipped presets

| Name | What it shows | Goal keys (for `{auto="…"}` steps) |
|---|---|---|
| `battery-resistor` | Ohm's law; 9 V across 1 kΩ | `one-milliamp` — I = 1 mA ± 5 % |
| `led-resistor` | LED + series resistor + switch (default circuit) | `led-current` — 5–20 mA |
| `voltage-divider` | 9 V into 10 k/10 k | `divider-3v` — V_out = 3 V ± 0.1 |
| `loaded-divider` | load switched onto a divider; Thévenin sag | `loaded-divider-sag` — V_out < 4 V with the load on |
| `rc-charge` | 5 V, 10 kΩ, 100 µF via a changeover switch; τ = 1 s | `rc-one-tau` — V_C ≥ 63 % of the battery |
| `rl-kick` | 100 mH coil, switch opened with/without a flyback diode | `rl-kick-seen` — switch node > 100 V; `flyback-clamped` — switched off with the diode in |
| `rlc-ring` | series RLC driven by a 50 Hz square wave; rings at ≈ 1.6 kHz | `rlc-critical` — R within 10 % of 2√(L/C) |
| `rc-lowpass` | 1.6 kΩ / 100 nF, adjustable-frequency sine; scope shows in and out | `rc-corner` — output/input amplitude 0.68–0.74 |
| `half-wave-rectifier` | 10 V 50 Hz, diode, 1 kΩ load, switchable 100 µF smoothing | — |
| `npn-switch` | base switch + R_B driving an LED on the collector | `npn-saturated` — V_CE < 0.2 V |
| `mosfet-pwm` | PWM gate drive, motor (10 mH + 10 Ω), flyback diode | `pwm-average` — average current 0.9 A ± 0.05 |
| `opamp-noninverting` | gain 1 + Rf/Rg = 11, ±12 V rails, clipping | `opamp-gain-5` — gain 5 ± 5 % |
| `opamp-comparator` | 0.5 Hz sine vs an adjustable threshold, 0–5 V output, LED | — |

Read the preset file before writing lesson text about it: the text must match
the part names (R1, S1 …) and values the learner sees.

---

## 2. A complete preset, annotated

A preset is one file, `src/widgets/electronics/circuits/<name>.ts`, that
default-exports a plain object. The file name is the name used in
`circuit="…"`. This is `led-resistor.ts`:

```ts
import type { CircuitSpec } from "../sim/types";

const circuit: CircuitSpec = {
  title: "An LED and its resistor",                 // figure title
  description:                                       // the caption: what to try, what to notice
    "The resistor sets the LED's current. Lower it until the LED glows properly (5–20 mA) …",
  width: 9,                                          // canvas in grid cells (optional; fitted otherwise)
  height: 7,
  components: [
    //  id      type        x  y   rot: the part points up (270), so its first terminal (−) is at the
    //                              bottom (1,5) and its second (+) two cells above, at (1,3)
    { id: "B1", type: "battery", x: 1, y: 5, rot: 270, value: 5 },
    { id: "S1", type: "switch", x: 1, y: 1, closed: true },          // (1,1) → (3,1), starts closed
    { id: "R1", type: "resistor", x: 4, y: 1, value: 1000 },          // (4,1) → (6,1), 1 kΩ
    { id: "D1", type: "led", x: 7, y: 1, rot: 90, color: "red" },     // anode (7,1) → cathode (7,3)
    { id: "GND", type: "ground", x: 1, y: 5 },                        // every circuit needs one
  ],
  wires: [                                           // [x1, y1, x2, y2] in grid cells
    [1, 3, 1, 1],                                    // battery + up to the switch
    [3, 1, 4, 1],
    [6, 1, 7, 1],
    [7, 3, 7, 5],
    [7, 5, 1, 5],                                    // back along the bottom to the battery −
  ],
  probes: [                                          // shown as read-outs; usable by the scope and goals
    { id: "iled", label: "LED current", part: "D1", kind: "current" },
    { id: "vled", label: "LED voltage", part: "D1", kind: "voltage" },
    { id: "vr", label: "V across R1", part: "R1", kind: "voltage" },
  ],
  controls: [                                        // sliders/toggles always shown under the figure
    { part: "R1", label: "Resistor", min: 47, max: 10e3, log: true },
    { part: "D1", param: "color", label: "LED colour" },
  ],
  goals: [                                           // ticked in the caption; reported to the lab
    {
      key: "led-current",
      label: "Set the LED current between 5 mA and 20 mA",
      test: (s) => s.i("D1") >= 0.005 && s.i("D1") <= 0.02,
    },
  ],
};

export default circuit;
```

### Top-level fields

| Field | Type | Default | Meaning |
|---|---|---|---|
| `title` | string | — | Figure title. |
| `description` | string | generic hint | Caption: what to try and what to notice (one or two sentences). |
| `width`, `height` | number (cells) | fitted | Canvas size. Leave ≥ 1 cell margin right of the right-most part for its label, and room for probe tags. |
| `components` | `PartSpec[]` | — | The parts (§3). |
| `wires` | `[x1, y1, x2, y2][]` | — | Wires (§4). |
| `probes` | `ProbeSpec[]` | none | Things to measure (§5). |
| `scope` | `{ traces: string[], window?: number }` | no scope | Probe ids to plot; `window` = screen width in simulated seconds (default 2 × `timeScale`). |
| `timeScale` | number | 1 | Simulated seconds per real second. Pick it so the interesting thing takes 1–5 real seconds (τ = 1 ms → `0.001`–`0.005`). |
| `dt` | number | `timeScale / 600` | Solver time step (s). Must be ≤ 1/20 of the shortest time constant or period you want to see. `timeScale / dt` should stay ≤ 3600 (60 steps per frame); larger `dt` is used automatically if not. |
| `controls` | `ControlSpec[]` | none | Sliders/toggles under the figure (§6). Two or three is plenty. |
| `goals` | `GoalSpec[]` | none | Achievements (§7). |
| `startDC` | boolean | false | Start from the DC operating point instead of "everything discharged at t = 0". |

---

## 3. Components

Coordinates are **grid cells** (1 cell = 40 px), x to the right, **y down**.
`x, y` is the position of the part's **first terminal**. Every part is drawn
pointing right (`rot: 0`) and turned **clockwise** by `rot` = 0, 90 (points down),
180 (left) or 270 (up). `flip: true` mirrors the part across its own axis
(before rotation): it swaps a transistor's top and bottom legs, an op-amp's
− and + inputs, and moves a two-terminal part's label to the other side.

Two-terminal parts are 2 cells long: terminals **a** at offset (0, 0) and
**b** at (2, 0) before rotation. So `rot: 90` at (x, y) runs from (x, y) to
(x, y+2), and `rot: 270` runs from (x, y) to (x, y−2).

| `type` | Terminals at `rot: 0` | `value` (default) | Other fields (default) | Notes |
|---|---|---|---|---|
| `ground` | g (0,0) | — | — | 0 V reference. Symbol hangs below at `rot: 0`. Any number allowed; all are one node. |
| `rail` | a (0,0) | V (5) | — | Single-terminal supply "+5 V" to ground. Bar points up at `rot: 0`. |
| `battery` | a = **−** (0,0), b = **+** (2,0) | V (5) | — | Ideal DC source. Long plate = +. |
| `sine` | a = −, b = + | amplitude V (1) | `frequency` Hz (1000), `offset` V (0), `phase` ° (0) | v = offset + A sin(2πft + phase). |
| `square` | a = −, b = + | high level V (5) | `low` V (0), `frequency` Hz (1000), `duty` 0–1 (0.5) | PWM / clock. The duty is exact at any `dt` (an edge cuts the time step). Starts high at t = 0. |
| `step` | a = −, b = + | high level V (5) | `low` V (0), `delay` s (0) | Jumps from low to high at t = `delay`. |
| `isource` | a, b | A (1 mA) | — | Pushes current out of **b** (arrow a→b). |
| `resistor` | a, b | Ω (1 kΩ) | — | Minimum 1 mΩ. |
| `capacitor` | a, b | F (10 µF) | — | Ideal; starts discharged. |
| `inductor` | a, b | H (10 mH) | — | Ideal (add a resistor for winding resistance); starts with zero current. |
| `switch` | a, b | — | `closed` (false) | Click to toggle. 1 mΩ closed, open circuit open. |
| `spdt` | com (0,0), t1 (2,−1), t2 (2,1) | — | `closed` (false) | Changeover: `closed: false` joins com–t1, `true` joins com–t2. |
| `diode` | a = anode, b = cathode | — | — | Silicon: I_s = 10 fA, n = 1 → ≈ 0.65 V at 1 mA, 0.72 V at 10 mA. Points the way current flows. |
| `led` | a = anode, b = cathode | — | `color` (`"red"`), `vf` V at 10 mA | `color`: red 1.9, orange 2.0, yellow 2.1, green 2.2, blue 3.0, white 3.0 V. Glows with its current; warns above 30 mA. |
| `zener` | a = anode, b = cathode | breakdown V (5.1) | — | Regulates when reverse biased (cathode positive). |
| `npn` | b (0,0), c (2,−1), e (2,1) | β (100) | — | Ebers–Moll, I_s = 10 fA, β_R = 1. |
| `pnp` | b (0,0), e (2,−1), c (2,1) | β (100) | — | Emitter on top at `rot: 0`. |
| `nmos` | g (0,0), d (2,−1), s (2,1) | V_th (1.5) | `kp` A/V² (2) | Square law: I_D = k/2 (V_GS − V_th)² in saturation; R_on ≈ 1/(k(V_GS − V_th)). Body diode s→d. Gate draws no current. |
| `pmos` | g (0,0), s (2,−1), d (2,1) | \|V_th\| (1.5) | `kp` (2) | Source on top at `rot: 0`. |
| `opamp` | inn **−** (0,−1), inp **+** (0,1), out (3,0) | — | `vmax` (12), `vmin` (−12), `gain` (1e5) | Ideal inputs; output clamps at the rails (no supply pins: the rails are parameters). `flip: true` puts + on top. |

Every part needs a unique `id` (it is shown on the schematic and used by
probes, controls and goals). Usual prefixes: B, V, I, R, C, L, S, D, Q, U.
`label: "text"` replaces the value text next to the part (the id is still shown);
`label: ""` hides the label entirely.

**Labels** sit above horizontal two-terminal parts and to the right of vertical
ones (`flip` moves them to the other side); transistor labels sit to the right
of the body, op-amp labels below. Plan the layout so these spots are free.

---

## 4. Wires and connections

- A wire `[x1, y1, x2, y2]` connects its two ends. Keep wires horizontal or vertical.
- Anything whose terminal or wire end **lies on** a wire (including its middle) is
  connected to it — that is how T-junctions are made. A junction dot is drawn
  wherever three or more things meet.
- Two wires that merely **cross** are *not* connected (neither end lies on the other).
- Parts whose terminals coincide are connected without a wire (e.g. a ground placed
  on a battery's − terminal, or an LED's cathode on a transistor's collector).

---

## 5. Probes

```ts
{ id: "vout", label: "V_out", at: [6, 3] }                 // node voltage at a point (on a terminal, wire end or along a wire)
{ id: "vab",  label: "V_ab",  at: [6, 3], ref: [6, 5] }    // voltage between two points
{ id: "i",    label: "I",     part: "R1", kind: "current" } // a part's current
{ id: "ib",   label: "I_B",   part: "Q1", kind: "current", terminal: "b" }  // current into one terminal
{ id: "p",    label: "P",     part: "R1", kind: "power" }   // power absorbed
{ id: "amp",  label: "Amplitude", at: [7, 1], stat: "amplitude" }  // statistic over the scope window
```

- `kind` (part probes): `"voltage"` (default), `"current"` or `"power"`.
- `stat`: `"peak"`, `"min"`, `"pp"` (peak-to-peak), `"amplitude"` (pp/2), `"mean"`, `"rms"`,
  over the last two scope windows, cut to whole periods of the slowest `sine` or
  `square` source so that an average holds still, or over one period if that is
  longer. Up to eleven windows are held.
- Point probes (without `stat`) get a coloured tag on the schematic; `tag: "ne" | "nw" | "se" | "sw"`
  chooses its corner (default `"ne"`, up-right). Keep the tag clear of symbols and labels.
- `hidden: true` keeps a probe out of the read-out row (still usable by scope and goals).
- The first six visible probes are shown as read-outs. Probe colours follow their order in `probes`, and the scope uses the same colours.

**Sign conventions** (also for goals):

| Part | "voltage" | "current" |
|---|---|---|
| two-terminal passive, diode, switch | v(a) − v(b) | a → b through the part |
| battery, sine, square, step, isource | v(+) − v(−) | delivered out of + |
| rail | its node voltage | delivered into the circuit |
| npn / pnp | V_CE | into the collector (negative for a working PNP) |
| nmos / pmos | V_DS | into the drain |
| opamp | V_out | out of the output |
| spdt | v(com) − v(selected throw) | com → throw |

Power is power **absorbed** (negative for a source delivering power).

---

## 6. Controls

```ts
{ part: "R1" }                                              // the main value, with the part's default range
{ part: "R1", label: "Load", min: 100, max: 1e6, log: true }
{ part: "V1", param: "frequency", min: 50, max: 20e3, log: true }
{ part: "V1", param: "duty", label: "Duty cycle", min: 0, max: 1 }
{ part: "S1", param: "closed", label: "Connect the load" }  // a toggle
{ part: "D1", param: "color" }                              // LED colour menu
```

`param` is any numeric field of the part (`value`, `frequency`, `duty`, `offset`,
`phase`, `low`, `delay`, `vf`, `kp`, `gain`, `vmax`, `vmin`), `closed`, or `color`.
Resistor, capacitor and inductor sliders snap to E24 values.

---

## 7. Goals

```ts
goals: [
  { key: "rc-one-tau", label: "Charge the capacitor to 63 % of the battery voltage",
    test: (s) => s.v("C1") >= 0.632 * s.param("B1"), hold: 0 },
]
```

`test(s)` is checked after every solver step while the simulation runs. When it
has stayed true for `hold` real seconds (default 0.4; use 0 for brief events
such as a spike), the goal is ticked in the caption and `useLab().report(key)`
is called, so a lab step written `::::step[…]{auto="rc-one-tau"}` ticks itself.
The state `s` offers:

| | |
|---|---|
| `s.t` | simulated time (s) |
| `s.v("R1")` / `s.v([x, y])` | voltage across a part (sign conventions above) / at a grid point |
| `s.i("R1")`, `s.i("Q1", "b")` | a part's current / the current into one terminal |
| `s.p("R1")` | power absorbed |
| `s.probe("id")` | what a probe shows, including its `stat` |
| `s.closed("S1")` | switch state |
| `s.param("R1")`, `s.param("V1", "frequency")` | a part's current parameter (what the learner set) |

Unknown names give 0, never NaN, and a test that throws counts as false. Make
goals require a deliberate action (start the preset *outside* the goal).

---

## 8. Adding and testing a preset

1. Copy the closest existing preset to `circuits/<new-name>.ts` (kebab-case) and edit it.
   Sketch it on squared paper first: mark each terminal's grid point.
2. Run `bun test tests/circuits.test.ts`. Every file in `circuits/` is picked up
   automatically and checked: it builds without warnings (no dangling ends, no
   missing ground, no floating parts, no shorted sources), probe/control/scope
   ids exist, a DC solve and a short transient stay finite, goals return
   booleans, and the widget renders it in run and edit mode.
3. Check the numbers you will quote in the lesson with a scratch script:

   ```ts
   import { Simulation } from "./src/widgets/electronics/sim/circuit";
   import c from "./src/widgets/electronics/circuits/my-circuit";
   const sim = new Simulation(c);           // or { ...c, components: [...] } to try a change
   const dt = c.dt ?? (c.timeScale ?? 1) / 600;
   sim.run(Math.round(0.01 / dt), dt);      // 10 ms of simulated time
   console.log(sim.part("R1"), sim.pointV(6, 3), sim.messages());
   ```

4. Run `bun scripts/typecheck-scope.ts src/widgets/electronics` and
   `WIDGETS=electronics bun test tests/widgets.test.tsx`.
5. Look at it in the app once if you can: labels and probe tags are placed by
   simple rules and can collide in a crowded layout.

## 9. Embedding in a lesson

````markdown
::::step[Light the LED safely]{auto="led-current"}
:::sim[Simulate it]
Lower R1 until the LED current is between 5 and 20 mA. Hover over the LED to see its voltage.

::widget{name="circuit-lab" circuit="led-resistor"}
:::
:::bench[Build it]
…
:::
::::
````

Refer to parts by the ids shown on the schematic. Tell the learner what to
click or drag, and what to watch (the dots, a read-out, the scope).

---

## 10. Solver notes and limitations

- **Method**: modified nodal analysis; Newton–Raphson with SPICE-style junction
  voltage limiting for diodes, BJTs and MOSFETs and a piecewise parametrisation
  for the op-amp's rail clamp; gmin- and source-stepping fallbacks for the DC
  operating point. Time stepping is BDF2 (Gear) with backward Euler for two steps
  after any switch, edit or source edge: accurate ringing, no numerical ringing
  after a switch opens. Dense LU — fine up to a few dozen nodes.
- **Ideal-ish parts**: sources and inductors have 1 µΩ series resistance, a
  closed switch 1 mΩ, every node a 1 pS (10¹² Ω) leak to ground (so floating nodes sit
  near 0 V instead of being undefined). A battery shorted by a wire therefore
  shows megaamps, with a "short-circuited" message.
- **No device capacitances, no temperature, no breakdown** except the Zener's;
  transistors have no Early effect (MOSFET λ = 0), no saturation-voltage
  modelling beyond Ebers–Moll, no gate charge. The op-amp has no bandwidth or
  slew-rate limit, no input offset, and its rails are parameters rather than
  supply pins. An LED does not actually burn out (it warns instead).
- **Opening a switch in series with an inductor** gives a spike set by whatever
  else is connected (in `rl-kick`, the 10 kΩ resistor). With nothing at all the
  spike is limited only by the 1 pS leak and the time step — unphysical, so
  always give the current a path.
- **Fixed time step** per circuit (`dt`). Where a `square` or `step` source jumps
  inside a step, the step is cut in two at that instant (up to four cuts a step;
  beyond that the rest of the wave is averaged). Very stiff circuits (µs time
  constants with a `timeScale` of seconds) are stable but the fast part is not
  resolved.
- **Wire currents** for the dots are reconstructed from the part currents; wires
  in a closed loop (two wires in parallel) show no dots. The largest current
  sets the pace and the other dots move in proportion to it. The pace is
  measured against the largest current the circuit carried before the reader
  changed anything (or the first above 1 µA, so pA–nA leakage shows no dots):
  it falls and rises with the current, up to twice as fast.
- **Scope and statistics** record a sample every 1/400 of the screen, but keep
  the highest and lowest value in between, so a spike shorter than a sample
  (an inductive kick) still shows on the trace and in `peak`/`min`/`pp`/`amplitude`.
  `mean` and `rms` are integrals over every time step, not averages of the samples.
- **Editing**: only wire *ends* sitting on a terminal follow a dragged part; a
  terminal touching the middle of a wire is left behind. Edits are not saved.
