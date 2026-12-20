# arith-c: printed arithmetic in problem solutions (flight, structures) — STOPPED EARLY at the coordinator's request

Lessons scanned: 2 of 18 finished (atmosphere, aero-forces: every problem read, every variant checked). The other 16 were only run through the two tools; nothing in them was read by eye or edited.
Problems fixed: 8 (4 in atmosphere, 4 in aero-forces), all by number format or one display-only `derived` value. No answer, id, param, heading, prompt or hint changed.
Variants that were wrong before: atmosphere 31 (2 + 3 + 25 + 1); aero-forces 483 + 27 + 3, plus about 1,000 false lines over the 9,247 variants of `drag-deceleration`.
What is left in the two finished lessons: near-ties only (the printed numbers land within 0.05 of a last-digit unit of the rounding boundary), listed below; lesson prose outside problems was not checked.
`bun run check --part flight` and `--part structures`: 0 errors, 0 warnings. `bun run content` was run after the last edit.

## Lessons FULLY DONE

- **atmosphere** (content/04-flight/01-atmosphere.md), 8 problems. Left: `ambient-pressure-time` 1/54, a near-tie (13.636 × 2.9957 = 40.8494, printed 40.9; t = 40.8503).
- **aero-forces** (content/04-flight/02-aero-forces.md), 8 problems. Left: `drag-deceleration` near-ties on three steps (26, 20 and 311 of 9,247; see its line below); `subsonic-altitude` 1/99, a near-tie (7.5 × ln(1.225/0.57480) = 5.67505, printed 5.67).

What arith2.ts still reports on these two, and why:
- atmosphere `ambient-pressure-time` 18/54 and 35/54 ("\frac{100}{10} = 35.000"), `fraction-below` 12 lines ("\frac{1}{0.5} = 7"): false positives. The scanner reads the fraction inside a logarithm, `\ln\frac{100}{pct}`, as a quotient equal to the next number.
- atmosphere `ambient-pressure-time` 1/54: the near-tie above.
- aero-forces `drag-force` 6 lines ("15 × 1.1310 = 4.24"): false positives. The product has three factors, Cd × q × A, and the scanner drops the first. All 1,248 variants multiply out.
- aero-forces `subsonic-altitude` 88/99 and 11/99: false positive, the same logarithm misreading.
- aero-forces `drag-deceleration` 46/9,247: near-ties (at most 0.02 of a last-digit unit past the boundary).

## Fixes (line numbers are the file as it is now)

- atmosphere `pressure-at-altitude` L137, L141: printed "101.3 × 0.08208 = 8.32" (8.3147). Now the exponential to five figures, `{{frac:5}}` on both lines. 2/84 → 0/84.
- atmosphere `ambient-pressure-time` L185, L189: printed "37.50 × 2.303 = 86.3" (86.36). Now `{{tau:5}}` (both places) and `{{lnr:5}}`: "37.500 × 2.3026 = 86.3". 3/54 → 1/54 (near-tie).
- atmosphere `scale-height-worlds` L255, L264: printed "(287 × 275)/9.81 = 8.05 km"; the quotient is 8,045, so a factor of 1,000 was missing from the step. Now "= 8,045 m = 8.05 km": added display-only `Hm: R * T / g`, printed `{{Hm:int}}\,\text{m}` before the kilometers. 25/25 → 0/25.
- atmosphere `density-two-step` L359, L363: printed "5818/(287 × 216) = 0.0938" (0.09385). Now the pressure to five figures, `{{p:5}}` on both lines. 1/49 → 0/49.
- aero-forces `dynamic-pressure` L98, L110: printed "½ × 0.1 × 100² = 0.500 kPa"; the product is 500, a factor of 1,000 missing. Now "= 500 Pa = 0.500 kPa": added display-only `qPa: 0.5 * rho * v^2`, printed `{{qPa}}\,\text{Pa}` before the kilopascals. 483/483 → 0/483.
- aero-forces `drag-force` L176, L178: printed "0.35 × 15 × 21.24 = 111 kN" (111.51). Now the area to five figures, `{{A:5}}` in both places. 27/1,248 → 0/1,248.
- aero-forces `drag-deceleration` L400, L402, L406: printed "13,000/(1.5 × 19.63) = 441" (441.50), "12,000/1251 = 9.60" (9.592) and "20.3 m/s² = 2.06 g" (20.3/9.81 = 2.07). Now A to six figures, β to four figures as a result and six where it is divided, a to four figures: "16,000/(1.4 × 10.5209) = 1086", "22,000/1086.28 = 20.25 m/s² = 2.06 g". First two steps: about 1,024 false lines over 9,247 variants → 26 and 20, all near-ties. The g step was not counted before; now 311/9,247 near-ties (e.g. 73.72/9.81 = 7.5148, printed 7.52 because a = 73.7245).
- aero-forces `subsonic-altitude` L448, L452: printed "7 × ln(1.225/0.4667) = 6.75" (6.7551). Now the density to five figures, `{{rho:5}}` on both lines. 3/99 → 1/99 (near-tie).

## Two things for the coordinator to decide

1. **β at two precisions in `drag-deceleration`** (1086 as the result, 1086.28 in the next division). The flight-1 editor already had it at three and four figures and flagged it. One precision for β cannot make both lines true without a seven-figure area. Revert to `{{beta:4}}` in L406 if one precision matters more; the division is then false in its last digit in at least one variant in twenty.
2. **Bare SI numbers set equal to a result in kPa, kN, MPa or km** ("½ × 0.1 × 100² = 0.500 kPa"). arith2.ts cannot report these: it skips any mismatch that a power of ten explains. I fixed the two in the finished lessons by showing the base-unit value first. My checker finds the same pattern in 14 more problems (about 19 printed lines) in the lessons below. The structures-2 editor left seven of them on purpose (its item 2: `axial-line-load`, `equivalent-load`, `pressure-relief`, `wind-alpha`, `loads-margin`, `pusher-force`, `leg-force`), calling the change a restyle. Brief 6 lists the pattern as a fault. Whoever resumes needs one rule.

