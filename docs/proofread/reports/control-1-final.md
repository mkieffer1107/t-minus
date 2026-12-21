# control-1: finishing pass

Batch: feedback, transfer-functions, stability-poles, pid-control, lab-pid-tuning, frequency-domain, state-feedback, and `glossary-ctrl-1.yaml`. "Before" and "after" counts are variants with a false printed line, out of all variants of the problem, from `tools/arith.ts`.

**State:** all seven lessons and the glossary are finished; nothing is left. Two consistency findings applied (N8, N9), none of the last pass's edits needed repair, 17 problems and 4 lines of prose with false printed arithmetic fixed, 4 more problems reworded, 6 drawings given alt texts without raw subscripts. No heading, id, answer, unit, level, tolerance or parameter changed; new display-only values are `den0`, `den1`, `t2s` (twice) and `Ts`. Nothing is needed in files outside the batch: `13-lab-tvc-hopper.md` no longer has the unit `1/s^2` that the editor reported.

## feedback

**Consistency findings applied**
- N8 (notation-within): the recap's last bullet but one now reads "For $\dot y = -Ky(t-T_d)$, with $K$ now the gain of the whole loop, the limit is …".

**Last pass's edits checked:** all five (alt text, sign of $d$, loop gain in words, the moved `why-not-infinite-gain`, the rod's units). All stand; `why-not-infinite-gain` sits in the delay section, which teaches every point of its rubric, and no prose points to its old place.

**Items finished**
- The block diagram adds $d$ before the plant, the equation $\tau\dot y + y = Ku + d$ adds it after the gain $K$ (left by both readers). One parenthesis where the equation's letters are explained now says so.

**Printed arithmetic**
- `gain-for-disturbance`: "8.33/1.5 = 5.56" (8.33/1.5 is 5.553). $L_0$ now prints to four figures, whole numbers as they are ("8.333/1.5 = 5.56", "9/1.5 = 6.00"). False before 12 of 99, after 0. (The scanner still lists all 99 as "scaled": it reads the unit, percent of throttle, as a factor of 1/100.)
- `plant-gain-insensitivity`: "1 − 0.7368/0.8000 = 7.89 %" (it is 7.90). Now worked from the exact fractions, "1 − (2.8/3.8)/(4/5) = 7.89 %". Before 52 of 119, after 0. New display values `den0`, `den1`.
- `rod-doubling-time`: "0.693/(7.67 s⁻¹) = 90.3 ms" (90.4). Now "0.6931/(7.672 s⁻¹) = 0.0903 s = 90.3 ms". Before 4 of 34, after 0. New display value `t2s`.

**Also fixed**
- `plant-gain-insensitivity`: the small-change rule was said to come "close but … a little optimistic". Over the variants it gives 62 to 92 % of the true fall (1.9 % against 3.1 % at worst). Now "is about the right size but comes out low".
- `integrator-delay-limit`: "a gain several times smaller" → "two or three times smaller", as the rule box above it says.

**Left:** nothing.

## transfer-functions

**Consistency findings:** none names this lesson. The test rocket's numbers (30 kN, 3.0 m, 9,000 kg·m², 10 s⁻², 10 Hz) agree with AUTHORING §9, and the drawing `transfer-functions-reduction.svg`, which the vehicles report had not read, quotes no numbers.

**Last pass's edits checked:** both (alt text, "one of the problems in this lesson's practice"). Both stand.

**Items finished**
- Alt text and `<title>` of `transfer-functions-reduction.svg`: "K_p plus K_d s", "tau_a", "mu_c" are now in words.

**Printed arithmetic**
- `step-error-fvt`: "1/(1 + 1.38) = 0.421 ≈ 42.1 %" (it is 0.420). $L(0)$ now prints to four figures, and the signs are the right way around: "1/(1 + 1.375) ≈ 0.421 = 42.1 %". Before 3,643 of 19,656 (all variants), after 0.
- `pd-pitch-poles`: "$\omega_n^2 = 10 \times 1.23$, so $\omega_n = 3.50$" (it is 3.51; the scanner cannot see this one). Every $\omega_n$ here is a whole or half number, so it now prints to two figures, "3.5 rad/s", which the shown product gives. Before 20 of 140, after 0.
- Prose: "$\tau_a \approx 1/(2\pi \times 10) \approx 16$ ms" → "≈ 0.016 s, or 16 ms".

**Also fixed**
- "and round it goes" → "and around it goes".

**Left:** nothing.

## stability-poles

**Consistency findings:** none names this lesson. Numbers for the test rocket (16 ms, −2.1 ± 2.14j, $K_p$ 0.9, $K_d$ 0.42 s) agree with transfer-functions and AUTHORING §9.

