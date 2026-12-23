# check-control-4

Lessons: `kalman-filter`, `tvc-control`, `lab-tvc-hopper`. Solved blind with `--n 2`, then read. After the changes: check 0 errors and 0 warnings, `try.ts` nothing to fix, voice 0 flags, spelling clean, `arith.ts` clean on the new problems. My own solutions of the new numeric problems were accepted in all of 800 variants each. Nothing was looked at in a browser or flown in the simulator.

## Blind results

| Lesson | Agreed | Differed |
|:--|:--:|:--:|
| kalman-filter | 25 | 0 |
| tvc-control | 28 | 0 |
| lab-tvc-hopper | 22 | 0 |

No answer key was wrong. The formula stops, the formula steps and the numbers are all in the count. The written problems and the ordinary thinks aren't; I read those with their answers. For `tvc-control` I took the lesson's rules of thumb and its model of the actuator from the version in git, since the problems lean on them.

## kalman-filter

- `after-the-lockout`: the solution said most of the allowed miss comes from the velocity error. That's false in about 12% of variants (it can be a fifth). Reworded.
- The lazy ways in `trust-the-filter` (using the filter's claim, or the raw root mean square) are never accepted. The answer is negative in 69% of variants.

## tvc-control

- Stop 3 ("by what factor had they fallen?") can be answered with the factor or its reciprocal. The question now asks for a number above 1, and the `catch` for the reciprocal is reworded to match.
- `how-much-wind`: the wind also adds to the airspeed, which the key leaves out. A reader who allows for it got up to 5.5% less, outside the 4% tolerance. The angle of attack now stays under 11°, and that reader is accepted in every variant. The prompt also says that the propellant load is the same as on the last flight, because the inertia depends on it.
- `did-the-engine-quit`: gimbals swung 2 to 3.6° in "a few hundredths of a second", which is faster than such actuators move. Now "a fraction of a second, too short a time for the lean to change". Always answering nine engines is right in 49%.
- `engine-out-lean`: the solution called the gimbal angle "a little more" than the trim angle, and it can be nearly twice as much. Now "more".
- `faster-actuator`: 0 in about a third of variants. Looking only at the lags is right in 21%.
- Minutes 105 to 115, which is what the rule gives.

## lab-tvc-hopper

- `gain-for-a-slow-computer`: the lead given in the prompt (68 to 74°) didn't fit the gains. With the K_pθ of part 3 the real lead at that crossover was off by more than 5° in 64% of variants, and by up to 21°, so the margin the reader had designed for wasn't there. A `require` now keeps the two within 5° (K_pθ from 0.7 to 2.4). The damping ratio in part 3 now runs from 0.46 to 0.78.
- `enough-flights`: the last sentence was clumsy. Reworded.
- `what-the-row-will-do`: I ran the simulator's own solver on all eight sets of weights, and the printed gains agree.
- `pad-in-the-wind`: negative in about 45%.

## Left, or in doubt

- `prereqs.ts` asks for `atmosphere` in `kalman-filter` and `rocket-equation` in `lab-tvc-hopper`. I left `prereqs` alone, as the other checkers did.
- `kalman-filter` states 100 minutes and the rule gives 95. The lab states 130 and the rule gives 105 without bench time, which the author put at 25. Both left.
- `notch-that-stayed-put` uses the lesson's simple bending model (rigid loop gain times 1/(2ζ)), and says so.
- `how-long-has-it-hovered` leaves out the small lag of the altitude behind the mass. The prompt states it. I didn't check its size in the simulator.
- The author's figures from memory (sensor noise, the large stages' inertia, thrust and actuators) are data given about unnamed vehicles, so I didn't search the web. The stages agree with the lesson's own round numbers, and the barometer going wrong near Mach 1 is in the `sensors` lesson.
