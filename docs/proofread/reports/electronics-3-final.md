# electronics-3: finishing pass

Files: `content/07-electronics/16-serial-buses.md`, `17-sensors.md`, `18-lab-imu.md`, `19-actuators-power.md`, `20-flight-computers.md`, `21-lab-servo-gimbal.md`, `glossary-e5.yaml`, `glossary-e6.yaml`, and the drawings those lessons show. Written as I went, one section per lesson. "False before / after" counts the variants in which a printed line of working did not hold for the numbers printed in it (`docs/proofread/tools/arith.ts`, every combination of parameters unless it says "sampled").

## serial-buses

**Consistency findings:** none names this file.

**Last pass's edits, read in place:** the two sentences that introduce the frame figure, "Many GPS modules ship set to 9,600 baud", the two glossary-link wordings and the second `bus-choice` prompt are all right. Nothing to repair. No problem had moved.

**Printed arithmetic:**
- `i2c-imu-burst` (18 of 18 variants, two lines): "84 / 100 kHz = 840 µs" and "840 µs × 250 Hz = 21.0 %" left the powers of ten to the reader. Now "84 / 100 kHz = 0.840 ms, or 840 µs" and "840 × 10⁻⁶ s × 250 Hz = 21.0 %" (new display-only `tms`). After: 0.
- `i2c-pullup-max` (72 of 72 needed a power of ten; 3 of them were off as well, e.g. "1000 × 10⁻⁹ / (0.847 × 220 × 10⁻¹²) = 5.36 kΩ", which gives 5.37): the code uses ln(7/3) = 0.8473. Now 0.8473, with the units on the operands as in the lesson's worked example ("1000 ns / (0.8473 × 220 pF) = 5.36 kΩ") and a line saying why ns over pF is kΩ. After: 0.
- `spi-burst-time` (20 of 20): "8 × 7 / (1 × 10⁶ Hz) = 56.0 µs" is now "= 56.0 × 10⁻⁶ s = 56.0 µs". (The scanner still lists the last step, which is a change of unit.)

**Anything else:**
- `i2c-imu-burst`, last sentence of the solution: "A 1 kHz IMU loop on a 400 kHz bus spends over a third of its time on this one read" was false when the variant reads 6 bytes (21%, printed two lines above it). Now "Reading all 14 bytes of an IMU a thousand times a second takes over a third of the time on a 400 kHz bus" (39%).
- `gps-uart-load`, prompt: a third of the variants read "1 times a second". Reworded with the update rate in Hz.
- `uart-clock-tolerance`, prompt: "for which the stop bit is still sampled inside the stop bit" → "for which the last sample still lands inside the stop bit".
- Opening: "the first two can't really carry it" (14,000 bytes/s) contradicted the lesson's own 39% for I²C at 400 kHz. Now "the first can't carry it at its everyday speeds, and the second only by giving up a large part of its time".
- Table of the four buses: the SPI row was the only one that did not count the ground wire. Now "3 + 1 per chip + ground".

**Left:** nothing.

## sensors

**Consistency findings:** `atmosphere-environment.md` D3 applied, with the report's replacement. `baro-resolution` ended "by a factor of e every 8.4 km", for a problem that runs to 25 km; the atmosphere lesson gives 6.3 km above 11 km. It now says "every scale height … That's 8.4 km in this model. In the real, colder air above 11 km it's nearer 6.3 km, so a real sensor degrades faster." (Checked: RT/g at 216.65 K is 6.34 km; at 25 km the model gives 5.16 kPa and the real atmosphere 2.55 kPa.) The answer, the range of heights and the prompt, which says "in the isothermal atmosphere", are unchanged. No drawing or glossary entry repeats the old sentence.

**Last pass's edits, read in place:** the one sentence it changed (`coast-accelerometer`, what the accelerometer shows at the top of the climb) is right for every variant. No problem had moved.

