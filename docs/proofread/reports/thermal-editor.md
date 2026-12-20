# thermal: the editor's pass

Batch: content/06-thermal lessons 01–06 and glossary-thermal.yaml. Read first: BRIEF.md, BRIEF2.md, AUTHORING §3, §4, §5, §9, the first reader's report (thermal.md), and fig-electronics.md with the current source of src/widgets/thermal/radiator-sizing.tsx (its caption now reads "Every area grows, and the cooler the panel the more it grows, so running hot pays off even more").

Sections are appended as each item is settled.

## radiators-heat-rejection

Open items:
- L261, warm sink (from the figure reader, via the coordinator). SETTLED, fixed. Old: "then give the panel a warm sink and watch how much of the gain from running hot it takes back." New: "then give the panel a warm sink and watch every area grow, a cool panel's most of all, so that running hot is worth even more." Computed with the lesson's own case (100 kW, ε = 0.85, two faces, A = Q̇/[2εσ(T⁴ − T_sink⁴)]): deep space 3 K gives 169 / 128 / 69.1 / 40.5 m² at 280 / 300 / 350 / 400 K; a 250 K sink gives 463 / 247 / 93.5 / 47.8 m². Every area grows, by 2.74 / 1.93 / 1.35 / 1.18 times, so the cool panel grows most. Going 300 → 350 K saves 59 m² (ratio 1.85) against deep space and 154 m² (ratio 2.65) against 250 K, so running hot is worth more, not less. This now agrees with the figure's caption as it stands in src/widgets/thermal/radiator-sizing.tsx ("Every area grows, and the cooler the panel the more it grows, so running hot pays off even more"), with `warm-sink-penalty` ("The penalty gets worse the closer the radiator's temperature is to the sink's"), and with the section-2 paragraph "the closer the radiator's temperature comes to the sink's, the smaller that difference gets".
- L60, "roughly 0.8 to 0.9 kW". SETTLED, fixed. Now "Two faces reject about 780 W/m², and a slightly better emissivity adds a few percent, so a two-sided panel at room temperature gets rid of about 0.8 kW per square meter." 2εσ(300 K)⁴ = 781 W/m² at ε = 0.85, 827 at 0.9 (+5.9 %), 873 at 0.95; 0.9 kW/m² would need ε ≈ 0.98. Now agrees with the rule box, the recap and the glossary `radiator` ("about 0.8").
- L28, "The one exception is power that's sent away as a beam" (electric propulsion missed). SETTLED, fixed. Now "(The one exception is power that's sent away from the vehicle, like the radio waves leaving an antenna or the fast exhaust of an [electric thruster](lesson:electric-propulsion).)" The electric-propulsion lesson (L187) has the exhaust carry off P_jet = ½ṁv_e² = ηP with η ≈ 0.5 for a Hall thruster, so half the thruster's power leaves the vehicle as exhaust kinetic energy, not heat. Recap line 1 "Everything a spacecraft consumes becomes heat" → "Nearly everything…", to agree with the text and the glossary ("nearly every watt"). Not changed: the frontmatter `summary` "Every watt a spacecraft uses has to leave as infrared radiation" (frontmatter other than a typo is off limits; a summary's simplification, listed here for the coordinator).
- `orbit-cooling-self` (two prompts, rubric points only one asks for). SETTLED, fixed; one problem, id unchanged. Each prompt now asks for both halves in its own words, so all four rubric lines and the whole model answer are what either prompt asks:
  - prompt 1 adds ", and say why simply running the radiator hotter doesn't make the problem go away" (rubric line 4);
  - prompt 2 is now "Space is at 3 K, and yet a computer in orbit needs a large radiator. Use the radiator equation to explain why. Then say why a hotter radiator needs less area, and name two limits on how hot a spacecraft radiator can reasonably run." (rubric lines 1–3 were not asked before);
  - solution: "in proportion to T⁴, but" → "in proportion to T⁴, so it can be much smaller, but", so it answers "why a hotter radiator needs less area" in words;
  - rubric line 3 "(hundreds of m² per hundred kilowatts)" → "(over a hundred m² per hundred kilowatts)": 100 kW at 300 K, ε = 0.85, two faces, deep space is 128 m², and the model answer says 1.2 m²/kW.
  Sampled both prompts after the change.
