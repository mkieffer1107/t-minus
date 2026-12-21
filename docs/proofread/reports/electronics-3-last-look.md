# electronics-3: the last look

Read as finished pages (`scratchpad/pages/<lesson>/page-*.png`, then the phone pictures), then one variant of every problem worked by hand. Quotes give the old and the new words. Files: `content/07-electronics/16-serial-buses.md` to `21-lab-servo-gimbal.md`, `glossary-e5.yaml`, `glossary-e6.yaml` and the drawings those lessons show.

## Where I stopped

Paused on 21 December 2026 at about 18:10, on request. Every file is whole and nothing is half edited.

- **Read to the end, corrected and checked:** `serial-buses`, `sensors`, `lab-imu`, `actuators-power`, `flight-computers`, `lab-servo-gimbal` (all desktop pages, the Markdown, one variant of every problem).
- **Left over in `lab-servo-gimbal`:** six of its eight phone sheets (only the ones with steps 1 and 3 were looked at), and the numbers quoted from the simulator in steps 4 to 7 (overshoots, settling times, the 80 ms, the bump peaks), which I did not recompute. The model is in `src/widgets/electronics/_e6-gimbal-sim.ts`.
- **Not started:** corrections to the two glossaries. Both were read in full; the entries are true apart from the small things below.

**Next, in this order**
1. `content/07-electronics/glossary-e6.yaml`, line 55 (`solenoid-valve`): "a Zener or TVS diode in series with it" → "a Zener diode in series with it" (TVS is explained nowhere).
2. `content/07-electronics/glossary-e6.yaml`, line 119 (`buck-converter`): η is not defined in the entry, and the relation is exact. "Power is nearly conserved, $V_{\text{in}}I_{\text{in}} \approx V_{\text{out}}I_{\text{out}}/\eta$." → "… $V_{\text{in}}I_{\text{in}} = V_{\text{out}}I_{\text{out}}/\eta$, with the efficiency $\eta$ close to 1."
3. `content/07-electronics/glossary-e5.yaml`, line 12 (`uart`): "RS-232 uses about ±12 V" → "about ±5 to ±12 V", as the lesson says.
4. `content/07-electronics/glossary-e5.yaml`, line 62 (`open-drain`): after "clock stretching" add "(a slow chip holding the clock line low until it's ready)".
5. `bun run check --part electronics`, then the phone sheets and the simulator's numbers.

## serial-buses

**Changed**
- First sentence: "steers by its IMU" used a name nobody has explained yet (the sensors lesson, which does, comes next). It is now a glossary link, `[[inertial-measurement-unit|IMU]]`. The same for "no parity bit" in the description of 8N1, which is explained only in the Comms part.
- "The I²C (pronounced …) lets one controller" and "The SPI (serial peripheral interface) gets rid of both" → "The I²C bus …", "The SPI bus …", as "The CAN bus" further down.
- Worked example, on a pull-up that is too weak: "the first thing to fail when the wires get longer or the board gets cold". Cold does not slow an RC rise, and nothing in the section says why it would matter. Now "or one more sensor joins the bus", which is what the section has just worked out.
- SPI: "on which edge the data is sampled … data are sampled" → "are" both times, as elsewhere in the course; and "you'll see mode 0, in which the clock idles low, data are sampled on the rising edge, and the most significant bit goes first" made the bit order part of the mode, which it is not. Now two sentences.
- `i2c-pullup-max`, prompt: "An I²C bus in standard-mode (100 kHz)" → "in standard mode"; the same for fast mode.

**Left:** nothing. On a phone the two formulas of the pull-up rule are about 20 px wider than the column and scroll sideways, as other wide formulas do.

## sensors

**Changed**
- "Inside a MEMS accelerometer": MEMS is not spelled out anywhere in the course, glossary included. Now "(a micro-electromechanical system, which is to say moving parts etched into silicon)".
- First think block. (a) says the spring is stretched because it "has to hold the mass up against gravity", and the closing sentence said that gravity "never stretches the spring". A reader has to square the two alone. Now "so gravity alone never stretches the spring. What stretches it in (a) is the ground pushing up on the box, and in (c) the thrust."
- Gyro: "the same sideways push has a name", but what had just been described was a drift seen from outside, with no push in it. Now "that sideways drift looks like the work of a push, and the push has a name."
- Barometer: "take the logarithm of both sides, and flip the sign" leaves out the factor H. Now "and multiply by $-H$", which gives the line that follows.
- Strain gauge: $V_{ex}$ was used in the text and named only inside the closed derivation. Now "With one active gauge and an excitation voltage $V_{ex}$ across the bridge, the output is …". "Full bridge" (pressure transducer) had no explanation: "(all four arms are gauges)".
- Aliasing: "$|f - kf_s|$ for the nearest whole number $k$" (nearest to what?) → "where $k$ is the whole number nearest to $f/f_s$".
- `sensors-mems-accelerometer.svg`: the formula x = m f / k was set in upright sans beside an italic *k* and *m*. Now in the drawing's symbol style. Looked at after the change.

**Left:** nothing. All eight problems worked; every answer agrees.

## lab-imu

