# Proofread report: batch math-2

## numerical-integration
Read: all (frontmatter, prose, both figures' captions and alt text, the widget's source for what the text claims of it, all 9 problems sampled and read).
Recomputed and found right: the ISS claims (Euler 10 s ends orbit 1 926 km high; RK4 10 s is 1.7 cm off in position, 0.2 mm in radius; RK4 60 s loses 1.71 m per orbit, 172 m in 100 orbits); the convergence table (Euler 4.02e-2 / 1.92e-2 / 9.39e-3, RK4 5.80e-6 / 3.33e-7 / 2.00e-8, ratio 6,900 at the coarse step); 1.01^31.5 = 1.368; tau = 15.9 ms; RK4 real-axis stability limit z = -2.785; |R(jy)| = 1 - y^6/144; the one-step example (k's, -0.78646, 0.60677, errors 0.107 and 0.00024, ratio 444); the phase-plane drawing really uses a step of one twelfth of a cycle (first segment 34.6 px on a 66 px radius = 0.524 rad).
Fixed:
- L220 (language, British form): table cell "changes sign for ever, never decaying" -> "changes sign forever, never decaying" (the course writes "forever" 31 times, "for ever" 5).
Left for the editor:
- Problem `choose-an-integrator` has two alternative prompts but one rubric and one solution covering both, so a learner who gets the "colleague's satellite" prompt is shown three rubric lines about a question they were not asked (and the reverse). Harmless, but a rubric per prompt is not possible in the format; could be split into two problems.
- Problem `euler-versus-rk4-cost` says "the test problem in the table", and the table is two sections earlier (in "Error and order"); in practice mode the table is not in view. The prompt restates the problem and both error formulas, so it can be answered as it stands.

## lab-code-integrators
Read: all (prose, all 7 code steps: starter, solution, every check and hint; 3 problems sampled and read). I ran the seven reference solutions in CPython: every printed number the text quotes comes out (errors 4.02e-2 / 1.92e-2 / 9.39e-3 with ratios 2.09 and 2.04; amplitude 1.368 after 63 steps; RK4 single step 0.6067708; Simpson check 15.0; period 92.56 min; Euler radius change +926, +1,716, +2,047 km after orbits 1-3, i.e. climbs of 926, 790 and 331 km; RK4 10 s: -0.22 mm radius, 1.7 cm position; RK4 60 s: -7.44, -14.80, -22.24 J/kg and -1.715 m of semi-major axis per orbit; measured orders 1.03, 2.06, 4.06).
Fixed:
- L350 (consistency): "[[runge-kutta|Runge-Kutta]]" with a hyphen -> en dash "Runge–Kutta", as in the lesson and the glossary term. (The hyphen inside the code docstring at L376 is code and stays.)
- L595 (reference): "the lesson's error tables" -> "the lesson's error table" (the lesson has one, and itself calls it "the error table").
- L706, L708 (correctness of a problem, `order-from-two-runs`): the answer checked is the measured value log2(e1/e2) = p - log2(j), j in {0.93, 0.97, 1.03, 1.07}, with tolerance 3%. The second prompt asked "Estimate the method's order of accuracy", to which the right answer is the whole number the solution itself states ("So the method is of order 1"), and that is marked wrong whenever p = 1 (measured 0.902, 0.957, 1.044 or 1.105: all more than 3% from 1) and half the time when p = 2. Both prompts now end "What order of accuracy do these/the two runs measure? Give the measured value to two decimal places, not the nearest whole number." Answer, tolerance and parameters untouched.
Left for the editor: nothing.

## laplace-transform
Read: all (prose, both figures, 9 problems sampled and read). Checked by hand: the integration-by-parts argument for the weight, every table row derived in the text, the cover-up coefficients (A = 1, B = -1; door closer A = 2, B = -1, and x(0) = 1, x'(0) = 0 for the result), completing the square, the pole at -63 1/s for a 10 Hz actuator, the fifth-order count for the three-box chain. Checked against the state-space lesson: its door closer is the same equation, same initial conditions, same answer 2e^-t - e^-2t, eigenvalues -1 and -2.
Fixed: nothing.
Left for the editor:
- L390: the figure `figures/s-plane-poles.svg` has no `alt` text (every other figure in this batch has one; the SVG carries its own `<title>`, so it is not unlabeled). Not changed because it is not an error.
- Cosmetic, in generated problem text: when a pole is at -1 the solutions of `step-response-overdamped` and `read-the-poles` print "e^{-1t}" (and "1/1 = 1.0 s"). Correct, a little clumsy; would need a derived text variable to avoid.

## fourier
Read: all (prose, both static figures' captions and alt text, the widget's source for its two views, 8 problems sampled and read). Checked by hand: the product-to-sum identities and which integrals vanish; the square-wave integral in both halves and b_k = 4A/(pi k) for odd k; 4/pi = 1.273; the Leibniz sum at the flat top; 8/pi^2 = 0.8106 (and 90.06%, 93.3%, 94.96% for the problem); the alias phase argument and all five alias cases; the rectangle's transform and first null at 1/w; the time-scaling substitution; |H| = 1/sqrt(1 + (f/fc)^2). The widget does have a second view with a pulse-width slider, as L255 says.
Fixed:
- L257 (reference): link text "Signals, Spectra & Bandwidth" -> "Signals, Spectra and Bandwidth", the lesson's actual title.
- L285 (reference): "The first-order low-pass filter of the [Laplace lesson](lesson:laplace-transform) responds to a sinusoid ... with H(jw) = 1/(1 + jw tau)" -> "... of the [complex-numbers lesson](lesson:complex-numbers) ...". The Laplace lesson never mentions a low-pass filter and has no 1/(1 + jw tau) (grep: "low-pass" does not occur in it; it has the lag only as 1/(tau s + 1)). The complex-numbers lesson, which is this lesson's prerequisite, derives exactly Y/U = 1/(1 + jw tau) in its example "A first-order lag driven by a sinusoid" and ends "That's the frequency response of a low-pass filter". If the editor would rather keep the Laplace link, the sentence needs to say "first-order lag ... with s = jw" instead.
Left for the editor:
- Problem `square-amplitude` (quick) sits at the end of "Where the power is", but its skill, b_k = 4A/(pi k), is taught in "Building a square wave"; a learner who misses it is sent to the wrong section. Moving a problem between sections is a reorganization, so I left it.
- L38 says the k = 1 term is the fundamental and k = 2, 3, ... are the harmonics, while `square-amplitude` can ask for "harmonic number 1" and the key box says "Harmonic k has amplitude 4A/(pi k)" for all odd k including 1. Both usages are standard; the problem's wording ("the one at 1 times the fundamental frequency") is only awkward when k = 1.

## nonlinear-linearization
Read: all (prose, both static figures' captions and alt text, the widget's source for the "Linearize about" control and the dashed linear curve, 9 problems sampled and read). Recomputed: skydiver v* = 55.37 m/s (199 km/h), f' = -0.3544 1/s, tau = 2.82 s, 5 e^-1 = 1.84, 5 e^-3 = 0.249, 3 tau = 8.5 s; both pendulum Jacobians and their eigenvalues; the damped characteristic polynomial; the broom's moment equation and both partial derivatives; sqrt(L/g) = 0.319 s, tenfold in 0.735 s (growing mode) or 0.956 s (cosh, from rest); theta^2/6 = 0.5% at 10 deg and 4.6% at 30 deg; theta0^2/16 = 1.7% at 30 deg; the strut's J21 = -2a and omega_d.
Fixed:
- L101 (consistency): "v* = sqrt(9.81/0.0032) = 55 m/s" -> "55.4 m/s"; the very next expression in the same line uses 55.4 (true value 55.37).
- L202, L339 (language, British form): "for ever" -> "forever" (twice).
- L290 (correctness and consistency, solution of `broom-growth`): "the first factor of {{ratio}} takes a little longer than this" -> "takes longer than this". For ratio = 2 it is acosh(2)/ln 2 = 1.90 times as long, not a little longer (for ratio = 10 it is 1.30 times). In the same sentence the tilt "theta_0 cosh" -> "varphi_0 cosh": in this lesson theta is measured from straight down and the tilt from upright is varphi.
Left for the editor:
- L341 refers to "the buckled strut" ("has three" equilibria), which exists only inside problem `bistable`; a reader who has not opened that problem has not met it. The pendulum itself would serve (it has two per turn).
- Problem `terminal-expression` (terminal speed, the skill of "Equilibria") sits in the last section, "Where the linear model fails"; a miss sends the learner to the wrong section.
- L131 says "a rocket has a dozen" states; the state-space lesson (L31) and the glossary entry `state-vector` both say "about fourteen" (3 + 3 + 4 + 3 + 1). "A dozen" is defensible as a round figure (twelve with Euler angles and no mass), so I left it; "about fourteen" would match.
- L264 "a meter rule" is the British name for the thing (American: "meter stick" or "yardstick"). Spelling is American; the phrase is a matter of taste, so I left it.

## probability-noise
Read: all (prose, both figures' captions and alt text, the widget's source for the N slider and the "New noise" button, 9 problems sampled and read). Recomputed: the 68.3 / 95.4 / 99.7% bands; e^-2 = 0.135; one-sided 3-sigma tail 0.135% = 1 in 741, once every 7.4 s at 100 Hz; RSS examples (14.1; 26.9 vs 45); the delta-v example (0.003953, 0.005263, 0.006582, 22.5 m/s); A^T A, A^T y, a = 1.017, b = 2.05, residuals +0.083, -0.167, +0.083; the slope-variance formula; the two-sensor weight and combined variance. For `samples-needed` I enumerated all 153 parameter pairs through the generator's own rounding: floating point never pushes ceil((s/t)^2) one too high.
Fixed:
- L61 (correctness of a step): "The table says 0.3% of readings fall outside ±3σ, ... so halve it: about 0.13%" - half of 0.3 is 0.15, so the step did not follow. Now "The table says 0.3% of readings fall outside ±3σ (0.27%, to one more digit), ...". The two-sided tail is erfc(3/sqrt 2) = 0.2700%, half is 0.1350%, 1 in 741; "about 0.13%, or 1 reading in 740" was already right and is unchanged.
Left for the editor:
- L193 uses sigma_f for the uncertainty of the result f, and ten lines later the example's table uses sigma_f = 100 kg for the error of the burnout mass m_f (and sigma_Δv for the result). Each is natural where it stands, and the table defines its own; a reader may still stumble. Renaming one (say sigma_0, sigma_f -> sigma_{m_0}, sigma_{m_f}) would cure it.
- `samples-needed`: when (s/t)^2 is already whole the solution reads "= 225.0. You can't take a fraction of a reading, so round up to N = 225". Correct, slightly odd.

## optimization
Read: all (prose, both figures' captions and alt text, 9 problems sampled and read). Checked by hand: A(r), dA/dr, r^3 = V/2π, h = 2r, the second derivative; the two-variable example (x = 2, y = -1, eigenvalues 3 and 1, f = -3) and the general minimum -p^2/3 of the problem; the thruster example (λ = 2, u = (1, 2), f = 5, f_min = c^2/(a^2+b^2)); df*/dc = λ and 5.1^2/5 = 5.202; the two-variable tank (λ = 2/r, and dA*/dV = 2/r independently from A* = 3(2π)^(1/3) V^(2/3)); the sign of λ for an active inequality as written (negative: it is -μ of the usual KKT form); the step-size limit 2/λ; α = 2/(λmin+λmax) and ρ = (κ-1)/(κ+1); 99/101 = 0.980; iteration counts 14, 31, 87, 346 for κ = 4, 9, 25, 100.
Fixed: nothing.
Left for the editor:
- Cosmetic, generated text of `thruster-split`: when a thruster's effectiveness is 1 the prompt reads "1u_1 + 2.5u_2 = 2". Correct, a little clumsy.

## glossary-math-a.yaml
Read: all 5 entries (taylor-series, linearization, small-angle-approximation, binomial-approximation, first-order-approximation), short and long. Recomputed: sin error 0.13% at 5 deg and 1% at 14.0 deg; cos within 1% to 8.1 deg; the five series; the three binomial special cases. The lesson title in the link "Linearizing Nonlinear Systems" matches.
Fixed: nothing.
Left for the editor: nothing.

## glossary-math-b.yaml
Read: all 21 entries (state-space ... partial-fractions), short and long. Checked against the lessons: tr/det test, B = F l/I = 30,000 x 3 / 9,000 = 10 1/s^2 for the test rocket, Euler limit 2 tau, RK4 limits 2.8 tau (2.785) and omega dt = 2.8 (2 sqrt 2 = 2.83), 10^(1/4) = 1.8, the 16 ms actuator, the transform table, the partial-fraction example 2e^-t - e^-2t, the pole formula and zeta as a cosine.
Fixed:
- L106 (language, British form), entry `stability`: "rings for ever" -> "rings forever".
Left for the editor: nothing. (The file's header comment says it runs "state-space … optimization"; it stops at laplace-transform, the later terms being in other glossary files. The comment is not shown to readers.)
