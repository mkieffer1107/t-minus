# control-2: finishing pass

Files: content/09-control/08-lqr.md, 09-digital-control.md, 10-estimation-filters.md, 11-kalman-filter.md, 12-tvc-control.md, 13-lab-tvc-hopper.md, glossary-ctrl-2.yaml and the drawings those lessons show. Written lesson by lesson, in course order. "n/m false" counts the variants of a problem in which a printed step is false for the numbers printed in it, from `tools/arith.ts --approx`, before and after.

## lqr

Finished. `bun run check --lesson lqr`: 0 errors, 0 warnings.

- Consistency: "max-q" is now "Max-Q" (twice in "Gain scheduling", and three labels and the title of `lqr-gain-schedule.svg`). Finding N16 ($Q$ and $R$ reused in the Kalman lesson) is settled there, not here.
- Last pass's edits: all read in place; the two moved problems (`place-pole-with-weights`, `expensive-control`) sit in the section that derives what they need, and nothing points to their old places. Nothing to repair.
- Arithmetic:
  - `scalar-lqr-gain`: printed "(0.5 + 10.01)/2 = 5.256" (from the shown numbers 5.255). Now the square root and the gain are joined by ≈ and the gain has three figures, "≈ 5.26". 935 of 4,560 false before, 0 after.
  - `riccati-scalar`: "10/5² × (3 + 17.58) = 8.231" (8.232). Same repair, "≈ 8.23". 3,157 of 15,000 before, 0 after.
  - `schedule-integrator`: "2.25/10.4 = 0.217" and "10.4 × 0.5 = 5.18", because $b$ late in the burn was printed to three figures. $b$ and the pole are now printed exactly (at most four figures: 10.35, 2.25). 463 of 1,728 before, 0 after. No parameter changed.
- Other fixes:
  - "Now read the pole back. It depends only on $q/r$" (it also depends on $a$ and $b$) → "The weights come into it only as the ratio $q/r$".
  - "The push $u$ costs $(qx^2 + ru^2)\,dt$" (the first term is the error's cost, not the push's) → "Now take a short interval $dt$ and push with some $u$. The interval costs us $(qx^2 + ru^2)\,dt$."
  - Caption of the cost figure: "the effort cost rises" (the drawing shows it dip first, as the text says it must, with its lowest point at $2a/b$) → "rises (after a dip close to $a/b$)"; "the shaded areas are what the two terms of the cost add up" (the cost adds up squares) → "the two terms of the cost add up the squares of the shaded error and push".
  - `place-pole-with-weights` solution used $\lambda$ without saying what it is; it now opens "Write the target as $s = -\lambda$, so $\lambda = …\,\text{s}^{-1}$."
- Checked and right: the design on the test rocket, rerun with the project's solver: $K = [4.482, 1.045, 0.154]$, two-state loop 6.39 rad/s and 0.82, three-state 6.34 and 0.77; expensive control ($\theta_{\max}$ 20°, $\delta_{\max}$ 1°) leaves the rigid poles at −1.90 and −2.12. $\tau_a = 1/(2\pi \times 10\,\text{Hz}) = 16\,\text{ms}$ carries its unit, so the scanner's "scaled" there is a false alarm.
- Left: nothing.

## digital-control

Finished. `bun run check --lesson digital-control`: 0 errors, 0 warnings.

- Consistency: notation-within N6 applied: a time delay is $T_d$ (text, display, and hint and solution of `zoh-phase-loss`), so $\tau$ is only a time constant. Vehicles 15: the 100 Hz here stands; the clause goes into the lab.
- Last pass's edits: `pid-code-review` is in "PID as flight code", where both fixes are taught; "a fact from a later section" is right. Nothing to repair.
- Arithmetic:
  - `rate-from-phase-budget`: "0.122/(1.5 × 4) = 0.0204" (0.0203), and the rate printed as "1/T" did not follow from the printed $T$. Now the budget has four figures, the rate is worked from it ("(1.5 × 4)/0.1222"), and both end in ≈. 122 of 242 false before, 0 after. Its last line printed "That's about 110 Hz" under "115 Hz", and "4/2π Hz" without a value; now "The crossover is at only $4/(2\pi) = 0.64\,\text{Hz}$, and 10 to 20 times that is less than this rate, so …" (true for every draw: 20 times the crossover is at most 0.56 of the rate). New display-only `fc`.
  - `zoh-phase-loss`: "0.113 rad = 6.45°" (6.47). The sample period and the lag are exact in every draw and are now printed so (0.025 s, 0.1125 rad). 4 of 108 before, 0 after.
  - `pid-one-step`, `tustin-coefficients`, `s-to-z`: exact values printed with invented zeros (0.0200 s, 3.050, −2.250, 5.00 ms) are printed plainly. `pid-one-step` keeps about 2 in 1,000 variants off by one in the last figure (rounding ties; no fix needed by the ruling). `tustin-coefficients` still shows as "scaled" because of "1/200 s = 5 ms", which carries its units.
