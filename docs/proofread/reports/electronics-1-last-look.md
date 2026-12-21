# Last look: electronics-1

The lessons read as finished pages, then every problem worked before its solution was opened. Line numbers are those of the file after the edits.

## Where I stopped

Paused on 21 December 2026 at 18:10, because work was to stop for the day. Every file I touched is whole: `bun run check --lesson <id>` gives 0 errors and 0 warnings for the six lessons, and so does `bun run check --part electronics`.

**Read to the end, corrected and checked** (pages, phone pages, drawings, one variant of every problem, simulator numbers): charge-voltage-current, lab-bench-basics, kirchhoff-dividers, circuit-analysis, capacitors-rc, inductors-rlc.

**Not read at all, start from the first line:**

- `content/07-electronics/07-ac-impedance-filters.md` (14 pages; drawings `ac-impedance-filters-phasors.svg` and `ac-impedance-filters-square.svg`)
- `content/07-electronics/08-lab-rc-filters.md` (16 pages; read each step as someone with the parts on the table: pins D9, A0, A1, polarity, values, and the Arduino sketch)
- `glossary-e2.yaml` (I only changed one sentence in it). `glossary-e1.yaml` is read.

**Next, in this order:**

1. `07-ac-impedance-filters.md`, page 1. Known before reading, nothing changed yet:
   - line 166: "read-out" → "readout"
   - formulas wider than a phone, measured (358 px fit in the text, 318 px in a box): line 41 (426 px), 69 (393), 78 (335, in a box), 114 (450), 122 (411), 138 (375), 224 (429), 247 (726, in a box), 371 (377). Look at each on its phone page. I split or tightened a formula only where the cut hid the result or left something that reads as a finished, false equation; `\qquad` → `\quad` is often enough, otherwise `\begin{aligned}` with one step per row (example: `06-inductors-rlc.md` line 346).
   - to do as well: run the presets rc-lowpass and rc-highpass against the numbers in the text; both were changed on 21 December.
2. `08-lab-rc-filters.md`, page 1. Known: "read-out" → "readout" at lines 240 and 314. No formula is too wide.
3. `glossary-e2.yaml`, every entry against the lesson that uses it, then `bun run check --part electronics`.
4. "For the app" at the end of this file: none of it is done.

Helpers, in a temporary folder that a restart may empty (`<scratch>/last-look/electronics-1/`): `fits.ts <lesson.md>` measures every display formula at phone width; `sim.ts <preset> [R1.value=… S1.closed=true] [--t s]` runs a simulator preset without a browser and prints every probe and part; `sheets.sh <lesson-id>` puts the phone pages on contact sheets; `start/` holds every file of the batch as it was before my first edit, for a diff.

## charge-voltage-current

Read: all (pages, phone pages, one variant of every problem worked by hand).

Changed:

- Line 52. "We pick one node, call it 0 V" used *node* two lessons before it is explained (kirchhoff-dividers). Now "We pick one node (a point where wires join), call it 0 V".
- Line 103. "read-outs" → "readouts" (the American form, and the one the rest of the course uses), $9/1000$ → $9/1{,}000$ (thousands comma ruling), and "If you hover over R1" → "If you hover over R1, or tap it on a phone," (a phone has no hover; tapping a part opens the same three numbers under the drawing).
- Line 284, `short-circuit-current`, prompt only. One draw in four read "A LiPo pack of 1 cells in series (3.7 V each)". Now "A 1S LiPo pack (the number says how many 3.7 V cells it has in series)", which reads right for 1 to 4 and uses the same notation as `battery-runtime`. Numbers and answer untouched.
- Line 340. `R47` was offered as an example of "the prefix where the decimal point would go", but R is not a prefix and is not in the table above. Added "or an R if there's no prefix".
- Line 344. The E12 list was a display formula 20 px too wide for a phone: it was cut exactly after "68," so nothing showed that 82 was missing. The extra spaces are gone and all twelve values fit (measured in a phone-sized page: 326 px of the 358 px there are).

Left: nothing.

## lab-bench-basics

Read: all, each step as someone with the parts on the table. Every simulator number in the text was run again on the simulator as it stands now (4.70 V, −3.30 V, 5.00 mA and 25 µW, 5.0 A and 25 W, 3.16 mA at 1.84 V, 14.0 mA at 1.92 V and 3.08 V, blue at 3.0 V): all agree. The bench layout (a10, b10 to b14, c14 anode, c16 cathode, a16) is the one the breadboard figure draws, and the LED is the right way around in both.

