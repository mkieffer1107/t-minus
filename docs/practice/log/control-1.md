# control-1: feedback, transfer-functions, stability-poles, pid-control

All four pass `check` (0 errors, 0 warnings), `try.ts` with my own solutions in a spec file, `arith.ts` (only its note on seconds written out as milliseconds is left), `voice-lint.ts` (0 flags) and `spelling.ts`. The spec solves several problems a different way from the key: by stepping the loop in time, scanning the gain, or bisecting. I didn't look at the pages in a browser.

## feedback

**Stops**
1. The closed-loop time constant (the old think, now with a formula).
2. The fractional change in the output for a change in the plant's gain. The working moved from the text into the answer.
3. The largest gain for a given delay (the old think, with a formula).
4. The growth rate of a falling rod. The working moved into the answer.

The broom think in section 1 is unchanged.

**Practice**
1. `finish-the-heater` (half done, L1): the setpoint to send so that a valve really sits at the wanted temperature.
2. `governor-step` (two constraints, method not named, L2): the largest jump in commanded speed that keeps the valve off its stop, when the droop sets the gain. The time constant isn't needed.
3. `slow-table` (diagnosis from a test record, uses first-order-odes, L3): does a weak drive explain the slowness? Answer 0 in about a third.
4. `open-or-closed` (engineering call, L3): a doubtful valve against a doubtful flow meter. Open loop wins in 45%.
5. `hold-the-roll` (3 steps): derive the offset when the delay limits the gain; number; how much delay must go.
6. `averaged-gyro` (written): averaging 200 ms of measurements.
7. `camera-balancer` (method not named, uses rotational-dynamics, L3): signed time to spare for a stick with a weight on top.

**Objectives** all rewritten so that the seven test them. The one on the block diagram is tested by `open-or-closed`, which needs the sensor drawn as a box of its own. `exercises`: added `rotational-dynamics`, which isn't a prerequisite, though the text already leaned on it.

## transfer-functions

**Stops**
1. Y/R for the loop (the old think, with a formula).
2. Y/D for a disturbance at the plant's input. The working moved into the answer.
3. The step error from the final value theorem. It's the shortest of the three.