- `radiator-temperature` placement (first reader left it in "Why hotter radiators are so much smaller"). Agreed, left: the inversion uses the equation of section 1, but the problem is the area-for-temperature trade that section 2 is about, and its closing remark is section 2's payload limit. Not clearly misplaced.
- "There is a way round that" (L116), "round and round" (L203): left as voice; "round and round" is ordinary American, and the course treats "the other way round" the same way elsewhere.

Problem placement, all eight checked: `radiator-area` in "The radiator equation"; `temperature-leverage`, `radiator-temperature`, `warm-sink-penalty` (moved there by the first reader; the sink paragraph and rule box are there) in "Why hotter radiators are so much smaller"; `loop-flow` in "Carrying heat to the radiator"; `datacentre-radiator`, `radiator-vs-array`, `orbit-cooling-self` in "Area, mass and the orbital data center" (the warning box "Orbit doesn't give you free cooling" is the first prompt's claim). Nothing moved.
Prose pointing at problems: none. Symbols outside math: none (hits are only in `derived` and the unrendered `notes`). Several prompts: `radiator-area` reads right under both. Negative values: none possible (all parameters positive).
Checked and left: the section-2 paragraph "The second is the sink" is offered as one of three things that stop a hot, tiny radiator. The sink does not limit how hot a radiator can run (at 600 K a 250 K sink costs 3 %), but the paragraph's sentences are true and, read as a limit on "make them tiny", consistent with the new L261 and the caption. Restructuring the list is beyond a proofread; noted only.
`bun run check --lesson radiators-heat-rejection`: 0 errors, 0 warnings.

## cryogenics

Open items:
- `cryo-self` (two prompts: why hydrogen is hardest / two passive and one active way to cut LH₂ boil-off; rubric lines 1–3 shown under prompt 2 unasked, line 4 labeled "(For the second prompt)"). SETTLED, fixed; one problem, id unchanged. Each prompt now asks both halves in its own words: prompt 1 adds "Then give two passive ways and one active way to reduce hydrogen's boil-off, and say what each one costs."; prompt 2 adds "Using the boiling points, densities and latent heats of the three propellants, say why hydrogen is harder to store than oxygen or methane." The label "(For the second prompt)" is gone from rubric line 4. The two-paragraph model answer and all four rubric lines now answer exactly what either prompt asks. Sampled both.
- L188 "with sunshades or vapor-cooled shields added where direct sunlight is a large part of the load". SETTLED, fixed. A vapor-cooled shield routes the cold vented vapor past a shield in the insulation, so it intercepts the leak whatever its source; it is not a sunlight measure, and the term was never explained. Now "…use MLI, with sunshades added where direct sunlight is a large part of the load, and sometimes vapor-cooled shields, which use the cold boil-off gas to catch part of the leak on its way in."

Problem placement, all eight checked: `boiloff-rate` in "Cold liquids and latent heat"; `foam-ground-boiloff` in "Keeping the heat out with foam"; `mli-flux` in "A stack of shields"; `subcool-gain` in "Subcooling"; `chilldown-propellant` in "Chill-down and settling"; `fraction-per-day`, `zbo-power`, `cryo-self` in "Storing it for months" (the self problem's two halves need the think block of section 1 and the MLI of sections 3–4 as well, but the fraction-per-day, the h_fg·ρ comparison and the cryocooler are here; best single home). Nothing moved.
Prose pointing at problems: none. Symbols outside math: none. Several prompts: only `cryo-self`. Negative values: none possible.
`bun run check --lesson cryogenics`: 0 errors, 0 warnings.

## thermal-protection

Open items:
- `tps-self` (two prompts: ablator or tile for a lunar capsule and a reusable LEO vehicle / why a tile's back stays below 175 °C and why a missing tile is dangerous; rubric lines 1–2 belong to one, 3–4 to the other). SETTLED, fixed; one problem, id unchanged. Each prompt now asks both questions, in its own order. Also in the prompts: "can glow white-hot at its surface" → "the surface of a Shuttle-style tile can glow at around 1,500 K" (a surface at the tile's 1,533 K limit glows yellow-orange, not white; the lesson and the model answer both say about 1,500 K). Rubric unchanged except line 4 (below).
- In the same problem, a correctness fix: the model answer said "Where a tile is cracked or missing there's no insulation at all". True of a missing tile, not of a cracked one. Now "Where a tile is missing there's no insulation at all, so the airframe meets the full flux there and can fail locally. A crack or a gouge does the same on a smaller scale, by thinning the insulation or letting hot gas in toward the structure." Rubric line 4 "A missing tile exposes the structure to the full flux, so a gap or crack can destroy the structure locally" → "A missing tile exposes the structure to the full flux, and a crack or gouge thins the insulation or lets hot gas in, so the structure can fail locally" (agrees with the answer; the old "so" did not follow).
- Think block L61 "goes to nearly 1,800 K, some hundreds of kelvin hotter". SETTLED, fixed: 1,500 × 2^¼ = 1,784 K, a rise of 284 K. Now "almost 300 K hotter".

Problem placement, all eight checked: `wall-temperature`, `wall-temperature-expr`, `flux-for-limit`, `flux-scaling` (moved there by the first reader) in "How hot does a surface get?"; `ablator-thickness`, `ablator-mass` (moved there by the first reader) in "Ablators"; `heat-soak-depth` in "How far the heat gets in"; `tps-self` in "Hot structures, hybrids, and a comparison" (the comparison table and the rule box are its first half). Nothing moved.
Prose pointing at problems: none. Symbols outside math: none. Several prompts: `wall-temperature` reads right under both. Negative values: none possible.
`bun run check --lesson thermal-protection`: 0 errors, 0 warnings.

## thermal-circuits

Open items:
- L369 "If it's the other way round": left, as voice (the first reader and the structures reader made the same call; American usage prefers "around", but the phrase is not an error and the course uses it in several parts).
- The wall drawing (still air, h = 10, film 0.10 m²K/W) and the widget's default (breeze, h = 15, 0.067, the think block's "about 0.07"): left. Each is right for itself, and the think block says "In the interactive figure", so it is tied to the widget's numbers.
Found in this pass:
- `analogy-self` (several prompts, one rubric): rubric line 3, "Mass helps for short bursts or intermittent duty, not for a continuous heat load", was not asked by prompt 2 ("Compare their steady-state temperatures and their warm-up behavior, in electrical terms"). Prompt 2 now ends "…in electrical terms, and say when the extra mass is worth having." Prompt 1 ("what a larger thermal mass does, and doesn't do, for a component that dissipates a steady 50 W") already asks it. Sampled both.

Problem placement, all eight checked (three moved by the first reader, all agreed): `parallel-paths` in "Heat flow as Ohm's law"; `layered-wall-flux`, `outer-surface-temp` in "Layers and the temperature profile"; `box-on-plate` in "Joints"; `tau-expression`, `cooldown-time`, `analogy-self` in "Thermal mass and time"; `biot-check` in "When a body is one lump". Nothing moved. Two quick problems (`layered-wall-flux`, `biot-check`), the limit.
Prose pointing at problems: none. Symbols outside math: none. Negative values: none (the plate temperature runs 0–25 °C).
`bun run check --lesson thermal-circuits`: 0 errors, 0 warnings.

## radiation-space

Open items:
- `coating-self`, last sentence of the model answer under the second prompt (which has no thermal camera). SETTLED, fixed. "A thermal camera sees only the infrared, where the two paints are alike, so it can't tell you the visible color." → "…so it can't show the difference between them, which is all in how much sunlight they absorb." Under prompt 1 it still answers the camera in the prompt; under prompt 2 it now makes the prompt's own point (a measurement of ε alone can't tell you α) instead of a stray aside. Black and white paint differ in α (0.95 against 0.25), not ε (0.90 against 0.88), per the lesson's table.
- `coating-self` placement: kept in "Absorptivity and emissivity", where the first reader put it. Both prompts turn on α and ε being measured at 0.5 µm and 10 µm, which is that section; "Coatings as the designer's control" teaches the α/ε ratio's effect on temperature, which the problem doesn't ask for numerically.

