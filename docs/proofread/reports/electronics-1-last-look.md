# Last look: electronics-1

The lessons read as finished pages, then every problem worked before its solution was opened. Line numbers are those of the file after the edits.

Finished on 21 December 2026: the eight lessons and both glossaries of this batch are read, corrected and checked, and `bun run check --part electronics` gives 0 errors and 0 warnings.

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

## ac-impedance-filters

Read: all (pages, phone pages, both drawings); every derivation done again, all 8 problems worked before their solutions were opened, and both simulators run for every number in the text and the table (low-pass 0.96, 0.71, 0.31 and 0.10; high-pass 0.29 at 300 Hz): all agree. The drawings are right: the triangle's legs are 4 to 3, as its label says, and the square-wave curves turn back at 92% and 15% of the swing.

Changed:

- Lines 249–257, the key idea "Decibels". Its one formula held both cases and was wider than the box *on a desktop* (726 px in 664): it was cut off at "(p", so nothing said that the second half is the rule for powers. Now two formulas in one sentence: "For amplitudes (volts, amps), …, and for powers, …". (Since then the site shrinks such a formula by itself; I kept the two, because each case is now named before its formula.) The landmarks said "in amplitude" only at −3 dB, which left ×0.1 and ×2 open. Now "Some landmarks, in amplitude: …".
- Line 80, the key idea "Impedance". The word was never said to be the ratio the lesson had just worked out. Now "Impedances, the ratios $\tilde V/\tilde I$, combine exactly like resistances".
- Line 164. The low-pass simulator came straight after the paragraph on the high-pass. Added "Let's try both in the simulator, the low-pass first."
- Line 270. "Drag the frequency marker to 995 Hz and you should read −3.0 dB and −45°" cannot be done: the slider's nearest stops are 993 Hz and 1.01 kHz. Now "as near to 995 Hz as it will go and you should read about …".
- Line 33. "a filter, a circuit that lets slow signals through and blocks fast ones" defined every filter as a low-pass. Now "with a filter, in this case a circuit that …".
- Line 35 and line 431 (recap). "every AC circuit is a voltage divider again" is not true. Now "the filter is a voltage divider again", and in the recap "combine like resistances, so an RC filter is a complex voltage divider".
- Line 264. "falling at −20 dB per decade" says it falls by a negative amount. Now "with a slope of −20 dB per decade".
- Line 343, `lowpass-phase`, solution only: $\varphi = -\arctan\ldots$ → $\angle H = -\arctan\ldots$. In the drawing φ is the lag, a positive angle, and the hint says ∠H.
- Line 421, `antialias-design`, solution only: $\sqrt{999.0}$ → $\sqrt{999}$ (`{{ratio:4}}` → `{{ratio}}`).
- Small: line 373 "at 2 kHz" → "near 2 kHz" (the opening says 2,050 Hz); line 389 "poles" is now a glossary link; line 396 "If they aren't" → "If they aren't like that"; lines 125, 131, 148 "change-over" → "changeover", as in the other lessons.

Left: nothing.

## lab-rc-filters

Read: all (pages, phone pages; the lab has no drawings of its own), each step as someone with the parts on the table: rails, D9, A0, A1, polarity and values are right. Every simulator number was run again (3.16 V after 0.82, 1.00 and 1.20 s with 82, 100 and 120 µF; ripple 2.35 V, 255, 54 and 25.5 mV): all agree. All 6 problems were worked before their solutions were opened. The sketch compiles without a warning, and run against a small model of an Uno and these parts it prints what the text promises: `tau_ms=992`; |H| = 0.96, 0.71 and 0.16 at 5, 16 and 100 Hz; a mean of 2.51 V with 259 and 34 mV of ripple. It has still not been run on hardware, as the lesson says.

Changed:

- Lines 204 and 206, the answer to "Stop and think" after step 1. It said that on a 4.8 V supply, timing the climb to 3.16 V gives a 7% error. With the sketch as printed it doesn't: the ADC measures against that same supply, so a board with `VREF` left at 5.0 reads its own 4.8 V as 5.0 V, and what it calls 3.16 V is still 63.2% of the way (run: 1,002 ms, no error). The error is there once `VREF` is set to the true 4.8 (run: 1,072 ms, 7%). Now "Say the supply is 4.8 V, and you've measured that and typed it in as `VREF`, so the sketch reads true volts." The next paragraph had the same slip, "if the supply is low, every reading is scaled the same way". Now "if `VREF` isn't what the supply really is, every reading is off by the same factor".
- Line 252, the function generator. Only the A1 jumper was to come out. A0 stayed on the node, and the protection diode of an unpowered pin would hold the node near 0.6 V, so the output would read far too small and the corner would come out wrong. Both jumpers come out now ("because with the board unplugged its supply is 0 V, and a pin should never be driven above its supply"), and D9 and A0 go back afterward.
- Line 411. "flip S1 to ground and back" → "flip S1 to ground, give C1 time to empty, and flip it back". After only a second at ground the 82 µF climb takes 0.53 s, not the 0.82 s the text promises. Also "100 µF ± 20%" → "100 µF ±20%", which had come apart after the ± at the end of a line.
- Line 314. "Give the ripple readout a moment to settle after each change (the scope window is 10 ms)". It needs about ten seconds with the values in the last row (run), and the window isn't why. Now "(about ten seconds with the values in the last row)".
- Line 51. "For step 2 only" stood in a numbered list that has a step 2 of its own. Now "For step 2 of the lab only".
- Lines 275 and 289. $V$ and the $pp$ of $\Delta V_{pp}$ were not explained. Added "(with $V$ the pin's 5 V)" and "(pp is short for peak-to-peak)".
- Line 292. "a bigger capacitor or faster switching both help" → "and".
- Line 359, `predict-ripple`, solution only: $T = 1/490\,\text{Hz}$ → $T = 1/(490\,\text{Hz})$.
- Line 469, recap. "A linear filter passes each harmonic of a square wave by |H|" → "multiplies".
- Small: lines 351, 438, 446 "50 %" → "50%" inside formulas; lines 397, 417, 462, 464 a plain "τ" is now typeset like the others.

