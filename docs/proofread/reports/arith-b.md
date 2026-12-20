# arith-b: printed arithmetic in problem solutions, propulsion (content/03-propulsion)

Stopped early on the coordinator's instruction to pause; lessons were taken in course order and none is half fixed.

1. Lessons: 2 of 17 fully done (01 thrust, 02 rocket-equation). The other 15 are untouched by me (list below).
2. Problems fixed: 7 (thrust: thrust-equation, throttled-at-sea-level, burn-duration; rocket-equation: dv-from-masses, propellant-for-dv, half-dv-propellant, stage-with-payload).
3. Variants that printed a false line before: thrust-equation about 3.3% (2,007 of 60,000 sampled from 394,485), throttled-at-sea-level 2,926/33,957, burn-duration 13,129/41,528, dv-from-masses 3,024/4,641, propellant-for-dv 4,304/9,367, half-dv-propellant 1/9, stage-with-payload about 71% (42,485 of 60,000 sampled from 100,464).
4. Left, and why: burn-duration 571/41,528 and propellant-for-dv 13/9,367, all ties or near-ties in the last digit (never more than 0.53 of a unit in the last place; more figures would only thin them out). The scanner's 16 stage-with-payload hits are a regex artefact (below).
5. `bun run check --part propulsion`: 0 errors, 0 warnings. No id, heading, answer, params, cases, require, unit, level, quick, tolerance or position changed; no derived field added. One prompt number changed its precision (dv-from-masses, see fix 4).

## Lessons FULLY DONE

- **01 thrust** (`thrust`, 8 problems). Brief's scanner after the edits: everything ok except burn-duration, 571/41,528 in six digit-patterns, e.g. "60 × 1000/290.909 = 206.2 [from shown: 206.25006]". These are ties and near-ties. In that example the true time is t = m_p·v_e/F = 206.25 s exactly, which the app prints as 206.2, and no number of figures on the mass flow changes that; in others the true value is within a few ten-thousandths of a rounding boundary. Worst case is 0.53 of a unit in the last place. (My checker counts 573 for the same line.)
  I also read the lesson's own worked examples (Merlin estimate, reverse-engineering example, the v_e table, the thrust-to-weight check) and recomputed each line by hand: all true, nothing changed in the prose. My checker's prose pass flags four lines there, each a three-figure rounding behind an ≈ (866,000/300 ≈ 2,890; 914,000/300 ≈ 3,050; 845,000/300 ≈ 2,820; 549,000 × 9.81 ≈ 5,390 kN): not faults.
- **02 rocket-equation** (`rocket-equation`, 8 problems). Brief's scanner after the edits:
  - propellant-for-dv 13/9,367, e.g. "4.87117 × 30 = 146.13 [from shown: 146.1351]": near-ties (true value 146.13499…), worst 0.51 of a unit.
  - stage-with-payload, 16 patterns such as "2 + 1 = 23 [from shown: 3]": the scanner's regex takes the last two terms of the three-term sum "m_0 = 20 + 2 + 1 = 23". That line is untouched and true; the output is identical to the scan before my edits.
  - Prose: my checker flags one line, "3,413 × 1.896 ≈ 6,470 m/s" (6,471.05); that is rounding to three figures behind an ≈, not a fault. I did not read the rest of this lesson's prose by eye.

## Lessons NOT YET SCANNED (nothing edited by me)

03 specific-impulse · 04 delta-v-budgets · 05 staging · 06 compressible-flow · 07 nozzle-flow · 08 nozzle-performance · 09 combustion · 10 engine-cycles · 11 turbopumps-feed · 11b injection-ignition · 12 engine-cooling · 13 solid-hybrid · 14 electric-propulsion · 15 throttling-gimbaling · 16 design-an-engine

A head start for whoever resumes. I ran my own checker over all 15 before the pause; its raw output is in `docs/proofread/arithmetic/b-propulsion/before/<lesson-id>.txt`. **I have not reviewed these by eye**, so treat the counts as leads, not findings ("s" = sampled 60,000 variants; "gross" = hits more than 1.5 units off in the last place, i.e. not ties):

- specific-impulse: isp-second-worth 46/1111; compare-engines 26743/43758 (gross 1566); tank-volume 72/117 (gross 26); fixed-volume 1735/3757
- delta-v-budgets: vertical-burn 3066/11452 (gross 142); hover-time 1/21; map-to-propellant 38/124
- staging: ssto-limit 14/527; two-stage-dv 20139/60000s; equal-stages 7722/7722 (gross 7738); one-versus-two 269/831 (gross 16); parallel-ve 20932/57422s (gross 3)
- compressible-flow: maximum-exhaust-speed 4/4 (gross 1); chamber-pressure-for-mach 533/1033 (gross 273)
- nozzle-flow: critical-back-pressure 153/1196; choked-mass-flow 58064/60000s (gross 41130); throat-size 9123/19500 (gross 4); area-ratio-for-mach 63/108 (gross 37); chamber-pressure-and-exit 964/3300 (gross 316)
- nozzle-performance: ideal-exhaust-velocity 808/1500 (gross 84); cstar-test-stand 10798/60000s; isp-from-cstar 652/5551; max-sea-level-expansion 63/75
- combustion: rich-gain 1/3; tank-volume 48/108 (gross 6); fixed-volume-dv 221/221 (gross 320)
- engine-cycles: electric-battery 66/208 (gross 5)
- turbopumps-feed: pump-head 1/60; npsh-available 8351/31320 (gross 999); min-ullage 284/1680; pressurant-mass 33/2475; tangential-mode 551/4860
- injection-ignition: stay-time 2/45; chamber-length 4392/18008s (gross 107); doublet-angle 1/10; breakup-size 1106/48405s; droplet-lifetime 11/92 (gross 6); hard-start-spike 2200/4637 (gross 369)
- engine-cooling: wall-temperature 52082/53890s (gross 48598); hc-required 1923/4801 (gross 438); fuel-as-coolant 135/441 (gross 48); radiative-wall 4/76
- solid-hybrid: equilibrium-pressure 68/1320; tube-progressivity 205/455 (gross 40); burn-time-from-code 2/48 (gross 2)
- electric-propulsion: propellant-saving 1972/7488; thrust-from-power 404/2964; burn-duration 60000/60000s (gross 62048)
- throttling-gimbaling: hover-check 10/21 (gross 6); gimbal-torque 43/105; gimbal-pitch-accel 7/504; differential-equivalent 1330/1330 (gross 1383); ullage-settling-time 795/8073 (gross 53)
- design-an-engine: cstar-from-gas 1/3; isp-from-cstar-cf 70/506; sea-level-isp-calc 44/92

