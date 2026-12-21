# Finishing pass: batch `capstone` (21 December 2026)

Seven lessons of `content/14-capstone`, two glossaries, fifteen drawings. All seven lessons are finished; none is left. One section per lesson, in course order, written as each lesson was finished. "Before" and "after" counts are variants of a problem with a false printed line, as `docs/proofread/tools/arith.ts --approx` counts them, plus what I found by reading.

## falcon9-case-study

**Consistency findings applied**
- falcon9-ascent 1 / vehicles 4 (`forward-recovery-cost` disagrees with the text by 2.53 t against 2.3 t): the prompt now says "keep stage 1 at its expendable masses" and that this comes out a little above the workbook's figure, and why. The solution says the same, and compares with "the 0.13 t of booster recovery, which is an average over a reserve of about 40 t" (I used 0.13 t, not "1/7 to 1/8", because the booster-recovery rule is being changed to "1/6 to 1/8"). Tolerance left at 4%: the prompt now fixes the method, so the shortcut of 0.85 t per 100 m/s (6 to 10% low) is still refused.
- falcon9-ascent 3 / vehicles 21 (0.13 t per metric ton at staging): recap now "about 0.13 to 0.16 t, less per metric ton the more is kept"; the sentence comparing it with a metric ton in orbit now "only 0.13 to 0.16 t"; author note the same. Recomputed with the workbook's equations: 0.159 t for the first metric ton, 0.147 at 15.6 t, 0.137 at 30 t, 0.130 at 41 t.
- falcon9-ascent 5 (burn time), other-launchers D1, D4, D5, shuttle 78 t: this lesson already has the ruling's values; nothing to change.

**Last pass's edits**: all three stand ("third significant figure", the typeset $I_{sp}$, the `forward-recovery-cost` sentence, which I extended).

**Arithmetic**
- `stage2-dv`: "3,413 × ln(11.24) = 8257" (6 of 41 false) → the logarithm to five figures and ≈ (0).
- `stage1-dv`: "2864 × ln(558.1/147.1) = 3818" (125 of 319 false) → $v_e$ to five figures and ≈ (0).
- `burn-time`: the thousands were glued on by hand ("3200 000"), which also hid the line from the scanner → `3,200,000` from a display value; ≈ on both lines (0).
- `meco-interstage-load`: "117 t × 57.7 m/s² = 6.75 MN" (39 of 39: tonnes times m/s² is kN) → "116.5 t × 57.89 m/s² ≈ 6740 kN = 6.74 MN" (0; the scanner still lists the kN → MN step, which is right).
- `forward-recovery-cost`: "e^((5501 + 179)/3413) = 5.281" and "2,942 ln(1 + 10.0/159.9) = 179" (7 of 9 false) → reserve to four figures, R to three, ≈ (0).
- Worked example: "3,413 × 1.612 = 5,500" is 5,502 and "2,942 × 1.273 = 3,744" is 3,745 → 1.6117 with ≈, and 1.2727.
- Burn-time table: 7,607,000/2,766 is 2,750, not 2,751; 107,500/287 is 375, not 374, so the flow is now 287.4.
- Interstage load in the text: "134.3 t × 51.4 m/s² ≈ 6.9 MN" → "≈ 6,900 kN = 6.9 MN".

**Other**: four prompts read "a 18.5 t payload" or "a 11 t payload" for some draws → "a payload of 18.5 t". A rubric's "T/W ≈ 0.74" → "thrust-to-weight ≈ 0.74", as its solution writes it.

**Left**: nothing.

## starship-architecture

**Consistency findings applied**
- saturn-apollo (2,970 t): the `liftoff-tw` case still had 2,950 t; now 2,970 (the one `cases` value a ruling changes). Table and recap already had 2,970, 1.16 and 1.6 m/s².
- constants-materials 3 / starship 7 (liquid methane): 423 → 422 kg/m³, so 2.36 → 2.37 liters; 5.52 liters and about 830 kg/m³ stand.
- starship 6 (the scaling model's 130 t against the baseline's 115 t): the sentence now says "where the full-size ship in the same model delivers 130 t" and adds "(The baseline in the next section takes 15 t more of its own mass to orbit than this model does, and comes to 115 t.)". I didn't use the report's wording, "115 t once its landing propellant is aboard", because the model's reuse kit already counts landing propellant (the problem's prompt says so); the true difference is 135 t against 120 t.
- vehicles, "unsettled" (Falcon 9 row 571 t, T/W 1.36 against 549 t and 1.41): the cell now reads "≈ 571 with payload".
- falcon9-ascent 3: "On Falcon 9 a metric ton kept aboard at staging cost about 0.13 t" → "0.13 to 0.16 t", as the case study now says. The 0.13 t in `booster-return-reserve` is Starship's own figure (0.132 in the baseline) and stays.
- Ruling: "max-q" → "Max-Q" (link text).

