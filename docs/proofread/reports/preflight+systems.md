# Proofread report: preflight+systems

## how-this-works
Read: all (frontmatter, text, all six problems sampled, the figure's labels, and the claims about the app checked against `src/core/engine/practice.ts`, `src/app/Shell.tsx`, `src/app/pages/Home.tsx`, `Contents.tsx`, `Lesson.tsx`, `ProblemCard.tsx`)
Fixed:
- line 87 (reference): said "Here are the other two, and then a problem on the scoring itself." Only problems marked `quick: true` are drawn in the reading (`src/build/markdown.ts:552`), and of the three problems that follow only `kinetic-energy-expression` is quick, so the reader saw one box, not three. Now: "Here's the second, and the third is waiting in this lesson's practice, along with a problem on the scoring itself."
- line 191 (reference): said "there's a problem below on how it does that"; `daily-pace` is not `quick`, so nothing is below. Now "there's a problem in this lesson's practice on how it does that."
Left for the editor:
- If you would rather the reader really meet the self-graded box while reading, add `quick: true` to `why-answer-first` and restore the old sentence (I may not change that field).
- `practice-score`: when the draw gives `first + second = n` the prompt still ends "and miss the rest" with nothing left to miss (e.g. n = 5, first = 5, second = 0). Harmless; the answer is right.

## anatomy-of-a-rocket
Read: all (text, both static figures' labels, the widget's data and controls in `src/widgets/preflight/`, all six problems sampled; every in-text number recomputed: 518.5/549 = 94.4%, 7,607/5,386 = 1.412, 2,221/549 = 4.05 m/s², 411/436.6 = 94.1%, 107.5/111.5 = 96.4%, 981/1,240 = 0.79, Falcon 9 burn time 149.5 s; all twelve `lesson:` links go to the lessons the words describe)
Fixed:
- line 273 (reference): the think box said "decide, before you look at the table", but the table is directly above the box in the same section. Now "decide, without looking back at the table".
- line 143, `tw-liftoff` second wording (correctness of the prompt): said "The first stage of a rocket has a mass of X t when fully fueled and produces F kN ... Find F/W", which divides the thrust by the weight of the first stage alone, while the lesson defines the ratio with the liftoff mass of the whole vehicle and the solution concludes "this vehicle can leave the pad". Now "A rocket has a mass of X t on the pad, fully fueled, and its first stage produces F kN of thrust at liftoff. Find F/W." Numbers and answer unchanged.
Left for the editor:
- MECO speed is "about 2.2 km/s" in the text and the flight-profile figure, and "about 2 km/s" in the `narrate-flight` solution, the `meco` glossary entry and the widget's second-stage card. They agree to rounding; I left them.
- SECO is "about T+8:40" in the text, figure and recap and "around 8.5 minutes" in the `narrate-flight` solution. Same remark.

## glossary-howto.yaml, glossary-anatomy.yaml
Read: all
Fixed:
- glossary-anatomy.yaml line 34 (consistency): `term: second-engine cutoff` → `second engine cutoff`, as the lesson spells it and to match its twin "main engine cutoff".
Left for the editor: nothing

## space-environment
Read: all (text, both figures' labels, all seven problems sampled; recomputed: 101,325/1e-6 = 1e11; 10 J/kg ÷ 700 J/(kg·K) = 0.014 K; 1/2.7 = 0.37 cm; atom mass 2.66e-26 kg, energy 7.89e-19 J = 4.9 eV; sphere 5.24e-7 m³, 1.41 g, 70.7 kJ, 16.9 g of TNT; 1 − e^-0.01 = 0.00995, 1 − e^-0.5 = 0.39, 1 − e^-2 = 0.86; Kapton sample 36.5 µm. Telstar 1, Starfish Prime, the outgassing limits of 1% and 0.1%, and the Kessler date checked from memory of the standard sources and agree)
Fixed:
- line 181 (reference): said "The next problem does it for Kapton", but `kapton-erosion` is not `quick`, so nothing follows in the reading; the next thing the reader sees is the Debris heading. Now "One of this lesson's practice problems does it for Kapton".
- line 207, `kapton-erosion` solution (language): printed "Over 1 years" when the draw is one year. Now "Over {{years}} yr, at 3.156×10⁷ s to the year", which matches the prompt's "a period of {{years}} yr".
Left for the editor:
- The debris flux is called $F$ (lines 248–256, `collision-probability`, and the `space-debris` glossary entry). AUTHORING §9 reserves $F$ for thrust. No thrust appears in this lesson, so nothing collides, and $F$ is what the debris literature uses; I left it.
- Belt altitudes ("inner belt roughly 1,000–6,000 km", outer "13,000–60,000 km") are one of several published sets (others put the top of the inner belt near 10,000–12,000 km). The text says "roughly" and the figure and glossary use the same numbers, so I left it.

## space-power
Read: all (text, the derivation block, both figures' labels, the widget's defaults and caption in `src/widgets/systems/power-system-sizer.tsx`, all nine problems sampled; recomputed: Juno 14 kW/5.2² = 518 W; 589 and 50.3 W/m² at Mars and Jupiter; 1361 × 0.30 × 0.85 = 347; the whole eclipse table (88.35/0.4213/37.2, 95.50/0.3722/35.5, 104.97/0.3323/34.9, 127.04/0.2753/35.0); 400 km: 70.21°, 0.390, 36.0 min; GEO: 8.69°, 69.3 min; example: 5,730 s, 67.0°, 592 Wh, 2,193 Wh, 14.6 kg, factor 1.696, 5.20 m²; Saturn 14.8 W/m²; 110/2000 = 5.5%, 110/45 = 2.44 W/kg; 0.5^(49/87.7) = 0.679. The beta-angle derivation checked line by line)
Fixed:
- line 51 (language, misplaced clause): "they reach about 30%, where a practical single-junction cell stops in the low twenties, at many times the price of silicon" read as if the single-junction cell were the expensive one. Now "they reach about 30%, at many times the price of silicon, where a practical single-junction cell stops in the low twenties."
- line 130 (consistency of symbols): the angle round the orbit from the anti-Sun line was called $\theta$, which the first section (and the key box and recap) use for the array's tilt off the Sun. Now $u$, the letter the derivation block in the next section already uses for this same angle. The figure labels only ρ, r and R, so nothing else changes.
Left for the editor:
- `why-shallow-discharge` (depth of discharge) sits at the end of the section "When sunlight is not enough", so a learner who misses it is sent to the RTG section, not to "Batteries, and the array to recharge them" where it is taught. Moving the block is a reorganization, so I left it.
- The widget caption says "about 36 minutes of eclipse" for the 550 km example where the lesson's example and table say 35.5 (35.55 unrounded). Both are honest roundings; the widget is under `src/`.
- "Silicon cells get about 20–24%" (line 49, and the `photovoltaic-cell` entry) is true of today's best silicon; silicon cells actually flown in space have mostly been in the mid to high teens. Hedged enough to leave, but worth a glance.

## orbital-data-centers
Read: all (text, both figures' labels, the widget's fixed assumptions and caption in `src/widgets/systems/orbital-datacenter.tsx`, all nine problems sampled; recomputed: 326.64 W/m², 3,368 m²; radiator flux 558.6 / 906.9 / 1,368 W/m² and areas 1,969 / 1,213 / 804 m² at 290 / 320 / 350 K; 3,370/7,140 = 0.47 of a soccer field; 0.6 × 1361 = 817; 660 kWh; arcsin(6371/6971) = 66.05°; example 11.0 + 6.05 + 10.0 = 27.05 t, × 1.25 = 33.8 t; 34/17.5 = 1.94 launches; ground $667 + $736 = $1,403; orbit $9,200, ratio 6.57; break-even at $100/kg gives $1,160; 700 km / c = 2.34 ms; chips $6,000 vs $7,500. Cross-checked against space-power, radiators-heat-rejection (5 kg/m², two-sided flux) and optical-comms (crosslinks of order 100 Gbit/s))
Fixed:
- line 408, `critique-the-pitch` solution (solution explained a question the reader may not have been asked): the problem has two wordings and one model answer. A learner given the second wording (the 10 MW demonstration) read "The pitch gets something right" with no pitch in sight. Now "The pitch that space offers free solar power and free cooling gets something right", so the first three paragraphs make sense to both, and the fourth still opens "For the 10 MW demonstration".
Left for the editor:
- "terabytes per second for each one" (line 379) for the bandwidth between accelerators: the published figure for the current generation is about 1.8 TB/s per accelerator and about half that for the one before, so "of the order of a terabyte per second" would be the more careful wording. The argument that follows (8,000 Gbit/s against 100 Gbit/s) is unaffected.
- Nothing else. The dawn–dusk minimum beta of "roughly 58–60°" and the glossary's "above roughly 1,400 km" both check out (inclination 97–98° gives 90° − 23.4° − 7.8° ≈ 59°; solving self-consistently with the Sun-synchronous inclination gives about 1,400 km).

## systems-engineering
Read: all (text, both figures' labels, all eight problems sampled; recomputed: 0.99999^100000 = 0.3679; budget 275 kg bare, 316.25 kg grown, margin −16.25 kg; e³ = 20.09, e^3.15 = 23.34, propellant ratio 22.34/19.09 = 1.170; 1 − 0.05² = 0.9975; 3(0.95)² − 2(0.95)³ = 0.99275; ln 0.05 / ln 0.99 = 298.07; fault-tree sample 30.98 × 10⁻⁴. Mars Climate Orbiter (September 1999, lbf·s read as N·s, factor 4.45), Apollo 4 (1967), Apollo 6, Apollo 8, STS-1 (1981), 135 Shuttle flights and two losses all agree with what I know of the record)
Fixed:
- line 84 (reference): said "the second problem below shows by how much"; of the two problems that follow, only `mass-margin` is `quick`, so the reader saw one box and no second. Now "one of this lesson's practice problems shows by how much".
- line 278 (reference): said "the same one you'll work in the problem below"; `fault-tree` is not `quick`. Now "the same one you'll work in this lesson's practice."
- lines 387 and 389, `development-philosophy` solution (solution explained a question the reader may not have been asked): two wordings, one model answer whose first paragraph answers the first and second paragraph the second, with nothing to say so. A learner asked about the two critics read "The telescope is unique" with no telescope in the question. Added a signpost to each paragraph: "The two programs first. The telescope…" and "Now the two critics. To the first: …".
Left for the editor:
- TRL 1 is "a principle observed in a laboratory" in the lesson's table (line 286) and "a basic principle observed" in the glossary; NASA's wording is "basic principles observed and reported", with no laboratory in it. Small, and I was not sure enough to change the table.
- `demonstration-flights`: the solution shows n = 298, then "about 299 successful flights" (the rounding up), then "showing 0.99 at 95% confidence takes about 300". All correct, but when the draw is exactly that case the three figures sit in one paragraph.
- Frontmatter `notes:` still says "No figure." The lesson has two. Not shown to the reader.

## glossary-systems.yaml
Read: all 30 entries, each against the lesson that owns it
Fixed: nothing
Left for the editor:
- `beta-angle` says a dawn–dusk orbit "is designed to keep β near 90° year-round", while the space-power lesson says "not a steady 90°" and the `dawn-dusk-orbit` entry says it dips to roughly 58–60° near one solstice. Not a contradiction if "near" is read loosely, but "keep β large year-round" would agree better with the other two.

## A pattern worth a sweep of the other batches
Five of my thirteen fixes were the same thing: prose that says "the problem below", "the next problem" or "here are the other two", where the problem it means is not marked `quick: true` and so is not drawn in the reading at all (`src/build/markdown.ts:552`). `grep -n -i "problem below\|next problem\|problems below\|following problem" content/*/[0-9]*.md` and a check of each hit against the `quick:` flag of the block that follows would find the rest. Two more were self-graded problems with two `prompts:` and one `solution:` that answers them one after the other without saying which is which.