Changed:

- Lines 90, 92, 146. "read-out" → "readout".
- Line 146. "hover over R1, then over B1" → "hover over R1 (on a phone, tap it), then over B1". As written the step could not be followed on a phone.
- Line 97. The bench card of "Measure a resistor" was titled "Build it", but nothing is built in it. Now "Measure it".
- Line 302. The LED was to read "1.8–2.1 V", when the section before gives a red LED "about 1.8–2.2 V". Now 1.8–2.2 V in both.

Left: the lab assumes a meter with separate mA and V/Ω jacks. The cheapest kit meters have one jack for V, Ω and mA, and there it is the dial that has to be turned back. Nothing in the lab is unsafe on such a meter, so I did not add to it.

## kirchhoff-dividers

Read: all; every derivation done again, all 8 problems worked, and the simulator run for every number in the text (2.81 mA and 6.19 V; 3.60 = 2.45 + 1.15 mA and 5.40 V; 4.5, 4.29, 3.0 and 0.75 V): all agree.

Changed:

- Line 206. "a 100 kΩ pull-down" is a word the reader has not met. Now "a 100 kΩ pull-down resistor", linked to its glossary entry.
- Line 233. The opening says the position sensor on a valve is a voltage divider, and the objectives and the recap both name a potentiometer, but the text never said what one is (only the solution of a practice problem does). Added one sentence: "The position sensor on a valve is a potentiometer, one strip of resistance with a sliding contact, and the contact is the junction of the divider."
- Line 313. On a phone this formula was cut exactly after the second "= V_in", so the page read "V_out = V_in · (fraction) = V_in", which is false. The two steps now stand on two lines.
- Line 287. "This is the loading, and you've already seen it happen" (the glossary term is "loading", so the article was wrong on the page) → "This is called loading, and …".
- Line 177. `\qquad` → `\quad` on both sides of the arrow: the formula for the current was cut in the middle of its fraction on a phone and now fits.

Left: the parallel-resistance formula (line 110) still runs 105 px past the edge of a phone. It is cut in the middle of a symbol, so the reader can see that it goes on. (See "For the app" at the end.)

## circuit-analysis

Read: all; the node equations, Thévenin line, maximum-power and bridge derivations done again, all 7 problems worked, and the simulator run for every number (8.12, 6.83 and 1.29 V; 6.00 and 1.875 V; 3.52 A; 36.3 A, 1.89 V, 67.1 and 65.8 W; −119 and −1.25 mV): all agree.

Changed:

