# structures-1: finishing pass

Files: content/05-structures/01-stress-strain.md, 02-beams-bending.md, 03-pressure-vessels.md, 04-buckling.md, 05-materials.md, glossary-struct-1.yaml, and the eleven drawings those lessons show. Line numbers are those of the files as they stand after this pass. "Variants false" counts the parameter combinations that printed at least one line that does not hold for the numbers printed in it, out of all combinations the problem can draw.

## stress-strain

Read again in full, with the two drawings (rendered to PNG) and the `stress-strain-curve` figure's data.

Consistency findings applied: none names this lesson.

Edits of the last pass: two, both right. `stiffness-symbolic` sits in "Stress and strain", which has $k = EA/L$ and Hooke's law; nothing in the prose points to it. The think block's stress of 100 MPa (was 150) keeps annealed 304L on its straight line in the figure too.

Printed arithmetic, three problems:
- `axial-stress` L106, L110. Printed "10 × 1000 N / 153.9 mm² = 64.96 MPa" (64.98 from the numbers shown). Now the area to five figures and ≈: "10 × 1000 N / 153.94 mm² ≈ 64.96 MPa". False in 99 of 264 variants before, 0 after.
- `rod-stretch` L185, L195, L197, L201. Printed "15 × 1000/153.9 = 97.44" (97.47), then "11.05/114,000 = 9.70 × 10⁻⁵" (9.69), then "0.00103 × 0.5 m = 0.517 mm" (0.515), each step rounded before the next used it. Now the stress is worked from the given numbers, $F/(\pi d^2/4)$, to five figures, the strain to four, and the stretch is shown in meters before millimeters, which is what the sentence above it promises: "σ = 60 × 1000/(π × 18²/4) = 235.79 MPa", "235.79/114,000 ≈ 0.002068", "0.002068 × 2.5 m ≈ 0.00517 m = 5.17 mm". One display-only value added, `dLm`. False before: 648 (stress), 48 (strain) and 470 (stretch) of 1,998; after: 0.
- `parallel-load-share` L386, L390. Printed "70,000 × 0.00133 = 93.33 MPa" (93.1). Now the strain to five figures and ≈: "70,000 × 0.0013333 ≈ 93.33 MPa"; the steel's stress on the next line follows from the same strain exactly. False before: 1,780 of 2,014; after: 0.

`governing-margin` prints only given numbers and holds in all 32 variants. The worked examples (tie rod, both margins, the Falcon 9 second-stage table) recomputed: right.

Anything else: nothing. Left: nothing.
`bun run check --lesson stress-strain`: 0 errors, 0 warnings.

## beams-bending

Read again in full, with the two drawings (rendered to PNG).

Consistency findings applied: none names this lesson. One word under the "around" ruling, in the ruler paragraph (L216): "It's less stressed that way round as well" → "that way around as well".

Edits of the last pass: all right. The wind example's 2.57 MN·m (three places) is $1050 \times 70^2/2$, and the link to the buckling lesson and the rubric's "(the buckling lesson)" point where they say.

