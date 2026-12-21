# gnc-1, the finishing pass

Batch: gnc-architecture, inertial-navigation, ascent-guidance, powered-descent, landing-guidance; glossary-gnc-1.yaml, glossary-gnc-2.yaml; the nine drawings these lessons show. All files are in `content/11-gnc/`.

"False" below means: a printed line does not hold for the numbers printed in it. Counts are over every variant the problem can draw (enumerated by `arith.ts`), before → after. Written as I go; a lesson with no section here was not finished.

## gnc-architecture

- **Consistency.** "max-Q" → "Max-Q" in the title of the gust example.
- **Last pass's edits.** All read in place and right (the lag printed to three figures, `margin-after-nesting` under "How much faster the inner loop must be", the engine-out sentence that points at the ascent-guidance figure). Nothing repaired.
- **Arithmetic.** `margin-after-nesting`: the two lags were printed to 3 figures and then subtracted, "50 − 18.4 − 1.43 = 30.1" (the shown numbers give 30.17). They now have two decimals, the delay's phase shows its step in radians (new display value `lag2r`), and the last line is ≈. 160 of 880 → 0.
- **Read, right as they stand:** the other six problems, the ladder of loop rates, the table, the worked example, both drawings.
- **Left:** nothing.

## inertial-navigation

- **Consistency (N8, N14, N15, and "round").** The quaternion is a plain $q$ and the body rates are $\boldsymbol\omega_b$, with the update written $\dot q = \tfrac12 q\otimes[0, \boldsymbol\omega_b]$, as in the attitude part; the drawing of the strapdown chain says ω_b too. The rotation matrix stays $\mathbf{C}(q)$, because $R$ is the Earth's radius here, and one clause now says it is the attitude lessons' $R$. Latitude $L$ → $\phi$ and $\Omega_E$ → $\omega_E$ everywhere (prose, displayed formula, `gyrocompass-limit`, recap). British "round" → "around": 3; "turned into a fixed frame" (reads as "became") → "rotated into", 3 places.
- **Last pass's edits.** All read in place and right. One sentence of the older text repaired because it was backward: alignment is limited by "the very biases they're meant to overcome" → "the same biases that will make the INS drift later on" (alignment isn't meant to overcome biases).
- **Arithmetic.**
  - `accel-bias-drift`: b to 3 figures and then used, 205 of 700 → 0. b is now printed to 4 figures, the product is ≈.
  - `gyro-bias-drift`: ε to 3 figures and then used, 38 of 126 → 0 (ε to 4 figures, ≈).
  - `crossover-time`: "= 3090 s = 51.6 min" (3090/60 = 51.5) in all 16, and the quotient off in 11 of 16 → 0 (b as computed, ε to 5 figures, seconds to 4). The tool still lists all 16 as "conv" because it doesn't know that s and min differ by 60; each holds.
  - `grade-for-requirement`: ε to 3 figures, then converted, 15 of 55 → 0.
  - `gyrocompass-limit`: divided by the rounded horizontal rate, 2 of 16 (and the degrees in 2 more) → 0. The quotient is now written with the numbers of the prompt.
  - `accelerometer-reading`: the reading printed, less 9.81, did not give the acceleration printed (11.8 and 1.96). The step is now "f − g = (1.2 − 1) g = 1.96", which holds.
  - Prose: "½ × 0.0098 × 600² ≈ 1.8 km" is a product in meters → "≈ 1,800 m, or 1.8 km".
- **Anything else.** Alt text and the drawing's title: "half a b t squared" → "one half b t squared".
- **Checked against the figure's model** (`ins-drift-growth.tsx`, run): 189 km, 3.5 km and 105 m after ten minutes for the three grades, 3.2 m, 2.2 m and 0.44 m with GPS, which is what the table and the text say.
- **Left:** nothing.

## ascent-guidance

- **Consistency.** `engine-out-tgo` no longer calls a four-engine stage "like the Saturn V's": it "has n engines of … each (the Saturn V's had five)"; the numbers are untouched. The two meanings of $a$ (N4) are now told apart where they meet: in the first hint of `insertion-burn-time`, and where vis-viva comes in under "Hitting the orbit". "max-Q" → "Max-Q" (3), "widget" → "figure" (2), "goes round" → "goes around" (1).
- **Last pass's edits.** All right. `insertion-burn-time` now sits under "What closed-loop guidance computes every cycle", where the time-to-go formula (the last thing it needs) is taught; nothing in the prose points to its old place.
- **Arithmetic.**
  - `time-to-go`: "105,000/229.9 = 456.8" (the shown numbers give 456.7), then "267.9 × (1 − e^…) = 182.4" (182.5): about 26% and 23% of 30,855 variants → 0. Laid out like the worked example now: flow to 5 figures, τ to 4, the answer to 3, ≈ where a rounded number is used.
  - `insertion-burn-time`: "45,000/287.4 × (…) = 70.11" (70.12): 63% of 15,912 → 0 (flow 287.43, speeds to a tenth, answer to 3 figures with ≈).
  - `engine-out-tgo`: the two burn times printed did not differ by the extension printed (138.1 − 103.5 and "34.5 s"): 26% of 48,510 → 0 (times to two decimals; the flow with one engine out is now shown as a product, new display value `left`).
  - `pitch-midway`: the angle worked out from the A and B printed was off by more than a unit in 37 of 3,993 → 0 (5 figures, ≈). The time no longer prints as "90.0 s".
  - `speed-error-far-side`: a product in meters was set equal to kilometers. The radius is now in km throughout (new display value `rk`), as in the lesson's own example; 6 of 220 off in the last figure → 0.
  - `gamma-error`: held, but the radius printed as "6691.0 km" → "6691 km".
