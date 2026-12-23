# control-4: kalman-filter, tvc-control, lab-tvc-hopper

All three pass `check --lesson` with 0 errors and 0 warnings, `voice-lint` with 0 flags and `arith` clean on the new problems. Every new problem was solved again from its prompt in a spec for the trial tool, with wrong ways, and nothing is left to fix. Not looked at in a browser.

## kalman-filter (minutes 100, was 40)

**Stops.** (1) Formula: the covariance that one prediction makes between altitude and velocity, T·p_v (was an ordinary think). (2) Formula: the velocity's gain, K_v. (3) Ordinary: how you'd tell from the log of y and S whether the filter is honest. (4) Formula: the slope of pressure against altitude, −ρg.

**Practice.**
1. `finish-the-velocity-update`: half done. A sensor that reads velocity; how far it moves the altitude.
2. `after-the-lockout`: unnamed. The barometer is ignored near Mach 1; how far may the first reading miss and still be accepted?
3. `better-barometer`: derive, then use, 4 parts. Velocity variance after a reading, its size, the error in the parachute timing, and what a perfect barometer would leave.
4. `trust-the-filter`: diagnosis and a call. The filter's claimed accuracy against its innovations; the margin to a requirement. About 30% pass.
5. `give-the-bias-a-state`: derive, then use, 3 parts. The bias as a third state, its covariance with altitude, how well one reading finds it.
6. `reading-in-pascals`: unnamed. An extended Kalman update in pascals. Needs `atmosphere` (gas law, hydrostatic balance).
7. `overconfident-filter`: existing, written.

**Objectives.** Rewritten as five, each tested. `atmosphere` added to `exercises`. The worked example says why the prediction comes first.

## tvc-control (minutes 105, was 43)

**Stops.** (1) Formula: the largest angle of attack the gimbal can hold (was an ordinary think). (2) Formula: K_p for a wanted ω_n with the air in it. (3) Formula: the factor by which the gain may fall. (4) Formula: the depth of the notch, ζ_z/ζ_p. The existing think on the fall in the gust stays.

**Practice.**
1. `finish-the-margin`: half done. Gains nobody rescheduled; how much more delay the loop can stand.
2. `how-much-wind`: unnamed. From the doubling time on one flight to the strongest crosswind on a faster one. Needs `rocket-6dof`.
3. `did-the-engine-quit`: diagnosis. Thrust from the jump in pitch acceleration when the gimbals swing. Eight engines or nine, half each.
4. `engine-out-lean`: derive, then use, 4 parts. Trim angle, standing lean of a PD loop, its size, the least lean without an integral.
5. `faster-actuator`: a call. Crossover gained by a better actuator, 0 if bending is the limit (about a third of the variants).
6. `notch-that-stayed-put`: derive, then use, 4 parts. Loop gain at the bending mode, the notch it needs, and what's left of the notch when the mode has moved 8 to 15%.
7. `why-a-window`: existing, written.

**Objectives.** Rewritten as five. "Derive the pitch-plane transfer function" is gone from the list, because `rocket-6dof` has already given it and nothing here tests it. The derivation is still in the text.

## lab-tvc-hopper (minutes 130, was 65; about 25 of it is flying the simulator, as before)

Steps, their order and the figures are untouched. Both stops come after the last step of their section.

**Stops.** (1) Formula: the K_px hidden in an LQR gain row (was an ordinary think). (2) Formula: the failure rate that a clean run of N flights rules out. Its working came out of the "What engineers do" box, which now follows the paragraph on the reference gains.

**Practice.**
1. `finish-the-stiffest-hold`: half done. The largest K_px that keeps the attitude loop 5 or 6 times as fast.
2. `how-long-has-it-hovered`: unnamed. A reading that's off (the height error with the wrong mass) turned into a time. Needs `rocket-equation`.
3. `gain-for-a-slow-computer`: derive, then use, 3 parts. The largest rate gain for a given delay over the whole flight, and the damping it leaves in a light hover.
4. `pad-in-the-wind`: a call with two limits. Strongest wind minus the forecast; negative in about 45% of variants.
5. `what-the-row-will-do`: derive, then use, 3 parts. K_1 = δ_max/x_max from one entry of the Riccati equation, whether the gimbal hits its stop, the ratio of the two loops. The rows come from the simulator's own solver.
6. `enough-flights`: how many more clean flights a requirement needs; 0 in about a quarter of variants.
7. `explain-time-scale`: existing, written.

**Objectives.** Sharpened, and one added (predicting where the rocket hovers when the mass or the wind is wrong). `cascade-as-k` got symbols, `lhs` and a catch.

## Not done, and why

- `cascade-as-k` isn't in the practice list: the stop just above it works the same thing out.
- Slosh is tested only through `why-a-window`. `vibrations-modes` has a full problem on it.

## Less sure

- `notch-that-stayed-put` uses the lesson's simple model of bending, the rigid loop gain times 1/(2ζ). A real analysis uses the mode's own gain at the gyro. The prompt says "as in the lesson".
- `how-long-has-it-hovered` takes the altitude as settled at every moment. By my estimate (not run in the simulator) the D term makes the real offset a few percent smaller. The prompt states the assumption.
- `gain-for-a-slow-computer` hands the reader the lead (68 to 74°), which really depends a little on the gains chosen.
- From memory and given as data in the prompts: the barometer and altimeter noise figures, and the inertia, thrust and actuator figures of the large stages (they follow the lesson's own round numbers).