**Last pass's edits**: all stand. `ship-payload-for-dv` fits the end of "What reuse costs the upper stage": its formula and the landing-propellant idea are both taught there.

**Arithmetic**
- `ship-dv`: "360 × 9.807 × ln(1300/100) = 9055" (9,055.6; 888 of 3,920 false) → ≈ (0).
- `ship-payload-for-dv`: "365 × 9.807 = 3579" and "e^(6000/3579) = 5.345" (5.3465) false in 117 of 117 → "≈ 3579" and "e^(6000/(365 × 9.807)) ≈ 5.345"; last line ≈ (0).
- `reuse-scale`: "31.25 − 7.50 − 15.0 = 8.79" (1 of 4) → "31.25 − 7.50 − 14.96 ≈ 8.79" (0).
- `booster-return-reserve` (1 of 144) and `liftoff-tw` ("5050 × 9.807 = 49,520", 3 of 27) → ≈ (0).
- Worked split: "365 × 9.807 × ln 5.80 = 3,579 × 1.758" → ≈. Derivation: "100/12.9 = 7.7" (7.75) → ≈.

**Other**: "a 80 t payload" → "a payload of 80 t" in `ship-dv`.

**Left**: 33 × 2,300 kN is 75,900 kN and the text rounds it to "about 75,000" in eight places of the course, as AUTHORING §9 does; within its "about", so not changed.

## starship-flight

**Consistency findings applied**
- starship 1 (nose-first β): "about 5,900" (a 150 t ship) → "about 5,500", this lesson's own 140 t ship and the ruling's figure. That also makes "would fall at over 300 m/s" false at sea level (297 m/s), so it now says "at about 300 m/s". The "twentyfold" and "four and a half times" stand (19.6 and 4.4).
- starship 4 (30° and 35° at staging in one lesson): the boostback now takes "the 30° of the coast estimate above", 1.5 cos 30° ≈ 1.3 km/s. The 1.5 km/s in all, 2 km/s and 220 t are unchanged.
- starship notation 1 ($e$ for the sideways error beside $e$ for natural logarithms): the error is now $\Delta x$ in the text, the derivation and the `catch-divert` solution, as in the landing-guidance lesson.
- starship notation 8 (no version stated): "a stack of about 5,000 t (the first version's figure; the third is heavier)".
- Ruling: "max-q" → "Max-Q" (table, twice).
- starship 7 (catch precision): this lesson's "about a meter" is the one kept.

**Last pass's edits**: all stand (rubric quotes, 86 m/s at 5 km, "four and a half times").

**Arithmetic**
- `coast-loss-payload` (1 of 54) → ≈ (0).
- `catch-divert`: "arctan(0.167/9.81) = 0.973°" (13 of 63 false) → 0.1667 and ≈ (0).
- `bellyflop-terminal`: "√(2 × 290 × 9.81/1.225) = 68.1" (68.15; 784 of 2,268) → β to four figures and ≈ (0).
- `flip-time`: "2√((π/2)/0.124) = 7.13" (728 of 3,430) → α to four figures and ≈ (0); I and the moment to four figures too, so the quotient can be followed.
- `ignition-altitude`: "65²/(2 × 10.9) = 193" and "228 + 224 = 451" (632 of 1,800) → "65²/(2 × 10.92) ≈ 193" and "227.5 + 193 ≈ 421" style (0).
- Glued thousands ("140 000", "2760 000") in `bellyflop-terminal` and `flip-time` now print as 140,000 and 2,760,000.
- Example: "0.5 × 1.1 × 75² × 450 ≈ 1.4 MN" → "≈ 1.4 × 10⁶ N = 1.4 MN".

**Other**
- `ignition-altitude` ended "the whole maneuver is over in about ten seconds"; over its variants it takes 6 to 20 s, so the solution now prints the variant's own duration.
- `catch-hover-tw`, second prompt: engines "are holding up" a booster at a ratio that can come out as 0.94 → "are firing under".
- "coasts most of the way around the world": from Texas to the sea west of Australia is about 200° of longitude → "more than halfway around the world".
- The flip drawing's alt text and title printed "l_cg" and "M_c equals F l_cg sin delta" → written out in words.
- Flown facts checked on the web, 21 December 2026: first flight to orbit September 2026; first ship catch 14 November 2026 after about 22.5 h in orbit, booster lost (spaceq.ca/starship-flight-15-ship-catch-booster-lost). Nothing newer changes the text.

**Left**: Raptor's lowest throttle isn't published; the solution of `catch-hover-tw` says so.

## orbital-refilling

