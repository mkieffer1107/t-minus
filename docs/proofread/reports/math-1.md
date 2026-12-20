# math-1 proofreading report

## approximations
Read: all (frontmatter, prose, both figure captions and alt texts, widget source checked for the controls the text names, all 8 problems sampled)
Fixed: nothing
Left for the editor:
- Line 47 says "$g_0 = \mu/R^2$ is the value at the surface (both from the gravitation lesson)". The gravitation lesson (line 102) says the opposite in the fine print: $\mu/R^2$ is 9.82 m/s² and $g_0 = 9.80665$ is a fixed conversion constant, not the surface value. Inside this lesson the usage is self-consistent (g_0 just means "g at h = 0") and every number is a ratio, so nothing computes wrong; left as is. If wanted, "is the value at the surface" could become "is, near enough, the value at the surface".
- Line 302 "we'd have needed eight-digit arithmetic": seven digits would do (5556.00 vs 5557.23); harmless, left.
Recomputed and agree: 0.13% at 5°; all four rows of the gravity table; 3(h/R)² = 0.012 vs gap 0.011; 200 km check 0.9401/0.9372/0.30%; example 2.21e-4 and 1.23 s, 9 km per lap; 0.4% axial loss at 5°; 6° figures; "between 1.2 and 1.3 s per km" over the problem's whole range.