Problem placement, all seven checked: `coating-self` in "Absorptivity and emissivity"; `sphere-equilibrium`, `sphere-expression` in "Equilibrium temperature" (the 1/d² of the first is taught there, with the solar constant); `shape-equilibrium`, `how-far-out` (moved there by the first reader) in "Other shapes, other distances"; `alpha-over-eps` in "Coatings"; `planet-albedo` in "Earth, eclipse and the real environment". Nothing moved.
Prose pointing at problems: none. Symbols outside math: none. Several prompts: `sphere-equilibrium` reads right under both. Negative values: none.
`bun run check --lesson radiation-space`: 0 errors, 0 warnings.

## heat-transfer-modes

Open items:
- `mode-comparison` solution "the subject of the [next lessons](lesson:radiation-space)": left. "Lessons" is plural and the claim is true of the part's following lessons (radiation-space, radiators, thermal protection are all about surfaces and their temperatures); the link goes to the first of them. Not wrong.
- L34 "nothing is changing any more": left. The course writes "any more" about a dozen times and "anymore" three; a course-wide choice for the coordinator, not a fix for one lesson.
Checked and left: L26 "tens of megawatts per square meter" at the throat. The fig-electronics report (its item 5) flagged the heat-modes figure's "~100 MW/m²" line against it; the figure's source now draws the line at 5×10⁷ and labels it "~50 MW/m²", so lesson and figure agree, as does engine-cooling (39.8 MW/m²).