Printed arithmetic, three problems and one worked example:
- `rect-stress` L258, L262. Printed "2×10⁶ × 90.0/2 / 1,823,000 = 49.38" (49.37 from the numbers shown). Now "= 1,822,500 mm⁴", then "2×10⁶ × 90/2 / 1,822,500 ≈ 49.38 MPa". False before: 132 of 539; after: 0.
- `tip-deflection` L384, L388, L392. Printed "70,000 × 804,200 = 5.630×10¹⁰" (5.629) and "… / (3 × 3.519×10¹⁰) = 4.737" (4.736). Now the area moment to five figures, ≈ for the rigidity, and the deflection to the three figures the rounded rigidity supports: "114,000 × 785,400 ≈ 8.954×10¹⁰", "≈ 9.31 mm" (the app's own answer line still shows four). False before: 1,765 (rigidity) and 1,972 (deflection) of 6,126; after: 0.
- `wind-base-stress` L416, L420. Printed "225,000/(π × 1.5² × 4×10⁻³) = 7.958 MPa", a bare product in newtons and meters set equal to megapascals, in all 6,237 variants, and off in the last figure in 1,326. Now the moment to five figures and "≈ 7.958×10⁶ Pa = 7.958 MPa". False after: 0.
- The rocket-in-the-wind example L342, L346: "1050 × 70²/2 ≈ 2.57 MN·m" → "≈ 2.57×10⁶ N·m = 2.57 MN·m"; "2.57×10⁶/(π × 1.83² × 0.0047) ≈ 52 MPa" → "≈ 52×10⁶ Pa = 52 MPa".

Anything else: `ss-moment` L129, L135, L139 gave positions as "2.10 m" beside a span of "3 m"; now "2.1 m" (the values are exact; no answer changes).

Left: nothing. `bun run check --lesson beams-bending`: 0 errors, 0 warnings.

## pressure-vessels

Read again in full, with the two drawings (rendered to PNG) and the source of the `tank-sizing` figure.

Consistency findings applied, five:
- materials D2, L138: the proof test's "typically about 1.25 times" → about 1.05 to 1.1 for a propellant tank, about 1.25 for a high-pressure gas bottle. I gave the factors a sentence of their own after "may not", because the report's wording left "which a sound tank survives" hanging on "gas bottle".
- engines 6 (thermal D5), L349: chilling "raises it a few percent" → "raises it by about 7%".
- engines N5, L330 and L332: $m_{prop}$ → $m_p$, now introduced in the sentence before ("holds a mass $m_p = \rho_\text{bulk}V$ of propellant").
- engines N6, L330, L332 and the hint of `pressure-fed-dv-loss`: $\rho_{prop}$ → $\rho_\text{bulk}$, five places; the first says it is the [[bulk-density]] and links it.
- the "around" ruling, L132: "the other way round" → "the other way around".

Edits of the last pass: all right. The sphere sentence ($4\pi r^2 = 3V/r$ against $2\pi rL = 2V/r$) is correct; `tank-mass-expr` and `sphere-tank-mass` sit in "Tank mass depends on pressure times volume", straight after the box with their formula, and nothing in the prose points to their old place.

Printed arithmetic, five problems and two passages:
- `hoop-stress` L125, L127. The sentence says the answer comes out in pascals and the line then ended in MPa, in all 5,001 variants; now "= 25.00×10⁶ Pa = 25.00 MPa". The axial stress, "half of that", was off by up to two in the last figure from half the stress printed (482 variants); now three figures, right in all.
- `wall-thickness` L189, L191. "…/(421.4×10⁶) m = 0.237 mm" in all 2,496; now "≈ 0.237×10⁻³ m = 0.237 mm". $r/t$ to two figures instead of three: from the thickness printed it was off by more than one in the last figure in 239 variants; now 0.
- `burst-pressure` L218: "is about", since the MEOP from the burst pressure printed differs by one in the last figure in 18 of 585.
- `sphere-tank-mass` L291 to L299. The radius and thickness were printed to three figures and the mass to four, so working it through by hand missed the mass shown by more than one in the last figure in 1,549 of 1,740 variants (by up to 0.9%). Now radius to five, thickness to four, mass to three with ≈: 0.
- `pressure-fed-dv-loss` L391, L406 to L410. "…/(421×10⁶) kg = 0.0385 t" in all 1,470; now "≈ 38.48 kg = 0.03848 t" (one display-only value added, `mt1k`). The wall masses go to four figures and the three speeds to the meter per second; before, the two Δv's shown did not subtract to the loss shown in 308 variants (off by up to 8 in its last figure), and the wall masses shown gave a Δv up to 6 m/s away. After: at most one unit in the last figure.
- "Sizing a wall" example L147: "= 1.5 mm" → "≈ 1.5×10⁻³ m = 1.5 mm". The first-stage wall, L357: "≈ 5.5 t" → "≈ 5,500 kg, or 5.5 t".

Anything else:
- `pressure-vessels-two-cuts.svg`: the hoop stress was labelled with the Unicode subscript ₕ, which almost no font has (on this Mac only Apple's system font), so elsewhere the drawing would show an empty box. The four stress labels now use the course's usual small-figure subscript, in the same places. Parses, rendered and looked at.
- "drinks can" → "soda can" (L31, twice), as in the rocket-equation lesson.

Left: nothing. `bun run check --lesson pressure-vessels`: 0 errors, 0 warnings.

## buckling

Read again in full, with the three drawings (rendered to PNG).

Consistency findings applied, one:
- notation-within N12, L213: the hoops' $k$ is now called out as new, "(a new $k$: a stiffness, not the column's $k$ of the first section)". The sentence after it was in brackets too, so I took those off to avoid two parentheses in a row.

Edits of the last pass: all right. The references to the beams lesson, $P_y$ with its newtons, $\rho_g = 35.36$ mm, $t/r = 0.00257$, 93 − 69 = 24 MPa, the two effects of pressure and the titanium sentence all recompute and read well; `thickness-for-buckling` sits in "Imperfections and the knockdown factor", straight after the example that derives both thicknesses.

Printed arithmetic, four problems and three passages:
- `euler-load` L148, L152. Printed "π² × 70,000 × 49,090/(1 × 2 × 1000)² N = 8.478 kN" (8.479). Now the area moment to five figures and "≈ 33.91×10³ N = 33.91 kN". False before: 155 of 440; after: 0.
- `buckle-or-crush` L192 to L196. Printed "275 × 125.7 N = 34.56 kN" (34.57), and the Euler load off in the same way. Now the moment and the area to five figures, ≈ and the newton step. False before: 87 (buckling load) and 90 (crushing load) of 270; after: 0.
- `thickness-for-buckling` L350 to L358. "… m = 0.455 mm" in all 273 variants, and the ratio printed to three figures missed the two thicknesses shown by more than one in the last figure in 108. Now both thicknesses to four figures with the step in meters ("= 1.705×10⁻³ m = 1.705 mm") and "t_b/t_y ≈ 8.52". False after: 0.
- `pressure-net-stress` L402, L406. Printed "2×10⁵ × π × 1.5² = 1.41 MN" and "(3 − 1.41)×10⁶/(2π × 1.5 × 4×10⁻³) = 42.08 MPa" (42.18 from the numbers shown), a bare product in newtons set equal to meganewtons and one in pascals to megapascals, in all 1,809 variants, and the last line false in 1,726 (up to 70 in the last figure). Now "= 1.4137×10⁶ N = 1.4137 MN" and "(3 − 1.4137)×10⁶/(…) ≈ 42.08×10⁶ Pa = 42.08 MPa". After: 0.
- The thickness example L282, L288: "= 435 kN/m" → "≈ 4.35×10⁵ N/m = 435 kN/m"; "= √(8.1×10⁻⁵ m²) = 9.0 mm" → "≈ √(8.1×10⁻⁵ m²) = 9.0×10⁻³ m = 9.0 mm". Why pressure helps, L373: "= 3.7 MN" → "≈ 3.7×10⁶ N = 3.7 MN".

Anything else:
- "drinks can" → "soda can" (L30, L257) and "in a fizzy drink" → "in a can of soda" (L365), as in the rocket-equation lesson.
- `buckling-shell-strip.svg`: the label "circumference grows by w/r" ran into the circle it stands in. Both its lines moved 14 units left, to the center of the circle. Parses, rendered and looked at.

Left: nothing. `bun run check --lesson buckling`: 0 errors, 0 warnings.

## materials

Read again in full, with the two drawings (rendered to PNG).

Consistency findings applied, two:
- engines 18, L220: Starship's propellants are "loaded at or below their boiling points of about 90 K and 112 K".
- materials N1: the unit is written N·m/kg everywhere (eleven places: the first formula, the paragraph on units, the table's header, the solutions of `specific-strength` and `specific-stiffness`, the recap).

Edits of the last pass: all right. `why-steel` sits in "Why Starship is made of stainless steel", which gives all four reasons; the example in the next section says "the other grounds" and lists them, so nothing depends on the problem's old place.

Printed arithmetic, two problems:
- `cryo-thickness` L207, L211, L213. Printed "1.19 − 0.676 = 0.515" (0.514). Now both thicknesses to three decimals and the saving to two: "9.821 − 5.030 = 4.79 mm". False before: 332 of 792; after: 0, with a plain equals sign.
- `skin-mass-area` L300, L304. Printed "2700 × 1.14×10⁻³ = 3.07" (3.08). Now the thickness to four figures and ≈: "7900 × 1.425×10⁻³ ≈ 11.3 kg/m²". False before: 118 of 288; after: 0.

The first table, the $\rho/\sqrt E$ table, the ratios in the prose (2.6, 1.6, 2.9, 1.8, 1.7) and the two-skin example recompute.

Left, for the owner's judgment, both noted by the editor and neither wrong: the lesson leans on the buckling lesson but lists only pressure-vessels in `prereqs`; the colleague in `why-steel` calls 122 against 204 "about half", which is what a colleague might say.
`bun run check --lesson materials`: 0 errors, 0 warnings.

## glossary-struct-1.yaml

All 32 entries read against the five lessons.

Consistency finding applied: materials D2, `proof-test`: "(often around 1.25 times)" → "(about 1.05 to 1.1 times for a propellant tank, about 1.25 times for a gas bottle)", as in the lesson.
Edit of the last pass: the $k$ of `specific-strength` (2 for a cylinder, 3/2 for a sphere) is right.
Left: nothing. The `aka` lists with an underscore (σ_y, σ_u), which the editor left for `src`, have since been dealt with there.
`bun run check --part structures`: 0 errors, 0 warnings.

## What the editor left, and how it stands

- "drinks can" (four places in three files) and "the other way round": done here; one place remains, in a file that is not mine (below).
- The two meanings of $k$ in buckling, and "kN m/kg" against "kN·m/kg": settled by the rulings, done.
- Seven products in base units set equal to a result in MPa, kN, MN or mm: all done, in the problems, the examples and the prose.
- "About half" in `why-steel`, and the materials lesson's `prereqs`: left, as above.

## Changes wanted in files that are not mine

- `content/03-propulsion/11-turbopumps-feed.md` L242: "A sealed drinks can is hard to crush for the same reason" → "A sealed soda can is hard to crush for the same reason". It is the last "drinks can" in the course.
- `content/05-structures/glossary-struct-2.yaml` (materials D3, for whoever has structures-2): "Aluminum (28), titanium (26)" → "Aluminum–lithium (28), titanium (26)". Not yet changed when I looked.

## Counts

Lessons finished: 5 of 5, and the glossary. Consistency findings applied: 7 (materials D2, in the lesson and in the glossary; engines 6, 18, N5 and N6; notation-within N12; materials N1), and the "around" ruling in two lessons. Edits of the last pass repaired: 0; all were right. Problems whose arithmetic was changed: 17 of 35. Drawings touched: 2. No id, answer, unit, level, tolerance, parameter or heading was changed; two display-only values were added (`dLm` in `rod-stretch`, `mt1k` in `pressure-fed-dv-loss`).

After the last edit, `docs/proofread/tools/arith.ts` finds no line in the five lessons, in problems, examples or prose, that is false for the numbers printed in it; what it still lists are true conversions with their units written out (1 bar = 10⁵ Pa).
