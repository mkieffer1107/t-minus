# Review: propulsion-3

Five lessons, read in full (prose, examples, think blocks, every problem with one sampled variant, hints, captions, figure alt text and SVG labels). Numbers recomputed with `python3`, including the ideal-rocket model of `src/widgets/propulsion/_propb-chem.ts` for the design project. None of these lessons is in the writers' corrections list, except for the note there that `engine-cooling` and `throttling-gimbaling` did not yet link to `injection-ignition` (now done, below).

## engine-cooling   verdict: minor
Physics: All checked out. Sun's surface flux σT⁴ at 5,772 K = 63 MW/m²; Dittus–Boelter algebra to G^0.8 D^-0.2 (10^0.2 = 1.6); G_t = p_c/c*; 3^0.8 = 2.41; the worked example (resistances 6.67, 0.25, 1.00 ×10⁻⁵; q = 39.8 MW/m²; T_wg 747 K, T_wc 648 K; 84%, 3%, 13% shares); nickel case (16× resistance, 27 MW/m², 1,600 K); doubling coolant flow lowers T_wg by 150 K (computed: 747 → 597 K); methane flow 300/4.6 = 65 kg/s, ΔT 88 K; jet power 1.63 GW, so 20 MW is 1.2%; radiative equilibrium 5,450 K at 40 MW/m² and 1,600 K at 0.3 MW/m². Hardware facts (RS-68 ablative nozzle, early Merlin ablative, F-1 gas-generator exhaust film on the extension, MVac niobium) right. Widget defaults match the example (T_aw 3,400, 250 K, h_g 15k, h_c 100k, 0.8 mm, k 320). Sampled variants of all eight problems correct.
Corrections list: not in it.
Prose: Reads well: the opening puzzle (a wall 2,000 K below the gas, a millimeter thick) is a good one, the circuit derivation is walked through, and the "guess which layer" before the example works. One ambiguous sentence fixed (below). "The product εσ is 4.54×10⁻⁸" closing a paragraph inside the think block is fine.
Figures: fine. Wall-profile SVG labels (3,400/750/250 K, 84%, 13%, 100 K 3%, q ≈ 40 MW/m², 0.8 mm) agree with the example; methods SVG agrees with the text.
Fixed by me:
- "doubling the flow does thin the layer, but by less than half" (ambiguous) → "but not to half its thickness" (h rises 1.74×, so the layer goes to 0.57 of its thickness).
- Added a link to `injection-ignition` at the film-cooling orifices (that lesson works out what the film does to the core mixture ratio).
For the editor:
- The 20 MW heat load for a 300 kg/s methane engine is called "plausible" with no source; I think it is the right order, but I could not confirm it.

## solid-hybrid   verdict: minor
Physics: All checked out. Example: 1750 × 0.005 × 1500 × 250/10⁶ = 3.281, ^(1/0.65) = 6.22 MPa, r = 9.5 mm/s. The n = 0 check; the stability argument for n < 1 and n > 1; the geometric-series reading of 1/(1−n); every row of the sensitivity table (13, 17, 27, 61, 159%); the think's 75/28 = 2.7, 2.7^1.43 ≈ 4, 2.7^3.3 ≈ 26 (matches the widget: 15 mm core, 40 mm case radius, 300 mm long); I_t ≈ m_p c* C_F; the motor-class table (A 1.26–2.50 … O 40,960 N·s); C6 burn ≈ 1.7 s; 320/(200 × 9.807) = 0.163 kg; the widget sizes the throat to the web-averaged area as the think says. SpaceShipOne 2004 hybrid (N₂O/HTPB) right. Sampled variants correct.
Corrections list: not in it.
Prose: Good. The "program a machine with no moving parts" opening and the "a step I slid past earlier" turn into the stability think are the voice working. The opening's last paragraph leans toward a tour ("one measured law…, one mass balance, and some geometry") but is short and earns it.
Figures: fine. Star-grain SVG perimeters (701, 703, 705 mm) support "within 1%". The mass-balance drawing is introduced before it appears.
Fixed by me:
- "The dip had been cast into the propellant years before launch" → "long before launch". Shuttle SRB segments were cast months, sometimes more, before flight; "years" is not safe as a general claim.
For the editor:
- "About a minute into every flight" for the SRB thrust dip: the trace I remember falls from about 20 s to a minimum around 50 to 60 s. "In the first minute" might be safer; I left it.
- Comparison table: hybrid vacuum I_sp "≈ 260–320 s" is generous at the top (N₂O/HTPB delivers about 250 s; 320 needs LOX and a large nozzle). Optional hedge.

