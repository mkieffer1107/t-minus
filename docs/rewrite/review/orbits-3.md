# Review: orbits-3

Four lessons read in full (prose, examples, think blocks, problems, solutions, captions). Every number in prose and worked examples recomputed in Python. The 200-day Earth–Mars cell was checked with an independent universal-variable Lambert solver. The lab's Euler and RK4 drift claims were checked by integrating the same orbit. One sampled variant of every problem was checked. Not checked: what the widgets actually show (no browser).

## lamberts-porkchop   verdict: good
Physics: All checked out. Perseverance 30 Jul 2020 to 18 Feb 2021 is 203 days. Hohmann 1 → 1.524 AU takes 258.9 days with Mars leading by 44.3°. In the worked example: Mars moves 104.8° in 200 days, so Δθ = 149.1°, c = 2.437 AU, s = 2.480 AU, a_m = 1.240 AU, β = 0.266 rad, t_m = 252.0 d and t_p = 106.8 d. The Lambert solve gives a = 1.292 AU, e = 0.226, C3 = 10.2 km²/s² and v∞ at Mars = 3.94 km/s. The Hohmann values are C3 = 8.68 and v∞ = 2.65. The percentages (+18%, about 50% faster) are right. The minimum-energy derivation, Euler's parabolic time (with its sign rule), the Δθ = 180° limit becoming Hohmann, the Stumpff, y, f, g and ġ formulas (Curtis algorithm 5.2) and z = (ΔE)² are all correct. The c3-to-burn solution's "doubling C3 costs a few hundred m/s" holds: 3.54 → 3.89 km/s for C3 8 → 16. Perseverance sweeping "roughly 140°" agrees with my rough ephemeris estimate (about 142°).
Corrections list: not in the list.
Prose: Reads well. It opens on a real mission and a real puzzle, and the derivations are walked through in full. The ridge think block is good.
Figures: Fine. Both SVGs agree with the text and captions, and the widget is introduced before it appears. "Solving it numerically" plus the derivation block is about 800 words with no picture. A small plot of t(z) rising monotonically from the hyperbolic end, with Δt drawn as a horizontal line, would show why bisection is safe.
Fixed by me: In the example, √(0.043/2.480) ≈ 0.13, β = 0.265 is now √(0.044/2.480) ≈ 0.133, β = 0.266 (s − c = 0.0436; nothing depends on it).
For the editor:
- Line 56: "In 1761 Johann Lambert proved…". Lambert stated the theorem in 1761 with a geometric argument, and Lagrange gave the analytic proof in 1778. "Showed" or "found" would be safer.
- The lesson says a Mars launch period is "three to four weeks". The `launch-period` glossary entry says "two to four weeks". These are compatible but could be made to agree.

## gravity-assist   verdict: good
Physics: All checked out. Truck and ball: 20 → 80 m/s. Hohmann arrival at Jupiter: V_J = 13.06, probe 7.42, v∞ = 5.64 km/s. Then r_p v∞²/μ = 0.179, e = 1.179, δ = 115.95°, and the law-of-cosines terms are 170.6 + 31.8 + 64.5, giving v_out = 16.34 km/s. |Δv| = 9.56 km/s and the speed gain is 8.93. The new heliocentric orbit has a = 11.9 AU, e = 0.62 and aphelion 19.3 AU, so "about 19 AU, the distance of Uranus" is right. The solar escape speed there is 18.47 km/s. The δ = 2ν∞ − 180° and sin(δ/2) = 1/e derivations are right, as are the optimum v∞ = √(μ/r_p) (e = 2, δ = 60°) and the grazing table (42.1, 7.9, 7.3, 3.55, 1.68 km/s). Voyager 2 (1977, Neptune 1989, about 30 AU), the roughly 175-year alignment, Cassini's VVEJGA, and Parker's seven Venus flybys with a 2024 perihelion about 6 million km from the surface at about 190 km/s all check out.
Corrections list: not in the list.
Prose: Good. The truck-in-a-think block sets up the frame argument well, and the example predicts its answer before calculating it.
Figures: Fine. The two-frames SVG labels (5.64, 7.4, 16.3, Δv) match the example. The hyperbola figure matches the derivation.
Fixed by me: Jupiter's recoil from a 1 t probe gaining 10 km/s is 5.3×10⁻²¹ m/s. The text said "about 10⁻²⁰"; it now says "about 5×10⁻²¹".
For the editor: nothing of substance.

