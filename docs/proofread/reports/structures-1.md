# structures-1 proofread report

Five lessons and one glossary file, all read in full. `bun run check --lesson <id>` gives 0 errors, 0 warnings for each of the five, and `bun run check --part structures` gives 0 errors, 0 warnings. Line numbers are those of the files as they stand now.

## stress-strain
Read: all (frontmatter, prose, both figures' captions and alt text, the widget's data in `src/widgets/structures/_materials.ts`, all six problems sampled and read, both prompts of the two-prompt problems against their shared solution).
Recomputed: tie-rod example (A = 113.1 mm², σ = 265 MPa, ε = 3.49e-3, ΔL = 7.0 mm); both margins (+0.16, +0.11); Falcon 9 second-stage table (6.66 → 6,470 m/s; 5.67 → 5,925 m/s, shown as ≈ 5,920; difference ≈ 550 m/s) and its agreement with the rocket-equation lesson (same 4,000 / 107,500 / 15,000 kg and 3,413 m/s); the two materials tables against the widget's data (identical).
Fixed: nothing
Left for the editor:
- `stiffness-symbolic` (level 1, answer k = EA/L) sits in "How much a real bar stretches", but k = EA/L is displayed and argued for in "A solid is a very stiff spring", and its solution derives it from Hooke's law of "Stress and strain". A learner who misses it is sent to a section that does not contain the formula. Not moved, because it is arguable which of the first two sections it belongs to (the solution leans on σ = Eε, which section 1 has not reached).

## beams-bending
Read: all (prose, both figures' captions and alt text, the beam-diagrams widget's controls, all nine problems sampled and read, both prompts of the two-prompt problems against their shared solution).
Recomputed: the four standard-case moments and M = Pab/L; I of the rectangle; ruler ratios (278 ≈ 280, and 16.7 ≈ 17); I of the tube, the rod comparison r/t, 1830/4.7 = 389; the cantilever double integration; the whole wind example (q = 240 Pa, w = 1,054 ≈ 1,050 N/m, I = 0.0905 m⁴, δ = 0.458 ≈ 0.46 m).
Fixed:
- L342, L346, L348 (correctness, rounding): the wind example gave the base moment as "≈ 2.6 MN·m" and then showed σ = 2.6×10⁶/(π × 1.83² × 0.0047) ≈ 52 MPa. With 2.6×10⁶ that quotient is 52.6 (rounds to 53); the 52 comes from the unrounded 1050 × 70²/2 = 2.5725×10⁶ (52.0). Now "≈ 2.57 MN·m", "2.57×10⁶" in the stress line (2.57e6/0.049448 = 51.97) and "The base moment of 2.57 MN·m" in the sentence after it. The 52 MPa and 0.46 m are unchanged.
Left for the editor:
- L354 and the rubric of `fatter-or-thicker`: local buckling "is the subject of the [next lessons](lesson:buckling)". The next lesson is pressure-vessels; buckling is the one after. The plural makes it loosely true, so left.

