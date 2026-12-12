# Review, chunk math-1

Five lessons of Mathematics for Engineers, read in full (prose, think blocks, examples, every problem's prompt, hints and solution, captions). None is in the list of writers' corrections of 12 December. These five were rewritten before the Opus batches and were already read once by the editor; I found no physics or arithmetic errors. Each problem was sampled with `bun scripts/content.ts sample <id> --n 1` (one variant each, not two; generation is deterministic and the templates are symbolic, so I checked the templates against the variant instead). I did not see the widgets run; I read their source for the presets and labels the text mentions.

## approximations   verdict: good
Physics: recomputed the gravity table (exact and linear at 10, 100, 400, 2,000 km, and 200 km in the think block: all digits match), the predicted error $3(h/R)^2 = 0.0118$ against the table's 0.0109 and the next term $\approx 4(h/R)^3 \approx 0.001$ that accounts for the difference, the 0.13% at $5^\circ$ (0.127%), the $\delta^2/2$ = 0.38% axial loss, the orbit example ($T = 5{,}556$ s at 6,780 km with $\mu = 3.986\times10^{14}$; $\Delta T = 1.23$ s per km; the 9 km per lap is $3\pi\,\Delta a = 9.4$ km), the 57 in the radians warning, the 6° steering numbers. Derivations of the tangent line, the Taylor coefficients, $g''$, the sine series and the binomial route to $1 - 2h/R$ all check. Every problem template and its solution checks; `period-change`'s "between 1.2 and 1.3 s for every kilometer" holds over its whole 6,700 to 7,400 km range (1.22 to 1.28).
Corrections list: not in it.
Prose: Reads well, in the voice, with the error-from-the-first-neglected-term idea tested on the gravity table, which is the best moment in the lesson. Nothing that needs rewriting. Line 373, "like quoting eight significant figures in a Fermi estimate", is the lesson's one simile and earns its place.
Figures: fine. Both SVGs agree with the text (small-angle drawing is labeled as drawn for 24°). The widget is introduced before it appears.
Fixed by me: nothing.
For the editor: nothing of substance. voice-lint's four "names an equation" flags are false alarms (each is "formula" used in the ordinary sense, with the formula on the page).

## complex-numbers   verdict: good
Physics: checked the shaker-table sum (3 + 4j, magnitude 5, phase 53.1°), the phasor-sum figure (at 20°: 2.82, −1.37, sum 1.45, and $5\cos 73.1^\circ = 1.45$), the atan2 warning (126.9° vs −53.1°), the general phasor-sum magnitude and its sign remark about $180^\circ - \varphi$, the vibration rule (1 mm at 10 Hz is 3.9 m/s² ≈ 0.4 g; at 100 Hz ≈ 40 g), the first-order lag ($1/\sqrt2$, −45°, one eighth of a cycle), the Euler-series argument and the angle-addition derivation. All problems check.
Corrections list: not in it.
Prose: Good. The "why does multiplication rotate" argument through $z_1z_2 = a z_1 + b(jz_1)$ is clear and complete.
Figures: the `euler-phasor` widget came before the paragraph that introduces it; moved the paragraph above it. Otherwise fine; the multiply SVG (2∠30°, 3∠45°, 6∠75°) matches the text.
Fixed by me: moved the widget below its introducing paragraph ("The figure below puts Euler's formula in motion").
For the editor:
- `product-angle` solution jumps straight to the sum, $\theta = 71.38^\circ$, without giving the two separate angles, and its "check it the long way… comes out the same" shows no numbers. Two derived values (`th1`, `th2`) and the product's real and imaginary parts would make it a worked solution. Not changed because it touches the problem's derived values.

## linear-algebra   verdict: good
Physics: checked the commutation think block ($SR$ and $RS$ as written, and which order each is), the rotation-matrix derivation, $R^TR = I$, the angle-addition check, the gimbaled-thrust example (30 kN at 75°: 29.0 and 7.8 kN), the determinant figure's numbers (box 4×3 = 12, minus 3, 2 and 2, leaves 5 = $ad - bc$), the 3×3 equal-columns check, the inverse derivation, the thruster example (126.6 N and 19.3 N, det = 1), and the widget presets the text names (Flip has det −1; Squash has columns (1, 0.5) and (2, 1), det 0, as the text says). All problems check, including the general thruster-allocation formulas for $F_1$ and $F_2$.
Corrections list: not in it.
Prose: Reads well; the box-subtraction route to $ad - bc$ and the "own up" about the drawing's sign assumption are good. One ambiguous "one pitched and then yawed" (no noun for "one").
Figures: fine. The grid widget is introduced right after it with instructions for each button, which works.
Fixed by me: "one pitched and then yawed" → "a spacecraft pitched and then yawed" (line 65).
For the editor:
- `gimballed-thrust` solution prints "$20\sin(65^\circ + 7^\circ) = 20\sin(65 + 7)^\circ$", the same thing twice, where the reader wants $20\sin 72^\circ$. Needs a derived `ang: th + dl` in the template.

## eigenvalues   verdict: good
Physics: checked the (2, 1; 1, 2) eigenpairs and the $A^n(1,0)$ table up to $n = 5$ (122, 121), the trace/determinant derivation, the thermal example ($\lambda = -2, -4$; time constants ½ and ¼ minute; the split of the matrix into a loss of 2 to the surroundings and a link of 1 is what makes the $(1,1)$ mode see no link), the rotation's eigenvalues $e^{\pm j\theta}$ (0.5 ± 0.866j at 60°, matching the widget's rotation preset), the 2×2 stability conditions and their justification, the mass–spring–damper matrix, the symmetric-discriminant proof, and the bracket example (9 and 4 kg m², axes (2, 1) at 26.6° and (1, −2), perpendicular). All problems check.
Corrections list: not in it.
Prose: Good; the diagonalization section says every step. Nothing stiff.
Figures: the `eigenvector-finder` widget came before the paragraph that tells the reader what to do with it; moved the paragraph above and added "In the figure below you can try this yourself." Both SVGs agree with the text.
Fixed by me: widget introduction moved before the widget.
For the editor:
- The note on spin stability says a rigid body spins stably about its largest or smallest axis, which is right for a rigid body, and then "why the choice of spin axis for a spacecraft matters". A real spacecraft dissipates energy (fuel slosh, flexing antennas), and then only the axis of largest moment is stable; Explorer 1 is the standard story. Worth a clause here or a pointer forward, since a reader may otherwise carry away "smallest axis is fine for a spacecraft". Not changed because it is a physical claim the attitude lessons may already handle in their own way.

