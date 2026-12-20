# Proofread report: batch propulsion-1

## thrust
Read: all (frontmatter, prose, both figure captions and alt text, the labels inside both SVGs, the `thrust-terms` widget source, all 8 problems via `sample`).
Fixed:
- line 112 (caption of the control-volume figure): said "the air presses inward on every face, the exhaust presses on the exit plane with $p_e$"; now "the air presses inward on every face except the exit plane, the exhaust presses on the exit plane…". The body text two lines up and the figure's own alt text both say ambient pressure acts everywhere *except* the exit plane; the caption contradicted them. (consistency)
- line 262: "any engine whose nozzle flows full" used a term never explained anywhere in the lesson; added "(the exhaust fills it all the way to the exit plane)". (reference/unclear term)
Recomputed and found right: 300 × 2,900 = 870 kN → 88.8 t ≈ 89 t; A_e = 69,000/101,325 = 0.681 m², D = 0.931 m; 70,000 × 0.68 = 47.6 ≈ 48 kN; 866,000/300 = 2,887 m/s; (70,000 − 101,325) × 0.68 = −21.3 kN; v_e 3,047 and 2,817 m/s; 549,000 × 9.81 = 5,386 kN, T/W = 1.41. Widget constants (mdot 300, v_exit 2,888, p_e 70 kPa, A_e 0.681) agree with the worked example and with the "−21 kN through zero to +48 kN" sentence.
Left for the editor:
- line 61: "one line of physics has got us to within a few percent" is British usage (American: "has gotten us"). Not a spelling error, so left.
- line 386: "those two subjects [propellant chemistry and nozzle design] take up half of this part of the course": by lesson count it is nearer a quarter (4 of 17 lessons). Harmless, left.

## rocket-equation
Read: all (frontmatter, prose, both figure captions/alt text and the labels inside both SVGs, the `rocket-equation` widget source, all 8 problems via `sample`).
Fixed:
- line 253 (problem `propellant-for-dv`, second prompt): "does a {{mf}} t (burnout mass) vehicle need" printed "a 8 t", "a 11 t", "a 18 t" for some draws; now "does a vehicle with a burnout mass of {{mf}} t need". (language)
- line 302 (problem `stage-with-payload`, prompt): "it carries a {{ml}} t payload" printed "a 8 t payload", "a 11.5 t payload"; now "it carries a payload of {{ml}} t". (language)
Recomputed and found right: wrench throws 100/90 = 1.11 and 100/80 = 1.25 m/s; the e-table (1.65/39/61, 2.72/63/37, 7.39/86/14, 20.1/95/5, 54.6/98/2); 9.4/4.5 = 2.1 and 9.4/3.3 = 2.85; mass ratio 4 → 75 %, 16 → 93.75 %; Falcon 9 second stage 126,500/19,000 = 6.658, ln = 1.896, × 3,413 = 6,470 m/s; 348 s × g0 = 3,413 m/s. The widget does have an I_sp slider, a mass-ratio slider and a v_e readout, as the text says. The ODE lesson does use dy/dt = −y/τ.
Left for the editor: nothing

