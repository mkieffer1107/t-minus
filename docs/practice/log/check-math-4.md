# check-math-4

Lessons: `nonlinear-linearization`, `probability-noise`, `optimization`. Solved blind with `--n 2`, then read. Afterward my own solutions were run against 800 variants of every new numeric problem, and all were accepted. (Not in that run: step 2 of `foam-for-the-coast`, the formula steps, and `bistable`, which isn't new.) After the changes: check 0 errors and 0 warnings, `try.ts` nothing to fix, voice 0 flags, spelling clean, `arith.ts` clean on the new problems.

## Blind results

| Lesson | Agreed | Differed |
|:--|:--:|:--:|
| nonlinear-linearization | 18 | 0 |
| probability-noise | 20 | 0 |
| optimization | 19 | 0 |

No answer key was wrong. The written problems aren't in the count; I read their rubrics and solutions after working them, and they hold.

## nonlinear-linearization

- `past-saving`: the thrust went down to 15 kN, which is less than the 1,600 kg rocket's weight (15.7 kN), and the prompt has it climbing. Now 18 to 26 kN.
- `settle-the-level`: the solution said "that's several minutes" for answers from 2 to 19 minutes. Sentence dropped.
- `fin-that-rocks`: "a stiffer shaft wouldn't stop it" is true of this model (the air's push fixed) and not of flutter in general. It now says "in this model".
- Every derivation that was in the lesson is still there.

## probability-noise

- `check-the-data-sheet`: the misleading one. Records A and B had different standard deviations, by up to 0.02 kPa. Somebody careful can use that: Var(A) − Var(B) is the difference of the two noise variances, so the two transducers come out unequal, and in some variants one noise variance would even be negative. The key assumes they're alike. The two records now show the same figure, so both routes give the key. "Several times the promise" (it can be about twice) is now "far more than the promise".
- `false-shutdown`: the turbine gas was at 600 to 700 K with blades that "won't survive" 610 K, which is far too cool. Now 900 to 1,000 K, and worded as this engine's own limit ("aren't made to run for long much above"). A NASA paper puts the SSME's blades at about 870 °C in steady running, so 610 K was wrong as a survival limit. I found no published figure for a gas-generator engine. The answers run from 3 to 6.
- `one-bad-point`: the solution used the slope formula that the next section derives. It now says it comes from the normal equations.
- `samples-needed` (existing): an answer rounded to three figures was refused for N over 1,000. Those variants are now excluded with a `require`; the answer isn't changed.

## optimization

- `share-the-torque`: ignoring the motor's limit gave the right answer in 52% of variants. The limit is now 12 to 17 N·m, and it's 42%.
- Other shortcuts: `solver-says-done` answered 0 every time is right in 44%, `pick-the-requirement` by the biggest multiplier or the biggest offer in 25% each.

## Doubts

- `one-bad-point`: first and last points alone give the right slope in 29% of variants (the author says so too). Under half, so left.
- `foam-for-the-coast`: the foam and boil-off numbers are the author's estimate. My own estimate for 60 m² gives the same size (about 48 kg/h under 5 cm against 36 to 52 in the problem). A search gave no figure for this foam. The prompt states them as given, so I left them.
