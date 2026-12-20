# math-1: editor's report

Files: content/02-math/01-approximations.md … 08-state-space.md, glossary-math-1.yaml, glossary-math-2.yaml.
First reader's report: proof/math-1.md.

(Written as I go, one section per lesson.)

## approximations
Open items:
- L47 `g_0 = \mu/R^2` "is the value at the surface (both from the gravitation lesson)": SETTLED, fixed. The gravitation lesson calls $\mu/R^2$ $g_\text{surface}$ (gravitation L77, L81, L94; glossary-mechanics-b L20) and says outright (L102) that "in this course $g_0$ is a fixed conversion constant" (9.80665), as AUTHORING §9 does ("Standard gravity $g_0$ … local gravity is $g$"). This lesson used $g_0$ for $\mu/R^2 = 9.82$ throughout, and its table really is $g(h)/g(0)$: exact 10 km value $(6371/6381)^2 = 0.99687$, which with $g_0 = 9.80665$ would be 0.99823. So the source claim was false and the symbol clashed with §9. Fix: every `g_0` in the lesson (16, on L24, 47, 51, 53, 60 table header, 180, 182, 186, 188, 434) is now `g_\text{surface}`, the gravitation lesson's own name. No number changes; L47 now says what the gravitation lesson says. (Frontmatter `notes` keep "g0"; not reader-facing.) The Taylor widget uses $(1+x)^{-2}$, no $g_0$, so nothing else disagrees.
- L302 (now L327) "we'd have needed eight-digit arithmetic": LEFT. With 7-digit arithmetic each $T$ carries an error of a few $\times 10^{-7}$ (≈ 0.002 s), so the difference comes out 1.23 ± 0.004; with 6 digits ±0.04. Seven would do, eight is a safe round figure for "a lot of digits"; not wrong, taste.

Problems moved (whole and unchanged):
- `small-angle-limit`: from after the recap (section "When an approximation can be trusted") to the end of "A few series worth knowing". Its skill, relative error of $\sin\theta \approx \theta$ is $\theta^2/6$, is the think block of that section (the 0.13% at 5° derivation); its hint and solution repeat that block.
- `steering-is-cheap`: from after the recap to the end of "Standard small-quantity approximations", which has the gimbal paragraph (8.7% side force, 0.4% axial loss at 5°) and the intuition box "Cosine losses are second order" that the problem asks the learner to explain.
- Left `small-burn-error` after the recap: it combines the $e^{-x}$ series, the binomial approximation and "how big is the neglected term next to what you kept", which is the last section's first question; no single earlier section is clearly its home.
Other checks: no prose points at a problem; 2 quick problems; no raw subscripts outside math; `percent-sensitivity` prints negative powers as "-2 \times 1.5" (leading sign, reads right).
`bun run check --lesson approximations`: 0 errors, 0 warnings.

## complex-numbers
Open item:
- `phasor-sum` prints "$x_2 = 1\cos(\omega t + 160^\circ)$" and "$2 + 1\cos 160^\circ$" when A1 or A2 draws 1: LEFT. Mathematically right and unambiguous; removing those draws would need a range change or a `require` that is not "wrong", only cosmetic.
Placement: all 8 problems sit in the section that teaches them (`why-complex`, a synthesis of phasor bookkeeping and $d/dt \to j\omega$, stays in the last section). No prose points at a problem; signed placeholders already parenthesized (`second-quadrant-angle`, `phasor-sum`). Nothing changed.

## linear-algebra
Open items:
- `singular-meaning` (two wordings, one solution that opened "With parallel thrusters…"): SETTLED, solution reworded so it reads under both. It now starts from the general fact ("A matrix with $\det A = 0$ has its two columns along one line, and two thrusters pointing the same way give exactly that…"), argues with $A\mathbf x$ as a combination of the columns, and keeps the thruster reading in one parenthesis ("for the thrusters, infinitely many ways to split the force between them"). Rubric was already general; unchanged.
- `product-entry` last line "There's no reason for the two to be related, and in general $AB \neq BA$": SETTLED, fixed by deleting ", and in general $AB \neq BA$". The sentence compares two entries of the same product $AB$, which says nothing about $BA$; a learner could take the bottom-left of $AB$ for something about $BA$. Non-commutativity is shown in the lesson's think block and recap, so nothing is lost. Sampled: "…is $0$. There's no reason for the two to be related."
Placement: all 8 problems in their teaching sections. No prose points at a problem.
`bun run check --lesson linear-algebra`: 0 errors, 0 warnings.

