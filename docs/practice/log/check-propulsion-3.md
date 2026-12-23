# check-propulsion-3

Lessons: `engine-cycles`, `turbopumps-feed`, `injection-ignition`, `engine-cooling`. Solved blind with `--n 2`, then read. After the changes each lesson has 0 errors and 0 warnings, `try.ts` has nothing to fix, voice 0 flags, spelling clean, and `arith.ts` is clean on the new problems (it only lists the Pa to bar step inside a line of `late-in-the-burn`).

One lapse: I opened the author's log after the first lesson, and it covers all four, so for the other three I had seen a one-line description of each problem before solving it. It gives no answers or formulas.

## Blind results

| Lesson | Agreed | Differed |
|:--|:--:|:--:|
| engine-cycles | 22 | 0 |
| turbopumps-feed | 18 | 0 |
| injection-ignition | 20 | 0 |
| engine-cooling | 18 | 0 |

No answer key was wrong. (Written problems aren't in the count.)

## engine-cycles

- `scale-the-expander`: a wrong treatment of the 5% margin was accepted in 59% of variants (the author's own count), and answers went up to 290 kN where the lesson says closed expanders stop at 100 to 200. Now 60 to 90 kN with a surplus of 25 to 40%, tolerance 2%. Taking five points off the surplus, or 5% off the thrust, is now never accepted. Answers run from 101 to 213 kN.
- Signs: `generator-share` negative in 31%, `battery-or-generator` in 39%.

## turbopumps-feed

- `water-test` is now in two steps. The first objective promises shaft power, and no problem in the practice asked for it. The second step asks what the pump will take from the shaft on oxygen at full speed, from the power reading that used to be a distractor. The old solution also said that reading would give the efficiency, which it can't without the flow. That line is gone.
- Signs: `water-test` negative in 50%, `gas-for-the-tanks` in 50%.

## injection-ignition

- `two-limits-on-a-drop`: the solution printed both limits "whichever isn't this one". It now says which limit is which.
- The streak data in `streaks-or-drops` average to O/F 2.35 to 2.37 in all four cases, as the prompt says they should.
- Signs: `leaning-spray` negative in 49%, `cold-flow-rig` in 29%.

## engine-cooling

- `coked-channels`: the prompt gave the diagnosis away ("carbon that kerosene leaves behind"). It now gives one conductivity for soot or coke and leaves the reader to say which side it's on, and the solution says why it can't be soot. The hot face went as high as 1,010 K, above anything else in the lesson, so it's now kept under 940. Tolerance 7%, so that working from the old wall reading instead of the three resistances is always accepted.
- `coking-margin`: the solution said the kerosene was "nowhere near" 680 K, and it can reach about 560. Now "still well under".
- The answer to the first stop printed the same formula twice in a row. Tidied.
- Signs: `raise-the-pressure` negative in 29%, `coking-margin` in 39%.
- The author hadn't looked up the 680 K coking limit. NASA tests on heated copper tubes report heavy deposits from RP-1 between about 600 and 800 K, with a peak near 700, so it's sound.

## Doubts

- The conductivity of coke, 1 W/(m·K): a search found no measured value. The prompt gives it as something to take, so the answer doesn't depend on its being right.
- `film-to-the-rescue` can ask for as much as 900 K off the gas temperature at the throat, which is a lot for a film. The arithmetic is right.
- The c* table in `streaks-or-drops` is the course's own model. It's given as data, and the text's 1,770 m/s for the same propellants is a different, rounder figure.
