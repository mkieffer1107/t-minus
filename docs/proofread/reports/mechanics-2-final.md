# mechanics-2: finishing pass

Batch: rotational-dynamics, oscillations, fluids, thermo-gases, thermo-processes, glossary-mechanics-b.yaml, and the drawings those lessons show.
Brief: `briefs/7-finishing-pass.md`. "False" counts are variants whose printed line does not hold for the numbers printed in it, out of every variant the problem can draw.

## rotational-dynamics (finished)

Consistency findings applied:
- notation-within N3 ($L$ is the rod's length, then the angular momentum). Three edits: "the twin of momentum is the [[angular-momentum]] (a new use of $L$: we're finished with the rod's length)"; recap "a rod of length $L$"; recap "Angular momentum $L = I\omega$ …". The optional fourth too: in the yo-yo derivation "plus the cable length $\ell$ along the tangent", since $\ell$ was the gimbal lever arm until then and was not introduced again.

Edits of the last pass repaired:
- `gimbal-torque`: the check line printed the angle to six figures ("$\delta = 0.0523599$") and left the product to the reader. It now shows the product from the given numbers, true in every variant: "$F\ell\delta = 580 \times 11.5 \times 3 \times \pi/180 = 349.2$ kN·m".
- `pitch-time`: torque printed to six figures with a trailing zero ("942.370 N·m"). Now τ to five, α and θ to four, and the last step with ≈ ("√(2 × 0.1745/0.1047) ≈ 1.83"). τ/9,000 = α holds in all 990 variants; the last step is within one unit of the last figure in all of them.
- `deployment-energy`: spin rates to six figures ("2.09440 rad/s"). Now five, and ≈ for the two energies. The difference was printed to four figures although it is the difference of two numbers rounded to four, so "1535" and "1024" were followed by "K₁ − K₂ = 511.8" (280 of 702 variants disagreed with the two energies above them, by up to 8 units). It is now "≈ 512".
- `hinge-release`: "If the latch releases, what is its angular acceleration" read as the latch's. Now "the strongback's".
- Kept, and read in place: the 2.5° sentence in the worked example, "pivot" in `hinge-inertia`, "the size we found in the puzzle".

Checked and left: `pitch-time` stays beside its worked example, as the editor argued. Every number in the prose and the worked example was recomputed. The three drawings agree with the text (geometry of the gimbal drawing checked: ℓ sin δ, sense of rotation; direction of spin and of the weights in the yo-yo drawing).

`bun run check --lesson rotational-dynamics`: 0 errors, 0 warnings. The scanner's one remaining line is a unit statement ("1 rpm = 2π/60 rad/s").

## oscillations (finished)

Consistency findings: none.

Edits of the last pass repaired:
- `spring-frequency`: ω to six figures. Now four, and "f_n = ω_n/2π ≈" to three, as the other frequencies of the lesson are given (within one unit in every variant).
- `decay-cycles`: the per-cycle factor to six figures. Now five, with ≈ on its N-th power (worst miss 0.55 of a unit in the last figure; four figures reach a full unit at N = 20).
- `slosh-cylinder`: "Start with the depth correction, since it's a single number: tanh(…) = tanh(0.7364)" never gave the number, and the next line printed "tanh(·)". It now prints it ("≈ 0.6270") and multiplies by it. New display-only `depth: tanh(arg)`; the last step has ≈ (at most 0.91 of a unit).
- Kept, and read in place: the Apollo 13 sentence, "raises it by a factor of about √3", the $j$ gloss, `slosh-cylinder` in the pendulum section (nothing points to its old place), `resonant-amplification`.

Other:
- Prose, the slosh pendulum: "L ≈ 0.99 m" and "√(9.807/0.99) ≈ 3.14" (that root is 3.147). Now "L = 1.83/1.841 ≈ 0.994 m" and "√(9.807/0.994) ≈ 3.14" (3.141).
- Every formula, derivation step and number recomputed; the three drawings agree with the text.

`bun run check --lesson oscillations`: 0 errors, 0 warnings. Scanner: clean, prose and problems.

## fluids (finished)

Consistency findings: thermal D4 (methane 422 kg/m³) was already in place. Nothing to change.

Edits of the last pass repaired:
- `injector-sizing`: the flow per orifice was printed with trailing zeros ("0.50000 kg/s") and the area to six figures ("1.25664×10⁻⁵ m²"). Now "0.5" and "1.2566×10⁻⁵", with ≈ on the pressure drop (71 of 1,680 variants miss the last figure, by at most 0.79 of a unit).
- Kept, and read in place: the upper-stage sentence of the opening, "its worst moment is whenever the depth times the g-load is largest", √10,520 ≈ 103, "An injector for RP-1", the `drain-speed` prompt.

Other:
- `bernoulli-limits` solution gave friction as the whole reason why the discharge coefficient is below one. For an orifice the narrowing of the jet counts at least as much, as turbopumps-feed says ("It narrows just past the sharp edge, and it loses a bit to friction"). Now "which is part of the reason the discharge coefficient is below one (the jet also narrows as it leaves the hole)".
- The drawing of the slab stood between "integrate from the surface … down to a depth $h$:" and the key box with $p = p_0 + \rho g h$ that the colon announces. It now stands directly under $dp = \rho g\,dz$, the balance it shows.
- "$10^6/2942$" → "$10^6/2{,}942$", as the same line prints it a moment earlier.
- All numbers recomputed; both drawings agree with the text.

Left: 9.80665 in `hydrostatic-head` and `tank-head-at-g` (every variant true; 9.807 would make 1 in 150 to 200 false). `feedline-speed`: 2 of 912 near-ties.

`bun run check --lesson fluids`: 0 errors, 0 warnings. The scanner's remaining lines are unit statements (Pa to bar, psi to Pa).

## thermo-gases (finished)

Consistency findings applied: constants D5, air 28.97 → 28.96 g/mol (the table and "28.96/4.003 ≈ 7.2"). Nothing else in the lesson or its problems was computed from it; R = 287 stands.

Edits of the last pass: all three read well in place. "(the specific impulse lesson quotes that figure)" is true (that lesson gives about 10 MJ/kg for methane and a little under for kerosene). `why-light-gas` is the next problem the reader sees after "The problem below puts a number on it". Nothing to repair.

Printed arithmetic (nobody had done this lesson):

| Where | Printed before | Printed now | False before → after |
|:--|:--|:--|:--|
| `heat-rigid-tank` | "(1)(742.1)(50) = 37.10 kJ"; c_v "296.8/0.4 = 742.1" (742.0) | "(1)(742.1)(50) J ≈ 37.10 kJ"; "c_v ≈ 742.1" | 7,040/7,040 (unit step; 1 in 8 also in the last figure) → 0 |
| `enthalpy-of-exhaust` | "(3541)(3000) = 10.6 MJ/kg"; "√(2h) = 4.72 km/s" after h = 11.2 (gives 4.73) | "(3541)(3000) J/kg ≈ 10.6 MJ/kg"; "≈ 4.7 km/s" | 189/189 → 0; the speed 23/189 → 1/189 (a tie) |
| `tank-gas-mass` | "(20×10⁵)(0.55)/((2077)(320)) = 1.65" (1.655) | ≈ | 392/14,400 → 0 (at most 0.61 of a unit) |
| `specific-r` | "8.314/(16.04×10⁻³) = 518.4" (518.33) | ≈ | 1/5 → 0 |
| `find-molar-mass` | R as "420.0" | "420" | trailing zero only |
| Prose, enthalpy section | "2,268 × 3,500 = 7.9 MJ/kg"; "√(2 × 7.9×10⁶) ≈ 4 km/s" | "2,268 × 3,500 J/kg = 7.9 MJ/kg"; "√(…) m/s ≈ 4 km/s" | 2 → 0 |

Other:
- "it neither dissolves in nor reacts with cryogenic propellants" (helium) → "it hardly dissolves in cryogenic propellants and doesn't react with them". Its solubility is small and not zero: under 0.3% (mole fraction) in liquid hydrogen, oxygen and methane at propulsion conditions, in "Empirical Correlations for the Solubility of Pressurant Gases in Cryogenic Propellants", https://core.ac.uk/works/15262606. The figure is from the paper's abstract as a search engine quotes it; the site refused a direct fetch, so I have not read the paper.
- "this accounts for most of the advantage of hydrogen engines" → "accounts for the advantage". By the lesson's own numbers the molar mass alone gives a factor 1.35, more than the 1.29 of the opening table, and `why-light-gas` says so.
- All other numbers recomputed; both drawings agree with the text.

Left: nothing.

`bun run check --lesson thermo-gases`: 0 errors, 0 warnings. The scanner still lists the J → kJ, J/kg → MJ/kg and kg/mol → g/mol lines, because it compares bare numbers; each side now carries its unit.

## thermo-processes (finished)

Consistency findings: none asks for a change (engines 16 lists the F-1's 2.6 km/s, which agrees with the rest of the course).

Edits of the last pass: 0.4642 is right in all four places (1,625 K, 2,920 m/s, 54%). "A sample of …" reads well for all three gases. The interactive figure has the two sliders the text names. `why-not-all` sits at the end of the section that answers it, and nothing points to its old place.

The editor's open question about `isentropic-temperature` (nitrogen with γ = 1.4 at 3,400 K) is settled in the file as it stands: each gas has its own range (helium 300–1,300 K, nitrogen 300–800 K, exhaust 1,500–3,500 K). No edit by me.

Printed arithmetic. The scanner found nothing here; these two came from reading the samples:
- `chamber-pressure-gain`: k was printed as 0.1304 and the brackets worked out from the exact k, so a reader who used the printed k missed the last figure in 30 of the 54 bracket lines (by up to 1.25 units). The gain to three figures did not follow from the printed brackets in 5 of 27 variants, and the ratio itself was never shown. Now "k = (1.15−1)/1.15", "√(0.4990/0.4254) = 1.083 ⇒ gain = 8.3%", true in all 27. New display-only `ratio: sqrt(fb / fa)`.
- `exit-velocity`: the last line was "√(2γ/(γ−1) R T₀ […]) = 2612 m/s", with a literal "[…]" and no numbers. Now "√(2(1.25)/(1.25−1) (377.9)(3000)(0.6019)) ≈ 2612 m/s" (717 of 5,670 variants miss the last figure, by at most 0.82 of a unit).

Other:
- `why-not-all`: the rubric and the solution said that every loss, diverging flow included, creates entropy. Flow that leaves at an angle loses thrust because part of its velocity points sideways, not by creating entropy. The rubric's bracket is gone and the solution now separates the two.
- "The gas gets through a nozzle in a few milliseconds" → "in a millisecond or two". One or two meters at 1 to 3 km/s takes about 1 ms, and injection-ignition gives 1.5 ms for the stay in the chamber.
- "sending it round again" → "around again".
- Every derivation step and number recomputed; both drawings agree with the text (bar heights checked against 7.22, 0.72, 3.68 and 4.25 MJ/kg).

Left: nothing.

## glossary-mechanics-b.yaml (finished)

Consistency finding applied: earth-sun-moon D4, "| Moon | $4.905\times10^{12}$ |" → "$4.903\times10^{12}$". Nothing else in the file is computed from it; the Moon's escape speed stays 2.4 km/s (2.376).
Edits of the last pass: a header comment only, correct.
Every number in the file recomputed (89% of gravity at 400 km, 62.6 MJ/kg, 6%, 11.2, 10.85 and 5.0 km/s, 7.91, 7.67 and 3.07 km/s, 12.5 kN·m). Nothing else to change.
The editor's question about underscores in `aka` was settled centrally.

`bun run check --part mechanics` (after all edits of this batch): 0 errors, 0 warnings.

## Totals

- Lessons finished: 5 of 5, and the glossary. Not finished: none.
- Consistency findings: 7 name this batch. 3 applied (notation-within N3, constants D5, Moon D4); 4 needed no edit here (engines 16, 19 and N1, thermal D4).
- Edits of the last pass repaired: 8 (4 in rotational-dynamics, 3 in oscillations, 1 in fluids).
- Problems whose printed arithmetic was fixed: 14 (3, 3, 1, 5, 2 in course order). Text corrected in 3 more: `hinge-release`, `bernoulli-limits`, `why-not-all`.
- No id, heading, answer, unit, level, `quick`, tolerance, parameter or case was changed. Two display-only derived values were added: `depth` in `slosh-cylinder`, `ratio` in `chamber-pressure-gain`.

## Changes wanted in files that are not mine

- `content/03-propulsion/15-throttling-gimbaling.md` (≈L53): "We want this the other way round, the drop that goes with a given flow." → "We want this the other way around, the drop that goes with a given flow." (RULINGS, "Words".)

For information, no change needed: the fluids lesson gives $C_d \approx 0.6$–$0.8$ and turbopumps-feed (≈L312) "between about 0.6 and 0.9". The ranges overlap and both are right for different orifices.
