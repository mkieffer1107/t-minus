# orbits-1, the finishing pass

Batch: two-body-problem, conic-orbits, vis-viva, orbital-elements, keplers-equation, orbital-maneuvers, oberth-plane-changes, launch-windows; glossary-orbits-1.yaml, glossary-lab-orbits.yaml. All files are in `content/10-orbits/`.

"False" below means: a printed line does not hold for the numbers printed in it. Counts are over every variant the problem can draw (enumerated, not sampled), before → after. Written as I go; a lesson with no section here was not finished.

## two-body-problem

- **Consistency.** Moon μ 4,905 → 4,903 in the three case tables that print it (`h-from-state`, `speed-at-new-radius`, `areal-rate-sweep`). The Moon's mass is already 7.346 × 10²² kg. Molniya perigee (6,900 km from the center) left, as ruled. British "round" → "around": 2 (the summary; the Earth's center "goes around that point").
- **Last pass's edits.** All read in place and right: the launch-site plane passage, the `plane-through-centre` rubric and solution (read under both prompts), and `flight-path-angle-later`, which sits in "The energy" after the worked example it repeats; no prose points to its old place.
- **Arithmetic.**
  - `speed-at-new-radius`: ε printed to 4 figures and then used, "√(2(−20.15 + 398,600/8920)) = 7.00" (the shown numbers give 7.01). ε now has 5 figures. 594 of 33,991 → 55 (ties).
  - `flight-path-angle-later`: speeds to 4 figures gave a cosine that differed in its last figure (12,361 of 26,501) and an angle that did (2,094). ε, h, v₂ and v⊥ now have 5 figures, the angle one decimal with ≈. Every line holds to one unit in the last figure in all variants.
  - `areal-rate-sweep`: "π × 6621²/25,690 = 5362" (the shown numbers give 5361). v, h and h/2 now have 5 figures and the last step is ≈. 42 of 84 → 0 off by more than one unit.
- **Read, right as they stand:** `barycentre-distance`, `h-from-state`, `plane-through-centre`, `apoapsis-speed-expression`; the worked example and the 400 km check recomputed.
- **Left:** nothing.

## conic-orbits

- **Consistency.** Molniya's 500 km perigee kept, as ruled. "round" → "around": 14 places. The problem `oscillator-not-quite-one` writes its phase as $\phi$, as the oscillations lesson does; no latitude appears in this lesson, so left.
- **Last pass's edits.** All right in place (forced response credited; the J2 clause; the anomaly to one decimal). The editor's fix to the alt text of the ellipse drawing had not reached the drawing's own `<title>`, which still printed "r_p" and "r_a": `figures/conic-orbits-ellipse.svg` now says "the periapsis and apoapsis radii".
- **Arithmetic.**
  - `radius-at-anomaly`: "6571 × 1.202 = 7899" (7898), "7899/(1 + 0.2021 cos 130°) = 9079" (9078), and "6722 − 6371 = 351.4". e now has 5 figures and is reused as printed, p one decimal, r and z whole kilometers, ≈ on the two rounded steps. 6,993, 4,227 and 3,963 false of 13,338 → 1 (a tie), 0, 0.
  - `anomaly-at-radius`: "(1/0.2675)(8329/8500 − 1) = −0.07523" (−0.07521). e to 5 figures, p to one decimal, the cosine to four decimals with ≈. 3,021 of 3,744 → 0.
  - `burnout-perigee`: no false line, but the working could not be followed from the printed numbers. The two terms under the root nearly cancel, so a learner who used the printed 4-figure h and ε got a perigee more than 15 km out (the tolerance) in 176 of 3,744 variants, by 105 km at worst. h and ε now have 5 figures, the second hint and the solution say not to round them and why, and e, p, r_p, z_p print to figures that agree with each other.
  - Example "A geostationary transfer orbit": "1 − 0.5308" (0.7286² is 0.5309) is now "1 − 0.72856²"; "11,445/(1 − 0.3643) = 18,003" (18,003.8) is now "≈ 18,003".
