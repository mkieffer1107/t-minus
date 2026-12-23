# electronics-1

Five lessons: `charge-voltage-current`, `lab-bench-basics`, `kirchhoff-dividers`, `circuit-analysis`, `capacitors-rc`. All finished. Check, try and spelling are clean on all five, and arith is clean on the new problems. Voice has two flags left in `kirchhoff-dividers`, both on old text (the bold "Current law (KCL)." and "Voltage law (KVL)." in the key box).

## charge-voltage-current

**Stops (2).** The resistance of a wire from its carriers, ℓ/(nqμA). The heat in a resistor from the voltage alone, V²/R. One new ordinary `:::think`, made from old text: which of I²R and V²/R to believe for the dropped wrench. The two old ones stay.

**Practice (7; six new).**

1. `finish-the-heater` (numeric, L1, half done): the power rating a heater resistor needs at a full pack.
2. `copper-for-the-harness` (steps, L2): derive the drop in a pair of wires, find the area, then the copper a 56 V bus saves.
3. `battery-runtime` (numeric, L3, existing).
4. `winch-needs-a-rest` (numeric, L3, method not named, uses work-energy): how much height is to spare before the motor is too hot.
5. `false-pressure` (numeric, L3, method not named): the error a shared ground wire puts into a pressure reading.
6. `one-resistor-two-limits` (numeric, L3, engineering call): the largest resistor in the kit that meets both limits, or 0 if none does (45%).
7. `lamp-and-loose-wire` (self, L2).

**Objectives.** All four now say what the reader does. The old second one gave away the answer to a stop.

## lab-bench-basics (the bench lab)

**Stops (2).** The fraction of the current lost to an ammeter's own resistance, R_A/(R + R_A), after the last step and the fuse warning in its section. The LED's series resistor, (V_s − V_f)/I, in a section with no steps. The steps, warnings and measurements are untouched.

**Practice (6, the theory part is small), all new.**

1. `finish-the-indicator` (numeric, L1, half done): an LED resistor.
2. `trace-the-holes` (numeric, L2, method not named): the current a breadboard gives, from a list of holes, 0 if the circuit is open (44%).
3. `take-the-meter-out` (steps, L3): correct a reading for the meter, compare with the marking, then the largest shunt allowed.
4. `dim-led` (numeric, L3, diagnosis): the resistance of a bad contact, or 0 if there's nothing wrong (half).
5. `beacon-till-morning` (numeric, L3, engineering call, uses charge-voltage-current): the LED's limit against the battery's.
6. `zero-milliamps` (self, L2): the meter with the blown fuse.

**Objectives.** The third now includes finding the fault when prediction and measurement disagree.

## kirchhoff-dividers

**Stops (3).** Two resistors in parallel. The divider's output. The fraction left when a load is connected, R_L/(R_L + R₁∥R₂), made from an old `:::think`. The old one on KVL stays.

**Practice (7; six new).**

1. `finish-the-tank-reading` (numeric, L1, half done): temperature from a Pt1000 in a divider.
2. `network-req` (numeric, L2, existing).
3. `widest-swing` (steps, L3): derive the swing of a sensor divider, find the best fixed resistor, then the volts gained.
4. `missing-milliamps` (numeric, L2, diagnosis): heat in a leak, from the currents at a node, or 0 (52%).
5. `half-connected-igniter` (numeric, L3, method not named): the current an igniter gets through a half-made connection.
6. `month-on-the-shelf` (numeric, L3, engineering call, uses charge-voltage-current): days to spare, negative if the pack goes flat (69%).
7. `volts-that-dont-add` (self, L2): a cheap meter's readings that don't add up.

**Objectives.** The fourth names a platinum thermometer where it had a potentiometer.

## circuit-analysis

**Stops (4).** The loaded divider from one node equation. The terminal voltage of any linear network, V_oc − R_th·I. The most power a battery can give a load, E²/4R_int. The output of a bridge for a small change, V_sΔ/4 (the exact form gets its own reply). The two old `:::think`s stay.