**Last pass's edits checked:** both (`\lvert\sigma\rvert` in the table; `doubling-time` moved). `doubling-time` belongs where it now is: the table's last row and the sentence under it teach it, and no prose points to its old place.

**Items finished**
- Alt text and `<title>` of `stability-poles-geometry.svg`: "omega_n", "omega_d" are now "the natural frequency", "the damped frequency".

**Printed arithmetic**
- `zeta-from-poles`: "0.5/1.12 = 0.447" (0.4464). $\omega_n$ to four figures and ≈: "0.5/1.118 ≈ 0.447". Before 115 of 285, after 0 (≈ holds to one unit in the last figure in all).
- `poles-from-specs`: "3.00/√(π² + (−3.00)²) = 0.690" (0.691) and "2.00/0.780 = 2.57" (2.56). The logarithm and $\zeta$ now have four figures, the real part prints as it is ("2", "2.667"), and the last step is ≈: "2/0.7797 ≈ 2.57". Before 14 and 10 of 35, after 0.
- `doubling-time`: "0.693/(1.25 s⁻¹) = 555 ms". Now "0.6931/(1.25 s⁻¹) ≈ 0.555 s = 555 ms". Before 1 of 23 wrong and 22 with the step to ms unsaid, after 0. New display value `t2s`.

**Also fixed**
- In the think answer on marginal stability, "one small change will leave the loop oscillating forever or drifting away" → "one small push": what is meant is a disturbance. (A small change of a gain would make the oscillation grow or die.)

**Left:** nothing.

## pid-control

**Consistency findings:** none names this lesson. Numbers for the test rocket ($\mu_c$ = 10 s⁻², gimbal ±8°, $K_p$ 0.9, $K_d$ 0.42 s, 40 % throttle floor) agree with AUTHORING §9 and with the figure's source.

**Last pass's edits checked:** all stand.

**Items finished**
- "There are two standard ways out" (left by both readers). The second way was given as "differentiate something other than the error", which does nothing about noise. It is now "not to differentiate at all": a rate gyro (linked to its glossary entry) measures the rate, so its noise is never multiplied by $\omega$. The derivative kick, a separate fault, has its own paragraph after it.
- Alt text and `<title>` of `pid-control-spring-damper.svg`: "mu_c K_p", "mu_c K_d" are now in words. The old text also gave the second equation as "x double-dot equals minus k over m x …"; the drawing prints $m\ddot x = -kx - c\dot x$, and the alt text now says that.

**Printed arithmetic**
- `largest-unsaturated-step`: "5/1.13 = 4.44" (4.42). $K_p$ to four figures and ≈: "5/1.125 ≈ 4.44". Before 14 of 56, after 0.
- `derivative-noise`: "0.015 × 125.7 = 1.88" (1.89), "0.2 × 1.26 = 0.251" (0.252). $\omega$ now has five figures, and the jitter is worked from the amplitude and $\omega$ and not from the rounded rate. Before 39 and 89 of 351, after 0.
- `ziegler-nichols-cubic`: "0.075 × 64 × 1.81 = 8.71" (8.69). $P_u$ and $\omega_u$ now have four figures. Before 2 of 7, after 0.

**Also fixed**
- `throttle-detunes` said the test rocket's gains "were designed" for ζ = 0.6 to 0.9; the lesson's own design for it is 0.7. The prompt now opens with "Suppose".
- The integral as an accountant pushed "until the account balances at zero". It is the error that ends at zero; the running total ends at whatever holds the plant there, which is the point of the term. Now "until there's no error left to add".

**Left:** nothing.

## lab-pid-tuning

**Consistency findings:** none names this lesson. The rocket's numbers (2,000 kg, 30 kN, 40 % floor, 250 s) agree with AUTHORING §9.

**Last pass's edits checked:** all, by running the figure's own simulator again (`_pid-sim.ts`). Every number the lab quotes came out, and what it says without a number holds too: periods 8.9 and 4.4 s, growth ×2.6 a cycle with the lag and 3–4 % without it, sag to 5.1 m, throttle pinned 1.86 s, on its floor from 2.96 s to 5.98 s (peak at 5.38 s), overshoot 57.7 % and 22.3 %, throttle at a limit 90, 5 and 80 % of the time in the noise step, 2.6 % and 4.7 s for the placed poles, the broom falling between $K_i$ = 20 and 25. None needed repair.

