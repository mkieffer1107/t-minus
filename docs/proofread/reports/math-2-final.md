# math-2: the finishing pass

Files: content/02-math/09-numerical-integration.md, 09b-lab-code-integrators.md, 10-laplace-transform.md, 11-fourier.md,
12-nonlinear-linearization.md, 13-probability-noise.md, 14-optimization.md, glossary-math-a.yaml, glossary-math-b.yaml,
and the drawings those lessons show. Written as I go, one section per lesson, in course order.

"Variants" are the parameter combinations `tools/arith.ts` tries. No id, answer, unit, level, `quick`, tolerance, `params`, `cases` or `require` was
changed anywhere unless a line below says so. New `derived` names are for display only.

## numerical-integration
**Consistency findings:** none names this lesson.

**Edits of the last pass, checked:** the hint and solution of `euler-two-steps` written in numbers (right; but it left "the terminal value 9.81/0.4 m/s", a
quotient nobody works out, so it now prints "9.81/0.4 = 24.5 m/s", from a new `vt`); the move of `euler-versus-rk4-cost` into "Error and order" (right: the
section states both orders and that a fourth-order method costs four evaluations a step, which is all it needs; no prose points at its old place);
"forever"; the unit step in τ = 0.016 s = 16 ms; the labels and rubric of `choose-an-integrator`. Repaired: 1.

**Arithmetic** (6 problems; the scanner counted 57 false lines in their 212 variants before, 0 after; the one hit left, "0.03183 s = 31.83 ms", is a unit step):
- `euler-two-steps`, 25 of 42: "9.81 − 0.4 × 24.91 = −0.152" (it is −0.154), "19.91 + 0.5 × (−0.1425) = 19.83". The second rate is now printed to two decimals and
  the result to three figures: "9.81 − 0.4 × 24.91 = −0.15", "24.91 + 0.5 × (−0.15) = 24.8".
- `step-for-accuracy`, 3 of 108: "0.1/3.162 = 0.03162" (0.031626). Now divided by the root itself, "0.1/100^{1/4} = 0.03162"; the line above still gives the factor 3.162.
- `euler-versus-rk4-cost`, 2 of 4: "4 × 13.5 = 53.9" (54.0). Now "1/0.0742 = 13.5 steps … 4/0.0742 = 53.9 evaluations".
- `stiff-step-count`, 12 of 12: "1/(2π × 5) = 31.8 ms" (a factor of 1,000 missing) and 30/0.00318 ≈ 9420 (9,434). Now "= 0.03183 s = 31.83 ms", and
  "30/0.003183 ≈ 9425".
- `euler-oscillator-growth`, 12 of 16: "√(1 + 0.3142²) = 1.04819" (1.04820) and "1.00049²⁰⁰ = 1.104" (1.103: a power of 200 needs eight figures of the factor).
  Now ωΔt has five figures and the power is taken without the rounded root: "(√(1 + 0.031416²))²⁰⁰ = (1 + 0.031416²)¹⁰⁰ = 1.104" (new `half`).
- `rk4-one-step`, 3 of 30: "−2(7 + (0.25)(−11.37)) = −8.312" (−8.315) and "8 + 0.25 × (−12.58) = 4.854" (4.855). The slopes are now written with k₁, k₂, k₃ in them, as in
  the lesson's own worked example, and the last line uses the sum over 6 (new `sum`): "8 + 0.25 × (−75.5)/6 = 4.854". The Euler comparison printed "4.000"; now "4".

**Also fixed:** the first sentence, "Almost nothing in this course can be solved on paper" (not so: the reader has just solved a dozen equations on paper) -> "Hardly any real
flight can be solved on paper"; in the derivation "2π/ωΔt steps", which reads as (2π/ω)Δt -> "2π/(ωΔt)".

**Recomputed and right:** the error table and its ratios, 926 km, 1.7 cm, 1.7 m per orbit and 170 m in a hundred, 1.01^{31.5} = 1.37, −2.785, 1 − (ωΔt)⁶/144, the worked example.
**Left:** nothing.

## lab-code-integrators
**Consistency findings applied:** N11, orbital energy is ε: the displayed definition, "a = −μ/2ε" in the think block after it, and the message of the last check of step 6
("-MU/(2E)" -> "-MU/(2*energy)", which a reader sees when the check fails). The Python names stay.