**Practice (7, all new).**

1. `finish-the-loaded-bridge` (numeric, L2, half done, uses linear-algebra): two node equations given, solve for the voltage on an indicator.
2. `how-many-servos` (steps, L2): derive R_int from two loaded readings, its value, then how many servos may stall at once.
3. `short-and-open` (numeric, L2, method not named): what an unknown sensor delivers into two loads.
4. `how-dry-is-the-connector` (numeric, L3): the lowest insulation resistance to accept beside a 28 V pin.
5. `hot-wire-cutter` (numeric, L3, method not named, engineering call): two lengths of wire give the power, one keeps the altimeter alive.
6. `display-reads-wrong` (numeric, L3, diagnosis, uses approximations): the true temperature when a display uses the small-change formula too far out.
7. `stop-the-resets` (self, L3): recommend a fix, from measurements that clear the battery.

All seven are new because each old problem repeats a worked example or a line of the text. They're still there for reviews and mixed practice.

**Other.** New heading, "More than one node", because the section with the first stop went over the allowed length. The fourth objective now asks for a loading calculation and a bridge reading; it said "explain". `exercises` adds approximations at 0.25 and lowers linear-algebra to 0.25.

## capacitors-rc

**Stops (3).** The charging curve, on the old `:::think`. The stored energy, ½CV². The hold-up capacitor, IΔt/ΔV. The old one on why the voltage can't jump stays.

**Practice (7; six new).**

1. `finish-the-safe-discharge` (numeric, L1, half done): the largest bleed resistor that's sure to work with a ±20% capacitor.
2. `precharge-the-bus` (steps, L3): derive the heat in the resistor, the time to 1%, then the heat with twice the resistance (it's the same).
3. `worn-out-capacitor` (numeric, L2, diagnosis): the capacitance left, from a discharge record. Half the variants are healthy.
4. `regulator-holdup` (numeric, L3, uses work-energy): a load of constant power, so the constant-current rule fails; pick a part from the drawer.
5. `reset-window` (numeric, L3): the margin on a deadline with the capacitor and the threshold both spread (47% negative).
6. `big-enough-small-enough` (numeric, L3, method not named, engineering call): start-up limits the capacitor, and that sets the dropout.
7. `decoupling-why` (self, L2, existing).

**Other.** New heading, "Choosing and handling capacitors", over the old rule and warning boxes and `holdup-capacitance`. The second objective said "derive, solve and sketch" and now asks to work back to a time, a resistor or a capacitance. `exercises` adds work-energy at 0.25 and lowers kirchhoff-dividers to 0.25.

## Tidied

`power-forms`, `parallel-pair` and `discharge-expression` have `lhs`, `symbols` where needed and `catch`, and no typing instructions. In `ground-confusion` the rubric's "undefined" became "nothing fixes the voltage between them", because the tool took the word for a failed number.

## Unsure

- Minutes by the brief's rule: 95, 115 (30 of them at the bench), 85, 100, 85. They were 35, 50, 38, 40, 35.
- Plausible numbers with no source: the winch motor's heating, the switch's minimum current in `one-resistor-two-limits`, the reset thresholds, the 9 V battery's 1.5 to 2.2 Ω, and the thermistor values, which are from memory of a common 10 kΩ part.
- `zero-milliamps`: the fuse test through the mA jack works on most meters, not on all.
- Some wrong ways still land on the right answer in some variants, where the thing they ignore happens not to matter. The highest are around 36%: `how-many-servos` part 3 (forgetting the computer's own current) and `regulator-holdup` (forgetting the tolerance), because both answers are rounded to a whole servo or a stock size. In `half-connected-igniter`, leaving out the pull-down resistor passes in 17%.
- `ammeter-burden` now comes after a stop that asks for its formula, and `dim-led` overlaps with `led-troubleshoot`. Neither old problem is in a practice list.

## Elsewhere

Nothing needs changing.
