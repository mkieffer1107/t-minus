# orbits-1 proofread report

## two-body-problem
Read: all
Fixed:
- Problem `flight-path-angle-later` (level 3: speed and flight-path angle at a new radius from energy and angular momentum) moved, whole and unchanged, from the end of "Equal areas in equal times" to the end of "The energy" (now L301), after `speed-at-new-radius`. It is the same computation as that section's worked example "Two snapshots, one orbit"; the equal-areas section does not teach it.
- L321 (`flight-path-angle-later` prompt): "with a flight-path angle of {{g1}}° (climbing). Later, still climbing, it reaches" -> "with a flight-path angle of {{g1}}°. Later, climbing, it reaches". `g1` ranges over 0–12°, so one variant in 13 said "0° (climbing)", which is false (0° is periapsis, since v1 > v_circ). Answer unchanged.
- L196–197 (`plane-through-centre` rubric): "(69° here)" -> "(69° for a site at 69° N)"; and "the vehicle's position above the launch site" -> "the vehicle's position near the launch site" (at injection the vehicle is hundreds to thousands of km downrange, as the solution itself says). The problem's second prompt is about a general latitude φ and never mentions Norway, so "here" pointed at nothing.
- L201 (`plane-through-centre` solution): "So the best a Norwegian launch can do directly is about 69°, by launching due east." -> "So the best a launch from latitude $\phi$ can do directly is $i = \phi$, by launching due east; from a site in Norway at 69° N, that's about 69°." Same reason: the solution must read right under the general-φ prompt too.
- L144: "It passes through the center of the Earth, not through the launch site, and that matters" -> "It passes through the center of the Earth and through the launch site, and that matters". The plane contains both, which is why a due-east launch from 28.5° gives 28.5° (the next sentence); the lesson's own `plane-through-centre` solution and oberth-plane-changes L351 say so. Found while reading the glossary, which said the same (fixed there too).
- Checked and correct (no change): barycenter 4,671 km (0.73 of R), Earth–Moon mass ratio 1.23%; 400 km orbit (r = 6,771 km, the mean radius used through lessons 1–5): v = 7.673, KE 29.4, PE 58.9, h = 51,950; worked example ε = −23.32, v2 = 6.475, h = 56,528, v⊥ = 6.281, γ2 = 14.08°; horizontal speed fell by 22.2% vs speed by 21.0% ("a little more"); Molniya rp 6,900/ra 46,200 gives vp = 10.03, va = 1.50 km/s (< 1/6 of vp). Widget `equal-areas` has the slices, eccentricity slider and constant h readout the text describes. Links to rotational-dynamics (central force, L372 there) and gravitation (potential first, −29.4 MJ/kg) say what is claimed.
Left for the editor: nothing

## conic-orbits
Read: all
Fixed:
- L78: "We met this equation in [second-order ODEs](lesson:second-order-odes)." -> "We met this equation in [second-order ODEs](lesson:second-order-odes) and [forced response](lesson:forced-response)." second-order-odes only has the unforced equation (it sends the reader to forced-response for any push on the right); the constant right side with no damping, x_s(1 − cos ω_n t), is in forced-response.
- L111 (`oscillator-not-quite-one` solution): "and above that inclination it turns the axis the other way" -> "and between 63.4° and 116.6° it turns the axis the other way". The apsidal rate goes as 4 − 5 sin²i, which is negative only for 63.43° < i < 116.57°; above 116.6° the axis advances again.
- L349, L351 (`anomaly-at-radius` solution): `{{nu:3}}`/`{{nu2:4}}` -> `{{nu:.1f}}`/`{{nu2:.1f}}`. It printed "ν = −117°, that is, 243.1°", which do not add to 360°; now "−116.9°, that is, 243.1°".
- Checked and correct (no change): the u = 1/r derivation and the energy derivation ε = −μ(1−e²)/2p; ellipse relations and b = a√(1−e²); GTO example a = 24,392.5, e = 0.72856, p = 11,445, r(120°) = 18,003 km, which is 0.32 of the way from perigee to apogee (so "less than a third" holds) and M = 30°, 1/12 of the period (so "much less than a third ... in time" holds); Molniya e = 0.740. Widget `conic-explorer` has the e slider 0–2, the periapsis slider and the energy readout the text describes.
Left for the editor:
- `eccentricity-from-invariants` (expression problem): its `vars` ranges (eps down to −30, h up to 70,000) include points where 1 + 2εh²/μ² < 0. The checker skips non-finite points (src/core/problem.ts L232), so grading works; noted only in case the editor wants physical ranges. Not changed (ranges are off limits).