**Edits of the last pass, checked:** the en dash in Runge–Kutta, "error table", the move of `explain-energy-drift` to "An orbit" (right: step 6 and the think block before it are
the last things it needs), the wording "Give the measured value to two decimal places". None needed repair.

**Arithmetic** (3 problems, 14 of 41 variants false before, 0 after):
- `order-from-two-runs`, 10 of 36: "log₂(0.005/0.00258) = 0.957" (0.955, because the second error is 0.002575). The second error is now given with four figures in both prompts and in the
  solution, and the result with the two decimals the prompt asks for: "log₂(0.005/0.002575) = 0.96".
- `rk4-drift-smaller-step`, 4 of 4: "1.7 m / 7776 = 0.219 mm" (a factor of 1,000). Now "1.7 m is 1700 mm, so that gives 1700/7776 = 0.219 mm"; "243.0" is now "243".

**The code.** I ran the seven starters and reference solutions in CPython, and the hidden checks against each. Every number the text quotes is what the code prints: 0.9; 0.00390625 against 0.0183;
4.02e-02, 1.92e-02 (2.09 times), 9.39e-03 (2.04 times); amplitude 1.368; 0.6067708 against 0.6065307; Euler +926, +1,716 and +2,047 km after one, two and three orbits (climbs of 926, 790 and
331 km: "roughly 900 … about 800 … and 300"); RK4 at 10 s −0.22 mm; at 60 s −7.44, −14.80, −22.24 J/kg and 1.7 m of orbit size; orders 1.03 and 4.06. Each untouched starter runs, and none
passes all its checks. `bun run check` runs the solutions in MicroPython: 7 of 7 pass.

**Also fixed:**
- "Each step below asks you for one function": steps 4, 6 and 7 ask for two -> "a function or two".
- "sitting below the exact curve at every point": the first point is on it -> "at every point after the first".
- "The ratios aren't exactly 2 (they're 2.09 and 2.04)": the table above gives two figures, from which a reader gets 2.1 and 2.02 -> "(worked out from the unrounded errors, they're 2.09 and 2.04)".
- solution of `explain-energy-drift`: "Halving the step halves Euler's gain" -> "roughly halves", as its rubric says (from 10 s to 5 s the energy gain falls 1.79 times and the climb 1.97 times).

**Left:** the lab's Earth is 6,378 km, labeled "equatorial radius" in its code, while RULINGS gives 6,371 km for the Math part. No sentence of the lab states a radius, the hidden checks are built on 6,778 km,
and readers' saved code holds the constant, so I left it.

## laplace-transform
**Consistency findings:** none names this lesson.

**Edits of the last pass, checked:** the summary's "e to the −st"; the new alt text of the s-plane drawing (matches the drawing, mark by mark); the move of `transfer-function-from-ode` to
"Transfer functions" (right place). Repaired: 1. Its solution now stood before the section that defines poles and before G(0) is explained, and used both ("its roots are the poles. And G(0) = b/k is …").
Now: "the next section is about its roots. Put s = 0 and G becomes b/k, which is the steady pitch angle per unit of steady gimbal angle, as you can see by dropping the derivatives from the equation."

**Left by the editor:** "1/1 = 1.0 s" in `read-the-poles` is now "1/|Re p| = 1.0 s", the lesson's own formula. "e^{-1t}" stays (see Left).

**Arithmetic** (3 problems; 75 false lines in their 396 variants before, 0 after; the 27 hits left, "1/40 s ≈ 25 ms", are unit steps):
- `sensor-step-value`, 36 of 260: "200 + (20 − 200) × 0.6065 = 90.82" (90.83). The exponential now has five figures. In the same line "t = 1 s is 1 time constants" (one variant in five) is now
  "At t = 1 s the exponent is −t/τ = −1, and e^{-1} = 0.36788".
- `step-response-overdamped`, 18 of 36: "1 + (−2)(0.6065) + (1)(0.3679) = 0.1548" (0.1549), "1 + (−1.333)(0.1353) + … = 0.8197" (0.8198). Now each term is worked out with the coefficient unrounded:
  "x = 1 + B e^{-0.5} + C e^{-1} = 1 − 1.21306 + 0.36788 = 0.1548" (new `p1t`, `p2t`, `Be`, `Ce`).