## first-order-odes   verdict: good
Physics: checked the cooling derivation, the solution check by substitution, the remaining-gap and $t_f$ tables, the initial-slope argument, the nozzle-extension example (τ = 164.8 s, t = 441 s, and the halvings guess), the units of each τ in the systems table (J/K over W/K; F·Ω; kg over N·s/m), the rocket-equation integration, the tank (Torricelli, the $u = \sqrt h$ substitution, $T = (A/a)\sqrt{2h_0/g}$), the vent think block (τ ∝ volume; choking caveat), the integrating factor, the ramp solution and its check, the 100 K tracking error, and the five-tau numbers (2% → 3.9τ, 0.1% → 6.9τ). All problems check.
Corrections list: not in it.
Prose: The reference lesson for the voice, and it reads that way. One sentence had a dangling "These" ("These fade quickly when you don't use them", where the antecedent was "one equation"), now "Differential equations fade quickly…". The widget had no sentence saying what to do with it; added one.
Figures: the `ode-first-order-response` widget appeared with no introduction; added two sentences before it (it has sliders for τ, start and steady state, and the dashed initial tangent that line 154 refers to does exist in the widget). Both SVGs agree with the text.
Fixed by me: "These fade…" → "Differential equations fade…" (line 30); an introduction to the widget before line 110.
For the editor:
- Line 30 lists "the rocket equation" among places where "it comes back", "it" being the rate-proportional-to-gap equation. The rocket equation is separable but is not that equation, and the lesson itself later presents it as an example "beyond the exponential". Suggest dropping the rocket equation from that list or saying "the method comes back".
- `read-from-ode` renders "$1\,\dot x + 0.5\,x = 16$" when $c = 1$; harmless but slightly odd.

## Not checked
The widgets were not run (no browser, per the brief); I checked only the presets and labels the text relies on. Only one sampled variant per problem was read, with the templates checked symbolically.