## electric-propulsion   verdict: minor
Physics: One error, fixed. Line 39 said Dawn's exhaust was "ten times faster than any chemical rocket's". Dawn's v_e ≈ 30.4 km/s; the best hydrogen engines reach about 4.5 km/s, so it is about 6.7 times. Ten times is right against the 3.1 km/s engine of the previous paragraph, and it now says that. Everything else checked out: Dawn 1,218 kg, 425 kg xenon, about 11 km/s (e^(11/3.1) = 35, 97%, mass ratio 1.54); 90 mN ≈ the weight of two A4 sheets; cold gas √(2 × 1040 × 300) = 790 m/s = 80 s; NSTAR 1,100 V gives 40.2 km/s and 4,100 s, delivered 3,100 s = 76% (consistent with about 80% propellant utilization times beam losses); F/P 51–66 mN/kW at 2,000 s and 41 at 3,000 s with η = 0.6; Dawn 2×0.6×2500/30400 = 0.099 N; Starlink V2 Mini (170 mN, 2,500 s, 4.2 kW) gives η = 0.50; the v_e* derivation, equal masses at the optimum, and units; 44 km/s and 4,470 s for a year at 20 kg/kW; 10⁻⁴ m/s² ≈ 1.0×10⁻⁵ g and 8.6 m/s per day; spiral Δv = v₁ − v₂ derivation; 7.67 − 3.07 = 4.6 km/s against Hohmann 2.40 + 1.46 = 3.85 km/s (19% more); 2.5×10¹⁰ W for 1 MN at 30 km/s. Sampled variants correct.
Corrections list: not in it.
Prose: Reads well, and the "why without the algebra" paragraph after the F = 2ηP/v_e derivation is good. "by the end of the lesson we'll see that you can't have the fast exhaust without it" is a small tour; it is actually shown mid-lesson.
Figures: fine. Ion-grid alt text (1,100 V net drop) and spiral alt text (2.4 + 1.5 = 3.9; 4.6 km/s) agree with the text. The frontmatter `notes` says "No figure", which is stale; harmless.
Fixed by me:
- The "ten times faster than any chemical rocket's" sentence (above).
For the editor:
- The think on cold gas says the hydrazine system "has one tank and one valve, the same as the cold-gas system". A monopropellant system also needs catalyst-bed heaters; "hardly more complicated" is fair, but the "same as" clause is a stretch.
- Table: Hall thrust "0.05–0.5 N" is fine for flown units; the 12 kW class (AEPS) is about 0.6 N. Optional.

## throttling-gimbaling   verdict: minor
Physics: All checked out. 28 t × 9.807 = 275 kN; 0.4 × 845 = 338 kN; the note's 0.4 × 914 − 69 ≈ 297 kN (and the claim that vacuum thrust scales with p_c is right); the orifice equation inverted; 0.20 × 0.16/0.4 = 8%; Summerfield 0.4 p_a; LMDE about 10%, RS-25 67–109%; example sin 8° → 4,175 N, 12,500 N·m, 1.39 rad/s² = 80°/s², cos 8° loss 0.97%; sin vs δ at 8° differ by 0.33%; differential throttling 2 × 0.0349 × 10/1 = 0.70; t = √(2L/a). Test rocket figures (30 kN, ±8°, 3.0 m, 9,000 kg·m², 1,200 kg dry, 40% minimum) agree with `newtons-laws`, `transfer-functions`, `tvc-control` and `lab-servo-gimbal`. Steering-methods table correct (Shuttle SRB flex bearing, N1 differential, Soyuz and Atlas verniers, V-2 vanes, Titan III secondary injection). Sampled variants correct.
Corrections list: not in it (only the missing link to `injection-ignition`, now added).
Prose: Good. The hoverslam opening is concrete, and the injector-stiffness think block lands. The "I cheated a little" note is just what EDITOR-NOTES asks for.
Figures: fine. Lever-arm SVG alt text uses l = 10 m, y = 1 m as the think does; ullage drawing introduced before it appears.
Fixed by me:
- "triethylaluminium" → "triethylaluminum" (American spelling).
- Added links to `injection-ignition` at the pintle injector and at "what lights the fire".
For the editor:
- Nothing of substance. (Problem `gimbal-torque` prints "3 m" where the text says "3.0 m", because the parameter is 3.0; cosmetic.)

