# Finishing pass: electronics-1

Eight lessons (`content/07-electronics/01` to `08`), `glossary-e1.yaml`, `glossary-e2.yaml` and the drawings those lessons show. "Variants" counts every parameter combination of a problem. "False" means a printed line that does not hold for the numbers printed in it, to one unit in the last figure shown.

## charge-voltage-current

Consistency findings applied: N17, thermal resistance is $R_{th}$ here as in the Thermal part (L184).

Edits of the last pass checked: all four read right in place (`ground-confusion`, the mAh paragraph, `resistor-rating`, `pick-e12`). None repaired.

Editor's leftovers: `ground-confusion` and `ohms-current` have two prompts each; both solutions read right under either. No change.

Arithmetic:
- `short-circuit-current`: "$P = VI \approx 978$ W" beside V = 3.7 and I = 264 (product 977 or less): off by more than a unit in 144 of 936 variants. The power is now printed to two figures, which is what an estimate deserves ("≈ 980 W"). 0 false.
- `battery-runtime`: the current was printed to three figures and then used as a divisor ("3600 C/0.157 A", which gives 382 min, printed 381): off by more than a unit in 3 of 40, by a rounding in 16. The current is now printed to four figures in all three places. The heater's power is now worked from the given numbers, $P = V^2/R$ (4 of 40 did not follow from the printed V and I). 0 false.
- `pick-e12`: three of 1,906 variants said "The current is then 15.2 mA, safely under 15.2 mA", and in 64 the margin is under 1%, so not safe either. The current now has four figures and the line ends "which is under the 15.2 mA limit". 0 false.
- `resistor-rating`: "232 mW … twice that, which is 463 mW" (10 of 31). Now "about 463 mW".
- `ohms-current`, `resistor-for-current`, the worked example and every calculation in the prose: hold as printed.

Other fixes:
- `battery-runtime` prompt: "2S" was never explained before lesson 19. Now "A 2S LiPo pack (2 cells in series, 7.4 V nominal)".
- L38: "on the way round" → "around".

Left: nothing.

## lab-bench-basics

Consistency findings: none name this file.

Edits of the last pass checked (card names, the pointer to `ammeter-burden`, the units in two solutions, the 1 Ω voltmeter paragraph, the two references to the next lesson): all right in place.

Bench instructions, each checked by calculation:
- Ohmmeter step: finger resistance in parallel (10 kΩ with 100 kΩ reads 9.1 kΩ, with 1 MΩ reads 9.9 kΩ), as the text says. **Fixed:** the instruction gave a meter range for two of the three resistors only. Now "the 2 kΩ range for the first two and the 20 kΩ range for the third" (10 kΩ is off the scale of the 2 kΩ range).
- Voltage step: 5 V across 1 kΩ, 5 mA, 25 mW, a tenth of a ¼ W rating. Right.
- Current step: 4.7 to 5.0 V over 1 kΩ gives 4.7 to 5.0 mA on the 200 mA range, red lead in the mA jack, and the 1 kΩ is always in series with the meter, so nothing can be hurt. **Fixed:** "hangs from the − rail with its top end connected to nothing": on this board the − rail is above row a, so the free end is the lower one. Now "its free leg", the words the next paragraph uses.
- LED step: (4.7 to 5.0 V − 1.9 V)/220 Ω = 12.7 to 14.1 mA, "roughly 13–14 mA"; the hole numbers match the breadboard figure's own table. Power off for every change, and the red lead goes back to V/Ω after each current reading. Right. No instruction in the lab can hurt a person; the worst mistake it leaves open (ammeter across the supply) is warned about before the meter is ever set to current.
- Simulator numbers (−3.30 V, 5.00 mA and 25 µW, 5.0 A and 25 W, 14.0 mA, 1.92 V, 3.08 V): recomputed or as simulated in `fig-circuits.md`.

Editor's leftovers: `led-resistor-size` (two prompts, one solution) reads right under both.

