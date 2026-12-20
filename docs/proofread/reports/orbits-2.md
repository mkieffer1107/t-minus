# orbits-2: proofread report

## rendezvous
Read: all (frontmatter, prose, both examples, derivation, think blocks, figures' captions and alt text, all 7 problems sampled; the cw-relative-motion widget's presets read to confirm "start 2 km behind the station" is its default)
Fixed:
- L82 (correctness/consistency): "each burn is 7.6686 − 7.6254 = 0.0433 km/s … the pair costs 87 m/s" → "= 0.0432 km/s … the pair costs 86 m/s". The printed subtraction did not check (7.6686 − 7.6254 = 0.0432; 2 × 43.2 = 86.4). Computed: with the page's own rounded a = 6702.6 km the pair is 86.5 m/s; with unrounded intermediates it is 86.6–86.7 m/s, so the editor may prefer carrying a fifth decimal and keeping 87. All other numbers in the example recomputed and right (T = 92.56 min, T_ph = 5461 s, a = 6702.6 km, periapsis 6627 km / 249 km, v_a = 7.6254 km/s), as are the synodic aside (1.1 %, 4°/orbit, 89.5 orbits, 5.76 days) and the ISS example (0.884, 3.54, 8.3, 16.7 km).
- L341 (markup/correctness, prograde-push solution): "Δv/n = {{dv}} × 10⁻³/{{n:e4}} km" printed "1.4 × 10⁻³/1.0949 × 10⁻³ km", which by precedence divides by 1.0949 and multiplies by 10⁻³; denominator now in parentheses.
- L416 (language, gemini-explained solution): "the capsule climbs above the target" → "the spacecraft climbs …": the second prompt (a spacecraft behind a station) has no capsule.
- L398 (language): aside title "Dr Rendezvous" → "Dr. Rendezvous" (American usage; Aldrin's nickname is usually written so).
Left for the editor:
- Problem placement, not clear enough to move: `gemini-explained` (self, L402) sits in "Approaching: V-bar and R-bar". Its first prompt and first rubric point (why thrusting at the target falls behind) are taught in "Pushing off from the target"; its second prompt (2 km behind a station on the V-bar, how to close) and third rubric point lean on the approach section. If the editor sees it as the Gemini 4 explanation, move it to the end of "Pushing off from the target".

## perturbations
Read: all (prose, derivation box, example, both figures' captions and alt text, all 7 problems sampled; the sun-sync-designer widget's controls read to confirm the instruction at L260). Table of accelerations recomputed row by row (point mass, J2, lunar and solar tidal, drag at β = 100, sunlight): all right to the order shown.
Fixed:
- L271 (correctness): 700 km Sun-synchronous example, "cos i = … = −0.1425" → "−0.1424". From the printed factors, 1.991e-7 / (1.5 × 1.0826e-3 × 0.8120 × 1.060e-3) = 0.14245 → 0.1424 (exact constants give 0.1424 too); i = 98.2° unchanged.
- L346 (correctness): "the last few hundred kilometers go in days" → "the last hundred kilometers or so go in days". With the lesson's own formula and density table, a β = 100 kg/m² satellite takes about 46 days to come down from 300 km and 12 from 250 km, but 2 days from 200 km (1–6 days for β = 50–300).
- L447 (correctness, reboost-budget solution): dropped "That's small for a year's flying, but", leaving "At solar maximum the density, and the cost with it, can be several times higher." The figure it followed is a total over 1–10 years and can reach about 1,500 m/s (z = 350 km, β = 50, 10 years), so "small for a year's flying" did not fit many variants.
- L70 (several prompts, one rubric): rank-perturbations' second prompt asked only about drag in low orbit, but the third rubric point and the solution's last paragraph grade the GEO case; added "Then say which perturbations matter for a satellite in geostationary orbit, and what they do."
- L260 (reference): "In the widget, pick an altitude…" → "In the figure below, pick…" (the reader never meets the word "widget"; this is the instance listed in STATE.md's cross-file item).
- L31 (language): "for ever" → "forever" (American; conic-orbits writes "forever").
Left for the editor:
- L367: "Visiting cargo ships do these reboosts, a few meters per second at a time." Recent ISS reboosts by Progress and Cygnus are about 0.5–1.5 m/s each (NASA ISS vibration handbook and station blog, 2024–26); larger altitude raises exist, so I left it. "about a meter per second at a time" would be safer.
- Nothing else: the J2 derivation (torque, h sin i, the 3/2 from ⟨Φ₂⟩, the eccentric-orbit p²), the ISS rate (−1.01e-6 rad/s, −5.0°/day, 72 days), the 20-minute window shift, 63.4°, the drag derivation and the ISS example (5.20e10, −1.04e-3 m/s, 90 m/day, 5.9e-7 m/s², 19 m/s/yr) all check.

## orbit-zoo
Read: all (prose, both think blocks, example, figure captions and alt text, the constellation-viewer widget's caption and controls, all 8 problems sampled). Recomputed: the table's periods (90.5/127.2, 94.6/100.9 min), Molniya apogee 39,770 km and e = 0.737, GEO radius 42,164 km and 3.07 km/s and 265,000 km round, 1/16 and 1/9, 0.24 s, GPS sees 38 % of the Earth, the 550 km example (sin η = 0.8344, η = 56.55°, λ = 8.45° = 0.1475 rad, 941 km, T = 5739 s = 95.6 min, 4.5 min, 7.3 ms, d = 1123 km, 15 ms, 477 ms, ratio 65), the 35° mask (0.7541, 48.95°, 6.05°, 0.51), N ≥ 184, 8.6 × the floor, i + λ = 61.45°, node 4.5°/day at 550 km and 53°, 2° = 1,470 km.
Fixed:
- L76 (correctness): "2^{2/3} = 1.587, and 42,164/1.587 gives a = 26,562 km" → 1.5874 in both places (42,164/1.587 = 26,568; /1.5874 = 26,562).
- L74 (reference): "[Kepler's second law](lesson:keplers-equation)" → "(lesson:two-body-problem)": the law and its key block are in two-body-problem ("Equal areas in equal times"), and keplers-equation itself links the law there.
- L316 (reference): the constellation-viewer figure was dropped in with no word of introduction; added one sentence before it: "You can build a shell yourself in the figure below, starting from Starlink's first, and see where the gaps open as you take planes away." (matches its caption and controls).
- L102, L104 (sync-orbit-altitude solution): {{r}}, {{z}} → {{r:5}}, {{z:5}}. At four figures the shown subtraction did not check ("42,160 − 6378 = 35,790", "20,430 − 3396 = 17,030"); now 42,164 − 6378 = 35,786 and 20,428 − 3396 = 17,032.
- L170, L172 (footprint-radius solution): {{lamd:3}} → {{lamd:4}}; "6378 × 13.4 × π/180 = 1494" did not check (gives 1492); now 13.42.
- L240, L246 (pass-duration) and L374 (constellation-lower-bound): {{lam:3}} → {{lam:4}}; "2 × 0.147/2π × 5739 s = 4.49 min" gave 4.48, and (1 − cos 0.161)/2 gave 0.00647 against the printed 0.00644.
Left for the editor:
- nothing of substance. (Minor: the Walker section reuses T for the number of satellites a page after T was the period; it is defined where it is used and is the standard notation, so I left it.)

## interplanetary
Read: all (prose, both think blocks, the example, both figures' captions and alt text, the warning, all 8 problems sampled). Recomputed: equal-pull radius 259,000 km; (3.0e-6)^0.4 = 0.00618 and r_SOI = 925,000 km (2.4 Moon distances, 3.6 × the equal-pull radius, 0.62 % of 1 AU); 2^{1/5} = 1.15; a_t = 1.888e8 km = 1.262 AU; 29.78, 32.73, v∞ = 2.9446; 21.48, 24.13, 2.65; 2.237e7 s = 259 days; Venus 2.50 km/s and 146 days; C3 = 8.67; v_p = 11.24, Δv = 3.57, v_esc = 10.85, 6.12, saving 2.55, hypotenuse +0.39; Mars capture 5.44 − 3.36 = 2.08 and 0.69 km/s; 687 days, 135.7°, 44.3°, 780 days = 25.6 months, 0.46°/day, 255°, 454 days, 972 days = 2.7 years, 96 days before opposition; the half-ellipse is 587 million km long ("some 600 million").
Fixed: L350, the pointer to the orbit sandbox (made later; see lab-orbit-sandbox)
Left for the editor:
- (Settled later, see lab-orbit-sandbox: L350's pointer to the sandbox was wrong and is now reworded. That is the only change to this lesson.)
- Cosmetic only: in oberth-saving's solution the four-figure intermediates do not quite reproduce the next line (√(5.5² + 10.93²) − 7.726 prints 4.506; by hand 4.510). The answer is unaffected, so I left it.

## lamberts-porkchop
Read: all (prose, think blocks, derivation box, the example, both figures, all 6 problems sampled). The porkchop-plot widget and its solver (_orbitsb-lambert.ts) read, and its grid run in bun from my scratch folder to check the lesson's claims about it.
Checks: Perseverance 30 Jul 2020 → 18 Feb 2021 = 203 days; its transfer angle from JPL mean elements is 143° ("roughly 140°" is fine). I solved the 200-day example with my own universal-variable solver: Δθ = 149.1°, c = 2.437, s = 2.480, a_m = 1.240, β = 0.266, t_m = 252 d, t_p = 107 d, a = 1.292 AU, e = 0.226, C3 = 10.2, v∞ at Mars = 3.94, +18 %, +49 %, all as printed. Curtis's Stumpff/y(z)/f,g formulas as printed are right. Widget: opens on the 2026 window, uses bisection on z on a 64 × 64 grid (3,627 cells solved, "about four thousand"), clicking a cell gives C3 and arrival v∞. With real orbits the 2026 window has 91 cells with C3 ≤ 11 and v∞ ≤ 3.2 (all Type II); 2031 and 2033 have none, so "not every window has dates that meet both limits, and this one does" is true.
Fixed:
- L303, L308 (pick-a-launch-period, reference to the figure): the solution said "I'd start by finding the C3 = 11 contour on the plot", and the rubric said "(inside the contour)", but the widget draws contours only at 9, 10, 12, 15, 20 and 30. The solution now says the C3 = 11 line lies between the 10 and 12 contours and that clicking a cell shows its C3; the rubric says "(its edge lies between the 10 and 12 contours)".
Left for the editor:
- The widget (src/, not mine) could simply add 11 to its contour LEVELS, which would make the problem's first step direct.
- `transfer-angle` sits in "Reading a porkchop plot", but its graded answer (the transfer angle) is taught by the 200-day example in "Faster than Hohmann". Its Type I/II question, though, uses terms defined only in the porkchop section, so the placement is defensible and I left it.
- (Settled later, see lab-orbit-sandbox: the L270 pointer, "fly a whole mission from a cell you pick", was wrong and is now reworded.)

## gravity-assist
Read: all (prose, three think blocks, the Jupiter example, both figures with their alt text and SVG labels, the table, the rule box, all 7 problems sampled; required-periapsis and turning-angle-calc at --n 6 to 8).
Checks: Hohmann arrival at Jupiter V_J = 13.057, v = 7.414, v∞ = 5.643 km/s; r_p v∞²/μ = 0.179; δ = 115.9°; 170.5 + 31.8 + 64.4 → 16.33 km/s; base 2 × 5.64 × sin 57.95° = 9.56; 16.33 − 7.41 = 8.92; the orbit after the flyby has aphelion 19.4 AU (Uranus is at 19.2); √2 × 13.06 = 18.47, and reaching it with v∞ = 5.64 needs δ = 160°, so r_p = 59,000 km, inside Jupiter: "a faster arrival as well as a closer pass" is right. Table √(μ/R): 42.1, 7.91, 7.33, 3.55, 1.68. 1 t × 10 km/s / 1.898e27 kg = 5.3e-21 m/s. The optimum-v∞ derivation is right. Voyager 2 (1977 → Neptune 1989, 30 AU), the 175-year alignment, Parker (7 Venus flybys, about 6.1 million km above the surface and 192 km/s in Dec 2024) and Cassini's VVEJGA all check. The two-frames SVG is drawn to scale (13.06 ↔ 202 px, dotted circle r = 5.64) and has the dotted circle the text points to.
Fixed:
- L194 (required-periapsis solution, consistency): `{{rp:4}}` → `{{rp:5}}`. The page printed "r_p = 10,050 km … the altitude is r_p − R = 3669 km", but 10,050 − 6378 = 3672; now it prints 10,047, and 10,047 − 6378 = 3669.
Left for the editor:
- required-periapsis, Jupiter case: low v∞ with a small turn puts the "flyby" very far out, e.g. v∞ = 4 km/s and δ = 20° gives r_p = 3.8 × 10⁷ km (530 R_J, about 80 % of Jupiter's 48-million-km sphere of influence), where a patched conic is no longer a fair model. The answer is right for the model as stated. A `require: rp < 2e6` or so on the Jupiter case would keep the plans realistic (parameter ranges are not mine to change).
- L212 (cosmetic): from the printed numbers, e = 1 + 714,900 × 5.64²/1.267e8 = 1.1795, which rounds to 1.179, not 1.180. The 1.180 and δ = 115.9° come from carrying v∞ = 5.643. With 5.64 exactly, δ = 115.95°. The figures are drawn with 115.9° and e = 1.18, so I left it.

## three-body
Read: all (prose, the four think blocks, both figures and their alt text, both tables, the key box, the aside, all 6 problems sampled). Also read the lagrange-points widget's caption and controls.
Checks: 1.5 % of a year = 5.5 days; the L1/L2 expansion and the L4 vector sum are right; 1.496e8 × (1e-6)^(1/3) = 1.50e6 km. I solved the collinear points: Sun–Earth L1 1,491,000 km and L2 1,501,000 km from the Earth; Earth–Moon 58,000 and 64,500 km, against a Hill estimate of 61,500. That gives 0.3 % and about 5 %, as printed. The unstable e-folding time at Sun–Earth L1/L2 is 23.0/23.4 days. The quartic at L4, μ = ½(1 − √(23/27)) = 0.0385 and M/m = 24.96 (Routh 1875) are right, and so are the M/m table, the Trojan count (over 10,000) and the Earth's two Trojans. JWST's six-month halo, SOHO (L1 since 1996), Gaia (to 2025), Euclid, the Gateway NRHO (6.5 days, about 3,000 by 70,000 km) and CAPSTONE 2022 all check. The linearization lesson does carry the "purely imaginary → the terms we threw away decide" warning. The widget does let you click to release a particle at rest and has a "Release near L4" button, as the text says.
Fixed:
- L290 (reference to a problem the reader never sees): "hides most of its disc (one of the problems below works out how much), so a spacecraft…" → "hides most of its disc, so a spacecraft…". l2-eclipse is not `quick`, so it isn't shown in reading.
Left for the editor:
- L232: "NASA's Lucy mission is visiting some of them". As of now Lucy has flown past two main-belt asteroids, and its first Trojan encounter is in 2027. "is on its way to some of them" would be exact. I left it because "is visiting" can be read as describing the mission.
- why-halo rubric line 1 says a halo orbit makes station-keeping "cheap", as if it were cheaper than holding position on the point. Both need the unstable mode removed at about the same cost; the real differences are the eclipse and the insertion burn. The solution words it more carefully ("has to be controlled whatever it does"). Consider "staying near it always needs station-keeping, a few m/s a year".

## lab-orbit-sandbox
Read: all (prose, every step, sim box, think block and measure label, all 7 problems sampled). Read both widgets: src/widgets/labs/orbit-sandbox.tsx, orbit-mission-planner.tsx and the _orbit-* helpers. I ran their own Euler/RK4 steps and window scan in bun.
Checks (all with the lab's R = 6371 km, which the widget also uses): T = 92.4 min, v = 7.67 km/s; a 100 m/s prograde burn gives an apoapsis of 765 km. 400 km → GEO: 2,399 + 1,457 = 3,857 m/s with a 5 h 17 min coast. Euler at 20 s gains 18.6 % in energy and 1,550 km in a on lap 1 ("nearly 20 %", "more than a thousand km"); RK4 drifts 1.0e-9 per orbit. The ±1 % / 5 % / 2 km / 2 m/s step conditions, 3° lead, 300× warp, diamond marker, "Ap" label, half-day slider, dashed path and ring, 2-million-km green bands and the 577,000 km SOI all match the code. v∞ 2.94 → 4 km/s moves the window from days 296–303 to 305–306 (later, narrower), and a second dip appears (day 395 at 4 km/s). Synodic 779.9 d. Gemini 4 (June 1965), Mars e = 0.093, i = 1.85° check.
Fixed:
- L196 (correctness about the figure): "The curves are the [[clohessy-wiltshire-equations]] solved live" → "The curves are the same loops and drifts that the [[clohessy-wiltshire-equations]] gave in the rendezvous lesson". The strip plots the exact relative position of two Kepler-propagated craft (lvlh() in _orbit-core.ts); no CW solution is computed anywhere in the sandbox.
- L232 + L246 (reference to a problem the reader never sees): the sim box said "the trimming problem below tells you how much", and L246 promised "a shortcut" that only the non-quick trim-drift problem gave. The recap also quoted its δv = d/(3T). L232 now says "the shortcut just after this step tells you how much". L246 now states the shortcut: "A retrograde burn of $\delta v = d/(3T)$, where $T$ is the period, undone by the same burn prograde one lap later, closes a gap $d$. At 400 km that's only 0.6 m/s for a 10 km gap, which is why rendezvous thrusters are so feeble." (10,000 m / (3 × 5545 s) = 0.60 m/s.)
- L137–138 (hohmann-first-burn case names, consistency): "20 200 km" → "20,200 km" and "35 786 km" → "35,786 km". These were the only space-separated thousands in the part. Both are now quoted YAML strings, because the comma would otherwise split the flow mapping. Sampled: the prompts read "the GPS altitude of 20,200 km".
- Settled from the earlier lessons (both files are in this batch; both passed check): the planner sets a departure day and a prograde v∞, with no parking orbit, no injection burn (the sandbox's slider stops at 3,000 m/s) and no porkchop cell.
  · interplanetary L350: "You can fly the whole sequence, from parking orbit and departure date to the burn, in the orbit sandbox" → "You can choose the departure day and $v_\infty$ and fly the transfer yourself in the orbit sandbox".
  · lamberts-porkchop L270: "You can fly a whole mission from a cell you pick in the orbit sandbox" → "You can fly a transfer to Mars yourself, choosing the departure day and $v_\infty$, in the orbit sandbox".
Left for the editor:
- The lab uses R = 6371 km throughout (text, problems, and R_EARTH in src/widgets/lib/math.ts). AUTHORING §9 says the Orbits part uses 6,378 km for orbit geometry (with 6378: 92.6 min, 2,398 + 1,457 = 3,854 m/s, 5 h 17 min). Changing only the text would make it disagree with the widget's readouts, so I left it.
- L91: "The panel shows three numbers: ε to six figures, h, and the energy drift". The readout panel shows ε (and periapsis, apoapsis, period, speed, Δv used); h and the drift are printed at the bottom right of the drawing. Consider "The figure shows three numbers worth watching".
- mars-phase solution ends "For Mars these are the course's figures of 259 days and about 44°" even on the Ceres and Jupiter variants. It reads as an aside, so I left it.

## glossary-orbits-2.yaml (32 entries: maneuvers, plane changes, launch windows, rendezvous, perturbations)
Read: all, every short and long.
Checks: 130 m/s per degree (133.9), 28.5° → 3.78 km/s, GTO apogee burn 1.82 vs 2.97 km/s, Kourou about 1.5, escape at 400 km 10.85, 1 km/s → v∞ 4.76, ISS azimuth 44.9°, 0.25°/min → 0.196° → 26 m/s, the CW formula and its drift solutions, R-bar drift ahead and below, the J₂ formulas, Mars J₂ 1.96e-3, SSO 98.2° at 700 km, the ȧ derivation, the perturbation sizes at 400 km (J₂ 1.2e-2, drag about 1e-6, lunar tide 1.2e-6, solar 5e-7), ISS 50–150 m/day and about 20 m/s/yr, GEO about 50 m/s/yr (these agree with the perturbations lesson). No short has a raw _ or ^ (the J_2 alias is rendered as TeX by aliasTex).
Fixed:
- hohmann-transfer long (consistency/arithmetic): "$2.40 + 1.46 = 3.85$" → "$2.40 + 1.46 \approx 3.85$". 2.40 + 1.46 is 3.86. The exact total is 2.398 + 1.457 = 3.854, and orbital-maneuvers L235 writes the same sum with ≈.
Left for the editor:
- bi-elliptic-transfer long: "The saving is a few percent at most." With r_b → ∞ the saving over Hohmann peaks at about 8 % (near r₂/r₁ = 60; 3.2 % at 15.58, 7.1 % at 30). The lesson itself says "a few percent" without "at most". Consider dropping "at most" or saying "at most about 8 %".
- The file's header comment says "manoeuvres" (British spelling). It isn't shown to readers.

## glossary-orbits-3.yaml (29 entries: orbit zoo, interplanetary, Lambert, gravity assist, three-body)
Read: all, every short and long.
Checks: LEO periods 90.5–127 min, GEO 42,164 km/3.07 km/s/0.48 s, Molniya a = 26,562, apogee 39,770 km, e = 0.74, footprint λ = 8.45° and 941 km at 550 km/25° (R = 6378, as in orbit-zoo), SOIs 0.925/0.577/48.2 million and 66,200 km, GTO C3 −16.3, TMI 11.24 − 7.67 = 3.57, Mars capture 2.08 km/s and about 0.86 into a 50,000 km apoapsis ellipse, Hill radii, L-point stability, 23-day e-folding. No short has a raw _ or ^.
Fixed:
- capture-burn long (language): "… under 1 km/s. [[aerocapture]] and aerobraking use…" rendered a sentence starting in lower case (the term's name is "aerocapture"). It is now `[[aerocapture|Aerocapture]]`.
Left for the editor:
- halo-orbit lists "Lissajous orbit" as an alias ("also: Lissajous orbit, NRHO"), but its own long text says Lissajous orbits are a different, non-closing family. This is minor and could stay for search.
