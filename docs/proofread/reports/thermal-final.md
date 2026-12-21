# thermal: the finishing pass

Batch: the six lessons of content/06-thermal, `glossary-thermal.yaml` and the part's drawings. Followed `briefs/7-finishing-pass.md` and `RULINGS.md`; each lesson was finished before the next was started.

How the arithmetic was checked. `tools/arith.ts` cannot see a formula that is broken over two display lines (`… = a × b` on one, `≈ c` on the next), which is how most fourth-power lines in this part are set. I ran a scratch copy of it that joins a formula to the next one when that one opens with = or ≈, so those lines are evaluated too, for every variant, always with `--approx` (a ≈ line must hold to one unit in its last figure). Then I read two sampled variants of every problem. "False" below counts variants in which a printed line does not hold for the numbers printed in it.

## heat-transfer-modes

Finished.

- **Consistency findings applied.** Thermal D6: "Boiling liquids: 2,000–100,000" now goes on ", but only a few hundred when a film of vapor blankets a hot wall", so it no longer clashes with the $h \approx 200$ of film boiling in thermal-circuits. D3 (throat flux on the figure) was already done in the figure ("~50 MW/m²").
- **Last pass's edits.** All read in place. Repaired: the ratio problem's flux line (below). The rest stand.
- **Items the editor left.** "any more" and the "next lessons" link stay (reasons in thermal-editor.md, nothing in RULINGS against them).
- **Arithmetic**
  - prose, "Radiation across empty space": $5.67\times10^{-8}\times10^{12}$ was set equal to 56.7 kW/m². Now $= 56{,}700\,\text{W/m}^2$, in the same unit as the 459 W/m² it is compared with.
  - `radiation-vs-conduction`: σ is printed as 5.67×10⁻⁸ but the flux had five figures ("≈ 227.79", the shown numbers give 227.77), false in 90 of 90 variants. Now four figures, and the ratio line shows its two numbers ("227.8/315 ≈ 0.723"). 0 of 90.
  - `radiated-power`: result to three figures ("≈ 72.3 W"), like σ. Off by more than one unit in the last figure in 104 of 9,500 before, 0 now.
  - `you-radiate`: the same; 1 of 180 before, 0 now.
  - `conduction-wall`, `convection-surface-temp`: hold in every variant (the scanner's hits are "5 mm = 0.005 m").
- **Left.** Nothing.

## thermal-circuits

Finished.

- **Consistency findings.** N17 ($R_{th}$, not $R_{\text{th}}$): already so everywhere in this part.
- **Last pass's edits.** The arithmetic pass had made three solutions exactly true by printing five figures, which gave "0.50000", "5.0400 W" and "5.0400/(45 + 5.0400)", and by dividing by a sum written out a second time "taken before any rounding". RULINGS asks for the plainer form, so:
  - `parallel-paths`: strut heat to four figures and ≈ for the share ("5.04/(45 + 5.04) ≈ 10.1%"). False in 1 of 3,087 before, 0 now.
  - `layered-wall-flux`: "they add to R″ ≈ 1.867 m²K/W, and the flux is the temperature difference over that: (300 − 112)/1.867 ≈ 101 W/m²". 0 of 108 false.
  - `outer-surface-temp`: resistances to four figures, flux and surface temperature to three, and the last line shows its numbers ("300 − 969 × 0.05 = 252 K") where it had only $300 - q/h$. 0 of 24 false.
  - `cooldown-time`: "385.0 s" → "385 s" (trailing zeros).
  - The three moved problems (`parallel-paths`, `cooldown-time`, `analogy-self`) sit where the last thing they need is taught, and nothing still points to their old places.
- **Items the editor left.** "the other way round" → "the other way around" (RULINGS, Words).
- **Arithmetic.** `box-on-plate`, `cooldown-time`, `biot-check` hold in every variant (hits are s to min and mm to m). Both worked examples and the wall drawing's numbers (187 K, 22 K, 278 K, 225 W/m²) recomputed and right.
- **Left.** Nothing.

## radiation-space

Finished.

- **Consistency findings applied.** Eclipse time (vehicles 14, thermal D1, electrical D2, spacecraft D1): already corrected two days ago, read in place and right (asin(6371/6786)/π = 0.388 of 92.7 min = 36 min). D8 is an author note in the frontmatter ("~250 K", the prose gives 270 K); left, as RULINGS says, since nothing else there was edited.
- **Last pass's edits repaired**
  - `coating-self`, model answer: "A thermal camera sees only the infrared, where the two paints are alike, so it can't show the difference between them" was wrong. The black panel runs hotter, so the camera shows it brighter. Now "…so at the same temperature it couldn't tell them apart. The whole difference between them is in how much sunlight they absorb."
  - "the photon picture from that lesson": the lesson it points back to was named four paragraphs earlier. Now "from two lessons back".
  - The two moved problems (`coating-self`, `how-far-out`) are in the right sections, and nothing points to their old places.
- **Arithmetic** (σ stays 5.67×10⁻⁸ and the line ends in ≈)
  - prose: "working out $hc/(4.97\,k_B)$ gives the constant in Wien's law", 2,898. With 4.97 it gives 2,895. Now 4.965, which gives 2,898.
  - `sphere-equilibrium`: = → ≈; 84 of 1,024 variants false before, 0 now.
  - `shape-equilibrium`: = → ≈; 55 of 1,024 before, 0 now. The area ratio printed "0.2500" and "1.000" in the prompt; now "0.25" and "1".
  - `how-far-out`: = → ≈ on both lines, and σ is given its number where it stood as a letter among numbers; 1 of 27 before, 0 now.
  - `alpha-over-eps`: = → ≈; 1 of 24 before, 0 now.
  - `planet-albedo`: holds. The three tables recomputed: every cell right.
- **Other fixes**
  - "each square meter of the sphere's surface takes in a quarter of the solar constant, and it has to radiate that much away" left out α, though it reads the line $\varepsilon\sigma T^4 = \alpha S/4$. Now "receives a quarter of the solar constant, absorbs the fraction α of it, and has to radiate that much away".
  - `shape-equilibrium` prompt: "of a long cylinder, side-on to the Sun with α = 0.85" ran the shape into the coating. Now "A body with α = … and ε = … sits in sunlight at 1 AU. It's a long cylinder, side-on to the Sun. What is its equilibrium temperature?" Read under all four shapes.
  - black against white paint "puts 80 K between them": 282 − 203 = 79, so "nearly 80 K".
- **Left.** "It's the coldest surface available" (optical solar reflector): true of the coatings in common use, so left.

## radiators-heat-rejection

Finished.

- **Consistency findings applied.** None names this lesson except the ruling on "around": "There is a way round that" and "drives the liquid round and round" now say "around".
- **Last pass's edits.** All read in place, all kept. The summary, the "0.8 kW" sentences, the table's 41 m², the sentence over the figure ("watch every area grow, a cool panel's most of all") and the two prompts of `orbit-cooling-self` agree with the numbers and the figure. `warm-sink-penalty` is in the right section; nothing points to its old place.
- **Arithmetic**
  - `radiator-area`: the flux line = → ≈, the area to 3 figures with ≈. Flux line 2,680 of 8,640 false before, 80 now (two flux values, each off by 1.02 units, e.g. 856.6 where 5.67×10⁻⁸ gives 856.498); area line 2,355 before, 0 now.
  - `radiator-temperature`: = → ≈ on the fourth root.
  - `datacentre-radiator`: the area is worked from the load and the whole product instead of the rounded flux, and printed in whole square meters; the mass to 3 figures with ≈. Flux 80, area 232 and mass 143 of 560 false before, 0 now.
  - `radiator-vs-array`: the radiator's line now shows its numbers, as the array's did, and the ratio is shown as the division of the two printed areas. 0 of 24 false.
  - prose: "the 781 W/m² we found earlier" was never printed; the think block found 780. Now $10^6/780 \approx 1{,}280$. "1 MW needs about 2,500 m² of array" → 2,450 (it is 2,449). $300^4 = 8\times10^9$ → $8.1\times10^9$, which is exact.
- **Other fixes.** Recap: "At megawatt scale the radiators approach the solar arrays in area". The ratio doesn't depend on the power, and the lesson finds half (0.52), a quarter at 350 K. Now "At 300 K a megawatt needs over a thousand square meters of radiator, about half the area of the solar array that supplies it."
- **Items the editor left.** "Why not run radiators at 600 K and make them tiny? Three things get in the way" listed the sink as the second. A sink doesn't limit how hot a radiator runs; it costs a hot panel less than a cool one, which is what the figure at the end of the lesson shows. Now two things get in the way (the source's temperature; materials and mass), and the sink follows them as a point of its own ("There's also the sink to think of. What counts is T⁴ − T_sink⁴, …"), just before the rule box and the problem that use it. The placement of `radiator-temperature`: agreed with the editor, left.
- **Left.** "face(s)" in the prompts of `radiator-area` (one text for one face and two; rewording it needs separate cases).