## three-body   verdict: good
Physics: All checked out. JWST's 1% larger orbit would take 1.5% longer, 5.5 days. The effective potential, the Jacobi derivation (Coriolis does no work), and C_J = −2E in normalized units are correct. The L4 force sum is right. The Hill expansion (2 tide + 1 centrifugal = 3) and the L2 mirror are right. Sun–Earth r_H = 1.4965×10⁶ km, against exact L1/L2 distances of 1.49 and 1.50 million km (0.3%). Earth–Moon r_H = 61,524 km, against exact distances of 58,000 and 64,500 km. The collinear e-folding time is 1/(2.53 n), which is 23.0 days. The L4 characteristic polynomial and Routh's μ₀ = 0.03852 (M/m = 24.96) are correct, and so are the mass ratios in the table. Seen from L2 at 1.5 million km, the Earth covers about 85% of the Sun's disc. Jupiter Trojans (more than 10,000), Lucy, two Earth Trojans, SOHO since 1996, Gaia retired in 2025, Euclid, and the NRHO (6.5 days, about 3,000/70,000 km) and CAPSTONE 2022 are all right as stated.
Corrections list: Both changes are confirmed. (1) Moon's Hill radius 61,000 → 61,500: 384,400 × (0.0123/3)^(1/3) = 61,524 km. (2) Radio: the old text said that seen from L1 the Earth lies in front of the Sun's radio emission. That's backwards, because from L1 the Earth and the Sun are in opposite directions. The new text has it right: from the Earth, L1 is in the direction of the Sun, so a ground antenna aimed at a spacecraft parked there points into the Sun.
Prose: Reads well, and the derivations are complete. The radio paragraph switches from L2 (the JWST context of the paragraph before) to L1 without saying so. It's correct, but a reader may wonder why it applies to JWST. It doesn't; at L2 the radio reason is moot.
Figures: Fine. The balance figure is introduced before it appears and the text says which half is which. The widget is introduced ("release one near L4").
Fixed by me: "the few meters per second a year we found above" → "we met above". It was stated, not derived.
For the editor:
- The glossary `hill-sphere` (long) still says the Moon's Hill radius is "about 61,000 km". The lesson now says 61,500, so the glossary should be brought into line.
- Optional: in the "second reason is radio" paragraph, say that it applies to L1 missions such as SOHO, not to JWST at L2.

## lab-orbit-sandbox   verdict: good
Physics: All checked out. The 400 km orbit has 7.67 km/s and a 92.4 min period. A 100 m/s prograde burn puts apoapsis at 765 km (the first 100 m/s lifts it about 365 km, the next 390). I integrated the orbit myself: Euler with 20 s steps gains 18.6% energy in one lap (+1,550 km in a), and RK4 drifts about 1×10⁻⁹ per orbit. Hohmann 400 km → GEO: 2,399.4 + 1,457.2 = 3,856.6 m/s ("3,857"), with a 5 h 17 min coast. The phasing problem's periapses are 274–350 km. The ΔT/T = 3δv/v derivation and δv = d/(3T) are right. The CW argument that you first drift backward and reverse after about 41° of the orbit is consistent with "within a quarter of an orbit". Mars SOI is 577,000 km, Mars moves 2.08 million km/day, and the synodic period is 779.9 days. I checked the claim that a faster v∞ moves the window later: tangential departures need φ = 44.7°, 41.7° and 39.3° at v∞ = 2.95, 4 and 5 km/s, and φ falls with time, so yes. Gemini 4 (June 1965, McDivitt, the stage station-keeping attempt called off) is right.
Corrections list: not in the list.
Prose: Good. The McDivitt opening is concrete, and the predict-then-fly structure works. One explanation needs a look. In the Euler think block, "it arrives there carrying the speed the spacecraft should only have had lower down" is muddled: Euler also *increases* the speed (|v + aΔt| > |v|), so the point is that it ends up both too high and too fast. The paragraph's conclusion (energy and h both creep up) is right.
Figures: Fine. The lab is all widgets, each introduced by a :::sim block that says what to do.
Fixed by me: nothing.
For the editor:
- The Euler think-block sentence above could say "it lands too high and, because the velocity was nudged along a tangent too, slightly too fast as well".
- `trim-drift` solution: "proximity operations use thrusters with forces measured in newtons". Real RCS thrusters are tens to hundreds of newtons (Gemini's OAMS were about 445 N). "Small thrusters" would be safer.
- `mars-phase`: the Ceres variant prints T₂ = 4.6 (it is 4.600) because of number formatting. Cosmetic only.
