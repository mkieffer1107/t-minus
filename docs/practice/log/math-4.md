# math-4

Lessons 12, 13 and 14 of Math. All three pass the content check with 0 errors and 0 warnings, 0 voice flags, and every new problem's printed arithmetic is clean. Every new numeric and formula problem was solved again from its prompt in a spec file, some by brute force (the torque split, the saddle, the foam, the step size).

## nonlinear-linearization (45 → 100 minutes)

**Stops**
1. The speed at which $g - kv^2$ is zero. (Was a plain think; the question about the sign on either side is still in it.)
2. $\dot\delta$ to first order for the falling body, by multiplying out. The tangent-line argument follows it as the way that works for any function.
3. The positive eigenvalue of the upright pendulum.
4. $\ddot\varphi$ of the broom, linear in the tilt and the hand's acceleration.
5. Ordinary think: is a pendulum's real period at 30° longer or shorter, and could a linear model be mended to get it right?

The existing think about long and short brooms is unchanged.

**Practice**
1. `settle-the-level`, half-done: how long a water tank's level takes to recover.
2. `small-chute-first`, method not named: the smallest first parachute that lets the main open without overloading its fittings. The density at height isn't needed.
3. `out-of-the-wind`, steps: a Jacobian entry for a capsule under parachutes, the time to lose its sideways speed, and the height at which the wind must have stopped.
4. `bistable` (existing): frequency about a buckled strut's outer equilibrium.
5. `fin-that-rocks`, method not named, diagnosis: from a table of growing swings, the least damping that makes the fin settle. Only the early rows belong to a linear model.
6. `faster-than-gravity`, written: a colleague uses the time constant from rest. The linear model starts at 2g.
7. `past-saving`, method not named, needs state-space: the largest tilt from which a rocket with an 8° gimbal limit can be brought back.

**Exercises:** state-space, first-order-odes, second-order-odes. Took out approximations: the lesson's own text re-teaches the tangent line, and no practice problem sends the reader back for it.

**Not done**
- A solid motor's chamber pressure would have been the best problem here (stable only for $n < 1$, and a crack raises the pressure). `solid-hybrid` derives exactly that, so I left it alone. The intermediate-axis spin was left out for the same reason.
- In `fin-that-rocks` a reader who fits rows 0 to 30 or 40 is often accepted, because in many variants the growth is still nearly exponential there. Using the whole record is always refused.

## probability-noise (40 → 90 minutes)

**Stops**
1. The standard deviation of an average of $N$ readings.
2. The variance of $f(x, y)$ from two slopes and two errors. The general sum follows.
3. The least-squares slope for three readings, solved from the normal equations with letters. The middle reading drops out.
4. The weight that makes the average of two sensors steadiest.

The existing think about the 106 kPa abort line is unchanged.

**Practice**
1. `finish-the-scatter`, half-done: is a load cell's offset more than scatter?
2. `one-bad-point`, method not named, diagnosis: a calibration table with one bad reading, not announced. Asks for the sensitivity to write on the sheet.
3. `which-instrument`, steps: the fractional error of a quotient, its value for a test stand, and which instrument to replace and how good the new one must be.
4. `false-shutdown`, method not named: how many readings in a row over a limit before stopping an engine.
5. `three-firings`, written: "± 3 m/s" from three firings that shared the same calibration errors. It should be about 17.
6. `check-the-data-sheet`, method not named: checking a supplier's noise figure without a steady pressure, by subtracting two records.
7. `is-it-leaking`, needs thermo-gases: a helium bottle cools overnight. Correct for temperature, fit the leak, and say whether it can be signed off with three sigma in hand.

**Objective changed:** "Fit a line by least squares, read its residuals, and say how well the slope is known."

**Exercises:** thermo-gases, approximations (there were none). `linear-algebra` isn't listed: stop 3 uses it, but no practice problem does.

**Unsure of**
- `false-shutdown` counts the expected number of runs ($Mp^n$), which is the usual estimate. Variants are kept away from the edges, so counting only the starts of runs, or using the rounded table, gives the same integer.
- `one-bad-point`: when the bad reading is at 2 kN, somebody who takes only the first and last points gets the right slope without noticing anything. That's 29% of variants.
- `samples-needed` (existing) refuses an answer rounded to three figures when $N$ is over about 1,000. I left it.

## optimization (40 → 90 minutes)

**Stops**
1. The best radius of the tank. (Was a plain think.)
2. Ordinary think: where along the constraint curve can the cost stop falling? The figure comes after it.
3. $df^*$ in terms of $\lambda$ and $dc$.
4. The largest step size for which gradient descent settles.

I left the best fixed step for two curvatures worked out in the text. A second stop in that section would have been too many, and `step-from-the-log` makes the reader use it.

**Practice**
1. `thick-ends`, half-done: the best height of a tank whose ends must be thicker than its wall.
2. `foam-for-the-coast`, steps: the best foam thickness, its value, and what re-doing the foam for a longer coast would save.
3. `solver-says-done`, needs eigenvalues, method not named: a solver stops with zero gradient. Is anything left to save? 44% of variants are true minima, answer 0.
4. `share-the-torque`, method not named, two constraints: three motors share a load with the least heat, and the best one may hit its limit. The limit bites in about half of the variants.
5. `one-millimeter-pipe`, written: an optimizer returns a 1 mm feed line because the problem was set up wrongly. Set it up properly.
6. `pick-the-requirement`: from printed multipliers and offered concessions, which one to ask for and what it saves.
7. `step-from-the-log`: find two curvatures from a log of errors and set a better step.

**Exercises:** eigenvalues, fluids (there were none).

`formulate-landing` is still in the lesson but not in the seven. The pipe tests the same objective and asks for more.

The hydrogen boil-off and foam figures in `foam-for-the-coast` are my own estimate for a tank of about 60 m² (foam of about 40 kg/m³ and 0.02 W/m·K). They're the right size, and they aren't from a source.

## For somebody else

- A `catch` can't contain `pi` (the check says it "is not one of `vars`"), though an `answer` can. I wrote the number out in five catches in `optimization`. If the check is changed, those can go back to `pi`.
- AUTHORING.md §5 doesn't say that a `formula` block takes `vars` only as a list, without ranges. The brief shows ranges.