## pressure-vessels
Read: all (prose, both figures' captions and alt text, the tank-sizing widget's controls and readouts, all seven problems sampled and read, both prompts of `hoop-stress` and `pressure-fed-penalty` against their shared solutions).
Recomputed: can wall 4.7 × 66/3660 = 0.085 mm; 0.87 von Mises factor; example (440 / 421 MPa, t = 1.52 mm, 4.7/1.52 = 3.1); the specific-strength table (421/2700 = 156, 679/4430 = 153, 168/7900 = 21, 772/7900 = 98, 429/1600 = 268); wall fractions 0.45 %, 3.2 %, 38.5 %; mixture density (1 + 2.4)/(1/810 + 2.4/1140) = 1,018; V = 403 m³, 437 m², 5.5 t, 1.8 t, 3.7 t; sphere 3/2 factor.
Fixed:
- L136 (markup/language): a bare `[[meop]]` shows the entry's own name, so the sentence read "The pressure is the maximum expected operating pressure, the maximum expected operating pressure." Now `[[meop|MEOP]]`, which also introduces the abbreviation the next lines use. (Confirmed in `src/app/content/Blocks.tsx`: a bare link prints `entry.term`.)
- L136 (reference): "the part that limit load played in the [last lesson](lesson:stress-strain)". The last lesson is beams-bending; limit load is in stress-strain, two back. Now "in the [lesson on stress and strain](lesson:stress-strain)".
- L320 (markup/language): `[[copv]]` likewise read "built as a composite overwrapped pressure vessel, a composite overwrapped pressure vessel". Now `[[copv|COPV]]`.
- L241 (correctness, a step that does not follow): "A sphere saves a quarter of the metal, which is less than you might have hoped from a wall half as thick, because a sphere needs more radius, and so more area, to hold the same volume." A sphere has the least area of any shape for its volume: for the lesson's own 400 m³, a cylinder of r = 1.83 m has 437 m² of wall and the sphere (R = 4.57 m) has 263 m². What costs the sphere is that at a given radius it has 3V/r of wall where the cylinder has 2V/r, and ½ × 3/2 = ¾. Now: "…from a wall half as thick. That's because a sphere has more wall for the volume it holds: its area $4\pi r^2$ is $3V/r$, where a cylinder of the same radius has $2\pi r L = 2V/r$." Worth the editor's eye, since it is a rewritten explanation and not a typo.
- `pressure-fed-penalty` solution and first rubric line (several prompts, one solution): both said "the pressure-fed tank is 20/3 ≈ 7 times heavier", but only the first prompt gives 3 bar and 20 bar; the second asks only why pressure-fed tanks are heavier. Solution now "a pressure-fed tank at about 20 bar is 20/3 ≈ 7 times heavier than a pump-fed one at about 3 bar"; rubric now "so a tank at about 20 bar is about 20/3, roughly 7, times heavier than one at about 3 bar". Both read correctly under either prompt.
- L415, recap (consistency): "assumes a thin wall ($r/t \gg 10$)" against the body's "good for r/t above about 10" (and both glossary entries). Now "($r/t$ above about 10)".
- Moved (problem in the wrong section): `tank-mass-expr` and `sphere-tank-mass` sat at the end of the last section, "Why pump-fed tanks are light", and test m = 2pVρ/σ and m = (3/2)pVρ/σ, which "Tank mass depends on pressure times volume" derives. Both blocks moved unchanged to the end of that section (after its key block, L249–L300). `sample` now reports both in section "tank-mass-depends-on-pressure-times-volume".
Left for the editor:
- "drinks can" (L31, three times; also the opening of buckling) and "the other way round" (L132; "that way round" in beams-bending L216) are British usage rather than British spelling; an American text would say "soda can" and "the other way around". Left as voice.
- `wall-thickness` solution says the thin-wall approximation "is fine as long as that's well above 10"; the body says "above about 10". Not wrong, left.

