# Finishing pass: batch flight-2

Files: content/04-flight/06-ascent-trajectories.md, 07-lab-ascent-sim.md, 08-reentry.md, 09-reference-frames.md, glossary-flight.yaml, and the seven drawings of those lessons.
Tools: `docs/proofread/tools/arith.ts` (with `--approx`, `--body`) before and after, small scripts of my own that go through every variant of a problem, and for the lab the lab's own model (`src/widgets/labs/_ascent-model.ts`) run with `bun`. "Variants" counts every combination of parameters that passes `require`, unless a sample size is given.

## ascent-trajectories

**Findings applied.** N7 (altitude is $h$ outside the Orbits part): the hints of `effective-gravity` and `turn-rate` wrote $r = R + z$, now $r = R + h$.

**Last pass's edits checked.** All read in place: the $dm/dt$ note in the key box, `turn-rate` moved into "Turning the path" (it needs only the turning equation taught just above it), "about ten seconds after liftoff", the `kick-growth` prompt, "by the time it lights", the rubric and solution of `trajectory-self`. All right; none repaired.

**Finished from the editor's list.** `effective-gravity` now shows the centripetal term as a number before subtracting it (new display-only value `cent`).

**Printed arithmetic.**
| Problem | Printed before | Printed now | False variants |
|---|---|---|---|
| `kick-growth` | "9.81/5 = 1.96", "0.5 × 2.5^1.96 = 3.02°" (it gives 3.013) | "9.81/5 = 1.962", "0.5 × 2.5^1.962 ≈ 3.02°" | 291 of 484 → 0 (worst was 5 units in the last figure) |
| `effective-gravity` | the last line gave the answer without the numbers it came from | both numbers and the difference, as in "8.6943 − 1.3292 = 7.37 m/s²" | not checkable → 0 of 76 |

The mark the tool still makes on `effective-gravity` ("6,371 km + 100 km = 6,471,000 m") is a unit step written out. All prose calculations recomputed: right.

**Other fixes.** "going round a circle", "go round a circle", "all the way round" → "around". Both drawings read against the text: nothing to change.

**Left.** Nothing.

## lab-ascent-sim

