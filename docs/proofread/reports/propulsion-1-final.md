# Finishing pass: batch propulsion-1

Files: content/03-propulsion/01-thrust.md … 06-compressible-flow.md, glossary-prop-1.yaml, glossary-prop-2.yaml, and the drawings `figures/{thrust,rocket-equation,specific-impulse,delta-v-budgets,staging,compressible-flow}-*.svg`. Written as I go, one section per lesson; a lesson with no section here is not finished.

"False" below means: a printed line does not hold for the numbers printed in it. Beside `tools/arith.ts` I re-did every numeric solution with a small "pocket calculator" script (every step computed from the numbers as printed, over all variants or 20,000 sampled ones), because the scanner skips a line whose left side is in symbols ("D = √(4A/π) = 0.801").

## thrust (finished)

**Consistency findings applied (1).** Saturn V first-stage thrust "about 35 MN" → "about 34 MN" (engines 10, vehicles 11, saturn-apollo 2). The other finding that names this lesson (N11, the label "ṁ·v" in `src/widgets/propulsion/thrust-terms.tsx`) is in a file that is not mine; its owner has corrected it since.

**Last pass's edits.** Eight changed passages read in place. Right as they stand: "has gotten us", the caption's "except the exit plane", "(the exhaust fills it all the way to the exit plane)", "take up several lessons later in this part of the course", "2.8 metric tons". Repaired: the three arithmetic edits, below. No problem was moved in this lesson.

**Printed arithmetic (4 problems, 3 prose lines).**
- `throttled-at-sea-level`: printed "768.00 + (72 − 101.3) × 1.1 = 735.770" and "735.770/947.57 = 77.6 %"; now "768 + (72 − 101.3) × 1.1 ≈ 735.8" and "735.8/947.6 ≈ 77.6 %" (RULINGS). False before 0, after 0 of 20,000.
- `thrust-equation`: the pressure thrust could print "48.00 kN"; now four figures with no trailing zeros ("48", "40.95"). False before 0, after 0 of 20,000.
- `burn-duration`: the mass flow was printed to six figures ("1448.28 kg/s", over the limit of five) and 161 of 11,786 variants were still false in the last digit. Now "4200 × 1000/2900 = 1448 kg/s" and "330 × 1000/1448 ≈ 228 s". After: 0.
- `exit-diameter-from-ratings`: the diameter worked out from the printed area missed the printed diameter in 82 of 643 variants (√(4 × 0.503/π) = 0.800, printed 0.801). "=" → "≈". After: 0.
- Prose: "70,000 × 0.68 ≈ 48 kN", "(70,000 − 101,325) × 0.68 ≈ −21 kN" and "549,000 × 9.81 ≈ 5,390 kN" set a product in newtons equal to kilonewtons; each now shows the newtons first.

**Also fixed.**
- `pushes-against`, model answer: "The momentum the exhaust carries away each second … is the thrust" → "is most of the thrust". The next sentence quotes the full equation, with the pressure term.
- Drawings `thrust-control-volume.svg` and `thrust-pressure-split.svg`: British "all round" → "all around".

**Left:** nothing. Check: 0 errors, 0 warnings.

## rocket-equation (finished)

**Consistency findings applied (1).** Exhaust velocity of kerosene and methane engines "3.3 to 3.7 km/s" → "3.0 to 3.7 km/s", and with it "a Δv/v_e between 2 and 3" → "of about 2 to 3" (engines 17; 9.4/3.0 = 3.1).

**Last pass's edits.** All read in place. The six moved problems (`mass-remaining`, `doubling-dv`, `thrust-does-not-matter`, `propellant-for-dv`, `mass-ratio-symbolic`, `half-dv-propellant`) each sit in the section that teaches the last thing they need, and no sentence points to them in the old place. The rewordings of `thrust-does-not-matter` and of the two prompts are right. Repaired: the arithmetic edits, below.

