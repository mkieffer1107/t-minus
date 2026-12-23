# check-electronics-4

Lessons: `digital-logic`, `microcontrollers`, `serial-buses`, `sensors`. All solved blind with `--n 2` before any file or the author's log was opened. After the changes each has 0 errors and 0 warnings, `try.ts` (with the author's specs) has nothing to fix, voice 0 flags, spelling clean. `arith.ts` lists only changes of unit prefix (MHz to kHz, V to mV, a ratio to a percentage). There is no lab in this batch.

## Blind results

| Lesson | Agreed | Differed |
|:--|:--:|:--:|
| digital-logic | 16 | 0 |
| microcontrollers | 18 | 0 |
| serial-buses | 14 | 2 |
| sensors | 17 | 0 |

No answer key was wrong. The two that differed were both variants of `finish-the-pull-up`, and the fault was mine: a slipped factor of 1,000 in my script (ohms against kilohms). Redone by hand they agree. Written problems aren't in the count.

## digital-logic

- `slower-clock`: products printed in the solution were off by up to three in the last figure, because the times were rounded to three. Times now have four figures.
- `finish-the-cold-line`: all nine words checked by script against their hexadecimal.
- `timestamp-counter` is negative in 44%. Being one bit out is never accepted.

## microcontrollers

- Nothing to change. In `two-recorders` I checked that the two lists of aliases share only one frequency under 500 Hz.
- `count-or-time`: timing is the better method in 46% of the variants, so always choosing one method fails about half the time.

## serial-buses

- The stop on clock mismatch uses $n$ for the number of data bits, and the paragraph just above it used $n$ for the number of bit times after the edge. That invites the answer $0.5/n$. The paragraph now says $k$.
- `before-dawn` asked when the modem "may start to misread bytes". The key counts the sample in the stop bit, and a reader could say the data are still right when only that one is lost. It now says "drop bytes", which matches "never drops a byte" earlier in the prompt.
- `before-dawn`: using the ratio of the clocks instead of adding the errors stays inside the tolerance. Forgetting the late start edge doesn't.
- `second-imu` is negative in 41%.

## sensors

- `pick-the-filter`: looking only at the noise gave the right setting in 78% of the combinations. The numbers are now drawn so that the two limits always point to different settings, and a 150 µg/√Hz chip has been added. Each shortcut alone is now right in half (11 of 22).
- `fair-share-of-the-thrust`: intermediate values carry one more figure, so the printed products hold.
- `fair-share-of-the-thrust` is negative in 52%.

## Numbers from the author's memory

- Cable capacitance, 50 to 100 pF/m: confirmed. Analog Devices gives about 50 for ribbon cable, SparkFun 40 to 120 for cables in general.
- Capacitance switched per clock, 25 to 50 pF: ST gives about 100 to 130 µA/MHz for the STM32L4, which is 30 to 40 pF at 3.3 V. Sound.
- Wire resistance, 33, 53 and 84 mΩ/m: these are the standard values for 20, 22 and 24 gauge copper (from my own knowledge, not looked up).
- Oscillator drift per degree and carry delay per bit: a search confirmed neither. Both prompts give them as properties of that problem's part, so the answers don't depend on them.

## Doubts

- `coast-accelerometer` (existing, second in the practice) ends its solution by saying that the reading is close to zero at the top of the climb. That helps a little with `fire-at-zero-g`, which comes last. The main point there, that the reading crosses zero at burnout, isn't given away. Left as it is.
- The first stop in `sensors` follows a worked question with the same cases in numbers, so it's an easy one. The formula itself isn't shown before it.