## eigenvalues
Open item:
- `complex-eigen-meaning` (wording 1 gives $-0.5 \pm 3j$; wording 2 asks generally why stability needs negative real parts; the one solution and rubric line 3 used wording 1's numbers): SETTLED, reworded. The solution now opens with the general argument (sum of modes; real $\lambda$ decays if $\lambda < 0$; a complex pair is a sinusoid at $\omega$ in an envelope $e^{\sigma t}$; one positive real part makes the response grow) and then works the case "With eigenvalues $-0.5 \pm 3j$, …" with the original numbers (period 2.1 s, envelope time constant 2 s, gone in about 10 s). Rubric line 3 is now general with the example in parentheses: "The real part $\sigma$ sets the decay, with envelope time constant $1/|\sigma|$, and $\omega$ the rate of oscillation (for $-0.5 \pm 3j$, 2 s and 3 rad/s)". Lines 1–2 were already general.
Problem moved:
- `complex-eigen-meaning`: from "Principal axes: eigenvectors of symmetric matrices" (nothing there about complex eigenvalues or stability) to the end of "What the eigenvalues say: decay, growth, oscillation", which teaches exactly its content (complex pair → oscillation in an envelope, the stability test).
Other placement: the other 7 problems are in their teaching sections. No prose points at a problem.
`bun run check --lesson eigenvalues`: 0 errors, 0 warnings.

## first-order-odes
Open items:
- `cooling-part` has no `require`, so the reading can come after the target: SETTLED, added `require: T1 > T2 + 20`. Working: over the 2,673 equally likely draws (9 T0 × 11 τ × 9 t1 × 3 T2), 90 (3.4%) have T1 ≤ T2, i.e. the part has already passed the target before it is measured (T0 = 400 °C, τ = 150 s, t1 = 300 s, T2 = 100 °C: "reads 71.4 °C after 300 s", answer 234 s); 47 more (1.8%) have the reading within 20 K above the target, where the answer is within $0.22\tau$ of t1 and "t2 = t1" can score. With the require every draw has $t_2 \ge t_1 + \tau\ln(1.25) = t_1 + 0.22\tau$. Answer, ranges and tolerance unchanged; the rejected draws are re-drawn (5.1% of seeds get a different variant). 12 sampled variants all read sensibly.
- `settling-time` last line printed an unevaluated quotient "$-\ln(0.1) = 21.18/9.2$": SETTLED. Added a display-only derived value `ntau: -ln(q)` (changes no draw: derived values are computed after the parameters) and the line now reads "In time constants that's $-\ln(0.1) = 2.30$, which you can compare with the table." Sampled for all four p: 2.30, 3.00, 3.91, 4.61 (90/95/98/99%). The 90% and 98% values are not rows of the $t_f$ table but sit between rows of the gap table above it (13.5%/5.0% and 5.0%/1.8% remaining), so "compare with the table" holds for every draw.
- Tank section reusing $T$ (temperature in the first three sections) for the emptying time, never named: SETTLED, "solve for $t$: $T = \sqrt{h_0}…$" now "solve for $t$: $t_\text{empty} = \sqrt{h_0}…$". $h$ and $A$ are re-defined in words where the tank starts, so left.
- `read-from-ode` "$1\,\dot x$" (c = 1) and `ramp-lag-error` "$1\tau$" (k = 1): LEFT, cosmetic and correct; avoiding them needs a range change.
Other fix (found while checking the `g_0` rename):
- `cooling-part` solution formula "$\tau = t_1/\ln(g_0/g_1)$" used $g_0$, $g_1$ for the excess temperatures without ever naming them, and $g_0$ is standard gravity everywhere else (AUTHORING §9). Now "$\tau = t_1/\ln\big[(T_0 - 20)/(T_1 - 20)\big]$", in the lesson's own notation ($T_0$, as in the nozzle-extension example) and the hint's "$T - 20$". The numbers after it are unchanged; sampled: "$= 240/\ln(530/159.6) \approx 200\,\text{s}$".
Problems moved:
- `first-order-solution` (write $x(t)$ for $\tau\dot x = x_{ss} - x$): from "Separable equations beyond the exponential" (rocket equation and draining tank, explicitly *beyond* the exponential) to the end of "Solving for the gap", which derives exactly this solution; the problem's solution retraces that derivation.
- `five-tau` (what "settled after 4τ to 5τ" means, 99.3% at 5τ, $t = -\tau\ln(\text{tolerance})$): from "Inputs that change with time" to the end of "Reading the response", which has the gap table, $t_f = -\tau\ln(1 - f)$ and the rule "call it settled after about 4τ to 5τ".
- Left `thrust-buildup` in "The same equation in different systems" (its table has the actuator-lag row; the full $x_0 \neq 0$ formula is in "Solving for the gap"; either home is defensible).
`bun run check --lesson first-order-odes`: 0 errors, 0 warnings.

## second-order-odes
Open items:
- `slow-time-constant` (3% tolerance; "a heavily damped system", in a section whose formula is the heavy-damping $\tau \approx 2\zeta/\omega_n$): SETTLED, prompt clarified. The answer (exact $1/[\omega_n(\zeta - \sqrt{\zeta^2-1})]$) is right, but the approximation is 14.6%, 7.2% and 4.4% high at ζ = 1.5, 2, 2.5 (2.9% at 3, 1.0% at 5), so 3 of the 8 ζ values mark the section's own formula wrong while the prompt does not say which is wanted. Prompt now ends "Working from the exact roots, what's the time constant of that slow decay?" (was "What's the time constant…"). Answer, tolerance, hint and solution unchanged; the solution still compares the approximation.
- Structural damping: this lesson's table said "$0.01$–$0.05$ | metal structures and tanks"; forced-response L332 says "of order 0.5–2% for welded or bolted metal structures"; the oscillations lesson (a prereq of both) says "Structural modes of a vehicle | about 0.005 to 0.05" (table L200, recap L378; L208 "At $\zeta = 0.005$ it would take dozens of cycles to fade") and glossary-mech-2 L172 says the same; tvc-control L301 says a first bending mode rings with "a damping ratio of only 1 to 2%". Full-scale test data fall below this table's lower bound: General Dynamics Astronautics report GDA63-0376, "Space Launch Vehicle Full-Scale Damping Tests" (1963, DTIC AD0429015, https://apps.dtic.mil/sti/pdfs/AD0429015.pdf; seen through a web search summary, the PDF itself refused the fetch), gives 0.57% to 2.14% of critical for the first cantilever mode of two Atlas-Agena vehicles. SETTLED: table row now "$0.005$–$0.05$", the course's range elsewhere; forced-response's "of order 0.5–2%" is then the typical band inside it, hedged as an order of magnitude, and left. "oscillates for tens of cycles" still fits: at 0.005 the envelope falls to $1/e$ in 32 cycles, at 0.05 in 3.2 (2% in 125 and 12.5).
- "Several prompts, one solution": `door-closer` (door closer / landing leg) ended "a very stiff damper hardly gives, so it passes the impact force straight into the structure", which has no meaning for the door. Now "…so a sudden load on it, a landing or a hard shove on the door, goes straight into the structure." `zeta-from-mck`'s two wordings share a generic solution: fine.
Placement: all 8 problems in their teaching sections. No prose points at a problem.
`bun run check --lesson second-order-odes`: 0 errors, 0 warnings.

## forced-response
Open items:
- `pogo-detune` (wording 1: compare two fixes for a 5 Hz mode driven at 5.2 Hz; wording 2: why can a small force damage a structure; one solution that opened "Take the two proposals first" and a rubric whose first three lines were about proposals and the fourth began "For the small-force question"): SETTLED, solution and rubric reworded, id and both prompts unchanged. Solution is now (1) the general argument (steady force a hundredth of thrust vs the same force at resonance, gain $1/(2\zeta) = 50$, half the full thrust's deflection; narrow peak, so work the gain out at the actual ratio), (2) "Take a launch vehicle whose first axial mode is at 5 Hz…, and two proposed fixes…" with the original numbers, (3) the designer's summary. Rubric: four criteria an answer to either wording should meet, each with the worked case's number in parentheses ("for a 5 Hz mode driven at 5.2 Hz, about 12 rather than 50"; "moving that mode to 6.5 Hz gives a gain of about 2.8"). Numbers recomputed: gain 11.88 at r = 1.04, ζ = 0.01; 10.92 at ζ = 0.02 (8.1% lower); 2.775 at r = 0.8; ratio 4.28; half-power width 2ζ = 2% of ω_n ("a few percent").
- L332 "of order 0.5–2%" vs second-order-odes table "0.01–0.05": SETTLED in second-order-odes (table now 0.005–0.05, the course's range); this sentence left, a hedged typical band inside it.
Other fix:
- L12 objective "Predict overshoot, rise time and settling time from ζ and ω_n" → "from $\zeta$ and $\omega_n$" (raw subscript outside math; objectives are rendered with the inline-math renderer, Lesson.tsx `<Inlines>`; other lessons already put math in objectives). The only such hit in the batch (scan of objectives, summaries, rubric lines, step titles, glossary `short`/`long`, table cells).
Problems moved:
- `steady-amplitude` (steady amplitude of a mass driven at Ω: r, gain, static deflection F0/k, X = gain × static) and `gain-expression` (write |X/U| in r and ζ): from "Three regimes and the resonant peak" to the end of "Sinusoidal forcing: the frequency response", after the phasor figure. That section derives $|X/U| = 1/\sqrt{(1-r^2)^2 + (2\zeta r)^2}$ with $U = F_0/k$ in its key box; gain-expression's solution retraces that derivation step for step and checks the r = 0, 1, ≫1 cases that section names; steady-amplitude needs only the formula and U.
- Left `peak-gain-to-zeta` in "Resonance and the role of damping" (peak ≈ 1/(2ζ) is stated in both "Three regimes…" and there; either is defensible) and `pogo-detune` there (its subject).
Placement otherwise: the step-response problems are in "Overshoot and settling time"; `spec-to-omega` in "A pitch loop to a specification". No prose points at a problem.
`bun run check --lesson forced-response`: 0 errors, 0 warnings.

## state-space
Nothing was left open. Placement checked: `stiffness-entry` in "Naming the velocity"; `third-order-entry` and `pitch-state-equation` in "The state as a point in a plane" (which says an $n$-th order equation has $n$ states and has the test-rocket pitch think block); `slowest-mode`, `oscillation-period`, `critical-gain` in "Stability from the trace and determinant"; `read-the-portrait` in "Phase portraits"; `mode-weights`, after the recap, belongs to the last section "Building the solution from modes". No prose points at a problem. Nothing changed. `bun run check --lesson state-space`: 0 errors, 0 warnings.

## glossary-math-1.yaml, glossary-math-2.yaml
Nothing was left open; nothing changed. Raw-symbol scan of `term`/`short`/`long` text: clean. No entry uses $g_0$ for surface gravity (the approximations terms live in glossary-math-a.yaml, not in this batch, and it writes $(R+h)^{-2} \approx R^{-2}(1 - 2h/R)$ with no $g_0$, so the rename leaves nothing inconsistent there).

## Checks over the whole batch
- `bun run check --part math`: 0 errors, 0 warnings (also each of the 8 lessons with `--lesson`).
- Every edited file compared with a copy taken before my first edit (scratch: proof/math-1-ed/orig/): no `## ` heading and no `id:` changed; the 7 moved blocks are byte-identical to the originals (complex-eigen-meaning differs only by the reworded solution and rubric line); parameter ranges untouched.
- Raw subscripts/powers outside math (objectives, summaries, rubric lines, step titles, table cells, glossary text): after the forced-response objective, none (proof/math-1-ed/rawsym.py). None sits in a `## ` heading.
- Negative placeholders: every problem in the 8 lessons rendered for 60 seeds and searched for "-3^2", "\times -3", "+ -3", "- -3", "-0", NaN (proof/math-1-ed/negscan.ts): no hit (one false alarm, "$-180^\circ$").
- Quick problems: at most two per lesson (approximations 2, complex-numbers 2, state-space 2, the rest 1). No prose in the batch points at a problem ("the figure below" only).

## Notes that reach beyond this batch (listed, not touched)
- "the widget" as a reader-facing word, from the first reader: 03-propulsion/12-engine-cooling.md:182, 10-orbits/10-perturbations.md:260, 03-ascent-guidance.md:56, 10-laser-physics.md:192.
- Structural damping: the course now says 0.005–0.05 in oscillations, glossary-mech-2 and second-order-odes, "of order 0.5–2%" in forced-response and "1 to 2%" in 09-control/12-tvc-control.md:301. All consistent; nothing to do unless someone wants one number.
- Shared model answers for alternative wordings: I rewrote the three in this batch (singular-meaning, complex-eigen-meaning, pogo-detune) as "general argument first, then the worked case introduced with its own numbers". The same pattern may exist in other batches.

## Totals
13 open items: 10 settled with an edit (approximations $g_0$ → $g_\text{surface}$; singular-meaning; product-entry; complex-eigen-meaning; cooling-part `require`; settling-time number; tank $t_\text{empty}$; slow-time-constant prompt; pogo-detune; the structural-damping range, by one edit to the second-order-odes table), 3 left with reasons (eight-digit arithmetic; "1\cos" in phasor-sum; "$1\,\dot x$"/"$1\tau$"). 7 problems moved in 4 lessons (approximations 2, eigenvalues 1, first-order-odes 2, forced-response 2). Other fixes: forced-response objective in math, door-closer wording for both prompts, cooling-part $g_0/g_1$ formula. Edited lessons: 01, 03, 04, 05, 06, 07; 02, 08 and both glossaries unchanged.