## specific-impulse
Read: all (frontmatter, prose, three figure captions/alt text and the labels inside the three SVGs, all 11 problems via `sample`).
Fixed:
- lines 317 and 319 (cold-gas think block): "c_pT ≈ 1,040 × 293 ≈ 0.30 MJ/kg" then "√(2 × 0.30×10⁶) ≈ 780 m/s". √(2 × 0.30×10⁶) is 775, not 780; the 780 comes from the unrounded 304,720 J/kg (√609,440 = 781). Now 0.305 in both places, so the line computes to what it says (781 ≈ 780; 780/9.81 = 79.5 ≈ 80 s, matching the figure). "Less than a fortieth" still holds (13.4/0.305 = 44). (correctness, rounding)
- line 366: "≈ 1,040 J/(kg·K), the value we just used": it was used a section and a half earlier, in the cold-gas think block; now "the value we used for the cold-gas thruster". (reference)
- line 392: "The price is thrust, as the last section explains": everywhere else in these lessons "the last lesson/section" means the previous one, and the previous section says nothing about electric thrust; the explanation is in the final section. Now "as the last section of this lesson explains". (reference)
- line 439 (density-impulse table header): "Density impulse" had no unit while its neighbor column did; now "Density impulse (s)" (I_sp in seconds × specific gravity). (missing unit)
- line 601 (problem `fixed-volume`, prompt): "and a {{ml}} t payload" printed "a 8.5 t payload"; now "and a payload of {{ml}} t". (language)
Recomputed and found right: 311 × 9.80665 = 3,050; 452 → 4,433; 4.4/3.0 = 1.47; 0.6 % of 311 s ≈ 2 s; 9.81 × ln 5.8 = 17.2 m/s; 242 kJ / 18 g = 13.4 MJ/kg → 5,180 m/s → 528 s; (455/520)² = 0.77; 10 MJ/kg → 456 s, 9.8 MJ/kg → 451 s; 3.5 × 8.314/0.028 = 1,039; √(23/14) = 1.28, 450/345 = 1.30; bulk densities from the problem's own data: kerolox 1,019, methalox 833, hydrolox 362 kg/m³; worked example 5.80 → 96 t → 94 m³ and 3.90 → 58 t → 161 m³ (40 % less mass, 71 % more volume); density impulses 486/317/162; Merlin jet power 1.39 GW; a few kW at 30 km/s → ≈ 0.2 N; figure tank lengths 7.9/13.9/17.0/39.3 m.
Left for the editor:
- line 39 (opening table) and line 402: the RL10 is given as "about 465 s" for "Centaur and Delta IV upper stages". 465 s is the RL10B-2 of the Delta IV upper stage (extendable nozzle); the Centaur versions are about 450 s, which is the figure AUTHORING §9 lists ("RL10 (Centaur) ≈ 450 s"). The lesson's own text ("the RL10 and the RS-25 reach 450 to 465 s") covers both, so nothing is false, but the table credits 465 s to Centaur as well. A decision for the editor: leave, or "450 to 465 s".
- line 54: "We worked that out in where thrust comes from … each kilogram of propellant is worth v_e newton-seconds": in the thrust lesson that sentence appears only in the solution of problem `burn-duration`, not in the lesson body. The present lesson re-derives it straight away, so nothing is lost; left.
- line 388: "and so do the Proton launcher, the Space Shuttle's orbital maneuvering engines and most spacecraft": present tense for the retired Shuttle (the lesson uses the past tense for the Shuttle's boosters two paragraphs later). Left as style.

## delta-v-budgets
Read: all (frontmatter, prose, both figure captions/alt text and the labels inside both SVGs, all 8 problems via `sample`).
Fixed:
- line 86 (problem `vertical-burn`, `derived`): the prompt says "Take g = 9.81 m/s²" and the solution prints "g t_b = 9.81 × {{tb}} = …", but the loss was computed as `g0 * tb` (9.80665), so the printed line was false arithmetic: for t_b = 60 s it showed "9.81 × 60 = 588.4" (9.81 × 60 = 588.6; 9.80665 × 60 = 588.4). Now `loss: 9.81 * tb`. The answer moves by 0.03 % (2407.3 → 2407.1 m/s in that draw), far inside the 2 % tolerance, so nobody's past attempt changes side. (correctness; a `derived` line, changed because it is what the answer is computed from)
- line 177 (problem `gravity-loss-symbolic`, solution): "the loss is nearly $v_e$ times 1" → "nearly $v_e$ itself". (language)
- line 278 (launch-site table): Baikonur was "46° N | 324 m/s", but 465 × cos 46° = 323.0. The 324 is for 45.9° (465.1 × cos 45.9° = 323.7), the latitude the lesson's own problem `rotation-gain` uses for Baikonur. Latitude now "45.9° N". (consistency)
- line 323 (problem `leo-budget`, prompt): "into a {{z}} km circular orbit" printed "a 800 km circular orbit" for z = 800; now "into a circular orbit at an altitude of {{z}} km". (language)
- line 338 (problem `leo-budget`, solution): the last line added five numbers in m/s and equated them to a figure in km/s ("7788 + 1450 + 130 + 200 − 324 = 9.24 km/s"); now "(7788 + … − 324) m/s = 9.24 km/s". (units)
- line 401 (recap): "t_b = v_e(1 − 1/R)/(ψ g_0)" used R, which the lesson body never defines (it appears only inside one problem); now "(1 − m_f/m_0)", as in the body's own formula. (consistency)
Recomputed and found right: e^(1.7/3) = 1.76; Falcon 9 example 563/152 = 3.70, 2,900 × ln 3.70 = 3,794, t_b = 295.6 × 0.730/1.4 = 154 s, 9.81 × 154 = 1,511, 40 %; lift-off T/W 7,607/(563 × 9.81) = 1.38; D = 30,000 × 0.5 × 10.5 = 157.5 kN, 0.39 m/s²; 1 − cos 5° = 0.0038; 2π × 6,378/86,164 = 465.1 m/s; 465 cos 28.5° = 408.6; rotation along a 51.6° launch azimuth from 28.5° N = 409 × sin 45° = 289 m/s; budget column 7.67 + 1.60 + 0.15 + 0.25 − 0.29 = 9.38; LEO→GTO 2.40, Mars capture 2.10; 3.1 + 0.85 + 1.9 = 5.85; GEO 35,786/384,400 = 0.093.
Left for the editor:
- line 265 (budget table, "Typical range" column): the total is given as "≈ 9.2–9.8", but the rows above it, taken at their extremes, sum to 8.5–9.8 (7.67 + 1.2 + 0.05 + 0.05 − 0.46 = 8.51). The low end of each row never occurs together, so 9.2 is a fair typical floor, but a reader who adds the column will not get it. Left as it is a judgment, not an error.
- problem `hover-time`: the test rocket hovers "on the Moon" and "on Mars" by throttling until thrust equals weight. With the book's own figures for the test rocket (30 kN, throttle 40–100 %, so 12 kN minimum) it could not hover at lunar weight (≈ 3.2 kN) or Martian weight (≈ 7.4 kN). The problem never mentions the throttle limit, so nothing in it is false; noted in case the editor wants a clause ("ignore its throttle limit").

## staging
Read: all (frontmatter, prose, both figure captions/alt text and the labels inside both SVGs, the `staging-payload` widget source, all 9 problems via `sample`).
Fixed:
- line 193 (problem `two-stage-dv`, prompt): "carries a {{ml}} t payload" printed "a 8 t payload", "a 11 t payload" for some draws; now "carries a payload of {{ml}} t". (language)
Recomputed and found right: ε 25.6/436.6 = 0.0586 and 4/111.5 = 0.0359; 340 × 9.807 = 3,334, × ln 12.5 = 8,421 m/s; ε = 0.05, 350 s → 10,283 m/s and a single-stage payload fraction of 1.5 %; Falcon 9 example 126.5/19 = 6.658 → 6,470 m/s, 563.1/152.1 = 3.702 → 3,796 m/s, total 10.27 km/s, second stage 63 %; with 22.8 t the total is 9.19 km/s; 563/19 = 29.6; second-stage payload fraction (0.1502 − 0.0359)/0.9641 = 0.1186 = 15/126.5; equal stages at ε 0.08, 340 s: one stage impossible (e^−2.82 = 0.060 < 0.08), two 3.19 %, three 3.85 %; the derivative f′ and the algebra to R_i = (k v_e − 1)/(k v_e ε); and, numerically, the optimum for the `who-gets-more` case (300 s/0.07 under 450 s/0.10, 9.4 km/s) gives the upper stage 6.7 of 9.4 km/s, as the model answer claims. The Lagrange condition matches the optimization lesson (∇f = λ∇g there, ν here, and the lesson says why).
Left for the editor:
- line 38: "Every launch vehicle that has ever reached orbit does this [stops carrying a tank when it is empty]". True of every orbital launcher in the sense that all of them shed hardware in flight, but the original Atlas (the "stage-and-a-half" of Mercury-Atlas) dropped two engines and kept its single set of tanks to orbit. Very minor; left.

## compressible-flow
Read: all (frontmatter, prose, both figure captions/alt text and the labels inside both SVGs, all 8 problems via `sample`).
Fixed:
- line 42 (note "A clash of symbols"): said molar mass "is written 𝓜 (in g/mol), so the specific gas constant is R = R_u/𝓜". The thermodynamics lesson the note points back to gives R_u = 8.314 J/(mol·K) with molar mass in kg/mol; with 𝓜 in g/mol that formula is a factor of 1,000 out, and line 71 then uses 8,314.5 without saying where it came from. The note now ends "… R = R_u/𝓜. With 𝓜 in g/mol, which is the same number as kg/kmol, R_u goes in as 8,314.5 J/(kmol·K)", the wording the lesson's own problem hint already uses. (units)
- line 237 (worked example): "2.296⁶ ≈ 147 … 97 bar/147 ≈ 0.66 bar". 2.296⁶ = 146.50 (1 + 0.1 × 3.6² is exactly 2.296); now 146.5 in both places. p_e = 0.662 bar, unchanged at the precision shown. (correctness, rounding)
Recomputed and found right: chamber density 9.7 MPa/(378 × 3,500) = 7.33 kg/m³; Bernoulli estimate 1,630 m/s; density ratio 2.296⁵ = 63.8 ("about sixty"); sound-speed table 340.2, 295.3, 1,019.5 (with γ = 5/3), 1,260 m/s; Mach 3 in air: kinetic/enthalpy = 1.8; the whole isentropic table (all 20 entries); 309/152 = 2.0; example T_e = 1,524 K, a_e = 830 m/s, v = 2,989 m/s; figure numbers c_pT_c = 7.94 MJ/kg, throat 3,182 K and 1,201 m/s (9.1 % kinetic), exit 56 % kinetic; 1.018^2.5 = 1.0456; c_pT = 6 p/ρ for γ = 1.2; `maximum-exhaust-speed` cases 3,984, 5,033, 8,829 and 790 m/s.
Left for the editor:
- problem `stagnation-temperature`: the static temperature is stored as 216.65 K or 288.15 K but printed to four figures, so the solution can show "216.7 × (1 + 0.2 × 2²) = 390.0 K" where 216.7 × 1.8 is 390.06. One unit in the fourth figure, far inside tolerance; a format change (`{{T:5}}`) would cure it but I could not confirm how it prints 221.6, so left.
- problems `sound-speed` and `maximum-exhaust-speed` give hydrolox combustion gas a molar mass of 13 g/mol; the specific-impulse lesson says a hydrogen engine's exhaust "averages about 14 g/mol". Both are inside the real range (it depends on mixture ratio), so not an error, but the two lessons could use one figure.
- line 51: "On a stretched string it's √(T/μ), the tension over the mass per meter": T is tension here and temperature everywhere else in the lesson (and μ is the gravitational parameter elsewhere in the book). It is defined on the spot and is the textbook form, so left.

## glossary-prop-1.yaml
Read: all 44 entries (thrust … flow-separation), short, long, aka and see lists.
Fixed:
- line 126 (`density-impulse`, long): "Approximate vacuum values: solid ≈ 490, kerolox ≈ 320, hydrolox ≈ 160" had no unit; now "Approximate vacuum values, in seconds: …" (I_sp in seconds × specific gravity, the same figures as the lesson's table). (missing unit)
Recomputed and found right: Γ = 0.685 (γ 1.4) and 0.649 (γ 1.2); critical pressure ratios 0.528 and 0.564; area–Mach values for γ = 1.2: 6.74, 28.4, 116 at Mach 3, 4, 5; c* = 1,773 m/s (kerolox) and 2,240 m/s (hydrolox) from the lessons' chamber values; ideal vacuum C_F = 1.797 at ε = 16 and 1.983 at ε = 165; Mach 3 pressure ratios 1/36.7 and 1/47.0; payload fractions 118/2,970 = 4.0 % and 22.8/549 = 4.2 %; every figure that repeats a lesson (thrust, I_sp ranges, bulk densities, budget rows, map legs, ε values) agrees with it.
Left for the editor: nothing

## glossary-prop-2.yaml
Read: all 29 entries (mixture-ratio … throat-heat-flux). These belong to lessons 09 to 12, which are another reader's; I read the entries against physics and against those lessons only where a figure needed a check.
Fixed:
- line 99 (`gas-generator-cycle`, short): "costs a few percent of I_sp" would print the underscore literally; now `$I_{sp}$`. (markup)
- line 239 (`film-cooling`, short): "It costs a little I_sp." → `$I_{sp}$`. (markup) These were the only two plain-text "I_sp" in any glossary file of the course. Neither entry is a law/equation and neither `long` opens with a display formula, so the hover formula logic is unaffected.
Recomputed and found right: stoichiometric O/F 3.99 (methane), 3.41 (CH₁.₉₅), 7.94 (hydrogen); V_f/V_ox = ρ_ox/(rρ_f); sphere tank mass (3/2)pVρ_w/σ; LOX/LH2 density ratio 16.1; pump heads 2,681 m (300 bar, LOX) and 57,450 m (400 bar, LH2); δṁ/ṁ = −δp_c/(2Δp_inj); 1.84 a/(πD); radiative wall temperatures ≈ 1,600 K (0.3 MW/m², ε ≈ 0.8) and 5,150 K (40 MW/m²).
Left for the editor (both need a decision across batches, because the lessons concerned are not mine):
- Molar mass symbol. The compressible-flow lesson announces "From here on, M means the Mach number. Molar mass … is written 𝓜", and lessons 07, 08, 11b and 16 follow it. The combustion lesson (09, e.g. lines 128, 141, 184: "T_c/M", "M ≈ 23.3 g/mol") and the turbopumps lesson (11, lines 277, 412: "m = pVM/(R_uT)") still write plain M, and so do the two glossary entries that go with them here: `fuel-rich` (line 63, "√(T_c/M)") and `autogenous-pressurization` (line 187, "m = pVM/R_uT"). I left the glossary matching its lessons; if lessons 09 and 11 are changed to 𝓜, these two lines should change with them.
- Storable-propellant I_sp. `hypergolic-propellant` (line 43) says "around 300 to 330 s", as does the combustion lesson's table (line 229, "300–330"); the specific-impulse lesson (text, table, recap) and glossary-prop-1 (`specific-impulse`, `propellant-combination`) say 310–330 s. Both are defensible ranges; the book should pick one.
