# Review: propulsion-2

Six lessons read in full: prose, examples, think blocks, problems, solutions, captions. Every number in prose and worked examples was recomputed in Python. One variant of each problem was printed with `content.ts sample` and checked for nozzle-flow and nozzle-performance. For the other four lessons I checked the problem templates (prompt, derived expressions, solution text) against each other by hand, not variant by variant. Widgets were checked only for what the text says about them. The mixture-ratio widget's data table (`src/widgets/propulsion/_propb-chem.ts`) was checked against the numbers the combustion and injection lessons quote from it. SVG labels were read from the source.

## nozzle-flow   verdict: good
Physics: All checked out. I recomputed the critical pressure ratios (0.528 and 0.5645), Γ (0.685 and 0.649), the whole area–Mach table for γ = 1.4 and 1.2 (every entry agrees to the digits shown), the throat example (R = 378, √(RT) = 1,150, A_t = 0.0548 m², D = 0.26 m), the throat state in the drawing (55 bar, 3,182 K, 1,201 m/s), the exit state (M 3.6: 0.66 bar, 1,524 K, 2,993 m/s), ε = 16 giving M_e = 3.60 and p_e = 0.66 bar, and ε = 165 giving M_e = 5.26 and p_e = 3.4 kPa. The asymptote M^{2/(γ−1)} is right. Both derivations are complete.
Corrections list: not in it.
Prose: Reads well. It thinks aloud, gives the picture before the symbols, and does the derivations in full. One sentence said the mass flow "falls as the square root of RT₀", which reads as the wrong dependence (fixed).
Figures: The two SVGs agree with the text. The `nozzle-profile` widget appears with no sentence telling the reader what to try. Something like "slide ε up to 16, then 165, and watch M_e and p_e" just before it would help.
Fixed by me: "It falls as the square root of RT₀" changed to "It goes as one over the square root of RT₀".
For the editor:
- The rule block's "the Merlin's 40% throttle setting" is commonly quoted but not certain. Consider "about 40%".

## nozzle-performance   verdict: minor
Physics: Recomputed v_exit (2,995 m/s), the bracket (0.565), the "pressure ratio of 1,000 leaves 0.68", c* (1,772 m/s), and C_F at ε = 1, 16 and 165 (1.242, 1.797/1.632, 1.983). C_F at ε = 285 is 1.5% above ε = 165, as stated. The ideal I_sp values (325, 295, 358 s) and the 96–97% ratios check, the separation-limited ε, and the dC/dε derivation is right. Published Merlin figures (282/311/348 s, ε ≈ 16 and 165) and the RS-25 (about 200 bar, ε 69) are as usually quoted. Two small slips:
- Line 83: hydrogen's lower molar mass, "worth roughly 25% more exhaust velocity", was said to account for "the gap" between the RS-25/RL10 and the kerosene engines. That gap is 45% (452 against 311 s), so "most of the gap" (fixed).
- Line 263: "the ideal figures are high by 3 to 4%". The ideal figures are 4.5% above the real ones. It's the real figures that fall 3 to 4% short of the ideal (reworded).
- Not fixed: the separation rule as stated (p_e ≥ 25–40% of p_a) gives a maximum ε of about 23 to 34 at 97 bar and 41 to 59 at 200 bar with γ = 1.2. The text's "roughly 10 to 25" at 100 bar is conservative, and that is fine. But the RS-25's 69 exceeds what the lesson's own rule allows at 200 bar. A clause would cover it: hydrogen's γ, a contoured bell, and the RS-25's known start-up side loads.
Corrections list: not in it.
Prose: Good. It's well paced, the opening puzzle is answered at the end, and it says honestly what is ideal and what is real. "A launch seen at dusk shows a very wide, glowing plume": that twilight plume is sunlit, not glowing. The same word is in the `diagnose-plume` prompt.
Figures: The bells SVG agrees (1.80, 1.98, 325 s, 358 s, c* 1,770, exits about 1 m and 3.3 m). The plumes SVG agrees with the list. The widget is introduced with what to do.
Fixed by me: "accounts for the gap" changed to "accounts for most of the gap"; the "high by 3 to 4%" sentence reworded.
For the editor:
- RS-25 ε 69 against the lesson's own separation rule (above).
- "glowing" plume at dusk; also in the `diagnose-plume` prompt.

