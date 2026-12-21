# Finishing pass: batch flight-1

Files: content/04-flight/01-atmosphere.md, 02-aero-forces.md, 03-max-q.md, 04-supersonic-shocks.md, 05-rocket-stability.md, glossary-flight-2.yaml, and the drawings of those five lessons.
Tools: `docs/proofread/tools/arith.ts` (with `--approx`, `--body`), plus two scripts of my own that print several variants of a problem with the whole solution, and list every placeholder that prints trailing zeros its value does not need. "Variants" counts every combination of parameters that passes `require`.

## atmosphere

**Findings applied.** `consistency-vehicles-parts/spacecraft.md` single-place 2 (`karman-meaning`): "The Station has that speed" (7.8 km/s) → "The Station has about that speed, 7.67 km/s at its height". D6 (scale height 7–8.5 km) is only in the frontmatter `notes:`, which readers do not see and I may not edit; left. D5 (molar mass of air): the lesson quotes none.

**Last pass's edits checked.** `ambient-pressure-time` sits right in "The exponential atmosphere" (it needs $h = vt$ in the barometric formula and the time constant, both taught there) and nothing points to its old place. "roughly 200,000", "nearly all of its weather", the reworded `karman-meaning` solution and the "8,045 m = 8.05 km" step read well. One repaired: `ambient-pressure-time` had been given five figures, so 33 of its 54 variants printed zeros that claim precision ("τ = 14.000 s", "37.500 × 2.3026").

**Printed arithmetic.**
| Problem | Printed before | Printed now | False variants |
|---|---|---|---|
| `ambient-pressure-time` | "τ = 14.000 s", "37.500 × 2.3026 = 86.3 s" | "τ = 14 s", "37.5 × 2.303 ≈ 86.3 s" | 1 of 54 → 0 (trailing zeros 33 → 0) |
| think block, "Where space begins" | "9.8 × 100,000 ≈ 1 MJ", "½ × 7,800² ≈ 30 MJ" | "= 980,000 J, about 1 MJ", "≈ 30,400,000 J, about 30 MJ" | unit step missing in both |

The other two marks the tool still makes (`scale-height-worlds` "8,045 m = 8.05 km", `density-two-step` "0.297 kg/m³ = 297 g/m³") are unit steps written out, as the rulings ask.