**Printed arithmetic**
- `broom-time-to-double`: "0.693/4.43 = 0.157" (0.156). Now "0.6931/4.429 ≈ 0.157". Before 4 of 17, after 0.
- `broom-integral-limit`: "6 × (14 − 9.807)/0.8 = 31.5" (31.4475; the code's $g$ is 9.80665). Now ≈. Before 33 of 3,159, after 0.
- Example in "Gains by design": "0.75/0.661 = 1.134" (1.135). Now "0.75/0.6614 = 1.134", and ≈ where the exponent is rounded.

**Also fixed**
- A minute of hovering "would cost it a quarter of its mass". The engine burns less as the rocket gets lighter, so it is 21 %, $1 - e^{-60/250}$. Now "more than a fifth".

**Left:** nothing.

## frequency-domain

**Consistency findings:** none names this lesson for a change. D1 (the loop's rate) lists 100 Hz as the course's figure for the test rocket's attitude loop. This lesson's opening said the flight computer runs "only once every few milliseconds"; it now says "only a hundred times a second". The figure's defaults (9, 4.2, 60 ms) are the lesson's, which the vehicles report had not checked.

**Last pass's edits checked:** all four stand (65.2° "before rounding", the plain radians in `delay-for-45-margin`, the hint of `integrator-delay-gm`, the prompt of `gain-both-ways`).

**Items finished**
- Alt text and `<title>` of `frequency-domain-margins.svg`: "omega_c" and "omega_180" are now in words.

**Printed arithmetic**
- `pd-loop-phase-margin`: "arctan(3 × 3.24/4) = 67.7°" (67.6°). $\omega_c$ to four figures. Before 26 of 286, after 0.
- `delay-phase-lag`: "1.05 rad = 59.9°" (60.2°). The radians now print as they are, "1.045 rad". Before 36 of 551, after 0.
- `delay-for-45-margin`: "(67.7 − 45) × π/180 = 0.395" (0.396), "0.715/7.52 s = 95.0 ms" (95.1). The prompt gives $\omega_c$ and the margin to four figures, and the solution works in one line from those: "(67.65 − 45) × π/180/3.244 ≈ 0.122 s = 122 ms". Before 99 and 70 of 196, after 0 (≈ holds in all). New display value `Ts`. The scanner still lists the s → ms step.
- `integrator-delay-gm`: "20 log₁₀ 19.6 = 25.9" (25.8). $\omega_{180}$ to five figures, the gain margin to four, ≈ for the decibels. Before 19 of 162, after 0.
- Prose: "0.35/4.63 ≈ 75 ms" → "≈ 0.076 s, or 76 ms" (76.0 unrounded).
- Prose: $\phi_{\max}$ = 57° "comes to about 12" (it gives 11.4). One radian is 57.3°, which gives 11.6; the text now prints 57.3°.

**Also fixed**
- `pd-loop-phase-margin`: the hint and the solution used $a$ and $b$ without saying what they are.

**Left:** nothing.

## state-feedback

**Consistency findings applied**
- N9 (the measurement is $z$): the five replacements of the finding, and the same letter in `rate-gyro-only`, which the finding did not list ("so $z = \dot\theta$ and $H = [0\ \ 1]$"). No measurement $y$ is left in the lesson.

**Last pass's edits checked:** the one edit (the hint of `controllability-det` now says what $q$, $r$, $b_1$, $b_2$ are) stands.

**Items finished**
- Alt text and `<title>` of `state-feedback-loop.svg` ("mu_c", "mu_alpha", "K_omega", "K_theta") and `state-feedback-two-brooms.svg` ("theta_1", "theta_2") are now in words.
- `point-of-no-return`: "one reason a vehicle's control authority is budgeted, as in thrust vector control". That lesson budgets nothing: it treats authority as a limit. Now "The boundary is the vehicle's control authority, and we'll meet it again in thrust vector control", which is that lesson's definition, $\delta_{\max}\mu_c/\mu_\alpha$.

**Printed arithmetic:** nothing false. What the scanner lists for `controllability-det` (up to 298 of its 540 variants) is the rows of its matrices read as sums; I read eight variants, with negative and zero entries, and all are right. Prose and the worked example are right.

**Also fixed**
- `point-of-no-return` gave "the test rocket" a gimbal limit of ±6° or ±10° in two variants out of three (it is ±8°, and the lesson says so just above). The prompt now begins "A rocket much like the test rocket". No parameter changed.
- Recap: the observer was "a model corrected by the measurement error", which in the next lessons means the sensor's own error. Now "corrected by the gap between the sensors' readings and its own predictions".

**Left:** nothing.

## glossary-ctrl-1.yaml

- N9: observability's "with measurements $y = H\mathbf{x}$" → "$z = H\mathbf{x}$", and the same letter in state-observer's equation, which the finding did not list.
- `setpoint`: the alias "command" is gone (left by both readers). Two entries of the same file, and the lessons, call the controller's output $u$ the command. Nothing links to the alias.
- Last pass's two edits (marginal stability, $\tau_i$ and $\tau_d$ in the PID entry) stand.
- All 42 entries read against the lessons; no other disagreement found.

`bun run check --part control`: 0 errors, 0 warnings.
