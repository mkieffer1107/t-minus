# check-control-2

Lessons: `lab-pid-tuning`, `frequency-domain`, `state-feedback`. Solved blind with `--n 2`, then read. After the changes: check 0 errors and 0 warnings, `try.ts` nothing to fix, voice 0 flags, spelling clean, `arith.ts` clean on the new problems (it only notes s written out as ms and N as mN). Nothing was looked at in the browser.

## Blind results

| Lesson | Agreed | Differed |
|:--|:--:|:--:|
| lab-pid-tuning | 19 | 0 |
| frequency-domain | 21 | 0 |
| state-feedback | 23 | 0 |

No answer key was wrong. The one new written problem, `run-it-faster`, isn't in the count: I got its factor of 4 and its 34 to 136 m/s² beforehand.

## lab-pid-tuning

- `pay-it-back`, changed: the log's error sum was drawn without regard to the size of the step, so some variants couldn't be flown. A 22 m climb was given 30 m·s, and with this engine even full throttle all the way needs about 43. The sum now follows the step: 34 to 42 for 18 m, 40 to 48 for 20 m, 45 to 53 for 22 m. The lab's own simulator gives 32 to 51 over a spread of gains. The method and the key are as they were.
- Checked against the lab's simulator: the smallest K_d for the figure's broom is about 1.1, as the solution to `how-slow-is-your-hand` says, and the hand ends at 1.88 m/s after the figure's poke (the stop says 1.9).
- `how-many-steps`: at this damping the braking is about a fifth of the first push, so the lower throttle limit stays out of play, as the solution says.
- `how-slow-is-your-hand`, part 3: the answer is 0 in half the variants, and forgetting that the hand must beat gravity is refused in those.

## frequency-domain

- Nothing changed.
- `lighter-and-later`: the first part states a 6 dB rule and the second only a phase margin, so I checked that the delay allowed in part 2 doesn't break the first rule. It doesn't: the gain margin stays above 7 dB for all eight tables.
- The table of ζ against phase margin and the constants in the text were worked out again and are right.

## state-feedback

- `what-the-air-did`, changed: taking the frequency of the swing for the natural frequency was marked right in 21% of variants (the author's own doubt). The tolerance has to stay at 6%, because somebody who rounds to three figures at every step can be off by that much. So the numbers are now limited to variants where the mistake costs more than the tolerance, and it's refused every time.
- `how-far-to-throttle`: each requirement decides in half the variants, so checking only one of them fails in half.

## Left, or in doubt

- `the-gap-that-stays`: in the largest variants the leak gives the wheels about 60 N·m·s to absorb in the half hour. That's a lot for a satellite this size, though not impossible, and the answer doesn't depend on it.
- `lighter-and-later`: at the smallest inertia allowed by the gain margin, the phase margin is down to about 35° to 40°. The question asks only about the gain margin and the solution says to check the other one again.
