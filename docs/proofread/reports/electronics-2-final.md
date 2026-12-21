# electronics-2: finishing pass

Batch: diodes, transistors-bjt, transistors-mosfet, lab-transistor-switch, opamps, digital-logic, microcontrollers; glossary-e3.yaml, glossary-e4.yaml; the twelve drawings these lessons show.

How the simulator claims were checked: a headless copy of the circuit lab's own clock (same time step, scope window, running statistics and number formatting as `circuit-lab.tsx`), driven through each step the lesson tells the reader to take, printing each read-out as the reader sees it. How the arithmetic was checked: `tools/arith.ts` before and after, a counter that tries a print format on every variant of a problem, and two sampled variants of each problem read by hand.

Consistency findings: `tools/findings.py electronics-2` prints one (N12, Boltzmann's constant), and its ruling leaves these files as they are ($k_B$ in diodes and glossary-e3 is already right). Nothing to apply.

## diodes

Edits of the last pass (3): all read in place and right.

Corrected:
- **Reverse-polarity steps (Diodes that protect a flight board).** "Flip S1 to reverse the battery, and the board sees essentially 0 V. Close S2 to bypass D1 and flip again, and now the board sees −9 V." After the first flip the battery is already reversed, so flipping again puts it the right way and the board reads +9.00 V. Now: "Leave the battery reversed and close S2, which bypasses D1, and now the board sees −9 V" (simulated: 8.23 V, 0 V, −9.00 V).
- **Inductive kick.** "leaps to about 1,200 V" → "leaps to 1.2 kV (watch the **Peak voltage** read-out)". `fig-circuits.md` asked for "about a kilovolt", because the read-out used to show 1.00 kV. While I was working the figure editor made the scope record the first instant after a switch is flipped (`circuit-lab.tsx`, `seenRef`), and with that change the read-out shows 1.20 kV, which is 120 mA × 10 kΩ. If that change is taken back, this sentence and the same one in the lab have to say "about a kilovolt". "Now close S2 to connect the diode, and repeat" did not say that S1 has to be closed first; now it does.
- Alt text of both figures and the `<title>` of both drawings printed "I_s"; now "I s".

Arithmetic:
- decade-current: "10.2 × 0.5 = 5.09" (false in 24 of 140 variants) → ratio to four figures and ≈; 0 of 140.
- ripple-estimate: "0.0155/(50 × 470×10⁻⁶) = 0.661" (37 of 198) → current to four figures and ≈; 0 of 198.
- led-supply-sag: "(4.5 − 3.0)/100 = 15.0 mA" (198 of 198, amperes set equal to milliamperes) → "(4.5 − 3.0) V/100 Ω = 15.0 mA". The scanner still lists these two lines as "scaled": they carry units on both sides and are true. The percentage is now worked from the given numbers, "0.3/(4.5 − 3.0) = 20.0 %", because the two rounded currents gave a different third figure in some variants.
- Zener section: "(9 − 5.1)/220 = 17.7 mA" → "(9 − 5.1) V/220 Ω = 17.7 mA".
- led-resistor, zener-design, reverse-diode-loss, why-flyback: read, right.

Left: nothing.

## transistors-bjt

Edits of the last pass (14): all read in place and right. The power numbers they introduced (0.54 mW + 0.65 mW = 1.2 mW saturated at 4.7 kΩ, 6.2 mW at 100 kΩ) agree with the simulator (1.19 mW, 6.16 mW).

Corrected:
- `figures/transistors-bjt-energy.svg`, `<title>` (shown as a tooltip): "the electrons drift across it by diffusion" → "the electrons cross it by diffusion", as the alt text says. In both, "set by V_BE" → "set by the base-emitter voltage".

Every reading the lesson quotes from the load-line figure and from the two circuits was reproduced (1.77 mA, 0.07 V and 13 mW; 0.91 mA, 8.3 mA, 0.065 V; 4.3 mA, 1.4 V; 0.17 V at 47 kΩ; a β of 70 there gives 0.71 V, not saturated; follower 3.92 V, 39 µA, 2.1 V with 100 Ω).

Arithmetic:
- base-resistor: "(3.3 − 0.7)/0.0104 = 249" (false in 10 of 30 variants; the shown numbers give 250) → currents to four figures and ≈; 0 of 30.
- active-operating-point: "80 × 10.5 µA = 0.836 mA" (48 of 432) → base current to four figures and ≈; "12 − 0.640 mA × 470 Ω = 11.7 V" → "12 V − 0.640 mA × 470 Ω = 11.7 V". The scanner still lists the last line as "off" because it does not read units; it is true in 431 of 432 variants and a rounding tie in the other.
- Worked example, prose and one rubric line: volts written in "(5 − 2.2 − 0.1) V/330 Ω = 8.2 mA", "(5 − 0.7) V/0.82 mA = 5.2 kΩ", "(1.5 − 0.67) V/47 kΩ", "(5 − 0.7) V/4.7 kΩ", "(3.3 − 0.7) V/10 mA = 260 Ω".
- beta-from-currents, switch-dissipation, pin-or-transistor, follower-output: read, right.

Left: nothing.

## transistors-mosfet

Edits of the last pass: read in place and right. The two moved problems (conduction-loss, switching-loss) sit at the end of "Conduction and switching losses", which teaches everything they need, and the worked example's "the next section says what that is" is still true.

Editor's list, finished:
- **pwm-average-current** now says that the motor is held still: "A motor that's held still is just its winding, here 18 Ω with a significant inductance." I = DV/R is wrong for a motor that turns, and the solution says so in one sentence. "$D V = 0.5 × 14.8 $ V" also had its unit outside the formula; fixed.
- The same caveat was missing where the prose tries the simulator's motor (Ripple and the body diode); one sentence added, linking the lesson that treats it.
- **The presets `gate-pulldown` and `valve-driver` were compared with the lesson.** They agree in every part value and step. Simulated: valve 1.20 mA idle, 494 mA on, drain at most 12.8 V, under 50 mA after 3.86 ms, 0 V with the harness open; gate holds 3.30 V when let go, and with the pull-down reaches 1.5 V after 0.158 ms. The other three circuits agree too (14.0 mA and 3.9 mV; 2.2 mA at 1.55 V; 23.8 mV across Q1; 240 mA, 870 mA, ripple 0.23 A and 0.05 A). Two descriptions said "round" for "around"; the figure editor has since changed them.

Corrected:
- "a few hundredths of an ohm that's a few millivolts" → "for our half ampere through a few hundredths of an ohm that's only 10 or 20 millivolts" (0.5 A × 0.02 to 0.05 Ω).
- "in each half of the period" → "in each part of the period" (they are halves only at 50% duty).
- `figures/transistors-mosfet-pwm-paths.svg`, `<title>`: "circulates round" → "circulates around".

Arithmetic:
- on-resistance-square-law: "1/(2 × (3.3 − 1)) = 217 mΩ" (132 of 132) → "= 0.217 Ω = 217 mΩ".
- switching-loss: "½ × 12 × 1 × (2 × 50 ns) × 1 kHz = 0.600 mW" (162 of 162) → volts and amperes written in; 0 of 162.
- pulldown-turnoff: the time constant was printed to three figures, and using it gave another last figure in 32 of 216 variants (1030 µs gives 883, printed 887) → four figures; 0 of 216.
- Worked example and think box: "0.5² × 0.060 = 15 mW", "½ × 12 × 0.5 × 200 ns × 20 kHz = 12 mW", "0.25 × 0.05 = 12.5 mV", "0.5 × 0.25² × 0.05 = 1.6 mW" → units on both sides.
- gate-safety, conduction-loss, pwm-average-current, pwm-ripple: read, right.

Left: nothing.

## lab-transistor-switch

Edits of the last pass (14): all read in place and right.

Every bench step was worked through as written, part by part. Three places could have cost the reader a part or a board, or left the circuit wrong:
- **The floating-gate experiment** came right after the potentiometer had been wired to the gate resistor, and never said to disconnect it. With the wiper in place the gate isn't floating at all, and with the knob at its GND end the jumper to 5 V is a dead short through the wiper. The question now says to take the wiper wire out first, with the power off.
- **The pull-down** is taken out for that experiment, and the motor step then said to leave it "where it was". It now says to put it back.
- **The PWM step** said to "move the free end of the gate resistor from the jumper to pin 9". A reader who added the wire and left the jumper in 5V would drive an output pin against 5 V. It now says to move the 5V end of the jumper to pin 9. The motor step likewise puts the jumper in the gate row with its other end free until the power is on.
- Added to the power-up warning: don't hold the shaft still, because a stalled motor can draw ten times its running current (the figure the actuators lesson uses).

Corrected:
- **Inductive kick:** "leaps to about 1,200 V" → "leaps to 1.2 kV (watch the **Peak voltage** read-out)", as in the diodes lesson, and with the same condition.
- "The readouts show I_C = 0.92 mA" → 925 µA, which is what is shown.
- "runs hot" for an 8 mA LED switch that has just left saturation (3 mW) → it dims the load, and a heavier load would run hot.
- "You won't see the kick itself. It lasts microseconds" → with the diode in place it lasts longer than that, "well under a millisecond".
- "Fresh alkaline AA cells give about 6 V" → "a little over 6 V" (the servo lab says 6.4 V).
- The winding model behind I = DV/R now says it's right for a motor held still.

Expected readings checked by calculation and simulation, all right: 4.3 V and 9 µA across 470 kΩ; 0.3 V and 2.7 V at β = 100, 0.9 V and 2.1 V at β = 300 (between the red and the green LED); 0.17 V at 47 kΩ, and with β = 80 it does come out of saturation (0.40 V); 4 mV, 14 mA, 2 mA at 1.55 V; 12.8 V with the diode; 0.87 A, 0.23 A and 0.05 A of ripple; 0.35 mV across a real IRLZ44N with the LED, under 10 mV with 0.3 A of motor current.

Arithmetic:
- lab-led-current: "(5 − 1.9 − 0.1)/220 = 13.6 mA" (6 of 6) → volts and ohms written in; and "about 6.4/10 mA of base current" → "about 0.64 mA".
- lab-beta-from-readings: "2.33 mA/8.98 µA = 260" and the like (392 of 1638 variants false, by up to six in the last figure) → four figures and ≈; 0 false.
- lab-vds-prediction: "19 mA × 50 mΩ = 0.950 mV" was true but left the unit step to the reader → "= 950 µV = 0.950 mV".
- Bench card: "(5 − 1.9)/220 ≈ 14 mA" → "(5 − 1.9) V/220 Ω ≈ 14 mA".
- lab-duty-for-current, lab-diagnose: read, right.

Left: nothing.

## opamps

Edits of the last pass (9): all read in place and right. The moved problem (why-rules-fail) sits at the end of "Comparators and the rails", after both the comparator and the rail are taught. The buffer instruction uses the control names on the screen (**Connect the load**, **Load RL**).

Corrected:
- Alt text of the lever figure and the `<title>` of `figures/opamps-lever.svg`: "R_in of 10 kilohms and R_f of 22 kilohms" → "its input resistor of 10 kilohms and its feedback resistor of 22 kilohms".
- **Bridge circuit:** the text derives the signal with the gauge in the *lower* half of its divider, so its mid-point rises. In the circuit the gauge is in the *upper* half, its mid-point falls (2.50 → 2.49 V), and it feeds the $V_1$ input. One parenthesis now says so where the reader starts dragging ΔR.
- "1 M/10.5 k ≈ 95" → units written in.

Simulated, all as the lesson says: 5.50 V at a gain of 11, clipping at 12.0 V with 1.5 V in; inverting 1.10 V, 5.00 V at a gain of 10, the − input never more than 50.0 µV from zero; buffer 4.50 V down to 100 Ω; bridge 11.8 mV and 3.68 V at 10 Ω; the LED on for the fraction of time the sine is above the threshold, and never above 2 V.

Arithmetic:
- noninv-gain: "3.136 × 0.18 = 0.565" (16 of 1119) → ≈; 0.
- inverting-clip: "−4.545 × 0.2 = −0.9091" (140 of 1280) → worked from the numbers given, "−(10/2.2) × 0.2 V = −0.9091 V"; 0.
- buffer-vs-load: "5 × 1.803/(10 + 1.803) = 0.7639" (6 of 48) → parallel resistance to five figures; 0.
- load-cell-chain: "0.2 × 490.3 = 98.07" (456 of 2584) and "0.1237 V/250 = 0.4950 mV" (188) → results to three figures and ≈; 0. The scanner still lists the second as "scaled": it carries units on both sides.
- closed-loop-exact, brownout-divider, why-rules-fail, gbw-bandwidth: read, right.

Left: the `summary` in the frontmatter says "the amplifiers, buffers and comparators built that way", that is, by negative feedback, which a comparator is not. It isn't a typo, so I left it. Suggested: "How negative feedback turns an op-amp's huge, sloppy gain into a precise one, and how amplifiers, buffers and comparators get a real sensor's signal ready for an ADC."

## digital-logic

Edits of the last pass (9): all read in place and right.

Corrected:
- **NAND section:** "(the simulation shows picoamps of leakage)" → "(A real gate leaks a little, picoamps to nanoamps.)" The leakage in the model is 14 to 18 pA and the read-out shows 0 A; the sentence no longer depends on what is displayed.
- **Pull-up button:** "drops from 3.27 V to 0 V" → "to practically 0 V" (0.33 mA through the closed switch leaves 330 nV; under the figure editor's new display floor of 1 µV the read-out says 0 V).
- **`figures/digital-logic-nand.svg`:** the colored route in the right-hand copy ran from the closed P-MOSFET to the dead end on the left, and the wire to "output 1" was left black. It now runs from +5 V through the P-MOSFET to the output, and in the left-hand copy from the output through both N-MOSFETs to ground, which is what the caption says.

Simulated, all as the lesson says: inverter supply current 0 up to 1.5 V, 1.00 mA at 2.5 V, 0 from 3.5 V; the four NAND cases; pull-up 3.27, 3.00 and 1.65 V.

Arithmetic:
- cmos-dynamic-power: "5×10⁻¹² × 1.8² × 1×10⁶ = 0.0162 mW" (108 of 108, watts set equal to milliwatts) → "= 0.0162×10⁻³ W = 0.0162 mW". The scanner still lists the step from watts to milliwatts, which is true.
- truth-table-count (all six counts redone by hand), binary-to-decimal, twos-complement-accel, noise-margin, pullup-max, why-cmos-cool: read, right.

Left: nothing.

## microcontrollers

Edits of the last pass (5): all read in place and right. The moved problem (adc-code-to-volts) sits at the end of "Turning volts into numbers", which teaches the step and the code it needs; nothing points to its old place. The example keeps the op-amp lesson's promise (6.12 mV per newton, 0.132 N per count).

Corrected:
- **ADC figure.** "At 12 bits the staircase disappears inside the line" is not what the figure shows: each value is held until the next sample, and at its 40 Hz the output still climbs in stairs of up to 0.7 V. Now: "At 12 bits the levels are too close together to see, and the stairs that are left come from chopping up time: each value is held until the next sample." ("jumps in steps of 0.41 V" → "can only sit on levels 0.41 V apart", for the same reason.)
- **The loop's code.** `uint32_t next = micros();` was set where the variable is declared, before `setup()` runs. If setup takes a second, the loop starts 500 ticks behind and runs them back to back, which is the fault the lesson warns about below. `next` is now set on the last line of `setup()`, as in the servo lab.
- "It never drives a servo … directly" → "never powers": the drawing above it, and the servo lab, take the servo's pulses straight from a pin.
- "A signed 16-bit sum overflows at 32,767" → "past 32,767".

Arithmetic:
- adc-code-to-volts: "81 × 0.003223 = 0.2610" (218 of 819 variants false) → the step stays a fraction, "81 × 3.3/1024 = 0.2610"; 0 of 819.
- pressure-from-counts: 1 of 68 → the voltage to five figures; 0.
- Worked example: "1.224/0.000806 gives 1519", which it doesn't (1518.6), with a parenthesis apologizing for it → "200 × 3.0/490 = 1.2245 V", "1.2245/0.00080566 = 1519.9", rounded down to 1519.
- wrong-dt-drift: 4 of 2880 variants differ by a rounding tie; left, as RULINGS says.
- pwm-resolution is listed as "scaled" but has MHz over kHz; true. adc-bits-needed, alias-vibration, poll-or-interrupt: read, right.

Left: nothing.

## Glossaries (glossary-e3, glossary-e4)

Edits of the last pass (2): right. All 51 entries read against the lessons as they now stand. Corrected in glossary-e3:
- doping: 10¹⁵ to 10¹⁸ per cm³ is "parts per million or less of the silicon atoms" → "at most about 20 parts per million" (10¹⁸ in 5 × 10²²).
- threshold-voltage: a logic-level part is specified at 4.5 V or lower, "so a microcontroller pin can drive it" → added "For a 3.3 V pin, look for a figure at 2.5 to 3.3 V", which is what the lesson says.
- pulse-width-modulation: the frequency must be "above 1/(2πτ)" for the ripple to be small → "well above" (at that frequency the period is six time constants and the ripple is nearly the whole current).

glossary-e4: no change needed.

## Files that are not mine

Checked against the files as they stood at the end of my pass. The figure editor and the owner of electronics-1 had by then made the other changes I had noted ("round" → "around" in five presets and `sim/circuit.ts`; the inductors lesson now says that the peak reads 1.20 kV). Two are left:

1. `src/widgets/electronics/circuits/reverse-polarity.ts`, description.
   - Old: "Close S2 to bypass the diode (no protection) and flip S1 again: the board now gets −9 V."
   - New: "Now, with the battery still reversed, close S2 to bypass the diode (no protection): the board gets −9 V."
   - Why: after the first flip the battery is already reversed. Flipping S1 again puts it the right way, and the board gets +9.00 V (simulated).
2. `src/widgets/electronics/circuits/rl-kick.ts`, description (small): "jumps to about a kilovolt" → "jumps to 1.2 kV", which is what the read-out now shows and what the three lessons now say.

After the figure editor's changes to the simulator I ran every circuit of this batch again with the old and the new code side by side. Only two kinds of reading changed on screen: the kick's peak (1.00 → 1.20 kV), and leakage below a microvolt or a nanoamp, which now shows 0. The lessons agree with the new display, and every control they name is still there.

## Needs a decision

- `13-opamps.md`, `summary` in the frontmatter: see the end of the opamps section. It counts comparators among the things built by negative feedback, which they are not. It isn't a typo, so the brief leaves it alone.

## Not finished

Nothing. All seven lessons and both glossaries are done: `bun run check --part electronics` gives 0 errors and 0 warnings. No id, answer, unit, level, `quick`, tolerance, `params`, `cases`, `require` or heading was changed; three display-only `derived` values were added (`ron_ohm` in on-resistance-square-law, `ib` in lab-led-current, `vds_uv` in lab-vds-prediction).