**Printed arithmetic:**
- `baro-resolution` (6 of 104 false, e.g. "0.5 × 8400 / 62,920 = 0.0667", which is 0.0668): the pressure is printed to five figures now (62,924 Pa) in both places. After: 0.
- `bridge-output` (174 of 174): "3.3 × 2 × 100 × 10⁻⁶ / 4 = 0.165 mV" → "= 0.165 × 10⁻³ V = 0.165 mV".
- `noise-rms` (25 of 25, not seen by the scanner): the line went from µg/√Hz × √Hz straight to mg. Now "= 447 µg = 0.447 mg" (new display-only `rug`).
- Quarter-bridge derivation: "5 × 0.002/4 = 2.5 mV" → "5 V × 0.002/4 = 0.0025 V = 2.5 mV".

**Anything else:**
- The accelerometer drawing hangs the proof mass on two springs and writes x = mf/k, while the text spoke of "a spring of stiffness k" (two such springs would give mf/2k). The text now says "springs whose combined stiffness is k". The next sentence said the capacitance is proportional to f; it's the *change* in capacitance.
- `bridge-output`: "That's a few millivolts" is printed for outputs from 0.17 to 7.9 mV. Now "a few millivolts at most".
- Datasheet table: "±3 %" → "±3%", as in the rest of the lesson.

**Left:** nothing.

## lab-imu

**Consistency findings:** none names this file.

**Last pass's edits, read in place:** all fit. The two sentences now quoted in the tilt step (8,192 and about 14,190 counts) and the noise rule in the bias step agree with the simulator's model (`_e5-imu.ts`: 400 µg/√Hz over 260 Hz, 0.005 °/s/√Hz over 256 Hz). `predict-counts-at-tilt` is quick and sits just before the step that uses it. No problem had moved.