## vis-viva
Read: all
Fixed:
- L117 (think block answer): "Every other bound orbit lies between these two." -> "Now take any other bound orbit." Read after "the two speeds we already know", it said every bound orbit's speed lies between circular and escape speed, which the next sentence contradicts (slower than circular wherever r > a).
- L306 (`stationary-orbit`, first prompt): "A {{name}} satellite stays over" -> "A satellite in {{name}} orbit stays over". With the Mars case it printed "A areostationary satellite".
- L403 (`departure-burn`, second prompt): "To begin its journey home a probe must depart {{body}}" -> "To begin its journey a probe must depart {{body}}". With the Earth case it said a probe leaving the Earth was going home.
- Checked and correct (no change): the derivation of ε = −μ/(r_p + r_a); −9.965 MJ/kg; 4.46 km/s at r = a; GTO example a = 24,392.5, v_p = 10.20, v_a = 1.602 (both ways), v_GEO = 3.075, Δv = 1.47, combined with 28.5° about 1.83 km/s ("about 1.8"); T = 37,914 s = 10.53 h, half = 5.27 h ("a little over five and a quarter"); Jupiter mass ratio 0.095%, period 0.048%; table 6,771 km/7.67/92.41 min, 6,778 km gives 92.56 min, lunar 100 km 1.634 km/s and 117.7 min; 86,400 s vs 86,164 s puts GEO 77 km high; Mars departure 10.85 -> 11.24 km/s, burn 3.57. Widget `conic-explorer` mode=speed has the true-anomaly slider and the circular/escape readouts the text describes.
Left for the editor:
- `stationary-orbit` prints the altitude as a − R with the mean radius (Earth 35,793 km, shown to 4 figures as 35,790, which happens to match 35,786 rounded; Mars 17,040 against 17,030 above the equatorial radius 3,396 km). A stationary orbit is over the equator, so the equatorial radius is the right one; harmless at the precision shown, so left.

## orbital-elements
Read: all
Fixed:
- Problem `latitude-on-orbit` (quick, level 1: latitude from i and u by sin φ = sin i sin u) moved, whole and unchanged, from the end of "Ground tracks" to the end of "Latitude on an orbit" (now L184), right after the station example it repeats. That section derives and keys the formula; "Ground tracks" only reuses it. No prose pointed at the problem from either place.
- Checked and correct (no change): perifocal velocity derivation (v_x, v_y and the cancellation to (−sin ν, e + cos ν)); the 3-1-3 product order and the left-multiplication rule, which rotations-3d L151 states; eccentricity-vector constancy and periapsis check; worked conversion h = (33,941, −12,353, 43,038), |h| = 56,186, i = 40.0°, n = 36,119, Ω = 70.0°, r = 7,441.3, v = 7.5701, ε = −24.913, a = 8,000, e = 0.100, and (computed) ω = 30.0°, ν = 50.0° as stated; station latitude 23.07° at u = 30°; T = 5,545 s, Δλ = 23.2°, 15.5 revolutions per sidereal day. Widget `orbit-3d` has the Ω/i/ω sliders and the ground-track map underneath that the text describes.
Left for the editor:
- `singular-elements` solution (L100): "A geostationary satellite's inclination is a few hundredths of a degree ... a change of a thousandth of a degree in the direction of the tilt can move it most of the way round the equator." With i of a few hundredths of a degree, a 0.001° change in the inclination vector turns the node by only about 0.001/0.03 rad ≈ 2°; to swing it most of the way round, the change has to be comparable with i itself (a few hundredths of a degree), or i has to be near a thousandth of a degree. Suggest "a change of a few hundredths of a degree in the tilt can move it most of the way round the equator". Not changed because it is the author's scenario; the conclusion (Ω and ω swing, Ω + ω does not) is right.
- `z` has two meanings in this lesson: the frame's z coordinate (height above the equatorial plane, L170–172, and the z axis throughout) and altitude in `repeat-track`'s solution ("$z = a − 6,371$"), as AUTHORING §9 sets for the Orbits part. Clear from context; noted only.