## combustion   verdict: good
Physics: Recomputed the stoichiometric ratios (CH₄ 3.99, H₂ 7.94, CH₂ 3.42), the general formula and its two limits, "twelve times as many atoms", and the 7.9 and 2.7 kg of oxygen. The think-block gain (+2.0%) checks. All three `rich-gain` cases are consistent with the widget's equilibrium table (kerolox +5.4%, hydrolox +7.4%). The bulk densities check (833, 362, about 1,017 kerolox, about 1,158 NTO/MMH), as do the "20% less dense" and "more than twice" comparisons, V_f/V_ox (0.75, 2.68), the 1,000 t example (514/686 m³, 1,200 m³, 18.9 m, 43%; hydrogen 2,012 + 751 m³, 73%) and the tank lengths in the SVG alt text (8.1, 10.8, 31.6, 11.8 m). In `fixed-volume-dv`, 11% more propellant against 0.66% I_sp is right, and the answer is positive over the whole parameter range. The engine O/F values (Raptor 3.6, Merlin 2.36, RS-25 6.0) are as usually quoted.
Corrections list: not in it.
Prose: Lively and clear, and the derivations are walked through. The opening's "roughly a tenth of the methane … never finds any oxygen … and it leaves the nozzle only partly burned" contradicts itself a little ("never finds any oxygen", then "partly burned"). "Some of the fuel can't be fully burned" would be truer.
Figures: The think block quoted "the figure's equilibrium data" before the widget had appeared (fixed). "You can find it in the figure below" is a thin introduction to the widget; one sentence on what to do (move O/F, watch T_c flatten while M keeps falling) would help.
Fixed by me: "The figure's equilibrium data" changed to "Equilibrium calculations … (the same data the figure below is drawn from)".
For the editor:
- Line 136: "dissociation … holds the flame of every chemical rocket to around 3,500 to 3,800 K" is too broad (fluorine combinations run hotter). "Every common propellant" would be safer. "At around 3,600 K … begin to break apart" puts the onset high; dissociation is already significant somewhat below that at chamber pressure.
- The opening wording (above).