## cryogenics

Finished.

- **Consistency findings applied.** D4: liquid methane 423 → 422 kg/m³ in the property table and in the case of `fraction-per-day` (its answer rises by 0.24%, inside the 3% tolerance). Nothing else in the lesson, its drawings or the glossary uses the number; "six times denser than hydrogen" still holds (5.94).
- **Last pass's edits.** All read in place, all kept.
- **Arithmetic**
  - foam example: the text took 130 W/m² and then used 126 ("At about 130 W/m², a tank with 50 m² takes in 6.3 kW"), and the day's loss was "about 2.5 metric tons" where 0.030 kg/s gives 2.6 (2.56). Now 126 W/m², 6,300 W, 0.030 kg/s, 2.6 metric tons.
  - `foam-ground-boiloff`: the leak and the boil-off now show the numbers they are made of; the last line to 3 figures with ≈. 0 of 456 false.
  - `mli-flux`: the gap factor to 4 figures (it was 0.0152 and then multiplied), ≈ for σ; 127 of 216 before, 0 now.
  - `fraction-per-day`: the last line gave only symbols and the result; the numbers are in it now, and the leak is worked from the radius instead of the rounded area. 0 of 189 false.
  - `zbo-power`: COP to 4 figures, power to 3, both with ≈; 77 of 120 before, 0 now.
