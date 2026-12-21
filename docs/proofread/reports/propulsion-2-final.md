# propulsion-2: the finishing pass

Files: 07-nozzle-flow, 08-nozzle-performance, 09-combustion, 10-engine-cycles, 11-turbopumps-feed, 11b-injection-ignition, glossary-prop-3.yaml, glossary-prop-inj.yaml, and the drawings of those lessons (all under content/03-propulsion/). Variant counts are those of `docs/proofread/tools/arith.ts` ("sampled" where a problem has more than 15,000 variants). "False" means a printed step that doesn't hold for the numbers printed in it; the answers themselves were right throughout unless a line says otherwise.

The scanner doesn't see a step whose numbers are spread over a sentence ("That's 4.61% below …", "Dividing, H/H_s = 2.70"). I listed those in all my problems (20 steps in 16 problems) and recomputed each from the numbers printed before it, over every variant or 20,000 sampled ones. They're marked "sentence step" below.

## nozzle-flow

**Consistency findings applied.** N2 (ε): the sentence of the report now follows "is the main design choice for a nozzle." in "Choosing the exit". The next sentence began "It fixes the exit Mach number"; with the parenthesis in between it now says "The ratio fixes the exit Mach number".

**Last pass's edits checked.** All five stand (the reason put off in the thrust lesson, which does say "we'll see why in the de Laval nozzle"; the sentence that introduces the figure; "with a gas of γ"; the two paragraphs of the `why-the-throat` solution, which read right under either prompt). No problem had moved, and no prose points at one.

**Printed arithmetic.** Five problems fixed; the prose scans clean, and I recomputed the example, the table and the figures quoted for ε = 16 and 165.
- `critical-back-pressure`: "12 × 0.5283 = 6.339" (6.3396) → "12 × 0.52828 = 6.34". False in 153 of 1,196 variants before, 2 after (ties).
- `choked-mass-flow`: "0.649 × (…) = 1241" (1,241.6 from the numbers shown) → "0.6485 × (…) ≈ 1240". The code's Γ is 0.64853. 14,368 of 15,000 sampled → 0.
- `throat-size`: "1600 × 1000/(340 × 9.807) = 479.9" (479.85) → "… × 9.80665) = 479.9"; "479.9 × 1,150/(0.649 × 240 × 10⁵) = 0.0355" (0.03543) → "… 0.6485 … ≈ 0.0355", and the diameter now shows its own step, "√(4 × 0.03543/π) ≈ 0.212 m, or 21.2 cm" (sentence step: from the area as printed it was more than one unit out in 152 of 19,500; now 0). The prompt's "(Γ = 0.649)" became "(Γ = 0.6485)", because with 0.649 the area line was still more than one unit out in 3% of variants. 2,776 and 5,115 of 15,000 sampled → 0.
- `area-ratio-for-mach`: "1.114^5.500/1.5 = 1.205" (1.207) → "1.1136^5.5/1.5 ≈ 1.20". 63 of 108 → 0. The exponent no longer prints trailing zeros ("4.500", "3.000").
- `chamber-pressure-and-exit`: "40% × 128 = 51.0" (51.2) and "60 × 100/100.4 = 59.7" (59.76) → the pressure ratio to five figures, the full-throttle pressure to four, both lines with ≈. 897 and 99 of 3,300 → 0.
- Left flagged by the scanner, a false alarm: hint 2 of `choked-mass-flow`, "1 bar = 10⁵ Pa".

**Left:** nothing.

## nozzle-performance

**Consistency findings applied.** Engines 23: the methalox case of `ideal-exhaust-velocity` was 3,550 K and 20 g/mol; it's now 3,650 K and 22 g/mol, as the report gives (Raptor's gas in combustion is 3,678 K and 22.4). This changes a `cases` row, as the ruling requires. Engines 1 names the line about 40% throttle only as evidence; no change needed.

**Last pass's edits checked.** All stand but one, repaired: the `diagnose-plume` solution said "On the second stage there's no ambient pressure at all"; at staging there is still a trace of air, so "there's next to no ambient pressure, so the nozzle is never overexpanded". The solution and rubric read right under both prompts.