## keplers-equation
Read: all
Fixed:
- L257 (`newton-one-step` solution): "The better starting value, $E_0 = M + e\sin M$, would already have been within a few hundredths of the answer" -> "would have been closer to begin with". Over the problem's own range (e 0.1–0.7, M 20°–160°) that start misses E by more than 0.05 rad in 47% of variants and by up to 0.31 rad (e = 0.7, M = 20°–25°); I computed all 377 grid points. It is closer than the crude E0 = M at every one of them, which is what the sentence now says. (The lesson body's "already close for moderate eccentricities", L180, is right and unchanged.)
- Checked and correct (no change): r = a(1 − e cos E) and the half-angle algebra; sector-minus-triangle area; worked example n = 1.6572e-4, M = 1.1932 (68.4°), E0 = 1.8704, f = −0.01887, f′ = 1.2151, E1 = 1.8860, f = 8.4e-5, f′ = 1.2259, E2 = 1.8859 (108.05°), next residual 1.6e-9 ("about 10⁻⁹"), r = 29,901 km (altitude 23,530), ν = 147.9°, 19% of T and 41% of the angle, 0.65 of the way to apogee; GTO first 90° in 25.7 min, next 90° in 290 min (4 h 50 min, 11.3 times); (r_a/r_p)² = 40.6 and 44.8; 11 of 16 equal-time dots beyond the minor axis, 39.5 min apart; Molniya 0.7355 of 11 h 58 min = 8.80 h far half and 11.05 h north of the equator. Widget `kepler-anomalies` has the play control, shaded swept area, M/E/ν readouts and e slider the text describes.
Left for the editor: nothing

## orbital-maneuvers
Read: all
Fixed:
- Problem `dv1-formula` (expression, level 2: derive the first Hohmann burn from vis-viva) moved, whole and unchanged, from the end of "Planning a transfer" to the end of "The Hohmann transfer" (now L187). Its solution is that section's think-block derivation; "Planning a transfer" only uses the boxed result. (`hohmann-time` left in "Planning a transfer": the formula is boxed in the Hohmann section but the worked example that uses it is in Planning, so the home is not clear-cut.)
- L129 (`burn-directions` rubric): "the best place to change the far apsis is at the near one" -> "the best place to change one apsis is at the other". "Far apsis"/"near one" read naturally as apoapsis/periapsis, which says the opposite of the answer to the second prompt (raise periapsis by burning at apoapsis).
- L407 (`transfer-propellant` solution): "$v_e = {{isp}} \times 9.807\,\text{m/s}$" -> "$v_e = {{isp}}\,\text{s} \times 9.807\,\text{m/s}^2$" (g0 is an acceleration; the product was shown with the wrong unit).
- Checked and correct (no change): 10 m/s radial adds 50 J/kg, prograde 76,750 J/kg; radial burn puts periapsis 90° away; Hohmann algebra and r1·vp = r2·va; Δv1 > Δv2 for every r2/r1 > 1 (checked numerically) with the smaller bracket; LEO–GEO example a_t = 24,471, v = 7.669, 10.066, Δv1 = 2.397, t = 19,048 s (5.29 h), v_a = 1.618, v_GEO = 3.075, Δv2 = 1.457, total 3.854; energy table −29.4/−8.1/−4.7; phase 79.6° and 100.4°; Isp 320 s gives 37% and 71%; Hohmann maximum 0.536 v1 at r2/r1 = 15.58, escape 3.18 km/s, crossovers 11.94/15.58; spiral 4.6 km/s is 19% more; bi-elliptic sample (x = 40, y = 100) recomputed by hand, 154 m/s. Widget `hohmann-transfer` has start/target sliders and play.
Left for the editor:
- The Moon's μ is 4,903 and Mars's 42,828 km³/s² in this lesson's problems, against 4,905 and 42,830 in lessons 1–5 and AUTHORING §9 (4.905e12, 4.283e13). Each problem prints its own μ, so nothing is wrong for the learner; noted for consistency only.

## oberth-plane-changes
Read: all
Fixed:
- L176: "You'll put numbers on that in the last problem of this section." -> "You'll put numbers on that in this lesson's practice." (the last problem there, `three-burn-plane-change`, is not `quick`, so the reading shows only `plane-change-dv`).
- L378 (recap): "On departure from a planet, $v_\infty = \sqrt{(v_\text{esc} + \Delta v)^2 - v_\text{esc}^2}$" -> "After a prograde burn $\Delta v$ made at escape speed, $v_\infty = …$". The formula holds only when the burn starts at escape speed; for the usual departure from a parking orbit it is wrong (e.g. 3.6 km/s from a 400 km orbit gives 3.05 km/s by the lesson's own $v_\infty^2 = v^2 - v_\text{esc}^2$, 9.5 by the recap's).
- L120 (`oberth-vinf` solution): "The probe starts at that speed" -> "The spacecraft starts at that speed" (prompt 2 calls it a spacecraft).
- L373 (`latitude-floor` solution): "The cheap place to do it is the apogee of the transfer orbit, … For GEO from the Cape that combined burn …" -> "On the way to GEO, the cheap place to do it is the apogee of the transfer orbit, … From the Cape that combined burn …" (prompt 1, Baikonur to a 20° orbit, has no transfer orbit).
- Checked and correct (no change): v_esc at 6,778 km 10.85, v∞ 4.76 and the squares figure's "almost 23 times" (22.69); 3.78 km/s for 28.5° at 7.67 km/s, 1.51 in GEO (0.40 of it, "less than half"); 134 m/s per degree; Cape combined 1.82, separate 2.97 (saves 1.15), Kourou 1.47; Isp 320 s keeps 63% vs 56%, 12% more; three-burn savings positive for all nine (di, k) choices, break-even 46–48° for k = 5–20 (39–49° over all k), matching "roughly 40–50°"; figure alt-text numbers; Shuttle OMS ~300 m/s.
Left for the editor:
- `latitude-floor` rubric line 3 ("For GEO the plane change is combined with the apogee burn …, so a launch site at higher latitude adds a few hundred m/s") applies only to prompt 2; under prompt 1 (Baikonur, 20°) the rubric never mentions the dogleg the solution gives as an option. Left, since it is conditional ("For GEO") and fixing it means rewriting the rubric.