## buckling
Read: all (prose, the collapsed derivation, three figures' captions and alt text, all eight problems sampled and read, both prompts of `why-strong-alloy-fails` against its solution).
Recomputed: column ODE and the K values (first root of tan kL = kL gives K = 0.699); strut example (I = 7.85e5 mm⁴, A = 628 mm², P_cr = 133.6 kN, P_y = 172.7 kN, 213 MPa); shell scaling and the derivation (N = Ds + k/s, minimum 2√(kD), √(3 × 0.91) = 1.652, 0.605; wavelength 3.46√(rt) = 0.32 m); thickness example (N = 435 kN/m, t_y = 0.99 mm, t_b = 9.03 mm); ρ/√E table (310, 566, ratio 1.83); pressure paragraph (3.68 MN, 375 t, 0.0540 m², 92.5 / 68.1 / 24.4 MPa).
Fixed:
- L42 (reference): "the cut we made on every beam in [the last lesson](lesson:beams-bending)". The last lesson is pressure-vessels (and L209 and L367 rightly call that one "the last lesson"). Now "[the beams lesson](lesson:beams-bending)".
- L46 (reference): "We found last time that the curvature is κ = M/EI" (same fault) → "We found in the beams lesson that…".
- L421, think block of "Stiffening a shell" (reference): "as we did for beams in the last lesson" → "as we did for beams".
- L433 (reference): "what we found for the tube in the last lesson" → "in [the beams lesson](lesson:beams-bending)".
- L113 and `buckle-or-crush` solution, L196 (unit): "P_y = 275 × 628 = 173 kN" (and "275 × {{A}} = {{Py}} kN" in the problem) equate newtons with kilonewtons: 275 × 628 = 172,700. Example now "= 1.73×10⁵ N = 173 kN", as its Euler line does; the solution now has "\,\text{N}" before the equals sign, as its own Euler line does.
- L117 (correctness, rounding): "ρ_g = 35.4 mm, the slenderness ratio is 2000/35.4 = 56.6". 2000/35.4 = 56.5; the 56.6 is 2000/35.355. Now 35.36 in both places (2000/35.36 = 56.56). The 213 MPa is unchanged.
- L249, L251 (correctness, rounding): "t/r = 4.7/1830 = 0.0026" and "0.6 × 76,000 × 0.0026 ≈ 117 MPa". 4.7/1830 = 0.002568, and 0.6 × 76,000 × 0.0026 = 118.6; the 117 (used again as "from 117 MPa to about 35") comes from the unrounded ratio. Now 0.00257 in both places (0.6 × 76,000 × 0.00257 = 117.2).
- `why-strong-alloy-fails` solution, L449 (several prompts, one solution): "Titanium is stiffer than aluminum…" answers the first prompt's titanium proposal, but the second prompt never mentions titanium. Now "Take titanium in place of aluminum. It's stiffer, which does help…", which reads as the proposal under the first prompt and as an example under the second.
- Moved (problem in the wrong section): `thickness-for-buckling` sat in the last section, "Stiffening a shell"; it asks for t_y = 1.25N/σ_y and t_b = √(1.4Nr/(0.6γE)), which are derived and worked in "Imperfections and the knockdown factor". Block moved unchanged to the end of that section, after `shell-buckling-stress` (now L330). Confirmed with `sample`.
Left for the editor:
- The letter k has two meanings in this lesson: the wavenumber of the bowed column (k² = P/EI, and tan kL = kL) in the first two sections, then the stiffness per unit area of the spring bed (k = Et/r²) in the shell sections and the derivation. Each is defined where it is used, and K (effective-length factor) is a third. (The materials lesson then uses k for 0.6γ.) Renaming one is more than a proofread should do.
- L375: "5/0.054 = 92 MPa … 3.7/0.054 = 68 MPa … 92 − 68 = 24 MPa". Unrounded these are 92.5, 68.1 and 24.4, so 92 is a truncation (and 3.7/0.054 is 68.5); but the three integers cannot all be rounded correctly and still subtract, and the conclusion (24 against about 35) is right. Left.
- The lesson gives pressure two effects and names only the second (dents pushed out, γ rising) "pressure stabilization"; the glossary entry `pressure-stabilization` defines the term as both effects together. Not contradictory enough for me to pick one.

## materials
Read: all (prose, both figures' captions and alt text, the material-chart widget's caption and its data in `_struct2-temps.ts`, all eight problems sampled and read, both prompts of `specific-strength` and `why-steel` against their shared solutions; also the seven glossary entries this lesson introduces, which live in glossary-struct-2.yaml, for agreement with the lesson: they agree).
Recomputed: every cell of the property table (204/28, 27/25, 122/24, 199/26, 375/34, 134/24); 375/27 = 14; copper ≈ 13 and beryllium ≈ 155 MN·m/kg; the think block's t = √(Nr/kE); 195/76 = 2.57, √2.57 = 1.60, 7900/2700 = 2.93; ρ/√E = 310, 415, 566 and 566/310 = 1.83; 204/122 = 1.67; skin example (1.46 mm, 3.9 kg/m²; 0.83 mm, 6.6 kg/m²); the lesson's cold and hot statements against the widget's numbers (Al–Li 550 → 690, 304L 210 → 400, Ti 880 → 1,400 cold and 400 at 500 °C, Inconel 1,100 → 1,000).
Fixed:
- L77 and L103 (language): two prompts began with the material's name in lower case, "{{mat}} has a density of…" and "{{mat}} has $E = …$", giving "titanium has E = 114 GPa…", "aluminum–lithium 2195 has a density of…". Now "For {{mat}}, the density is … and the yield strength is …" and "For {{mat}}, $E = …$ and $\rho = …$".
- L89, `specific-strength` solution (correctness, reference): "The structural alloys in the table above all land somewhere between 100 and 400". Annealed 304L is in that table at 27; and in practice there is no table above. Now "Apart from annealed stainless, everything in the lesson's first table lands somewhere between 100 and 400".
- L205, `cryo-thickness` solution (language): "p = 4 bar = 4.00/10 MPa" (`{{p:3}}`) → `{{p}}`, "4 bar = 4/10 MPa", as the two formulas below it already print.
- L341 (markup/language): the table cell "Composite overwrapped pressure vessels, [[copv]]" read "Composite overwrapped pressure vessels, composite overwrapped pressure vessel". Now "Composite overwrapped pressure vessels ([COPVs](term:copv))", the table-safe link form.
- L347, recap (language): the first bullet began with bare `[[specific-strength]]` and its second sentence with bare `[[specific-stiffness]]`, which print in lower case ("specific strength (σ/ρ) sets… specific stiffness (E/ρ) is…"). Now `[[specific-strength|Specific strength]]` and `[[specific-stiffness|Specific stiffness]]`.
- Moved (problem in the wrong section): `why-steel` sat at the end of the last section, "Matching material to job", and asks for the case for Starship's steel, which is the whole of "Why Starship is made of stainless steel". Block moved unchanged to the end of that section (now L234). Confirmed with `sample`.
Left for the editor:
- The unit is written "kN m/kg" / "MN m/kg" in the prose, table headers and recap and "kN·m/kg" / "MN·m/kg" in the problems, the glossary and the widget. Both are correct; one form would be tidier.
- "It has four parts" (L218: cold, heat, money, ease of building) and "the other three grounds: temperature, cost and ease of building" (L269, with cold and heat counted as one). Consistent once read, but the counts differ.
- L168 "The table describes a workshop at 20 °C": the nearest table by then is the ρ/√E one; the property table is meant.
- `why-steel`, first prompt: the colleague says stainless has "about half" the specific strength of Al–Li; the table gives 122/204 = 0.6 for cold-rolled 301 (and 0.13 for annealed 304L). It is the colleague's claim, so left.

## glossary-struct-1.yaml
Read: all 28 entries (short, long, formula, see), each against the lesson that introduces it.
Fixed: nothing
Left for the editor:
- `pressure-stabilization`: see the note under buckling (the entry covers both effects of pressure; the lesson gives the name to the second only).
- `copv` and `meop` have the spelled-out phrase as `term`, so a bare `[[copv]]` or `[[meop]]` prints the full phrase. The three places in this batch where that doubled the phrase are fixed above.

## Outside this batch (not touched; for whoever owns the files)
A read-only scan of all lessons for the two link faults found here (the renderer prints a bare `[[id]]` as the entry's `term`, in lower case, and does not capitalize it at the start of a sentence):
- Sentence or cell starting with a lower-case term: mechanics/01-units-estimation.md L96 (`[[pound-force]]`, table cell), math/01-approximations.md L32 (`[[linearization]]`), propulsion/11-turbopumps-feed.md L355 (`[[combustion-instability]]`), structures/09-mechanisms.md L162 (`[[hot-staging]]`), control/04-pid-control.md L57 and L59 (`[[derivative-action]]`, `[[integral-action]]`), systems/03-orbital-data-centers.md L375 (`[[radiation-tolerant-computing]]`), capstone/05-mars-mission.md L162 (`[[entry-descent-and-landing]]`).
- No further doubled phrases of the "[[copv]], a composite overwrapped pressure vessel" kind turned up outside this batch.