The two older thinks (DC gain of the rocket, why the rocket doesn't stop short) are unchanged.

**Practice**
1. `finish-the-regulator` (half done, L1): the request voltage for a pressure, with a sensor gain in the loop.
2. `expected-throttle` (3 steps): a second path from the request straight to the valve; its size; what's left when the valve wears.
3. `weak-rate-path` (diagnosis, uses second-order-odes, L3): two peaks of a ringing give both μ_c and the K_d really at work. Answer 100 in 40%.
4. `one-knob` (engineering call, method not named, L3): can a pure integrator ever be quick enough? Signed margin, negative in 42%.
5. `shim-or-gain` (two constraints, method not named, L3): how much of a crooked mount the gain can't cover. Answer 0 in 24%.
6. `gimbal-chase` (3 steps, uses laplace-transform): from the motor's equation to a transfer function, the lag behind a ramp, the slowest motor to accept.
7. `two-integrators` (written): why infinite L(0) doesn't take care of a crooked engine or a sensor offset.

**Objectives** three of four reworded. `exercises`: added `second-order-odes`. The worked example got one sentence on the order of work.

The text says "as one of the problems in this lesson's practice shows" about where an integrator sits. That's still true (`shim-or-gain`, `two-integrators`), though `misalignment-offset` itself isn't in the list.

## stability-poles

**Stops**
1. The damping ratio from a pole's coordinates. The roots themselves were already derived by the reader in second-order-odes, so the formula asks for the reverse.
2. The overshoot from a pole's coordinates. forced-response asks for it in terms of ζ, so this one asks for σ and ω_d.
3. The value of a₀ at which a cubic's root crosses the axis.

The think on marginal stability is unchanged. The derivation in the last section is in a worked example and I left it there.

**Practice**
1. `finish-the-unstable-rocket` (half done, L1): the least K_p for a rocket the air pushes over.
2. `pole-list` (method not named, L2): the settling time after the slowest item is reworked.
3. `faster-actuator` (engineering call, two limits, L3): settling time gained by a better actuator. Answer 0 in 43%.
4. `growing-swing` (from a record, L2): seconds to spare before a growing swing ends the flight. Negative in 62%.
5. `ten-good-seconds` (written): a short quiet hover isn't stability.
6. `integral-valve` (3 steps): derive the largest integral gain with a lagging valve; number; what a slower replacement valve does to it. The loop is lost in a good share of variants.
7. `wrong-capacitor` (diagnosis, method not named, uses capacitors-rc, L3): the capacitor on a repaired board, from a steady swing. The period isn't needed.

**Objectives** all rewritten. `exercises`: added `capacitors-rc` (not a prerequisite, though earlier in the course), took out `second-order-odes`, which nothing in the seven really needs.

I had planned a written problem on canceling an unstable pole. laplace-transform has one now, so I wrote `ten-good-seconds` instead.

## pid-control

**Stops**
1. K_d for a chosen ζ and ω_n.
2. ζ in terms of the fixed gains and μ_c. The text used to send the reader to a problem for this, and that sentence is gone.
3. The largest K_i (the old think, with a formula).

The thinks on K_d = 0 and on sensor noise are unchanged.

**Practice**
1. `finish-the-satellite` (half done, L1): K_d for reaction wheels against sunlight.
2. `chamber-pressure` (3 steps): PI control of a first-order plant, which the lesson doesn't do; K_i; the damping when the plant's gain falls.
3. `lean-that-stays` (diagnosis, method not named, L2): what the integral term is contributing. Answer 0 in 48%.
4. `held-on-the-pad` (method not named, uses rotational-dynamics, L3): windup while the rocket is clamped. The gimbal is against its stop in about a quarter.
5. `ki-under-the-limit` (written): a K_i that's stable at full thrust and not at 40%.
6. `filter-or-gyro` (engineering call, two limits, L3): the smallest filter that protects the actuator, or 0 for "buy the gyro" (43%).
7. `bench-tuning` (L2): read K_u and P_u from a table of trials and give the Ziegler–Nichols K_i. It names the recipe.

**Objectives** all rewritten. `exercises`: added `rotational-dynamics`, took out `forced-response`.

## Minutes

By the brief's rule: 105, 105, 95 and 100 (they were 37, 36, 38 and 40).

## Not done, or worth a look

- The older problems keep their answers. The expression ones got symbols, a left side and catches. `closed-loop-tau-symbolic`, `pd-kd-symbolic`, `pid-ki-limit` and `throttle-detunes` now repeat a stop. They aren't in the practice lists.
- A `formula` block takes only a list in `vars`, and refuses ranges. The brief's advice on ranges holds for problems only.
- Figures I chose as plausible and not from a source: the regulator, governor, valve and pump constants, reaction-wheel satellite inertias (200 to 900 kg·m²) with sunlight torques of 60 to 300 µN·m, gyro and pitch-sensor noise, capacitor and resistor values. They're all given in the prompts, so the answers don't depend on them.
- `averaged-gyro` treats an average over 200 ms as 100 ms of delay. The exact limit is a little higher because the average also weakens the signal, and the solution says so.
- `slow-table` and `weak-rate-path` compute their answers from the rounded readings that are printed, and print exactly 0 or 100 for the healthy case (the readings give that to within about 1%).
- Three actuator or valve problems turn on a first-instant command of K_p times the step (`governor-step`, `faster-actuator`, and the older `largest-unsaturated-step`), and second-order-odes has `fastest-pitch-loop`. They ask for different things, but a reader may notice.
- Nothing is needed in the app, the glossary or another lesson.
