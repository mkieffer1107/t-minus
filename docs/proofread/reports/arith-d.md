# arith-d: printed arithmetic, content/06-thermal (stopped early at the coordinator's request)

Lessons scanned and finished: 2 of 6 (heat-transfer-modes, thermal-circuits). The other 4 are untouched.
Problems fixed: 8 (3 in heat-transfer-modes, 5 in thermal-circuits); solution text only, 16 lines.
Variants printing a false line before, counted per line: 2,357 + 25 + 35 (lesson 1) and 668 + 26 + 6 + 6 + 4 + 1,495 + 2,284 (lesson 2); now 0, except one near-tie (below).
Left in the finished lessons: 1 near-tie in `parallel-paths` (1 of 3,087) and the scanner's `conduction-wall` hits, which are false positives.
`bun run check --part thermal`: 0 errors, 0 warnings. Ids, headings, answers, params and cases of both files are identical to HEAD.

## Lessons FULLY DONE
- **heat-transfer-modes** (01). Scanner: clean except `conduction-wall` (false positive, explained below). My step check: every printed step holds in all variants of all five numeric problems. No table in this lesson is computed from a formula (the k table and the h list are reference values). Worked numbers in the prose recomputed and hold (459 W/m², 56.7 kW/m², 6.1, 0.026/0.003 ≈ 9).
- **thermal-circuits** (02). Scanner: clean on every problem. My step check: every step holds except one near-tie in `parallel-paths`. No computed table (the analogy dictionary and the specific-heat list are reference values). Both worked examples recomputed and hold (box on the plate: 0.002, 0.08, 1.25, 50, 65, 0.25, 10, 25; chill-down: 9.14×10⁻⁴, 7.2, 2,900, 0.295, 59, 49, 0.04, 203, 150), and the wall figure's caption numbers (225 W/m², 22 K across the film).

## Lessons NOT YET SCANNED (no edits made; do not treat as checked)
- **radiation-space** (03), **radiators-heat-rejection** (04), **cryogenics** (05), **thermal-protection** (06).
- What exists for them: the scanner's baseline output (arith-d-tmp/scan-before.txt) and the faults I located while reading, listed at the end. None is counted or fixed. Their computed tables were recomputed once by script (values at the end): no wrong cell. Their problems and worked examples are not checked.

## Method
The scanner cannot see most of this part's lines (products with a fourth power, three or more factors, units between the numbers, inline `/`, a result on the next line). So for each numeric problem I wrote the printed steps out and recomputed each one, for every variant, from the numbers as the app prints them (same `formatNumber`, same half-a-last-digit test as the scanner), and checked that each printed number really is in the rendered solution. Script: arith-d-tmp/steps.ts (`bun steps.ts before|after [lesson]`), helpers in arith-d-tmp/lib.ts; format trials in explore1.ts, explore2.ts, explore2b.ts.

## Fixes, one line each
heat-transfer-modes
- `radiated-power` L199: printed `… × 5.67×10⁻⁸ × …` while the value uses sigma_sb = 5.670374419×10⁻⁸; the product was false in 2,357 of 9,500 variants (e.g. 0.05 × 5.67×10⁻⁸ × 0.4 × (320⁴ − 300⁴) = 2.7055, printed 2.706). Now `5.6703744\times10^{-8}`: 0 of 9,500.
- `you-radiate` L251: same constant; 25 of 180 false. Now `5.6703744\times10^{-8}`: 0 of 180.
- `radiation-vs-conduction` L313–317: the ratio did not follow from the two fluxes printed above it in 35 of 90 variants (e.g. 228/315 = 0.724, printed 0.723). Now q_a prints exactly (`{{qc}}`: 315, 157.5, 78.75) and the q_b line shows its numbers, `= {{eps}} × 5.6703744×10⁻⁸ × (300⁴ − 90⁴) = {{qr:5}}`: 0 of 90 on all three lines.

thermal-circuits
- `parallel-paths` L105–109: "1.58/(15.0 + 1.58) = 9.50%" (9.53 from the shown numbers); 668 of 3,087 false. Now Q_m exact (`{{Qm}}`) and Q_s to five figures (`{{Qs:5}}`) in all three places: 1 of 3,087.
- `layered-wall-flux` L166–170: the three resistances did not add to the printed total in 6 of 108 (3.33×10⁻⁵ + 1.17 + 0.0250 = 1.195, printed 1.19), and (300 − T)/R_total did not give the printed flux in 26 of 108 (210/0.358 = 587, printed 586). Now the foam resistance prints five figures (`{{Rf:5}}`) and the flux line divides by the unrounded sum, `0.004/120 + Lf×10⁻³/0.03 + 1/h`, with "taken before any rounding" added to the sentence above it: 0 of 108 on both.
- `outer-surface-temp` L195–197: flux line false in 6 of 24, and 300 − q × R gave a different surface temperature from the one printed in 4 of 24 (300 − 573 × 0.200 = 185.4, printed 185.5). Now `{{Rf:5}}` and `{{q:4}}`: 0 of 24 on both.
- `box-on-plate` L256–258: "0 + 20 × 0.333 = 6.67" (6.66); 1,495 of 13,746 false. Now `T_box = Tplate + P × Rpp/Acm2`, with "with R_c left as the unrounded fraction" added to the sentence above: 0 of 13,746. (Five or six figures of R_c still left 18.)
- `cooldown-time` L343–345: t did not follow from the printed τ in 2,284 of 13,230 (256.7 × ln 8 = 533.8, printed 533.7). Now the t line carries τ as the fraction it came from, `(m × c)/(h × A) ln(…)`, with "with τ left unrounded" added: 0 of 13,230. (τ needed seven figures to do the same.)