**A formula that broke on the page.** `ideal-exhaust-velocity` printed the pressure ratio bare under a power. Whenever the ratio is below 0.001 (225 of 1,500 variants, 15%) it came out as `1 - 8.33 \times 10^{-4}^{1/6}`, a double superscript, which KaTeX refuses, so the learner saw red LaTeX source. It's now in brackets. `bun run check` can't see this, because it compiles the template and not the variants; I wrote a scan that compiles the variants (results for the whole course at the end of this report).

**Printed arithmetic.** Five problems and one worked example fixed.
- `cf-at-altitude` (sentence step): "C_F = 1.726 … That's 4.61% below the vacuum value" of 1.81 (4.64%), more than one unit out in 10,385 of 20,000 sampled variants → "That's about 4.6%". 0.
- `ideal-exhaust-velocity`: "1 − 0.00167^(1/6) = 0.6557" (0.65556) → "1 − (0.001667)^(1/6) ≈ 0.6557"; the last line now has ≈. 633 and 170 of 1,500 variants → 0.
- `cstar-test-stand`: "100 × 10⁵ × 0.08042/410 = 1962" (1,961.5) → the area to five figures and ≈. 1,958 of 15,000 sampled → 0.
- `isp-from-cstar`: "1500 × 1.54/9.807 = 235.6" (235.55) → 9.80665. 652 of 5,551 → 0.
- `max-sea-level-expansion`: "0.3 × 101.3 = 30.40" (30.39), "100 × 100/30.40 = 329.0" (328.95), and the three steps after them → 101.325 as in the prompt, the ratio worked from the given numbers, one more figure on the ratio, its sixth root and the bracket, ≈ on the last three. 50, 20, 15, 15 and 7 of 75 → 0.
- Worked example "Merlin and Merlin Vacuum": two of its lines didn't hold and said so ("1,770 × 1.98/9.807 ≈ 359 s (these rounded figures give 357, and one more digit of each gives 359)"). It now carries the extra digit from the start: 1,773 × 1.797, × 1.630 and × 1.983, and the two apologies are gone.
- Left flagged, false alarms: "1 bar = 100 kPa", "1 bar = 10⁵ Pa".

**Also fixed.** `figures/nozzle-performance-bells.svg` gave the ideal vacuum I_sp at ε = 165 as 358 s; the lesson says 359 s, and the model gives 358.6. Now 359 s.

**Left:** nothing.

## combustion