**Findings applied.**
- vehicles 20 (falcon9-ascent D2): the opening's 10.5 km/s now says it is with the engines' vacuum $I_{sp}$, and that the staging lesson got 10.3 with the first-stage average.
- vehicles 22 (falcon9-ascent D6, other-launchers D1): a sentence after the "healthy design" handover figures says why 2.7 to 2.9 km/s is faster than the 2 to 2.5 km/s the last lesson gives for a real Falcon 9 (the lab's stage burns all 411 t, a real one keeps some to fly home).

**Last pass's edits checked.** All right; none repaired. One sentence nobody had caught: the level-off time was explained as the moment the pitch "reaches zero, which is level flight". Zero pitch is the stage *pointing* level, and the path is usually still climbing or falling then. Now "which means the stage is pointing level".

**What the lab is said to show, checked by running its model.** Every number quoted in the lesson agrees: ideal 10,462 m/s at 15 t; stage-1 burn 152 s; the straight-up flight (MECO 117 km, apogee 640 km, gravity 3,432 m/s, of which stage 1 1,482); the 4° and 3.5° failures; the 2° orbit of 352 × 448 km with 9,790 m/s spent; the ranges of $\theta_2$ that reach orbit at 300, 350 and 400 s; the 399 cells of the sweep, with 81, 65, 5 and 0 orbits at 5, 15, 20 and 22 t; the optimizer's 1,478 m/s and 151 × 649 km; the 0.14 km/s to circularize. One comparison was rounded the wrong way: the optimizer beats the budget by 9.4 + 0.28 − 9.44 = 0.24 km/s, printed "about 0.3", now "about 0.25".

**Printed arithmetic.**
| Problem | Printed before | Printed now | False variants |
|---|---|---|---|
| `vertical-gravity-loss` | "9.807 × 139.1 = 1365" (it gives 1364.2), and rounded values in the two lines above | $g_0$ as 9.80665, $\dot m$ to five figures, $t_b$ to 0.1 s, the loss to 1 m/s, ≈ on the last two lines | of 20,336: 1,840, 2,737 and 5,074 on the three lines → 0, 0, 0 |
| prose, think block of "Fly it" | "9.8 × 152 ≈ 1.5 km/s" (the product is in m/s), compared in the next sentence with "1,480 m/s" | "≈ 1,490 m/s" | fixed text |
| `vertical-gravity-loss`, closing paragraph | "about 1,495 m/s" for the lab's stage | "about 1,494 m/s" (9.80665 × 152.38 = 1,494.4) | fixed text |
| `stage1-ideal-dv` | "311 × 9.807 = 3050", "3050 × ln(3.535) = 3852" (it gives 3851.3) | "311 × 9.80665 = 3049.9", "3049.9 × ln(3.5355) = 3852" | 1 of 5 → 0 |
| `upper-stage-gravity-loss` | "9.37 × 310 × sin 5.5° = 279" (it gives 278.4) | $g$ to four figures: "9.374 × …" | 149 of 1,584 → 12, all on a rounding tie (worst 0.52 of a unit) |
| `payload-trade` | "3050 ln(…) + 3413 ln(…) = 12,884" (they give 12,884.5; the second line 12,226.1 for 12,225) | 3049.9 and 3412.7 | 9 of 9 and 8 of 9 → 0 |

In `payload-trade` the loss can differ by 1 m/s from the difference of the two totals printed above it (658 against 659), so the sentence now says "loses about".

**Left.** Nothing.

## reentry

**Findings applied.**
- vehicles 8 / starship D1: the belly-first ship now has 450 m² (its side, 9 m by 50 m), $C_D$ 1.1 and $\beta$ about 300 kg/m² (it was 300 m², 1.3 and 380), and what follows from it: 20 times lower than nose-first (was 15), the peak 21 km higher (was 19), the heating smaller by 4.5 (was 3.9). Nose-first stays "about 5,900", as starship D1's replacement has it, because this table is for a ship of 150 t (150,000/(0.4 × 63.6) = 5,895); the 5,500 in the rulings is the 140 t ship of starship-flight, which now prints it. Searched the lesson, `reentry-self`, both glossaries and the three drawings for anything else built on the old numbers: nothing.
- vehicles 7 / shuttle-history D1: the Shuttle's peak deceleration "within about 3 g" → "about 1.5 g". It made one other sentence false: "Crewed entries are flown … to bring the peak down to 3 to 8 g" → "Crewed capsules are flown …".

**Last pass's edits checked.** `allen-eggers-expression` (now in "The peak deceleration") and `corridor-angle` (now in "A capsule at six degrees", after the caveat its solution points back to) sit where they belong, and nothing points to their old places. The other claims checked again with the figure's own model (`_flight2-entry.ts`, run only): at 1° the true peak is 2.6 to 3.2 times the formula's and at 2° 1.5 to 1.8 times; 8.5 and 9.2 g at 1° and 2° for $\beta$ = 400; every ballistic entry at 11 km/s and 4° or less skips out. None repaired.

**Printed arithmetic.** The scanner cannot read a line with $2e$ (Euler's number) or a root followed by a number, so it called `peak-g`, `corridor-angle` and `heat-flux` clean; I went through all their variants with a script.
| Problem | Printed before | Printed now | False variants |
|---|---|---|---|
| `corridor-angle` | "2e × 7500 × 10 × 9.81 / 7800² = 0.06572" (it gives 0.06575) | 9.80665 for $g_0$, twice | 23 of 28 → 0 (16 were off by more than a unit) |
| `peak-g` | "82.1 m/s² = 8.38 g₀" with $g_0$ = 9.81 (it gives 8.369) | "82.15 m/s² = 8.38 g₀", $g_0$ = 9.80665 | 89 of 270 → 3, on rounding ties |
| `heat-flux` | "1.74×10⁻⁴ √(…) × 5000³ = 68.1 W/cm²" (that product is 681,000 W/m²), density to three figures | "= 681,000 W/m² = 68.1 W/cm²", density to four figures in the prompt too (new display-only value `qSI`) | unit step missing in 275 of 275, and 42 of 275 off → 7, on ties |
| `peak-altitude` | "7 × ln(1.225/0.00103) = 49.5" (it gives 49.57) | the density to four figures | 212 of 2,896 → 28, on ties (worst 0.53 of a unit) |
| `entry-energy` | "½ × 7000² = 24.5 MJ/kg"; "5.9 times" TNT's 4.2 MJ/kg (24.5/4.2 = 5.8) | "= 24.5×10⁶ J/kg = 24.5 MJ/kg"; "5.8 times" (the display-only `tnt` divides by the 4.2 it prints) | 11 of 11 → 0; 4 of 11 → 0 |
| prose, "Thirty megajoules per kilogram" | "½ (7,670)² = 29.4 MJ/kg" | "= 29.4×10⁶ J/kg, or 29.4 MJ/kg" | |
| prose, first sentence | 7.7 km/s and "about 29 MJ" (½ × 7.7² = 29.6) | 7.67 km/s, the speed the next section uses | |
| worked example, capsule at 6° | $\rho^*$ = "6.0×10⁻³", then "ln(205)" (1.225/0.0060 = 204) | "5.97×10⁻³" | |

What the scanner still marks in `entry-energy`, `heat-flux` and `wall-temp` are unit steps written out.

**Other fixes.** "sounds the wrong way round" → "around". `heat-flux`: "would raise this by √2 … raise it by 8" → "by a factor of √2 … by a factor of 8". The three drawings read against the text: nothing to change.

**Left.** The $\mu$ for viscosity in the collapsed derivation, as the editor argued: it is defined on the spot, and the lesson never uses the gravitational parameter.

## reference-frames

**Findings applied.**
- earth-orbits D2: `inclination-from-azimuth` launched Vandenberg north-east to due east, over California. The Vandenberg case is gone (a change to `cases`, which the finding requires); three sites and 30 variants remain. The Vandenberg row of `surface-speed` stays, because that problem only asks how fast the ground moves.
- earth-orbits D4: the Cape's ground speed is 409 m/s in the opening, the table, "A turning Earth", `frames-self` and the recap. The worked example really does give 408 with its spherical Earth of 6,371 km, so that line stays and the next sentence says where the difference comes from: "On the real, slightly flattened Earth the Cape is about 10 km farther from the axis than on our sphere, which adds 1 m/s and gives the 409 m/s we started the lesson with." (WGS-84 at 28.56°: 5,606.3 km from the axis against 5,595.8 km, so 408.8 against 408.1 m/s.) `surface-speed` states 6,371 km in its prompt, so its Cape variant still answers 408.
- Notation: $A_z$ for azimuth, $\phi$ for latitude and $\omega_E$ are already what the rulings ask for.

**Last pass's edits checked.** Only `frames-self` was changed: rubric and solution read right under either prompt. None repaired. All eight problems sit in the sections that teach them.

**Printed arithmetic.** Read by eye as well as scanned, two variants of every problem and every calculation in the prose: all true, before and after. Nothing to fix.

**Other fixes.** "round" → "around" in eight places ("going round the Sun", "a quarter of the way round the world", "round a circle" four times, "swings round once", "carried round the circle") and "the other way round" → "the other way around". Both drawings read against the text (directions of rotation, angles, labels): nothing to change.

**Left.** Nothing.

## glossary-flight.yaml

All 12 entries read, the facts they share with the atmosphere and aero-forces lessons compared (tables of $C_D$ and $\beta$, scale height, troposphere), and their numbers recomputed (scale heights, the standard-atmosphere table against the 1976 model, the errors of the 7 km exponential, the terminal velocities, the unit conversions): right.

**Findings applied.** The findings that name this file call it right (the density at 100 km, the range of the scale height, $q = \tfrac12\rho v^2$, $C_D$); nothing to change. No molar mass of air and no Starship number appears in it.

**Last pass's edits checked.** `terminal-velocity`, "about 44 m/s" for the skydiver: right for the $\beta$ of 120 kg/m² in the same file (43.8 m/s).

**Other fixes.** `troposphere`: "all of its weather" → "nearly all of its weather", as the atmosphere lesson has said since the last pass.

**Left.** The `aka` lists print raw underscores ("C_D", "C_L", "A_ref") in the pop-up. The editor raised this: about 30 lists across the course have it, and it needs one decision for all of them.

## Summary

- **Not finished:** nothing. All four lessons and the glossary are done; `bun run check --lesson <id>` for each and `bun run check --part flight` give 0 errors and 0 warnings. The seven drawings needed no change.
- **Protected fields:** the only one touched is the Vandenberg case of `inclination-from-azimuth`, which finding D2 requires. New display-only values: `cent` (`effective-gravity`) and `qSI` (`heat-flux`); `tnt` (`entry-energy`), also display-only, now divides by the 4.2 printed beside it.
- **Files that are not mine:** nothing is needed. The two optional edits of other-launchers D6 (the gravity-turn figure's caption and the comment in `_flight2-ascent.ts`) were already made by someone else when I looked.
- **For the other batches:** `arith.ts` prints "ok" for a problem even when it could not read some of its lines. Here it skipped every line with $2e$ (Euler's number) and a root followed by a number (`\sqrt{…} 5000^3`), and three problems it called clean were not. `--skipped` lists what it did not evaluate; any line there that is all numbers needs checking by hand.
- **Needs a decision:** how `aka` lists with underscores ("C_D", "I_sp") should print in the glossary pop-up, about 30 lists across the course.
