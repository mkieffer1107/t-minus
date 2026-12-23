# electronics-2: inductors-rlc, ac-impedance-filters, lab-rc-filters, diodes

All four finish with 0 errors and 0 warnings, 0 things to fix in `try.ts`, `arith.ts` clean on the new practice problems, 0 voice flags, 0 spelling changes. Every new problem with a number was solved again from its prompt in a spec, with the likely wrong ways. Nothing was looked at in the browser.

## inductors-rlc (minutes 36 → 110)

**Stops with a formula:** the energy ½LI² (the table's last cell now has a question mark); the RL current from zero; ω = 1/√(LC); the damping ratio of a series RLC. The thinks on the diode's direction and on the mechanical analogy stay ordinary.

**Practice**
1. `finish-the-coil`, half done: L and R of a valve coil from a current record, then the time to pull in on a weak battery.
2. `kick-voltage`, existing.
3. `valve-release`, steps: how fast a clamp empties the coil, the release time, and the fastest clamp the transistor allows.
4. `ringing-node`, no method named: the loop's inductance from how the ringing shifts with an added capacitor.
5. `bench-double`, steps: an electrical double of a vibrating structure.
6. `hot-plug`, a call, needs forced-response: resistance to add so that a regulator survives being plugged in (0 in 35%).
7. `spark-at-the-connector`, written: the diode is on the wrong side of a connector.

**Exercises:** first-order-odes, second-order-odes, forced-response. capacitors-rc came out, since none of the seven needs it.

## ac-impedance-filters (45 → 105)

**Stops with a formula:** the size of the capacitor's impedance (the answer field can't take j, and the text says so); |H| of the low-pass. There's also a new ordinary think, sketching the Bode magnitude.

**Practice**
1. `finish-the-long-cable`, half done: the longest cable a transducer can drive.
2. `pogo-on-the-recorder`, no method named: true amplitude behind an AC-coupled input.
3. `reads-low-on-the-board`, diagnosis, needs circuit-analysis: a load moves the corner.
4. `antialias-design`, existing.
5. `supply-filter`, steps: |H| of an LC filter, its decibels, where it starts to help.
6. `later-than-it-should-be`, diagnosis: how much of a delay the filter doesn't explain (0 in 35%).
7. `filter-in-software`, written, needs fourier: aliasing can't be undone after sampling.

**Exercises:** complex-numbers, circuit-analysis, fourier.

## lab-rc-filters (55 → 105)

**Stops with a formula:** the time a sketch with a fixed threshold would report (it was an ordinary think with the same point); the corner from one reading of |H|. Both come after the lab step in their section. Steps, warnings and measurements are untouched.

**Practice**
1. `finish-the-discharge`, half done: capacitance from two readings of a falling voltage.
2. `is-the-capacitor-bad`, a call: percent off the marking, against ±10%.
3. `tau-comes-out-short`, no method named: what the sketch prints when τ is too long for its spells.
4. `pin-or-part`, diagnosis: the real PWM frequency from the ripple and the 90% time.
5. `faster-or-finer`, steps: lowest PWM frequency, its value, the shortest settling with a given timer.
6. `explain-discrepancy`, existing, written.

**Not done:** the ripple derivation stays an ordinary think, because it stands before a lab step and a formula would hide the step. The minutes are the rule's 85 plus about 20 at the bench.

## diodes (38 → 105)

**Stops with a formula:** the net current through the junction (the bias figure moved below it, because it gives the answer away); the rectifier's ripple; the largest resistor of a Zener regulator (before the rule box). The thinks on 60 mV per decade and on the blue LED stay ordinary.

**Practice**
1. `finish-the-lamp`, half done: is there an LED resistor that suits both a full and an empty battery? (negative margin in 36%)
2. `two-diodes-one-load`, no method named: how two diodes in parallel really share, where the constant-drop model fails.
3. `tired-capacitor`, a call: how much is left of a smoothing capacitor, against a 70% limit.
4. `half-of-its-rating`, a call: the Zener's worst moment against a derating rule.
5. `two-batteries`, no method named, needs circuit-analysis: how much a backup battery gives through its diode (0 in 53%).
6. `ride-through`, steps, needs capacitors-rc: hold-up capacitor behind a diode.
7. `why-flyback`, existing, written.

**Exercises:** kirchhoff-dividers, charge-voltage-current, circuit-analysis, capacitors-rc, inductors-rlc.

**Not done:** the LED resistor stays in the text (one line of Ohm's law).

## All four

- No objective was changed. The existing expression problems have `symbols`, `lhs` and `catch` as needed.
- The minutes follow the brief's rule and more than double in three of the lessons.

## Needs a change elsewhere

- Practice in inductors-rlc uses forced-response, and practice in diodes uses circuit-analysis, capacitors-rc and inductors-rlc. They're in `exercises` but not all in `prereqs`, which I left alone. Somebody who goes by prerequisites alone could meet a problem before its lesson. Please decide whether to add them.

## Less sure of

- Hardware numbers written from memory, plausible but not looked up: valve coil resistance and inductance, 1 nH per millimeter of loop, cable capacitance and inductance, regulator maximum voltages, transducer output resistance, pogo amplitudes, AC-coupling time constants, the 70% limit for old capacitors.
- inductors-rlc says that engineers used to study a shaking structure by building a circuit. That's stated without a source.
- `is-the-capacitor-bad` treats the lab's reading as exact to three figures. The Arduino's own error is a percent or two. The variants stay about 3 points or more away from ±10% for that reason.
- `two-diodes-one-load` gives both diodes the same nV_T and ignores series resistance, which evens out the sharing in real power diodes.