**Consistency findings applied (5).**
- Engines 8: "it holds the flame of every chemical rocket to around 3,500 to 3,800 K" → "below about 3,800 K".
- Engines 14: "that's the main reason Starship was designed around it" → "that's one of the main reasons".
- Engines 22: the kerosene case of `rich-gain` said O/F 3.41 beside the table's 3.42. Now 3.42, with the model's values there: 3,812 K and 26.04 g/mol. (The report left them as they were at 3.41, and the figures' editor suggests 3,811 and 26.03. I evaluated `chamberGas` in `_propb-chem.ts` at 3.42: 3,811.52 K and 26.035 g/mol, which round to 3,812 and 26.04.) The answer moves from 5.38% to 5.40%. A change to a `cases` row, as the ruling requires.
- Thermal D2: NTO/MMH bulk density ≈ 1,150 → ≈ 1,160.
- Thermal D4: liquid methane 423 → 422, in the table of tank ratios, the worked example and `tank-volume` (its `cases` row). The example's fuel volume goes from 513 to 514 m³, which is what the drawing already said. The 0.75, 833, "about 1,200 m³", 43% and the tank lengths in the drawing are unchanged (recomputed).

**Last pass's edits checked.** All stand. `flow-split` now closes "Balancing the reaction", which derives the split it asks for, and nothing points to it in its old place.

**Printed arithmetic.** Three problems fixed.
- `tank-volume`: "50 t/(1+3.6) = 10,870 kg" in all 108 variants, and "13,040/423 = 30.84" (30.83) in 31, "46,960/1141 = 41.15" (41.16) in 26. Now the load is in kilograms, the two masses are printed to the kilogram, so that they add up to it, and the volumes have ≈: "50,000/(1+3.6) = 10,870 kg", "10,870/422 ≈ 25.76". The total has three figures; with four it wasn't the sum of the two volumes shown in 17 of 108 (sentence step). 0 false.
- `fixed-volume-dv`: "453 × 9.807 × ln((4 + 10.86)/4) = 5829.1" (5,830.3) in 204 of 221 variants, and the line above it in 186. Now the bulk densities and masses have five figures and the results four, with ≈: "453 × 9.807 × ln((4 + 10.857)/4) ≈ 5829". 0 false.
- `rich-gain`: "√(162.7/146.6) = 1.054" (1.053) in the kerosene case; the correction to 3.42 mends it. 1 of 3 → 0.

**Also fixed.** `tank-volume` asked the reader to "ignore the ullage space", a word this part hasn't explained yet (turbopumps-feed does, two lessons on). Now "(Ignore the ullage, the gas space left above the liquid.)".

**Left:** nothing.

## engine-cycles

**Consistency findings applied (3).**
- Materials D1: `tank-mass` used 2,800 kg/m³ for aluminum. Now 2,700 in the prompt, both `derived` lines and the solution, so the answer falls by 3.6% (for example 504 → 486 kg). The answer's formula had to change, as the ruling requires. The two drawings and the prose ("around 40 times heavier") don't use the density.
- Thermal D4: methane 423 → 422 in the Raptor estimate and in `pump-power` (its `cases` row). The fuel pump stays at 26 MW.
- "gas-gas" → "gas–gas" in the full-flow section and the recap, as in the figure.

**Last pass's edits checked.** All stand: the 120 bar tanks and the factor 40, "about three and a half times the power" (54.8 and 15.5 MW), "except the electric pump" (the hardware figure has six cycles), "nearly all" of each propellant in full flow. `rich-choice` now closes "Closing the cycle: staged combustion", which teaches what it asks.

**Printed arithmetic.** Two problems and one line of prose fixed, and "about" added to two sentence steps that were one unit out in some variants (`gg-penalty`, "costs about 4.8 s", 123 of 770; `turbine-drop`, "a drop of about 145 K", 9 of 297).
- `pump-power`: "(50 × 100×10⁵)/(1141 × 0.65) = 0.674 MW" in all 8,280 variants; the left side is in watts. Now "= 6.74×10⁵ W = 0.674 MW".
- `electric-battery`: "(1,380,000 × 150)/0.9 = 2.31×10⁸" (2.30) in 66 of 208 variants → "(1,384,600 × 150)/0.9 ≈ 2.308×10⁸". 0 false.
- Raptor's pumps: "(548 × 5×10⁷)/(1141 × 0.7) ≈ 34 MW" → "≈ 34×10⁶ W", and the same for the fuel; the next sentence adds them in megawatts.
- Left flagged, false alarms: "1 bar = 10⁵ Pa", "150 bar = 1.5×10⁷ Pa", and lines that already say "= 5.5×10⁷ W ≈ 55 MW".

**Also fixed.** The drawing of the two feed systems said "pump outlets and chamber, 100 to 300 bar". A pump outlet at the chamber's pressure would push nothing into it, which is the lesson's own argument two paragraphs earlier, and later the lesson puts Raptor's pumps at 500 bar. Now "chamber, 100 to 300 bar; pump outlets higher", in the label, the title and the lesson's alt text ("to more than the 100 to 300 bar of the chamber").

**Left:** nothing.

## turbopumps-feed

**Consistency findings applied (1).** Thermal D4: methane 423 → 422 in `pump-head` (its `cases` row).

**Last pass's edits checked.** All stand ("the pressure rise climb with its square", the molar mass as ℳ, "4 g/mol"). No problem was moved.

**The editor's undecided items.**
- 1.84 in the text and prompt of `tangential-mode` against 1.841 in its solution: the solution now says "With the factor to one more figure, 1.841, it's".
- The letter a for the thrust acceleration and later for the speed of sound: left, as the editor decided. Each is defined where it's used, and the text says so the second time.
- Objective 3, "managing ullage": left. The lesson covers it.

**Printed arithmetic.** Six problems fixed; none is false now.
- `pump-stages` (sentence step): "H = 61,000 m … H_s = 18,400 m … Dividing, H/H_s = 3.33" (3.32), not equal in 52 of 73 variants and more than one unit out in 24 → "≈ 3.3". 0. The figure is only there to be rounded up, and `require` keeps it away from whole numbers, so two figures never print one.
- `npsh-available`: "11.1×10⁵/(1141 × 9.807) = 98.9" (99.2) in 3,960 of 15,000 sampled variants → pressures to four figures and ≈: "11.07×10⁵/(1141 × 9.807) ≈ 98.9".
- `min-ullage`: "1.57 + 1.0 + 0.2 − 0.154 = 2.61" (2.616) in 284 of 1,680 → "1.567 + 1.0 + 0.2 − 0.1539 ≈ 2.61". The line began with a number in place of a symbol ("p_ull = 1.57 + p_v + …"); it now begins with ρg₀H.
- `tangential-mode`: "1.841 × 1359/(π × 0.3) = 2660" (2,654.6) in 309 of 4,860, and the speed of sound in 165 → ≈ in both.
- `pressurant-mass` (32 of 2,475) and `pump-head` (1 of 60): R_u and g₀ are printed rounded → ≈.

**Also fixed.**
- "round" → "around" for motion, five times ("carrying it around", "swings around and around the chamber", "one trip around").
- The drawing of the NPSH stack and the lesson's alt text for it printed "p_ull", "p_v" and "rho g0" raw; a screen reader spelled them out. Now "the ullage pressure", "the vapor pressure", "rho g zero".

**Left:** nothing.

## injection-ignition

**Consistency findings applied (3).**
- Engines N7: the latent heat L is now h_fg, the symbol the thermal part uses, in the d² law, the definition of B, the kerosene numbers and the collapsed derivation (14 uses in 12 lines). L* is untouched.
- Notation within lessons N2: f stood for the fraction of flow that arrives before ignition, the film's share of the fuel and the two frequencies. The ignition fraction is now x (free in this lesson) in the section, the display, the worked example, the solution of `hard-start-spike` and the recap; the solution says what x is, because the prompt gives a percentage. The film's share keeps f. The frequencies are f_T and f_L in the sentence that introduces them, as they already were in the display after it.
- Engines N8: the Laplace pressure was "2σ/r with r = d/2", a few pages after r was the mixture ratio. Now "2σ/(d/2) = 4σ/d", which needs no letter (the report offers R, but R is the gas constant here). Where r really is a radius, in the heat flow through a shell, the text now says "(a radius here, not the mixture ratio)".
- The three drawings contain none of these letters. I read the lesson through from top to bottom afterwards: every symbol is defined before it's used, and L, f and r each read one way.

**Last pass's edits checked.** All stand (1.187 and 0.503 in the doublet, "we'll find" for a lesson still to come, the glossary link on c*, the green-flame solution, which reads right under both prompts).

**Printed arithmetic.** Six problems fixed, and four lines of prose. I recomputed every number in the lesson.
- `stay-time`: "0.6/745.5 s = 0.805 ms" in all 45 variants, and off in the last figure in 2 → "≈ 8.05×10⁻⁴ s = 0.805 ms".
- `chamber-length`: "1.2 × 0.04894 = 0.05872" (0.05873) in 869 of 4,533 sampled, and the length in 262 → A_t to five figures, ≈ on the volume and the length, "about 4.58 times the area of the throat". 0 false.
- `doublet-angle`: 3 of 10 and 1 of 10 → ≈ on both steps. 0 false.
- `breakup-size`: the last line went from meters to "µm" with nothing between, in every variant, and its number was off in 5,557 of 12,120 sampled because the density had three figures → density to four figures, "≈ 8.73×10⁻⁶ m = 8.73 µm". 34 left, one-unit ties from R_u (0.3%).
- `droplet-lifetime`: "0.00123/1.5 s = 0.817 ms" (0.82) in 11 of 92, and the unit step in all → "(35×10⁻³)²/1.5 = 8.167×10⁻⁴ s ≈ 0.817 ms". 0 false.
- `hard-start-spike`: "(0.05 × 20)/1.07 = 0.932" (0.935) in 2,185 of 4,637, and the unit step in all → t_s to four figures and ≈: "(0.05 × 20)/1.073 ≈ 0.932". 0 false.
- Prose: three divisions in seconds that were said to equal milliseconds now show the seconds first (0.8/(0.421 × 2,300), 0.38/1,260, 0.38/257), and "300 × 0.00147" is 300 × 0.00148 (1.1/745 = 0.001477).

**Also fixed.** "what comes back round" → "around".

**Left:** nothing.

## glossary-prop-3.yaml

- Engines 2: `ion-thruster`, "exhaust speeds of 20 to 50 km/s" → "about 30 to 40 km/s" (the lesson's I_sp of 3,000 to 4,000 s).
- Engines 3: `monopropellant`, "220 to 235 s" → "200 to 235 s".
- Engines 13: `power-limited-propulsion`, "v_e cannot exceed about 4.5 km/s" → "even the best (hydrogen with oxygen) reach a v_e of only about 4.5 km/s".
- Engines N4: `thrust-to-power`, P_{jet} → P_\text{jet}, three times.
- Engines N8: in `hybrid-rocket` the regression rate was ṙ; the lesson writes r, and so does this now, with r named in the sentence.
- Last pass's edits stand. Left: the "300 to 340 kN" for a Merlin at minimum throttle (engines 1 wants the hedge), and l for the gimbal's lever arm (optional in the ruling, and it has to match throttling-gimbaling, which isn't mine).

## glossary-prop-inj.yaml

- Engines N7: `d-squared-law`, L → h_fg, three uses. Notation within lessons N2: `hard-start`, f → x in the formula and the long text.
- Last pass's edits stand. Left: nothing.

## Every formula in the course, with the numbers in it

`bun run check` compiles the templates, so a formula that breaks only for some numbers gets through (as `ideal-exhaust-velocity` did). I wrote a scan that fills in the numbers and compiles the result as the app does, and ran it over all 161 lessons twice: at 16:45 with up to 4,000 variants of each problem, and at 17:24, after most of this pass's edits, with up to 400.
- With `ideal-exhaust-velocity` mended, no formula in the course fails to typeset, in either run.
- The first run found two divisions that typeset but read wrong, a slash straight before a number in scientific form: `spin-drift-days` in eulers-equations ("0.08727/1.93 × 10⁻⁹ s") and `flyby-dv` in gravity-assist. Both had been put right by their owners before the second run, which found none.
- The script is `<scratch>/p2/katexscan.ts` (`LIMIT=400 bun katexscan.ts [lesson …]`, about ten minutes for the whole course on this busy machine). It's worth one more run when everyone has finished, and worth keeping beside `arith.ts` in `docs/proofread/tools/`; I haven't added it there, since that folder isn't mine.

## For the other batches

The scanner's blind spot is worth knowing about: a step whose numbers are spread over a sentence. In my batch it hid two problems that were false in half their variants or more, `cf-at-altitude` ("That's 4.61% below the vacuum value") and `pump-stages` ("Dividing, H/H_s = 3.33"). The places to look are a percentage, a difference or a ratio quoted in the sentence after a display.

## Changes wanted in files that are not mine

None. I searched the course for what my changes would leave behind (methane at 423, kerosene at 3.41, aluminum at 2,800, "gas-gas", L for latent heat, 220 to 235 s for hydrazine) and found nothing.

## Checks at the end

- `bun run check --part propulsion`, run after the last edit to any of these files: 0 errors, 0 warnings.
- `arith.ts --approx` on the six lessons in full, and again on every problem edited after that: only unit conversions ("1 bar = 10⁵ Pa", "= 8.05×10⁻⁴ s = 0.805 ms") and the ties named above.
- The twelve drawings parse as XML; three were changed (nozzle-performance-bells, engine-cycles-feed-systems, turbopumps-feed-npsh), and I haven't seen them rendered, because this pass doesn't use the browser.
- A diff of my files against how they stood when I began shows only the changes listed here. No id, level, unit or tolerance and no `## ` heading was changed. Data that a ruling changed: the `cases` rows of `ideal-exhaust-velocity`, `rich-gain`, `tank-volume`, `pump-power` and `pump-head`, and the density inside `tank-mass`.

## Not finished

Nothing: all six lessons and both glossaries are done.
