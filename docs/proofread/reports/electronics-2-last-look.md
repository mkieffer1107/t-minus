# electronics-2: the last look (21 December 2026)

Lessons 8.9 to 8.13 (8.14 and 8.15 are not read, see below), read as finished pages (desktop and phone), the quoted circuit
numbers run again in the simulator's own solver, one variant of every problem worked. "Page" is the built page; line numbers are not given because they move.

## Where I stopped
Paused on request at 18:10 on 21 December. Nothing is half made: `bun run check` gives 0 errors and 0 warnings for each of
the five lessons I changed and for `--part electronics`.

Read to the end, corrected and checked:
- `09-diodes.md`, `10-transistors-bjt.md`, `11-transistors-mosfet.md`, `12-lab-transistor-switch.md`, `13-opamps.md`, with their drawings
- `glossary-e3.yaml`

Not read, each from its first section on:
- `14-digital-logic.md`: no page, no line of the Markdown, no problem, neither drawing
- `15-microcontrollers.md`: the same
- `glossary-e4.yaml`: none of its 25 entries

These three files carry no edit of mine. (The thousands commas put into the two lessons this evening are another agent's.)

What comes next, in this order:
1. digital-logic: the 15 pages in `<pages>/digital-logic/`, starting with `page-01.png`, then the Markdown, the problems and the phone pages. One edit is already known: `content/07-electronics/14-digital-logic.md` line 54, "the Vout read-out can settle" → "the Vout readout can settle", the spelling the rest of the course uses.
2. microcontrollers: the 12 pages in `<pages>/microcontrollers/`, the same way. The opamps lesson promises that this one works out "what one ADC step is worth in newtons" for the thrust stand (gain 300, 6.1 mV/N); see that it does, with those numbers.
3. `glossary-e4.yaml` against opamps, digital-logic and microcontrollers, then `bun run check --part electronics`. The entries for the instrumentation amplifier and the Wheatstone bridge use "common-mode voltage", which opamps now introduces under "Bridges and difference amplifiers".

If the pictures are gone (they were in a temporary folder), `docs/proofread/tools/shots.ts --slices` makes them again from a served build; with `--width 390` it makes the phone pages. The existing pictures of the five finished lessons are older than my edits.

To run a circuit's numbers without the page: import the default export of `src/widgets/electronics/circuits/<preset>.ts` and `Simulation` from `src/widgets/electronics/sim/circuit.ts`; `const s = new Simulation({ ...spec, startDC: true }); s.solveDC()`, then `s.probe(p)` for each `p` of `spec.probes`. For a waveform, `new Simulation(spec).run(steps, dt, (q) => …)`.

## diodes
Read: all (16 pages, 23 phone pages, 8 figures, 7 problems).

Changed:
- "the lower half is the energy an electron has at each point beneath it" → "… at each point along it". "Beneath it" could be read as beneath the junction; the axis of the drawing is the line along it.
- "a few minority electrons on the p side" → "a few free electrons on the p side too (minority carriers, since holes far outnumber them there)". "Minority" was used three times and never explained; the next lesson leans on it.
- The diode equation's line ended in "V_T = k_BT/q ≈ 25.9 mV at 300 K", which a phone cut off after "≈ 25". The value now stands in the read-back below it ("written as a voltage, about 25.9 mV at 300 K"), and the formula fits.
- "An LED is always driven through a current-limiting resistor" → "normally": the think block below offers a constant-current driver as the remedy.

Checked by running the presets: every number in the text (3.16 / 9.40 / 6.14 mA, 0.27 V from 10 kΩ to 47 Ω, 9.29 V and 2.84 V humps, 8.52 V with 1.52 V ripple, 0.17 V at 1,000 µF, 17.6 / 5.14 / 12.4 mA and 63.8 mW, 0.10 V from 7 to 15 V, 1.2 kV and 12.78 V, 8.23 V, −9 V, 6.62 V, 4.23 V).

## transistors-bjt
Read: all (13 pages, 19 phone pages, 5 figures, 6 problems).

Changed:
- "In a real transistor the base is about a micron thick or less, a small fraction of…" → "that micron of base is a small fraction of…". The thickness had been given in the paragraph just above the drawing.
- Key box: on a phone the formula was cut after "(β + 1", so I_B was missing. The gap between the two halves is smaller and it fits (315 of 320 px, measured in the site's fonts).
- Think block on the follower: the loop equation and "with V_out = …" stood on one line, and a phone showed the first and the word "with". Now two rows; the same for the step after it.
- Recap: "Halfway along, it dissipates up to V²/4R" → "In between, it dissipates up to". Halfway along it dissipates exactly that.
- `base-resistor`, solution: "if I_B comes out above about 10 mA, a pin can't supply it" → "many pins can't". The lesson opens with a pin that can source about 20 mA.
- "read-out" → "readout" (twice here, once in diodes), the form most of the course uses.
- Glossary, bipolar junction transistor: "about β times larger" → "typically 50 to 300 times larger"; β means nothing to somebody who hovers over the word in another lesson.

Checked by running the presets and the load-line model: 17.7 µA and 1.77 mA; 0.91 mA, 8.32 mA, 0.065 V, 1.19 mW at 4.7 kΩ; 4.31 mA, 1.42 V, 6.16 mW at 100 kΩ; 0.170 V and a forced β of 87.7 at 47 kΩ; 3.92 V, 38.8 µA and 2.14 V for the follower.

Left: the wide line for I_B at the default setting scrolls 10 px on a phone (the "A" of µA is cut). In the load-line figure the label "active" lies on the dashed load line at the opening position (figure code, not mine).

## transistors-mosfet
Read: all (17 pages, 23 phone pages, 7 figures, 7 problems).

Changed:
- The formula for I_D: on a phone it was cut exactly after "W/L", so it looked like a finished formula and a wrong one (the factor (V_GS − V_th)V_DS was hidden). Now two rows.
- Worked example, switching loss: on a phone the line ended at "=", without the 12 mW. Now two rows.
- "(Or, on the other kind of edge, the diode holds the voltage at V while the current ramps.)" → "(For the rest of the edge the diode holds the voltage at V while the MOSFET's current ramps.)" With a coil and a diode every edge has both parts, one after the other; the old sentence gave one part to the rising and one to the falling edge.
- Body diode: "It's formed by the device's own structure, and in an N-channel part it points from source to drain." → "Inside an N-channel part the p body is wired to the source, so of the two junctions we started with only the one at the drain is left, and it points from source to drain." The first section says that with two junctions back to back no current flows whichever way around the voltage is, and this one says that current does flow one way; nothing explained the difference.
- "The simulator's 0.28 Ω gives 70 mW" → "about 70 mW" (0.49² × 0.28 is 67 mW; the simulator, with the exact current, 71).
- `pulldown-turnoff`, solution: "That's far quicker than any valve can move" → "quicker than most valves can move". The largest draw is 1.5 ms, and fast solenoid valves open in about that.
- `pwm-average-current`, solution: "the freewheeling current loses a diode drop" → "the current loses a diode drop on its way around"; the word isn't explained in any lesson.
- `pwm-ripple`, prompt: "A 10 mH solenoid is held partly open by PWM" → "A 10 mH solenoid valve is held open by PWM", which is what the lesson teaches (full current to open it, less to hold it).
- `figures/transistors-mosfet-channel.svg`: the note under the first panel stood 6 px higher than the other two.

Checked with the simulator: 14.0 mA and 3.9 mV; 13.8 mA at 1.7 V, 2.2 mA at 1.55 V, nothing at 1.5 V; valve 494 mA, 12.8 V, under 50 mA after 3.9 ms, 1.2 mA and 12.0 V idle, 0 V with the harness open; gate down to 1.5 V after 0.157 ms; 23.8 mV across Q1; PWM 0.240 and 0.870 A, ripple 0.23 A and 0.048 A.

Left: nothing.

## lab-transistor-switch
Read: all (15 pages, 22 phone pages, 4 figures, 5 problems). Every bench step was followed as written, with the parts in mind: pins, polarities, resistor values and the order of the steps are right, and no step can burn a part if it is done as it says.

Changed:
- **"Now pull the jumper." → "Now pull the jumper's end out of 5V."** Pulled at its other end, the jumper would stay in 5V with a live loose end next to the GND rail, and with the power on.
- Step 1: "If your 470 kΩ reading of V_CE was already quite low, don't worry about it: a high-β part can be close to saturation even on that little base current" was wrong for the parts of this lab. At 9 µA the switch saturates only with a β of about 900; at β = 300 the simulator gives 1.96 V (green LED) and 2.26 V (red). A low reading means a wrong resistor. Now: "If your 470 kΩ reading of V_CE was already under 1 V, measure that resistor with the ohmmeter, because even at β = 300 so little base current should leave about 2 V."
- Step 1: the expected V_CE, "2.7 V" at β = 100 and "2.1 V" at β = 300, → "With a green LED and β = 100 … 2.6 V" and "2.0 V". The simulator card just above reads 2.6 V for the same circuit.
- Warning before power-up: a hot transistor comes from "legs in the wrong rows (check the pinout) or a missing base or gate resistor" → "… a missing base resistor or a gate connected to nothing". A MOSFET without its gate resistor doesn't get hot; one with a floating gate does.
- Think box on 47 kΩ: "and neither will this one on a cold day" → "and neither will one with a β of 100". "This" had just been used for the part with a β of 200.
- Before the last problem: "here are two switches with far too much voltage across them", but nothing follows, and practice shows one of them at a time → "it gives you a switch with far too much voltage across it".
- "a spinning motor's back-EMF holds the voltage up" → "the voltage a spinning motor generates holds the reading up". The word back-EMF comes seven lessons later.
- `lab-diagnose`: "only partly enhanced" → "only partly on" (rubric), "a level-shifted supply" → "a level shifter" (solution).
- "25 %", "50 %", "75 %" → without the space (code comments and one label); "read-out" → "readout".

Checked with the simulator: 925 µA and 2.62 V at 470 kΩ; 8.32 mA and 0.065 V at 4.7 kΩ; 0.170 V at 47 kΩ, 0.40 V there with β = 80.

Left: on a phone the comments of the sketch are off the right edge of the code box (it scrolls).

## opamps
Read: all (17 pages, 23 phone pages, 7 figures, 8 problems).

Changed:
- The think box solved for the gain in two formulas side by side, joined by an arrow. On a phone it was cut right after "V_out(1", so the result was missing. The two now stand in two rows.
- "10 Ω of strain moves the mid-point by 12.5 mV" → "a ΔR of 10 Ω moves the mid-point by 12.5 mV". Strain isn't measured in ohms, and ΔR is the symbol the paragraph uses.
- "Anything the two inputs have in common cancels." → "Anything the two inputs have in common, their *common-mode voltage*, cancels." The term is used six more times (derivation, warning twice, next section, datasheet rule, recap) and was never introduced.
- "an extra millivolt at the input, which is a tenth of a 12 mV signal" → "nearly a tenth". It's 8%.
- "no slew-rate limit" → "no slew-rate limit (a cap on how fast the output can change)". The word hasn't come up by this point; the course explains it later, for servos.

Checked by hand: G = 10.9988 and the errors of 0.01% and 0.02%; 55 µV, 0.499945 V and 5.4994 V in the drawing; 12.5 and 12.4 mV; the effective gain of 95; a gain of 300, 6.1 mV/N, about 3 kHz and 0.6 V on the thrust stand. The lever drawing is in proportion.
Checked with the simulator: 5.50 V at a gain of 11 and clipping at ±12 V; 1.10 V at 2.2 and 5.00 V at 10, with the − input within 50 µV of 0 V; the buffer at 4.50 V down to 100 Ω; the bridge at 11.8 mV and 3.68 V for ΔR = 10 Ω, and its goal of 3.5 V reached near 8.4 Ω; the comparator high for a third of the time at 1 V and never above 2 V.

Left:
- β is the feedback fraction here and the current gain in the BJT lesson. It's defined where it first appears and both uses are standard.
- "gain–bandwidth product" is printed in bold and again as a glossary link three sentences later. A small repetition, not a fault.
- Two formulas in the solutions of `brownout-divider` and `gbw-bandwidth` are wider than a phone; they scroll.

## glossary-e3.yaml
Read: all, against the diodes, BJT and MOSFET lessons.

Changed: the short definition of the BJT, "about β times larger" → "typically 50 to 300 times larger". β isn't known to someone who opens the entry from another lesson.

## glossary-e4.yaml
Not read.

## Files that are not mine
- `src/widgets/electronics/bjt-load-line.tsx`: at the default settings the label "active" sits on the dashed load line.
- "read-out" → "readout", the spelling most of the course uses: `content/07-electronics/07-ac-impedance-filters.md` line 166, `content/07-electronics/08-lab-rc-filters.md` lines 240 and 314, `content/12-comms/09-deep-space-network.md` line 201, and the texts a reader sees in `src/widgets/electronics/`: `filter-response.tsx` line 104, and line 7 (the description) of `circuits/pmos-high-side.ts`, `circuits/voltage-divider.ts`, `circuits/pwm-rc-filter.ts` and `circuits/ohmmeter.ts`.
- `src/build/markdown.ts`, small and site-wide: in plain text a number and its unit part at the end of a line on a phone ("220 / Ω", "0 / V"). A non-breaking space between them would cure it.

## Decisions
None needed.
