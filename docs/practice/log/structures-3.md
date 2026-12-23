# structures-3: vibrations-modes, fatigue-fracture, mechanisms

All three pass `check --lesson` with 0 errors and 0 warnings. Every new problem was solved again from its prompt in a spec for the trial tool, with wrong ways, and nothing is left to fix. Not looked at in a browser.

## vibrations-modes (minutes 95)

**Stops.** (1) Formula: the bending frequency from its units, √(EI/mL³). (2) The existing one on the 1 Hz mode and the gyro. (3) Formula: the length of the pendulum that sloshes like the tank, R/1.841. (4) Formula: the stiffness of the gas in an accumulator, γpA²/V.

**Practice.**
1. `finish-the-accumulator`: half done. How much helium the accumulator needs. Uses `thermo-gases`.
2. `tap-test`: unnamed. EI of a stage from the peaks in a ringing test, one of which is the sling and one a decoy.
3. `slosh-and-bending`: derive, then use, 4 parts. At what throttle the slosh frequency meets another one.
4. `pogo-or-ripple`: diagnosis from a flight record, then the frequency at a later moment. About half the variants go each way.
5. `pogo-self`: existing, written.
6. `covered-by-test`: a supplier's claim about a random-vibration test. The worst ratio of environment to test.
7. `stiffen-the-skin`: written. Reply to a proposal, with numbers.

**Objectives.** All four sharpened so that each is tested. `stretch-scaling` got symbols, `lhs` and catches.

## fatigue-fracture (minutes 95)

**Stops.** (1) Formula: life at a second stress, N₁(σ₁/σ₂)^m. (2) Ordinary: energy released and energy paid for a crack and for one ten times as long. (3) Formula: the critical crack size. (4) The existing one on 50% more stress.

**Practice.**
1. `finish-the-fillet`: half done. The largest K_t a part can stand.
2. `broken-strut`: diagnosis from a broken face. Was the loads group's figure right? Half the variants say yes.
3. `what-the-proof-test-says`: unnamed. How many firings a proof test clears. Uses `pressure-vessels`.
4. `fatigue-self`: existing, written.
5. `stronger-alloy`: derive, then use, 3 parts. The wall for leak before break, then whether a stronger, less tough temper saves mass. About half say no.
6. `when-to-look`: derive, then use, 3 parts. Crack growth integrated (`first-order-odes`), the inspection interval, then a better scanner against a thicker fitting. Half go each way.
7. `one-more-flight`: written. A recommendation with a number.

**Objectives.** Rewritten as five, each tested. `crack-expression` got symbols, `lhs` and catches. The "Leak or burst?" example has a sentence on how you'd know the approach.

## mechanisms (minutes 90, was 28)

**Stops.** (1) Formula: how the separation speed is shared, v₂. (2) Formula: the energy the pushers supply. (3) Formula: the crush force of a leg. The line about gravity's work on the way down moved into its answer, because it gave the catch away. (4) The existing one on 6 m/s and 2 g.

**Practice.**
1. `finish-the-pusher`: half done. From the energy to the gas pressure in each pusher.
2. `let-go-when`: derive, then use, 3 parts. The speed a dying engine still gives the spent stage, how long to wait, then faster valves against stronger pushers. Uses `momentum-impulse`.
3. `worth-hot-staging`: engineering call. Gravity loss saved against the mass of the ring, negative if it loses. Half go each way. Uses `rocket-equation` and `delta-v-budgets`.
4. `one-crush-force`: unnamed. One core for a light and a heavy landing, and the highest speed you can promise.
5. `how-high-when-it-quit`: unnamed diagnosis. From the crushed length, did the engine quit early, and how high up? Half say no. Uses `work-energy`.
6. `fins-or-jets`: unnamed. The altitude at which grid fins match the cold-gas jets. Uses `atmosphere`.
7. `mech-self`: existing, written. Prompts reworded as a reply to two proposals, with a bounce height to work out. Rubric and solution follow.

**Objectives.** All four sharpened. `pusher-energy-expr` got symbols, `lhs` and a catch.

## Not done, and why

- Each lesson has six new problems and one existing one, so the existing written problem stayed in. In the first two lessons that makes two written problems out of seven.
- `f1-flight`'s solution says the bending mode "may cross" a slosh mode. By the lesson's own formulas the two don't meet at constant thrust (which is why `slosh-and-bending` uses the throttle). I left it, since it's an existing fact.

## Needs a change elsewhere

- The build accepts `pi` in an expression's `answer` but rejects it in a `catch` ("pi is not one of vars"). I wrote 3.141592653589793 instead. `fieldKeys` in `src/build/problems.ts` is probably the place.

## Values to know about

These are my own round numbers from memory, not looked up: Paris constants for aluminum (C about 1e-10 with n = 3), K_Ic of 90 to 110 for motor-case steel, the thrust-ripple frequencies in `pogo-or-ripple`, the thrust tail-off times of 0.3 to 0.6 s in `let-go-when`, the ring masses in `worth-hot-staging` and the jet thrusts in `fins-or-jets`. The prompts give them as data, so the answers don't depend on them being typical.