- **Checked against the figure's model** (`_gnc1-ascent.ts`, run): with the 20% loss at 100 s, open loop reaches orbital speed at 424 s (nominal 363 s) with its perigee at −654 km; closed loop takes 432 s, "about a minute longer", and ends in a 200 × 200 km orbit; the propellant runs out only for a 40% loss before about 100 s or a 30% loss at the start. The text says all of this. Both drawings agree with the text (the five prices are evenly spaced; the five pitch angles are linear in the tangent).
- **Left:** nothing.

## powered-descent

- **Consistency.** 338 kN stays as the course's figure for a Merlin at its lowest throttle, with the clause the engines report asks for ("nearer 300 kN at sea level, as that lesson went on to show; we'll use the round figure"; "that lesson" is throttling-gimbaling, linked in the sentence before). The landing burn: the lesson said of its 12-second burn from 1.5 km "the real figures … aren't published … but this is their size", which contradicts the ruling (about 300 m/s, four or five kilometers up). It now says a real burn lights four or five kilometers up at about 300 m/s, going by the webcasts, and why: the stage is faster to begin with and the burn isn't flown at full thrust (318 m/s and 4.7 km need about 73% of one Merlin at 30 t). The opening's "a couple of hundred meters per second" → "two or three hundred". The lesson's own example (250 m/s, full thrust, 1,530 m) is unchanged.
- **Last pass's edits.** All right (Δv = 371, 12.07 − 9.81 = 2.26, t_b ≈ 110 s; `hoverslam-judgement` moved up to "Paying for the landing", after the gravity loss it needs; "One of this lesson's practice problems asks how late" still points at `ignition-delay-margin`).
- **Arithmetic.**
  - `ignition-altitude`: "198²/(2 × 20.37) = 962.4" (962.3): 30 of 63 → 0 (deceleration to 5 figures, ≈).
  - `landing-propellant`: "592/26 − 9.81 = 12.9" (12.96; the code uses 591.5 kN, and the prompt had rounded it), "150/7.67 = 19.5" (19.56), "150 + 9.81 × 15.5 = 301.9" (302.1), and the propellant in a few: 591 of 720 with at least one false line → 0. The prompt now gives the thrust as it is, 591.5 kN.
  - `ignition-delay-margin`: "200²/(2 × 8.63) = 2318" (2317) in 241 of 315, and the delay from the rounded heights in 36 → 0.
  - `exact-ignition-altitude`: the last line put rounded masses into a bracket that is a small difference between two nearly equal times, so the numbers printed gave 853 m where the line said 857: 240 of 270, and 143, 98 and 90 in the three lines before it → 0. The exhaust velocity is kept to one more figure (2766.4), the bracket is given as a value worked out from unrounded masses (new display value `br`), and the solution and the third hint say why it must not be rounded: a mass rounded to 4 figures moves the answer by up to 6%, past the 2% tolerance.
  - Prose: "28,000 × 9.81 = 275 kN" and "250²/(2 × 2.26) = 13.8 km" now show the step from newtons and meters.
- **Checked against the figure's model** (`_gnc1-lander.ts`, run): ideal ignition altitude 1,752 m from 32 t, 4.1 t burned; the Falcon 9 lit too early stops with no way to hover; the test rocket lit too early hovers, and runs dry if lit high enough. The text says this. The caption already gives F_min/W = 1.35 "near empty" (25.6 t), which agrees with the text's 1.23 at 28 t (its wording is under "For files that are not mine"). The drawing's five heights and speeds are right.
- **Left:** nothing.

## landing-guidance