- **Correctness.** `burnout-perigee`'s last line said that with γ = 0 at cutoff "the burnout point is the perigee". That needs at least circular speed (128 of the 3,744 variants are slower, and then it would be the apogee); the condition is now in the sentence.
- **Language.** `ellipse-from-altitudes`: "you'd have got" → "you'd have found".
- **Several prompts:** only `ellipse-from-altitudes` has two; the solution fits both. **Signs:** the only negative values printed are ε and the cosine, both alone after "=".
- **Left:** nothing.

## vis-viva

- **Consistency.** Moon μ → 4,903 in four case tables (`speed-at-radius`, `period-from-altitudes`, `departure-burn`, `flyby-eccentricity`); the table row for the 100 km lunar orbit still holds (1.63 km/s, 118 min). Mars, `stationary-orbit` (planets D2): the editor settled it by printing the altitude to three figures, "about 17,000 km", which is right for either radius (17,032 km above the equator), so the case row stays. "round" → "around": 12 places.
- **Last pass's edits.** All four right in place.
- **Arithmetic.**
  - `departure-burn`: "√(11.01² + 3.3²) = 11.50" (11.49) and "11.29 − 7.788 = 3.51" (3.502). All speeds now have three decimals, the root ends in ≈, Δv has two decimals. 94 and 47 false of 363 → 0.
  - `apogee-from-period`: r_a = 2a − r_p could not be reproduced from the a printed (169 of 299 off in the last figure, 104 by more than one unit). a now has 5 figures, r_a and the altitude are whole kilometers. Off by more than one unit: 0.
  - `period-from-altitudes`: T to the second, so that "s = h" holds ("15,570 s = 4.32 h" came out as 4.33). `flyby-eccentricity`: the turn angle ends in ≈ (26 of 330 differed in the last figure from the e printed).
- **Several prompts, one solution.** `speed-up-or-slow-down`: the rubric marks what happens to the period, but the second prompt never asked for it. It now asks how "the size and the period" change.
- **Placement.** `speed-up-or-slow-down` stays in "The vis-viva equation": its skill is speed → energy → size and the new apsis; that a bigger orbit takes longer is known from gravitation.
- **Left:** nothing.

## orbital-elements

- **Consistency.** "round" → "around": 17 places ("round or stretched" and "round elements" stay). Latitude is already $\phi$.
- **Last pass's edits.** `latitude-on-orbit` sits in "Latitude on an orbit", right after the formula it uses, and nothing in "Ground tracks" points at it any more. The new sentence of `singular-elements` (a tilt of a thousandth of a degree, tipped by another thousandth) is right.
- **Arithmetic.** The scanner finds nothing. Following the printed numbers by hand did:
  - `raan-from-state`: the components of h were printed to 4 figures, so the arccosine worked from them differed in its last figure from the one printed in 24% of variants, and near 180° by up to 1.1° (the tolerance is 0.4°). h and n now print to the km²/s, as in the lesson's own example, and the angles to 0.1°. Of 200,000 variants none differs. `inclination-from-state` prints h the same way.
  - `repeat-track`: "7258.7 − 6,371" mixed two ways of writing thousands in one line; now "7258.7 − 6371".