**Consistency findings applied**
- starship 3 (15 t left on reaching orbit in the architecture lesson, 50 t here): the unrefilled ship now has 30 t, with the reason in the sentence (15 t of landing propellant plus the 15 t saved by carrying 100 t instead of 115 t). So m₀ = 250 t, Δv = 458 m/s, and refilling multiplies what the ship can do "by about fifteen" (14.6), not nine. "About nine" appeared nowhere else.
- starship 5 (9.4 and 9.5 km/s): "less than the 9.5 km/s that lesson budgeted for reaching orbit"; and at first mention "9.4 km/s or so of climb (the architecture lesson allowed 9.5, with margin)".
- starship 8 (propellant by version): the table row now reads "Propellant a ship holds, depending on the version | 1,200 to 1,600 t" (the architecture lesson gives the third version 1,600 t).
- constants-materials 3 and engines 24: `settling-thrust`, liquid methane 423 → 422 kg/m³ and σ 0.014 → 0.013 N/m (a `cases` change that both reports ask for; NIST gives 0.0129 at the boiling point). The most that thrust can come to is now 1,390 N, so "about 150 kg" → "about 140 kg" in the solution and the author note.
- starship notation 2, 4, 5: `campaign-reliability` writes $p^N$, as the text does, not $P$; `settling-thrust` writes the tank radius $L$, as the text does, not $R$; `boiloff-ceiling` says its `T` is "the lesson's $T_c$".

**Last pass's edits**: the change from 370 s to 365 s is carried through everywhere; the `require` in `tankers-no-losses` works; all stand.

**Arithmetic**
- `refilled-ship-dv`: "3579 ln(1100/100) = 8.58 km/s" had no unit step (6,160 of 6,160 flagged, 695 also off in the last figure) → "≈ 8580 m/s = 8.58 km/s"; "365 × 9.807 = 3579" → ≈.
- `tankers-no-losses`: "e^(4000/3579) = 3.057" and "190 × (2.659 − 1) = 315.1" (675 of 675) → "e^(4000/(365 × 9.807)) ≈ 3.057", and the propellant to the nearest metric ton with ≈ (0).
- `tankers-with-boiloff` (109 of 2,016) → ≈ (0). `settling-thrust`: "1100 × 10³ × 1.82 × 10⁻⁵ = 20.1" (77 of 324) → 1.824 and ≈ (0).
- `transfer-time`: "1141 × 0.00785 × 7.25 = 65.0" (1,133 of 2,288) → five-figure factors and ≈, and the time follows from the flow shown (0).
- Example: "365 × 9.807 = 3,579" and "3,579 ln(1,420/220) = 3,579 × 1.865" → ≈.

**Other**: "round" → "around" four times.
- Checked on the web, 21 December 2026: no ship-to-ship transfer has flown; the demonstration is listed for early 2027 at the soonest (en.wikipedia.org/wiki/Starship_Propellant_Transfer_Demonstration), so the dated warning stands.

**Left**: nothing.

## mars-mission

**Consistency findings applied**
- The findings for this lesson only follow from the refilling lesson's 365 s: "about 6.7 km/s" was already right. The rulings' values (mean radius 3,390 km, H₂O 18.015, about 590 W/m² at Mars) were already in the text, the problems and the drawings.

**Last pass's edits**: all stand. `isru-water` stays in "Power for the plant" (undecided in the editor's report): its water, carbon dioxide and methane are set out in the section before, and its closing remark leads into the plant's cost.

**Arithmetic**
- `return-propellant`: "e^(5.6/3.530) = 4.885" (4.886) and "130 × (5.026 − 1) = 523.3" (330 of 330 false) → "e^(5600/(360 × 9.807)) ≈ 4.885" and the propellant to the nearest metric ton with ≈ (0).
- `ballistic-surface-speed`: "5.5 × e^(−4.75) = 0.0475" (956 of 5,120) → exponent to four figures and ≈ (0).
- `isru-power`: "500 t/4.6 = 108,700 kg", "1.08 × 10⁷ × 1.143 × 10⁶/0.6 = 2.07 × 10¹³", "1.29 × 10¹³/(400 × 86,400) = 374 kW" (1,100 of 1,100) → the methane in metric tons, the moles from exact numbers to five figures, the energy to four, and "≈ 374,000 W = 374 kW" (0; the scanner still lists the W → kW step, which is right).
- `isru-water`: "113.6 × 36.03/16.04 = 255.3" (26 of 55) → "≈ 255" (0).
- `isru-array-area`: "300 × 10³/31.3 = 9570" (197 of 990) → the per-square-meter figures to four figures and ≈ (0).
- Worked example: "1.55 × 10¹³ J/6.74 × 10⁷ s ≈ 230 kW" → "≈ 2.3 × 10⁵ W = 230 kW".

