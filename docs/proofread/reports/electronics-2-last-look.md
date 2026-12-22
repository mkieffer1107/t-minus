# electronics-2: the last look (21 December 2026)

Lessons 8.9 to 8.15, read as finished pages (desktop and phone), the quoted circuit
numbers run again in the simulator's own solver, one variant of every problem worked. "Page" is the built page; line numbers are not given because they move.

This batch is finished: all seven lessons, their drawings and problems, and both glossaries.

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

## digital-logic
Read: all (15 pages, 22 phone pages, 7 figures, 7 problems).

Changed:
- **"In a real gate … a few millivolts at the input swing the output across most of the supply" → "In a real inverter … one or two tenths of a volt".** The passage is about the two-transistor inverter drawn above it. The data sheet of a real one, the 74HCU04, gives an open-loop gain of 20 (typical), so 4 V at the output takes 0.2 V at the input. (I read that figure in a search result's extract of the data sheet; the maker's own PDF refused to open.) Millivolts would need three inverters in a row.
- **`pullup-max`, prompt: the leakage flows "out of the pin to ground" → "into the pin, and through the chip to ground".** Current out of a pin would lift the line; the solution (rightly) lets it pull the line down. V_DD is now said to be the supply voltage; the letter had not been used before.
- **"For a slow signal going one way, a resistor divider will do" → "going from 5 V down to 3.3 V".** The paragraph covers both directions, and a divider can't raise 3.3 V to 5 V. The last sentence now sends signals that go up to a chip or a MOSFET circuit.
- `cmos-dynamic-power`, second prompt: "toggled between 0 and V once per cycle" → "driven up to V and back down to 0 once per cycle". One toggle is often counted as one edge, which gives half the answer.
- "in their current-limited region" → "in saturation, the region where a MOSFET's current has leveled off". That is what the MOSFET lesson calls it; "current-limited" was used nowhere else. "Transfer curve" → "curve of output against input".
- "force current through the pin's protection diodes" → "through the diode inside the chip that joins the pin to its 3.3 V supply". The diodes had not been mentioned, and now it's clear why 5 V makes one conduct.
- Half adder: "check … against A + B in binary" now adds "(the plus is ordinary addition here, not OR)". Three paragraphs earlier A + B was defined as OR.
- "Datasheets give register contents and addresses this way" now says in a clause what a register is; the word is used three times before the next section builds one.
- "How much does one switch of the output cost?" → "How much does it cost to switch the output once?" ("switch" is the transistor in this lesson).
- "the adder at the center of a processor" → "of a 32-bit processor" (32 full adders; the Uno's processor has 8 bits).
- "An IMU's accelerometer": first use of IMU in the course, now with its glossary link. "we'd have got" → "we'd have gotten". "at all … at all" in the solution of `noise-margin` → once.
- `figures/digital-logic-nand.svg`: the wire from the right-hand P switch met the output line without a junction dot, in both panels, while the corner above it had one. The dot is now on the junction. The labels P and B of that switch moved 6 px away from its open blade.

Checked by running the presets: supply current zero up to 1.5 V, 1.00 mA at 2.5 V, zero from 3.5 V; the output stays wherever it was between 1.0 and 4.0 V; all four NAND rows; 3.27, 3.0 and 1.65 V and 0.33 mA for the pull-up. The latch settles after two gate delays, after one from S = R = 1, and never when both are released together. All six truth-table counts and all seven hexadecimal values.

Left:
- `truth-table-count`: the solution gives the count but not the rows, so somebody who got a different count can't see where they went wrong. Listing the rows of each case would help; it's an addition, so I didn't make it.
- On a phone the last heading but one breaks as "Logic levels: 3.3 / V against 5 V", and one line as "An N / -bit adder". Both come from the site's code (see "Files that are not mine").

## microcontrollers
Read: all (12 pages, 19 phone pages, 3 figures, 7 problems, both listings). The phone pictures were made before my edits, so I used them for the layout only.

Changed:
- **`pwm-resolution`, both numbers and answer kept: "A timer" → "A 32-bit timer".** Three of the 25 variants need 72,000 to 240,000 steps. A 16-bit timer, the kind the lesson before this one builds, stops at 65,536 and can't be set up that way.
- **After the sampler figure: "The figure reports the middle of each step, not the bottom, so it's never off by more than half an LSB."** The text above says the firmware gets the bottom of the step, but the figure draws the middle, so its first sample shows 1.75 V for an input of 1.65 V.
- **First listing: `IMU_INT_PIN` was never defined, so the sketch would not compile.** Added `const int IMU_INT_PIN = 2;` with the comment "on the Uno it has to be pin 2 or 3".
- Both listings: four comments ran off the right edge of the code box, even on a wide page. Shortened; no line is now longer than 80 characters, which fits.
- Opening: "is usually a board smaller than a stick of gum, and it costs a few dollars" → "can be a board … that costs a few dollars". The ready-made ones I looked up cost about $300 to $400. "A thousand times a second" → "Hundreds of times a second", the rate this lesson, flight-computers and digital-control give for the whole loop.
- "the program can only work with whole numbers" → "with numbers". The last section is about floating point.
- "Code" was used for the ADC's number before it was introduced, and can be taken for the program. It's now introduced where the number first comes out.
- "3.3/4,096 = 0.806 mV" → "3.3 V/4,096 = 0.806 mV".
- "The two cures are different, too": no two things had been named. → "Noise and an offset have different cures, too."
- "it's used in two places": "it" was the control law. → "T comes into it in two places". "Phase margin" now has its glossary link; it belongs to the Control part.
- "The second is the choice between fixed and floating point" → "The second comes with the choice": the trap is the rounding, not the choice. "its value × 2⁻¹⁵" → "its value times a fixed power of two, often 2⁻¹⁵", since the scale is the programmer's to pick.
- Words explained where they first stand: breakwire, FIFO and DMA (solution and rubric of `poll-or-interrupt`). "State machine" has its glossary link. "an 8-bit AVR" → "the Uno's 8-bit processor".

Checked by hand: every number in the text (0.806 and 0.23 mV; 6.12 mV/N, 0.132 N, code 1,519, or 1,518 with rounded values; 0.53 N at 10 bits; forty steps in a percent; 800 and 16,000 steps; top 39,999 and 2,000 servo positions; 71.6 minutes, 49.7 days, 16.8 s). The figure's readouts for the settings the text names, recomputed from its code. The wait in the loop is safe across the wrap, and the late-tick argument is right. The thrust-stand example keeps the op-amp lesson's promise with the same numbers. One variant of each problem worked before reading its solution: all agree. `arith.ts` on the six numeric ones: nothing wrong.

Left:
- The first listing has no `loop()`, so it still isn't a whole sketch; it says "illustrative", and so does the second, whose three functions are placeholders.
- On a phone the comments of both listings are off the right edge of the code box (it scrolls).

## glossary-e3.yaml
Read: all, against the diodes, BJT and MOSFET lessons.

Changed: the short definition of the BJT, "about β times larger" → "typically 50 to 300 times larger". β isn't known to someone who opens the entry from another lesson.

## glossary-e4.yaml
Read: all 25 entries, against opamps, digital-logic and microcontrollers.

Changed:
- **Control loop rate: "Flight computers typically run attitude loops at hundreds of hertz to a few kilohertz" → "at tens of hertz on large launch vehicles and at hundreds of hertz on small vehicles".** gnc-architecture gives 50 to 100 Hz and more, and 25 a second for the Saturn V; digital-control gives 100 to 1,000 Hz on small vehicles.
- Logic gate: "a NAND takes four transistors" → "a two-input NAND".
- Analog-to-digital converter: dividing by 2^N − 1 instead of 2^N makes a difference of "one count" → "at most one count" (it's one only at the top of the range).
- CMOS: the activity factor α was named but not explained, and the lesson's formula has no α. Now "the fraction of C that is charged and discharged in each clock cycle".
- Gain–bandwidth product: β was not defined in the entry. Now "an amplifier that feeds back a fraction β of its output".
- Hardware timer: the formula uses a prescaler that was not explained. Now "a clock, divided down by a whole number called the *prescaler*".
- Wheatstone bridge: "a large common-mode voltage" → "the V_ex/2 that both mid-points share (the common-mode voltage)".
- Quantization: LSB is one of the entry's other names and was never spelled out. Now "(least significant bit)".

Left: nothing. `bun run check --part electronics`: 0 errors, 0 warnings.

## Files that are not mine
Still open:
- `src/app/content/Tex.tsx`, `SectionTitle`: a heading is printed without the rule that keeps a number with its unit, so a phone shows "Logic levels: 3.3 / V against 5 V". `return <>{s.title}</>;` → `return <>{typeset(s.title)}</>;`, in the line after it `: part` → `: typeset(part)`, and `import { typeset } from "./typeset";`. Two more headings have a number with a unit: "Trying it at 3.3 V" (transistors-mosfet) and "One satellite at 550 km" (orbit-zoo). Not tried, since I run no server.
- `src/app/content/Blocks.tsx`, `case "text"`: a formula can be parted from a hyphen after it ("An N / -bit adder"). There are 86 such places in the course (x-axis, N-bit, n-th). Setting the "-word" together with the formula, as `opening` does with a bracket before one, would cure them all. Not tried.
- `src/widgets/electronics/filter-response.tsx` line 104: "watch the read-outs" → "watch the readouts".
- `src/widgets/electronics/bjt-load-line.tsx`: at the default settings the label "active" sits on the dashed load line.
- `content/01-mechanics/04-momentum-impulse.md` line 37: "People have got this wrong in print." → "People have gotten this wrong in print."
- `content/11-gnc/07-lab-landing.md` line 246: "from wherever the vehicle has got to" → "from wherever the vehicle has gotten to"

Done by others since I first listed them: "read-out" → "readout" in the lessons and the circuit descriptions, and a number and its unit staying on one line in running text.

## Decisions
None needed.
