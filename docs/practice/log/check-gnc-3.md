# check-gnc-3

Lessons: `lab-landing`, `booster-recovery`, `entry-guidance`. Solved blind with `--n 2`, then read. Afterward my own solutions were run against 800 variants of every new numeric problem (the formula steps and the written ones aren't in that run), and all were accepted. After the changes: check 0 errors and 0 warnings, `try.ts` nothing to fix, spelling clean, `arith.ts` clean on the new problems. Voice has 0 flags on the last two and 5 on the lab (below).

## Blind results

| Lesson | Agreed | Differed |
|:--|:--:|:--:|
| lab-landing | 15 | 2 |
| booster-recovery | 19 | 0 |
| entry-guidance | 25 | 0 |

No answer key was wrong. The written problems aren't in the count.

## lab-landing

- The two differences were both variants of `finish-the-correction`, and the mistake was mine. I took the steady deceleration that covers the same distance in the same time, which puts the mass at two thirds of the propellant. The rule needs the one that stops the booster from the same speed in the same distance, which puts it at one third, as the lesson derives just above the problem. A step-by-step integration gave 1,739 m where the key has 1,735 m and I had 1,651 m. The prompt is unchanged.
- `farthest-divert`: looking only at the lean limit was right in 71% of variants. The vertical command now starts at 12.5 m/s² (it was 9), and it's 43%.
- The practice left out the objective on bang-bang throttle and time of flight. The existing `why-bang-bang` is now in it, fifth of seven. Minutes 135 to 145.
- The 5 voice flags are on sentences that were there before ("Use formula" is a button, and the other formulas are displayed close by). Left.

## booster-recovery

- `size-the-entry-burn`: the solution's last sentence gave a wrong reason (square against cube) for why the arrival speed decides which limit wins. The reason is that the pressure limit is a fixed speed and the heating limit is a share of what the stage would have met. Reworded.
- The simulation figures quoted after the dynamic-pressure stop (450 and 160 kPa) and in `work-on-the-landing-burn` were checked by running the lesson's own simulation: 449 and 157 kPa, and 29.2, 3.2 and 6.4 t. It lands with about 5 t left, which is why 6.5 t is more than the formula's 5.4.
- 914 kN is used for the Merlin in vacuum in the rest of the course too.
- Shortcuts: "answer 0" is right in 51% of `size-the-entry-burn/3` and 41% of `arrive-without-drift`. Both need the full calculation to know which, so I left them.

## entry-guidance

- `cargo-in-the-nose`: in 39% of variants the empty ship couldn't hold its angle even with the aft flaps fully spread, so the ship in the question couldn't have flown at all. The key wasn't affected. A `require` now rules those out.
- `this-pass-or-the-next`: "take this pass" was right in 59% of variants. The distance now runs from 400 to 1,600 km, and it's 48%.
- `pinch-point`: the heaviest vehicle ran from 35 to 325 t for the same size of body. Now 40 to 180 t.

## Doubts

- `finish-the-correction` applies the rule of thumb displayed just above it. It's the half-done one, so I left it.
- `fly-the-optimum` has the test rocket at 1,700 kg at touchdown, while the lab's divert ends near 1,750. It isn't said to be the same flight, so I left it.
- `cargo-in-the-nose` and `legs-or-tower` use supposed numbers. The first says so, and the second names no vehicle.
