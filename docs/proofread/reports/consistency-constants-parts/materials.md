# materials

AUTHORING.md §9 has no material data and `src/core/expr.ts` has no material constants, so every decision below rests on the course's own majority value, a computation, or a primary source. All four disagreements are low severity: the material data in this course is unusually consistent.

## Disagreements (most serious first)

### D1. Density of "aluminum" in the pressure-fed tank problem: 2,800 kg/m³ there, 2,700 kg/m³ everywhere else
Right value: 2,700 kg/m³. That is the course's own value for aluminum and Al–Li in every other place (more than a dozen, listed under "Checked and consistent"). 6061 is 2,700 and 2195 is 2,700 (2,710) in handbooks. 2,800 belongs only to particular high-strength alloys (2014 ≈ 2,800, 7075 ≈ 2,810, 2219 ≈ 2,840), and the problem names none of them. Confidence: high that it is an inconsistency, low that it misleads, because the prompt states the value it computes with.
Places:
- `content/03-propulsion/10-engine-cycles.md` (≈L80, problem `tank-mass`, prompt): "spherical aluminum tanks with a total volume of" … "Take $\rho_w = 2{,}800\,\text{kg/m}^3$ and a working stress of $250\,\text{MPa}$" — DIFFERS
- same problem (≈L77–78), derived: "m: 1.5 * p * 1e5 * V * 2800 / 2.5e8" and "mlow: 1.5 * 3e5 * V * 2800 / 2.5e8" — DIFFERS
- same problem (≈L88), solution: "\times \frac{2800}{2.5\times10^8} = {{m:3}}" — DIFFERS
- `content/05-structures/05-materials.md` (≈L50): "| Al–Li 2195 | 2,700 | 550 | 76 | 204 | 28 |" — OK
- `content/05-structures/03-pressure-vessels.md` (≈L357): "$437 \times 0.0047 \times 2700 \approx 5.5\,\text{t}$" — OK (the same kind of tank-mass sum, with 2,700)
- `content/13-systems/01-space-environment.md` (≈L229): "at aluminum's $2700\,\text{kg/m}^3$ the mass is" — OK
- `src/widgets/structures/_materials.ts` (≈L44): `name: "Aluminum 6061-T6", short: "Al 6061", rho: 2700` — OK
Replacements:
- `content/03-propulsion/10-engine-cycles.md`: "Take $\rho_w = 2{,}800\,\text{kg/m}^3$" → "Take $\rho_w = 2{,}700\,\text{kg/m}^3$"
- `content/03-propulsion/10-engine-cycles.md`: "m: 1.5 * p * 1e5 * V * 2800 / 2.5e8" → "m: 1.5 * p * 1e5 * V * 2700 / 2.5e8"
- `content/03-propulsion/10-engine-cycles.md`: "mlow: 1.5 * 3e5 * V * 2800 / 2.5e8" → "mlow: 1.5 * 3e5 * V * 2700 / 2.5e8"
- `content/03-propulsion/10-engine-cycles.md`: "\times \frac{2800}{2.5\times10^8}" → "\times \frac{2700}{2.5\times10^8}"
Notes: Change all four together: the prompt, both `derived` lines and the solution. The answer `m` and the comparison figure `mlow` both fall by 3.6% (a factor of 27/28). No tolerance or range needs changing. The prose before the problem ("around 40 times heavier than tanks at $3\,\text{bar}$") does not depend on density. If the author would rather keep 2,800, the alternative is to name the alloy (for example "spherical tanks of aluminum alloy 2014"), so a learner who has met 2,700 elsewhere can see why this value differs.

### D2. Proof-test factor for a flight tank: "typically about 1.25 times" MEOP is the pressure-vessel (gas-bottle) figure; standards proof propellant tanks at 1.05–1.1
Right value: about 1.05–1.1 × MEOP for propellant tanks (pressurized structures) and about 1.25 for pressure vessels such as gas bottles. Sources:
- NASA-STD-5001B w/Change 3, Table 1 (metallic structures, prototype and protoflight): proof factor "N/A or 1.05", where 1.05 applies to propellant tanks and solid-motor cases only. The standard adds that a proof test used to screen for flaws may need higher factors, and it refers pressure vessels to ANSI/AIAA S-080/S-081. https://standards.nasa.gov/sites/default/files/standards/NASA/B-w/CHANGE-3/3/2022-10-24-NASA-STD-5001B-w-Change-3-Approved.pdf
- ECSS-E-ST-32-02C, Table 4-1 (pressure vessels): proof 1.25, burst 1.5. Tables 4-2 and 4-3 (pressurized structures, i.e. tanks that also carry flight loads): proof 1.1, burst 1.25 uncrewed and 1.4 crewed. https://ecss.nl/wp-content/uploads/standards/ecss-e/ECSS-E-ST-32-02C31July2008.pdf

