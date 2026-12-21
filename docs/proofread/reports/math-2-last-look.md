# math-2: the last look

## Where I stopped

Paused on 21 December 2026 at 18:10, as asked.

- **Read to the end, fixed and checked:** numerical-integration, lab-code-integrators, laplace-transform, fourier, nonlinear-linearization, probability-noise, and both glossaries.
- **Not read:** optimization (`content/02-math/14-optimization.md`), from its first section on: no page, no drawing, no problem, no phone page. I haven't edited it or its drawings.
- **Next:** read `<pages>/optimization/page-01.png` to `page-10.png` with its two larger pictures (`01-optimization-lagrange-tangent.png`, `02-optimization-zigzag.png`), then the phone pages, then `bun scripts/content.ts sample optimization --n 1`. Two formulas there are already known to run off the phone and want `\begin{aligned}` with one statement per line: `14-optimization.md` line 186 (λ, then u₁ and u₂) and, in the solution of `thruster-split`, line 211.
- **Not yet seen as a page:** the formulas I put on two or three lines (listed under "Formulas that ran off the page"). They were measured and pass the check, but the page pictures are older than the edits. Photograph the six lessons again and glance at them.

Read as finished pages (desktop, then phone), every step and number worked again, then one variant of every problem. Batch: numerical-integration, lab-code-integrators, laplace-transform, fourier, nonlinear-linearization, probability-noise, optimization; glossary-math-a.yaml, glossary-math-b.yaml.

## numerical-integration

Read: all. Recomputed: the 10 s and 60 s orbits (926 km, 1.7 cm, 1.7 m per orbit, 171 m in a hundred), the error table, the stability table, both drawings (every plotted point), the RK4 derivation, the worked example, and the figure at 12, 60 and 200 steps per orbit.

Changed:

- RK4 section. "The classical fourth-order `[[runge-kutta]]` method, which everyone calls RK4" came out on the page as "Runge–Kutta method method". Now `[[runge-kutta]]` without the extra word.
- "What is used where". "Vehicle dynamics, control loops and the labs in this course: fixed-step RK4" → "Vehicle dynamics and control loops: fixed-step RK4". Only the ascent lab steps with RK4: the PID and hopper labs use a semi-implicit Euler step (`_pid-sim.ts`, `_hopper-sim.ts`), the landing lab exact constant-acceleration steps, and the orbit sandbox flies on Kepler's equation unless told otherwise.
- The sentence after it promised "You'll use all of this directly in the ascent simulator, where the step size decides whether the simulated rocket reaches orbit". The ascent lab has no step-size control and never mentions its integrator. Now it points at the orbit sandbox, where the reader does switch between RK4 and Euler and watches the orbit grow.
- Think block. "A fourth-order method costs four evaluations of f per step" → "A typical fourth-order method…". As a general statement it's false (Adams–Bashforth takes one).

Left: in the figure (`integrator-orbit-drift`, not mine) Euler's spiral runs through both grey notes in the corners of the orbit view at the default settings.

## lab-code-integrators

Read: all, with every starter, solution and check. Ran the orbit script: +926, +790 and +331 km for Euler's three orbits, −0.22 mm for RK4 at 10 s, −1.71 m per orbit at 60 s.

Changed:

- Recap. "which is why every simulator in the course can swap Euler for RK4 in one line" → "so you can swap Euler for RK4 by changing one argument". Several of the course's simulators can't (see above).
- Three docstrings in the starters (`axpy`, `rk4_step`, `decay_error`) had a line one to three characters wider than the editor at desktop width ("Leave x unchang"). Rewrapped, wording unchanged.

## laplace-transform

Read: all. Every transform, both partial-fraction examples, the door closer (same answer as in the state-space lesson), the poles and the chain of boxes worked again; both drawings right.

Changed:

- Partial fractions. `so that each factor has the form "$s$ plus a constant" as in the table` → `so that each factor is $s$ plus a constant, as in the table`. On the desktop page the opening quotation mark was left alone at the end of a line, with the s on the next one.

## fourier

Read: all. Recomputed: the series and its coefficients, 1.27, 81%, the 1.188 in the figure, the 9% overshoot (8.9 to 9.4% of the jump from 3 terms up), the seven sample points of the aliasing drawing, the transform of the pulse.

Changed:

- Key box. "Harmonic k has amplitude 4A/(πk)" → "Each odd harmonic k has amplitude 4A/(πk)": the even ones have none, as the lines above the box have just shown.
- Last section. "This matters when you design one. You might want a filter with a low cutoff" → "This matters when you design a filter. You might want one with a low cutoff". The sentence before ends on "spectra", so "one" had nothing to stand for.

## nonlinear-linearization

Read: all. Recomputed: the terminal speeds, 55.4 m/s and its 200 km/h, the 2.8 s, the quarter meter per second after 8.5 s, the tangent drawing, the Jacobians and eigenvalues with and without damping, 0.32 s and 0.735 s, the 0.5% and 4.6% errors of the small-angle rule, the 1.7% longer period.

Changed:

- The skydiver's three results stood on one line, and on the desktop page the last one, τ = 2.8 s, was cut off. Now three lines, same numbers.
- "then 2.8 s later the gap": the number and its unit were parted by a line end. Now one formula.
- Drawing `nonlinear-linearization-broom.svg`. "gravity's arm tips it over / the inertial force's arm tips it back" → "gravity tips it over, the inertial force tips it back". An arm doesn't tip anything; the force does.

Left: in the tangent drawing the label f = g − kv² stands close under the axis label. It can be read.

## probability-noise

Read: all. Recomputed: 0.14 of the peak, 1 reading in 740 and once in 7 seconds, 14 and 27 arcseconds, the Δv example (22.46 m/s), the three-point fit (1.02, 2.05, residuals, both drawings of them), the slope's error, the fused variance, and every problem.

Changed:

- Worked example. The one-line result for the Δv error ran off the desktop page after "3,413 × 0.00658": the answer, 22 m/s, wasn't visible. Now three lines, same numbers.
- Three more formulas that ran off the phone (see below).

Left: on the phone a few plain-text numbers part from their units at a line end (50 m, 106 kPa, 100 kg). That depends on the width of the screen.

## glossaries

Read: both, every entry.

Changed, all in `glossary-math-b.yaml`, all the doubled "Runge–Kutta method method":

- euler-method: "a `[[runge-kutta]]` or a `[[symplectic-integrator]]` is used".
- order-of-accuracy: "fourth-order `[[runge-kutta|Runge–Kutta]]` on a long orbit simulation".
- symplectic-integrator: "that of `[[runge-kutta|RK4]]` slowly accumulates".

`glossary-math-a.yaml`: nothing to change.

## Formulas that ran off the page

Displayed formulas wider than their column on the phone, where the hidden part was the result or a second statement. Put on two or three lines with `aligned` (four were only shortened), no number or symbol changed:

- numerical-integration: the growth factor |1 + jωΔt| > 1 (dropped "for every Δt > 0", which the next sentence says), and the solutions of `euler-oscillator-growth` and `rk4-one-step`.
- lab-code-integrators: the error at Δt and at Δt/2.
- laplace-transform: ten in the text, and the solutions of `derivative-rule`, `sensor-step-value`, `step-response-overdamped`, `transfer-function-from-ode`.
- fourier: the two coefficient integrals, the transform of the pulse ("There are two steps in that line" → "in that"), the scaling rule.
- nonlinear-linearization: the linearized skydiver, the Jacobians, the characteristic equation, the solution of `bistable`.
- probability-noise: the root-sum-square, the variances of a sum and a difference, the two least-squares conditions.

Left, because each is a single formula and scrolls sideways: numerical-integration 393, 404, 446; fourier 36, 42, 89 and the problems `power-fraction` and `alias`; laplace-transform `pole-oscillation-frequency`.

The problems named here were sampled three times each and passed `arith.ts`.

## Not mine

The doubled words I had noted in electric-propulsion, angular-velocity-kinematics, link-budget and lab-gps-solver ("ratio ratio", "equation equation", "method method") have been fixed by their own readers in the meantime. Still open:

- `src/widgets/math/integrator-orbit-drift.tsx`: at the default settings Euler's spiral runs through both grey notes in the corners of the orbit view ("dashed: true orbit · ring: true final position" and "dots: where each method ends up"). Move them out of the drawing or give them a halo.
- `src/widgets/math/noise-averaging.tsx`: the label "true value" lies among the dots at the right-hand end and can hardly be read. Same cure.
- `src/widgets/math/pendulum-linearization.tsx` (small): −c/2 = −0.075 is shown as −0.07.