Arithmetic:
- `tolerance-check`: "(472.4 − 470)/470 = 0.50 %" (0.51) in 4 of 168 variants, because the reading is shown to four figures. The percentage is now printed to one decimal, "0.5%", true in all 168.
- `ammeter-burden`, `led-resistor-size`, `led-current-predict` and all prose calculations hold.

Other fixes:
- `led-troubleshoot`, rubric and solution: a broken path from "a jumper in the wrong row". A row inside the same half-column is the same clip; it's the wrong *column* that breaks the path. Changed in both.
- Recap: "joins each column's a–e and f–j holes" could be read as joining the two halves. Now "joins the holes of each column in two groups, a–e and f–j".
- "either way round" → "either way around".

Left: nothing.

## kirchhoff-dividers

Consistency findings: none name this file.

Edits of the last pass checked: all right in place, among them the move of `loaded-output` into "Loading" (that section teaches putting $R_L$ in parallel with $R_2$; no prose points at the problem in its old place, and "The second factor" that opens "What a divider is for" still follows from the formula shown just above the problem). None repaired.

Editor's leftovers: `kvl-find` and `thermistor-divider` (two prompts each) read right under both.

Arithmetic:
- `network-req`: "5 V/1009 Ω = 4.95 mA" (4.96) in 18 of 375, because the resistance is shown to four figures. Now ≈.
- `loaded-output`: "9 × 1803/(10,000 + 1803) = 1.38" (1.37) in 4 of 192. Now ≈.
- The other four numeric problems hold in every variant. All prose numbers recomputed: 2.81 mA and 6.19 V, 3.60 = 2.45 + 1.15 mA and 5.40 V, 0.3 mA and 50 mAh a week, 0.66 mV, 3.0 V, the loading table, 110 Ω, 11.1 Ω, 164 to 177 mA.

Other fixes:
- Example (a): "Its 2S LiPo" → "Its 2S LiPo (two cells in series)"; the notation is not explained until lesson 19.
- Example (b): the second formula now has its volts like the first ("3.3 V × 100/110 = 3.0 V").
- `adc-loading-error`, second hint: "The error is what that factor falls short of 1 by" → "how far that factor falls short of 1".

Left: nothing.

## circuit-analysis

Consistency findings applied: N17, Thévenin is $V_{\text{th}}$ and $R_{\text{th}}$ in both hints that still said $V_{th}$, $R_{th}$ (`thevenin-divider`, `battery-rint`). With lesson 01, N17 is done.

From `fig-circuits.md`, checked against `src/widgets/electronics/sim/units.ts` (`formatValue` adds figures until the typed value shows): "RT's label still says 1 kΩ, because it's rounded to three figures" → "RT's label now reads 1.001 kΩ".

Edits of the last pass checked: both right in place (the pointer to the sensors lesson, the balance paragraph). None repaired.

Editor's leftovers: no problem here has more than one prompt.

