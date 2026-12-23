# control-3

Lessons: `lqr`, `digital-control`, `estimation-filters`. All three finished. `check` 0 errors and 0 warnings, `try.ts` nothing to fix, `voice-lint` 0 flags, `spelling` clean, `arith.ts` clean for every new problem. Every new numeric answer was solved again from its prompt in a spec, several of them by brute force (the sampled filters and the delayed loop were stepped tick by tick, the aliases searched over all whole frequencies, the best time constant found by scanning), with the likely wrong ways. The new formula answers were checked by hand, by `try.ts`, and by the numeric parts that follow from them.

## lqr (44 → 135 min)

**Stops.** (1) The cost J/x₀² of the scalar loop for any gain k. (2) The gain at the bottom of the bowl, including which root of the quadratic to keep. Plus an ordinary think in Gain scheduling: an engine shuts down, so what's wrong with a table indexed on time, and what would you index on?

**Practice.**
1. `wrong-gain-loaded`, half-done: percent of extra cost when another vehicle's gain was flown (uses P as the best cost).
2. `riccati-scalar`, existing: solve the scalar Riccati equation.
3. `weights-from-the-stop`, steps: q/r as a formula in the wanted gain, the weights that keep the first command off the stop, and the largest gust for which any weights do.
4. `slower-than-designed`, diagnosis: from two points of a log and a doubling time, the pitch limit that was really typed in (first-order-odes).
5. `rigid-body-lqr`, steps: both gains of a rigid body from the 2×2 Riccati equation, its damping (always 0.707), then the pitch limit that keeps the loop below slosh (state-feedback).
6. `optimal-so-no-checks`, written: reply to "LQR won't pass 8° and guarantees 60°" (frequency-domain).
7. `one-gain-or-a-table`, engineering call: width of the range of gains that suits liftoff, Max-Q and burnout, negative if a table is needed (about half the variants).

**Objectives changed.** All but the first. "Explain" became solving, tuning to a limit, saying what LQR doesn't promise, and deciding whether to schedule.

**Other.** `optimization` came out of `exercises`: the text uses it but none of the seven does. `first-order-odes` and `frequency-domain` went in. `scalar-pole-formula` has `lhs`, two catches and no code names.

**Not done.** No stop for the gain k = bP/r in "Where the Riccati equation comes from": the section before it already defines P that way, so the answer would be on the page.

## digital-control (38 → 110 min)

**Stops.** (1) The coefficient of a low-pass discretized by backward Euler, which the PID code then uses. (2) The factor e^(sT) from one sample to the next. (3) The largest step for forward Euler (this was an ordinary think). (4) The sample rate at which the hold alone eats the whole phase margin.

**Practice.**
1. `trace-one-tick`, half-done: what the integral is after one tick of the lesson's PID code. Always integrating, never integrating, and integrating only when unclipped are each right in about half.
2. `wobble-that-moves`, diagnosis: true frequency of a vibration from its aliases at two sample rates (microcontrollers).
3. `hard-coded-filter`, steps: time constant from a Tustin coefficient, what a new loop rate does to it, the new coefficient.
4. `rate-loop-by-samples`, steps: pole of a sampled rate loop, highest gain, highest gain with a tick of delay.
5. `rate-from-phase-budget`, existing.
6. `late-by-how-many-ticks`, diagnosis: whole ticks of hidden delay from a measured phase margin, 0 in about a quarter (frequency-domain).
7. `twenty-hertz-is-plenty`, written: reply to someone who uses the bandwidth rule alone.

**Objectives changed.** All four are now things to do. "Map s-plane poles to the z-plane" is asked in stop 2 and in the existing `s-to-z`, and only touched on in the seven, so the objective now names the poles of a sampled loop and the limits they set.

**Other.** The section on difference equations was too long with its stop, so I added a heading, "A filter, all the way to code", before the worked example. Existing headings are unchanged. `tustin-coefficients` now sits under the new one.

## estimation-filters (42 → 105 min)

**Stops.** (1) The variance ratio α/(2 − α). (2) The high-pass factor on the gyro's angle. (3) The best blend K. (4) The settled variance P⁻. The first and third were ordinary thinks.

**Practice.**
1. `altimeter-comes-back`, half-done: how far the first reading after a dropout moves the estimate. The sensor is given by its standard deviation, so it has to be squared.
2. `two-limits-one-filter`, two constraints: lowest sample rate that meets a noise limit and a lag limit.
3. `how-long-to-trust-the-gyro`, steps: noise left, best time constant, total error, then the bias needed for a requirement (probability-noise, optimization).
4. `towed-to-the-pad`: does a tilt alarm go off while a cart accelerates? Negative if so, about half (sensors, first-order-odes).
5. `kalman-one-step`, existing.
6. `what-was-it-told`, diagnosis: the measurement noise a filter was given, from one line of its log.
7. `just-freeze-the-gain`, written: reply to "it always ends at 0.146, so hard-code it".

**Objectives changed.** The first now asks for a size, the second for a time constant and when the filter is fooled, the third and fourth for a use.

**Other.** `blend-variance` has symbols, `lhs` and three catches. `optimization` and `first-order-odes` went into `exercises`.

## Doubts

- `kalman-one-step` is close to the lesson's three-step example with new numbers. I kept it as the one plain drill, because the problems around it are harder.
- Stop 3 of `estimation-filters` is nearly the stop in `probability-noise` with the weight on the other estimate. The text says so. It's kept because the Kalman gain is built on it.
- `two-limits-one-filter` uses τ ≈ T/α, as the lesson does. Its tolerance is 6.5% so that the exact discrete lag is accepted too.
- The problem situations and their numbers (strongback noise, slosh limits, tow accelerations, the a and b of the pitch modes) are plausible suppositions, not data about a named vehicle.

## For somebody else

- `first-order-odes` and `frequency-domain` (in `lqr`), `pid-control` (in `digital-control`), and `probability-noise`, `optimization` and `first-order-odes` (in `estimation-filters`) are in `exercises` without being direct prerequisites. They all come earlier in the course. I left `prereqs` alone because that changes what is unlocked for the learner.
