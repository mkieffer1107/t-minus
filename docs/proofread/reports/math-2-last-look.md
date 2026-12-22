# math-2: the last look

Finished on 21 December 2026: all seven lessons and both glossaries are read, fixed and checked.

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

## optimization

Read: all ten pages, both drawings, one variant of every problem worked out first. Recomputed: the best tank (h = 2r, its second derivative, 2/r from both components and again from A = 6πr²), the example (2, −1, −3; eigenvalues 3 and 1), the thrusters (λ = 2, cost 5 and 5.202), the sign of λ for an active inequality, the limits 1/λ and 2/λ, the best fixed step and ρ, 99/101, the step counts 14, 31, 87 and 346; every plotted point of both drawings (tangent at (1, 2), ∇f twice ∇g as λ = 2 says, ellipses 1 : √10, each step 9/11 of the last).

Changed:

- Opening. "In each there's a quantity we want to make small, some design variables we're free to choose, and some conditions the design has to meet" → "and usually some conditions". One of the three examples, the line fit, has none, and the recap says "usually" too.
- "Minimum, maximum or saddle". In the mountain pass "the ground rises ahead of you and behind you and falls away to either side" → "rises on either side of you and falls away ahead and behind". It was the wrong way around for anyone who goes through the pass.
- Gradient descent. "Each iteration then reduces the error by the factor ρ" → "multiplies the error by ρ", the verb used for the same thing a few lines above. With ρ = 0.98 and "each step removes only 2% of the error" right after it, "reduces by" had to be read twice.
- `condition-steps`, prompt. "Gradient descent with the best fixed step reduces the error by ρ per iteration. How many iterations does it take to reduce the error by a factor of 1,000?" used "reduce by" in two opposite senses in two sentences. Now "With the best fixed step, each iteration of gradient descent multiplies the error by ρ. How many …", as its solution says. Answer unchanged.
- Note on the landing problem. The propellant problem "is, in its natural form, convex in every respect except one" → "is, in its natural form, almost a convex problem. The main thing that spoils it is the engine." The convex-landing lesson has a second trouble, the changing mass in T/m, which it cures with z = ln m, so "every respect except one" was not true.
- Drawing `optimization-lagrange-tangent.svg`. In the labels ∇f and ∇g the letter was printed on top of the ∇. Now a small gap inside each; looked at with `svg-shot.ts`.

Phone: all sixteen pages and both drawings looked at in the new pictures. Nothing is cut off or too small. The site sets the thrusters' formula (λ, then u₁ and u₂) on two lines by itself and shrinks the chain for ρ a little; I split nothing by hand.

Its six glossary entries (cost-function, constraint, gradient, lagrange-multiplier, gradient-descent, convex-function) are in `glossary-math-2.yaml`, which belongs to math-1. Read: they are right and agree with the lesson. Nothing to change.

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

The problems named here were sampled three times each and passed `arith.ts`.

**Seen since, as they come out on the page.** I set the split formulas of the six lessons with KaTeX and the site's own styles, at desktop width, and looked at them. All the numbers and signs are right and the sentences around them still fit. One fault: where two rows both hold tall fractions, the denominator of one stood on the numerator of the next (in `rk4-one-step`, "6" directly on "−37.75"). A gap of 8 to 12 points now parts those rows, nothing else changed:

- numerical-integration: the solution of `rk4-one-step`.
- laplace-transform: the three rows of 1/(s² + 2s + 5), and two formulas in the solution of `step-response-overdamped`.
- fourier: the two coefficient integrals, the transform of the pulse, the scaling rule.
- nonlinear-linearization: the Jacobians, the characteristic equation.

After it `bun run check --lesson` gives 0 errors and 0 warnings for all four, and the two problems pass `arith.ts` again.

**On a phone.** There are phone pictures of optimization only. For the other six lessons I repeated in a page of my own what `Tex.tsx` does, at the phone's column width (358 px), with one variant of every problem. No displayed formula scrolls sideways anymore: the widest are set at 0.8 of full size. That includes the ones I had left on one line in numerical-integration, fourier and laplace-transform.

## Not mine

**`src/app/content/formula.ts`**: an arrow with only a thin space around it (`\;\Rightarrow\;`) doesn't start a new line, so on a phone four formulas break in the wrong place. In modulation the reader gets "= 6.915 ⇒ 10 log₁₀(6.915)" and under it "= 8.40 dB", which reads as if E_b/N₀ were 8.40 dB. The others are in feedback (τẏ + y = …), frequency-domain (ω⁴ − 17.64ω² − 81 = 0) and falcon9-case-study (R = …). In `cut`, old text:

```ts
    if (GAPS.has(t)) {
      statements.push(now);
      now = [{ rel: "", tex: "" }];
```

new text:

```ts
    if (GAPS.has(t) || ARROWS.has(t)) {
      statements.push(now);
      if (ARROWS.has(t)) statements.push([{ rel: "", tex: t }]); // opens the line of the next statement: see join
      now = [{ rel: "", tex: "" }];
```

Tried on a copy: every way of setting every displayed formula in the lessons still typesets without an error, and these four come out as one statement to a line, the arrow in front.

The doubled words I had noted in electric-propulsion, angular-velocity-kinematics, link-budget and lab-gps-solver ("ratio ratio", "equation equation", "method method") have been fixed by their own readers in the meantime. Still open:

- `src/widgets/math/integrator-orbit-drift.tsx`: at the default settings Euler's spiral runs through both grey notes in the corners of the orbit view ("dashed: true orbit · ring: true final position" and "dots: where each method ends up"). Move them out of the drawing or give them a halo.
- `src/widgets/math/noise-averaging.tsx`: the label "true value" lies among the dots at the right-hand end and can hardly be read. Same cure.
- `src/widgets/math/pendulum-linearization.tsx` (small): −c/2 = −0.075 is shown as −0.07. Line 49: `${fx(-c / 2)} ±` → `${fx(-c / 2, 3)} ±`.

To decide: the course spells a flat round thing "disc" in thirteen lesson and glossary files (among them `14-optimization.md` line 34) and "disk" in six (turbopumps-feed, beams-bending, pressure-vessels, radiation-space, digital-control, convex-landing). American spelling usually has "disk". I left mine as it is, since one lesson alone doesn't settle it.