- Line 78. The source "pushes in 12/R1 = 12 mA", three paragraphs after "the source supplies 6 mA". Both are right, but they read as a contradiction. Added "the current it would give if node 1 were held at 0 V".
- Line 81. "a slider in circuit-lab" (the figure's name in the code) → "a slider in the simulator".
- Line 162. "That's the superposition." → "That's called superposition."
- Line 228, caption of the drawing. The drawing and its caption use V_th, but the text up to there has only V_oc; V_th is explained in the box below. Added "(V_th is another name for V_oc)".
- Line 304. On a phone the derivative was cut exactly after "= E²", which reads as a finished and wrong equation, and the next sentence talks about a numerator that could not be seen. Two lines now.
- Line 358. The bridge's small-change expansion was cut on a phone before both of its steps. Three lines now, one per step.
- Line 364. "1100 Ω" → "1,100 Ω" (thousands comma; the two other resistances of the section have it).
- Line 243. "read-out" → "readout".
- Problems `bridge-output` (solution) and `why-bridge` (prompt, solution): "strain gauge" and "instrumentation amplifier" are now glossary links; neither is explained in this lesson. Nothing else in them changed; `arith.ts` is clean.

Left: nothing.

## capacitors-rc

Read: all; every derivation done again, all 8 problems worked, and the simulator run for every number (3.16 V after 1 s, 4.97 V after 5 s; 4.95 V, 4.5 V after 9.5 ms, 3 V after 50 ms, and 45 ms with 4.7 mF): all agree.

Changed:

- Line 346, a rule for the bench. "Electrolytics are polarized. The stripe marks the negative lead" is true of aluminum ones only. On a tantalum chip, which is an electrolytic too, the bar marks the *positive* end, so following the rule would put it in backward, and a reversed tantalum can catch fire. Now "On the common aluminum kind the stripe marks the negative lead (on a tantalum chip the bar marks the positive end)". The glossary entry says the same now.
- Line 195. "Hover over C1" → "Hover over C1, or tap it on a phone,".
- Lines 144–148, 167 and 206: three formulas that were cut off on a phone. In the first the solution the reader is told to use could not be seen at all, and in the third the result was missing after a dangling arrow. The first is now two formulas with "with the solution" between them, the third stands on two lines, and the second has a little less space and fits.

Left: nothing.

## inductors-rlc

Read: all; every derivation done again, the drawing checked arrow by arrow (plates, field, current and B in all four frames are right), all 8 problems worked, and the simulator run for every number (120 mA before opening, 1.20 kV at the switch, 11.9 V after 100 µs, 12.8 V with the diode, current gone after 2 to 3 ms; ringing peak 8.64 V, crossings every 0.63 ms, no overshoot at 200 Ω; the peak is held for four seconds): all agree. The diode is the right way around in the text, the rule, the figure and the recap (cathode to +12 V).

Changed:

- Line 346, the key idea "Series RLC". On a phone the box ended at "Q =", so the quality factor, which the next paragraph explains, could not be seen. Three rows now, one per quantity.
- Line 88. "= 10⁻⁸ × 10⁸ = 1 V" had lost its units on the way and pushed the result "1 V" off the edge of a phone. The step without units is gone.
- Line 189. "read-out" → "readout", three times.
- Line 372. $e^{-0.316} = 0.73$ → ≈ (it is 0.729).

After the edits all 17 display formulas fit a phone (measured).

Left, and reported below: the figure "Inductive kick" starts with the coil at 120 **nA**.

## Glossaries

`glossary-e1.yaml`, read, two entries changed:

- `resistance`: length $L$ → $\ell$, as in the lesson ($L$ is the inductance from 8.6 on).
- `current-limiting-resistor`: the short text gave $R = (V_s - V_f)/I$ without saying what $V_s$ and $V_f$ are. Added "where $V_s$ is the supply voltage and $V_f$ the LED's forward voltage".

`glossary-e2.yaml`, not read, one sentence changed:

- `electrolytic-capacitor`: the stripe rule had no exception for tantalum. Now "on a tantalum chip the bar marks the *positive* end", as in capacitors-rc.

## For the app (files that are not mine; none of this is done)

1. `src/widgets/electronics/circuits/rl-kick.ts`: at t = 0 the coil has only just been switched on, so the figure opens with "Coil current 120 nA" under a caption that says it "carries 120 mA". It takes about a second of watching to get there, and until then opening S1 gives a smaller kick. Start the preset with the coil at its steady 0.12 A, or show currents below a microampere as 0.
2. `src/app/content/Tex.tsx`: a lesson's display formula that is wider than a phone scrolls sideways with nothing to show it, and one cut between two symbols reads as finished ("= V_in", "= E²"). The glossary formulas already fade the edge that has more to show (`data-more`, line 186); give `.math-block` in lessons the same.
3. `src/widgets/electronics/circuits/loaded-divider.ts`: the label "R2 10 kΩ" runs into RL's zigzag, and "S1" sits right under "R1 10 kΩ". Moving RL one square to the right should do it (not tested). In the description "∥" and "≫" come out tiny: "with R1 ∥ R2 = 5 kΩ in series" → "with R1 and R2 in parallel, 5 kΩ, in series", and "(≫ 5 kΩ)" → "(much more than 5 kΩ)".
4. `src/widgets/electronics/circuits/wheatstone-bridge.ts`, line 7: "1000 Ω at 0 °C, here 1100 Ω" → "1,000 Ω at 0 °C, here 1,100 Ω".
5. `src/widgets/electronics/circuits/battery-resistor.ts`, line 7: "Hover over a part to read" → "Hover over a part, or tap it, to read". The same in `src/widgets/electronics/circuit-lab.tsx`, lines 40 and 1199.
6. "read-out" → "readout" in text the learner sees: `content/07-electronics/14-digital-logic.md` line 54, `content/12-comms/09-deep-space-network.md` line 201 ("read-outs"), and the descriptions (line 7) of `voltage-divider.ts`, `ohmmeter.ts`, `pwm-rc-filter.ts` and `pmos-high-side.ts` in `src/widgets/electronics/circuits/`. `grep -rn "read-out" src/widgets` lists some more, part of them comments.
7. Pages: a number and its unit in plain text are split at the end of a line, on phone and desktop ("20 / kΩ", "12 / V", "0.63 / ms", "1.59 / kHz"). A no-break space between a number and a unit, put in when the page is built, would end it everywhere.
