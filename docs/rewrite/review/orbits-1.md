# Review: orbits-1

Six lessons read in full (prose, examples, think blocks, problems, solutions, hints, captions). Every number in the prose and worked examples recomputed in Python; every problem sampled (`--n 2`) and at least one variant of each numeric problem recomputed independently. Figure labels checked against the text for all twelve SVGs; the geometry of `keplers-equation-equal-times.svg` checked point by point (scale, focus, minor axis, 11 of 16 dots in the far half). I did not open the app, so the widgets were judged from their source captions only.

Physics errors found: 0 outright errors. One imprecise physical claim fixed (conic-orbits, oblateness and apsidal rotation).

## two-body-problem   verdict: good
Physics: all checked out. Earth–Moon barycenter 4,671 km (0.733 R⊕, "three quarters"); Pluto–Charon 2,126 km, outside Pluto; Sun–Jupiter 742,000 km, just outside the Sun; m_Moon/m_Earth 1.23%. 400 km orbit: ε = −29.4 km²/s², h = 51,954. Two-snapshot example: ε = −23.32, v₂ = 6.475, h = 56,528, v⊥ = 6.281, γ₂ = 14.07°. Molniya 6,900/46,200 km at 10.0 km/s is self-consistent with vis-viva (10.03) and gives v_a = 1.49 km/s. Kepler dates (1602, ellipse about three years later, Principia some eighty years after) fine. Derivations of h and ε conservation and dA/dt = h/2 re-derived.
Prose: Reads like a person talking, with a real opening (the Moon doesn't orbit the Earth). Derivations are fully walked. No passages that need work.
Figures: fine; the two SVGs agree with the text. The `equal-areas` widget was not introduced in the text.
Fixed by me: added a three-sentence lead-in to the `equal-areas` widget saying what to watch.
For the editor: nothing serious. Note that the `barycentre` glossary id is British; ids are not prose, so leave it.

## conic-orbits   verdict: minor
Physics: all checked out. u = 1/r substitution and the oscillator re-derived; ε = −μ(1−e²)/2p and e = √(1+2εh²/μ²) re-derived; b, ae and the end-of-minor-axis-at-distance-a argument checked. GTO example: a = 24,393, e = 0.7286, p = 11,445, r(120°) = 18,003 km. The claim "much less than a third of the way through the orbit in time" holds (8.3% of the period). ʻOumuamua e ≈ 1.20, Moon 0.055, Mercury 43″/century all right.
Prose: Good, with a clear sense of a person pausing on the clever step. One think block's answer was repeated in the paragraph right after it ("the sign of the energy is set by 1 − e² and nothing else"); trimmed. "a third of the way round in angle the satellite is still less than a third of the way out in radius" (line ~241) is true but only just (32%) and compares a fraction of the full turn with a fraction of the way to apogee, which reads oddly; the editor may want to drop that sentence and keep the time comparison that follows.
Figures: fine; captions match. The `conic-explorer` widget had no lead-in.
Fixed by me: (1) problem `oscillator-not-quite-one` solution said oblateness "does exactly this to inclined orbits"; J2 advances periapsis only below 63.4° and turns it backward above (the `apsidal-rotation` glossary entry says the same), so it now says so. (2) Removed the repetition after the energy think block. (3) Added a one-sentence lead-in to the widget.
For the editor: the "third of the way" sentence above. The oblateness framing of that problem (a single ω < 1 in the orbit equation) is really only right for the equatorial case; acceptable as a toy model but worth a word if anyone touches it.

## vis-viva   verdict: good
Physics: all checked out. GTO: v_p = 10.20, v_a = 1.602, v_circ = 3.075, Δv = 1.47 km/s, half-period 5.27 h; "less than a quarter of the ISS speed" (0.21) and "about half" (0.52) right. ε = −μ/2a derivation re-done; same-a circle/ellipse 4.46 km/s at r = a (ends of the minor axis, as the figure's alt text says). Reference table: 92.4 min (6,371 km), 92.6 min with 6,378 km, lunar 100 km orbit 1.63 km/s and 118 min, 86,400 s instead of sidereal gives +77 km. Jupiter's μ correction 0.1% → period −0.05%. Mars departure: v_esc 10.85, √(10.85²+2.94²) = 11.24, burn 3.57. Kepler's third law 1619 right. ~1.8 km/s for a real Cape GTO apogee burn is the usual figure.
Prose: Strong opening puzzle, resolved in the example. The two derivations of ε = −μ/2a (long way and quick way) are both justified. "People who work on orbits use it the way electricians use Ohm's law" is one simile and earns its place.
Figures: fine; both SVG labels match the numbers in the text. The speed-mode `conic-explorer` had no lead-in.
Fixed by me: added a two-sentence lead-in to the widget.
For the editor: nothing.

## orbital-elements   verdict: good
Physics: all checked out. The worked state vector recomputed from scratch: h = (33,941, −12,353, 43,038), |h| = 56,186, i = 40.0°, n = (12,353, 33,941, 0), Ω = 70.0°, r = 7,441, v = 7.570, ε = −24.91, a = 8,000 km, e = 0.100, ω = 30.0°, ν = 50.0°. Perifocal velocity derivation re-done; rotation order R_z(Ω)R_x(i)R_z(ω) and the ascending-node argument for the R_x step are right. Eccentricity-vector constancy proof checked. ISS at u = 30°: 23°. Track shift 23.2°/rev, 15.6 rev/day. London 51.5° N inside the ISS band, Edinburgh 56° outside: right.
Prose: Reads well; the derivation box is long but each step says why. The ISS-at-51.6° opening is hedged ("roughly") as it should be.
Figures: fine, captions match. The `orbit-3d` widget had no lead-in. "Three rotations" runs about 900 words of algebra (perifocal r and v, then the matrices) with no picture of its own; a small drawing of the perifocal frame with the radial and transverse velocity parts, or the velocity hodograph (a circle of radius √(μ/p) offset by e√(μ/p)), would help there, since the text itself calls the result surprising.
Fixed by me: added a lead-in to the widget saying which slider does what.
For the editor: the figure suggestion above. Problem `repeat-track` with N = 16 gives an altitude of about 270 km, which is a little low for a real observation satellite (drag); harmless as an exercise.

## keplers-equation   verdict: good
Physics: all checked out. Molniya: 74% (8.8 h) beyond the minor axis, about 11.05 h north of the equator with ω = 270° ("more than 11 hours"). r = a(1 − e cos E), the half-angle relation and the sector-minus-triangle area re-derived. Worked example: n = 1.6572e−4, M = 1.1932, E₀ = 1.8704, f = −0.01887, f′ = 1.2151, E₁ = 1.8860, f = 8.4e−5, E₂ = 1.8859 (108.05°); next residual 1.6e−9 ("about 10⁻⁹"); r = 29,901 km, ν = 147.9°; 19% of the period, 41% of the angle, 65% of the way up. Time of flight 0–90°: 25.7 min ("26"), 90–180°: 4 h 50 min, ratio 11.3. (r_a/r_p)² = 40.6 and 44.8 ("41", "45"). Hyperbolic M_h = e sinh F − F right.
Corrections list: `keplers-equation`, "1/r² is not all from h; one factor is geometry": **confirmed**. The baseline said both factors of r "come from the conservation of angular momentum". In fact ν̇ = v⊥/r is pure kinematics (angle = arc / radius), and only v⊥ = h/r comes from h. The new text has it right.
Prose: Good. The opening starts on a real problem (geostationary satellites invisible from the Arctic), and the Newton section explains why convergence is quadratic rather than just asserting it.
Figures: both fine; the equal-times SVG checked in detail and agrees with the caption (11 of 16 dots in the far half, 39.5 min apart). The `kepler-anomalies` widget had no lead-in.
Fixed by me: added a lead-in to the widget.
For the editor: the glossary entry `molniya-orbit` (glossary-orbits-3.yaml) says the satellite spends "about eight hours of each orbit" over the north; the lesson says 8.8 h beyond the minor axis and over 11 h north of the equator. Not a contradiction, but "about nine hours near apogee" would match better.

## orbital-maneuvers   verdict: good
Physics: all checked out. LEO→GEO with R = 6,378: v_c 7.669, v_p 10.066, Δv₁ 2.397, t = 19,049 s (5.29 h), v_a 1.618, Δv₂ 1.457, total 3.854 km/s. Energy table −29.4, −8.1, −4.7 MJ/kg. Phase angle 79.6° → about 100°. Radial vs prograde 10 m/s: 50 J/kg vs about 76,750 J/kg. Rocket-equation rule: 37% and 71% at I_sp 320 s. Hohmann maximum 0.536 v₁ at 15.58, crossovers 11.94 and 15.58, escape 3.18 vs 3.85 km/s. Spiral 4.6 km/s, 19% more. I checked numerically over all ratios that Δv₁ > Δv₂ always and that its bracket is always the smaller one, as line 185 claims. Hohmann 1925, Essen: right.
Prose: Good. The opening paradox (speed up twice to end up slower) is set up and resolved well, and "I've given you an argument for this route, not a proof" is the right kind of honesty.
Figures: fine; the `hohmann-transfer` widget is properly introduced.
Fixed by me: "the ion engine's exhaust velocity is some ten times higher" → "an electric engine's exhaust velocity is five to ten times higher" (Hall thrusters are 1,500–2,000 s, gridded ion engines about 3,000 s, against 320 s).
For the editor: this lesson uses R = 6,378 km on purpose (frontmatter), while the four lessons before it use 6,371. So the reader meets a 400 km orbit at r = 6,771 and at r = 6,778, and two slightly different "transfer to GEO" ellipses (a = 24,393 from 250 km, a = 24,471 from 400 km), both coasting "about five and a quarter hours". vis-viva explains the 92.4/92.6 min split, but one sentence here saying why this lesson switches radius would help. Related: the glossary gives the 400 km period as 92.4 min in `orbital-period` (glossary-orbits-1.yaml) and 92.6 min in the LEO entry (glossary-orbits-3.yaml).

## Not checked
How the widgets behave in the browser (judged from their source captions only); the exact geometry of the SVGs other than the equal-times drawing; the J2 repeat-track figure "a few to some tens of km" (it is hedged and I believe it, but I did not compute it).