**Other fixes.**
- Opening, and the line under the landmarks table: the 0.7 mm film was "roughly the thickness of a coat of varnish". A coat of varnish dries to 0.03 to 0.04 mm (Varathane's data sheet: 1.0 to 1.5 mil dry, 4 to 6 mil wet), about a twentieth of that. A credit card is 0.76 mm (ISO/IEC 7810). Now "roughly the thickness of a credit card", and "where the film on the globe came from".
- Opening: "A Falcon 9 is through most of that film in a minute" is true of the air's mass (about 8 km up, 65% of the air is below) but not of the film's thickness (8 km of 31). Now "has most of that air below it after a minute".
- "Karman line" in one alt text and in the `<title>` of `atmosphere-to-scale.svg` → "Kármán line", as everywhere else.

**Left.** Nothing.

## aero-forces

**Findings applied.** `consistency-vehicles.md` 10 / `falcon-recovery.md` 2: the paragraph under the `terminal-fall` figure now says the figure holds $C_D$ at its low-speed value, so the booster it opens with is still near 500 m/s a few kilometers up (I re-ran its model: 558 m/s at 4 km, 492 at 3 km), where a real one, with a larger $C_D$ above Mach 1, is down to about 300 m/s four or five kilometers up. I put it after the sentences that say what the two curves are, not straight after "The figure shows this", where "its booster" would have pointed at nothing. The lesson's own two "roughly 300 m/s" agree with the ruling. Starship belly-first at 300 kg/m² agrees with the ruling too.

**Last pass's edits checked.** `coefficient-comparison`'s solution reads right under both prompts. The number formats needed two repairs, below.

**Printed arithmetic.**
| Problem | Printed before | Printed now | False variants |
|---|---|---|---|
| `drag-deceleration` | β twice: "= 1086 kg/m²", then "22,000/1086.28"; area to six figures | one β, four figures, and ≈: "16,000/(1.4 × 10.521) ≈ 1086", "22,000/1086 ≈ 20.3 m/s² ≈ 2.06 g" | 46 of 9,247 → 0; every ≈ holds to one unit in the last figure (worst 0.99) |
| `subsonic-altitude` | "ρ = 0.43600", "≈" missing | "ρ = 0.436", "… ≈ 7.23 km" | 1 of 99 → 0 (trailing zeros 33 → 0) |
| worked example, drag on a Falcon 9 | "0.5 × 32,000 × 10.5 ≈ 170 kN" | "= 168,000 N ≈ 170 kN" | unit step missing |

`dynamic-pressure` is still marked by the tool ("500 Pa = 0.500 kPa"): that is the unit step written out.

**Other fixes.** "The slider sets the body's ballistic coefficient" → "The first slider": the figure has two.

**The skydiver.** The lesson's belly-down skydiver is 85 kg with $C_D A = 0.7$ m² (β = 121; the table rounds to 120), the usual textbook case. At sea level that gives 44 m/s, and at 4.5 km, where the density is 0.777 kg/m³, 55.4 m/s, which is the figure nonlinear-linearization uses. So the lessons do not disagree; only the altitude is unsaid. I left the lesson as it is. The glossary entry `terminal-velocity` is in `glossary-flight.yaml`, which belongs to flight-2: see "Changes needed in files that are not mine".

**Left.** Nothing.

## max-q

**Findings applied.** D2: the recap's "near 12 km, just after Mach 1" is now "near 12 km, at about Mach 1.5, seconds after it passes Mach 1". The body ("460 m/s is Mach 1.56"; "goes through Mach 1 shortly before Max-Q") already agreed. Nothing else in the lesson, its glossary entries or its drawing was computed from the old wording.

**Last pass's edits checked.** The scale height "6 to 8.5 km" (twice), 33 kPa all through, `maxq-expression` at the end of the first section (its derivation and the key box are both above it), ρ₀ given in both prompts of `toy-peak-q`, and `loadrelief-self`'s reordered solution under both prompts: all right, nothing undone.

**Printed arithmetic.**
| Problem | Printed before | Printed now | False variants |
|---|---|---|---|
| `toy-peak-q` | "1.225 × 7.5 × 7500/2.718 = 25.3 kPa" | "≈ 25,300 Pa = 25.3 kPa" | all 52 (pascals set equal to kilopascals) → 0 |
| `gust-load` | "2 × 0.05000 × 35,000 × 10.52 = 36.8 kN" | "2 × 0.05 × 35,000 × 10.521 ≈ 36,800 N = 36.8 kN" | all 3,003 on the unit, 183 on the last figure → 0 |
| `design-limit` | "2.718 × 25,000/(1.225 × 7000) = 7.93"; "1 + a/g₀ = 1.48" | both ≈, because e and a are rounded | 3 of 48 and 2 of 48 → 0 |
| check of Max-Q against the speed | "½ × 0.31 × 460² = 33 kPa" | "≈ 33,000 Pa = 33 kPa" | unit step missing |
| gust example | "≈ 37 kN"; "37 kN × 15 m, about 0.56 MN·m" | "≈ 37,000 N = 37 kN"; "37 kN × 15 m = 555 kN·m, about 0.56 MN·m" | unit steps missing |

New display-only values: `qPa` in `toy-peak-q`, `Nn` in `gust-load`. The tool still marks "25,300 Pa = 25.3 kPa" and the like: unit steps written out.

**Other fixes.** "it's the other way round" → "the other way around".

**Checked and left.** I re-ran the `max-q-ascent` figure's model: at its opening thrust-to-weight of 1.4 the peak goes from 15.0 kPa at 66 s and 8.5 km to 27.9 kPa at 63 s and 10.9 km for the real rocket ("a little sooner, higher up and taller" is right), and 80% throttle takes 30% off the peak ("roughly a third"), for 36 s ("about half a minute"). The drawing agrees with the text.

**Left.** Nothing.

## supersonic-shocks

**Findings applied.** None were needed: D2 names this lesson twice as right (Mach 1.5 at Max-Q in the opening, Mach 1.56 at 12 km in the example), and it now agrees with max-q's recap.

**Last pass's edits checked.** The 2.8/2.4 in the three solutions, the 10° wedge at 1.267 and 0.803 (recomputed: β = 39.31°, 1.2671, 0.8032, 1.6405), and `nose-self`'s two-part prompts with its rubric all read right. The number formats needed repairs, below.

**Printed arithmetic.**
| Problem | Printed before | Printed now | False variants |
|---|---|---|---|
| `shock-pressure` | "2.120 × 25 = 53.0"; "2.458 × 6 = 14.8" (it is 14.7) | "2.12 × 25 ≈ 53.0"; "2.458 × 6 ≈ 14.8" | 27 of 1,288 → 0 (322 lost a needless zero) |
| `shock-temperature` | "280 × 4.500/2.667 = 473" (it is 472) | "280 × 4.5/2.667 ≈ 473" | 9 of 99 → 0 |
| `oblique-pressure` | "1 + 2.8/2.4 (M²ₙ₁ − 1) = 9.167", with Mₙ₁ printed as 2.828, which gives 9.164 | the substitution is written out: "1 + 2.8/2.4 (2.8284² − 1) = 9.17" | 53 of 78 could not be reproduced from the printed Mₙ₁ (the tool cannot see this one) → 0 |
| `newtonian-nose` | "0.06031 × 34 × 21.24 = 43.5" (it is 43.6) | "0.06031 × 34 × 21.237 ≈ 43.5" | 52 of 864 → 0 |
| `shock-mach` | "2.900/5.900" | "2.9/5.9" | needless zeros in 8 of 39; none false |

**Other fixes.** Max-Q example: "the air warms by 80 K" → "by nearly 80 K" (217 K to 295 K is 78).

**Checked and left.** The table of shock ratios, the Mach angles, θ_max, the factor of "more than a hundred" at entry speed (122 at Mach 25) and every line of the two derivations, re-derived. The three drawings agree with the text (the wedge is drawn with θ = 15° and β = 32.2°, right for Mach 3).

**Left.** Nothing.

## rocket-stability

**Findings applied.** None name this lesson.

**Last pass's edits checked.** `gimbal-angle` and `divergence-time` sit right after the worked example that teaches them; no prose points to their old place. `ballast` in $m$, `divergence-time` in α, and "We'll see a little later" (the 1 to 2 calibers come two sections on) read right. One repair: the closing line added to `divergence-time` said a flight computer "goes round its control loop"; now "goes around", here and in the worked example.

**Printed arithmetic.**
| Problem | Printed before | Printed now | False variants |
|---|---|---|---|
| `gimbal-angle` | "1.189×10⁶/(4×10⁶ × 26) = 0.0114 rad = 0.655°" (0.0114 rad is 0.653°); N and the moment given with no numbers behind them | the moment in one line from the given numbers, "2 × 0.061087 × 26,000 × 63.617 × 12 ≈ 2,425,000 N·m", then "2,425,000/(6.5×10⁶ × 24) × 180°/π ≈ 0.891°" | 4,739 of 14,147 sampled on the degrees, 473 on the radians → 0 (all 519,351 variants checked: worst 0.67 and 0.85 of a unit in the last figure) |
| `divergence-time` | "k = 2 × 15,000 × 10.52 × 8 = 2,530,000" (it is 2,520,000), then "√(1.15×10⁷/0.8×10⁸) = 0.378" (it is 0.379) | "k = 2 × 15,000 × (π × 3.66²/4) × 8 = 2.5250×10⁶", "λ ≈ 0.1777", "≈ 3.90 s" | k line 629, λ line 1,323, last step up to 3.4 units off in 4,217 of 9,639 → 0 (worst 0.74) |
| worked example | "… × 10.5 = 41 kN"; "41 kN × 15 m = 0.62 MN·m" | "≈ 41,000 N = 41 kN"; "= 615 kN·m, about 0.62 MN·m" | unit steps missing |
| `static-margin` | "45 − 43.10 … = 0.500 calibers" | "45 − 43.1 … = 0.5 calibers" | needless zeros in all 2,704; none false |
| `cp-weighted`, `ballast` | "39.00 cm"; "49.50 − 44.50" | "39 cm"; "49.5 − 44.5" | needless zeros in 259 of 864 and all 63; none false |

`gimbal-angle` has three new display-only values (`arad`, `Mnm`, `NkN`). Its solution is rewritten around the one product, because rounding N, then the moment, then the radians cannot be made to agree at any sensible number of figures. The sideways force it used to print is now in the closing sentence ("the aerodynamic force, which is about 200 kN here").

**Other fixes.** "goes round nose first" → "goes around"; "built the wrong way round" → "the wrong way around".

**Checked and left.** The `cp-cg-stability` figure has the draggable CG and the fin slider the text describes; the drawing turns each rocket the right way.

**Left.** Nothing.

## glossary-flight-2.yaml

Read in full against the five lessons; every formula checked (I re-derived the heat load and the Allen–Eggers results). Last pass's edits (`oblique-shock`, `center-of-pressure`, `blunt-body`, `peak-deceleration`) are right. No finding asks for a change, and I made none.

Checks: `bun run check --lesson` on each of the five lessons, and `--part flight`: 0 errors, 0 warnings.

## Changes needed in files that are not mine

1. `content/04-flight/glossary-flight.yaml` (flight-2), entry `terminal-velocity`. Its 44 m/s is right for what it assumes: β = 120 kg/m² (85 kg, $C_D A = 0.7$ m²) in sea-level air. The same body falls at 53.6 m/s at 4 km (0.819 kg/m³) and 55 m/s at 4.5 km (0.777), which is nonlinear-linearization's 55.4 m/s with its $k = 0.0032$ m⁻¹ (0.777 × 0.7/(2 × 85)). So neither number is wrong; the entry only has to say both. flight-2's report keeps the 44 as it stands.
   - Old: `Rough sea-level values are about 44 m/s for a skydiver falling belly-down, about 200 m/s for a Falcon 9 first stage falling engines first, and 7 m/s for a capsule under parachutes.`
   - New: `Rough sea-level values are about 44 m/s for a skydiver falling belly-down (about 54 m/s in the thinner air at 4 km, where a jump begins), about 200 m/s for a Falcon 9 first stage falling engines first, and 7 m/s for a capsule under parachutes.`
2. `content/02-math/12-nonlinear-linearization.md` (math-2), optional, to say the same thing from the other side.
   - Old: `Let's try it on a skydiver, for whom $k$ is about $0.0032\,\text{m}^{-1}$:`
   - New: `Let's try it on a skydiver a few kilometers up, for whom $k$ is about $0.0032\,\text{m}^{-1}$:`

## Needs a decision

Nothing. The editor's open question about `nose-self` (one problem, two-part prompts) needs none: it reads well as it is, and it is the only way to keep one rubric.

## Summary

- Finished: all five lessons and the glossary. Not finished: none.
- Consistency findings applied: 3 (the Station's speed in atmosphere; the terminal-fall figure's constant $C_D$ in aero-forces; Max-Q's Mach number in max-q). The others that name these files either agree already or are only in author notes.
- Edits of the last pass repaired: 5 (`ambient-pressure-time`, `drag-deceleration` and `subsonic-altitude` had too many figures; `oblique-pressure` could not be followed from its printed Mₙ₁; "goes round" in `divergence-time`).
- Problems whose printed arithmetic was fixed: 12 (`ambient-pressure-time`, `drag-deceleration`, `subsonic-altitude`, `toy-peak-q`, `gust-load`, `design-limit`, `shock-pressure`, `shock-temperature`, `oblique-pressure`, `newtonian-nose`, `gimbal-angle`, `divergence-time`), and 4 more lost needless zeros (`shock-mach`, `static-margin`, `cp-weighted`, `ballast`). Worked examples and prose: 8 lines.
- No problem's id, answer, unit, level, tolerance, params, cases or require was changed.
