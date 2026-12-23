# Check of propulsion-1: thrust, specific-impulse, delta-v-budgets, staging

Every new problem and stop was solved from its prompt before the lesson was opened, two variants each. All 74 answers agreed with the key at the first try, counting each step, variant and stop. No key was wrong. The written problems (`thrust-is-up`, `pick-the-propellant`, `fly-it-flat`, `why-not-four`) were answered by hand and compared with their solutions; one needed a correction (staging, below).

After the edits all four lessons end with `check` at 0 errors and 0 warnings, `try.ts` with nothing to fix, `voice-lint.ts` at 0 flags and `arith.ts` clean on the new problems.

## thrust (17 agreed, 0 differed)

- `how-many-engines`: the mass on the pad now runs from 120 to 430 t (it was 480). Before, somebody who looked only at the first requirement and forgot the engine-out case was right in about 70% of variants. Now it's about half. Four variants of the new range were solved again and agree.
- Two sentences of older prose reworded, because `voice-lint.ts` flagged them ("one short formula", "it obeys a different equation").

## specific-impulse (18 agreed, 0 differed)

- `lox-meter`: the four liquid oxygen densities the author had from memory are right. The NIST WebBook's saturation table gives 1,190.5, 1,166.6, 1,142.1 and 1,116.9 kg/m³ at 80, 85, 90 and 95 K.
- `slow-climb`: "a low, lopsided orbit" now reads "a lopsided orbit, low at one end". A climb of 2,000 to 2,500 m/s starts from a transfer orbit, which is low only at its perigee.
- One flagged sentence of older prose reworded (the price of electric thrusters).

## delta-v-budgets (17 agreed, 0 differed)

- `straight-in-lander`: the prompt said that a steady lunar g "overstates it a little". The burn starts 300 km up or more, where gravity is about a third weaker, so it now says "somewhat" and why. The answers don't change.

## staging (22 agreed, 0 differed)

- `why-not-four`: the solution took the fourth stage's gain from the rounded 3.9% and 4.1%, and got 0.2% and 30 kg on a 15 t launcher. Unrounded it's 3.85% and 4.11%, so 0.25% and about 40 kg. Solution and rubric corrected.

## Left as they are

- `ask-less-of-the-booster` uses structural coefficients up to 0.16 for a hydrogen stage, above the 0.04 to 0.10 the lesson gives. The prompt states them as this rocket's own figures.
- `slow-at-staging`: gravity is wholly, partly or not at all to blame in about a third of the variants each, so no single guess is right more than about a third of the time.