## launch-windows
Read: all
Fixed:
- L273 (`late-launch-cost` prompt): "is launched ${{late}}$ minutes after" -> "is launched ${{late}}\,\text{min}$ after" (`late` runs from 1, which printed "launched $1$ minutes after").
- L352 (`parking-orbit-choice` solution): "From the Cape the ascent ends at about 28° N." -> "For a geostationary satellite launched from the Cape, the ascent ends at about 28° N." (prompt 2, about direct ascent and a lunar mission, never mentions the Cape or GTO).
- Checked and correct (no change): ISS azimuth 0.6206/0.8788 = 0.7062, 44.9° and 135.1°; Napier's-rule triangle (side opposite the node angle is the meridian side φ, so cos i = cos φ sin β); both cross products; 465 m/s at the equator, 409 at the Cape, 3.9 min sidereal/solar difference; ground-relative example 5.416/5.430/5.007, 7.386 km/s, 42.7°, 283 m/s; Vandenberg SSO think: 382 m/s, sin β = −0.169, β = 189.7°, 7.743 km/s, +74 m/s and +456 m/s ("about 450"); 0.2507°/min; ISS five minutes late 131 m/s ("over 100"); window drift 5°/day gives 20 min, plus 4 min sidereal, 24 min by the clock; Mars sidereal day 88,643 s and Moon 2,360,592 s; Mars synodic 26 months; widget `launch-window-globe` has latitude and inclination sliders.
Left for the editor:
- `launch-azimuth` asks for a north-easterly launch from every site, including Vandenberg; the lesson's own aside says Vandenberg launches south over the Pacific. The answer is right as geometry; a Vandenberg-specific wording (or the south-easterly root, 180° − β) would need a per-case prompt.
- `parking-orbit-choice` rubric line 2 ("For GTO, burning at the equator …") applies only to prompt 1, the same pattern as `latitude-floor` in oberth-plane-changes; left, since it is conditional.

## glossary-orbits-1.yaml
Read: all (39 entries)
Fixed:
- L79 (`orbital-plane` long): "The plane passes through the planet's center, not the launch site, so a rocket launched from latitude $\phi$ reaches an inclination of at least $\phi$" -> "… passes through the planet's center and through the launch site, so …". The conclusion needs the plane to contain the site (two-body-problem `plane-through-centre`, oberth-plane-changes L351).
- L139 (`eccentricity` long): "ISS ≈ 0.001" -> "ISS ≈ 0.0005", to match the orbital-elements table (L74 there, "≈ 0.0005"), which is also the closer figure for the station.
- L318 (`inclination` short): "The ground track reaches latitudes up to $i$." -> "… up to $i$, or $180° - i$ for a retrograde orbit." The entry runs i from 0° to 180° and names sun-synchronous orbits at 97–99°, which reach about 82°, not 98°.
- No symbol with a subscript or power prints raw in any `short`; aliases such as `v_circ` are typeset by the app (src/app/content/Tex.tsx `aliasTex`).
- Checked and correct (no change): barycenters Earth–Moon 4,671 km, Pluto–Charon ~2,100 km outside Pluto, Sun–Jupiter 742,000 km just outside the Sun; h 51,950 and ε −29.4 at 400 km (mean radius); T 92.4 min; v∞ 2.94 needs 3.57 km/s from 400 km; p, a, e identities; Kepler 1602/1609/1619, Principia 1687; precession ~50″/yr; 23° shift and ~15.6 revolutions a day for a 400 km orbit; area swept ½ab(E − e sin E).
Left for the editor:
- `ground-track` short says the track "stays between latitudes $\pm i$"; for a retrograde orbit the bound is $\pm(180° - i)$. Not false (just loose), so left; the lessons (orbital-elements L378, oberth-plane-changes L351, launch-windows L234) say the same in prograde contexts.

## glossary-lab-orbits.yaml
Read: all (1 entry, `osculating-orbit`)
Fixed: nothing
Left for the editor: nothing
