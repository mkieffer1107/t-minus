# math-2: editor's report

Files: content/02-math/09-numerical-integration.md, 09b-lab-code-integrators.md, 10-laplace-transform.md,
11-fourier.md, 12-nonlinear-linearization.md, 13-probability-noise.md, 14-optimization.md,
glossary-math-a.yaml, glossary-math-b.yaml. First reader's report: proof/math-2.md.

(Written as I go, one section per file. Line numbers are those of the file before my edits unless marked "now".)

## numerical-integration
Open items:
- `choose-an-integrator` (two prompts, one solution and rubric). Kept as one problem, as BRIEF2 requires. The solution's two run-in labels now say which question each part answers ("**If you were asked about the three simulations.**", "**If you were asked about the colleague's satellite.**", were "The three simulations." / "The colleague's satellite."), and each rubric line now opens with the version it belongs to ("The three simulations: …" ×3, "The colleague's satellite: …" ×1). The satellite line, which only covered "what's happening" and "how you'd confirm it", now also covers the prompt's third ask ("what you'd change": a smaller step or a symplectic or adaptive method), taken from the solution. Rubric lines with a colon are YAML block scalars so they parse. Sampled both variants: each reads right, and nothing in either is presented as part of the other question.
- `euler-versus-rk4-cost` "the test problem in the table": settled by moving the problem (below) into "Error and order", the section that holds the table, and by naming it in the prompt: "For the test problem in the table" -> "For the test problem in the lesson's error table", so it reads right in practice mode, where the table is not on screen. The prompt already restates the equation and both error laws, so it was answerable before and still is.
Problems moved:
- `euler-versus-rk4-cost`: from "One step, two methods" to the end of "Error and order" (after `step-for-accuracy`). Its skill is solving an error law C·Δt^p for the step and counting evaluations, which is "Error and order" (error ∝ Δt^p, the T/Δt step count, the think block on 16× and 256× the work, the error table with exactly this test problem); "One step, two methods" teaches a single RK4 step. Block moved whole; only the prompt wording above changed.
- Every other problem checked and in its teaching section: euler-two-steps, euler-n-steps (Forward Euler); step-for-accuracy (Error and order); stiff-step-count, euler-oscillator-growth (Stability); rk4-one-step (One step, two methods: its worked example is the same computation); choose-an-integrator (Energy drift: the "What is used where" rule).
Other fixes:
- L113 (now L113, solution of `euler-two-steps`, several prompts one solution): "the terminal value $g/k$" -> "the terminal value $9.81/{{k}}\,\text{m/s}$". The second prompt writes the equation with numbers only ($\dot v = 9.81 - 0.4\,v$) and never names $g$ or $k$.
- L102 (first hint of `euler-two-steps`, same reason): "work out the rate $g - kv$" -> "work out the rate $9.81 - {{k}}\,v$".
Checked, nothing to do: no prose points at a non-quick problem; no raw subscript or caret outside math; no signed placeholder unparenthesized (scan of 40 seeds per problem, and `rk4-one-step`'s negative k's are in parentheses).
`bun run check --lesson numerical-integration`: 0 errors, 0 warnings.

## lab-code-integrators
Open items: none from the first reader.
Problems moved:
- `explain-energy-drift`: from after the recap (end of "Measuring the order of accuracy") to the end of "An orbit" (after the paragraph that follows step 6). Both prompts ask where Euler's energy gain and RK4's steady loss on the step-6 orbit come from; "An orbit" is where the lab explains exactly that (the think block before step 6: Euler's factor √(1+ω²Δt²) > 1, RK4's slightly below 1 and the same loss every orbit) and where step 6 prints it. "Measuring the order of accuracy" says nothing about energy. Block moved whole and unchanged.
Left in place:
- `rk4-drift-smaller-step` (after the recap, "Measuring the order of accuracy"). Its data come from step 6 ("An orbit"), but what it tests is scaling an error that goes as a power of the step, (60/Δt)^5, which is what "Measuring the order of accuracy" teaches (error(Δt/2) = CΔt^p/2^p); the Δt^5 law itself is given in the prompt. Not clear which section is right, so per the brief it stays.
- `order-from-two-runs`: in its teaching section ("Measuring the order of accuracy").
Checked, nothing to do: both prompts of `order-from-two-runs` and of `explain-energy-drift` read right under their one solution (both of the first's prompts halve the step; the second's solution and rubric name nothing only one prompt gives); no prose points at a problem (the lab has no quick problems and no such sentence); step titles, check names and hints carry no raw subscripts; no signed placeholders.
`bun run check --lesson lab-code-integrators`: 0 errors, 0 warnings (7 code steps run against their checks).