**Printed arithmetic (3 problems).**
- `dv-from-masses`: the prompt could print "22.500 t"; now four figures, "22.5 t" and "55.38 t", and "180/22.5 ≈ 8" in the solution (RULINGS). False before 0, after 0 of 4,641 by the scanner. (My own check reads a printed "8.5" as 8.500 and then flags 294 variants, for example 100/11.76 = 8.5034; as printed, "≈ 8.5" holds.)
- `propellant-for-dv`: the mass ratio was printed to six figures and 13 of 9,367 variants were still false. Now "e^(4500/4400) = 2.7808", "2.7808 × 30 ≈ 83.42 t", "83.42 − 30 = 53.42 t"; the last line is taken from the mass shown (new display-only value `mp_shown`), so it is always true. After: 0. Where the starting mass passes 100 t (1,107 variants) that line gives the propellant to 0.1 t, "100.1 − 24 = 76.1 t", one figure fewer than the exact answer, 76.15 t.
- `half-dv-propellant`: "m = 0.5000 m₀" for a mass ratio of 4 lost its zeros, and "= 0.739 ≈ 73.9 %" had its signs the wrong way round: now "≈ 0.739 = 73.9 %". After: 0 of 9.

**Also fixed.**
- Tsiolkovsky's 1903 paper: "Nothing had yet been built that it could be applied to." Not so: powder rockets had been flown for centuries, and the equation applies to them. (A web search, of which I read only the summary and not the pages, says William Moore of Woolwich worked on the motion of Congreve's rockets from 1810; its sources disagree on whether he reached this equation or only came close, so the lesson does not mention him.) Now "The only rockets anyone had flown by then burned powder, and none of them had come anywhere near space."
- Alt text and title of `rocket-equation-before-after.svg` printed raw subscripts ("mass m minus dm_e", "backward at v_e"). Now "the rocket, lighter by that mass" and "backward at the exhaust velocity".

**Left:** nothing. Check: 0 errors, 0 warnings.

## specific-impulse (finished)

**Consistency findings applied (8).**
- Hydrazine 220–235 s → 200–235 s in the text, the table and the recap, which said "≈ 230" (engines 3).
- `isp-solid-motor`: `isp0` range [230, 285] → [230, 270], because the stand is at sea level and the lesson's own table stops at 270 there (engines 7). This is a change to `params`, made because the finding requires it.
- Kerolox at sea level 280–310 → 260–310 s, so that the F-1 fits (engines 16).
- Methane with oxygen "a little less" dense than water → "about a sixth less" (engines 20).
- F = 2P/v_e → F = 2P_jet/v_e, in the recap and in the rubric of `why-not-ion` (engines N3).
- Storables' bulk density ≈ 1,200 → ≈ 1,160 kg/m³ (thermal D2).
- Methane in `tank-volume` 423 → 422 kg/m³ (thermal D4). This is a change to `cases`, made because the ruling requires it. What depends on it stays: bulk density 833 ("≈ 830" in the table), 120 m³ in the drawing.
- At the first 𝓜 in the book, a clause: "(it was $M$ in the thermodynamics lessons, but in this part $M$ will be the Mach number)" (notation-across, N-molar, optional). The report's wording said the book keeps $M$ for the Mach number, which is not so: Structures uses it for the bending moment and Orbits for the mean anomaly.

**Last pass's edits.** All read in place; right as they stand, including the RL10's two values, the 0.305 MJ/kg and the clearer rubric of `why-not-ion`. `fixed-volume`, moved from below the recap into "The volume of propellant", sits where the last thing it needs is taught.

**Printed arithmetic (5 problems, 4 prose lines).**
- `compare-engines`: printed "e^(6500/3187) = 7.686", "5 × (2.913 − 1) = 9.563" and "108.3 − 61.87 = 46.5"; false in 6,176, 4,142 and 1,191 of 15,000 sampled variants. Now "e^(3250/(305 × 9.80665)) = 2.9641", "27 × (2.9641 − 1) ≈ 53.03 t", "53.03 − 30.84 ≈ 22.2 t". After: 0 of 43,758.
- `tank-volume`: printed "20 t × 2.4/3.4 = 14,120 kg" and "30 t/29.45 m³ = 1019 kg/m³" (metric tons set equal to kilograms in all 117 variants), and 28 and 26 variants had a false volume. Now "280,000 × 3.6/(1 + 3.6) ≈ 219,130 kg", the two volumes and their sum written out, and the check in words. After: 0 of 117. New display-only value `mpk`.
- `fixed-volume`: printed "× 9.807" where the code uses 9.80665; false in 957 and 887 of 3,757. Now 9.80665, both Δv to the meter per second (display-only `dvk_whole`, `dvh_whole`) and "wins by about 1480 m/s". After: 0.
- `isp-second-worth`: printed "6 × 9.80665 × 1.065 = 62.6" (it is 62.66); 43 of 1,111. Now "6 × 9.80665 × ln(2.9)". After: 0.
- `energy-ceiling`: the last "=" → "≈" (3 of 131 by my own check; the scanner had none). After: 0.
- Prose: "242,000 J/0.018 kg ≈ 13.4 MJ/kg", "1,040 × 293 ≈ 0.305 MJ/kg" and "½ × 914,000 × 3,050 ≈ 1.4 GW" now give the base unit first; "e^(6,000/4,413) = 3.90" → "≈ 3.90" (it is 3.895).

