# dark-circuits-1: the dark theme (21 December 2026)

The circuits of the reader of the first half of `fig-circuits-final.md`: diodes, transistors, the PWM drive, the first twenty, and the circuit lab itself. The ten of the second half, and a second look at the first twenty, are in `dark-fig-circuits.md`.

**Result:** 29 circuits and the lab looked at. The dark theme holds. One fault, which was in both themes, is fixed. Two more turned up in the light theme only, and are fixed too.

**How.** The nine new circuits in the states listed, with the scope open where they have one, and the four with an old fault again after their repair, at 1280 px. The other sixteen in one state each, at 1280 px. The lab's own parts on a phone too. In each picture: can everything be read; is a lit LED brighter than an unlit one and than the page; any white box, halo or patch of the light page; do the traces, the current dots and the tags keep apart.

## Looked at and right

- **half-wave-rectifier:** without and with the capacitor, both traces; a part selected; Edit mode.
- **zener-regulator:** 9 V and 15 V in.
- **reverse-polarity:** the right way around; reversed and bypassed.
- **diode-or:** both supplies on.
- **npn-switch:** off; saturated, with the LED lit; the tooltips of RC, Q1, S1 and D1; Edit mode; Q1 selected on a phone.
- **emitter-follower:** first state.
- **nmos-led-switch:** off; on; overloaded, with its warning.
- **pmos-high-side:** on.
- **mosfet-pwm:** running, with the scope; on a phone running, with a part selected, and in Edit mode.
- **rl-kick:** just after the 1.2 kV kick, with the scope.
- **loaded-divider:** load on.
- **wheatstone-bridge**, **battery-resistor:** first state; for battery-resistor also a phone with the battery and the ground selected.
- **ohmmeter, ammeter-placement, series-parallel, voltage-divider, superposition-two-sources, thevenin-match, battery-sag, rc-charge, capacitor-holdup, rlc-ring, rc-lowpass, rc-highpass, pwm-rc-filter, valve-driver, gate-pulldown:** one state each.
- **led-resistor:** lit, in all six LED colors, in both themes side by side.
- **The circuit lab:** scope, tooltip, inspector, Edit mode with its grid, a warning, the empty bench.

## Faults, now fixed

**Edit mode: a grid point inside the lettering** (both themes, `src/widgets/electronics/circuit-lab.tsx`). One fell between a part's name and its value, so "RL 1 kΩ" read like "RL −1 kΩ". Old: the grid ran on under the labels. New: a copy of the labels, thick and in the page's own color (`C.bg`), lies between the grid and the circuit, so the points stop short of the letters. No box shows in either theme.

**White and yellow LEDs in the light theme** (`src/widgets/electronics/_schematic.tsx`, `LED_FILL`). White was drawn in the color of the text, so it was black on paper. Yellow was the theme's warning color, a brown on paper. Both were right in dark, and still are.

- Old: `white: C.fg,`. New: ``white: `color-mix(in oklab, ${C.accent2} 25%, white)`,`` (asked for by the other reader).
- Old: `yellow: C.warn,`. New: ``yellow: `color-mix(in oklab, ${C.warn} 35%, gold)`,``.

## Not reached

On a phone in dark I looked at npn-switch, mosfet-pwm, battery-resistor and led-resistor only. The colors are the same at both widths.