Confidence: medium. The two places agree with each other, so this is a matter of precision against the standards, not a contradiction between lessons.
Places:
- `content/05-structures/03-pressure-vessels.md` (≈L138): "Each flight tank gets a [[proof-test]]: it's pumped up once to a pressure above MEOP, typically about 1.25 times" — IMPRECISE: right for a gas bottle, high for a propellant tank, and propellant tanks are the lesson's subject
- `content/05-structures/glossary-struct-1.yaml` (≈L167, `proof-test`): "Pressurizing every flight vessel once to a level above its maximum operating pressure (often around 1.25 times)" — IMPRECISE (same reason)
Replacements:
- `content/05-structures/03-pressure-vessels.md`: "it's pumped up once to a pressure above MEOP, typically about 1.25 times, which" → "it's pumped up once to a pressure above MEOP, by a factor of about 1.05 to 1.1 for a propellant tank and about 1.25 for a high-pressure gas bottle, which"
- `content/05-structures/glossary-struct-1.yaml`: "(often around 1.25 times)" → "(about 1.05 to 1.1 times for a propellant tank, about 1.25 times for a gas bottle)"
Notes: No problem uses the proof factor, so no answer changes. This does not touch the yield and ultimate factors of 1.25 and 1.4 used throughout the course: those are NASA-STD-5001B's protoflight factors for metallic structures (see "Checked and consistent"). If the author prefers to keep one round number, "for a gas bottle" is the honest qualifier to add.

### D3. Specific stiffness of "aluminum": 28 MN·m/kg in the glossary, but the course's own "about 70 GPa" and 2,700 kg/m³ give 26
Right value: 28 is the value for aluminum–lithium 2195 (76 GPa / 2,700 = 28.1). Ordinary aluminum alloys give 26 (6061: 69/2,700 = 25.6; "about 70 GPa": 70/2,700 = 25.9). Evidence: computation. Confidence: high (a nit).
Places:
- `content/05-structures/glossary-struct-2.yaml` (≈L48, `specific-stiffness` long): "Aluminum (28), titanium (26) and steel (25 MN·m/kg) lie within about 15% of one another" — IMPRECISE: the Al–Li value given under the plain name
- `content/05-structures/05-materials.md` (≈L50): "| Al–Li 2195 | 2,700 | 550 | 76 | 204 | 28 |" — OK (labelled Al–Li)
- `content/05-structures/glossary-struct-1.yaml` (≈L21, `youngs-modulus` long): "aluminum alloys about 70 GPa" — OK (with 2,700 it gives 26)
Replacements:
- `content/05-structures/glossary-struct-2.yaml`: "Aluminum (28), titanium (26)" → "Aluminum–lithium (28), titanium (26)"
Notes: Nothing else changes. "Within about 15%" stays true: 28/25 = 1.12, and 28/24 = 1.17 if cold-rolled 301 is counted.

### D4. Air fraction of a Shuttle silica tile: the course says "about 90%", NASA says 94%
Right value: about 94% air by volume. Source: NASA KSC fact sheet "Orbiter Thermal Protection System". It gives LI-900 a bulk density of 9 lb/ft³ (144 kg/m³) and says the tiles "consist of 6 percent solid phase and 94 percent air by volume". https://www3.nasa.gov/centers/kennedy/pdf/167473main_TPS-08.pdf. A check with the course's own tile density: 1 − 144/2,200 (fused silica) = 0.935. Confidence: high on the value, low on importance. The rounder "90%" is widely quoted, so this change is optional.
Places:
- `content/06-thermal/06-thermal-protection.md` (≈L229): "Shuttle tiles were about $90\%$ air by volume" — LOW by 4 points
- `content/06-thermal/figures/thermal-protection-tile.svg` (label under "silica fiber,"): "about 90% air" — same
- `content/06-thermal/06-thermal-protection.md` frontmatter `notes:`: "Shuttle tiles (90% air)" — same, author note (not shown)
- `content/06-thermal/glossary-thermal.yaml` (`ceramic-tile` short): "mostly air by volume" — OK
Replacements:
- `content/06-thermal/06-thermal-protection.md`: "Shuttle tiles were about $90\%$ air by volume" → "Shuttle tiles were about $94\%$ air by volume"
- `content/06-thermal/figures/thermal-protection-tile.svg`: "about 90% air" → "about 94% air"
Notes: Change the lesson and the figure together, or leave both. The new SVG label is the same length, so the drawing needs no layout change.

