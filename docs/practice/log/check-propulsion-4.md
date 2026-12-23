# check-propulsion-4

Lessons: `solid-hybrid`, `electric-propulsion`, `throttling-gimbaling`, `design-an-engine`. Solved blind with `--n 2`, then read. After the changes: check 0 errors and 0 warnings, `try.ts` nothing to fix with my own solutions over 800 variants of every new numeric problem, voice 0 flags, spelling clean, `arith.ts` clean (for `count-the-ions` it lists only N to mN and kg/s to mg/s, which are true with their units).

## Blind results

| Lesson | Agreed | Differed |
|:--|:--:|:--:|
| solid-hybrid | 16 | 0 |
| electric-propulsion | 22 | 0 |
| throttling-gimbaling | 17 | 0 |
| design-an-engine | 15 | 0 |

No answer key was wrong. The written problems aren't in the count; what I'd have answered matched each rubric, and I recomputed their numbers.

## solid-hybrid

- `pick-from-the-catalog`: the solution said the F50 "would be safe too" in the G80 case, which is false above about 1.02 kg, where five times the weight is more than 50 N. Reworded. The limit on thrust also hardly mattered, because choosing on speed alone led to the right motor or to a tie between the two G's. The shop now has an H60 as well. Using either limit alone is now right in 32% of variants.
- `squeeze-the-throat`: in a few variants the solution called 20% more thrust out of reach when the case limit allowed it. A `require` keeps the possible gain under 18%.
- `finish-the-throat`: the solution says the area ratio is "a few hundred", and it could be 130. Now above 180.
- `fast-batch-or-extra-surface`: extra surface in 51% of variants. The BATES rule L = 3R + r₀ and the 12% bulge are right.

## electric-propulsion

- `days-to-spare`: the starting orbit is now "over the equator", since a tilted one would also need a plane change. It starts at 500 to 900 km, where it was 300 to 800, because at 300 km the drag on panels that size isn't negligible. The solution made a call about margin that nobody had asked for; it now only says that the real climb takes longer. Late in 39% of variants.
- `cold-gas-or-hydrazine`: nitrogen wins in 39%. `hold-it-down-low`: the bought thruster can't hold in 56%.
- GOCE looked up: thrust 1 to 20 mN and 40 kg of xenon agree with ESA. The altitudes I found were 260 to 280 km for its first months; "some 250 km" is the later science orbit as I remember it, and I didn't find a page for it.

## throttling-gimbaling

- `thrust-through-the-middle`: a `catch` said "That's the sine of the right angle", which reads as 90°. Reworded. The sign rule in part 3 was hard to follow and is now "positive if the lean more than makes up for the engine being off to one side".
- `steer-by-throttle`: the descent is "slowly and at a steady speed", so that leaving out drag is fair.
- New problem `read-it-from-the-gimbal`, third in the practice, which had six. The chamber-pressure sensor has failed, and the thrust has to be found from the gimbal angle and the change in pitch rate. The lesson had no fault to diagnose from a record. Nobody but me has solved it. Minutes 70 to 80, which is what the rule gives.
- How often each limit decides: `finish-the-throttle-range` 46% nozzle, 54% injector; `steer-by-throttle` about half and half; `is-the-third-burn-worth-it` loses in 30%; the net torque in `thrust-through-the-middle` is negative in 61%.

## design-an-engine

- `pick-the-bell`: testing only the exit pressure gave the right bell in 78% of variants, and testing only the width in 62%. Narrower room, and a `require` that the two tests stop at different bells, bring them to 51% and 49%. The answer is ε = 25, 35 or 50 (21, 40 and 39%), and never 70.
- The practice stays at six. Every objective is tested and the project's own steps come on top. The minutes (105) include those steps, which the rule's 80 doesn't.

## Doubts

- Plausible, not sourced, and given in the prompts as that problem's own facts: the hardware and tank masses in `cold-gas-or-hydrazine`, the chill-down flow and the rule of three in `is-the-third-burn-worth-it`, the factor 1.6 in `what-the-pumps-allow`, and the 0.5 to 1% on specific impulse in `no-way-to-stop-it` (I searched and found no published figure).
- `prereqs.ts` wants additions to all four lessons (rocket-equation; gravitation; rotational-dynamics and rocket-equation; engine-cycles). It does that for the whole course with `--write`, so I left it.