**Also fixed.**
- "On every Shuttle flight the RS-25s burned for about eight and a half minutes": not on Challenger's last flight, which lasted 73 s. Now "On a Shuttle launch".
- The author's `notes` now give the ranges of the lesson's own table.

**Left:** nothing. Check: 0 errors, 0 warnings.

## delta-v-budgets (finished)

**Consistency findings applied (3).**
- What rotation saves a launch to the Space Station from Florida: 0.29 → 0.28 km/s in the table, the sentence under it, the author's notes, the title and label of `delta-v-budgets-map.svg`, and that drawing's alt text in the lesson, which the findings did not list (vehicles 28, spacecraft 2). The total still comes to 9.39 ≈ 9.4.
- "The real stage burns for about 160 s" → "shuts down about two and a half minutes after liftoff" (vehicles 17, falcon9-ascent 5). The example's 154 s agrees with it.
- Hint of `leo-budget`: "$r = R_\oplus + z$" → "$r = R_\oplus + h$ in meters, $h$ the altitude" (N7).
- No change needed: 409 m/s at the Cape, `rotation-gain` with Baikonur, "about 400 t" at Max-Q, 9.4 km/s for a Station-like orbit.

**Last pass's edits.** All read in place; right as they stand: the total range 8.5–9.8, Baikonur at 45.9°, the recap's burn time without an undefined $R$, `vertical-burn` computed with the 9.81 its prompt states. The two moved problems sit where they belong: `hover-time` in "Gravity loss", `why-not-high-twr` in "Thrust and the burn time".

**Printed arithmetic (3 problems, 2 prose lines).**
- `vertical-burn`: printed "3764 − 588.6 = 3176" (it is 3175.4); false in 2,656 of 10,793 variants. Now everything to the meter per second: "270 × 9.80665 × ln(3.1) = 2996", "9.81 × 60 ≈ 589", "2996 − 589 ≈ 2407" (display-only `ideal_whole`, `loss_whole`, `net_whole`). After: 0 of 11,452.
- `map-to-propellant`: printed "365 × 9.807 = 3579", "e^(4200/3236) = 3.661" and "1 − 1/2.436 = 59.0 %"; false in 12, 24 and 5 of 124. Now "e^(3950/(320 × 9.80665)) = 3.521" and "≈ 71.6 %". After: 0.
- `hover-time`: "× 9.807" → "× 9.80665"; false in 1 of 21. After: 0.
- `leo-budget` is flagged by the scanner only because it converts m/s to km/s with the units written out; it is right.
- Prose: the drag at Max-Q now reads "≈ 160,000 N = 160 kN", and the equator's speed "= 0.465 km/s = 465 m/s".