- **Correctness.** "from Edinburgh it's often visible, low in the sky": at 51.6° N and 400 km the station culminates about 36° up, so it now says "in the southern half of the sky".
- **Several prompts:** `latitude-on-orbit` only; the solution fits both. **Signs:** negative components stand alone in a vector or on top of a fraction.
- **Figure.** orbit-3d now measures altitudes from 6,371 km, like the lesson (changed in `_orbitsa-geom.ts` by the figures' own pass).
- **Left:** nothing.

## keplers-equation

- **Consistency.** Moon μ → 4,903 in `mean-anomaly-after` and `time-to-anomaly`. "round" → "around": 18 places. The Molniya numbers (perigee 500 km, e = 0.74, 8.8 h, r_a/r_p = 6.7, ratio 45) agree with each other and stay.
- **Last pass's edits.** All right in place.
- **The figure against the lesson** (`kepler-anomalies.tsx`, read only). Recomputed the counter for every e on the slider and 7,200 times in the orbit: at most 4 steps up to e = 0.76, 5 from 0.77 to 0.89, 6 at 0.90, where 5 or 6 show during about a sixth of the period. The lesson's "no more than four … up to about 0.75" is right. One sentence added after it, "Push that figure's $e$ up to 0.9 and in places it needs five or six", since a reader who tries it will see that. Every other sentence about the figure agrees with it, and so does its caption (its two "round"s have since been changed by the figures' pass).
- **Arithmetic.**
  - Worked example (`--body`): the residual "1.8704 − 0.7286 × 0.9554 − 1.1932 = −0.01887" (−0.01890) is now −0.0189, which makes the next line come out too; "2.524 × 1.378 = 3.477" (3.478) is now "2.5237 × 1.3777", with E/2 = 54.027°. The second Newton step's residual, 8.4 × 10⁻⁵, can't be got from the four-decimal numbers shown (they give 1.2 × 10⁻⁴), and the text now says to use the calculator's full values.
  - `mean-anomaly-after`: "7.519 × 10⁻⁴ × 56 × 60 = 2.527" (2.526). n has one more figure, M and the degrees end in ≈. 202 and 233 false of 756 → 0.
  - `newton-one-step`: M to 5 figures, ≈ on the three results. 133, 91 and 76 false of 377 → 1 (a tie).
  - `time-to-anomaly`: "1.213 − 0.1 sin(1.213) = 1.120" (1.119). E to 5 figures, M to four decimals with ≈, t to the second. 3,687 false of 11,498 sampled → 75, each off by just over one unit in the fourth decimal.
  - `transfer-time-between`: "(1.122 − 0.5204)/5.624 × 10⁻⁴ = 17.8 min" gives seconds. The seconds are now printed first (new display value `tofs`), with E, M and n to one more figure. 14,892 false of 14,914 → 15, in the last second.
  - `position-at-time`: no false line; M and n to one more figure so that E₀ can be got from them.
- **Correctness.** The example said "one more step would take it to about 10⁻⁹" after the second step, which had already done so: the residuals are 10⁻² at E₀, 10⁻⁴ at E₁ and 1.6 × 10⁻⁹ at E₂. Rewritten.
- **Drawing.** `keplers-equation-equal-times.svg`: "far half" and "near half" ran past the top of the frame. The viewBox starts 14 units higher, the labels sit 5 units higher (clear of the dot under "near half") and the dashed line between them is longer. Looked at with `svg-shot.ts`.
- **Several prompts:** `mean-anomaly-after`, `time-to-anomaly`; each solution fits both. **Signs:** the negative residual appears only on top of a fraction, "1.4835 − (−0.4483)/0.9608".
- **Left:** nothing.

## orbital-maneuvers

- **Consistency.** Moon μ → 4,903 in `raise-apoapsis` and `hohmann-total` (the last pass had set them to 4,905). No sentence quotes a number for the Moon, so nothing else moves. "round" → "around": 9 places, one of them in the alt text of the Hohmann drawing and in its `<title>` (`orbital-maneuvers-hohmann.svg`), which are still the same words. $\varphi$ is the phase angle here and stays. "five to ten times" for an electric engine's exhaust velocity stays (engines finding 11).
- **Last pass's edits.** `dv1-formula` sits right after the box it derives; nothing points to its old place. The rest right in place.
- **Arithmetic.**
  - `hohmann-total`: "6.898 − 6.469 = 0.428" (0.429). Speeds to four decimals, burns to three, the total with ≈. 173 false of 567 → 0.
  - `transfer-propellant`: "360 s × 9.807 m/s² = 3.530 km/s" now goes through m/s (new display value `vem`) with g₀ = 9.80665, "= 3530.4 m/s = 3.5304 km/s"; the mass ratio and the propellant end in ≈ ("e^(3.912/3.628) = 2.939", really 2.9396). 2,312, 425 and 248 false of 2,312 → 0.
  - `raise-apoapsis`: the two speeds have one more figure, so that their difference is the burn printed (it was 1 m/s or more off in 103 of 408).
  - `bielliptic-saving`: every burn to four decimals, so that 4.0351 − 3.9076 gives the saving (off by up to 1 m/s before in 2 of 12); the text says the sum was taken before rounding.
- **Correctness.** Checked by hand: all of the worked example, the energy table, the phase angle (79.6°, 100°), 0.536 at 15.6, the crossover 11.94, 37% and 71%.
- **Several prompts:** `raise-apoapsis`, `burn-directions`, `hohmann-total`, `hohmann-time`, `transfer-propellant`; each solution and rubric fits both. **Signs:** nothing negative is printed.
- **Left:** nothing.

## oberth-plane-changes

- **Consistency.** Moon μ → 4,903 in `oberth-vinf` and `plane-change-dv` (set to 4,905 by the last pass); no sentence quotes a number for the Moon. Latitude $\varphi$ → $\phi$ in the section on the launch latitude and in the solution of `latitude-floor` (11 places). `combined-apogee` keeps Tanegashima (vehicles finding D3); Baikonur is already gone from it.
- **Last pass's edits.** All right in place: the launch site is in the plane only at launch, the rubric of `latitude-floor`, the recap's 4.8 km/s for a burn of 1 km/s made at escape speed.
- **Arithmetic.**
  - `plane-change-dv`: "2 × 7.612 × sin …" missed the third figure of Δv in 77 of 1,836 variants; the speed has five figures now, 0.
  - `oberth-vinf`: the root of the two printed speeds missed the printed v∞ in 12 of 432; three decimals and ≈, 0 by more than one unit. The multiplier at the end is now given to two figures.
  - `three-burn-plane-change`: the sum of option B did not follow from the speeds printed in 5 of 9 variants; speeds to four decimals, totals to three with ≈, 0.
  - `combined-apogee`: speeds to four decimals, so the "two separate burns" figure can be reproduced in all 27.
  - `plane-change-angle`: 2 of 165 → 0.
- **Correctness.** `plane-change-angle` said plane changes are "the most expensive thing a satellite can do"; the lesson says they are among the most expensive, and leaving for another planet costs more. Now "among the most expensive things". Worked examples (Cape and Kourou, 1.82 and 1.47 km/s, 56% and 63%), the table and both drawings checked: right.
- **Several prompts:** `oberth-vinf`, `plane-change-dv`, `combined-apogee`, `latitude-floor`; each solution and rubric fits both. **Signs:** nothing negative is printed.
- **Left:** nothing.

## launch-windows

- **Consistency.** Latitude $\varphi$ → $\phi$ (47 places; the drawing's label is a plain φ and stays). Unit vectors $\hat{\mathbf z}$, $\hat{\mathbf y}$ bold like their neighbors. The bridge to reference-frames is in two parts, so that it doesn't give the formula away just before the text asks for it: "(It's the angle we called $A_z$ in reference frames.)" where β is introduced, and "We got the answer once before, out of ENU vectors …" where the derivation starts. Vandenberg is gone from `launch-azimuth` and Tanegashima from `ground-relative-speed` (last pass). 283 m/s and 409 m/s agree with the rulings.
- **`window-spacing` settled.** It asked when the "south-easterly window opens" at Baikonur, which never launches that way, and at Tanegashima it had a north-easterly one. It now asks for the time between the site's two *passes* through the plane, one under the climbing half of the orbit and one under the descending half, which is true of any site; the solution adds which of the two each range uses. Cases, answer and tolerance are untouched. Its last paragraph gave the 20-minute daily shift for every orbit, though it holds for the station's (5° a day); it says so now.
- **Last pass's edits.** Right in place (case limits on inclination, the rubric and solution of `parking-orbit-choice`).
- **Arithmetic.**
  - `ground-relative-speed`: "5.588 − 0.409 = 5.180" (98 of 336) and "√(5.285² + 5.308²) = 7.491" (90 of 336). Components to four decimals, the difference and the result to three → 0.
  - `window-spacing`: the printed Δλ missed the third figure of the answer in 20 of 78; three decimals → 0.
  - `late-launch-cost`: ΔΩ, θ and v to four decimals; working from the printed θ and v missed the printed Δv in 458 of 1,550, now in 23, by one unit.
  - `launch-azimuth` (5 of 237 → 2 ties) and `surface-speed` (1 of 39 → 0): one more figure.
- **Correctness.**
  - The text said "most Earth-observation satellites" need only the right inclination and have long windows. They are sun-synchronous, so the node matters (Landsat 9 had 30 minutes, NASA). The long window is now given to a space telescope in low orbit (NuSTAR had about four hours, JPL press kit), and Earth-observation satellites are described as in between.
  - The box "What is done in practice" said geostationary missions "almost always" use a parking orbit. Ariane 5 did not: its upper-stage engine could not restart and burned straight into GTO from Kourou (AIAA vehicle guide). And the Apollo missions coasted for 1.5 to 2 orbits (NASA SP-4029), not "up to three", which is what was allowed. Both put right.
  - "every reachable inclination has two azimuths, one toward the north-east and one toward the south-east" now adds north-west and south-west for a retrograde orbit (the Vandenberg question below it uses 189.7°), and the recap says "each $i$ between $\phi$ and 90°".
  - "Every polar and sun-synchronous launch pays this" → "something like this" (a polar launch pays 10 m/s against a non-rotating Earth, not 74).
  - "round" → "around": 6 places.
- **Several prompts:** `launch-azimuth`, `ground-relative-speed`, `parking-orbit-choice`; each solution fits both. **Signs:** nothing negative is printed.
- **Drawing** looked at: right. The globe figure's caption agrees with the text.
- **Left:** compass directions are hyphenated here ("north-east"), as in the other Orbits lessons and the figures; reference-frames writes "northeast". Not worth a change.

## glossary-orbits-1.yaml (38 entries) and glossary-lab-orbits.yaml (1 entry)

- **Read in full; no edit needed.** The last pass's five changes (the plane at the moment of launch, ISS e ≈ 0.0005, the latitude bounds of a retrograde orbit in two entries, four Newton steps up to e ≈ 0.75) are right and agree with the lessons as they now stand. Latitude is already $\phi$, no entry quotes the Moon's μ, and there is no British "round".
- **Numbers recomputed:** h = 51,950 km²/s, ε = −29.4 MJ/kg, 7.67 and 3.07 km/s, 92.4 min, 23° a revolution and 15½ revolutions a day, a 3.6 km/s burn for v∞ = 2.94 km/s, the three barycenters, the eccentricities. All right.

## Files that are not mine

Nothing is outstanding. What this batch had asked for has been done by its owners since: the two British "round"s in the caption of `src/widgets/orbits/kepler-anomalies.tsx`, latitude as $\phi$ in `glossary-orbits-2.yaml`, and the mean radius in `src/widgets/orbits/_orbitsa-geom.ts`. The captions of all seven figures these lessons show were read again as they now stand and agree with the text around them.

## Checks

`bun run check --lesson` on each of the eight lessons and `bun run check --part orbits`: 0 errors, 0 warnings. The three drawings edited here parse, and every drawing's `<title>` is word for word the alt text in its lesson.

A last scan of all eight lessons (`arith.ts … --approx`, and `--body`) leaves only: seconds turned into minutes or hours; rounding ties (`speed-at-new-radius` 25 of 14,957, `radius-at-anomaly` 1 of 13,338, and the few named under keplers-equation); and one false alarm in the worked conversion of orbital-elements, where the scanner misreads a column vector (the numbers are right).