## Notation

### N1. One lesson writes the unit of specific strength and stiffness three ways: "kN m/kg", "kN\,m/kg" and "kN·m/kg"
Right form: "kN·m/kg" and "MN·m/kg". The middle dot is the course's usual product sign: about 320 compound units in `content/` use it, for example "J/(kg·K)" and "kg·m²", and so do this lesson's own problems, the glossary and the `material-chart` widget. Confidence: medium, because AUTHORING has no explicit rule.
Places:
- `content/05-structures/05-materials.md` (≈L48, table header): "$\sigma_y/\rho$ (kN m/kg) | $E/\rho$ (MN m/kg)" — space
- same (≈L36): "dividing that by kg/m³ leaves N m/kg" — space; and "So $1\,\text{kN\,m/kg} = 1\,\text{kJ/kg}$" — thin space
- same (≈L59): "Every metal lands between 24 and 28 MN m/kg" — space
- same (≈L85): "a thousand of those is one kN m/kg"; (≈L108): "a million J/kg is one MN m/kg" — space
- same (≈L34, L87, L110, L347): "\text{kN\,m/kg}", "\text{MN\,m/kg}" in math — thin space
- same (≈L77–81, L103–106): "in kN·m/kg", "unit: kN·m/kg", "unit: MN·m/kg" — dot
- `content/05-structures/glossary-struct-2.yaml` (≈L46, L48): "about 24 to 28 MN·m/kg" — dot
- `src/widgets/structures/material-chart.tsx` (≈L51–52): `unit="kN·m/kg"`, `unit="MN·m/kg"` — dot
Replacements:
- `content/05-structures/05-materials.md`: every "N m/kg" → "N·m/kg" (in prose and the table header; this also covers "kN m/kg" and "MN m/kg")
- `content/05-structures/05-materials.md`: every "N\,m/kg" → "N·m/kg" (inside `\text{}` in math; "·" already renders inside `\text{}` elsewhere, e.g. "\text{J/(kg·K)}")
Notes: Typography only. No number changes.

