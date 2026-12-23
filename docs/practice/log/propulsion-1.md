# propulsion-1: thrust, specific-impulse, delta-v-budgets, staging

All four are finished. Each passes `check` with no errors or warnings, and `try.ts` with nothing to fix. The new problems were solved again from their prompts in spec files, with the likely mistakes, and `arith.ts` is clean on every new problem.

"Half done", "steps", "unnamed" (nobody says which method), "earlier" (needs an earlier lesson), "call" (an engineering decision) and "written" are the kinds in the brief.

## thrust (90 min)

**Stops:** the net pressure force on the control volume, with its sign; the thrust equation from the force balance; the nozzle exit area from the two published ratings. The last one was Step 1 of the Merlin example. Its argument moved into the text and the example now starts from the result.

**Practice**
1. `stand-in-the-desert` (new, half done, call): an engine tested at 1,500 m; does it keep its sea-level promise?
2. `feedline-elbow` (new, steps, earlier: fluids, momentum): a control volume around a bend in a LOX line; the force on its brackets, and how much of it is there before anything flows.
3. `burn-duration` (existing).
4. `short-or-long-bell` (new, unnamed): above what altitude the longer nozzle gives more thrust.
5. `how-many-engines` (new, unnamed, call, earlier: newtons-laws): two liftoff requirements, one of them with an engine out.
6. `load-cell-zero` (new, unnamed, call): find a zero error from a throttle record; 0 if the cell was sound.
7. `thrust-is-up` (new, written): a colleague reads the rise in thrust as the engine burning too fast.

**Objectives:** the first now includes using the bookkeeping on other hardware, the third predicting by how much, the fourth sizing.

**Not done:** momentum thrust is still handed over (it comes straight from momentum-impulse, and the think after it uses it). Nothing here gives away the small-ejection argument that rocket-equation asks for.

## specific-impulse (105 min)

**Stops:** how long a tank lasts at a thrust equal to its weight; the specific impulse in air from the vacuum figure; the energy ceiling in seconds; thrust from jet power.

**Practice**
1. `finish-the-thrust-curve` (new, half done): a solid motor's record to an average specific impulse.
2. `tank-volume` (existing).
3. `too-good-a-brochure` (new, unnamed, call): what share of the energy a brochure's three numbers imply; about a third of the variants are impossible and a third are hard to believe.
4. `does-hydrogen-fit` (new, unnamed, call, earlier: rocket-equation): height left under the launch tower.
5. `lox-meter` (new, unnamed, call, earlier: thrust): a report with the wrong oxygen density, set against a vacuum contract.
6. `slow-climb` (new, steps, earlier: rocket-equation): how long an electric orbit raising takes, then the kilograms paid for each day saved.
7. `pick-the-propellant` (new, written): hydrogen or storable for a burn after seven months.

**Objectives:** the families one is now "choose a family for a job"; the last asks for the cost in time.

**Not done:** "hot and light" is a proportionality with an approximate argument, so it isn't a formula stop.

## delta-v-budgets (90 min)

**Stops:** the burn time from the two ratios; the speed gravity takes per second on a tilted path (its figure now comes after the question); the steering shortfall per second.

**Practice**
1. `finish-the-westward-budget` (new, half done, earlier: gravitation): a launch to the west, where the rotation is a cost.
2. `hover-time` (existing, earlier: first-order-odes).
3. `straight-in-lander` (new, steps, call): derive the Δv to stop from a fall, then decide whether a heavier engine pays.
4. `heat-shield-worth` (new, unnamed): the heaviest shield that still beats braking by engine.
5. `move-the-pad` (new, unnamed, earlier: rocket-equation): payload gained by moving to another latitude.
6. `slow-at-staging` (new, unnamed, call, earlier: newtons-laws): gravity, the engine or both, from an accelerometer total and a speed.
7. `fly-it-flat` (new, written): why flying level from the tower doesn't save the gravity loss.

**Objectives:** three sharpened in the same direction.

**Not done:** the gravity-loss derivation stays an ordinary think. The guess before it states the result, and `climb-against-gravity` in the pilot already asks for it as a formula. The question now says so and asks the reader to do it again without looking.

## staging (95 min)

**Stops:** the ceiling of a single stage; the mass ratio with a payload; the payload fraction; the exhaust velocity of core and boosters together. The first two share a section, with a long paragraph between them.

**Practice**
1. `finish-the-stack` (new, half done): size a two-stage rocket from the payload down.
2. `room-for-growth` (new, unnamed, call, earlier: rocket-equation): how much the structure of a single-stage design can grow.
3. `kilogram-by-stage` (new, steps, earlier: approximations): Δv lost per added kilogram, then payload lost.
4. `one-versus-two` (existing).
5. `ask-less-of-the-booster` (new, unnamed, call): payload gained or lost by an earlier separation; both signs are common.
6. `light-the-core-late` (new, steps, call, earlier: thrust): parallel against serial with the same hardware, and whether it still lifts off.
7. `why-not-four` (new, written).

**Objectives:** all sharpened. `optimization` came out of `exercises`, because nothing in the seven needs Lagrange multipliers; it is still a prerequisite. `thrust` and `approximations` went in.

**Not done:** the Lagrange think (equal shares for equal stages) is an argument and stays an ordinary think.

## For somebody else

- `rocket-equation` says 65 minutes. By the brief's own count it would be nearer 100.

## Less sure of

- `lox-meter`: liquid oxygen densities at 80, 85, 90 and 95 K (1,191, 1,167, 1,142, 1,117) are from memory of the saturation table, good to about 1 kg/m³. The prompt gives them, so the answer doesn't depend on it.
- `short-or-long-bell`: the exit speeds and pressures come from an ideal nozzle at 60 to 100 bar with 3% taken off the speed. Realistic, but no particular engine.
- `heat-shield-worth` calls a real capsule's shield "something like a ton". That is a round figure.
- `ask-less-of-the-booster` uses structural coefficients up to 0.16 for a heavy hydrogen stage, above the 0.04 to 0.10 the lesson gives as typical. Real small hydrogen stages do reach it.
- `load-cell-zero`, `slow-at-staging`: in some variants a wrong route gives the right number (for instance, blaming gravity for the whole shortfall when it was gravity).