## design-an-engine   verdict: needs work
Physics: The worked example checks out exactly against the widget's model (R 371.2, exponent 8.31, Γ 0.634, c* 1,842 m/s, C_F 1.788, 336 s SL and 360 s vac, A_t 0.0280 m², D_t 18.9 cm, ṁ 304 kg/s, D_e 94 cm, p_e 0.98 bar). The p_e/p_c and C_F,vac values for ε = 15 to 40 in the problems are right for γ = 1.128. The O/F claims are right in the model (c* peaks at 3.0, vacuum I_sp at 3.4 to 3.5, and 3.6 gives up 0.6 s). "At 100 bar the best attached nozzle has ε ≈ 14 and gives 319 s" is right: that is optimum expansion, p_e = p_a. The think's "20 to 30 s" gain to ε = 120 is right (23 to 31 s). Raptor's 327 s is 95% of the model's 345 s at 300 bar. Three problems:
1. One error, fixed: step 3 said the throat heat flux "grows faster than p_c does". By `engine-cooling`'s own scaling it grows as p_c^0.8, slower than p_c. It now says "nearly as fast as p_c does, as p_c^0.8".
2. Not fixed, needs the editor. In this model (C_F = C_F,vac − ε p_a/p_c) the sea-level I_sp is greatest where p_e = p_a, because dC_F,vac/dε = p_e/p_c. Past that, a bigger bell *lowers* the sea-level I_sp. But step 4 tells the learner to "make the nozzle as large as the pad will let you. Increase ε until the separation check turns amber, then back it off", as if the separation limit were the best design. At 250 bar the separation limit is ε ≈ 62 (331 s); the best is ε ≈ 29 (341 s). A learner who follows the instruction will see the sea-level I_sp fall as they go and will not be told why. The text's own "ε ≈ 14 at 100 bar" is the p_e = p_a optimum, not the separation limit (ε ≈ 29, 308 s), so the step contradicts itself. Real first-stage engines do run somewhat over-expanded at sea level, because the trajectory average rewards a bigger bell, but the lesson does not make that argument. Step 4, the think in "The chain of relations" ("the nozzle can carry a larger ε before the flow separates"), and the rubric line "Justifies ε by separation at sea level" all need rethinking together.
3. Not fixed, linked to 2: the model answer in `design-review` says ε = 29 at 250 bar gives "p_e ≈ 0.4 to 0.5 p_a". It gives p_e = 1.02 bar ≈ 1.01 p_a, matched to sea level. Its sentence "The expansion ratio was set by separation at sea level" is then also not what happened. (Its 341 s, 363 s, 17 cm throat and 0.90 m exit are right.)
Corrections list: not in it.
Prose: Lively and clear, and box 3's "There's less here than it looks" read-back is good. The "dinner plate" for a 19 cm throat is generous (a dinner plate is 25 to 28 cm); "a side plate" or "a large saucepan lid" would be truer. "RS-25, RD-180: about 200 to 260 bar": the RD-180 is about 267 bar; "200 to 270" would cover it.
Figures: chain SVG alt text agrees with the boxes. The nozzle-bench paragraph says what to try. Fine.
Fixed by me:
- Heat flux "grows faster than p_c" → "nearly as fast as p_c does, as p_c^0.8".
For the editor:
- Points 2 and 3 above (step 4's "as large as the pad will let you" versus the p_e = p_a optimum; the model answer's p_e figure and its reason for ε).
- Dinner plate; RD-180 pressure (minor).

## Not checked
I did not open the app, so widget behavior is judged from source only. I did not check hybrid I_sp figures or Shuttle SRB casting dates against sources.