Left: "about 25 mV" for 10 kΩ and 10 µF, where the simulator settles at 25.5 mV; it is said to be approximate. No answer, unit, level or tolerance was changed in either lesson.

## Glossaries

`glossary-e1.yaml`, read, two entries changed:

- `resistance`: length $L$ → $\ell$, as in the lesson ($L$ is the inductance from 8.6 on).
- `current-limiting-resistor`: the short text gave $R = (V_s - V_f)/I$ without saying what $V_s$ and $V_f$ are. Added "where $V_s$ is the supply voltage and $V_f$ the LED's forward voltage".

`glossary-e2.yaml`, read, every entry against the lessons that use it, three entries changed:

- `electrolytic-capacitor`: the stripe rule had no exception for tantalum. Now "on a tantalum chip the bar marks the *positive* end", as in capacitors-rc.
- `bode-plot`: "falls at −20 dB/decade" → "falls at 20 dB/decade", as `low-pass-filter` has it.
- `rc-time-constant`: its other name was printed as "tau = RC". Now "τ = RC", with the word "tau" kept as a second name so that the search box still finds it.

Left: `resonant-frequency` writes $\omega_0$ where the text of inductors-rlc writes $\omega_n$ (the solution of `resonant-frequency-lc` has $\omega_0$ too). Each says what it means where it stands. The name "-3 dB frequency" has a hyphen for its minus sign; I left it, because that is what a learner types into the search box.

## For the app (files that are not mine)

**Still open:**

1. `src/app/content/typeset.tsx`, `NUMBER_UNIT`: a number keeps its unit now, but the list has no farads and no henries, and this part is full of them ("C1 = 1 / µF" and "100 / nF" still come apart at the end of a line; about 75 places in the course). Change `[kM]?Ω|` to `[mkM]?Ω|[pnµm]?F|[nµm]?H|`. While there: mW, mN, mJ, mAh, rad/s, rpm and °/s are missing too. Tried on 17 samples ("2 H₂O", "3 Falcon" and "step 2 pins" stay as they are), not against the tests:

   ```
   /(\d) (?=(?:[kcmµn]?m|[kmµ]?g|t|[mkM]?N|[kMGh]?Pa|bar|psi|[mkMG]?W|[kmµ]?V|[mµ]?A|m?Ah|[mkM]?Ω|[pnµm]?F|[nµm]?H|[kMGT]?Hz|[mµn]?s|h|min|[mkM]?J|K|AU|dB|dBW|dBm|dBi|[kMGT]?bit|rad|rpm|°C?)(?:\/|[²³])?(?![\p{L}\p{N}]))/gu
   ```

2. `src/app/styles/prose.css`, line 67: the code font joins pairs of signs, so in a sketch the learner has to read and type, `>=` is drawn as ⩾, `==` as one long sign, and `++` and `//` run together. In `.code-block code { all: unset; font-family: var(--font-mono); white-space: pre; }` add `font-variant-ligatures: none;` (tried on a picture of the same font: all four come out right). The same line belongs in `.prose code` just above it.
3. Code boxes (`<pre className="code-block">`, `src/app/content/Blocks.tsx`): lines longer than the box scroll sideways and nothing shows it; on a phone that is most of the sketch's comments. Tables and formulas now fade at the edge that has more (`watchBox` and `markMore` in `Tex.tsx`, `[data-more]` in `prose.css`); give code boxes the same.
4. `src/widgets/electronics/filter-response.tsx`, line 104, caption: "watch the read-outs" → "watch the readouts". It is the last one a learner can see; the others in `src/` are in comments.

**Done by others since I first wrote this list** (looked up in the files as they stand on 21 December, 22:20): the coil of `rl-kick.ts` starts at its steady 120 mA; wide formulas break at their equals signs and fade at the edge; the labels and wording of `loaded-divider.ts`; the commas in `wheatstone-bridge.ts`; "or tap it" in `battery-resistor.ts` and `circuit-lab.tsx`; "readout" in the lessons and circuit descriptions.