One I did look at: specific-impulse `fixed-volume` (L537, L539) prints "340 × 9.807 × ln(…)" while the code uses g0 = 9.80665, the rounded-constant fault of the brief. Not fixed.

The brief's own scanner got through thrust, rocket-equation, specific-impulse, delta-v-budgets and part of staging before I stopped it: `docs/proofread/arithmetic/b-propulsion/scan-before.txt`.

## The fixes (lesson, problem, what was printed, what is printed now)

1. thrust `thrust-equation` L190, L194: the pressure thrust was printed to one decimal and then added, "885 + (40.9) = 926" (the product is 40.95, and 885 + 40.9 = 925.9). Now `{{Fp:.2f}}`, which is the exact product: "885 + (40.95) = 926". About 3.3% of variants → 0.
2. thrust `throttled-at-sea-level` L348–356: "728.7 + (48.75 − 101.3) × 1.1 = 670.8" (670.895 from the numbers shown) and "732.3/1014 = 72.3 %" (72.2). Now `{{Fmt:.2f}}`, `{{Ffull:.2f}}`, `{{Fthr:.3f}}`; these are the exact values (multiples of 0.05, 0.01 and 0.005 kN), so every line is exact: "768.00 + (72 − 101.3) × 1.1 = 735.770", "735.770/947.57 = 77.6 %". 2,926/33,957 → 0. The cost is trailing zeros ("768.00 kN").
3. thrust `burn-duration` L453, L457: "100 × 1000/1014 = 98.57" (98.62: the mass flow was printed to four figures and reused; 1,953 variants were more than 1.5 units off, worst 4.9). Now `{{mdot:6}}` in both lines, e.g. "4200 × 1000/2900 = 1448.28" and "330 × 1000/1448.28 = 227.9". 13,129/41,528 → 571 ties and near-ties.
4. rocket-equation `dv-from-masses` L119, L121 (both prompts), L128: "140/15.6 = 9" (8.974), then ln(9). The code uses m_f = m_0/ratio exactly and printed it to three figures. Now `{{mf:5}}` in the prompts and the solution: "180/22.500 = 8", "from 360 t to 55.385 t". 3,024/4,641 → 0. **This changes a number printed in the prompt** (same value, five figures instead of three). The brief's scanner never flagged this one, because it reads a printed "9" as 9 ± 0.5; I treated an exact "9" as 9.000. If you would rather keep the three-figure prompt, revert these three placeholders and the line goes back to "140/15.6 = 9".
5. rocket-equation `propellant-for-dv` L273, L277, L281: "1.575 × 6 = 9.453" (9.45) and "28.83 − 20 = 8.835" (8.83). Now the ratio to six figures and both masses to two decimals: "e^(4500/4400) = 2.78077", "2.78077 × 30 = 83.42", "83.42 − 30 = 53.42". 4,304/9,367 → 13 near-ties.
6. rocket-equation `half-dv-propellant` L316, L318, L322: for r = 8, "(1 − 0.354)/(1 − 1/8) = 0.739" (0.738). Now `{{mid:4}}` in the three places: "(1 − 0.3536)/(1 − 1/8) = 0.739". 1/9 → 0/9.
7. rocket-equation `stage-with-payload` L399: "m_0/m_f = 10.0 ⟹ Δv = 4300 × ln(10.0) = 9922" (9901 from the ratio shown, which was printed to three figures). Now the ratio is shown as the fraction of the two exact masses and the logarithm takes that fraction: "45.5/5.5 = 8.273 ⟹ Δv = 4000 × ln(45.5/5.5) = 8452". About 71% of variants → 0. The brief's scanner has no pattern for ln, so it never saw this one.

## Method note

The brief's scanner (`scan/arith2.ts`) misses sums with a bracketed term, three-term sums, logarithms and exponentials, and it judges a printed integer loosely. I wrote a stricter checker for this batch, `docs/proofread/arithmetic/b-propulsion/deep.ts` (`bun deep.ts <lesson-id> [problem-id …] [--cover] [--prose] [--max N]`). It builds the lesson in memory, so it needs no `bun run content`; it evaluates every "numeric expression = number" chain in the rendered LaTeX from the numbers as printed, and it knows each placeholder's real printed precision from its format. Four of the seven problems above (thrust-equation, dv-from-masses, half-dv-propellant, stage-with-payload) were found only by it, as was the sum line of throttled-at-sea-level. It does not check a line whose left side is symbolic ("D = √(4A_e/π) = 0.931"), so a result recomputed from a rounded intermediate printed on an earlier line can still differ in its last digit; I did not chase those.

For the two finished lessons I read every problem's source, sampled two variants of each of the seven changed problems after the edit, and re-ran both checkers. The four numeric problems I left alone (momentum-thrust, exit-diameter-from-ratings, effective-exhaust-velocity, doubling-dv) I checked from the source and the checkers only, without reading sampled variants.