**Changed**
- Opening: phones, drones and hobby flight computers all carry an IMU "read over a two-wire bus". Most phones and drones read theirs over SPI, which is four. Now "read over a serial bus".
- "3.3 V and 5 V" warning: "look for the small three-legged regulator on the board". On many GY-521 boards the regulator is the five-legged kind (people who bypass it bridge its pins 1 and 5), so somebody with a perfectly good board would conclude it has none and feed it 3.3 V, which after the regulator's own drop may be too little for the bus. Now "look for the regulator on the board (a small black part with three or five legs)".
- Think block on shaking: "the push from the table is no longer the only thing in it, because the board is now accelerating, and that acceleration goes into the reading too". The push from the table (or the hand) is still the only thing an accelerometer feels; what has changed is that part of it now accelerates the board. Now "the push that holds the board up against gravity is no longer the only thing in it. The board is now accelerating, and the push that accelerates it goes into the reading too." The last paragraph of the block already says it this way.
- `predict-accel-noise`, solution: "the datasheet's figure is a typical one and real boards often are" (often are what?) → "and real boards often do worse".
- `predict-counts-at-tilt`: **the answer is now rounded to a whole count**, `axc: round(16384 * sind(th), 0)`. A register holds whole counts, and without it the page said "Answer: 14,850 counts" above a solution that ends in 14,849 (the app shows four figures of anything that isn't whole). The value moves by less than half a count, on a tolerance of 1%.

**Read as someone with the parts on the table:** the pins (A4/A5, AD0 never to 5 V, VCC to 5V only with a regulator), the register numbers (0x3B, 0x6B, 0x75), the byte order, the signs, the types (500 readings fit in a `long`), the overloads of `Wire.write` and `Wire.requestFrom`, and the three edits to the sketch in their order. All of it works as written. The simulator does what the steps say (30 ± 1.5°, 5 s, 10°, 20 s within 1°; 0.7° of tilt error when level and 0.02° at 30°).

**Left**
- On a phone the "Notes" column of the wiring table is cut off and has to be swiped into view, as other wide tables are.

## actuators-power

**Changed**
- Igniters: "I'd worry much less about whether it fires when asked than about whether it could ever fire when it wasn't asked. Three features take care of that", and the first of the three is the continuity check, which is about the other worry (is the igniter connected, will it fire when asked). Now "take care of both".
- Solenoid valves: "a Zener or TVS diode in series". TVS is explained nowhere in the course, and the diodes lesson already showed this cure with a Zener. Now "a Zener diode".
- `battery-sag`, solution: the last line printed three figures, so a 3S pack ended in `3 × 3.8 − 10 × 0.135 = 10.0 V` under "Answer: 10.05 V". Now four, `{{V:4}}`, which is what the answer line shows. The answer itself is as it was.

**Left**
- Everything else, including both drawings and the three circuits (their numbers are in the text: 0.78, ±3 A, 4.3, 4.9 and 4.5 V).
- The capacitor is "2,200 µF" in the text and "2.2 mF" in the circuit lab, which writes every value with a prefix. Clear enough.

## flight-computers

**Changed**
- `e6-flight-states.svg`: the guards said "baro rising" at liftoff and "baro falling" at apogee. The *altitude* does that; a barometer goes the other way, and "a falling barometer" already has a meaning. Now "and altitude rising" and "altitude falling 0.5 s", the word the drawing uses for LANDED and the text uses for the same guard. Photographed again; nothing touches.
- The drawing says "fire drogue" and "fire main", and the think block and the last problem speak of the drogue. Neither word is explained in the course. The sentence before the drawing now does it: "Near apogee it fires the charge that throws out a small first parachute, the *drogue*, and lower down it fires another for the big one, the *main*."
- Igniter drawing, caption: the three switches must all be closed to fire, and "each is **opened** by a different thing". The point is what can close them. Now "controlled", as in the paragraph above it.
- "what the electronics does about them" → "do" (plural everywhere else).
- "On dual-deployment rockets" (a term explained nowhere) → "On large hobby rockets".
- `seu-count`, prompt: "8 Mbit of memory" is 8,388,608 bits to anyone who knows memory chips, which is 5% above the answer on a tolerance of 2%. Added "(count a megabit as 10⁶ bits)". The answer is as it was.

**Left:** nothing. The voting and igniter drawings are right: pull-downs on the lines from the pins, arming switch open until armed.

## lab-servo-gimbal

**Changed**
- Step 1, mounting: "Tape the IMU flat on the horn, chip up". With the shaft horizontal the horn's flat face is vertical, so a board taped flat on it has its z axis along the shaft, and the sketch, which reads tilt about x, sees nothing. Now "on top of the horn as in the drawing, with the board level and the chip up".
- Step 1, order: "Before you connect anything to the servo supply, measure it" comes after the list that has just connected it. The list now opens "Wire them up like this, with the servo supply switched off or its cells out."
- Think block on why the P-only swing grows: "for part of every cycle it pushes the rocket the way it's already going" is true of a spring with no delay as well, for half of every cycle. Now "it pushes harder on the way back, where it speeds the rocket up, than on the way out, where it slows it down".
- Complementary filter: θ has been the rocket's tilt since the first page, and here θ̂ is the horn's angle. One sentence says so.
- `latency-phase`, solution: "near 9 rad/s (9.3, more exactly) … about 43° there". 9.3 leaves out the servo's lag; with it the loop crosses at 8.8 with 39.6° of margin. Now "near 9 rad/s … about 41° there", as in the text. The answer is untouched.
- Step 6, bench: a meter may not read 2.5 Hz. Added the way around it: count the flashes of the LED on pin 13, 25 in ten seconds.
- "it's how real actuators are qualified before they fly" → "tested" (qualification is more than this).

**Checked and right:** wiring, polarity and supplies; the sketch line by line (registers, scale factors, signs of tilt, rate and calibration, the latency queue, the log's columns and timing).

**Left, not verified:** that recent Arduino software has a button that copies the Serial Monitor's output.

**Not mine:** `src/widgets/electronics/servo-gimbal-rig.tsx`: in the opening state the word "limit" in the gimbal plot touches the trace at its right-hand end.