**Other**
- The table and the recap write "TMI", which was never spelled out: "(TMI)" added where trans-Mars injection first appears.
- "goes round the Sun" and "go round again" → "around".
- The rubric of `long-poles` used "ISRU", which the lesson never spells out → "the propellant plant".
- The transit table was recomputed (TMI 3.57, 3.64, 3.72, 3.94 km/s; arrival and entry speeds): every entry is right. Both drawings agree with the text.

**Left**: nothing.

## capstone-design

**Consistency findings applied**
- earth-orbits-launch D1 (what the 9.4 km/s is for): "for an orbit like the Space Station's, flown north-east from Florida … about 0.3 km/s ([Δv budgets])", then what a polar and a sun-synchronous orbit get, and "add 0.3 to 0.4 km/s back".
- other-launchers (the model answer's 42/58 split lies outside the lesson's 30–40% band): the answer now adds "(That gives stage 1 more than the 34% that makes the liftoff mass smallest, and costs about 2% in liftoff mass.)". Recomputed with the workbook's own model: lightest at 34% (351.8 t); 30% is 0.5% heavier, 40% 1.2%, 42% 2.2% (359.4 t).
- engines N6: $\rho_\text{prop}$ → $\rho_\text{bulk}$, seven places, and the first use now names the bulk density.
- notation-across N2 (ruling): "(staging's $\varepsilon$, not the nozzle's)".
- Ruling: "max-q" → "Max-Q", twice.
- "trim the stage-1 engines back" → "lower the stage-1 engine thrust until the liftoff $F/W$ is 1.3 or a little less" (the workbook has a thrust slider and no trim; with hydrogen at 2 m the flag comes on below an $F/W$ of about 1.4, so the instruction works).

**Last pass's edits**: all stand. The seven moved problems sit in the sections that teach their formulas, and the text points to "this lesson's practice".

**Arithmetic**
- `stage-propellant`: "365 × 9.807 = 3579", "e^(5750/3579) = 4.985" (4.9858), "(4.985 − 1)(30 + 2)/0.861 = 148.2" (148.1); the last line alone was false in 10,581 of 15,000 sampled variants, the second in 10,210, the first in 4,188 → exponent from exact numbers, denominator to four figures, ≈ (0).
- `closure-limit`: "2942 × ln(1 + 1/0.03) = 10.4 km/s" had no unit step (304 of 304) → "300 × 9.807 × ln(1 + 1/0.03) ≈ 10,400 m/s = 10.4 km/s" (the scanner lists the m/s → km/s step, which is right).
- `liftoff-engines` (244 of 1,549, in the fourth figure) and `tvc-authority-number` (108 of 4,131) → ≈ (0).
- Text and worked example: every line holds.

**Other**
- The table's Falcon 9 row gave 549 t and 4.2% for a payload of 22.8 t, and names the case study as its source. The case study shows that 549 t can't include that payload, and gets 571 t with it → "about 571 t | about 4%", as the glossary's payload-fraction entry has it.
- "a 8% margin", "a 8 t payload", "A 800 t vehicle" for some draws → "a margin of 8%", "a payload of 8 t", "A vehicle of 800 t".
- "by going round", "round the loop" (twice) → "around". Two alt texts and drawing titles printed "rho_w", "m_L", "m_p" → written out in words.

**Left**: nothing.

## where-next

**Consistency findings applied**: "max-q" → "Max-Q" (rubric and solution of `course-reflection`). No other finding touches this lesson.

**Last pass's edits**: both stand.

**Arithmetic**: no numeric problems; the motor classes (320 N·s at H, 32 times that at M, 9,920 against 10,240) and both drawings are right.

**Other**
- `next-book`: the sample answer wanted to learn "how real trajectories are found, with Lambert's problem, and how a porkchop plot is built", which the course's own Lambert lesson teaches → the example now starts from what that lesson leaves as an outline (deriving and writing the solver).
- The alt text and title of the thrust-vector drawing printed "mu_c" → written out in words.
- `first-project`: "a club launch with a waiver", a word used nowhere else in the course → "with airspace permission", as the lesson says it.

**Left**: nothing.

## Glossaries

- `starship` (starship 8): "For the first version … ship about 1,200 to 1,500 t of propellant" → "about 1,200 t of propellant (about 1,500 t on the second version, flown in 2025)".
- Read in full, both files: nothing else changed. "About 0.1" for a first stage's dry-mass sensitivity is right: dry mass is also lifted from the pad, which gives 0.115 for Falcon 9, against 0.13 to 0.16 for propellant kept at staging.
- `bun run check --part capstone`: 0 errors, 0 warnings.
