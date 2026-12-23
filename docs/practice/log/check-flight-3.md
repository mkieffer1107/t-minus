# check-flight-3

Lessons: `lab-ascent-sim`, `reentry`, `reference-frames`. Solved blind with `--n 2`, then read. After the changes: check 0 errors and 0 warnings, `try.ts` nothing to fix, voice 0 flags, spelling clean, `arith.ts` clean on every problem in the three practices.

## Blind results

| Lesson | Agreed | Differed |
|:--|:--:|:--:|
| lab-ascent-sim | 20 | 0 |
| reentry | 19 | 0 |
| reference-frames | 19 | 0 |

No answer key was wrong. The written problems aren't in the count. They were read against their rubrics.

(`heaviest-on-tiles` and `time-for-a-parachute` have new numbers since then. Solved again from the new prompts, they agree, 19 of 19.)

## lab-ascent-sim

- `choose-the-kick`: "take the optimizer's kick and step back by the error" was right in 9 of 14 cases, without a look at the pressure column. In three cases the pressure limit is now lower, so that it decides. The shortcut is right in 6 of 14. All 14 answers and the numbers in their solutions were worked out again from the tables by a script, and the tables match fresh runs of the simulator's model.
- Same problem, solution: it now says nobody told the optimizer about the pressure limit (in some cases its kick breaks that limit). "That's cheap" is gone, because the caution costs up to 232 m/s, well over a ton of payload.
- `engine-out`: the prompt didn't say that the second stage's gravity loss is unchanged, or that the average path angle would have been the same with nine engines. The answer needs both, so both are stated. It falls short in 35% of variants.
- `trim-the-steering`, rubric: the path bends at about 0.16° a second at the start, not 0.17° (the simulator's model gives 0.157). The other figures in the solution (level after a little over two minutes at 3.9 km/s, 12 m/s of steering loss, the crash) agree with the model.
- The practice had six. `vertical-gravity-loss`, already in the lesson, is now second: a burn time from the thrust, which `engine-out` builds on. Minutes 110 to 115.
- `a-ton-of-payload`: the trade is a bad one in 43% of variants.

## reentry

- `heaviest-on-tiles`: at 1,600 K the capsule could come out at 109 kg behind a shield 2.5 m across. Tiles now run from 1,700 to 1,900 K and the lightest capsule is 178 kg. That's still light, and the solution's point is that a shield like this forces it.
- `time-for-a-parachute`: it gave the air at the surface of Mars as 0.020 kg/m³, and the Mars mission lesson says 0.015 (which is also what 6 mbar at 210 K gives). It's now 0.015, and β runs from 50 to 220 instead of 60 to 300, which is nearer to real Mars landers and keeps the balance between the two outcomes.
- `angle-window` is negative in 20% of variants, `heavier-coming-home` in 25%, and in `time-for-a-parachute` the capsule reaches the ground first in 40%.
- `steep-or-slippery`: assuming either the planned angle or the planned ballistic coefficient is right in two cases of five each.
- The three stops and their working were checked line by line. Nothing changed.

## reference-frames

- `can-we-sell-it`: checking only the two ends of the azimuth range was right in 11 of 14 cases (the author's doubt). Three of the four sites now have due east inside the range, with some inclinations that only due-east launches make possible. The shortcut is right in 7 of 14. The answer is 0 in 6 of 14.
- `gps-speed`, last solution: "It would work for this launch" had come to refer to the shortcut in the parenthesis before it. It now says the new cutoff value would.
- The three stops and their working were checked line by line. Nothing changed.

## Doubts

- `gps-speed`, last part: subtracting the overshoot from the target is accepted (within 7 m/s). It's a fair first-order method and the solution mentions it, so I left it.
- `choose-the-kick`: 8 of 14 cases turn on the pressure limit and 6 on the perigee, so ignoring the pressure is still right in 6.
- `optimiser-orbit` (not in the practice) uses vis-viva before it's taught, as the author says.
- Objective 3 of `reentry` asks the reader to explain why blunt bodies stay cooler. The seven test the estimate of the heating, but the explanation itself is only asked for in `reentry-self`, which isn't in the practice.
