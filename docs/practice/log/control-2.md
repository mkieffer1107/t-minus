# control-2: lab-pid-tuning, frequency-domain, state-feedback

All three pass `check` (0 errors, 0 warnings), `try.ts` with my own solutions in a spec file, `voice-lint.ts` (0 flags) and `spelling.ts`. `arith.ts` leaves its note on seconds written out as milliseconds (and N as mN) and a few last-digit differences on lines that already carry ≈. I didn't look at the pages in a browser.

## lab-pid-tuning

Steps, safety warnings and measurements are as they were, and no stop comes before any of them in its section.

**Stops**
1. The acceleration the D term asks for because of altimeter noise alone, when the climb rate comes from differencing two readings.
2. The final speed of the hand that balances the broom.
3. The settling time in terms of K_d alone, after the pole-placement step.

**Practice**
1. `finish-the-broom-gains` (half done, L1): K_p for a stick on a cart.
2. `what-does-it-weigh` (method not named, L2): propellant burned, from a steady altitude offset.
3. `how-slow-is-your-hand` (3 steps, L3): the least K_d for a given lag; the lag from a measurement at the edge; the largest K_p a noise ceiling allows. Answer 0 when nothing does.
4. `how-many-steps` (two constraints, not named, L3): settling time against the throttle's limit.
5. `pay-it-back` (not named, L2): the least time above the setpoint after windup.
6. `wrong-number-in-the-box` (diagnosis, not named, L3): which gain was mistyped, from a step record.
7. `run-it-faster` (written, L2): a colleague wants 200 Hz.

All seven are new, one more than the brief asks for, because the existing problems repeat the lesson's thinks. They're still in the file. Objectives and `exercises` unchanged. `minutes` 50 → 130: the rule gives 105, and I added about 25 for the eight simulator steps.

## frequency-domain

**Stops**
1. The phase margin of the standard second-order loop, in terms of ζ, ω_n and ω_c. The lesson used to say this could be worked out and gave only the result. Now it's worked out, with the exact ω_c and a small table (33°, 48°, 59°, 70°).
2. The delay margin.
3. The tangent of a lead compensator's peak. This half moved out of the derivation box, which keeps the frequency of the peak and is now called "Where a lead compensator peaks".

The two older thinks are unchanged.

**Practice**
1. `finish-the-throttle-loop` (half done, L1): the gain margin of a chamber-pressure loop.
2. `lighter-and-later` (2 steps, uses transfer-functions, L2): from a sweep table, how low the inertia may go and how long a data bus may hold a command.
3. `the-missing-decade` (not named, L3): the phase margin when the rows around the crossover are spoiled.
4. `gyro-or-computer` (3 steps, engineering call, L3): the fastest crossover, then a quieter gyro against a quicker computer. The gyro wins in 31%.
5. `filter-for-the-ripple` (uses ac-impedance-filters, not named, L3): the margin left after an RC filter.
6. `it-started-to-ring` (diagnosis, not named, L3): the delay in a loop that swings steadily, when the gain may have changed too. In 20% the gain hasn't changed.
7. `gain-both-ways` (written, already there).

**Objectives** The first now includes recognizing the factors in a measured plot. `exercises` unchanged. `minutes` 44 → 110. `integrator-delay-pm` got catches and a cleaner prompt.

I added a heading, "The test rocket's margins", before the worked example, since "How much margin is enough" had grown past 900 words. The problem `pd-loop-phase-margin` now sits in that section.

## state-feedback

**Stops**
1. The characteristic polynomial of A − BK (the old think, with a formula).
2. The angle gain that places the poles. The working moved from the text into the answer.
3. The characteristic polynomial of an observer that measures only the angle. This is new material: the lesson stated that **l** places the error's poles and never showed it. A paragraph after it gives numbers.

The think about the two brooms is unchanged.

**Practice**
1. `finish-the-valve` (half done, L1): the rate gain for a valve with a spring and friction of its own.
2. `fast-costs-gimbal` (3 steps, uses stability-poles, L2): the fastest poles that keep the gimbal off its stop; a number; the largest tilt for which a settling time can be promised.
3. `heater-for-two-tanks` (3 steps, uses state-space, L3): one heater on two tanks, and the split of the wire that makes the pair uncontrollable.
4. `how-far-to-throttle` (engineering call, two constraints, not named, L3): the lowest throttle. Each limit decides in half.
5. `what-the-air-did` (not named, uses stability-poles, L3): μ_α from the period and decay of a swing in flight.
6. `the-gap-that-stays` (diagnosis, not named, L3): the force of a leaking thruster, from an observer's constant gap.
7. `rate-gyro-only` (written, already there).

**Objectives** The last two are sharper. `exercises` is now state-space and stability-poles; I took out eigenvalues and nonlinear-linearization, which no practice problem needs. `minutes` 36 → 100. `k-theta-symbolic` got symbols and catches.

## Not done, and why

- I left out the idea of a single canted thruster as the controllability problem. The two tanks need less setting up.
- Ackermann's formula and the separation principle aren't practiced. The lesson only mentions the first, and the second is argued in full in the text.

## Elsewhere

Nothing has to change in other files.

## Unsure

- `what-the-air-did` is a small difference of larger numbers, so its tolerance is 6%. With that, a reader who takes the frequency of the swing for the natural frequency is marked right in about 21% of variants.
- The three lessons are now much longer by the clock: 340 minutes together, against 130 before. That will show in anyone's pace.
