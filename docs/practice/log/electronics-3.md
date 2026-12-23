# electronics-3

Lessons: `transistors-bjt`, `transistors-mosfet`, `lab-transistor-switch`, `opamps`. All four finished. `check` 0 errors and 0 warnings, `try.ts` nothing to fix, `voice-lint` 0 flags, `spelling` clean, `arith.ts` clean for the new problems. Every new numeric problem was solved again from its prompt in a spec, with the likely wrong ways.

## transistors-bjt (40 → 105 min)

**Stops.** (1) I_C/I_B from the fraction α that gets across the base. (2) The most heat a transistor can make on its load line, V_CC²/4R_C. (3) An emitter follower's output with a source resistance in front of the base.

**Practice.**
1. `finish-the-base-resistor`, half-done: base resistor with a hold-off resistor from base to emitter.
2. `active-operating-point`, existing.
3. `how-cold-can-it-get`, steps: least β that saturates, temperature at which the switch drops out, heat at −40 °C.
4. `heater-or-transistor`, diagnosis from three voltmeter readings: base resistor to fit, 0 if the heater is shorted (about half the variants).
5. `low-gain-part`, written: a high-voltage transistor with a β of 15, and why its base is thick.
6. `steady-under-load`, steps: follower's droop, then the largest divider resistor (kirchhoff-dividers, circuit-analysis).
7. `asleep-on-the-battery`: idle current of a Zener against a Zener with a follower (diodes).

**Objectives changed.** The regions one asks the reader to tell them apart, on the load line and from voltmeter readings. The follower one asks them to use it to hold a voltage steady.

**Other.** `exercises` is now kirchhoff-dividers, circuit-analysis, diodes. `follower-output` has symbols, `lhs` and two catches.

## transistors-mosfet (42 → 110 min)

**Stops.** (1) On-resistance of the channel from its size and overdrive. (2) Switching loss from two triangles. (3) Current ripple in an inductive load under PWM.

**Practice.**
1. `finish-the-hold`, half-done: lowest PWM frequency for a valve's hold current.
2. `pulldown-turnoff`, existing.
3. `pick-the-part`, engineering call: chip temperature of the cooler of two parts at 3.3 V on the gate (thermal-circuits). Either can win, 60/40.
4. `slow-to-let-go`, diagnosis: largest pull-up for a high-side P-MOSFET that gets hot under PWM (capacitors-rc).
5. `more-in-parallel`, steps: heat of n MOSFETs in parallel, best n, watts saved.
6. `dead-time`, diagnosis: the real dead time from the lower MOSFET's heat.
7. `gate-draws-nothing`, written: reply to "a gate takes no current, so 1 MΩ will do, and 2 V is over the threshold".

**Objectives changed.** The losses one now ends in a chip temperature. The PWM one now includes the ripple.

**Other.** `exercises` is now capacitors-rc and thermal-circuits. Nothing in the seven needs `transistors-bjt` or `diodes` enough to count.

## lab-transistor-switch (55 → 105 min)

Steps, warnings and measurements are as they were. The minutes are the rule's 80 plus the 25 or so of bench time that were in the old figure.

**Stop.** One, after the last step of its section: average motor current under PWM with the flyback diode's drop counted. It explains why the simulator reads 0.87 A and not 0.9.

**Practice** (six).
1. `predict-the-meter`, half-done: V_CE before power is applied. Saturated in about a third of the variants.
2. `lab-beta-from-readings`, existing.
3. `read-a-milliohm`, steps: current needed to measure R_DS(on) with a meter that's a millivolt or two off, the load resistor, how many 5 W resistors share it.
4. `number-for-the-sketch`, engineering call: largest `analogWrite` value under a voltage limit and a stall-current limit. Either can be the one that counts.
5. `forgotten-diode`: why a MOSFET with no diode lasted a week by hand and died under PWM, in watts (inductors-rlc).
6. `lab-diagnose`, existing, written. The text calls it the last problem, so it's last.

**Other.** The paragraph after step 1 gave away the whole method of `lab-beta-from-readings`, so I cut it down. `exercises`: `diodes` out, `inductors-rlc` in. Objectives unchanged.

## opamps (42 → 105 min)

**Stops.** (1) Closed-loop gain with a finite A. (2) Gain of the inverting amplifier. Both were ordinary thinks and now check a formula. (3) The difference amplifier by superposition, reference at ground. The full algebra with a reference is still in its box.

**Practice.**
1. `thermocouple-offset`, half-done: degrees of error from an input offset. The gain drops out.
2. `load-cell-chain`, existing.
3. `shift-and-shrink`, steps: inverting amplifier with the + input at a steady voltage, its two values, and the lowest input it reads when the output can't reach the rail.
4. `stuck-high`, diagnosis: output at the rail. Is the op-amp dead (0, about half the variants) or the gain too high?
5. `current-in-the-battery-lead`: gain of a second stage when the input limit of the first sets its gain (kirchhoff-dividers).
6. `selected-chips`, written: reply to "order chips selected for their gain".
7. `trips-and-comes-back`, diagnosis: hysteresis a battery monitor needs, from the battery's internal resistance (circuit-analysis).

**Objectives changed.** The amplifier one no longer lists the buffer, which `buffer-vs-load` still tests outside the seven. The comparator one now asks the reader to use one and to recognize an amplifier at its rail.

**Other.** With its new stop one section passed 900 words, so I added a heading, "Amplifying only the difference". Existing headings are unchanged. `closed-loop-exact` has symbols, `lhs` and two catches.

## Not done

- The gain–bandwidth result and the non-inverting gain are still handed over. The first is one line from the sentence before it, and the second is the closed-loop stop again with A left out.
- The lab has one formula stop only. The BJT and MOSFET sections already end in an ordinary think after their steps, and those stay.

## For somebody else

- `transistors-bjt` uses `circuit-analysis`, and `transistors-mosfet` uses `thermal-circuits`, and neither is in `prereqs`. Both come earlier in the course, so nothing breaks. I left `prereqs` alone because it changes what's unlocked for the learner.

## Less sure

- Some figures are my own round ones, not from a datasheet: β falling 0.5% per °C in the cold, the dead times, the packages' K/W, and a battery's resistance in the cold at 2 to 3 times its value at room temperature.
- `pick-the-part` and the on-resistance stop use the simple channel formula and leave out the rest of a real part's series resistance.
- `dead-time` accepts 10%, so that a reader who counts the diode's heat on top of the channel's is also right.
- `forgotten-diode` leaves out what the supply adds while the current dies, about a tenth. The prompt says so.