- **Other fixes**
  - "give the best performance of any chemical propellants" → "of any chemical propellants in use" (fluorine does better and nobody flies it).
  - Recap: foam "performs poorly in vacuum". The lesson doesn't say so, and it isn't so by itself: what it shows is that MLI does some 200 times better there. Now "it's heavy, and in vacuum MLI does far better. A blanket of N shields divides the radiative flux by N + 1, …".
- **Left.** Nothing.

## thermal-protection

Finished.

- **Consistency findings applied**
  - N5: after "a heat flux $q$ arriving on it, in watts per square meter" the sentence of the ruling, "(The reentry lesson wrote it $\dot q$, because there $q$ was the dynamic pressure; in this part $q$ is always a flux.)"
  - D4 (materials), not in RULINGS, so the report's value: Shuttle tiles "about 90% air by volume" → 94% (NASA's fact sheet; 144 kg/m³ against 2,200 for solid silica gives 93.5%), in the text, the tile drawing's label and the author note beside it. The drawing still parses.
- **Last pass's edits.** All read in place, all kept. `flux-scaling` and `ablator-mass` are in the right sections; nothing points to their old places.
- **Arithmetic**
  - `wall-temperature`: = → ≈; 6 of 290 false before, 0 now.
  - `flux-for-limit`: the product is in W/m² and the result was printed in kW/m²; all 18 variants false before. Now "≈ 244,000 W/m² = 244 kW/m²" (display-only value `qW`).
  - `ablator-thickness`: the mass to 4 figures before it is divided by the density; 55 of 405 before, 2 now (ties).
  - `ablator-mass`: joules were set equal to megajoules in all 2,106 variants. Now "= 35×10⁶ J/m², which is 35 MJ/m²", and the margin's multiplication is shown. 0 now.
  - `heat-soak-depth`: meters were set equal to millimeters in all 198 variants, and 16 of them were also off in the last figure. Now κ to 4 figures and "≈ 0.0220 m = 22.0 mm" (display-only value `dm`). 0 now.
  - The table of wall temperatures, the ablator example (8 kg/m², 30 mm), the tile's 2 cm in 1,000 s and the think block recomputed: right.
- **Left.** Nothing.

## glossary-thermal

Read in full. The last pass's two edits (`heat-rejection`, `radiator`) are right, and every number agrees with the lessons as they are now (510 kJ/kg for methane, 0.8 kW/m², "mostly air by volume", 8 to 10% denser oxygen). No changes.

## Summary

- **Finished:** all six lessons, the glossary and the part's twelve drawings. **Not finished:** nothing.
- **Consistency findings applied:** 4 (boiling film, methane density, tile air fraction, the $q$/$\dot q$ sentence), and the ruling on "around" in 3 places. The others that name this part were already settled or are author notes.
- **Last pass's edits repaired:** 7 (heat-transfer-modes 1, thermal-circuits 4, radiation-space 2). No moved problem was in the wrong place.
- **Problems whose printed steps were fixed:** 24 of 46. Nothing was changed in any `id`, `answer`, `level`, `quick`, `unit`, tolerance, `params` or `require`. One case value changed, by ruling: methane 423 → 422 in `fraction-per-day`. Display-only values added: `qW`, `dm` (thermal-protection).
- **Prose calculations fixed:** heat-transfer-modes (56.7 kW/m²), radiation-space (4.965, "nearly 80 K"), radiators (780 W/m², 2,450 m², 8.1×10⁹), cryogenics (126 W/m², 2.6 metric tons).
- **Commas in thousands.** The placeholders began printing a comma from 1,000 up while this pass was under way, so lines such as "1,180 − 1141" mixed two forms. The 18 four-digit numbers typed by hand in this part (radiation-space 9, radiators 3, cryogenics 2, thermal-protection 4) have theirs now.
- **Known remainders:** `radiator-area`'s flux line misses by 1.02 units in the last figure in 80 of 8,640 variants (9 in a thousand); `ablator-thickness` has 2 ties in 405 (5 in a thousand). I took both as the "few variants in a thousand" that RULINGS lets stand.

**Files that are not mine.** Nothing outstanding. The two changes this batch would have asked for have been made by their owners: `src/widgets/thermal/_thermal.ts` has methane at 422 kg/m³ and 510 kJ/kg, and pressure-vessels says chilling raises the density "by about 7%".

**For the coordinator.** "any more" (about a dozen uses) against "anymore" (three) is still open across the course; RULINGS doesn't say. Nothing in this part depends on it.

**Checks at the end.** `bun run check --part thermal`: 0 errors, 0 warnings. The scan of all six lessons: only the two remainders above, and steps that change the unit (mm to m, s to min, cm² to m², W to kW). `bun test` was not run (off limits for this pass).