- `pole-oscillation-frequency`, 21 of 100: "5.997/2π = 0.9544" (0.9545). The result now has three figures, like the time constant below it: 0.954 Hz.

**Also fixed:** "the very first transform, where 1/(s+a) blew up": the first one in the lesson is the step's 1/s -> "when we transformed the exponential".

**Recomputed and right:** every row of the table, the door closer (same answer as in state-space), ½e^{-t} sin 2t, the 10 Hz actuator (16 ms, −63 s⁻¹), the fifth-order chain; both drawings against the text.
**Left:** "e^{-1t}" where a rate is 1 (`cover-up-coefficient`, `step-response-overdamped`, `read-the-poles`): correct, a little clumsy, and a template has no way to drop a factor of 1.

## fourier
**Consistency findings:** none names this lesson.

**Edits of the last pass, checked:** harmonic number 1 for the fundamental; the move of `square-amplitude` to "Building a square wave" (right: 4A/(πk) is derived just above it); the low-pass filter's
link, now to complex-numbers, which does derive 1/(1 + jωτ); the title "Signals, Spectra and Bandwidth". None needed repair.

**Left by the editor:** "harmonic number 1, the one at 1 times the fundamental frequency" is now "harmonic number 1, counting the fundamental as number 1", which reads well for every k.