## complex-numbers
Read: all (prose, both figures with captions, alt texts and the multiply SVG source, the euler-phasor widget's controls, all 9 problems sampled)
Fixed:
- Line 121 (reference, figure caption): said "The triangle $0$, $1$, $z_2$ (left, pale) reappears scaled…"; now "(the smaller one)". The drawing (figures/complex-numbers-multiply.svg) is a single plane with the two triangles overlaid from the origin: the small one is the lower one and reaches farther right than the big one, and it is the big one that carries the pale `wash` fill (the small one is the gray `tone2`). Neither "left" nor "pale" picked it out.
- Problem `phasor-sum`, solution (markup, coordinator's list): `\sqrt{ {{re:4}}^2 + {{im:4}}^2 }` now `\sqrt{ ({{re:4}})^2 + ({{im:4}})^2 }`; checked on 8 variants, one with a negative real part: "\sqrt{ (-2.168)^2 + (1.881)^2 } = 2.871".
Left for the editor:
- Problem `phasor-sum`: when A2 (or A1) draws 1 the prompt reads "$x_2 = 1\cos(\omega t + 160^\circ)$" and the solution "$2 + 1\cos 160^\circ$". Cosmetic only; would need a change to the parameter range to avoid, which I may not make.
Recomputed and agree: 3/4/5 and 53.1°; 126.9° and −53.1° in the atan2 warning; caption shadows 2.82, −1.37, 1.45 at ωt = 20°; 3.9 m/s² ≈ 0.4 g and ≈ 40 g in the rule; 0.707 and −45°.

## linear-algebra
Read: all (prose, both figures with captions, alt texts and SVG labels, the matrix-transform-grid widget's presets and caption, all 9 problems sampled, several variants each for the ones edited)
Fixed:
- Line 302 (reference, in the thruster example): said "We showed in the last section that a rotation's inverse is its transpose"; now "in the section on rotations". The last section before "Inverses and linear systems" is the determinants one; R⁻¹ = Rᵀ is shown two sections back.
- Problem `thruster-allocation`, solution (correctness): said "The thrusters aren't perpendicular this time, so we need the general inverse"; now "The thrusters needn't be perpendicular this time, so we use the general inverse". The draw a1 = 30°, a2 = 120° (one in nine) is exactly perpendicular, det = sin 90° = 1, and the old sentence was then false.
- Problem `gimballed-thrust`, solution (language): printed the same thing twice, "$F_y = 20\sin(65^\circ + 7^\circ) = 20\sin(65 + 7)^\circ = 19.02$ kN"; the second copy removed.
- Problem `product-entry`, solution (markup, coordinator's list): `{{a}}\cdot({{f}}) + {{b}}\cdot({{h}})` now `({{a}})\cdot({{f}}) + ({{b}})\cdot({{h}})`; checked on 8 variants, e.g. "(1)\cdot(-1) + (-2)\cdot(0) = -1".
- Problem `rotate-vector`, solution (markup, coordinator's list): `\sqrt{ {{rx:4}}^2 + {{ry:4}}^2 }` now `\sqrt{ ({{rx:4}})^2 + ({{ry:4}})^2 }`; checked on 8 variants.
- Problem `det3`, solution (markup, same family): the leading `{{a}}\,({{m1}})` printed "-1\,(-8) - (0)\,(8) + …" while the other two entries were parenthesized; now `({{a}})\,({{m1}})`.
Left for the editor:
- Problem `singular-meaning`: its second wording asks about a general singular 2×2 matrix and never mentions thrusters, but the one model answer opens "With parallel thrusters the two columns of A lie along one line…" and only generalizes in its last sentence. It does cover the rubric; a neutral first sentence would serve both wordings. Left because it is a rewrite, not an error.
- Problem `product-entry`, solution's last line: "For comparison, the bottom-left entry … is N. There's no reason for the two to be related, and in general AB ≠ BA." Comparing two entries of the same product AB does not show AB ≠ BA; mild non sequitur, left.
Recomputed and agree: SR and RS in the think block; 29.0 kN and 7.8 kN at 75°; the determinant drawing's 12 − 3 − 2 − 2 = 5; the 3×3 equal-columns check; example A, det = 1, F = (126.6, 19.3) N; thruster-allocation's F1, F2 formulas from the inverse.

## eigenvalues
Read: all (prose, both figures with captions, alt texts and SVG labels, the eigenvector-finder widget's presets, all 9 problems sampled)
Fixed:
- Line 417 (consistency, recap): said "The real parts of the eigenvalues set decay or growth ($\tau = -1/\lambda$)"; now "$\tau = -1/\operatorname{Re}\lambda$". The same bullet goes on to complex eigenvalues, for which $-1/\lambda$ is not a time; the body (line 297) gives $\tau = -1/\lambda$ only for a real negative λ, and the rubric of `complex-eigen-meaning` uses $1/|\sigma|$.
- Lines 204, 305, 309 (language/reference): reader-facing prose called the interactive figure "the widget" ("The shear … in the widget", "The rotation in the widget", "For the widget's 60°"), a word the reader is never given; the lesson introduces it as "the figure below". Now "the interactive figure", "the interactive figure", "the figure's 60°".
- Problem `principal-moment`, solution (markup, coordinator's list): `\sqrt{ {{half:4}}^2 + {{P}}^2 }` now `\sqrt{ ({{half:4}})^2 + {{P}}^2 }` (half is negative whenever Ixx < Iyy); checked on 8 variants.
Left for the editor:
- Problem `complex-eigen-meaning`: its second wording is general ("Explain … why a linear system is stable if and only if all its eigenvalues have negative real parts. What does a complex pair do?") but the single model answer and the third rubric line are written for the first wording's numbers ("a sinusoid at ω = 3 rad/s … envelope $e^{-0.5t}$", "here −0.5", "here 3 rad/s"). A learner who draws the second wording is shown numbers the question never gave. Needs either a second solution or a general one; not a one-sentence fix, so left.
Recomputed and agree: A(1,1) = (3,3), A(1,−1) = (1,−1); the power table (2,1), (5,4), (14,13), (41,40), (122,121); thermal example λ = −2, −4 and its x1, x2; rotation eigenvalues 0.5 ± 0.866j at the widget's 60°; inertia example 9 and 4, axes (2,1) at 26.6° and (1,−2); discriminant identity (a−d)² + 4b².

## first-order-odes
Read: all (prose, both figures with captions, alt texts and SVG labels, the ode-first-order-response widget's sliders and dashed tangent, all 9 problems sampled)
Fixed:
- Line 156 (reference): said "(The line is the dashed one in the figure.)" in the section "Reading the response", which has no figure; the dashed tangent is drawn in the interactive figure at the end of the section before. Now "(The line is the dashed one in the interactive figure of the last section.)"
Left for the editor:
- Problem `cooling-part` has no `require`, so some draws put the measurement after the target: with t1 = 300 s, τ = 150 s, T0 = 400 °C the part "reads 71.4 °C after 300 s" and is then asked when it "reaches 100 °C" (answer 234 s, before the reading). The answer and solution are still right, the wording is just odd. A `require: T1 > T2 + 20` (or similar) would remove those draws; I may not add one.
- Problem `settling-time`, last line of the solution: "In time constants that's $-\ln(0.1) = 21.18/9.2$, which you can compare with the table." The quotient is not evaluated (a placeholder cannot hold an expression), and the table it points to has rows for 95% and 99% only, not for the 90% and 98% draws. Needs a derived value (`tt / tau`) to print the number; I may not add one.
- Symbols reused inside the lesson: in "Separable equations beyond the exponential" the tank uses $h$ (depth), $A$ (tank cross-section) and $T$ (time to empty), after $h$ (heat-transfer coefficient), $A$ (surface area) and $T$ (temperature) in the first three sections. $h$ and $A$ are redefined in words where they reappear; $T$ for the emptying time is not ("Set $\sqrt h = 0$ and solve for $t$: $T = …$"). Not ambiguous in context, so left.
- `read-from-ode` prints "$1\,\dot x + 0.5\,x = 16$" when c draws 1, and `ramp-lag-error` prints "which is $1\tau$" when k = 1. Cosmetic.
Recomputed and agree: the 36.8/13.5/5.0/1.8/0.67% table; 0.693τ, 3.0τ, 4.6τ; example τ = 120/0.728 = 165 s and t = 441 s ≈ 7.3 min; tank algebra to T = (A/a)√(2h0/g); integrating-factor example including the by-parts integral and the substitution check; 100 K lag for τ = 2 s at 50 K/s; 3τ, 3.9τ, 6.9τ in `five-tau`.

## second-order-odes
Read: all (prose, both figures with captions, alt texts and SVG labels, the ode-root-locations widget's sliders and caption, all 9 problems sampled; cross-checked against the oscillations lesson it cites)
Fixed:
- Line 228 (language/reference): said "The left panel of the widget plots the roots…"; now "The left panel of the figure above plots the roots…" ("widget" is the authors' word; the reader has only been shown a figure).
- Line 411 (reference, warning box in "Choosing ζ"): said "the radius of the circle in the figure", but that section has no figure; the circle is in the root-plane figure two sections back. Now "the radius of the circle in the root-plane figure".
Left for the editor:
- Problem `slow-time-constant` (tolerance 3%) asks for "the time constant of that slow decay" of "a heavily damped system", and the section has just taught $\tau \approx 2\zeta/\omega_n$. A learner who answers with that approximation is marked wrong for the draws ζ = 1.5, 2, 2.5 (it is 15%, 7% and 4.4% high) and right for ζ ≥ 3 (2.9% at ζ = 3, 1.0% at ζ = 5). The hint does point at the exact root, so this may be intended; if not, the prompt could say "from the exact root".
Recomputed and agree: ζ = c/(2√(km)); slow root at ζ = 3, −0.172 vs −0.167; the te^{rt} check; example ω_n = 20, c_crit = 80, ζ = 0.2, σ = 4, ω_d = 19.6, B = 1.02, period 0.32 s, e^{−4} = 1.8%; σT_d = 1.28 and peak ratio 28%; c1, c2 formulas; 5% overshoot at ζ = 0.7 (4.6%); ω_d below ω_n by 0.5% at ζ = 0.1 and 29% at ζ = 0.7.

## forced-response
Read: all (prose, both figures with captions and alt texts, the frequency-and-step-response widget's sliders, readouts and caption, all 8 problems sampled; cross-checked against the oscillations and second-order lessons it cites)
Fixed: nothing
Left for the editor:
- Problem `pogo-detune`: two different questions share one model answer. A learner who draws the second wording ("Why can a force that's very small compared with an engine's thrust still damage a structure?") is shown a solution that opens "Take the two proposals first. The drive is at r = 5.2/5 = 1.04…" and three rubric lines about proposals and frequencies (5 Hz, 5.2 Hz, 6.5 Hz) that their question never mentioned; only the second paragraph and the fourth rubric line are theirs. The physics of both halves is right (gains 11.9, 10.9 and 2.78 recomputed). Splitting it into two problems needs a new id, so it is the editor's call.
- Line 332 gives structural damping as "of order 0.5–2%" (Q of 25 to 100); the table in second-order-odes (line 400) gives "0.01–0.05" for "metal structures and tanks". Both are hedged as orders of magnitude and overlap, so left, but they are not the same range.
Recomputed and agree: the whole step-response table by integrating the exact response (overshoot 72.9/52.7/37.2/16.3/4.6/0 %, rise 1.1/1.2/1.3/1.6/2.1/3.4, 2% settling 38.4/19.6/11.2/8.1/6.0/5.8); ln 50 = 3.9; pitch-loop example 4.6%, 10.46°, ω_d = 1.43, t_p = 2.2 s, t_s = 2.9 s; the 21° lead in the phasor figure at r = 0.6, ζ = 0.2; D_min = 4ζ²(1 − ζ²); thrust-oscillation example 0.05 mm, 2.5 mm, 126 rad/s, 39.5 m/s², gain 5.2 at r = 0.9, 0.8 s ≈ 16 cycles. Apollo 13 centre-engine shutdown and the ~5 Hz first-stage pogo are as the histories give them.

## state-space
Read: all (prose, both figures with captions, alt texts and the mode-split SVG labels, the state-phase-portrait widget's presets, sliders and time plot, all 9 problems sampled; link targets feedback, state-feedback, rocket-stability checked to be the lessons the words describe)
Fixed: nothing
Left for the editor: nothing
Recomputed and agree: 3 + 3 + 4 + 3 + 1 = 14 states; Fℓ/I = 30,000 × 3.0 / 9,000 = 10 s⁻² (test-rocket figures as in AUTHORING §9); det(A − λI) for the mass-spring-damper; trace/determinant test including the complex case; door closer λ = −1, −2, eigenvectors [1, λ], c1 = 2, c2 = −1, x = 2e^{−t} − e^{−2t}, and the caption's split (2, −2) + (−1)(1, −2) = (1, 0); `critical-gain` K_p = (a + (bK_d)²/4)/b; `oscillation-period` always complex over its ranges (bc ≥ 4 > (a − d)²/4); `mode-weights` c1, c2.

## glossary-math-1.yaml (45 entries: complex numbers, matrices, eigenvalues, first- and second-order ODEs, forced response)
Read: all
Fixed:
- Line 111, `rotation-matrix` short (consistency): "counter-clockwise" now "counterclockwise". It was the only hyphenated spelling in the whole of `content/` (1 against 23), and the lessons that link the term write "counterclockwise".
Left for the editor: nothing
Checked against the lessons: every formula and number quoted in an entry agrees with the lesson that teaches it (63/95/99% at τ, 3τ, 5τ; 4.6% overshoot at ζ = 0.7; 4/(ζω_n); peak ≈ 1/(2ζ); 2×2 inverse; 3×3 expansion; double root at −ω_n).

## glossary-math-2.yaml (27 entries: Fourier, linearization, probability, optimization; the lessons that own these terms are in another batch)
Read: all
Fixed: nothing
Left for the editor: nothing
Checked against lessons 11 to 14 where an entry quotes a result: square wave b_k = 4A/(πk) (fourier line 84), δ̇ = Aδ + Bμ notation (nonlinear-linearization line 168), 68/95/99.7% and σ/√N (probability-noise), λ = df*/dc, λ = 2/r for the closed cylinder (re-derived: 2πr = λπr² gives 2/r, with h = 2r), α < 2/λ_max and (κ − 1)/(κ + 1) (optimization lines 222, 245, 277). The en dash in "time–frequency trade-off" follows the house pattern for compound terms (Runge–Kutta, Stefan–Boltzmann).

## Notes that reach beyond this batch
- "the widget" as a reader-facing word. I replaced it in my lessons (eigenvalues ×3, second-order-odes ×1). It also appears in prose in files that are not mine: `03-propulsion/12-engine-cooling.md:182`, `10-orbits/10-perturbations.md:260`, `03-ascent-guidance.md:56` ("the widget further down"), `10-laser-physics.md:192` ("the clamping you saw in the widget"). Elsewhere the book says "the figure".
- `bun scripts/content.ts sample <lesson> --problem <id> --n 6` prints the prompt and answer of all six variants but the hints and solution of variant 1 only (scripts/content.ts, `if (k === 0)`). So it cannot show whether a solution reads right for a negative draw. To check the parenthesis fixes I printed full solutions for eight seeds with a scratch script, docs/proofread/reports/math-1-tmp/sol.ts (usage: `bun sol.ts <lesson> <problem> [n] [substring]`, run from the repo root; it only reads).
- Three self-graded problems give two alternative wordings one shared model answer that is written around the first wording: `eigenvalues/complex-eigen-meaning`, `forced-response/pogo-detune`, and more mildly `linear-algebra/singular-meaning`. If this pattern is common in other batches it may deserve one decision for the whole book.

## Totals
8 lessons and 2 glossary files read in full. 17 edits in 6 files: language 5, reference 4, consistency 2, correctness 1, markup 5. `bun run check --lesson <id>` gives 0 errors, 0 warnings for all eight lessons, and `bun run check --part math` gives 0 errors, 0 warnings.
