# dark-fig-circuits: the dark theme (21 December 2026)

Thirty circuits of the circuit lab: the twenty the first reader had finished and the ten of the second half (`fig-circuits-final.md`). The other nine (diodes, transistors, `mosfet-pwm`) belong to the reader of the first half and are not here.

**Result:** the dark theme holds. No fault in it, so nothing was changed for it. One fault turned up in the **light** theme while the two were side by side: a white LED was drawn black there. It is fixed.

## How I looked

- **Pictures:** every circuit in the states listed below. The ten of the second half at 390 px and, all but `opamp-noninverting`, at 1280 px too; the other twenty at 1280 px, and four of them at 390 px too.
- **Measured:** the contrast of all 1,238 labels and 2,218 lines in the first state, in both themes. The weakest label in dark is 4.4:1 (the small "Circuit lab" and other faint gray text); in light it is 3.5:1. Every colored reading is at least 7.9:1 in dark and 3.8:1 in light. The only lines under 7.9:1 in dark are meant to be faint: the scope's grid, the glow around a lit LED, and the page-colored rims of the current dots.
- **Asked of each:** no white box, no halo, no patch of the light page. Orange, blue, green and purple traces stay apart, and so do the amber current dots. The dashed current trace is still dashed. A lit LED's glow is lighter than the ground around it. No caption names a color, and the lessons name only the LED's own.

## Looked at and right

- **battery-resistor:** first state, tooltip.
- **ohmmeter:** both states.
- **ammeter-placement:** both states, the 5 A mistake included.
- **led-resistor:** lit; the over-current warning at 100 Ω; all six LED colors, in both themes (see "Fault" for white in the light one).
- **series-parallel:** R3 connected.
- **voltage-divider:** first state.
- **loaded-divider:** load on, goal ticked.
- **superposition-two-sources:** first state.
- **thevenin-match:** both loads on.
- **battery-sag:** load on.
- **wheatstone-bridge:** first state; RT selected, with its tooltip and the inspector's text field.
- **rc-charge:** first state; charging, with both traces, at 390 px.
- **capacitor-holdup:** supply cut, the load voltage falling; first state at 390 px.
- **rl-kick:** the 1.2 kV kick; with the diode in, at 390 px.
- **rlc-ring:** ringing, at 390 px too.
- **rc-lowpass**, **rc-highpass**, **pwm-rc-filter:** running, both traces.
- **valve-driver:** on; with the harness open.
- **gate-pulldown:** with and without the pull-down.
- **opamp-noninverting:** first state; clipped at the rails.
- **opamp-inverting:** first state, both traces.
- **opamp-buffer:** load off and on; Edit mode with the palette, a selected part, a selected wire, a new probe and its scope.
- **bridge-difference-amp:** first state; strained by 10 Ω.
- **opamp-comparator:** all three traces, with the LED lit and with it off.
- **cmos-inverter:** at 2.5 V, with a transistor's tooltip.
- **cmos-nand:** both inputs low; both high.
- **pullup-button:** pressed; open at 1 MΩ with the inspector.
- **h-bridge-switches:** reversed; with a tooltip.
- **servo-brownout:** both traces, before and just after the capacitor goes in.
- **The empty bench** on the Labs page: empty; with loose parts and their red rings; with a part and a wire half placed.

## Fault, now fixed

**A white LED is near-black in the light theme** (`src/widgets/electronics/_schematic.tsx`, `LED_FILL`). `led-resistor` lets the reader choose the LED's color. White was drawn with the color of the text: right in dark, but a black triangle with a gray glow in light. The file belongs to the reader of the first half, who has made the change below, and also gave the yellow LED a yellower fill (it was brown on paper). I looked at both colors again in both themes: right.

- Old: `white: C.fg,`
- New: ``white: `color-mix(in oklab, ${C.accent2} 25%, white)`,``

## Not reached

At 390 px in dark: sixteen of the first twenty. The colors are the same at both widths, so I looked at those at 1280 px only.