Problem placement, all seven checked: `conduction-wall` in "Conduction"; `convection-surface-temp` in "Convection"; `radiated-power` in "Radiation across empty space"; `h-radiation`, `you-radiate` in "Radiation near room temperature" (`you-radiate` uses the net-exchange formula of the section before, but it is the room-temperature case the section is about: not clearly misplaced); `mode-comparison`, `radiation-vs-conduction` in "Which mode dominates". Nothing moved.
Prose pointing at problems: none. Symbols outside math: none. Several prompts: `conduction-wall` and `mode-comparison` read right under both. Negative values: none. No edits to this lesson in this pass.

## glossary-thermal

- `heat-rejection` short, "(the exception is power beamed away, such as an antenna's radio waves)". SETTLED, fixed, with radiators L28: now "(the exception is power sent away from the vehicle, such as an antenna's radio waves or an electric thruster's exhaust)".
- Checked: `radiator` long says "roughly 0.8 kW per square meter" (the first reader's fix), now matching radiators L60, the rule box and the recap. No `short` or `long` has a raw subscript or power; the aliases `R_th`, `C_th`, `h_fg` are typeset as math by `aliasTex` in src/app/content/Tex.tsx.
`bun run check --part thermal`: 0 errors, 0 warnings.

## Summary

Open items: 15 distinct ones (the coordinator's six, plus the first reader's "Left for the editor", counted once each).
- Settled with an edit (9):
  1. radiators L261 (warm sink);
  2. radiators L60 (0.8 kW);
  3. the electric-thruster exhaust, in radiators L28 and glossary `heat-rejection`, with recap "Nearly everything";
  4–6. the self problems `orbit-cooling-self`, `cryo-self` and `tps-self`;
  7. `coating-self`'s camera sentence;
  8. cryogenics L188 (vapor-cooled shields);
  9. thermal-protection L61 ("almost 300 K").
- Left, with reasons above (6):
  - heat-transfer-modes "next lessons" link;
  - "any more", a course-wide spelling choice;
  - "the other way round" / "a way round that", 26 uses across 12 parts;
  - the wall drawing's h = 10 against the widget's h = 15;
  - `radiator-temperature` placement;
  - `coating-self` placement.

Problems moved: none. All 46 problems checked against their sections; the first reader's 8 moves all agreed with.

Other fixes found in this pass:
- `analogy-self` prompt 2 now asks for what rubric line 3 grades;
- `tps-self`'s model answer said a cracked tile leaves "no insulation at all" (now: a missing tile does; a crack or gouge thins it or lets hot gas in), with rubric line 4 to match, and "white-hot" → "around 1,500 K";
- `orbit-cooling-self` rubric "hundreds of m² per hundred kilowatts" → "over a hundred" (128 m² at 300 K).

For the coordinator (not mine to change):
- radiators-heat-rejection frontmatter `summary`, "Every watt a spacecraft uses has to leave as infrared radiation", has the same omission as L28 had (antenna and electric-thruster power leave the vehicle). Frontmatter other than a typo was off limits.
- radiators section 2 lists "the sink" among three things that stop a hot, tiny radiator. It doesn't limit how hot one can run, but nothing in it is false; noted only.

Checks: `bun run check --lesson` for all six lessons and `--part thermal`, 0 errors, 0 warnings. `voice-lint` shows no flags on the edited lessons. Every changed self problem was sampled under both prompts. The sampled variants show no signed values and no unfilled placeholders. Nothing outside content/06-thermal was touched.
