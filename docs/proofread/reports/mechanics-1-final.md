# Finishing pass: batch mechanics-1

Files: content/01-mechanics/01-units-estimation.md … 07-gravitation.md, glossary-mech-1.yaml, glossary-mech-2.yaml, and the 14 drawings of these lessons.
Counts of the form "a/b → c/b" are variants whose printed line is false for the numbers printed in it, before and after, over every parameter combination (`tools/arith.ts`, plus my own counter for candidate formats). "=" is judged by rounding; "≈" is allowed one unit in the last figure shown.

## units-estimation

Consistency findings: one names this lesson (Falcon 9 burn time). It already says "two and a half minutes", nothing to change.
Last pass's edits: 2.7 → 2.8 t/s in four places, the significant-figures sentence and tank-length read right in place. Three edits repaired, because they printed constants to six and eight figures (RULINGS, "Printed arithmetic"):
- `isp-from-lbf`: "155,000 × 4.4482216 = 689474 N", "570 × 0.45359237 = 258.548", "÷ (… × 9.80665)" → "155,000 × 4.4482 ≈ 689,470 N", "570 × 0.45359 ≈ 258.55 kg/s", "689,470/(258.55 × 9.807) ≈ 271.9 s". 0/255 off by more than a unit.
- `lbf-to-newtons`: "× 4.44822 N/1 lbf = 2269 N" → "× 4.4482 N/1 lbf ≈ 2269 N". 0/332.
- `orbiter-impulse`: "80 × 4.44822 = 355.9" → "80 × 4.4482 ≈ 355.9". 0/39.
Unit steps:
- `psi-to-mpa`: "50 × 6895 Pa = 0.345 MPa" → "50 × 6895 Pa = 3.45×10⁵ Pa = 0.345 MPa" (new display-only derived `pa`). 90/90 skipped the step → 0.
- Prose, helium bottle: "3000 × 6895 = 20.7 MPa" → "3000 × 6895 ≈ 2.07×10⁷ Pa, or 20.7 MPa".
- Prose, Falcon 9 estimate: "280 × 10 = 2.8 km/s" → "= 2,800 m/s". `sig-figs-burn` solution: "348 × 9.8 ≈ 3.4 km/s" → "≈ 3,400 m/s".
Left: `tank-length` 6/1040 near-ties in the third figure (e.g. 270/13.203 = 20.4499, printed 20.5; the exact length is 20.4506). "We used one rough density and rounded π" stays, as the editor decided.

## vectors-kinematics

Consistency findings applied: earth-orbits D5 (the answer to the opening question is "close to the 7.67 km/s of the opening", it said 7.8, which is the cutoff speed in the sentence before the question). Latitude is already φ, and the Cape is already 409 m/s. British "round" → "around" in three places ("swing around", "goes around a smaller circle", "The pad goes around a circle").
Last pass's edits: checked in place. One repaired: `falling-orbit` prompt "fired horizontally from the surface of … (…), ignoring any atmosphere." → "… (…). Ignore any atmosphere."
Arithmetic:
- `coast-range`: "(350.0 + 1223)/9.81 = 160.4" (160.35) and "657.8 × 146.3 = 96.26 km (after dividing by 1000)" (96,236). Now components, root and time to five figures and ≈: "(239.41 + 1196.1)/9.81 ≈ 146.33 s", "657.78 × 146.33 ≈ 96,260 m, which is 96.26 km" (new display-only derived `rngm`). Time line 44/144 → 0 (three variants differ by one unit in the fifth figure, which ≈ allows); distance line 62/144 → 0.
- `falling-orbit`: "√(9.81 m/s² × 6371×10³ m) = 7.91 km/s" → "= 7906 m/s = 7.91 km/s" (new display-only derived `vm`).
- Prose: "ωR = 7.292×10⁻⁵ × 6,378 km ≈ 465 m/s" → "7.292×10⁻⁵ rad/s × 6.378×10⁶ m ≈ 465 m/s".
Also fixed:
- `projectile-explain` solution: "The bigger v_x is, the later and the farther away it hits the ground", straight after "a parabola in the flat-Earth model". In that model the time of fall does not depend on v_x, which is the point of the lesson. Now "The bigger v_x is, the farther away it hits the ground."
- "The dot product … gives the component of one vector along another" is true only for a unit vector. Now "When b has length 1, it gives the component of a along b."
- "Go four times as far and you're going twice as fast" holds only from rest. Now "Starting from rest, go four times as far …".
Checked against the figure's source: the Coast button, the blue v_x arrow, the dashed real sea level.
Left: nothing.

