# Review: chunk flight-2

Four lessons, read in full (prose, examples, think blocks, problems, solutions, hints, captions). For every problem I ran `bun scripts/content.ts sample <id> --n 2` and checked the variants against my own arithmetic. I ran the lessons' simulators directly with `bun` (`simulateAscent` from `src/widgets/flight/_flight2-ascent.ts`, `simulate` and `optimiseAscent` from `src/widgets/labs/_ascent-model.ts`, `simulateEntry` from `src/widgets/flight/_flight2-entry.ts`) to test every claim the text makes about what the figures show. None of these lessons is in "Writers' corrections on 12 December". Things I could not check: how the widgets and SVGs actually render (I read the SVG text and labels only), and the jax-js sweep in `_ascent-jax.ts`. I counted the sweep cells with the plain TypeScript model on the same 19 × 21 grid instead.

## ascent-trajectories   verdict: minor
Physics: I re-derived the two planar equations, including the horizon-rotation term (the sign is right: γ̇ = θ̇ + v cos γ / r), the small-tilt instability ε̇ = (g/v)ε, and the power law ε = ε₀(t/t₀)^{g/a}. I recomputed 6.9 m/s² → 0.035 rad/s ≈ 2°/s at 200 m/s and 0.2°/s at 2,000 m/s; √(gR) ≈ 7,900 m/s; 500²/6.4e6 ≈ 0.04 m/s²; 1° → 4° → 9°; g·t_b ≈ 1.5 km/s for 150 s; the drag and steering ranges (they agree with `delta-v-budgets`, 0.05–0.15 and 0.05–0.35 km/s); and "less than a third" of orbital speed at MECO (2.5/7.7 = 0.32). The Falcon 9 timeline (Max-Q at about 1:10 and 12 km, MECO at about 2:30 and 70 km, SECO at 8 to 9 min) is right and hedged. The widget's default 1° kick gives MECO at 74 km, 2.34 km/s and γ = 38°, which matches the opening's "2 to 2.5 km/s at 30 to 40 degrees". A kick of 0.5° against 1.5° moves the perigee from 277 to 117 km, so "a fraction of a degree changes the shape of the whole ascent" holds. All problems check out. All checked out.
Prose: Reads well. It thinks aloud ("I'd have guessed an exponential here…"), and each derivation is done step by step and checked on cases. One habit from §3: "There are three things to like about flying this way" introduces a numbered list with bold run-in labels, which is prose chopped into bullets. It would read better as three short paragraphs.
Figures: The gravity-turn SVG labels the kick "a few degrees", while the text (l. 160) and the widget default say "a degree or so". The horizon figure matches the think block. Otherwise fine.
Fixed by me: nothing.
For the editor:
1. `kick-growth` prompt: "climbs vertically with a constant acceleration". The law ε ∝ (t/t₀)^{g/a} assumes v = at, which means starting from rest at t = 0. Add "from rest at liftoff" (problem text, so I left it). Separately, the largest variant (1.5° × 3.5^1.96 ≈ 17°) comes close to the solution's own warning of "well below about 20°".
2. SVG `ascent-trajectories-gravity-turn.svg`: change "a few degrees" to "about a degree" so it matches the text.
3. "There are three things to like…" list (l. 190–194): turn it into prose.
4. Consistency with the lab: this lesson gives Falcon 9 MECO at 2 to 2.5 km/s and 30 to 40°. The next lesson calls a "healthy" handover 2.7 to 2.9 km/s and 18 to 35°. Both are right for their own models (the lab's first stage burns all 411 t with no landing reserve, and its speeds are inertial on a non-rotating Earth). A reader going straight from one to the other will notice. One sentence in the lab saying why its numbers are higher would settle it.

## lab-ascent-sim   verdict: minor
Physics: I re-derived the ledger identity (F_vac/m·dt = −v_e dm/m, so the gain term is exactly the rocket equation and the four losses close the balance). I ran the model for every scenario the text describes:
- Kick 0°: ideal 10,462 m/s ("about 10.5"), apogee 640 km, MECO at 117 km, stage-1 gravity 1,482 m/s, total gravity 3,432 m/s (one third of 10,462), stage-2 steering 715 m/s, ends in burnout.
- Kick 4°: MECO at 43 km and γ ≈ 6°, drag 4,261 m/s, crash, peak q of 2.6 MPa.
- Kick 3° fails with perigee −70 km. Kick 3.5° crashes.
- Default 2°: 352 × 448 km, ideal 9,790 m/s, losses 2,062 m/s (drag + back-pressure 81 m/s), MECO at 89 km, 2.68 km/s, 34°.
- The Max-Q throttle lowers peak q from 33.1 to 31.2 kPa ("about 2 kPa").
- Optimizer: losses 1,478 m/s, ideal 9,437 m/s, 151 × 649 km.
- Sweep grid: 19 × 21 = 399 cells. 20 t leaves 5 orbit cells, and 21 t and 22 t leave none.
I also checked burn time 152 s, g₀t_b = 1,495 m/s, vis-viva 7.39 against 7.53 km/s (0.14 km/s burn), and 8.2/7.6 MN thrust. All five numeric problems' answers and solutions check out.
Errors found:
- l. 190 (before my fix), "Cut the losses": the advice was kick 3°, then "raise θ₂, and lengthen the level-off time to about 400 s". With kick 3° and a 400 s level-off, the only orbits are at θ₂ ≈ 27–29° (the default). Raising θ₂ above about 30° at 400 s loses the orbit (θ₂ = 40° gives perigee −130 km). The working combinations are 400 s with θ₂ ≈ 27–29° (losses about 1,480–1,520 m/s) and 350 s with θ₂ ≈ 31–35° (1,506–1,586 m/s). Fixed (below).
- l. 144: "Part of the difference [9.8 against 9.4 km/s] is that this Earth doesn't rotate… But most of it is the gravity loss of a lofted trajectory." The rotation credit (0.29 km/s in the course budget for the ISS orbit, 0.4 due east) is most of the 0.39 km/s gap. The lab's gravity loss (1.97) is 0.37 above the budget's 1.6, but its drag and steering (0.09) are 0.31 below the budget's 0.4, and those nearly cancel. So "most of it is gravity" is not supported. Left for the editor (it is a physical claim inside a step).
- l. 192: "the first stage then burns for longer, so watch what it does to the gravity loss" suggests the gravity loss rises. In the model, at the default design, it falls a little (stage 1: 1,233 → 1,225 m/s; total gravity: 1,973 → 1,887; total losses: 2,062 → 1,976), because the throttled flight ends lower. Left for the editor.
- l. 228: "by 22 t … none do". By 21 t none do already, so the capacity is just over 20 t. This is not wrong, but it is loose.
Prose: Good lab voice. Each step says what to look at and why. The ledger derivation had one garbled sentence ("Put the second into the first term of the first"), now fixed. The derivation also said the speed equation came from the ascent lesson, but that lesson has no α, so I added the half-sentence that introduces α.
Figures: There is one widget, introduced by the ledger section, and the steps say what to read on it. Fine.
Fixed by me:
- l. 50: said that α (thrust off the velocity) is new here.
- l. 56: rewrote "Put the second into the first term of the first…" as "Replace the first F on the right of F − F(1−cos α) with F_vac − pA_e and divide by the mass".
- l. 190: replaced the level-off advice with the two combinations that work (400 s with θ₂ near 28°, or 350 s with θ₂ between 31° and 35°) and noted that the window is narrow. I checked both against the model.
For the editor:
1. l. 144: rewrite the attribution of the 9.8 against 9.4 km/s gap (see above). Most of it is the missing rotation credit. The lab's higher gravity loss is roughly offset by its lower drag and steering. Relatedly, l. 273 calls the optimizer's 9.44 km/s "very close to the course figure", but the course's 9.4 includes the rotation credit and the lab's figure doesn't. Like for like, the optimizer is about 0.3 km/s better than the budget.
2. l. 192: the throttle-down sentence implies the gravity loss rises. In the model it falls slightly at the default design. Reword it, perhaps as "and see whether the gravity loss goes the way you expect".
3. l. 228: "by 22 t" could be "by 21 t". Confirm against the jax sweep first, since I used the plain model.
4. The MECO-numbers mismatch with `ascent-trajectories`, noted there.

## reentry   verdict: minor
Physics: I re-derived Allen–Eggers in full (dv/dh, the integration, the peak at ρ_c, a_max = v_E² sin γ/(2eH), v = 0.61 v_E), h* = H ln(ρ₀H/(β sin γ)), the heating peak at ρ_c/3 (8 km higher, 0.85 v_E), q̇_max, and the heat-load integral with Γ(½) = √π. All are correct. I also checked the scaling derivation for Sutton–Graves (μv²/δ with δ ~ √(νr_n/v) gives √(ρ/r_n)·√μ·v^{5/2}). Recomputed:
- 29.4 MJ/kg and 3.70 MJ/kg of potential energy from 400 km.
- Capsule example: 167 m/s² = 17 g, ρ* = 6.0e-3, 37 km, 4.7 km/s ≈ Mach 15.
- H ln 30 = 24 km.
- Heating example: 3.1e5 W/m², 1.8 % of ½ρv³, 1,590 K; ×9.7 gives 300 W/cm² and 2,810 K.
- Starship table: A = 63.6 m², β = 5,900 and 385, ratio 15, H ln 15 = 19 km, √15 = 3.9.
The real-vehicle figures (Apollo heat-shield radius 4.7 m, L/D 0.3, 4–7 g; Shuttle under 3 g, cross-range over 1,000 km; Soyuz ballistic 8–9 g) are right and hedged. The ballistic-entry widget gives 7.4–9.9 g at 1–2° for β of 100–2,000, which matches "8 to 9 g".
Errors found:
- Table, l. 36: aluminum from room temperature to vapor is "about 12 MJ". Summing sensible heat to 933 K (0.6 MJ/kg), fusion (0.40), liquid to 2,743 K (2.1) and vaporization (10.9) gives about 14 MJ/kg. The baseline had the same 12. Fixed to 14. "Two or three times over" (l. 39) still holds (29–33 against 14). The recap's "several times" did not, so I changed it to "about twice".
- l. 168: "the difference reaches a factor of two" at 1 to 3 degrees. The widget's own integration gives 1.4–1.7× at 2° and 2.6–3.2× at 1°. Fixed to say so.
- l. 166, "above about 5 degrees… to around 10%": true for β ≤ 400. At β = 2,000 the widget is 14–17 % above the formula at 6–12°. Close enough that I left it.
Prose: Strong. It has the voice the guide asks for ("Look at what happened to β. It canceled."; "I wouldn't have guessed that, and here's how to see it without the algebra"). Derivations are complete and read back. Minor: "So a heavier body gains nothing in peak deceleration, and it pays for its weight in heating" (l. 358) is close to a moral, but it carries content, so I left it.
Figures: The two SVGs agree with the text (0.85 v and 0.61 v, H ln 3 ≈ 8 km; the corridor labels). Gap: from "Ballistic entry and the Allen–Eggers result" (l. 74) to the straight-path figure (l. 360), about 2,000 words of derivation and two worked examples have no picture. A plot of speed and deceleration against altitude (or density) for one β, with the 0.61 v_E peak marked, placed after the read-back at l. 102 or l. 140, would help most. Alternatively the ballistic-entry widget could appear earlier. Also note that the widget's heating peak sits 10–12 km above its deceleration peak, not 8, because it uses the real atmosphere. A reader comparing them may want one clause of explanation.
Fixed by me: aluminum 12 → 14 MJ (table); recap "several times" → "about twice"; l. 168 factor-of-two sentence → "about one and a half times the formula's at 2 degrees, and two to three times it at 1 degree".
For the editor:
1. Add a figure in the Allen–Eggers section (see Figures).
2. Optionally qualify "to around 10%" with "for light to moderate β".

## reference-frames   verdict: minor
Physics: I recomputed:
- 408 m/s at the Cape (Mach 1.2), ω_E = 2π/86,164 = 7.292e-5 rad/s, and the Earth's acceleration toward the Sun, about 6 mm/s².
- ω²R = 0.034 m/s².
- LC-40 ECEF position (916, −5,520, 3,046 km), whose length is 6,371 km.
- The speed table (465, 463, 408, 0).
- Thrust components 7,148 and 2,602 kN against a weight of about 5,400 kN (liftoff mass about 549 t).
- Ṙ_z and the identity Ṙ_z r = R_z(ω × r).
- The ENU unit vectors and matrix, h = u × v = sin A n − cos A e, cos i = cos φ sin A_z, and A_z = 45.0° for 51.6° from 28.56°. The ground-relative correction of "a degree or two" is about 2°.
- The geodetic against geocentric latitude difference: 0.19° max, about 21 km.
All problems check out.
Errors found:
- l. 83: "about 21 km wider across the equator than through the poles". The equatorial and polar radii differ by 21.4 km, so the diameters differ by about 43 km. Fixed to say the radius at the equator is about 21 km longer.
- l. 28: the "four frames at once" sentence counted the body frame twice: "The gyroscopes measure rotation in another. The thrust points along an axis of a third", but gyros and thrust both belong to the body frame. That left local-level missing. Fixed (gyros and thrust in the body frame, tracking radar in the local frame, a third).
- `spin-angle` solution: it computed the sidereal angle and then said "15° an hour… (Relative to the stars it's slightly more, 15.04°)", as if the computed value were not already relative to the stars. Fixed.
- `frames-self` solution: to get position "relative to the pad" it rotated the inertial position into ENU without subtracting the pad's position. Fixed (added "subtract the pad's own ECEF position").
Also l. 36: "a standard catalog of stars pins it down, and the current standard is called J2000". The current realization (ICRF) is fixed by extragalactic radio sources (quasars), not stars, and the equinox itself drifts by precession. J2000 fixes it at an epoch. This is loose rather than wrong in a way that matters here. I left it.
Prose: Clear, well paced and personal ("If you remember one thing from this lesson, I'd make it this rule"). The opening starts on a real puzzle. Derivations are walked through and checked on known cases.
Figures: The meridian and ECI/ECEF SVG labels agree with the text and captions. Gaps: "Four frames, four purposes" (about 700 words, plus the table) describes four sets of axes in words only. A drawing of the four frames together (Earth with ECI/ECEF axes, an ENU triad at the pad, body axes on the vehicle) would help a lot. "Rotation matrices" would also benefit from a small 2-D drawing of frame B turned θ from frame A, with b̂₁ and b̂₂ drawn as components in A, which is the picture the columns rule rests on.
Fixed by me: the four-frames sentence (l. 28); the oblateness figure (l. 83); the `spin-angle` solution wording; the `frames-self` solution (subtract the pad position).
For the editor:
1. Two figures as above, the four-frames drawing first.
2. l. 36: consider "pinned down today by distant quasars rather than stars; the standard frame is called J2000" and a note that the equinox drifts slowly, so the frame is fixed at a date.