## laplace-transform
Open items:
- L390, `figures/s-plane-poles.svg` without `alt`: fixed. It is a real defect, not taste: the app inlines a figure's SVG in `<div role="img" aria-label={alt}>` (src/app/content/Blocks.tsx:233), and a `role="img"` element takes its name only from its own label, so without `alt` the drawing has no accessible name at all (its inner `<title>` is hidden by the role). Added an `alt` written from the drawing itself (its `<title>` and every text label: shaded right half-plane, crosses for poles, fast decay / slow decay / constant / runaway on the real axis, decaying / steady / growing oscillation for the three conjugate pairs, and the two reading arrows). The SVG is untouched. (Three other figures in the course lack `alt`, all outside this batch: control/02-transfer-functions:103, control/01-feedback:50, preflight/02-anatomy-of-a-rocket:55.)
- "e^{-1t}" and "1/1 = 1.0 s" in `step-response-overdamped` and `read-the-poles` when a pole sits at -1: left. It is correct mathematics, only unidiomatic; it shows in one variant in three (p1 = 1 of {1, 2, 3}; sg = 1 of {1, 2, 3}); removing it would need a parameter range or a new derived text variable, which the brief allows only for an error.
Problems moved:
- `transfer-function-from-ode`: from after the recap (end of "Boxes in a chain") to the end of "Transfer functions". Its skill, transforming an ODE with zero initial conditions and dividing to get G(s), is exactly what "Transfer functions" does for the mass, spring and damper; "Boxes in a chain" is about multiplying transfer functions. Moved whole and unchanged (its last sentence mentions poles and G(0), which are only remarks; the problem is not quick, so it is met in practice, after the reading).
- All others in their teaching sections: transform-of-exponential (table), derivative-rule (derivative rule), cover-up-coefficient, sensor-step-value, step-response-overdamped (partial fractions), pole-oscillation-frequency, read-the-poles (poles and zeros).
Checked, nothing to do: both prompts of `transform-of-exponential` read right under its solution; no prose points at a non-quick problem; no raw subscripts outside math in the lesson body; signed values are parenthesized (cover-up coefficients, B and C of the servo, the pole's real part).
Left, frontmatter: the `summary` says "Why multiplying by e^(-st) and integrating …". It prints with its caret, but the summary is rendered as plain text (Lesson.tsx:236, Course.tsx:89, Home.tsx:257), so `$e^{-st}$` would print dollar signs, and the brief allows frontmatter edits only for typos. "e^(-st)" is the usual plain-text spelling; the main session could switch to "e⁻ˢᵗ" if it wants no caret anywhere.
`bun run check --lesson laplace-transform`: 0 errors, 0 warnings; the built lesson carries the new alt and puts the problem in section `transfer-functions`.

## fourier
Open items:
- `square-amplitude` in the wrong section: moved (below).
- L38 against "harmonic number 1": fixed in the prose. L38 said the k = 1 term is the fundamental and "the terms with k = 2, 3, … are the harmonics", while the rest of the lesson numbers harmonic k at k·f0 from k = 1 (L58 "the strength of harmonic k (for k ≥ 1 …)", the key box "Harmonic k has amplitude 4A/(πk)", `square-amplitude` with k = 1, `power-fraction` "harmonics up to number K" with K = 1, `shaft-harmonic` "harmonic number k" at k·f0), and so does the glossary (`harmonic`, glossary-math-2.yaml: "the k-th harmonic lies at kf0"). L38 now: "The term with $k=1$ is the fundamental, which also counts as harmonic number 1, and the terms with $k = 2, 3, \dots$ are the higher [[harmonic]]s, at …". That is the standard engineering and physics count (the fundamental is the first harmonic), so every later use is now consistent with the definition.
- L285 link retarget by the first reader (Laplace -> complex-numbers): confirmed and kept. complex-numbers L318-337, example "A first-order lag driven by a sinusoid", derives $Y/U = 1/(1 + j\omega\tau)$ and ends "That's the frequency response of a low-pass filter"; the Laplace lesson has the lag only as $1/(\tau s + 1)$ and never says "low-pass". complex-numbers is also this lesson's prerequisite.
Problems moved:
- `square-amplitude` (quick): from the end of "Where the power is" to the end of "Building a square wave" (after the Gibbs paragraph). Its skill, b_k = 4A/(πk), is derived and boxed in "Building a square wave"; "Where the power is" is about power. Moved whole and unchanged; it stays quick, so it is now drawn right after the key box and the widget that teach it. The lesson still has one quick problem.
- All others in their teaching sections: power-fraction (Where the power is), shaft-harmonic and alias (Spectra), pulse-bandwidth (Narrow in time), lowpass-harmonic and sharp-edges (Filtering).
Checked, nothing to do: both prompts of `square-amplitude` read right under its solution; no prose points at a non-quick problem; no raw subscripts outside math; no signed placeholders. (The variant scan flags "first null" in `pulse-bandwidth` as the word null; that is the spectral null and is right.)
- Left, cosmetic (`square-amplitude`, first reader's note): for k = 1 the prompt reads "harmonic number 1, the one at 1 times the fundamental frequency". Correct, and now consistent with L38; the cure would be a change to k's choice list, which the brief does not allow for wording.
`bun run check --lesson fourier`: 0 errors, 0 warnings; the built lesson puts `square-amplitude` in `building-a-square-wave`, still quick.

## nonlinear-linearization
Open items:
- L341 "(the buckled strut has three)": fixed, -> "(the pendulum has two, hanging and upright)". The strut exists only inside the non-quick problem `bistable`, so a reader meets "the buckled strut" here before (or without) ever seeing it; the pendulum's two equilibria are worked out on the page (L151) and make the same point.
- `terminal-expression` in the wrong section: moved (below).
- L131 "a rocket has a dozen" states: fixed, -> "a rocket has about fourteen". The prerequisite state-space lesson (L31: "about fourteen numbers … three … three … four … three … one") and the glossary entry `state-vector` (glossary-math-b.yaml, "about fourteen") both say fourteen; one number quoted twice must agree.
- L264 "a meter rule": fixed, -> "a meter stick". "Meter rule" is the British name; the course writes American English (AUTHORING §3 rule 13) and this was its only occurrence. Same kind of fix as the first reader's "for ever" -> "forever".
Problems moved:
- `terminal-expression`: from the end of "Where the linear model fails" (just before the recap) to the end of "Equilibria" (after `terminal-speed`). Its skill is terminal speed from v̇ = g - kv² = 0 with k read off the drag law, taught in "Equilibria" (L42-55); "Where the linear model fails" is about the limits of linearization. Moved whole and unchanged.
- All others in their teaching sections: terminal-speed (Equilibria), settling-time-constant (The slope), pendulum-period (The Jacobian: J_hang's eigenvalues), bistable (Stability from the eigenvalues: the damped case λ = -c/2 ± jω_d is derived there), broom-growth and long-broom (Balancing the broom), small-angle-error (Where the linear model fails).
Other fixes:
- L77 (solution of `terminal-speed`, several prompts one solution): "At the terminal speed nothing is changing" -> "At the equilibrium, the terminal speed, nothing is changing". The second prompt asks for "the equilibrium speed" and never says "terminal".
Checked, nothing to do: the first reader's broom-growth fix (acosh(2)/ln 2 = 1.90, acosh(10)/ln 10 = 1.30 times as long; φ0, not θ0) is right; no prose points at a non-quick problem; no raw subscripts; `bistable`'s negative J21 prints after "=", not inside a product.
`bun run check --lesson nonlinear-linearization`: 0 errors, 0 warnings; built lesson puts `terminal-expression` in `equilibria`.

## probability-noise
Open items:
- L193 σ_f (uncertainty of the result f) against the example's σ_f = 100 kg (uncertainty of the burnout mass m_f), ten lines apart: fixed in the example, which is the smaller change and leaves the general formula and the recap (L368) as they are. Table L201-202: "$\sigma_0 = 500\,\text{kg}$" -> "$\sigma_{m_0} = 500\,\text{kg}$", "$\sigma_f = 100\,\text{kg}$" -> "$\sigma_{m_f} = 100\,\text{kg}$"; formula L208 likewise. σ_f now means one thing in the lesson; numbers unchanged (0.00395, 0.00526, 0.00658, 22 m/s recomputed).
- `samples-needed` "= 225.0 … round up to N = 225": fixed, because "round up" is false when (σ/t)² is already whole, which happens in 54 of the 153 (s, t) pairs (whenever s/t is a whole number). L156 "You can't take a fraction of a reading, so round up to $N = {{N}}$." -> "…, so $N$ is the smallest whole number at least that big: $N = {{N}}$." Reads right for 225.0 -> 225 and for 56.25 -> 57.
Problems moved: none. All in their teaching sections: gaussian-rules (Mean, variance and the Gaussian); rss-budget, samples-needed, averaging-bias (Combining errors, which also teaches σ/√N); propagate-q, differential-error (Errors that move together …); three-point-fit (Least squares); fuse-sensors (Why squares …, which derives the two-sensor weighting).
Checked, nothing to do: both prompts of `rss-budget` read right under its solution; no prose points at a non-quick problem; no raw subscripts; no signed placeholders. The first reader's L61 fix (0.27%, half of it 0.135% = 1 in 741) is right.
`bun run check --lesson probability-noise`: 0 errors, 0 warnings.

## optimization
Open items:
- "1u_1 + 2.5u_2 = 2" in `thruster-split` when an effectiveness is 1: left. Correct and readable; a = 1 or b = 1 is one value in seven of each range, and curing it would need a range change or a derived text variable, which the brief allows only for an error.
Other fixes:
- L247 (symbol outside math, `tank-price`): `unit: m^2` -> `unit: m²`. The unit is printed as plain text beside the answer box and in the verdict (ProblemCard.tsx:150, :267), so the caret showed; the course writes `m²` in six other units.
Problems moved: none. All in their teaching sections: tank-radius (quick), tank-slope (Cost, gradient …); quadratic-min (Minimum, maximum or saddle); thruster-split (Constraints and Lagrange multipliers); tank-price (The price of a constraint); descent-steps, condition-steps (Gradient descent). `formulate-landing` (self: variables, cost, constraints, why convex) draws on several sections; it sits in "Gradient descent" beside the note on the landing problem and the bullet on non-convexity, which is defensible, so it stays.
Checked, nothing to do: both prompts of `tank-radius` read right under its solution; no prose points at a non-quick problem; `descent-steps` prints its possibly negative factor in parentheses where it is cubed.
`bun run check --lesson optimization`: 0 errors, 0 warnings.

## glossary-math-a.yaml
Open items: none. Entries checked for raw subscripts or carets in `short` and `long`: none.
Other fix (not reader-facing): header comment L2 "(lessons 01-approximations … 07-forced-response)" -> "(01-approximations; the terms of lessons 02 … 07 are in glossary-math-1.yaml)". The file holds only the five 01-approximations terms; the 39 terms of lessons 02-07 are in glossary-math-1.yaml. Same kind of fix as the next one, made so the two headers agree.

## glossary-math-b.yaml
Open items: the first reader noted, without leaving it open, that the header comment says "state-space … optimization". Fixed (not reader-facing): L2 -> "(state-space, numerical-integration, laplace-transform; the later lessons' terms are in glossary-math-2.yaml)". Checked: the file's 20 entries stop at `partial-fractions`; `jacobian`, `harmonic`, `standard-deviation`, `least-squares`, `convex-function`, `lagrange-multiplier` are all in glossary-math-2.yaml. No raw subscripts or carets in any `short` or `long`.
`bun run check --part math`: 0 errors, 0 warnings.

## Outside my batch (listed, not touched)
- Figures with no `alt`, so the figure has no accessible name (same cause as Laplace L390): content/09-control/02-transfer-functions.md:103, content/09-control/01-feedback.md:50, content/00-preflight/02-anatomy-of-a-rocket.md:55.
- content/02-math/glossary-math-2.yaml (batch math-1) header says "Glossary entries for the math-2 batch: …", a proofreading-batch name in a content file; harmless, not reader-facing.

## Final checks
- Every lesson: `bun run check --lesson <id>` 0 errors, 0 warnings after its last edit; `bun run check --part math` 0 errors, 0 warnings at the end.
- `## ` headings and their order, lesson ids, problem ids and glossary ids are the same as in HEAD for all nine files (compared with `git show HEAD:<file>`).
- Moved blocks are byte-identical apart from the one prompt edit in `euler-versus-rk4-cost` (diff against copies taken before each move); the lab's code-step starters, with their deliberate double blank lines, are untouched.
- Re-ran the signed-placeholder scan (40 seeds per problem): no hits. Re-ran the variant scan (1000 variants): none threw; the only flag is the word "null" in "first null" (`pulse-bandwidth`), which is correct text.
- Raw `_` or `^` outside math in reader-facing text: none left except the Laplace summary "e^(-st)" (explained above). The other hits are YAML expressions (`answer`, `derived`), `answerTex`, and author `notes`, none printed as text.

## Summary
Open items: 14 settled (the first reader's 13, plus the fourier L285 retarget that STATE.md lists for the editor). Fixed 11 (choose-an-integrator labels and rubric; euler-versus-rk4-cost table reference; Laplace alt; square-amplitude placement; harmonic numbering at fourier L38; buckled strut; terminal-expression placement; "a dozen" states; "meter rule"; σ_f clash; samples-needed "round up"), left 2 with reasons (e^{-1t}, 1u_1: correct text that only a range change could polish; likewise the k = 1 prompt wording inside the L38 item), confirmed 1 (fourier L285 retarget).
Problems moved: 5 (euler-versus-rk4-cost, explain-energy-drift, transfer-function-from-ode, square-amplitude, terminal-expression). Left in place on purpose: rk4-drift-smaller-step, formulate-landing.
Other fixes: euler-two-steps solution and hint (g/k, g - kv under a numbers-only prompt), terminal-speed solution (prompt 2 says "equilibrium"), tank-price unit m^2 -> m², two glossary header comments.