## newtons-laws

Consistency findings: 138 t at burnout, the 3 g ascent limit of the Shuttle and F/W all stand as they are (the optional "light payload" wording was not needed). "the other way round" → "the other way around".
Last pass's edits: checked in place. One repaired: after "everything that touches the vehicle: the clamps … and the exhaust" the next sentence still said "cut the vehicle free of all of them"; two things are left, so now "of both". `weightless-iss` sits in the section that teaches the g-load, and nothing points to its old place. `hold-down-force` keeps 9.80665, which the worked example above it also prints; every line is exact (0/1048).
Arithmetic:
- `liftoff-acceleration`: "1600/120 − 9.81 = 3.53" (3.52) → "− 9.807 ≈ 3.53". 369/1320 → 0.
- `g-load-limit`: "4000/(65 × 9.81) = 6.28" (6.27), and "3 × 80 × 9.81 kN, which is 0.588 of 4000" (0.5886) → 9.807, with ≈ and "about". 58/282 and 63/282 → 0. The last line "F'/F = 0.478 ≈ 47.8 %" had the two signs the wrong way around; now "F'/F ≈ 0.478 = 47.8 %".
- `tilted-path`: the prompt told the learner to use 9.81 while the code uses 9.80665, so "9.81 × sin 45° = 6.93" (6.94) and "(6250 − 120)/450 − 9.22 = 4.41" (4.40). The prompt now says 9.807, the weight term prints to four figures, and both lines end in ≈. About 55% and 11% of variants → 0. The answer and its tolerance are unchanged.
- Worked example: "W = 549,000 × 9.80665 ≈ 5,384 kN" → "≈ 5.384×10⁶ N, or 5,384 kN".
Also fixed: "the crew feel n = 1.41" → "the crew feels" (the summary has the singular).
Left: nothing.

## momentum-impulse