## Left, with reasons
- `parallel-paths`, 1 of 3,087: qm 2.5, Atank 25, As 1.5, L 40 prints "1.1813/(62.5 + 1.1813) = 1.85%"; the shown numbers give 1.85502, the unrounded 1.18125 gives 1.85494. A near-tie in the last digit. Six figures would remove it but print "1.57500 W" for most variants.
- Scanner, `conduction-wall` (54 patterns): false positives. It reads `\frac{ΔT}{L} = Q` out of the line `k × A × \frac{ΔT}{L} = Q`. The whole product checked by my script: 0 of 15,200.
- The eight-figure constant 5.6703744 may be flagged as float noise by the variants scan, as 4.4482216 was. It is deliberate.

## Decision the rest of the part should follow: how σ is printed
Solutions print 5.67×10⁻⁸ and compute with sigma_sb. Measured on `radiated-power` (9,500 variants): 5.67 leaves 2,357 false, 5.6704 leaves 160, 5.67037 leaves 47, 5.670374 leaves 4, 5.6703744 leaves 0. I used `5.6703744\times10^{-8}` in lessons 1 and 2. Derived expressions and answers are untouched, and the lesson prose still teaches 5.67×10⁻⁸.

## Faults already located in the four lessons not done (from reading and the baseline scan; not counted, not fixed)
- radiation-space: 5.67×10⁻⁸ printed in `sphere-equilibrium` L148, `shape-equilibrium` L216, `alpha-over-eps` L300; `alpha-over-eps` also divides by S printed to four figures (1361/2² = 340.25 prints 340.3); `how-far-out` squares T₁ printed to four figures.
- radiators-heat-rejection: scanner reports `radiator-area` A = Q×10³/flux false in 2,355 of 8,640 (flux printed to four figures, then divided into); 5.67×10⁻⁸ in `radiator-area` L94, `radiator-temperature` L169, `datacentre-radiator` L287; `datacentre-radiator` L291 "A × ρ = M" uses A rounded to four figures (the scanner misses it because units sit between the numbers); `radiator-vs-array` ratio from two rounded areas.
- cryogenics: scanner reports `zbo-power` W = Q/COP false in 77 of 120 (COP printed to three figures); `mli-flux` L215 uses ε/(2−ε) rounded to three figures and 5.67×10⁻⁸; `foam-ground-boiloff` and `fraction-per-day` chain rounded intermediates (q → Q̇ → kg/h; A, V → Q̇ → %). Prose, think block L178: "σ(T_h⁴ − T_c⁴) is 455 W/m²" is 455.6 with either value of σ, so 456.
- thermal-protection: three results printed in a different unit from the product beside them, with no conversion shown: `flux-for-limit` L124 (W/m² product, kW/m² result), `ablator-mass` L218 (J/m², MJ/m²; this is what the scanner's 2,106 hits are), `heat-soak-depth` L289 (m, mm). 5.67×10⁻⁸ in `wall-temperature` L89 and `flux-for-limit` L124. Chains: `ablator-thickness` (Q/H rounded, then divided by ρ), `ablator-mass` (mass × margin), `heat-soak-depth` (κ rounded to three figures under the root).
- Tables recomputed by script, all cells agree with what is printed: radiation-space shapes (393.6, 331.0, 295.6, 278.3 K against 394, 331, 296, 278), distances (328.0, 278.3, 225.7, 122.1 against 328, 278, 226, 122), coatings (ratios 1.06, 0.284, 0.10, 10; 282.1, 203.2, 156.5, 494.9 K against 282, 203, 157, 495; the 157 is a tie, 156.51); radiators sizing (0.593 kW/168.8 m², 0.781/128.1, 1.447/69.1, 2.468/40.5 against 0.59/169, 0.78/128, 1.45/69, 2.47/41); thermal-protection wall temperatures (1,200, 1,795, 2,134, 2,362 K against ≈ 1,200, 1,800, 2,130, 2,360).

## Files changed
- content/06-thermal/01-heat-transfer-modes.md (4 lines), content/06-thermal/02-thermal-circuits.md (12 lines). Nothing else. `bun run content` was run to rebuild; no git commands that change anything.