Arithmetic:
- `node-one`: "0.006500/0.001758 = 3.698" (3.697) in 181 of 315 variants, in 99 by more than a unit in the last figure. Now "0.006500 A/0.001758 S ≈ 3.70 V". 0 false.
- `node-two`: the determinant, "3.000 × 1.455 − 1.000² = 3.364" (3.365), false in 296 of 576, and the voltages in up to 265 of 576. The determinant is now worked from the resistances as given, and the voltages are ≈ to three figures. 0 false.
- `thevenin-divider`: "3.438 × 10,000/(10,000 + 687.5) = 3.216" (3.217) in 44 of 256. Now ≈ 3.22. 0 false.
- `bridge-output`: $V_b$ was printed to six figures, so in 6 of 240 the difference of the two printed midpoints was not the printed output (1.25062 − 1.250 is 0.62 mV, printed 0.625). Now seven figures, with a sentence saying why so many are kept. 0 false. (Seven figures is more than the ruling's five; here the subtraction needs them.)
- `battery-rint` holds to one unit in every variant, `superposition-node` exactly. All prose numbers recomputed: 8.12 = 6.83 + 1.29 V, 6 V behind 2.2 kΩ, 1.875 V, 3.52 A, 36.3 A, 1.89 V, 67.1 and 65.8 W, 68 W, 4.8 mV per °C, −119 mV, −1.25 mV.

Other fixes:
- The superposition circuit was introduced with "B1 (12 V) and B2 (5 V) both feed node X". Node X is at 8.12 V, above B2, so current flows *into* B2. Now it says how each part is connected and leaves the currents out.
- Worked example: "$R_1$ goes to the source, whose far end is held at 12 V" gave the source the far end that belongs to $R_1$. Now "which holds its far end at 12 V".
- `why-bridge` prompt: "nearly every strain-gauge and RTD front end" uses a full bridge. True of strain gauges; many modern RTD front ends drive a current through the RTD and a reference resistor and let the ADC take the ratio (TI SBAA275A). Now "nearly all strain-gauge circuits, and many RTD ones". Rubric and solution unchanged.

Left: nothing.

## capacitors-rc

Consistency findings: none name this file.

Edits of the last pass checked (the switch's label in full, the units in three calculations, the bulk-capacitor sentence of `decoupling-why`): all right in place. None repaired.

Editor's leftovers: `charge-from-cv`, `vc-after-t`, `stored-energy` and `decoupling-why` (two prompts each) read right under both.

Arithmetic:
- `vc-after-t`: "7.5 × 0.503 = 3.78" (3.77) in 2,610 of 21,000 variants. Now the fraction has four figures and the result is ≈. 0 false.
- `holdup-capacitance`: two fractions joined by "=" did not have the same value, because the second used ln(5/4.5) to three figures (0.105); the result did not follow from the second in 375 of 624. Now the logarithm is given first, to four figures, and there is one fraction and a ≈. 0 false.
- `current-from-ramp`: "22 × 0.0444 = 0.978" (0.977) in 31 of 550. The slope now has four figures. 1 of 550 left, a tie (47 × 0.1429 = 6.716, printed 6.71).
- `time-to-threshold`: "10.3 × ln 2 = 7.17" (7.14) in 18 of 224. The time constant is now printed in full (10.34). 0 false.
- `charge-from-cv`, `stored-energy` and all prose calculations hold (3.16 and 4.97 V, 57 ms, 10 mV, 1000 µF, 4.95 V, 9.5 ms, 50 ms, 45 ms).

Other fixes:
- Hold-up: the lesson told the reader to put a capacitor across the computer's supply and stopped there. Straight across a battery that sags, the capacitor feeds the igniter too and follows the battery down within a fraction of a millisecond, so the cure as told does not work. Two sentences added after the 1000 µF result: the charge must go to the computer only, and a real board puts a diode between battery and capacitor (link to the diodes lesson). The figure and `holdup-capacitance` already cut the supply off, so they needed nothing.
- "$10\,\text{k}\Omega$ with $100\,\mu\text{F}$ behaves exactly like $1\,\text{k}\Omega$ with $1000\,\mu\text{F}$": the voltage does, the current is ten times larger. Now "is exactly as slow as".
- "the other way round" → "around".

Left: nothing.

## inductors-rlc

Consistency findings: none name this file.

From `fig-circuits.md`, checked by running the `rl-kick` preset through `sim/circuit.ts`: the switch node reads 19.3 V at 50 µs, 11.93 V at 100 µs and 11.88 V at the end, so "settles within about 50 µs at 11.9 V" → "within about 100 µs".

A change made to the simulator during this pass (`circuit-lab.tsx`: the first instant after a switch is flipped now reaches the scope and the peak read-out) made the lesson untrue: "You'll see about 1 kV, a little short of our figure, and the shortfall is the simulator's doing. It samples every 2 µs …". Run with the new sampling, the first instant is 1.20 kV (12.8 V with the diode in), and the read-out covers the last two scope windows, 20 ms of simulated time or four seconds of watching. Now "The peak reads 1.20 kV, and the read-out holds it for about four seconds. The spike itself is over almost at once, because it dies with τ ≈ 10 µs." (`electronics-2-final.md` found the same.)

Edits of the last pass checked (units in six calculations, the overshoot now credited to the forced-response lesson, both changes in `flyback-explain`): all right in place. None repaired.

Editor's leftovers: `inductor-voltage-ramp`, `resonant-frequency-lc` and `q-factor` read right under both prompts. `flyback-explain`: "A complete answer mentions … A resistor stores no energy" appeared under the relay question too, which never asks about a resistor. That line now starts "(For the heater)", the course's form for a point that belongs to one prompt.

Arithmetic:
- `kick-voltage` (not visible to the scanner, because it multiplies A by kΩ): "0.343 A × 2.2 kΩ = 754 V" (755) in 90 of 765 variants, in 21 by more than a unit. The current now has four figures in both places. 0 false.
- `inductor-voltage-ramp`: "2.2 mH × 0.0143 A/ms = 0.0314 V" (0.0315) in 310 of 2,800. Slope to four figures, result ≈. 0 false.
- `rl-current-after-t`: "342.9 × (1 − e⁻¹) = 216.7" (216.8) in 220 of 1,716. Result now ≈ to three figures. 0 false.
- `q-factor`: Q in 26 of 1,601, and the damping ratio "1/(2Q)" did not follow from the Q printed above it in 453 (Q = 16.7, ζ = 0.0300, from the printed Q 0.0299). Now ≈, and ζ to two figures. 0 false.
- `ring-cycles`: the frequency did not follow from the ω and ζ printed beside it in 131 of 455, and the number of cycles in 17. The decay time was printed in ms to three figures and then used in seconds to four. Now ω has five figures, ζ and the time four, and the same time is used in both lines. 0 false.
- `resonant-frequency-lc` and all prose calculations hold (2.5 mH, 1 V, 76 mA, 1.2 kV, 12.8 V, 1.59 kHz, 8.6 V, 200 Ω). Two circuits run as a check: the kick (above); ringing peak 8.64 V; no overshoot at 200 Ω.

Other fixes:
- "The simulator agrees. … every 0.63 ms (1.59 kHz)": the ringing is at the damped frequency, 1.58 kHz (0.632 ms in the simulator, 1583.6 Hz by formula). Now "(1.58 kHz, just under $f_0$, because the damping slows the ringing a little)".
- With the diode in, "dies away over a millisecond or so" → "a couple of milliseconds": the simulated current is 39 mA after 1 ms, 10 mA after 2 ms and gone before 3 ms, and the diodes lesson says "a couple of milliseconds" of the same circuit.
- "the other way round" → "around"; "63 %" and "10 %" → "63%" and "10%", as in the rest of the course.

Left: nothing.

## ac-impedance-filters

Consistency findings: none name this file.

Edits of the last pass checked: the 150 nF passage (E12 and E6), the units in the 159 nF line and the longer prompt of `why-low-pass` read right in place. None repaired.

Editor's leftovers:
- `why-low-pass` moved from the end of "A filter for the accelerometer" to the end of "Decibels and Bode plots", the section that teaches the last thing it needs (−20 dB per decade, the phase going to −90°). Nothing in the prose points at the problem.
- `capacitor-reactance`, `ratio-to-db` and `why-low-pass` read right under both prompts. `corner-frequency`: its second prompt asked for the "−3 dB frequency", but the problem sits in "The corner, and the high-pass" and decibels come two sections later. Now "its corner frequency (also called its −3 dB frequency)".

Arithmetic:
- `lowpass-gain-db`: "20 log₁₀(0.967) = −0.295 dB" (−0.291) in 835 of 2,896 variants, "1/√(1 + 0.650²) = 0.839" (0.838) in 509, and f/f_c did not follow from the printed corner in 128. Now the corner has five figures, the ratio four, |H| three with ≈, and the gain is given to a tenth of a decibel, which is what three figures of |H| allow and is inside the problem's 0.2 dB tolerance. 0 false.
- The other five numeric problems hold in every variant. All prose numbers recomputed: 50 Hz, 995 Hz, the table 0.96/0.71/0.31/0.10, 0.29, 31τ/3.1τ/0.31τ, 92%, −3.0 dB, 159 nF, 106 Hz, 0.983 and −0.15 dB, 10.7°, 0.053 and −25.5 dB, ±15%, 6°.

Other fixes: British "round" → "around" in five places (L31, L43, L83, L238 and the solution of `why-low-pass`). Both drawings checked against the text (the triangle is drawn at ωRC = 4/3; the square waves reach 92% at the corner).

Left: nothing.

## lab-rc-filters

Consistency findings: none name this file.

Edits of the last pass checked: the card names, the switch's label and the sketch's first comment are right. **Repaired:** the function-generator passage. It said the A1 jumper can be skipped, but by that point the card has already told the reader to add it and to unplug the board, and a generator feeding pin A1 of an unpowered board directly pushes about 28 mA (1.4 V over the generator's 50 Ω) into the pin's protection diode. It now says to take A1 out and why, and where the two probes' ground clips go (− rail). The rest of it holds: 0 to 2 V stays inside 0 to 5 V even if the generator's setting is doubled into a high-impedance load, A0 is fed through 10 kΩ (0.14 mA at most), and the polarity is right for an electrolytic.

Bench instructions, each checked by calculation or in the simulator:
- Wiring (GND to − rail, D9 to a10, 10 kΩ from b10 to b20, capacitor c20 to − rail, d20 to A0, c10 to A1): makes the circuit described; 0.5 mA at most from the pin.
- **Fixed, could stress a part:** nothing told the reader what to do about the charge in the 100 µF capacitor when the USB cable comes out, which the card for step 2 asks for. The capacitor is wired straight to pin A0, so at power-off it feeds the dead board through that pin's protection diode, tens of milliamperes into a path meant for about one. New line in the warning box, and the step now begins "Wait for $V_C$ to fall to near zero, unplug …" (the sketch empties the capacitor every ten seconds).
- **Fixed:** "on a board with a 12-bit ADC change `1023.0` to `4095.0`" is wrong for most such boards, whose `analogRead` still returns 10 bits (Arduino reference, `analogReadResolution`); a reader who followed it would read voltages four times too small. Now it depends on what `analogRead` returns.
- **Fixed (the coordinator's item, from the reader of the sensor labs):** `stepResponse()` printed a line every 10 ms, and the plotter of Arduino IDE 2 keeps only its last 50 points (`useState(50)` in its source), so the reader would have seen half a second at a time and not the promised rise and fall. It now prints every 20th reading. The measurement is not touched: the sketch finds the time constant itself, from its 10 ms readings, and nobody reads it off the printed values. I ran the sketch's logic against an ideal RC circuit: 50 points span 9.9 s, and `tau_ms` comes out at 801, 984 and 1,156 for 80, 100 and 120 µF. The card now says that the sketch reads every 10 ms and plots every 20th reading.
- **Fixed:** the sketch printed `tau_ms:1002`, which the Serial Plotter reads as a second curve (its parser takes `name:number`), so the plot's scale jumps to 1,000 and flattens the 0 to 5 V trace the text says you should see. Now `tau_ms=`, which it does not draw, with a comment; the text that quotes the line changed with it.
- **Fixed:** "discharge them first by touching their legs together through the 10 kΩ resistor": a touch does not empty 100 µF, whose time constant there is 1 s. Now "for about five seconds (that's 5τ for the 100 µF one)".
- Expected readings, all right: 1,000 ms (the sketch reports about 0.98τ) and the 760 to 1,260 ms band; |H| 0.95 at 5 Hz, 0.70 at 16 Hz, 0.16 at 100 Hz; corner 15.9 Hz; 255 mV and 25 mV of ripple; 2.5 V mean; 4.9 mV per ADC step; 490 and 980 Hz pins. The sketch's timing allows two readings in the 500 µs it has at 100 Hz (about 390 µs used).
- Simulator readings re-run: 0.82, 1.00 and 1.20 s; 0.957 at 300 Hz and 0.315 at 3 kHz; ripple 2.35 V, 255 mV, 54 mV, 25.5 mV; 90% of a duty change in 0.23 s. "About 2.3 V" is now "about 2.35 V", which is what the read-out shows.

Editor's leftovers: `predict-tau`: under its second prompt ("how many milliseconds … to reach 63% of its final voltage") the solution never said that this is one time constant. Its first sentence now does.

Arithmetic:
- `predict-ripple`: "5 × 0.25 × 0.75 × 2.04/22.1 V = 86.6 mV" (86.5) in 22 of 51 variants. Period to four figures, RC in full, result ≈. 0 false.
- `ripple-vs-speed`: "4.61 × 255 = 1170" (1176) in 5 of 8. Now "4.605 × 255.1 ms ≈ 1170 ms". 0 false.
- `predict-tau`, `predict-corner`, `tau-tolerance-band`, `explain-discrepancy` and the prose hold.

Other fixes:
- `ripple-vs-speed` asked for the time "to settle to within 1 % of a new value", but its answer is the time to cover 99% of the change, which is a different time unless the output starts from zero. The prompt, the second hint and the solution now say "99% of the way". Answer unchanged.
- "which way round" → "around"; "a little either side" → "a little to either side"; "63 %" → "63%" throughout (35 places), as in the rest of the course.

Left: the sketch has still not been run on hardware, which the lesson says itself. I read it line by line and found no other fault.

## glossary-e1 and glossary-e2

All 48 entries read against the eight lessons as they now stand; every number recomputed. Both edits of the last pass checked: the LED resistor ("the next common value up is 330 Ω") is right. **Repaired:** the low-pass filter's "above $f_c$ it falls at 20 dB per decade, approaching 90° of lag" made the gain approach an angle. Now "and the phase lag approaches 90°".

Other fixes:
- `electrical-power`: "derate by half: a part expected to dissipate 0.1 W should be rated at least 0.25 W". Half of the rating means 0.2 W; 0.25 W is the next size sold. Now it says both, as the lesson's rule does.
- `thevenin-equivalent`, `output-impedance`: $V_{\text{oc}}$ and $I_{\text{sc}}$ were used without saying what they are. A few words added in each.
- glossary-e2: 13 spaced percent signs closed up ("63 %" → "63%"), as in the lessons.

Left: lessons 03 and 04 and glossary-e1 set the subscripts in and out upright ($V_{\text{in}}$), lessons 06 and 07 and glossary-e2 in italics ($V_{in}$). Nobody can misread it, so I left it.

## Checks after the last edit

- `bun run check --lesson <id>`: 0 errors, 0 warnings for each of the eight lessons; `bun run check --part electronics`: the same.
- `arith.ts --approx` over all problems and all prose of the eight lessons: what it still lists is true once the units are read (V over Ω printed in mA, kΩ × µF in ms, "R1 = 10 kΩ" taken for an equation), and one tie in 550 variants of `current-from-ramp`.
- The circuits of lessons 01 to 04 run again through the simulator as it stands now: every read-out the text quotes still holds.
- No id, `## ` heading, answer, unit, level, tolerance, parameter or frontmatter changed.

## Files that are not mine

- `src/widgets/electronics/circuits/rl-kick.ts`, description, because the peak read-out now shows 1.20 kV (also asked for in `electronics-2-final.md`): "so the switch node jumps to about a kilovolt" → "so the switch node jumps to 1.2 kV".

## Totals

Finished: all eight lessons, both glossaries and the drawings. Not finished: none. Consistency findings applied: 1 (N17, in two lessons), and 2 from `fig-circuits.md`. Edits of the last pass repaired: 2 (the generator passage of lesson 08, the low-pass entry). Problems whose printed arithmetic was fixed: 23. Problems moved: 1 (`why-low-pass`). Needs a decision: nothing.