**Code, read line by line (not compiled):** nothing in the four sketches would stop them compiling, and they do what the text says (register numbers, two's complement, sign of the gyro update, `micros()` step, 500 readings summed in a `long`). One reading takes 1.6 ms on the default 100 kHz bus, so with `delay(10)` a loop is about 12 ms, "every hundredth of a second or so".

**Printed arithmetic:**
- `predict-accel-noise` (3 of 5 false, e.g. "5.43 × 10⁻³ × 16,384 = 88.9", which is 89.0): σ is printed to four figures in both lines, and the first line shows the µg before the mg. After: 0.
- `drift-time` (84 of 207 false, e.g. "20° / 0.534 °/s = 37.4 s", which is 37.5): the last step now divides by the quotient itself, "20° / (70/131 °/s) = 37.4 s"; the rounded rate is still shown in the sentence before. After: 0.

**Anything else:**
- **Wiring table, AD0:** it said "tie to VCC for 0x69", in a table whose VCC row is 5 V. AD0 goes straight to the 3.3 V chip, whose absolute maximum there is VDD + 0.5 V (datasheet), so on 5 V that could kill it. Now "tie to 3.3V, never 5V, for 0x69".
- "The datasheet allows an offset of up to about ±50 mg" was said of all three axes; that is the x and y figure, z is ±80 mg (datasheet). Now says both.
- Subtracting the bias, simulator card: "the number we subtracted is a little more out of date every second" is not what the simulator does. It keeps re-measuring the bias while the board is still (`imu-bench.tsx`, `advance`), and the reader sees the readout change. I ran it over 60 seeds: the angle creeps about 0.4° (median) and 0.65° (rms) in two minutes. The text now says "by half a degree or so" and why: the average over the last half minute is always a little out of date.
- Subtracting the bias, bench card: "Delete the `biasGy = 0;` line" could be taken for the global `float biasGy = 0;`, which has to stay. Now "from the end of `setup()`".

**Left:** nothing.

## actuators-power

**Consistency findings:** none names this file.

**Last pass's edits, read in place:** both fit ("which we'll come to when we get to drivers", two sections before the drivers; "a gimbal servo" in `brownout-diagnosis`). No problem had moved.

**The three circuits, run headless in the lab's own solver:** every quoted number is what the reader will see. Servo brown-out: 4.31 V with S1 open (1.41 A through 1.2 Ω), 4.87 V with 2,200 µF, 4.47 V with 1,000 µF. H-bridge: ±3.00 A. PWM drive: 0.9 A average at a duty cycle of 0.774.

**Printed arithmetic:**
- `continuity-current` (144 of 144, "3.3/(1000 + 0.8) = 3.30 mA", which is 3.30×10⁻³): units on the operands, then "= 3.30×10⁻³ A = 3.30 mA". After: 0.
- `battery-sag` (502 of 502, "2 × 10 mΩ = 0.0200 Ω"): now "2 × 10 mΩ = 20 mΩ = 0.02 Ω". After: 0 (the scanner still lists the change of unit).
- `power-budget-capacity` (all 4,851 had at least one false step, e.g. "1.5 × 1.76/0.8 = 3.31", which is 3.30, and "2.21 Wh/7.4 V = 298.1 mAh"): the numbers carried from line to line have four figures, the two last steps say "≈" and hold to one unit in the last figure in every variant, and the capacity is given as "0.298 Ah = 298 mAh". After: 0 (the scanner still lists the change of unit).

**Anything else:** nothing. Both drawings agree with the text.

**Left:** nothing.

## flight-computers

**Consistency findings:** none names this file.

**Last pass's edits, read in place:** all four fit and are true (`digital-control` does give 10 to 20 times the closed-loop bandwidth; `systems-engineering` does repeat the voting sum; the `coast-time` sentence on g). No problem had moved.

**Printed arithmetic:**
- `cpu-utilisation` (93 of 93, "1/100 Hz = 10.0 ms"): now "1/(100 Hz) = 0.01 s = 10 ms". After: 0 (the scanner still lists the change of unit).
- `false-trigger` (8 of 108, e.g. "90,000 × 3.13×10⁻⁷ = 0.0281", which is 0.0282): pᴺ has four figures (3.125×10⁻⁷) in both lines. After: 0.
- Prose, five samples in a row: "3×10⁻⁵ false triggers per second, or one every 32,000 seconds" (3×10⁻⁵ gives 33,000). Now 3.1×10⁻⁷ and 3.1×10⁻⁵.

**Anything else:**
- **Igniter channel, pull-downs.** The text said each gate has a pull-down resistor that holds its switch off. For the high-side switch the MOSFET lesson teaches the opposite: a P-MOSFET is off when its gate is at the supply, and pulling that gate down would turn it on and close one of the two switches. The pull-down belongs on the line from the pin (the drawing already says "pin 1, pulled down"). Text, caption, both alt texts and the `fail-safe-igniter` solution now say that.
- **The state-machine drawing** claimed "Each guard combines independent evidence, must persist, and has a timer as a backup", and its caption "Each guard needs more than one piece of evidence". Three of the five guards drawn have one piece of evidence and only one has a timer. Both now say that the two that matter most, liftoff and apogee, each need two pieces of evidence, held for some time.
- **The igniter drawing** labelled the arming switch "open on the pad", but it has to be closed on the pad before the launch, as the solution says. Now "open until armed"; the solution and rubric of `fail-safe-igniter` agree ("everyone else has stepped back": somebody has to be there to close it).
- "sends it round", "Let's go round the loop" → "around".

**Left:** nothing.

## lab-servo-gimbal

**Consistency findings:** `consistency-vehicles.md` had left the "hopper" near line 549 unread. It is only in the link target `lesson:lab-tvc-hopper`, a lesson id; the reader sees "The test-rocket flight lab". Nothing to change. (N20, the lever arm *l*: left, as ruled.)

**Last pass's edits, read in place:** eight of the ten fit. Two repaired:
- **"Expect instability at a *smaller* added latency than in the simulator, because the bench loop already contains lags that the simulator leaves out: the servo's 20 ms pulse frame, the IMU filter and the servo's dead band."** Not what the sketch and the parts give. See the next paragraph.
- "as digital control will show" stood three lines after "the rule digital control will use"; the second is gone.

**The bench sketch, read as a compiler would and then simulated.** I found nothing that would stop it compiling (it was read, not compiled), and its registers, units, signs, latency queue and pin-13 square wave are right (a line is about 35 characters, 3 ms at 115,200 baud). I copied its loop into a scratch script and ran it against a modelled servo. With the frame, slew limit and dead band taken out, and the simulator's own rate and vehicle put in, the model gives the simulator's 5.6% and 80 ms. Put back, with a servo of the same 40 ms lag, it gives:

| | simulator | bench, 40 ms servo | bench, 20 to 60 ms and pulse-driven servos |
|---|---|---|---|
| Overshoot, tuned gains | 5.6% | 4.5 to 4.7% | 3.4 to 7.9% |
| Added latency that breaks it | 80 ms | 80 to 90 ms | 65 to 130 ms |

The 20 ms frame does add delay, but the sketch controls at 100 Hz (the simulator starts at 50), and its rocket runs a little early (each tick applies the newest gimbal angle to the whole tick just past, which puts the rate about 5 ms ahead and the tilt about 10), and the two nearly cancel. The IMU filter adds no lag, since it follows the gyro. So three "expect more" sentences promised a direction the bench need not show:
- `predict-overshoot`, solution: "expect more than the simulator shows" → "a little more or a little less, because your servo isn't exactly a 40 ms lag".
- Tuned loop, bench: "Expect a few percent more overshoot" → "near the simulator's, but not the same … a quicker servo overshoots less than that, and a slower one more".
- Latency, bench: now "Don't expect exactly the simulator's 80 ms", why, and "anywhere from about 60 to 130 ms is believable".

These figures come from models of a servo, not from hardware.

**Printed arithmetic:**
- `slew-time` (15 of 15, "16° / 750 °/s = 21.3 ms"): now "= 0.0213 s = 21.3 ms". After: 0 (the scanner still lists the change of unit).
- `pulse-calibration` (53 of 494 false, e.g. "1500 + 8 × 13.3 = 1607", which is 1606): now "1500 + 8 × 400/30 = 1607". After: 0.
- `latency-phase` (48 of 48, "10 ms + ½ × 1/10 s = 0.0600 s"): one unit throughout, "0.01 s + ½ × 1/10 s = 0.06 s". After: 0.
- `comp-filter-beta`: "1 − 0.0100/0.25 = 0.9600" → "1 − 0.01/0.25 = 0.96".

**Anything else:**
- **P alone, bench: the plot could not have shown the swings.** The text said to open the Serial Plotter, but each line of the log ends with the loop time in microseconds (1,000 to 2,000), and the plotter scales itself to that, so a tilt of a few degrees is a flat line. The current IDE's plotter also shows only the last 50 lines, half a second of this log, against a swing of two seconds. The reader now watches the horn, and plots the tilt from the log in a spreadsheet, as the next bench step already did; the text says why the plotter won't do. The tuned step's "(or read the Serial Plotter carefully)" is gone for the same reason.
- **P alone, bench: how long to wait.** With a 40 ms servo the rocket falls after about 25 s; with a quick one the swings may hardly grow at KP = 0.9, and at 3 nearly all fall within a minute. Now said.
- "The rocket is hovering in still air" beside "at full thrust … 30 kN": a 2,000 kg rocket hovers on 19.6 kN, and the TVC lesson gives a hover μ_c near 5, not 10. Now "The rocket isn't moving through the air", as the lab says again further on.

Every number quoted from the simulator was run and is right.

**Left:** nothing.

## glossary-e5, glossary-e6

Read in full against the six lessons as they now stand. No edits: nothing in them repeats a sentence or number changed above.

## Changes needed in files that are not mine

1. `content/07-electronics/08-lab-rc-filters.md`, sketch, `stepResponse()`. It prints a hundred lines a second, and the plotter in the current Arduino IDE (2.x) shows only the last 50, so the reader sees half a second at a time and not the promised "`V_C` trace rise for 5 s, fall for 5 s". (Source: arduino-ide issues 803 and 2833, and the Arduino forum; not tried on hardware.) Print every twentieth reading, and 50 lines cover the whole 10 s cycle; `tau_ms` is still found to 10 ms.
   Old: `  Serial.print("V_C:"); Serial.println(v, 3);`
   New: `  static byte n = 0;                         // print every 20th reading, so that the plotter's 50 points cover 10 s`
   `  if (++n == 20) { n = 0; Serial.print("V_C:"); Serial.println(v, 3); }`

## Needs a decision

`src/core/format.ts`: the `int` format groups thousands from 1,000 ("8,192") and the others only from 10,000 ("8192"), so the same number prints both ways within a lesson (lab-imu shows both). One rule for both would end it; it touches every lesson, so I have not proposed which.

## Finished and not finished

All six lessons, both glossaries and the drawings are finished. After the last edit `bun run check --lesson` gives 0 errors and 0 warnings for each lesson, and `--part electronics` the same. No id, `## ` heading, answer, unit, level, tolerance or parameter changed.