**Also fixed.** British "round" → "around" in seven places (the equator, the site's circle, the hint and solution of `rotation-gain`, "go around an orbit", "turned around to give the mass ratio"); "(max-q)" → "(Max-Q)" in a rubric.

**Left.** `hover-time` can ask about "an extra 0 kg of instruments" (one variant in seven), because `extra` starts at 0. Starting it at 50 would read better, but it changes `params`, which I may not do for that reason. Check: 0 errors, 0 warnings.

## staging (finished)

**Consistency findings applied (1).** `one-versus-two`: π₁ and π₂ meant the whole one-stage and two-stage vehicles, while the section had just defined them as the stages' own fractions. Now π_one and π_two (notation-within N7). In `equal-stages` the overall fraction is now written π_total, as in the lesson's formula. No change needed: "landing legs included", the 10.3 km/s and the 2,900 m/s average (the replacements are in other lessons).

**Last pass's edits.** All read in place; right as they stand ("Nearly every launch vehicle", the clearer rubric and answer of `who-gets-more`). `one-versus-two`, moved from below the recap into "Dividing the work", sits after the equal split it needs.

**Printed arithmetic (5 problems, 1 prose line).**
- `ssto-limit`: printed "300 × 9.807 × ln(1/0.04) = 9.47 km/s" (it is 9,470 m/s) in all 527 variants, and 14 were also off in the last figure. Now "= 6710 m/s, or about 6.71 km/s". After: 0.
- `two-stage-dv`: "× 9.807" gave a false last figure in 3,014 (stage 2) and 1,941 (stage 1) of 15,000 sampled variants. Now 9.80665, no trailing zeros ("75.90 t" → "75.9 t"), and stage 1's burnout mass is shown as a sum. After: 0 by the scanner. In my own check the closing total misses by a rounding tie in 55 of 60,000 variants; left, as the rulings allow.
- `equal-stages`: printed "365 × 9.807 = 3579", "e^(−8000/(2 × 3187)) = 0.2851", "(0.2795 − 0.08)/(1 − 0.08) = 0.2169" and "0.2144² = 4.59 %"; false in 858, 2,189, 2,162 and 727 of 7,722. Now "e^(−9750/(2 × 385 × 9.80665)) = 0.27494", "≈ 0.2204", "≈ 4.86 %". After: 0.
- `one-versus-two`: false in 136 (the ratio), 108 and 96 of 831. Now exact exponents, four figures and "≈" for the ratio. After: 0.
- `parallel-ve`: printed "(2200 + 4900) × 1000/(567.9 + 1886) = 2894" (it is 2893.4) and a mass flow made with 9.807; false in 3,009 and 2,484 of 14,390. Now "565.14 kg/s", "4333.8 kg/s" and "≈ 2899 m/s". After: 0.
- Prose: "340 × 9.807 × ln 12.5 = … ≈ 8.4 km/s" now says 8,400 m/s first.

**Also fixed.**
- **A wrong claim about single-stage vehicles.** "A stage that comes out a few percent heavier than planned has eaten the whole payload." With the sentence's own numbers (ε = 0.05, 350 s, 9.4 km/s) the payload is 1.5% of the liftoff mass and the structure 4.9%, so the structure has to grow by 31%, not a few percent. Now: "Designers allow for 20 to 30% growth in a new design, and a structure that comes out about 30% heavier than planned has eaten the whole payload." The 20 to 30% is the figure systems-engineering and its glossary already give for a new design. The glossary entry for single stage to orbit made the same claim ("any growth in structural mass during development removes it") and is corrected with it. (A search summary quotes a 1995 National Research Council review of single-stage vehicles at 20 to 25%; the page itself would not open, so I did not use it.)
- "The Atlas V and Ariane 5 have solid boosters too" → "The Atlas V and Ariane 6": the Ariane 5 last flew in 2023.
- The drawing's alt text and title say "563 metric tons" at the first mass.

**Left:** nothing. Check: 0 errors, 0 warnings.

## compressible-flow (finished)

**Consistency findings applied (0).** The findings that name this lesson quote it as the correct one (28.96 g/mol for air, and the note that switches molar mass from $M$ to 𝓜).

**Last pass's edits.** All read in place; right as they stand: the units of $R_u$ in the note, 216.65 K printed in full, "≈ 146.5", the rubric of `why-bernoulli-fails` that says which question each line is for. The two moved problems sit where they belong: `maximum-exhaust-speed` in "Stagnation conditions", `why-bernoulli-fails` in "Pressure and density along the flow". No sentence points to them in the old place.

**Printed arithmetic (2 problems, 1 table entry).**
- `chamber-pressure-for-mach`: printed "1.781^(1.25/(1.25 − 1)) = 17.93" (it is 17.92), false in 349 of 1,033 variants, and "25 kPa × 18.41 = 4.603 bar", kilopascals set equal to bar in all 1,033. The power now starts from the exact given numbers, with a sentence saying why ("a power this big magnifies any rounding"), and the last line reads "75 × 56.404 ≈ 4230 kPa ≈ 42.3 bar" (display-only `pc_kpa`). After: 0. The scanner still lists the kPa-to-bar step, which is a true conversion.
- `maximum-exhaust-speed`: printed "1.2 × 377.9/(1.2 − 1) = 2268" and "√(2 × 3837 × 3300) = 5033"; false in 2 and 3 of the 4 variants. Now five figures for $R$ and $c_p$. After: 0.
- Table of sound speeds: helium 1,019 → 1,020 m/s, which is what the row's own numbers give (√(1.67 × 8,314.5/4.00 × 300) = 1,020.5).

**Also checked.** Every number in the text, the ratio table and the worked example, and the bar heights and Mach cone of the two drawings, recomputed by hand; all right.

**Left:** nothing. Check: 0 errors, 0 warnings.

## glossary-prop-1 (finished)

**Consistency findings applied (4).**
- `specific-impulse`: "ion engines 1,500–4,000 s" → "electric thrusters (Hall and ion) 1,500–4,000 s" (engines 2).
- `burn-time`: "about 160 s" → "about two and a half minutes" (the same finding as in delta-v-budgets).
- `structural-coefficient`: Falcon 9's second stage "about 0.04" → "about 0.036", and `structural-mass-fraction` added to `see:` (falcon9-ascent).
- `bulk-density`: "1/ρ_fuel" → "1/ρ_f"; the oxidizer's subscript now matches `mixture-ratio` too (engines N9).

**Last pass's edits.** All right as they stand (solids 265–295 s twice, "in seconds" for density impulse).

**Also fixed.** `single-stage-to-orbit`: the claim described under staging. Now "it is lost if the structure comes out about 30% heavier than planned, which is within the growth designers allow for in a new design".

**Also checked.** Every number that can be worked out was recomputed: Γ, the critical pressure ratios, A/A_t at Mach 3, 4 and 5, the vacuum thrust coefficients at ε = 16 and 165, bulk densities, payload fractions. All right. Typical ranges (chamber pressures, losses, legs of the Δv map) were read for sense against the lessons, not looked up. **Left:** nothing.

## glossary-prop-2 (finished)

**Consistency findings applied (1).** `adiabatic-flame-temperature`: dissociation limits the flame "to roughly 3,500 to 3,800 K" → "to roughly 3,800 K at most" (engines 8).

**Last pass's edits.** All right as they stand, including the two preburners of a full-flow engine, 𝓜 for molar mass and 310 to 330 s for storables. Every number that can be worked out was recomputed (stoichiometric ratios, pump heads, radiating-wall temperatures); all right. Typical ranges were read for sense, not looked up. **Left:** nothing.

`bun run check --part propulsion`: 0 errors, 0 warnings.

## Files that are not mine

Nothing is left to change. Two findings had a half in someone else's file, and both owners have made the change since:
- `content/05-structures/glossary-struct-2.yaml`, `structural-mass-fraction`: its `see:` now lists `structural-coefficient`.
- `src/widgets/propulsion/thrust-terms.tsx`: the label now reads "ṁ·vₑₓᵢₜ". 
The text around `thrust-terms`, `rocket-equation` and `staging-payload` still fits the figures as they are now in the working tree.

## Needs a decision

- `hover-time` (delta-v-budgets): one variant in seven asks about "an extra 0 kg of instruments". The fix is `extra: {range: [0, 300], step: 50}` → `{range: [50, 300], step: 50}`, a change to `params`.

## Totals

Six lessons and two glossaries finished; none left. 18 consistency findings applied (the burn time in two files), 6 edits of the last pass repaired (all arithmetic: three each in thrust and rocket-equation), 22 problems and 11 lines of prose or tables with their arithmetic corrected. No lesson id, problem id, heading, answer, unit, level or tolerance changed. `params` or `cases` changed in two problems, both because a finding required it: `isp-solid-motor` and `tank-volume`. Drawings were checked as files (they parse, and their numbers agree with the text) but not looked at in a browser, which this pass does not allow. A visible label changed in three: `delta-v-budgets-map` ("−0.29" → "−0.28", same length), `thrust-control-volume` and `thrust-pressure-split` ("all round" → "all around", one letter longer).