## Checked and consistent
- Al–Li 2195 density = 2,700 kg/m³: 13 places compared (stress-strain table; materials table and skin example; buckling table; pressure-vessels cases, check sum, Falcon 9 sum and `derived`; glossary-struct-2; capstone-design case; `_materials.ts`; `_cap2-vehicle.ts`)
- Generic aluminum density = 2,700 kg/m³ (2.7 g/cm³): 4 places (space-environment ×3, `_materials.ts` al6061). The one exception is D1
- Al–Li Young's modulus = 76 GPa: 9 places (stress-strain, beams-bending, buckling, materials, vehicle-loads problem `loads-margin`, vibrations-modes Falcon 9 example, glossary-struct-2, `_materials.ts`, `bending-modes.tsx` E_SKIN)
- Generic aluminum E ≈ 70 GPa (6061-T6: 69): 7 places (stress-strain rod/tube problems, beams-bending, buckling ×2, glossary-struct-1 youngs-modulus short and long, `_materials.ts`)
- Al–Li σ_y 550 / σ_u 590 MPa, giving a working stress of 421 MPa: 10 places (stress-strain, materials, buckling, beams-bending "52 MPa … less than a tenth", pressure-vessels cases, table and Falcon 9 example, glossary-struct-2, capstone-design case, `_cap2-vehicle.ts`, `_materials.ts`, `_struct2-temps.ts`)
- 6061-T6 σ_y = 275 MPa (σ_u 310): 2 places (buckling, `_materials.ts`)
- Stainless density = 7,900 kg/m³: 8 places (materials, stress-strain, buckling table, thermal-circuits steel-line example, capstone-design case, `_cap2-vehicle.ts`, glossary-struct-2, `_materials.ts` ×2)
- Stainless E = 193–195 GPa; "steels close to 200": 6 places (stress-strain, materials, buckling, beams-bending, glossary-struct-1, `_materials.ts`)
- 304L σ_y 210 / σ_u 560 (working stress 168) and cold-rolled 301 σ_y 965 / σ_u 1,275 (working stress 772): 7 places (stress-strain table, materials table, pressure-vessels table, glossary-struct-2 "about 210" / "over 900", capstone-design 772, `_cap2-vehicle.ts` 772e6, `_materials.ts`)
- Ti-6Al-4V 4,430 kg/m³ / 114 GPa / σ_y 880 / σ_u 950 (working stress 679): 7 places (stress-strain, materials, pressure-vessels, beams-bending, buckling "more than 60% denser" = 4,430/2,700 = 1.64, glossary-struct-1 "about 110 GPa", `_materials.ts`)
- Quasi-isotropic CFRP 1,600 kg/m³ / 55 GPa / 600 MPa ultimate (working stress 429): 4 places (stress-strain, materials, pressure-vessels, `_materials.ts`)
- Inconel 718 8,200 kg/m³ / 200 GPa / σ_y 1,100 / σ_u 1,300: 4 places (materials, glossary-struct-2 `superalloy`, `_materials.ts`, `_struct2-temps.ts`)
- Specific strength and stiffness columns of the materials table (204/27/122/199/375/134; 28/25/24/26/34/24): every entry recomputed and correct. Specific stiffness of 24–28 MN·m/kg for metals (CFRP 34, "30 or more"): 6 places (materials table, text and recap; glossary-struct-2 short and long; `material-chart.tsx` computed). The only issue is the nit in D3
- Copper ≈ 13 and beryllium > 150 MN·m/kg: 1 place (materials). Verified: 120/8.96 = 13.4 and 287/1.85 = 155
- Buckling-limited mass ∝ ρ/√E (Al–Li 310, Ti 415, stainless 566), and "2.6 times as stiff … 1.6 times thinner … 2.9 times as dense … 1.8 times as heavy": 3 places (materials, buckling table). All recomputed
- Skin example, 1.46 mm and 3.9 kg/m² of Al–Li against 0.83 mm and 6.6 kg/m² of 301: 2 places (materials text, `materials-skin-sections.svg`). Verified
- Stainless tanks heavier than Al–Li by ≈ 1.7 (yield basis) and ≈ 1.6 (allowable basis, 7,900/772 ÷ 2,700/421 = 1.596): 3 places (materials, capstone starship-architecture, capstone-design). Verified
- Cryogenic strength gains (304 yield roughly doubles, UTS ×2.5–3; Al–Li +20–30%; titanium more; ordinary carbon steel turns brittle): 4 places (materials, glossary-struct-2 cryogenic entry, `_struct2-temps.ts` 77 K column: 400/210, 690/550, 1,400/880, 340/275)
- Strength when hot (Al–Li fades above 150–200 °C; epoxy 120–180 °C; titanium about half its strength at 500 °C; stainless useful to ≈ 800 °C and melts ≈ 1,400 °C; Inconel 718 keeps nearly all of it past 600 °C): 9 places (materials text and recap; `materials-temperature-range.svg`, whose bar ends I decoded at x = 176.2 + 0.316·T; glossary-struct-2 ×4; mechanisms and booster-recovery "about half its strength at 500 °C"; `_struct2-temps.ts` 500 °C column; `material-chart.tsx` caption)
- Elongation at break (304L "more than 50%" / "40 to 55%"; Al–Li "about 10%" / "8 to 10%"; CFRP ≈ 1%): 3 places (stress-strain, glossary-struct-2 `ductility`, `_materials.ts` ef 0.55/0.10/0.011). The ranges overlap, so there is no disagreement
- Fracture toughness K_Ic (Al–Li ≈ 30, Ti-6Al-4V ≈ 60, 300-series ≥ 100 MPa√m): 3 places (fatigue-fracture table and problem cases, glossary). Both worked examples recomputed: leak-before-break 2a_c = 30.9 mm ≈ 6.6 t; edge-crack a_c = 5.7 mm
- Endurance limit (some steels have one, aluminum has none); Basquin exponent m ≈ 8–12: 2 places (fatigue-fracture, glossary)
- Fatigue scatter factor 4: 4 places (fatigue-fracture text "commonly 4", recap, problem choices [3, 4, 5], glossary S–N "often 4"). It matches NASA-STD-5001B's service-life factor of 4.0
- Factors of safety 1.25 on yield and 1.4 on ultimate (also 1.4 on buckling): 9 places (stress-strain text and margin example, pressure-vessels, buckling, materials problems, vehicle-loads, glossary-struct-1 `factor-of-safety`, `_struct1-tank.ts` FS_YIELD/FS_ULT, `tank-sizing.tsx` readout, `_materials.ts` allowable()). This is NASA-STD-5001B Table 1's protoflight metallic row (yield 1.25, ultimate 1.4). The lesson's hedge "Some uncrewed vehicles use lower factors" covers ECSS-E-ST-32-02C's uncrewed 1.1/1.25. The burst factor of 1.4 in pressure-vessels is the same ultimate factor
- Thermal conductivity of copper ≈ 400 W/(m·K): 4 places (heat-transfer-modes table and problem case, glossary-thermal, `heat-modes.tsx`)
- Copper-alloy liner k ≈ 320: 3 places (engine-cooling example; "sixteenfold" = 320/20; `cooling-wall-temperature.tsx`)
- Aluminum k: table 120–200; values used are 120 (thermal-circuits ×2, `wall-profile.tsx`), 150 and 170 (thermal-circuits, heat-transfer-modes case). 6 places, all inside the range
- Stainless k ≈ 15: 5 places (heat-transfer-modes table, glossary-thermal, thermal-circuits, `heat-modes.tsx`, `wall-profile.tsx`). Titanium k ≈ 7: 1 place (thermal-circuits; handbook 6.7)
- Foam k ≈ 0.03: 6 places (heat-transfer-modes, glossary-thermal, thermal-circuits, cryogenics, two widgets)
- Nickel superalloy k ≈ 20: 2 places (engine-cooling, `cooling-wall-temperature.tsx`)
- Copper-alloy melting point ≈ 1,350 K: 2 places (heat-transfer-modes; engine-cooling "a comfortable 600 K below its melting point" from 750 K)
- Copper hot-wall limit: problem range 700–850 K against the widget's 800 K. 2 places, consistent
- Superalloy temperature limits: 3 places, no contradiction. The structures lesson says Inconel 718 keeps its strength past 600 °C, and the SVG bar fades by about 700 °C. `cooling-wall-temperature.tsx` gives a generic "nickel superalloy" a hot-face limit of 1,100 K (≈ 830 °C). Engine-cooling says 1,600 K is "more than the alloy can take". These are different criteria, and probably different alloys: 1,100 K is reasonable for solid-solution superalloys such as 625 or 230, high for 718
- Niobium-alloy service temperature ≈ 1,500–1,600 K: 3 places (engine-cooling ×2, plus "a niobium wall can survive it" at 1,600 K). glossary-prop-2's "about 1,600 K for 0.3 MW/m²" is a radiative-equilibrium temperature, not a material limit, and it agrees with the lesson's worked (b) at ε = 0.8
- Specific heats: copper 385, steel ≈ 500, aluminum ≈ 900 J/(kg·K) (thermal-circuits table); a cool-down mean of c ≈ 400 for stainless (thermal-circuits, cryogenics ×2, each with its reason given). 4 places
- Silica-tile surface ≈ 1,500 K (≈ 1,260 °C) and RCC ≈ 1,900 K: 6 places (thermal-protection text ×4, problem cases, tile SVG "near 1,500 K"). This agrees with the NASA fact sheet above: tiles serve 1,200–2,500 °F, and the hottest surface reaches 3,000 °F (1,922 K)
- Tile density 144 kg/m³ (= NASA's 9 lb/ft³); tile k ≈ 0.07, inside the problem's range of 0.05–0.15 and the heat-transfer-modes table's "≈ 0.05–1": 4 places
- Shuttle aluminum limit ≈ 175 °C: 3 places (thermal-protection ×2, tile SVG "below about 175 °C"). It matches the NASA fact sheet's 350 °F (177 °C)
- "Some 24,000" Shuttle tiles: 1 place. The NASA fact sheet's counts sum to 24,277 (HRSI 20,525, LRSI 802, FRCI 2,950)
- Ablators: PICA-like 270 kg/m³ and density choices [270, 500, 1000]; effective heat of ablation "tens of MJ/kg", with an example at 25 and ranges of 10–50 and 15–40: 4 places
- Energy to take aluminum from room temperature to vapor ≈ 14 MJ/kg, and "about twice": 2 places (reentry). Computed: 14.1 MJ/kg
- Grid fins are titanium: 4 places (materials table, glossary-struct-2, mechanisms, booster-recovery). Starship changed from carbon fiber to stainless at the end of 2018: 2 places (materials, glossary-struct-2)
- Not stated anywhere in the course, so there is nothing to compare: 2219, 2024, 7075, 5052, 316, 17-4PH; coefficients of thermal expansion; shear moduli; titanium–LOX incompatibility; CFRP microcracking; GRCop, NARloy-Z, CuCrZr; C-103; Mo, W, Re, Invar, Kevlar; structural steel at 7,850 kg/m³ and 250 MPa; concrete and wood properties; Avcoat density; the names LI-900 and LI-2200; SLA-561V; PICA-X properties; cork as TPS

## Could not settle
- ANSI/AIAA S-080 and S-081 proof and burst factors (metallic pressure vessels and COPVs), to which NASA-STD-5001B defers: these standards are not freely available, so checking them needs a purchased copy. D2 rests on NASA-STD-5001B and ECSS-E-ST-32-02C instead, which agree on the pattern: higher proof factors for gas bottles than for propellant tanks.