**Arithmetic** (3 problems; 39 false lines in their 773 variants before, 0 after, besides one the scanner can't see):
- `power-fraction`, 3 of 4: "8/π² × 1.111 = 90.06 %" (90.05). The result now has three figures, 90.1 %; the sum for K = 1 prints "1", not "1.000".
- `lowpass-harmonic`, 36 of 729: "0.4244 × 0.9578 = 0.407" (0.4065). Both factors are rounded, so the line now has ≈ (five figures would have printed "0.80000" for the 27 variants whose gain is exactly 0.8).
- `pulse-bandwidth`: "6.67 kHz … twice that, which is 13.3 kHz", "2.86 … twice that … 5.71": now "twice that, 2/0.35 = 5.71 kHz".

**Also fixed:** 4A/πk -> 4A/(πk) in two places, as in the lesson's key formula.

**Recomputed and right:** b_k, 1.27A, the π/4 sum, 81% and 19%, 9% overshoot, 18,000 rpm = 300 Hz, all five alias cases, the sinc and its first null, the scaling rule, 0.71 at the cutoff; the seven dots of the
aliasing drawing (cos 2π·0.7n), the heights 1, ⅓, ⅕ of the stacked one.
**Left:** nothing.

## nonlinear-linearization
**Consistency findings applied:** N10, the drag coefficient is $C_D$: prompt, `answerTex` and solution of `terminal-expression` (five places; the typed variable stays `Cd`).

**Edits of the last pass, checked:** the move of `terminal-expression` to "Equilibria" (right); 55.4 m/s, and −0.354 with ≈ (−2 × 0.0032 × 55.4 is −0.3546: one unit, as ≈ allows); "about fourteen" states (agrees with
state-space); "the pendulum has two, hanging and upright" (right: the strut comes only in a problem); φ₀ for the tilt; "meter stick"; "forever". None needed repair.

**Arithmetic:** no false line in any problem (187 variants) or in the text, before or after.

**Also fixed:**
- `bistable`: the hints and the solution speak of a, b and c, which the question never named (it printed "ẋ₂ = 2x₁ − 2x₁³ − 1x₂"). The question now gives the equation in letters, "with time in seconds and
  a = 2, b = 2, c = 1", and the characteristic equation is λ² + cλ + 2a = 0 ("λ² + 1λ + 4.00 = 0" before). "−8.00" is "−8". Same numbers, same answer.
- "the real pendulum swings on round" (British, and vague) -> "swings down through the bottom", which is what the figure's solid curve does.
- "the casting vote" -> "the deciding vote" (American).
- "moves the eigenvalues over to the left, where the first row of the table is" -> "over to the left, which puts the broom in the first row of the table".
- "e-folding time" was used by `long-broom`'s rubric and solution and explained nowhere: the text now names it where it works out √(L/g) = 0.32 s.
- "Several equilibria at once … never occur in a linear system": a linear system with a zero eigenvalue has a whole line of them -> "Several separate equilibria at once".
- τ = 1/2kv* = v*/2g -> 1/(2kv*) = v*/(2g).
- the skydiver: 55 m/s belongs to thinner air than sea level's, where the glossary gives 44 -> "a skydiver a few kilometers up". It fits: with the course's own skydiver (85 kg, C_D A = 0.7 m²), k = 0.0032 needs a density of
  0.78 kg/m³, the air at about 4.5 km. The lesson states no density.
- `small-angle-error`: the rule of thumb is also given in percent ("0.0203, or 2.03 %"), the unit of the answer it is compared with.

**Recomputed and right:** 55.4 m/s, 199 km/h, 2.8 s, 1.8 and 0.25 m/s, both Jacobians and their eigenvalues, 0.32, 0.74 and 0.96 s for the broom, 0.5% and 4.6%, 1.7% at 30°; both drawings and the pendulum figure against the text.
**Left:** nothing.

## probability-noise
**Consistency findings:** falcon-recovery item 4 names this lesson as the right side ("a deck about 50 m wide"): nothing to change here.

**Edits of the last pass, checked:** σ_{m₀} and σ_{m_f} in the table and in the formula; "(0.27%, to one more digit)"; "the smallest whole number at least that big". Repaired: 2.
- 0.27% halved is 0.135%, and 1 in 740 is 0.135%: the text said "about 0.13%" (1 in 770). Now "0.135%, or 1 reading in 740".
- `samples-needed` printed (σ/t)² with four figures, so six variants contradicted the new sentence: "(8.5/0.2)² = 1806 … the smallest whole number at least that big: N = 1807". Two decimals now: "1806.25 … N = 1807";
  all 153 variants agree with themselves (one decimal would still have failed for six others).

**Arithmetic:** no false equation in any problem (4,406 variants) or in the text, before or after; the six above were false in words, which the scanner can't see.

**Also fixed:**
- "The residuals are (+0.08, −0.17, +0.08) and they sum to zero": as printed they sum to −0.01 -> "and before rounding they sum to zero".
- hint of `three-point-fit`: the slope is (y₃ − y₁)/2 only for points one second apart, not for any "equally spaced" ones -> "For three points one second apart". "2.000 km/s" is now "2 km/s".
- "cut the scatter by only √10 = 3.2" -> "by a factor of only √10 = 3.2".
- `gaussian-rules`: "sits 1 standard deviations above the mean" (one variant in three) -> "sits 1σ above the mean".

**Recomputed and right:** the table, e⁻² ≈ 0.14, 7 s, 14 and 27 arcsec, the Δv example (0.00395, 0.00526, 0.00658, 22 m/s), the radar fit (1.02, 2.05), σ_b, the inverse-variance weights; the N in all 153 variants of
`samples-needed` against exact fractions (no rounding slip in ceil); both drawings (points, line and residuals to scale) and the averaging figure's controls against the text.
**Left:** nothing.

## optimization
**Consistency findings:** none names this lesson.

**Edits of the last pass, checked:** the unit "m²" of `tank-price`. Right.

**Left by the editor:** "1u₁ + 2.5u₂ = 2" in `thruster-split`: the question now gives a = 1, b = 2.5, c = 2 and the constraint as au₁ + bu₂ = c, the letters its solution already used. Same numbers, same answer.
The solution also says where the 18.25 comes from ("Here a² + b² = 18.25").

**Arithmetic** (the scanner found nothing, because these steps are written with letters; 28 of 71 variants false before, 0 after):
- `tank-radius`, 12 of 19: "r = 1.337 m … h = 2r = 2.673 m" (2.674). The height now has three figures, 2.67 m.
- `tank-price`, 16 of 52: "r = 2.285 m, so λ = 2/r = 0.8751" (0.8753). The radius now has five figures, 2.2854 m.
- "6.000", "−27.00", "−0.8000" and the like, for exact numbers, are now "6", "−27", "−0.8" (`quadratic-min`, `descent-steps`, `condition-steps`).

**Also fixed:**
- the first sentence, "Each kilogram of tank wall on a launch vehicle is a kilogram that could have been payload": true of an upper stage only, which is how the Falcon 9 lesson puts it (L201, L245; by its
  figures a metric ton costs 102 m/s on stage 2 and 13 m/s on stage 1) -> "on a rocket's upper stage".
- `descent-steps`: "If |1 − αλ| > 1 the sequence grows instead", printed under the 18 variants in which it does grow -> "Whenever |1 − αλ| > 1 the sequence grows".
- caption of the zigzag drawing: the steps are "nearly across the valley"; they are drawn, correctly for κ = 10, at 50° to it -> "more across the valley than along it".
- "crossing contours any more" -> "anymore" (American).
- `optimization-lagrange-tangent.svg`: the label "cost contours" ran past the bottom of the frame. The frame is now 352 high instead of 340, and every label is where it was. Looked at with `tools/svg-shot.ts`: the label is
  inside, with room below it.

**Recomputed and right:** h = 2r and its second derivative, the example (2, −1, −3; eigenvalues 3 and 1), the thrusters (λ = 2, f = 5, 5.202), λ = 2/r from both components, the sign of λ for an active inequality, ρ = (κ − 1)/(κ + 1),
0.98 at κ = 100, the four step counts (14, 31, 87, 346); both drawings (tangent point, arrow lengths 2:1 as λ = 2, ellipses 1:√10, the path's factor 0.818 a step).
**Left, for a decision:** in the same drawing the labels ∇f and ∇g are each crossed by a contour line. The brief says to keep labels where they are, so I didn't move them. This clears both (tried on a copy and looked at):
- `<text x="227.2" y="103.6" class="sym t1">∇f</text>` -> `<text x="203" y="106" text-anchor="end" class="sym t1">∇f</text>`
- `<text x="216.6" y="146.8" class="sym t2">∇g</text>` -> `<text x="206" y="170" class="sym t2">∇g</text>`

## glossary-math-a.yaml, glossary-math-b.yaml
**Edits of the last pass, checked:** the two header comments (each now names the lessons whose terms the file holds: right) and "rings forever" in `stability`. None needed repair.

All entries of both files read against the lessons as they now stand. Recomputed and right: 0.13% at 5° and 1% at 14° for sin θ ≈ θ, 8° for cos θ ≈ 1, fourteen states, the limits 2τ and 2.8τ, 10^{1/4} ≈ 1.8, the partial-fraction
example, the Laplace table. Nothing changed.

I also read glossary-math-2.yaml (batch math-1), which holds the terms of fourier, nonlinear-linearization, probability-noise and optimization: it agrees with the four lessons.

## The drawings, as rendered
All twelve looked at with `tools/svg-shot.ts`. Every label is inside its frame, and nothing is crossed or cut off besides ∇f and ∇g above.

## Files that aren't mine
- content/02-math/glossary-math-2.yaml L1, a comment that names a proofreading batch (the editor noted it too): "# Glossary entries for the math-2 batch: Fourier, linearization, probability, optimization." ->
  "# Glossary entries for the last lessons of the Engineer's Mathematics part (fourier … optimization). See AUTHORING.md → Glossary."
- Optional, spelling only: "any more" meaning "any longer" is "anymore" in American. It's left in fatigue-fracture L115, beams-bending L152, heat-transfer-modes L34, ascent-guidance L360, inertial-navigation L125,
  digital-control L35 and optical-comms L208.

## Totals
Seven lessons and two glossary files finished; none left unfinished. Consistency findings applied: 2 (N10, N11). Edits of the last pass repaired: 4. Problems whose printed arithmetic was fixed: 17
(numerical-integration 6, lab-code-integrators 2, laplace-transform 3, fourier 3, nonlinear-linearization 0, probability-noise 1, optimization 2).
`bun run check --part math` after the last edit: 0 errors, 0 warnings. No id, answer, unit, level, `quick`, tolerance, `params`, `cases`, `require` or `## ` heading differs from the last commit.
One run of that check in between showed 1 warning, whose text I didn't capture; the machine was heavily loaded and other editors were at work in the same folder. The rerun, with nothing of mine changed, had none.
