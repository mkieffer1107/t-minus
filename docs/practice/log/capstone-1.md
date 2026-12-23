# capstone-1

All four lessons are finished. Each passes `check` with 0 errors and 0 warnings, and `try.ts` with nothing to fix. My own solution of every new numeric part is accepted in 100% of variants.

## falcon9-case-study (42 → 100 min)

**Stops**
1. "What a metric ton is worth": the payload bought by one more second of first-stage specific impulse, `g0 ln(m0/mf)/k`.
2. "The price of coming home": the payload lost for the first metric ton of landing reserve, `ve/(k mf)`.

**Practice**
1. `finish-the-harder-orbit` (new, half done): correct a guessed payload for an orbit the model wasn't calibrated on.
2. `payload-from-ratio` (existing expression, tidied).
3. `one-upgrade-only` (new, method not named, a call): longer nozzle or longer tanks, signed answer. Negative in 46%.
4. `gentle-ride` (new, steps): what a throttled stretch costs, in seconds, in m/s and in payload.
5. `second-engine-upstairs` (new, written).
6. `close-the-books` (new, method not named, needs booster-recovery): how much of the published payload difference is still unexplained.
7. `what-to-promise` (new, a call, needs probability-noise): combine the uncertainties, then the margin to a contract. Negative in 52%.

**Objectives**: all four sharpened to things the practice asks for.

**Not done**: the Δv cost of a metric ton isn't asked for, because `kilogram-by-stage` in staging and `a-ton-of-payload` in lab-ascent-sim already ask for it. `diagnose-the-gap` isn't in the practice, because the think just before it gives its answer.

**Unsure**: the mass of legs and fins (2 to 4 t) and of a second upper-stage engine (0.7 t) are given as suppositions. The remark that Centaur usually flies one engine, and has been given two for heavy low-orbit loads, is from memory.

## starship-architecture (42 → 100 min)

**Stops**
1. "Why full reuse makes it big": cut the propellant to 1/n, and by what factor does the reuse kit's share grow? `n^(1/3)`.
2. "What a metric ton is worth": the payload lost for one metric ton of booster dry mass, from the two costs, `cb/(cb + cs)`. It stands before the box with the numbers.

The existing think about 1 t on the ship also asks now whether a better engine makes that ton cheaper to carry.

**Practice**
1. `finish-the-overweight-ship` (new, half done): the sensitivities, plus landing propellant, which the table doesn't list.
2. `smallest-reusable-ship` (new, steps): the size at which the kit eats the payload, its number, then the cost per metric ton against a throwaway stage. Over 100% in half the variants.
3. `bring-back-the-upper-stage` (new, written): a heat shield for Falcon 9's second stage.
4. `weigh-the-ship` (new, method not named): the ship's mass from the last seconds of a webcast, then its payload.
5. `hydrogen-instead` (new, method not named, a call): the Δv gained by hydrogen in larger tanks. Negative in 50%. Looking at the ship alone is never accepted.
6. `thrust-under-the-base` (new, steps, needs nozzle-performance): thrust per square meter of exit, the heaviest rocket, then a low-pressure engine. Doesn't lift off in 49%.
7. `count-the-engines` (new, method not named, needs newtons-laws): from a height and a time to the number of engines that weren't running.

**Objectives**: all four sharpened.

**Not done**: `P = m_p/(R - 1) - m_d` stays in the text, since the thinks after it use it. `why-this-package` stays in the lesson and out of the seven.

**Unsure**: that three of the 33 engines weren't running at liftoff in April 2023 is from memory (solution of `count-the-engines`). So is the remark that SpaceX studied recovering the second stage and gave it up. The dry masses, volumes and pressures in the hydrogen and engine problems are the problems' own suppositions.

## starship-flight (45 → 95 min)

**Stops**
1. "The flip and the landing burn": time to turn through θ and stop, `2 sqrt(θ/α)`. The derivation has moved from the example into the answer, and the example uses it.
2. "The height budget": the ignition height, `v tf + v²/(2(F/m − g))`. The numbers that were in the text are in the answer.

**Practice**
1. `finish-the-ring` (new, half done): the heaviest hot-staging ring that breaks even, with the trip home counted.
2. `bellyflop-terminal` (existing).
3. `go-or-divert` (new, steps, needs landing-guidance): latest time for a correction, then a drift. Has to turn away in 28%.
4. `hoverslam-into-the-arms` (new, written): why hover at the tower.
5. `height-to-spare` (new, method not named, a call): the reading shows the ship isn't at the planned mass. Hits the ground in 37%, and in 16% the plan's mass gives the wrong verdict.
6. `thrust-for-the-flip` (new, steps): the thrust for the turn and for the stop. The turn decides in 54%.
7. `flip-with-time-to-spare` (new, method not named, needs powered-descent): what flipping high up costs in payload.

**Objectives**: all four sharpened.

**Not done**: `6Δx/t²` isn't a stop, because the law printed just above gives it away.

**Unsure**: `height-to-spare` and `thrust-for-the-flip` assume no slowing during the flip, as the lesson does, and say so.

## orbital-refilling (42 → 100 min)

**Stops**
1. "Counting tankers": the store after n dockings, `d(1 − r^n)/(1 − r)`.
2. "How many flights it really takes": solve for N, `ln(1 − M(1 − r)/d)/ln r`. The algebra has moved into the answer.

**Practice**
1. `finish-the-timetable` (new, half done): the date of the first tanker, counted back from the window.
2. `cargo-with-what-you-have` (new, method not named, a call): the last tankers are canceled. Cargo has to come off in 40%.
3. `longest-gap` (new, steps): the longest gap between tankers, its number, then the insulation needed at a slower pace.
4. `read-the-depot-log` (new, method not named, needs cryogenics): a steady loss and a proportional one from two readings, then the ceiling. Falls short in 21%.
5. `how-hard-to-push` (new, method not named): the gentlest push that settles both liquids in time, and its propellant.
6. `spare-tankers` (new, needs systems-engineering): spares for a given chance of a full ship. The answer is 1 to 4.
7. `depot-or-direct` (existing, written).

**Objectives**: all four sharpened.

**Tidied**: `boiloff-ceiling` has `lhs`, `symbols` and catches, and uses the lesson's $T_c$ throughout. Its answer is unchanged.

**Not done**: the Bond number and the flow under a pressure difference stay in the text.

**Unsure**: `how-hard-to-push` uses 0.013 N/m for both liquids, and says so.

## Changes needed elsewhere

None that I know of.