## Lessons NOT DONE (tool output only: not read by eye, nothing edited)

Both tools were run on all sixteen. What follows is unverified tool output, as a head start. Counts are variants with a false line; "units" means last-digit units past correct rounding; "of 4,000" means a sample of a larger grid.

- **max-q**: `gust-load` bare numbers = kN with q in pascals (all 3,003), and 183 last-digit misses (0.33 units); `toy-peak-q` bare SI = kPa (all 52); `design-limit` 3/48 (0.08).
- **supersonic-shocks**: `shock-pressure` 27/1,288 (0.19); `shock-temperature` 9/99 (0.21); `newtonian-nose` 52/864 (0.41).
- **rocket-stability**: `gimbal-angle` "0.0123 rad = 0.708°" (0.0123 rad is 0.705°), 1,309 of 4,000, up to 2.8 units, and 147 on the δ line; `divergence-time` λ line 539 of 4,000 (1.2 units, k printed to three figures), k line 269 (0.11).
- **ascent-trajectories**: `kick-growth` 291/484, up to 4.9 units ("0.5 × 2.5^1.96 = 3.02", from shown 3.013; the exponent is printed to three figures).
- **lab-ascent-sim**: `vertical-gravity-loss` "9.807 × 139.1 = 1365" (1364.2), 943 of 4,000, up to 4.2 units, plus 588 and 319 on the two lines before it; `payload-trade` 9/9 and 8/9 (0.6 units); `upper-stage-gravity-loss` 149/1,584 (0.24); `stage1-ideal-dv` 1/5.
- **reentry**: `entry-energy` bare "½ × 7000² = 24.5 MJ/kg" (all 11); `peak-altitude` 212/2,896 (0.28).
- **reference-frames**: clean in both tools.
- **stress-strain**: `parallel-load-share` "70,000 × 0.00133 = 93.33 MPa" (93.1), 1,780/2,014, up to 34 units; `rod-stretch` 648, 470 and 48 of 1,998 on three lines (up to 2.1 units); `axial-stress` 99/264 (2.5 units).
- **beams-bending**: `tip-deflection` 1,309 and 1,156 of 4,000 (3.8 units); `wind-base-stress` bare SI = MPa (all) and 847 of 4,000 (4.6 units); `rect-stress` 132/539 (3.1 units).
- **pressure-vessels**: `wall-thickness` 26/2,496 near-ties. Nothing else.
- **buckling**: `pressure-net-stress` "(3 − 1.41)×10⁶/(2π × 1.5 × 4×10⁻³) = 42.08 MPa" (42.18), 1,726/1,809, up to 70 units, and bare SI = MN, MPa on two lines; `euler-load` 155/440 (2.7 units); `buckle-or-crush` 90 and 87 of 270 (2.3 units).
- **materials**: `cryo-thickness` "1.19 − 0.676 = 0.515" (0.514), 332/792, up to 7.5 units; `skin-mass-area` 118/288 (3.4 units).
- **vehicle-loads**: `axial-line-load` 630/2,448 (2.4 units); `pressure-relief` "1070 − 187.5 = 882.0" (882.5), 177/1,350; `wind-alpha` 1,260 and 655 of 4,000 (3.9 units); `equivalent-load` 137/616; `loads-margin` 17/285; bare SI = kN or kN/m in all five.
- **vibrations-modes**: `f1-flight` 399/1,584 (2.5 units); `accumulator-freq` 1,021 of 4,000 (0.9); `f1-bending` 372 of 4,000 (0.23); `slosh-freq` 41/520; `mode-n-freq` 1/52.
- **fatigue-fracture**: `lbb-ratio` 94/245 (4.2 units) and bare meters = mm; `critical-crack` bare meters = mm (all 33).
- **mechanisms**: `pusher-force` three steps, 1,067, 964 and 1,162 of 4,000 (up to 3.3 units); `grid-fin-moment` 757 of 4,000 (2.5 units); `leg-force` 149/693 (1.8 units), bare SI = kN.

## Tools and files

- docs/proofread/arithmetic/c-flight-structures/check.ts (with latex.ts and lib.ts beside it): `bun check.ts <lesson-id> [problem-id …] [--cap N] [--noscaled]`. It builds the lesson from source in memory, so it needs no `bun run content` and does not race other agents on public/content. It evaluates every side of every printed equation: products of any length, fractions, roots, powers, logarithms, sines, `×10^n`, units. It reports a step that only holds after a power of ten or a unit factor as SCALED, with the units on each side. Default cap is 4,000 variants per problem; `--cap 20000` covers every grid in these two parts except `gimbal-angle` (551,124) and `governing-case` (317,520).
- It does not yet compare `\frac{a}{b} = \frac{c}{d}` part by part (`shock-mach`), and it learned the unit "g" and the factor 9.81 only while I was on aero-forces, so "m/s² = g" steps in the sixteen lessons above were not checked.
- Tool output for the sixteen lessons: gen-flight-a.txt, gen-flight-b.txt, gen-struct-a.txt, gen-struct-b.txt and baseline-arith2.txt in the same folder. Copies of the two edited files as I found them: 01-atmosphere.before.md, 02-aero-forces.before.md.
