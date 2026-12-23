# check-gnc-2

Lessons: `powered-descent`, `landing-guidance`, `convex-landing`. Solved blind with `--n 2`, then read. After the changes: check 0 errors and 0 warnings, `try.ts` nothing to fix, spelling clean, `arith.ts` clean on the new problems. Nothing was looked at in the browser.

## Blind results

| Lesson | Agreed | Differed |
|:--|:--:|:--:|
| powered-descent | 16 | 0 |
| landing-guidance | 17 | 0 |
| convex-landing | 16 | 0 |

No answer key was wrong. The written problems aren't in the count: I made notes of what I'd say and compared them with the rubrics.

## powered-descent

- `slow-finish`: the reserve could come out as "at least 0 kg of propellant left". It now runs from 25 to 175 kg. The lowest throttle is the limit in about 41% of variants, the reserve in the rest.
- Shares: `hard-touchdown` is 0 in about half.

## landing-guidance

- `when-to-stop-listening`: "both can jump at once, and in the same sense" could be read as both readings going up together, and then the two effects partly cancel. It now says that either one can go either way, and the solution says which combination is the worst (height too low, falling speed too high).
- `as-long-as-you-dare`, part 3: the stem says to take the mass as constant, and the part needs the rocket equation. Somebody who followed the stem would get about 10% less and be refused. The part now says not to leave out the change in mass this time.
- Worked example: the same thing was said twice in a row ("one axis at a time"). One is gone.
- `gains-that-stay-gentle`: the author's numbers confirmed with my own integration (34.7 m and 12.0 m/s after 10 s; down at 15.5 s and 2.4 m/s; from 1,500 m, 13.6 m/s).
- Shares: `still-reach-the-ship` is negative in half, `whose-clock-is-wrong` is 0 in half.

## convex-landing

- `can-this-be-flown`: the answer was 0 in two thirds of the variants, so passing every plan was usually right. There's a fourth case, with one loose line that can be flown and one that can't. Now 0 in 51%.
- `a-lander-beside-a-habitat`: the solution used one flat wall for the whole path, which can shut out the pad or part of the path. It's now one wall for each time step, which is how it's done.
- `the-flat-floor`, part 3: "at the least" added, because at more thrust the booster would have to lean further.
- Shares: `is-the-solver-fast-enough` is negative in 56%, `shut-it-off` in half.

## Left, or in doubt

- The numbers the author lists as suppositions (engine start spread, altimeter errors, solver times, relight propellant, the 760 kN cap) are given in the prompts as that vehicle's own, so I left them and looked up none of them.
- `heavier-than-usual` needs `aero-forces`, which isn't in the `prereqs` of `powered-descent` (`prereqs.ts` asks for it). It comes earlier in the course and is in `exercises`. I left `prereqs` alone.
- `whose-clock-is-wrong` on the vertical axis gives a quadratic with two roots. The sideways axis has only one.
- `landing-guidance` states 105 minutes where the rule gives 100.
