# Review: structures-1

Five lessons read in full (prose, examples, think blocks, problems, hints, solutions, captions), with one sampled variant of every problem (`bun scripts/content.ts sample <id> --n 1`) checked by hand. None of the five is in the writers' corrections list. Not checked: how the widgets look or behave in the app (I read their data files only), and the SVGs only for their text and numbers, not their geometry.

## stress-strain   verdict: good
Physics: Recomputed the rod example (A = 113.1 mm², σ = 265 MPa, ε = 3.49e-3, ΔL = 7.0 mm; 265 < 590/2), both margins (+0.16, +0.11), the Falcon 9 second-stage table (m0/mf 6.66 and 5.67, Δv 6,470 and 5,925 m/s, so about 550 m/s lost), "30 kN ≈ three tonnes", the 2.86 steel/aluminum stress ratio, the engineering-stress argument after necking. The derivation of k = EA/L and σ = Eε is sound. The material values agree with the stress-strain-curve widget (`src/widgets/structures/_materials.ts`), with the glossary and with the later lessons. Falcon 9 second-stage figures agree with `falcon9-case-study`. All checked out. Sampled problems: all right.
Corrections list: not listed.
Prose: Reads well. The spring-to-stress opening is a genuine walk up, the think block on wires is used properly, and the "Why 1.4 is enough" section closes the opening puzzle. Small things: "Roughly 550 m/s, a large part of the stage's reserve" is vague ("reserve" of what?); "The only way to get it back is to put both masses where they were, and the only thing left to take off is payload" is a little knotted.
Figures: fine. The two SVGs agree with the text. The stretch from "Factors of safety" through "Why 1.4 is enough" (about 1,000 words) has no picture, but it is not hard material and has a table.
Fixed by me: nothing.
For the editor:
1. The 1.25/1.4 factors are hedged well. (NASA-STD-5001 uses 1.0 or 1.25 on yield depending on the test approach; the lesson's hedge covers this.)
2. "a large part of the stage's reserve" (line 328): consider "about a twelfth of the stage's Δv".

## beams-bending   verdict: good
Physics: Re-derived V, M and dM/dx = V; the four standard-case moments and Pab/L; plane sections → ε = κy; ∫y dA = 0 → centroid; M = EκI; I_rect = bh³/12; I_tube = πr³t; I_rod = πr²t² for equal area, ratio r/t; tip deflection PL³/3EI by double integration with the stated boundary conditions. Numbers: ruler ratio (25/1.5)² = 278 ≈ 280, stress ratio 16.7 ≈ 17; Falcon 9 70/3.66 = 19; r/t = 389; the wind example (q = 240 Pa, w = 1,054 N/m, M = 2.58 MN·m, I = 0.0905 m⁴, σ = 52 MPa, δ = 0.458 m). All checked out. Sampled problems: all answers right.
Corrections list: not listed.
Prose: Good, among the better ones. The rubber-eraser picture before σ = My/I and the "why cubed" paragraph are exactly the register asked for.
Figures: fine. Both SVGs agree. The widget is introduced and the reader is told what to drag.
Fixed by me: `tip-deflection` solution wrote the load as `{{P}}{,}000`. With P = 0.5, 1.5, … (the range steps by 0.5) that printed "1.5,000". Now `{{P}}\times1000`.
For the editor:
1. Line 232: "that's why a liquid-propellant vehicle is almost entirely thin tube." The main reason a rocket is a thin tube is that it is a tank (volume held at low pressure). Bending stiffness per kilogram is a reason it works well, not the reason it is shaped that way (EDITOR-NOTES item 6). Suggest "and that's part of why a liquid-propellant vehicle can be almost entirely thin tube."
2. The 52 MPa is "less than a tenth" of 550 MPa only just (55). It's true, but "about a tenth" would be safer.

## pressure-vessels   verdict: minor
Physics: Re-derived hoop (pr/t, with the projected-area integral), axial and sphere stresses; von Mises 0.866 σ_hoop; t = pr/σ; the cylinder and sphere mass laws (2 and 3/2 pV ρ/σ). Recomputed the drinks-can scaling (0.085 mm), the 1.5 mm Falcon 9 wall, every row of the specific-strength table (156, 153, 21, 98, 268 kJ/kg), the tank-to-propellant fractions (0.45%, 3%, 38%), the Falcon 9 wall example (V ≈ 400 m³, 437 m², 5.5 t, 1.8 t, 3.7 t). Sampled problems: the answers are right. Two solutions had unit slips in their displayed equations (fixed, below).
Corrections list: not listed.
Prose: Good. The "Look at what happened to the radius. It dropped out." passage and the table of the two cuts work well. The `tank-sizing` widget used to appear with no sentence introducing it or saying what to try (fixed).
Figures: both SVGs agree with the text (the same-volume figure: 2d and L/4 give half the area, twice the thickness). The widget defaults (3.5 bar, 1.83 m, 400 m³, Al–Li) match the lesson.
Fixed by me:
- "The fibers themselves have several times the specific strength of a metal" → "ten times or more the specific strength of a structural metal". Carbon fiber (about 4.9 GPa / 1,800 kg/m³ ≈ 2.7 MJ/kg) against Al–Li or Ti-6Al-4V at about 0.21 MJ/kg on ultimate strength is more than ten times. "Several" understated it.
- Added two sentences before `::widget{name="tank-sizing"}` introducing it and saying what to try (change the radius and watch the mass stay put).
- `wall-thickness` solution: the displayed fraction is in meters but was equated directly to a value in mm. Now `…\,\text{m} = {{t:3}}\,\text{mm}`.
- `pressure-fed-dv-loss` solution: the displayed fraction gives kilograms (for example 77) but was equated to tonnes (0.0770 t). Now `…\,\text{kg} = {{mt1:3}}\,\text{t}`.
For the editor:
1. Falcon 9 example: "roughly 1020 kg/m³ (the oxygen is chilled to make it denser)". With ordinary LOX (1,141) and RP-1 (810) at a mass mixture ratio of about 2.56, the average density comes out about 1,020. With densified LOX (about 1,200+) it is nearer 1,060. So the parenthesis contradicts the number. Either drop the parenthesis or use about 1,060 (V ≈ 390 m³, and the wall mass changes only slightly). It's hedged either way.
2. "A typical pair of liquid propellants has an average density … about 1000 kg/m³": true for kerosene/LOX and methane/LOX (about 830), not for hydrogen/LOX (about 360). Worth a clause, because the wall fraction scales with 1/ρ_prop and hydrogen stages pay for it.
3. The recap says "r/t ≫ 10", the text says "above about 10". Harmless.

## buckling   verdict: minor
Physics: Re-derived Euler (sign of M = Py, the SHO analogy, kL = nπ), the effective lengths (K = 2, 0.5 by mirror and inflection arguments; fixed–pinned tan kL = kL gives kL = 4.493, K = 0.699), σ_cr = π²E/(KL/ρ_g)². Tube strut example: I = 7.85e5 mm⁴, P_cr = 133.7 kN, P_y = 172.8 kN, 213 MPa, ρ_g = 35.4 mm, slenderness 56.6. The shell derivation: the hoop-spring stiffness Et/r², N = Ds + k/s, minimum at s = √(k/D), N_cr = 2√(kD) = Et²/(r√(3(1−ν²))), 0.605 at ν = 0.3; the wavelength 2λ = 3.46√(rt) ≈ 0.32 m for Falcon 9. Numbers: σ_cl = 117 MPa, 35 MPa with γ = 0.3, N = 435 kN/m, t_y = 0.99 mm, t_b = 9.0 mm, ρ/√E = 310 and 566 (ratio 1.83), the pressure force 3.68 MN, 92/68/24 MPa. All right except the small items below. Sampled problems: all right.
Corrections list: not listed.
Prose: Strong. The "Look at what happened to the amplitude A" paragraph, the mirror trick for K, and the scaling guess before the derivation box are very much the voice. Two items under "For the editor".
Figures: both SVGs agree with the text. Gap: "Thin shells: why the wall wrinkles" plus "Where the 0.6 comes from" (lines 197 to 247, about 900 words) is the hardest material in the part and has no picture. A drawing of an axial strip of the wall with the hoop rings as springs behind it, and the two wrinkle wavelengths (short: bending resists; long: hoops resist), would help a great deal.
Fixed by me:
- "3.7 MN, which is the weight of nearly four hundred metric tons" → "about 380 metric tons" (3.68e6/9.81 = 375 t).
- Worked example: "$t_y = 1.25 \times 435{,}000 / 550\times10^6 = 1.0\,\text{mm}$" equated a value in meters to mm and was ambiguous about the division. Now shows 1.0e-3 m, or 1.0 mm.
- `euler-load` and `buckle-or-crush` solutions: the fraction gives newtons but was equated to kN. Added `\,\text{N}` before `= … kN`.
- `thickness-for-buckling` solution: the same meters-to-mm slip on both t_y and t_b. Added `\,\text{m}`.
For the editor:
1. **The drinks can (opening and "Why pressure helps"; also in the baseline, so not introduced by the rewrite).** The well-known demonstration is with an *empty, opened* can: it holds a standing adult, and a tap on the side crumples it at once. The lesson instead has a *sealed* can holding "about the weight of a person" and crumpling at a pencil tap, then says an opened can "crumples under much less". That is backwards on both counts. A sealed, pressurized can is pressure-stabilized (the lesson's own point) and carries well over a person's weight, and it is far less sensitive to a tap. Suggested fix: open with an empty can (holds a person, crumples on a tap), and make the puzzle left open that a sealed full can carries several times as much and shrugs off the tap. I did not change it because it changes a physical claim and the lesson's frame. I'm fairly sure of the direction, less sure of exact loads (an empty 330 ml can is often quoted at roughly 1 kN static axial).
2. Line 336: the comparison "can give about 35" uses the unpressurized knockdown on the real 4.7 mm Falcon 9 wall. The real wall is not a smooth unstiffened shell, so "so it buckles" holds for the idealized wall only. Consider "a smooth wall that thin would buckle".
3. `why-strong-alloy-fails` rubric: "titanium is stiffer than aluminum but also much denser, so mass is not saved". By the lesson's own ρ/√E, titanium (415) is worse than Al–Li (310) for a smooth shell, so the rubric is right. Just noting it is consistent.

## materials   verdict: minor
Physics: Recomputed both columns of the first table (204, 27, 122, 199, 375, 134; 28, 25, 24, 26, 34, 24), the factor of 14, √(195/76) = 1.60, 2.93× density, ρ/√E (310, 415, 566; 566/310 = 1.83), 204/122 = 1.67, 375/122 = 3.07; the think-block derivation t = √(Nr/kE) and m/A ∝ ρ/√E; the skin example (1.46 mm, 3.9 kg/m²; 0.83 mm, 6.6 kg/m²), which matches the SVG. Temperature claims agree with the chart data in `src/widgets/structures/_struct2-temps.ts` (Al–Li +25% cold, 304L ×1.9, Ti half at 500 °C, Inconel 1000/1100). Sampled problems: all answers right.
Corrections list: not listed.
Prose: Reads well. The opening puzzle (competent engineers, opposite answers) is resolved properly, and "I'd half hoped buckling would rescue steel" is good. One clumsy phrase fixed.
Figures: fine. Both SVGs agree with the text. The `material-chart` widget is introduced and the reader is told to switch the temperatures.
Fixed by me:
- Starship history: "SpaceX's first Starship prototypes were in fact carbon fiber. The company switched to stainless in 2019." The carbon-fiber work was the design and a large test tank (2016 to 2018). The switch was announced around the end of 2018, and every prototype that flew (Starhopper on) was steel. Now: "SpaceX's own early design for Starship was in fact carbon fiber, far enough along that a large carbon-fiber test tank was built. The company switched to stainless around the end of 2018, and the prototypes that flew from 2019 on were steel." Please check against a source if you want this exact.
- "and so was the Space Shuttle's External Tank" → "and so, from 1998 on, was…". Only the Super Lightweight Tank used Al–Li 2195; earlier tanks were 2219.
- "partly because the crystal structure partially transforms" → "partly because some of the crystal structure transforms into a harder one".
- `buckling-skin-mass` prompt: "has to resist a buckling stress `scr`" (unclear) → "is to be made just thick enough that it buckles at a stress `scr`". The answer is unchanged.
- `breakeven-steel` solution: the answer can reach 1,733 MPa, beyond any cold-rolled sheet, so "at the top of the range" → "at or past the top of the range".
For the editor:
1. Glossary `specific-stiffness` says metals lie at "about 25 to 28 MN·m/kg"; the lesson's table and recap say 24 to 28 (301 and Inconel 718 come out at 24.4). Make one agree.
2. Glossary `specific-strength` long text: "Compare with specific stiffness, E/ρ, which governs buckling and vibration." The lessons show a buckling-limited shell goes as ρ/√E, not ρ/E. Suggest "which governs deflection and vibration; a buckling shell goes as ρ/√E".
3. Glossary `aluminum-lithium-alloy`: "the standard tank material of the Space Shuttle External Tank": only from 1998 (the Super Lightweight Tank).
4. The `buckling-skin-mass` problem asks for exactly the "tempting shortcut" that the think block just called wrong. Its solution says so, but a learner may be confused. Consider re-posing it with a fixed line load N (answer ρ√(Nr/(kE))).
5. "Aluminum–lithium gains perhaps 20 to 30%" in yield when cold: 2195 data I recall are nearer 15 to 25% on yield (more on ultimate). It's hedged and matches the widget's 690/550, so this is low priority.
6. Table "Matching material to job": "Reentry shell | Strength when hot | Stainless, tiles on the hot side" is Starship-specific. Fine, but it reads as general.