- **Consistency.** The landing burn: "a kilometer or two up, falling at a couple of hundred meters per second" → "four or five kilometers up, falling at about 300 m/s" (ruling). The figure starts at 1.5 km and 200 m/s, so its introduction now says that is "partway down a real landing burn" (a steady deceleration from 318 m/s at 4.7 km passes 1.5 km at 180 m/s). "swing the whole vehicle round" → "around". The bridge sentence on **T**, ρ₁ and ρ₂ and the 338 kN / 275 kN stay.
- **Last pass's edits.** `constant-decel-tgo` sits in "Choosing time-to-go", where 2h/|v| is taught, and nothing points to its old place; `require: thr > 40` in `divert-thrust` makes its last sentence true; the glossary-style "t_go" in the rubric is math now. All right. One finished further: the worked example's "1,500 kg × 9.85 m/s² = 14.8 kN" now shows its step, "1,500 × 9.85 ≈ 14,800 N = 14.8 kN".
- **Arithmetic.**
  - `divert-thrust`: "1300 kg × 10.0 m/s² = 13.1 kN" (the shown numbers give 13.0): 1,846 of 11,415 sampled → 0. Accelerations to 4 figures, the product in newtons (new display value `FN`), then the kN. The throttle printed also differed from the printed thrust over 30 kN by more than a unit in 30% of variants → 0 (two figures).
  - `divert-tilt`: "arctan(2.34/28.7) = 4.67°" (4.66°): 3,245 of 9,147 sampled → 0 (4 figures, ≈).
  - `shortest-tgo` (the scanner can't see these, because they're in words): "at most 16.7 … of that 9.81 … leaves 6.86" (6.89): 105 of 175 → 0 (two decimals). The acceleration at the start of the burn was more than a unit from what the printed time-to-go gives in 143 of 175 → 3 (time to 4 figures).
- **Anything else.** The rest-to-rest drawing shows five moments a quarter of T apart, which is four equal steps; the caption, the alt text and the drawing said "five equal steps of time" and "one for each quarter", now "five equally spaced moments" and "a quarter of the time T apart". The divert drawing's "1,500 kg × 9.85 = 14.8 kN" has its m/s².
- **Both drawings checked** (nobody had): the positions, speeds and accelerations of the five rows, the cubic path point by point, and the vector triangle are all to scale and agree with the text.
- **Checked against the figure's model** (`_gnc2-landing.ts`, run over both sliders). The end of the burn asks for more than full throttle from 13.5 s down; the thrust points down at the start from 10 s down; the end sags below 40% from 21 s up; the planned path dips below the pad from 24 s up; a 300 m divert takes the peak throttle from 88% to 93% and the tilt from 0 to 19°. With limits, 21 to 23 s stops just above the pad and climbs, as the solution of `constraint-list` says; from 24 s it reaches the ground too early and still moving, because the plan itself dips below the pad, which the rubric covers.
- **Left:** nothing.

## glossary-gnc-1, glossary-gnc-2

- `inertial-navigation-system`: $[\boldsymbol\omega\times]$ → $[\boldsymbol\omega_b\times]$ (N8), and it now says what **C** and ω_b are; before, neither was defined.
- `initial-alignment`: ε/(Ω_E cos L) → ε/(ω_E cos φ), with the words to match (N14, N15).
- `tower-catch`: "Recovering a booster" → "Recovering a stage", and the first catch of a Starship upper stage coming back from orbit, November 2026, is added beside the booster's in October 2024. Checked: 14 November 2026, reported by CBS Austin, Aviation24 and others; starship-flight says the same.
- The last pass's edits, including the reason in `recovery-propellant-reserve` (checked against booster-recovery's worked example) and `landing-burn`, are right.
- The φ in the bank-angle entries is a bank angle and stays.

## The 25 findings that name these files

- **Applied, 10 entries, 8 separate matters:** Merlin's 338 kN (engines 1); the Saturn V's engine count (vehicles 3, saturn-apollo 1); the landing burn (vehicles 10, falcon-recovery 2); strapdown symbols (N8); latitude (N14); Earth's rate (N15); the two meanings of $a$ in ascent-guidance (within N4); the tower catch (starship, single places). "Max-Q", "around" and "figure" come from the wording rules, not from a finding.
- **Nothing to change in these files, 15 entries.** Either the text here is the side that is right (the deck the size of a football field, falcon-recovery 4; Apollo's radio tracking, saturn-apollo 4; the entry burn's 15–30 s, falcon-recovery 3), or the finding only lists a file of this batch, or its change belongs to another file. `landing-guidance-divert.svg` and `gnc-architecture-loop.svg`, listed as never read, have now been read.

## For files that are not mine (as they stood at hand-back)

Already done by their owners, checked: the 338 kN note in throttling-gimbaling; "straight above or below" in keplers-equation; and in booster-recovery "the wrong way around", the ruling's sentence on the 0.3 km/s of a real booster, and the simulated stage that doesn't land without its entry burn.

Still open, both small:

1. `src/widgets/gnc/suicide-burn-lander.tsx`, l.68, in the caption (falcon-recovery 5): `</M> near empty)` → `</M> at its 25.6 t dry mass)`. The caption's 1.35 is at 25.6 t; the lesson around it calls the 28 t stage nearly empty and gets 1.23. Both are right, but they are the same words for two masses.
2. `content/11-gnc/09-entry-guidance.md`, near l.160, optional: "A capsule can steer a few tens of kilometers." → "A capsule returning from orbit can steer a few tens of kilometers, or a little over a hundred with an L/D of 0.3." The glossary's `cross-range` already says so. (gnc-2's report had not reached this lesson yet.)

## Not finished

None. All five lessons, both glossaries and all nine drawings are done.