Consistency finding applied: "At separation the first stage (about 28 t …)" → "Take a Falcon 9 flight on which the first stage is thrown away, so it burns nearly all its propellant. At separation that stage (about 28 t …)". The 28 t, the 126.5 t and the results (0.18 and −0.82 m/s) stay.
Last pass's edits: `push-on-exhaust` sits right at the end of "Conservation of momentum", its rubric now grades both prompts, and nothing points to its old place. Nothing to repair.
Arithmetic (the repository's scanner had found this lesson clean; these came from adding up the printed lines by hand):
- `thrust-curve`: "1.13 + 1.80 + 4.20 + 0.150" adds to 7.28, printed 7.275. The first area now prints exactly (1.125) and the total to three decimals. 4/81 → 0, and the average thrust after it 6/81 → 0.
- `three-throws`: "8 × 106.7 × (1/480 + 1/373.3 + 1/266.7)" is 7.265, printed 7.263. The result and the continuous limit now print to three figures, with ≈. 22/312 (16 of them by more than one unit) → 0.
Also fixed: prompt 2 of `constant-impulse` lacked "ignoring the mass of propellant it uses", which prompt 1 and the solution rely on (up to 3% of the mass), and asked for a change of "speed" where the solution finds the change of velocity.
Checked against the sources: the sled figure (pieces turn yellow when they move forward over the ice; the limit is a dashed line, 13.9 m/s at the default load), and both drawings (the marked center of mass is the mean of the eight fragments and lies on the parabola).
Left: nothing.

## work-energy

Consistency findings: none ask for a change here (33 MJ/kg, 7.67 km/s, about 10 and about 13 MJ/kg, 3.4 km/s and 16 all agree with the rest of the book).
Last pass's edits: `kinetic-per-kg` and `propulsive-efficiency` sit in the sections that teach ½mv² and η, and nothing points to their old places. Nothing to undo.
Arithmetic:
- `reentry-energy`: "½(2000)((6.5×10³)² − 50²) = 42.25 GJ" set joules equal to gigajoules → "= 4.2248×10¹⁰ J = 42.25 GJ" (new display-only derived `ej`). 208/208 → 0.
- `jet-power`: "½(300×10³)(3530) = 529.6 MW" skipped the watts and was also off in the last figure (529.5) → "½(300×10³)(3530.4) ≈ 5.296×10⁸ W = 529.6 MW" (v_e now to five figures, new display-only derived `Pw`). 450/450 skipped the step, 53/450 were off → 0.
- Prose, Raptor: "½(2.3×10⁶)(3,200) ≈ 3.7 GW" → "≈ 3.7×10⁹ W = 3.7 GW".
`kinetic-per-kg` and the returning capsule already carry the unit step. All other prose numbers recomputed and right, both drawings read.
Left: nothing. (The scanner still lists these lines as `scaled`: it does not read units, and each now has a unit on both sides.)

## circular-motion

Consistency findings applied: latitude `\varphi` → `\phi` in all 31 places (every one was a latitude; the drawing's Unicode φ stays, as the finding says). British "round" → "around" in 13 places. The Earth's rate stays Ω, which the lesson explains.
Launch sites: no problem has a rocket flying an impossible direction. `rotation-bonus` asks only for the speed of the ground at Vandenberg and Baikonur; `ground-speed-needed` says "due east from the latitude of …", a calculation about the latitude; `launch-east-explain` names no site at 35° N; the rule box sends the 51.6° orbit to mid-latitude sites without saying due east. Nothing to change.
Last pass's edits: the two moved problems sit in the section that teaches them, after the rule box they lean on, and nothing points to their old place. The unit step in `centrifugal-at-pad` was still missing after the last pass (below).
Arithmetic:
- `centripetal-from-rpm`: "(1.047)²(3) = 3.290" (3.289) → "(1.0472)²(3) ≈ 3.290 m/s² ≈ 0.335 g₀". 59/80 → 0.
- `surface-orbit`: "√((9.81)(6371×10³)) = 7.91 km/s" → "= 7906 m/s = 7.91 km/s" (new display-only derived `vm`). 3/3 → 0.
- `centrifugal-at-pad`: "(7.292×10⁻⁵ rad/s)²(6.378×10⁶ m)cos²(0°) = 33.92 mm/s²" is 0.03391 m/s² → "(7.2921×10⁻⁵ rad/s)²(…) = 0.0339 m/s² = 33.9 mm/s²" (new display-only derived `am`). 13/13 skipped the step, 2/13 were also off → 0.
- `station-feet-head`: the ratio printed as 0.9906 gives 0.94%, printed 0.944% → five figures (0.99056). 4/51 → 0.
- Prose: "√(9.81×6.371×10⁶) ≈ 7.9 km/s" → "≈ 7,900 m/s = 7.9 km/s".
Also fixed:
- "two terms on top of the real forces, the centrifugal force … and the Coriolis acceleration a = −2ω×v" added an acceleration to forces → "and the Coriolis force, which is m times the acceleration".
- The first drawing's caption used Ω a section before it is defined → "The Earth, turning at a rate Ω, cut through its poles."
- "20 m/s, about 72 km/h" is exactly 72 → "which is".
Left: nothing.

## gravitation

Consistency finding applied: the Moon's μ is 4.903×10¹² m³/s² in the table and in the three case rows (`g-at-altitude`, `circular-speed`, `orbit-period`), the only changes to problem data in this batch. Nothing else in the lesson was computed from it: the Moon's surface gravity stays 1.6 m/s².
British "round" → "around" in 11 places and twice in the drawing gravitation-newtons-cannon.svg (its title and the caption under the planet).
Last pass's edits: read in place, all stand, except that `departure-burn` and `coast-altitude` still printed false lines (below).
Arithmetic:
- `orbit-period`: "2π × 7.671×10⁶/7208 = 6686 s" (6687) → v to five figures and ≈. 31/87 (8 by more than one unit) → 0.
- `coast-altitude`: "= 2.531 − 61.13 = −58.59 MJ/kg" was a line in J/kg set equal to MJ/kg and off in the last figure (11/130) → "= (2.531 − 61.126)×10⁶ ≈ −5.8594×10⁷ J/kg", the same number the next line divides by. "3.986×10¹⁴/5.8008×10⁷ = 6872 km" → "≈ 6.872×10⁶ m = 6872 km". Unit step missing in 130/130 → 0, and all lines hold to one unit in the last figure. (New display-only derived `rmaxm`; the unused `epsMJ` is gone.)
- `departure-burn`: "v_esc = √2 v_circ = 11.015" where √2 × 7.788 is 11.014 → "= √(2μ/r) = 11.015" (exact in 289/289), and "√(1.25² + 11.015²) = 11.085" → "≈". 63/289 → 0.
- Prose: "−3.986×10¹⁴/6.371×10⁶ = −62.6 MJ/kg" → "−(3.986×10¹⁴)/(6.371×10⁶) = −6.26×10⁷ J/kg, or −62.6 MJ/kg"; the sounding rocket's "= 4.50 − 61.60 = −57.10 MJ/kg" → "= (4.50 − 61.60)×10⁶ = −5.710×10⁷ J/kg", and "3.986×10¹⁴/5.710×10⁷ = 6,981 km" → "= 6.981×10⁶ m = 6,981 km".
Also fixed:
- "Newton didn't derive the square. He proposed it and then tested it against the Moon." Newton did deduce it, from the planets' periods (Kepler's third law), before testing it on the Moon. (Source: the search excerpt of arXiv 1503.06861, "The Reception of Newton's Principia", which says so of an unpublished manuscript of Newton's; I read the excerpt, not the paper.) Now "Newton got the square from the planets, out of the way their periods grow with their distance from the Sun. Then he tested it against the Moon …". The next lines ("a test of the square, not a reason for it") still fit, and the lesson itself reaches T² ∝ r³ later.
- "the ratio 9.81/0.00272 is 3,600, within about one percent of the prediction", where the prediction is 3,600: the printed numbers give 3,607 → "is about 3,610, within one percent of the prediction".
Left: the energy table's −58.9, +29.4, −29.4 (each correctly rounded; the text above it says the kinetic term is exactly half the potential term). `r = 6371 + 100 = 6471 km = 6.471×10⁶ m` and "7818 m/s = 7.82 km/s" carry both units.
Checked against the source: the gravity-well figure shows the circular and escape speeds at the chosen altitude and the height a vertical coast reaches, as the text says.

## Glossaries

- glossary-mech-1.yaml, `vector`: "The dot product … gives the component of one vector along another" → "When b has length 1, the dot product a·b = ab cos θ gives the component of a along b", as now in the lesson.
- glossary-mech-2.yaml: read in full against the rulings (methane 422, LOX 1,141, γ of exhaust 1.15–1.25, Ω of the Earth, 6,895 Pa); nothing to change. The last pass's three edits stand.
- Optional, not done because no ruling asks for it: delta-v-budgets writes the liftoff thrust-to-weight ratio ψ, which `thrust-to-weight-ratio` does not list among its other names (`aka: [T/W, F/W]`).

## Outside this batch (nothing edited)

Checked again at the end. Already right by now: glossary-mechanics-b.yaml (Moon 4.903×10¹²), 03-propulsion/01-thrust.md (2.8 t/s), 01-mechanics/10-fluids.md (upper-stage tank), 05-structures/07-vibrations-modes.md (138 t).
Covered by a ruling and in another batch's hands, not yet changed when I looked:
- `mu: 4905` → `mu: 4903` in content/10-orbits/05-keplers-equation.md (lines 134, 354), 06-orbital-maneuvers.md (82, 270), 07-oberth-plane-changes.md (99, 189): orbits-1.
- content/05-structures/09-mechanisms.md, the 28 t example (structures-2, being edited as I looked).
No `## ` heading in this batch needs changing. Nothing needs a decision.

## Summary

All seven lessons and both glossaries finished; no lesson left unfinished.
- Consistency findings applied: 4 (7.67 km/s in vectors-kinematics; the 28 t flight; latitude φ; the Moon's μ).
- Edits of the last pass repaired: 9 (`isp-from-lbf`, `lbf-to-newtons`, `orbiter-impulse`, `falling-orbit` prompt, the cut-free sentence of newtons-laws, `jet-power`, `centrifugal-at-pad`, `coast-altitude`, `departure-burn`). None had to be undone, and all six moved problems sit in the right section.
- Printed arithmetic fixed in 21 problems and 9 calculations in the prose. What remains false by the "=" test: `tank-length`, 6 of 1,040 variants, near-ties.
- Problem data changed only where a ruling asks for it: the Moon's μ in three case rows. Every id, heading, frontmatter block, answer, unit, level, tolerance, parameter range and `require` is the same as in HEAD (compared by script).
- `bun run check --lesson` for each of the seven and `bun run check --part mechanics`: 0 errors, 0 warnings.
