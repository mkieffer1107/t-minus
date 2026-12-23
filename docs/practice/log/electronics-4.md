# electronics-4: digital-logic, microcontrollers, serial-buses, sensors

All four pass `check` (0 errors, 0 warnings), `try.ts` with my own solutions in a spec, `voice-lint` (0 flags) and `spelling`. `arith.ts` is clean on the new problems, apart from lines it lists as "scaled" where a unit changes prefix (V to mV, MHz to kHz).

## digital-logic (38 → 105 min)

**Stops**
1. The energy the supply gives up when the output rises once, $CV^2$. The usual mistake, half of that, gets its own reply.
2. The pattern that has to stand for $-x$ so that an ordinary adder subtracts, $2^N - x$. The text used to state it and then explain it.

No stop in "Floating inputs and pull-ups" or "Logic levels", because each has a warning about damage or pyro channels further down.

**Practice**
1. `finish-the-cold-line`: half done; a 14-bit two's-complement temperature from a thermocouple chip on an oxygen line.
2. `slower-clock`: steps; energy per job, then whether a slower clock saves battery, then with a lower voltage too. The last answer is negative in about 1 variant in 20.
3. `test-the-interlock`: no method named; the fewest settings that catch any one stuck input of an AND.
4. `timestamp-counter`: no method named; time left in a clock period for a counter that mustn't wrap. Signed, 44% negative.
5. `closes-when-it-opens`: diagnosis, no method named, needs charge-voltage-current; a valve that chatters because its current lifts the ground. Longest cable.
6. `pullup-max` (existing).
7. `unplugged-harness`: written; a colleague says an unplugged firing board can't fire.

**Objectives**: 1, 2 and 4 now say what the reader should be able to work out. The first no longer names the NAND, because nothing in the seven asks how one is built inside. The text and its figure still teach it.

## microcontrollers (40 → 100 min)

**Stops**
1. The RMS quantization error, $q/\sqrt{12}$. This was a collapsed derivation, and its working is now the answer. The glossary link for "quantization" moved to after the stop, because its hover text gives the result.
2. The PWM frequency from the clock, prescaler and top.

**Practice**
1. `finish-the-valve-timer`: half done; choose the prescaler for a 16-bit timer.
2. `adc-bits-needed` (existing).
3. `two-recorders`: no method named; one vibration, two sample rates, two different aliases.
4. `count-or-time`: steps; a turbine flow meter, counting pulses against timing one gap, the crossover, then which to use.
5. `turntable-reads-low`: diagnosis, no method named; separate a bad gyro from a slow loop.
6. `proof-test-goes-negative`: code review, no method named; a 16-bit sum that overflows part way through a proof test. Uses two's complement from digital-logic.
7. `review-the-loop`: written; a loop with `delay(2)`, a polled breakwire and a slow card write.

**Objectives**: all four sharpened.

## serial-buses (36 → 100 min)

**Stops**
1. The largest clock mismatch for a frame with $n$ data bits (was an ordinary think for $n = 8$).
2. The 30 to 70% rise time, $RC\ln\frac73$. The figure one section earlier prints "0.85 RC" in a label, so the question says so and asks where the number comes from.

**Practice**
1. `finish-the-pull-up`: half done, needs kirchhoff-dividers; the resistor to add when several boards bring their own.
2. `gps-uart-load` (existing).
3. `before-dawn`: no method named; how cold can a radio modem get before its clock is too far off.
4. `nobody-answers`: diagnosis; a logic-analyzer trace with an address that wasn't shifted.
5. `magnetometer-on-a-boom`: steps; the largest bus capacitance any pull-up can handle, then the cable length.
6. `second-imu`: engineering call, no method named; does a second IMU fit on the bus? Signed, 41% negative.
7. `spi-down-the-harness`: written; "let's just make the SPI cable longer".

`i2c-rise-formula` got `lhs` and `catch`. The worked example got one sentence on how to start.

**Objectives**: 2 and 5 sharpened.

## sensors (40 → 110 min)

**Stops**
1. The reading of a vertical accelerometer, $f = a + g$. The vector form follows in the text.
2. The random walk of an integrated gyro, $\sigma\sqrt{t\,\Delta t}$. The text had only said that it grows as $\sqrt t$.
3. The altitude error from a pressure error, $H\,\delta p/p$.

**Practice**
1. `finish-the-hot-end`: half done; thermocouple plus a Pt100 at the cold end.
2. `coast-accelerometer` (existing).
3. `sit-still-how-long`: no method named, needs probability-noise; how long to average a gyro on the pad.
4. `fair-share-of-the-thrust`: no method named, needs stress-strain; is one of three struts overloaded? Signed, about half and half.
5. `through-mach-one`: steps; what a pad calibration leaves behind, the height error it makes, then the numbers.
6. `pick-the-filter`: engineering call; the filter setting that satisfies both noise and sampling. Noise decides in about four variants of five.
7. `fire-at-zero-g`: written; "fire the parachute when the accelerometer reads zero".

**New heading**: "Which way is down" splits the first section, which had become too long for the checker. `coast-accelerometer` moved up a few paragraphs to stay in the section that teaches it. No existing heading was changed.

**Objectives**: 2, 4 and 5 sharpened. `exercises` gained stress-strain.

## Unsure of

Values from memory, given in the prompts as this part's data and not looked up: about 25 to 50 pF switched per clock cycle and a steady 0.5 to 1.5 mA for a small microcontroller; 0.05 to 0.1% per °C for a cheap oscillator; 50 to 100 pF per meter of cable; carry delays of 0.2 to 0.5 ns per bit (slow for a modern FPGA, so the prompt says "programmable-logic chip"); wire resistances of 33, 53 and 84 mΩ/m for 20, 22 and 24 gauge.

`before-dawn` adds the two clock errors, as the lesson does. Working with their ratio gives an answer up to about 2.2 °C different, and the tolerance of 3 °C covers it.

## Needs a change elsewhere

Nothing.
