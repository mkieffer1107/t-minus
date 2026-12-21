# Finishing pass: preflight+systems

Batch: how-this-works, anatomy-of-a-rocket, space-environment, space-power, orbital-data-centers, systems-engineering; glossary-howto.yaml, glossary-anatomy.yaml, glossary-systems.yaml; the drawings those lessons show. Written as I go, one section per lesson, in course order.

## how-this-works — finished

Every statement about the app was checked against the code as it is now: `src/core/engine/{state,practice,srs,plan,mix}.ts`, `src/core/problem.ts` (answer checking), and the pages `Lesson`, `Practice`, `Contents`, `Home`, `Course` (Map), `Figures`, `Misc` (Labs, Progress, Settings), `Shell`, `CommandPalette`, `ProblemCard`, `Blocks`, `Term`. Everything not listed here is true as written (Continue, one definition on hover or tap, "Write my answer first", two tries and ½ credit, unreadable input costs nothing, a second look three places later, fast track down to four, 80%, two tasks or eight hours, Test out, review gaps, implicit credit, part review from twelve lessons, ten mixed questions, the two shortcuts, target date, notes, export and import, minutes per day).

Consistency findings: none names this lesson.

Edits of the last pass: all four read right in place (the moved `why-answer-first`; "Here's the second, and the third is waiting in this lesson's practice"; "miss any that are left"; "a problem in this lesson's practice"). Nothing repaired.

Statements that did not match the app, corrected:
- Quick checks: "It doesn't count toward any score." → "It doesn't count toward mastering the lesson." (A quick check is logged as an attempt and is counted in the problems and accuracy on the Progress page; it never counts toward mastery.)
- "five to seven problems" → "usually five to seven problems" (`where-next` has 4 and `lab-code-integrators` has 3; the other 159 have five or more, capped at seven).
- Map: "with every lesson as a mark and a line for every prerequisite" → "every lesson is a mark, and lines run up from it to the lessons that build on it" (`Course.tsx` leaves out a prerequisite already implied by another one, so not every prerequisite has a line).
- Labs: "Some are experiments that you run in a simulator and then build on a real bench, and some are coding labs, where you …" → "…, others stay in the simulator, and in the coding lab you write a function, run it, … The two design projects are there as well." (Of 12 labs, five have a bench, six are simulator only, one asks for code; the page also lists the two projects.)
- Recap: "scoring 80% on first tries in its practice" → "scoring 80% in its practice (a second try earns half, and repeats don't count)". Three first tries and two second tries out of five is 80% and masters the lesson, as the lesson's own table implies.

Arithmetic: scanned, 6 problems and the prose, nothing false. Samples read.

Other: `weight-expression` prompt said "of a 18 kg mass", "a 85 kg mass" for some draws; now "of a mass of 18 kg".

Drawing `how-this-works-review-intervals.svg`: days 1, 4, 11, 27 and the week marks are where they should be; alt text matches.

## glossary-howto.yaml — finished
- `spaced-repetition`: "The same total effort, spread out in this way, is retained much longer" (effort is not retained) → "makes the memory last much longer"; "roughly 1, 3, 7, 16 and 35 days" → "1, 3, 7, 16, 35 and 75 days" (`LADDER` in `srs.ts`).
- `retrieval-practice`: "The effect appears even when the test is failed and even when no feedback is given" reads as one case, a failed test with no answer afterward, for which the benefit is not established (reviews find the effect depends on successful recall or on seeing the answer after). Now "The effect appears even when no feedback is given, and it is larger with feedback. An attempt that fails helps too, as long as the answer follows it", which is what the lesson says.
- `mastery-learning`: "by scoring 80% on first tries in its practice" → "by scoring 80% in the practice at its end" (same reason as the recap).

## anatomy-of-a-rocket — finished