- Other fixes:
  - $\lambda$ was the discrete multiplier ($x_{k+1} = \lambda x_k$, $\lambda = e^{sT}$, as in the glossary) and, ten lines on, the decay rate of a plant whose discrete pole is something else. The think block's plant is now $\dot x = -c\,x$, $c > 0$, with pole $1 - cT$ and limit $T < 2/c$.
  - Bandwidth rule on the test rocket: "at least 15 to 30 Hz" (10 to 20 times 1.4 Hz is 14 to 29) → "about 15 to 30 Hz".
  - Recap: "Real flight loops run at hundreds of hertz" (the lesson says this of small vehicles; gnc-architecture gives the Saturn V's 25 a second) → "Attitude loops on small vehicles run at hundreds of hertz."
- Checked and right: recomputed the sampled loop exactly: largest $|z|$ 0.793 at 20 Hz, stability lost at 4.12 Hz (hold only) and 12.37 Hz (one sample late), crossover 9.05 rad/s, phase margin 62.2°; both drawings.
- Left: nothing.

## estimation-filters

Finished. `bun run check --lesson estimation-filters`: 0 errors, 0 warnings.

- Consistency: nothing to change here (it is one of the places N9 and N16 call right).
- Last pass's edits (four): all right, none repaired.
- Arithmetic:
  - `kalman-one-step`: "(1 − 0.474) × 0.900 = 0.474" (0.473), and similar in the line for $\hat x$. About 3,900 of 12,433 sampled variants had a false line; 0 after. Predicted values are now printed exactly, the gain to four figures, the results after ≈ to three decimals. In about 1 variant in 200 the measurement was printed as "2.22 × 10⁻¹⁶" (rounding noise of the computer, for a reading of zero): the display value `z` is now `round(xm + dz, 2)`, which changes no number, since every draw is a multiple of 0.1.
  - `comp-bias-error`: "0.98 × 0.00250/(1 − 0.98) × 0.2 = 0.122 × 0.2 = 0.0245" (0.0244). The sample period and the time constant are exact and are printed so (0.1225 s). 58 and 52 of 464 before, 0 after.
  - `steady-gain`: "0.105/(0.105 + 1) = 0.0951" (0.0950). $P^-$ now has four figures and both lines ≈. 226 of 1,000 before, 0 after.
- Other fixes: `comp-bias-error` ended "The error is the bias times the filter's time constant", while its own line used $\beta T/(1-\beta)$ (5% less at $\beta = 0.95$) → "is, very nearly, the bias times the filter's time constant, $T/(1-\beta)$". "the other way round", "go round and round" → "around".
- Checked and right: the three steps of the example table, the settled gain 0.146, both drawings ($K = 0.64$, $\sigma = 1.2$; axis marks at the right places), and the tracker figure against the text.
- Left: nothing.

## kalman-filter

Finished. `bun run check --lesson kalman-filter`: 0 errors, 0 warnings.

- Consistency:
  - Vehicles 18: "a version of it was navigating Apollo to the Moon" → "was riding to the Moon in Apollo's onboard computer" (the tracking was mainly from the ground).
  - N16: one parenthesis where $Q$ and $R$ are chosen says these are not LQR's weights. N9 and the measurement function $c$ need nothing more here.
- Last pass's edits: the function $c$, the Jacobian row $[\partial p/\partial h\ \ 0]$, "a later section", `propagate-covariance`, `baro-jacobian`, `overconfident-filter`: all right, none repaired.
- Arithmetic:
  - `velocity-correction`: "0.242 × (1.2) = 0.291" (0.290). $S$ is printed exactly, the gain to four figures, the result after ≈. About 3,950 of 12,774 before, 0 after.
  - Worked example: "$P_{hh} = (1 - 0.688)(2.210) = 0.688$" (0.690). Now $1 - K_h$ is worked as $R/S = 1/3.210 = 0.3115$, and $0.3115 \times 2.210 = 0.688$.
  - `accel-drift`, `propagate-covariance`: exact values lose their added zeros (40.0 m, 2.00 m/s, 2.210 m²).
- Other fixes:
  - `accel-drift` ended "which is enough to fire an apogee charge at the wrong moment" for every variant, also for a velocity error of 0.05 m/s (5 milliseconds) → "so the moment it seems to pass through zero, when the parachute charge fires, is wrong as well".
  - "The cloud's width is the altitude variance" (a width is a standard deviation) → "shows".
  - `propagate-covariance`: the covariance now carries its unit. Recap: "$G\mathbf{u}$", a letter the lesson uses only for the general EKF → "$G\,a$".
- Checked and right: the whole worked cycle, recomputed; both drawings (the ellipses are to scale for a velocity error of one unit and $R = 0.5$).
- Left: nothing.

## tvc-control

Finished. `bun run check --lesson tvc-control`: 0 errors, 0 warnings.

- Consistency:
  - Vehicles 16: the 2 Hz bending mode stays, with the clause the report asks for, set as a sentence of its own after "2.5 rad/s, is the ceiling that wins" (inside the sentence it separated "2 Hz" from "a fifth of that"): "The 2 Hz is an assumption like the rest. The uniform tube of vibrations and modes gives under 1 Hz at this point in the flight, and real vehicles of this size sit at one to a few hertz; a lower mode would squeeze the window further."
  - "max-q" → "Max-Q" (solution of `control-authority`, table header).
  - Vehicles 29 (inertia 11,000 → 7,500 kg·m²): left; the text says it is assumed.
- Last pass's edits: `why-a-window` is in "The bandwidth window", where the floor and the ceiling are derived; "slosh near 0.6 Hz (4 rad/s)" is right (4/2π = 0.64, and vibrations-modes has 0.59). None repaired.
- Arithmetic (all 0 after):
  - `notch-phase-cost`: every step could be off: "3.5/9.42 = 0.371" (0.3715 → 0.372), "0.130 − 0.00653 = 0.123 rad = 7.07°" (7.05°). Up to 165 of 325 variants per line. The two phases are now given in degrees, to two decimals, from a four-decimal $r$, and subtracted. New display-only `phzd`, `phpd`. Checked by a separate script in all 325 variants.
  - `window-ceiling`: "0.5/0.0631 = 7.93" (7.92): 372 of 1,560. Times have four figures, ≈ before the result.
  - `schedule-tvc-gains`: "√(10 × 2.67 − 0) = 5.16" (5.17): 1,145 of 6,237. Gains have four figures.
  - `control-authority`: "8 × 8.57/7 = 9.80°" (9.79°): 938 of 7,722. $\mu_c$ has four figures, and the 8 its degree sign.
  - `engine-out-trim`: "0.0133 rad = 0.764°" (0.762°): 181 of 567. `time-to-double`: "ln 2/0.775 = 0.895" (0.894): 21 of 60.
  - `pd-gains`: exact gains without added zeros (4, 0.72 s).
- Other fixes:
  - **Drawing `tvc-control-loop.svg`: the two moments were drawn turning the same way (both clockwise)**, while the caption says one turns the nose away and the other turns it back. The engine's arrow is reversed.
  - "The loop has to react several times faster than the rocket diverges", straight after the floor $2\sqrt{\mu_\alpha}$, which is twice → "at least about twice as fast as" (text and solution of `why-a-window`).
- Checked and right: the lesson's loop run through the figure's own model (crossover 8.97 rad/s, phase margin 46.2°, gain margins 18.2 and 20.0 dB; with $\mu_\alpha = 12$: 45.3°, 18.2 and 10.5 dB, gimbal at its stop, and the rocket falls); the table for the large vehicle; the bending and slosh drawing (nodes at 0.224 and 0.776 of the length).
- Left: nothing.

## lab-tvc-hopper

Finished. `bun run check --lesson lab-tvc-hopper`: 0 errors, 0 warnings.

- Consistency:
  - Vehicles 15: where the 20 ms delay first appears, the text now says why: "(the simulator runs its controller 50 times a second, half the rate of the flight computer in digital control, so its delay comes in whole 20 ms steps)".
  - N10: the drag coefficient is $C_D$ (display, text, `wind-offset` prompt).
  - Tilt limits: after "Clipped to 4 m, it asks for about 6°" the lab now says the 15° is this controller's own choice, and that in the landing lab the same rocket may point its thrust up to 30° from the vertical. The landing criteria also name the figure's own limits (within 5° at touchdown, never past 30° on the way).
- Last pass's edits: all read in place, all right, none repaired.
- Arithmetic (all 0 after):
  - `gimbal-for-tilt-command`: "0.571 × 4° = 2.29°" (2.28°). The gain has four figures, ≈ before the result. 54 of 235 before.
  - `wind-offset`: "0.0376/0.25 = 0.151" (0.150). The offset is now worked from the force, "117.6/(1700 × 0.35) ≈ 0.198 m". 184 of 486 before.
  - `time-to-double-aero`: "0.693/1.22 = 0.566" (0.568) → "0.6931/1.225 ≈ 0.566". 6 of 12 before.
  - `muc-for-h1`: exact values lose their added zeros (7 s⁻², not 7.00).
- Other fixes:
  - **A result the figure doesn't give.** The Monte-Carlo step ended "If you then raise the delay and run it again, the rate falls." Run with the figure's own code, seed and 256 flights, the reference gains stay at 88.7% from 20 to 200 ms, and a stiffer position loop loses a point at most. With LQR at a tolerable error of 0.7 m the rate does fall, late: 98.0% to 120 ms, 97.7% at 140, 92.2% at 160, 35.2% at 200. The text now names that design and those numbers.
  - "most of the failures touch down a meter or two downwind" (all 29 do, by 1.50 to 2.15 m; the limit is 1.5 m) → "the failures touch down 1.5 to 2 m downwind, just outside the limit".
  - The table of random draws lacked the initial pitch rate (σ = 3°/s), the sizes of the IMU noise (0.3° and 1°/s) and the gust's random moment; added from the simulator.
  - `time-to-double-aero`: "has to be several times faster than this, which is the minimum-bandwidth rule" → the rule as tvc-control derives it, a crossover of at least about $2\sqrt{\mu_\alpha}$.
  - `wind-offset`: "the landing pad is only 3 m wide" (the figure draws a 4 m pad; the criterion is ±1.5 m) → "a good landing has to end within 1.5 m of the center of the pad".
  - `explain-time-scale`: "a ratio of 4 to 10" → "5 to 10", as gnc-architecture and the glossary have it.
  - "loses only about 60° to the same delay" (52° from the delay alone, 62° with actuator and hold) → "to the same delay and lags".
- Checked and right against `_hopper-sim.ts`, by flying it: the peaks of the under-tuned loop, the hover held and the drift without the mass model (12.04 m at 60 s), the hop at frequency ratios down to 3.6 and its failure at 3.1, the 1.56 factor of the steady offset, the stiff loop flying at 120 ms and lost at 140, the LQR gains and the six sign-function inversions; the cascade drawing.
- Left: nothing.

## glossary-ctrl-2.yaml

All 33 entries read against the edited lessons; nothing changed. `bun run check --part control`: 0 errors, 0 warnings. The Kalman filter as "first flown in the Apollo guidance computer" stands, since that is where the filter ran.

## Drawings and alt texts

All eleven drawings rendered and looked at; two changed (`lqr-gain-schedule.svg`, `tvc-control-loop.svg`), all eleven parse. No alt text or drawing title in the batch has a raw subscript.

## Totals

- Lessons finished: 6 of 6, and the glossary. Not finished: none.
- Edits of the last pass repaired: 0.
- Problems in which a printed step was false: 18 (lqr 3, digital-control 2, estimation-filters 3, kalman-filter 1 and its worked example, tvc-control 6, lab 3). None shows a false step in the scan now, except `pid-one-step` (about 2 variants in 1,000, one unit in the last figure).
- No `id`, answer, unit, level, tolerance, parameter or `## ` heading was changed.
- Decisions needed: none.
- One change wanted in a file that is not mine, `content/08-attitude/06-rocket-6dof.md` line 348, so that it gives the same floor as tvc-control derives ($2\sqrt{\mu_\alpha}$):
  - old: "so its bandwidth must be several times $\sqrt{\mu_\alpha}$."
  - new: "so its bandwidth must be at least about twice $\sqrt{\mu_\alpha}$."