## engine-cycles   verdict: good
Physics: Recomputed σ = pR/2t and m = (3/2)pVρ_w/σ with its units, the RS-25 pump powers (55 and 15 MW, total 70; the HPFTP's roughly 70,000 hp ≈ 52 MW is the usual figure), the Raptor flows (548 and 152 kg/s) and powers (34 and 26 MW), the 16× volume of hydrogen, the gas-generator average (313 s, −7 s), 10^{−1/3} = 0.46, the battery example (about 1.9 t for a Merlin-sized flow, against an engine of about 470 kg) and the turbine ΔT problem. The facts about engines check: the GG list, the expander (RL10, Vinci size, LE-9 expander bleed of about 1.5 MN), oxygen-rich RD-180/BE-4, the purged RS-25 HPOTP seal, Raptor as the first flown full-flow engine, Rutherford's batteries, and the chamber-pressure table.
Corrections list: not in it.
Prose: Good. The piston derivation of pump power and the square-cube think block are exactly the voice the guide asks for. One sentence called the chamber-pressure table "the chamber pressures of the engines in the figure" while showing a table (reworded).
Figures: Both SVGs agree with the text (about 25 bar tanks against under 20 bar chamber; 3 bar and 100 to 300 bar). The two widgets are introduced with what to watch.
Fixed by me: "You can see the result in the chamber pressures of the engines in the figure:" changed to "… of three engines from the figures:".
For the editor: nothing serious. "The pump has the same mass whether the stage holds 10 t or 1,000 t" is true for a fixed engine but could read as if pump size doesn't scale with flow.

## turbopumps-feed   verdict: minor
Physics: Recomputed the Euler work u², the affinity table (1.21, 1.33), the oxygen and hydrogen heads (2,680 and 57,400 m, about 6.5 Everests), the tip speeds (229, 1,061 and 613 m/s), the NPSH example (1.46 bar, 3.16 bar, 28 m), `min-ullage` (positive over its parameter range), the injector speed relation, the linearized stiffness, the 1T mode (1.8412 is the first zero of J₁′; 1,405 Hz) and water hammer (LOX at a ≈ 900 m/s and 3 m/s gives about 30 bar). The facts check: HPFTP about 35,000 rpm and three stages, Falcon 9 LOX at about 66 K, the Amos-6 COPV failure (2016), autogenous Shuttle ET and Starship, the pintle on the LMDE and Merlin, F-1 about 2,000 tests (hedged).
- Raptor: the injector section said "Raptor uses coaxial elements in which both propellants arrive already as gas". injection-ignition, after checking sources, says the element design is unpublished. I removed the claim about element type and kept the gas-gas fact.
- Minor ambiguity, not fixed: the NPSH example says "the vehicle is accelerating at 1.3 g₀". The paragraph after it makes clear that this is the thrust (non-gravitational) acceleration, but on the pad the kinematic acceleration at T/W 1.3 is 0.3 g. Saying "a thrust acceleration of 1.3 g₀" in the example would avoid the trip.
Corrections list: not in it (STATUS notes that it did not point to injection-ignition; it does now).
Prose: Good, with real derivations (Euler work, water hammer, stiffness). The opening question about tank pressure is answered later, as promised.
Figures: The NPSH and injector SVGs agree with the text. The widget is introduced with what to do.
Fixed by me: the Raptor element claim softened; two pointers to [injection and ignition](lesson:injection-ignition) added (end of the injector-types paragraph, and after the F-1 sentence).
For the editor:
- Overlap: the injector types, the F-1 story and the start sequence are now told in both this lesson and injection-ignition. The handoff (`docs/handoff/lesson-injection-ignition.md`, "Overlaps") suggests trimming them here to pointers. I only added the pointers.
- The 1.3 g₀ wording in the NPSH example.

## injection-ignition   verdict: minor
Physics: Re-derived the stay time t_s = L*/(Γ²c*) and the d² law, including the ln(1+B)/B blowing derivation, which is correct and complete. Recomputed: Γ²c* = 745 m/s and 1.48 ms; hydrogen 0.83 ms; the sizing example (A_t 0.0547 m², 60 L, ℓ = 0.38 m, ρ 7.33, 0.44 kg); the think block (a = 1,261 m/s, u = 257 m/s, M 0.2, 1.5 ms); jet speeds (61 and 51 m/s); the doublet (factor 0.503, 14.6°, area ratio 1.99); Weber (ρ_g 10.6, 14 µm against 125 µm in air, 12/8 = 1.5); K (15 mm²/s, then B = 20 and factor 0.152, giving 2.3 mm²/s); drop lives (0.45, 1.25 and 5 ms); the half-diameter think (3/4 of the life, 7/8 of the mass); η_c* (1,714 m/s, 97%); r_core (4.0 against 3.99); the Rayleigh average; mode frequencies (1,640 and 1,260 Hz); and the hard start (2.0). Engine facts check against the writer's sources in the handoff file: F-1 like doublets and copper baffles; J-2 and RS-25 shear coaxial with about 600 elements; RD-170/180 gas-centered swirl; LMDE pintle sleeve; TEA-TEB on the F-1 and Merlin; spark torches on the J-2, RS-25, RL10 and Raptor; Soyuz pyrotechnics; 65 F-1s on 13 Saturn Vs. Critical pressures are right (O₂ 50 bar, kerosene about 20 bar). The engine-cooling cross-reference (84%) matches that lesson.
Corrections list:
- K = 2 mm²/s, hedged to a factor of two: confirmed. The lesson's own inputs give 2.3 mm²/s after the blowing correction, and burning-droplet constants for kerosene in air are about 1 mm²/s, so the hedge is honest.
- We_c ≈ 12: confirmed; it is the standard bag-breakup threshold for low-viscosity drops.
- L* ranges: confirmed from memory of Sutton's table (LOX/RP-1 1.02–1.27 m, LOX/LH₂ 0.76–1.02 m, NTO/MMH 0.76–0.89 m), and they are hedged as textbook starting points.
- "About two thousand" F-1 firings: confirmed as the widely quoted figure, and hedged.
- Reading Musk's "closer to stoichiometric temperature" as the wall gas heating up: defensible but not certain. The lesson's (150-bar) data really do show the core temperature flat between O/F 3.6 and 4.0, so the core-temperature reading of his phrase doesn't work with these numbers. Two cautions. Raptor runs near 300 bar, where dissociation is weaker and the peak is less flat, so "the core gets hardly hotter" is somewhat less safe for the real engine. And line 586 lists "a gas layer at the wall heading for the stoichiometric temperature" among the pieces of Musk's account, but that is the writer's reading, not his words. It should be phrased as ours.
- I cannot verify anything about Starship Flight 15 (13–14 November 2026); it is after my knowledge. "It lit 13 engines for its landing burn" is not in the writer's source notes (`docs/handoff/lesson-injection-ignition.md`), and the notes warn against an engine-count detail from social media. It should be sourced or cut.
Prose: The best-voiced of the six. It thinks aloud, derives in full, is honest about the d² law above the critical pressure, and starts on a real puzzle. It is long (6,800 words for 50 minutes), but each section earns its place.
Figures: The three SVG captions agree with the text (drop lives 0.45/1.25/5 ms, a spike of about 2× p_c). Three stretches of hard material have no picture. (1) "How long a drop lasts" (conduction shells, then the blowing derivation, about 900 words): a small sketch of a drop with concentric shells, heat in and vapor out, would help. (2) "Mixing": a sketch of the concave c*(O/F) curve with two streaks and their average would make the argument visible in one look. (3) The Rayleigh criterion: two sine curves (p′ and q̇′) in phase and out of phase would help.
Fixed by me: nothing.
For the editor:
- The "13 engines" detail is unsourced.
- Line 586 attributes the wall-gas reading to Musk's account.
- The overlap with turbopumps-feed (see that lesson).
- The three figure gaps above.