Consistency findings: three name this lesson or its drawing (burn time, speed at MECO, the ascent lab's hand-over); in all three this lesson has the right values and the change belongs elsewhere.

Edits of the last pass: "A rocket has a mass of … t on the pad, fully fueled" and "without looking back at the table" read right. The alt text of the flight-profile drawing was true but left out half the drawing (the fairing, the 70 km and 2.2 km/s, the second stage's six minutes, the times of the entry burn and landing, the ship): rewritten to say what is drawn.

Arithmetic (both lessons were done two days ago; re-scanned):
- `burn-time`: the flow rate was printed to six figures (1757.53 kg/s), more than RULINGS allows. Now five (1757.5). False lines: 1 of 17,056 before, 23 now, all rounding ties (410,000/1733.6 = 236.502, printed 236... the true value is just under), below the few-in-a-thousand the ruling accepts.
- The other five problems and the prose: nothing false. (The scanner marks 7,607 kN / (549,000 kg × 9.81 m/s²) = 7,607/5,386: a false alarm, the units carry the thousand.)

Anything else:
- `flight-profile.svg`: "Fairing off ≈ T+3" → "≈ T+3:00", like every other time on the drawing.
- `anatomy-of-a-rocket-thrust-weight.svg`: the right panel said "arrows 6× longer than on the left", which is not so (116 against 150 units for the thrust); what is six times larger is the scale. Now "arrows drawn at 6× the scale of the left panel". Alt text and title: "Two force diagrams, each with its arrows to scale."
- `stage2-tw` and `propellant-per-payload` prompts: "a 8 t payload", "a 18 t payload" → "a payload of 8 t".

## glossary-anatomy.yaml — finished
Read against the lesson and AUTHORING §9: nothing to change.

## space-environment — finished

Consistency findings applied: one (where low orbit ends). The hazard table's "Low orbit (below ~1,000 km)" → "Low orbit, below the inner belt (under ~1,000 km)". Followed through: "Low orbit hugs the Earth, beneath the belts" → "Most satellites in low orbit hug the Earth, beneath the belts"; glossary `van-allen-belts`: "Low orbits sit underneath them" → "Orbits below about 1,000 km sit underneath them" (low orbit runs to 2,000 km, which is inside the inner belt).

Edits of the last pass: the Kapton signpost, "Over 1 yr … to the year" and the board paragraph read right. The rubric of `hazards-by-orbit` served two different prompts with only its last line saying which; all four lines now start with "(For the two proposals)" or "(For the commercial board)", as the comms lessons do.

Arithmetic (nothing false now in 156 + 48 + 45 + 24 + 40 + 624 variants; the lines the scanner still lists are unit steps that carry their units):
- `shield-mass`: "0.5 g/cm² × 3750 cm² = 1.88 kg" now shows the step, "= 1875 g = 1.875 kg".
- `upset-rate`: "1.3 × 10¹¹ × 1 × 10⁻⁹ = 128" → "1.28 × 10¹¹ × …"; 9 of 45 false, now 0.
- `kapton-erosion`: "1.22 × 10²¹ × 3.0 × 10⁻²⁴ = 3.65 × 10⁻³" → "1.215 × 10²¹ × …"; 8 of 24, now 0.
- `debris-energy`: "½ × 1.41 × 10⁻⁶ × (7 × 10³)² = 34.6" → "½ × 1.414 × 10⁻⁶ × …", with the mass in mg to match; 19 of 40, now 0.

Anything else:
- `hazards-by-orbit`: the first proposal flew at 800 km and the model answer put atomic oxygen among its first two hazards, but the lesson says atomic oxygen matters from about 200 to 700 km, and at 800 km there is almost none. The proposal now flies at 600 km, and the answer's "(500–800 km)", "At 800 km an orbit doesn't clear itself quickly" and "sixteen times a day" are "(500–600 km)", "From 600 km, drag alone can take a decade or more" and "about fifteen times a day".
- `upset-rate`: "one flip about every 18,000 minutes" in the slowest draws → "about 29 flips a year" (display-only `minutes` replaced by `peryear`).
- "three things stop working without it" (outgassing and cold welding are not things that stop) → "go wrong without it"; "no air to cool anything or keep it clean" → "no air to cool anything"; the outgassing test's "cold plate" is at room temperature → "a cooler plate"; recap: "debris at ~10 km/s makes even gram-sized fragments lethal" → "closing speeds of ~10 km/s make even gram-sized fragments of debris lethal".

Drawings: both checked against the text and their alt texts; right.

## space-power — finished

Consistency findings applied: two.
- Saturn at 9.54 AU, in the `cases` of `power-at-distance` and in "When sunlight is not enough" (its flux there goes from 14.83 to 14.95 W/m², still "≈ 15"). Nothing else depends on it; the drawings and the interactive figure don't name Saturn.
- Vectors in the beta-angle derivation: `\vec r`, `\hat a` → `\mathbf r`, `\hat{\mathbf a}`.

Edits of the last pass:
- "they reach about 30%, at many times the price of silicon, where a practical single-junction cell stops in the low twenties" (the "where" now hung on silicon's price, and the sentence before already gives silicon's 20–24%) → "they reach about 30%, at many times the price of silicon."
- The angle u and the moved `why-shallow-discharge` read right, and no prose points to the problem's old place. Its rubric had no line for the second prompt's question (what happens, and when) and compared a mass with an energy; now "(For the two satellites) The cost of shallow cycling is the mass of a battery that holds several times the energy actually used" and "(For the small battery) It works at first, then wears out within months". Glossary `depth-of-discharge`: same comparison put right.

Arithmetic:
- `array-with-recharge`: "1000(1 + …) = 1000 × 1.54 = 1536" and "93 − 32.6 = 60.5" → times printed exactly (32.55, 60.45), the bracket gives the power directly, and the factor follows in words, "That's 1.54 times the load". False in 3,852 of 4,050 (and 2,502, 1,530 and 315 for its other steps), now 0.
- `battery-capacity`: "96.67/(0.9 × 20/100) = 537.0" → energy to five figures, capacity to three; 1,329 of 5,292, now 15 (ties).
- `eclipse-time`: "0.372 × 95.50 = 35.6" → "0.3722 × 95.50 ≈ 35.6"; 5 of 25, now 0.
- `power-at-distance`: "2 kW/0.723² = 3830 W" → "2 × 1000 W/0.723²".
- Worked example: "1000(1 + 35.5/(0.85 × 60.0)) = 1000 × 1.70 = 1,700 W" → "= 1000 × 1.696 ≈ 1,700 W".

Anything else:
- "catches cos θ as much light" → "cos θ times as much light"; British "round" → "around" in eight places; "the array may point as much as 0° off the Sun line" (one draw in four) → "the array points 0° off the Sun line at worst".
- Drawing `space-power-path.svg` labels a box "MPPT", which the lesson never spelled out: the caption now says "held at its maximum-power point by the tracker (MPPT)".
- Source table: "almost everything inside the orbit of Mars" → "out to Mars" (Mars orbiters and several landers run on solar arrays).

Left: the eclipse at 550 km is 35.550 min, a rounding tie. The table and the example print 35.5 (0.372 × 95.5 = 35.53) and the interactive figure's read-out 35.6. Both are honest.

Drawings: `space-power-eclipse.svg` and `space-power-path.svg` agree with the text and their alt texts.

## orbital-data-centers — finished

Consistency findings: none asks for a change here (the 36 of 92 minutes and the two-sided radiator are the course's values).

Edits of the last pass: "The pitch that space offers free solar power and free cooling" and "For a 10 MW demonstration" read right under both prompts. The rubric served only the first of the two: two lines now start with "(For the pitch)", and a line "(For the demonstration) Gives each assumption a test that could come out against it, …" was added, because the second prompt asks for tests and nothing in the rubric did.

Finished from the editor's list: "a dawn–dusk orbit holds it near 90°" → "keeps it large". The lesson says three paragraphs later that β falls to 58–60°. Glossary `dawn-dusk-orbit`: "(beta angle near 90°)" → "the Sun always stands well out of the orbit plane (a beta angle between about 60° and 90° over the year)". "Terabytes per second" stays: it is right.

Arithmetic:
- `radiator-for-compute`: "10⁶/1070 = 934.4" and "2 × 0.9 × 5.67 × 10⁻⁸ × (310⁴ − 3⁴) = 942.6" → ≈ in both, area to three figures ("≈ 935"). False in 249 and 100 of 800, now 0.
- `orbit-mass`: "5.500 × 10⁶/60 = 91.67 t" → "5.5 × 10⁶/60 = 91,670 kg = 91.67 t"; "50.00 t" → "50,000 kg = 50 t"; all 320 variants.
- `eclipse-free-altitude`: "7357 … r − 6371 = 985.6" (it is 986) → "7356.6"; 3 of 4 variants. The scanner does not see this one.
- `array-for-compute`: "30.80 MW" → "30.8 MW". Worked cost: "(34,000 + 12,000)/5 ≈ 9,200" is exact → "=".

Anything else:
- "both surfaces come out at thousands of square meters" (the radiator is 800 to 1,970) → "the two surfaces together come to thousands".
- The rule "What the answer depends on" said the prices and the hardware life "between them set the whole numerator and denominator", which leaves out the mass → "which could each still change by a factor of ten or more, and the hardware life, which divides the whole bill".
- "each one is fixed by a technician replacing a board" (most interruptions are not a dead board) → "there's always a technician on hand to replace the board that failed".
- "you can push on each one" → "on the main ones" (the interactive figure has sliders for five; bus overhead, array W/kg, radiator kg/m² and life are fixed).
- "that's the next page" → "the next section"; `orbit-mass` prompt "A 80 MW orbital computer" → "An orbital computer of 80 MW"; `eclipse-free-altitude`: "up toward the lower edge of the inner radiation belt" is wrong for the draw that gives 1,314 km → "up around".

Drawings: `orbital-data-centers-scale.svg` (areas and scale bar measured) and `orbital-data-centers-dawn-dusk.svg` (radius ratio, 60° tilt) are right, and so are their alt texts. The interactive figure's fixed assumptions match the lesson's.

## systems-engineering — finished

Consistency findings: none asks for a change here.

Edits of the last pass: all seven read right in place. Rubric of `development-philosophy`: two lines only make sense for the second prompt and now start with "(For the two critics)".

Finished from the editor's list: frontmatter note "No figure." → "Two drawings (reliability block diagrams, a fault tree)." `demonstration-flights` printed 298, 299 and "about 300" for one and the same case in one draw of twelve: the closing example is now 0.999 at 95% confidence, "about 3,000", which no draw can repeat.

Arithmetic:
- `mass-margin`: "814 × (1 + 25/100) = 1018, 1100 − 1018 = 82.50" → the allowance by itself, then both taken off, "814 × 25/100 = 203.5 kg, 1100 − 814 − 203.5 = 82.5 kg, or 7.5%" (display-only `growth` added). Every number has at most one decimal, so every line is exact and ends on the answer the app accepts; 173 of 704, now 0.
- `rss-reserve`: "2 × 10.6 = 21.3" → "2 × 10.63 ≈ 21.3"; 5,683 of 9,826, now 0.
- `units-needed`: "0.050", "0.10" → "0.05", "0.1". Worked budget: "300 − 316.25 = −16" → "−16.25".

Anything else: "a vehicle has one primary structure and one main tank" (a rocket with a fuel and an oxidizer has at least two) → "one tank for each propellant"; "the inequality turns round" → "around".

Drawings: both agree with the text, the formulas and their alt texts.

## glossary-systems.yaml — finished
All 30 entries read against the lessons that own them. Changed: `van-allen-belts`, `depth-of-discharge`, `dawn-dusk-orbit` (each given under its lesson above). Nothing else to change.

## Drawings
All eleven were read against the text and their alt texts, and every one has an alt text. Edited: `flight-profile.svg` (one label) and `anatomy-of-a-rocket-thrust-weight.svg` (two labels and the title); both parse. Only the flight-profile alt text was poor, and it is rewritten.

## Checks
`bun run check`: 0 errors and 0 warnings for `--part preflight` and `--part systems`, run after the last edit. Lesson ids, problem ids, `## ` headings, answers, units, levels, `quick` and tolerances are the same as in the last commit; the only `cases` value changed is Saturn's distance. The final scan of all six lessons lists only rounding ties (`burn-time` 23 of 17,056, `battery-capacity` 15 of 5,292), unit steps and the false alarm in the thrust-to-weight example. No page was opened in a browser (the brief rules it out): the changed labels of the two drawings were checked by their coordinates, and they clear everything around them.

## Changes needed in files that are not mine
1. `src/app/pages/Lesson.tsx` (≈457): "{n} problems, easiest first. Get 80% right on the first try to master the {kind}." → "{n} problems, in the order of the sections. Score 80% to master the {kind}; a second try earns half." (Problems come in section order, easier first inside a section, and a second try earns half credit.)
2. `src/app/pages/Practice.tsx` (≈317): "Mastery needs 80% on first tries." → "Mastery needs a score of 80%." In the same component, "A short review will come round in a day or two" → "come around".
3. `src/app/pages/Misc.tsx` (≈422): "A lesson is mastered by scoring 80% on first tries in a short practice." → "A lesson is mastered by scoring 80% in a short practice."
4. `src/core/problem.ts`, feedback shown to the learner, em dashes against the house style (no test names these strings): line 149 "leave the unit off — it's shown beside the box" → "leave the unit off. It's shown beside the box"; line 175 "Right magnitude, wrong sign — check your sign convention." → "Right magnitude, wrong sign. Check your sign convention."; line 177 "— check unit prefixes and conversions" → ". Check unit prefixes and conversions"; line 181 "Close — within …%." → "Close, within …%."
5. `content/11-gnc/02-inertial-navigation.md` (≈353): "Go back to the drift figure on the previous page" → "in the previous section" (the app opens a lesson's sections on one page; the figure is in "Sensor grades, and where the growth laws stop").
6. Optional, both honest roundings: `src/widgets/systems/power-system-sizer.tsx` "about 36 minutes of eclipse" at 550 km (its own read-out says 35.6, the lesson 35.5); `src/widgets/preflight/_anatomy-data.ts` second-stage card "from about 2 km/s" (the lesson and drawing say 2.2).

## Left, with the reason
- Speed at engine cutoff 2.2 km/s in text and drawing, "about 2" in the glossary and one model answer; second-stage cutoff "about 8 minutes 40" and "around 8.5 minutes": one value at two roundings (the editor's decision, which I agree with).
- F for debris flux; the belts' altitudes; "terabytes per second": as the editor decided.
- `units-needed` prints 1 − 0.2⁵ = 0.999680: exact, so the trailing zero claims nothing false.

## Totals
Lessons finished: 6 of 6. Glossaries: 3 of 3. Consistency findings applied: 3. Edits of the last pass repaired: 7 (one alt text, one over-long number, one sentence, four rubrics shared by two prompts). Problems whose printed arithmetic was fixed: 16, and 3 worked lines in the prose. Nothing unfinished.
