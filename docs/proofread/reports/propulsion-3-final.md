# Finishing pass: batch propulsion-3

Files: `content/03-propulsion/12-engine-cooling.md`, `13-solid-hybrid.md`, `14-electric-propulsion.md`, `15-throttling-gimbaling.md`, `16-design-an-engine.md`, `glossary.yaml`, and the nine drawings those lessons show.
(Written as I go; a lesson's section is added when the lesson is finished and its check passes.)

How the counts were made: `docs/proofread/tools/arith.ts`, before and after, with `--approx` in the after-scan so that every ≈ line is also tested (it must hold to one unit in the last figure shown). "Unit step" means the line was right but jumped a power of ten, for example N = kN.

## engine-cooling: finished

**Consistency findings.** None names a passage of this lesson. The heat flux stays $q$ here (ruling on N5).

**Last pass's edits.** Four; all read in place and all right. Nothing repaired.

**Editor's leftovers.** `flux-area-scaling` uses ε for the area ratio and a later section uses ε for the emissivity: left, as RULINGS keeps ε's several uses and the two never meet. "The think block says": left, the phrase is used across the course.

**Printed arithmetic.**

| Where | Printed before | Printed now | False variants before → after |
|---|---|---|---|
| `wall-temperature`, flux line | (3450 − 400)/(5.50×10⁻⁵) = 5.54×10⁷ (it is 5.55) | (3450 − 400)/(5.5000×10⁻⁵) ≈ 5.545×10⁷; the sum of resistances to five figures, the flux to four | 3,486 of 13,471 sampled → 0 |
| `wall-temperature`, last line | 3050 − 5.09×10⁷/25,000 = 1015 (it is 1014); up to 6 K off | the flux to four figures and the temperature to the kelvin, with ≈ | 12,913 of 13,471 sampled → 0 |
| `hc-required`, wall temperature | 725 − 3.48×10⁷ × … = 638.1 (638.0) | the flux as the exact product, ≈ for the temperature | 1,778 of 4,801 → 0 |
| `hc-required`, last line | 3.24×10⁷/(639.3 − 150) = 66.2 kW/(m²K): unit step missing, and 749 of them also off in the last figure | … ≈ 66,200 W/(m²K) = 66.2 kW/(m²K) | 4,801 of 4,801 → 0 |
| `fuel-as-coolant` | fuel flow and heat load to three figures; the prompt printed 29.3 MW where the problem used 29.25 | the heat load as it is used (29.25), the fuel flow to four figures, ≈ | 133 of 441 → 0 |
| `radiative-wall` | = with σ rounded to 5.67 | ≈ | 3 of 76 → 0 |
| worked example, hot and cold face | 3400 − 3.98×10⁷/15,000 = 3400 − 2650; 250 + 398 = 650 | ≈ in both | |
| worked example, nickel wall | 3150/11.67×10⁻⁵ = 27 MW/m² (no bracket, no unit step) | 3150/(11.67×10⁻⁵) = 2.7×10⁷ W/m², or 27 MW/m² | |
| think block on radiating walls | (4×10⁷/4.54×10⁻⁸)^{1/4} | bracket around the divisor, both lines | |

The scanner still lists `hc-required` as `scaled`: that is the new unit step itself, 66,200 W = 66.2 kW, with both units printed.

**Drawings.** `engine-cooling-wall-profile.svg` and `engine-cooling-methods.svg` read against the text and the profile's coordinates recomputed (750 K, 650 K, 250 K, 84 / 3 / 13%): they agree. Not changed.

**Left.** Nothing.

Check: `bun run check --lesson engine-cooling` 0 errors, 0 warnings.

## solid-hybrid: finished

**Consistency findings: 3 applied** (engines report).
- 15: comparison table, liquid $I_{sp}$ "≈ 310–450 s" → "≈ 310–465 s".
- 25 (marked optional there): `burn-rate`, `a: {range: [3, 8]…}` → `[3, 5]`. **This is a change of `params`**, made because the lesson says 5 to 15 mm/s and the old range reached 25. The largest rate is now 15.8 mm/s. The number of variants goes from 990 to 450.
- N8: `tube-progressivity`, the area of the tube $2\pi rL$ → $2\pi(r_0 + w)L$, in the hint and in the solution, which now also says what $L$ and $w$ are ($r$ is the burn rate in this lesson).

**Last pass's edits.** Four; the re-derived balance line, the rubric and the opening line of `choose-propulsion` are right. One repaired: "through 25 mm of propellant … a motor of this size", when the example gives no size (the editor left it) → "through, say, 25 mm of propellant … a motor of that size".

**Printed arithmetic.**

| Where | Printed before | Printed now | False variants before → after |
|---|---|---|---|
| `tube-progressivity` | 3.18^{1/(1−0.3)} = 5.23 (it is 5.22) | (35/11)^{1/(1−0.3)} = 5.23, from the exact radii | 205 of 455 → 0 |
| `equilibrium-pressure` | 1.838^{1/(1−0.3)} = 2.38 (2.39) | ≈ | 68 of 1,320 → 0 |
| `burn-time-from-code` | 1020/350 = 2.93 (the impulse was 1,024) | 1024/350 = 2.93; the impulse is always a whole number and is now printed whole, in the prompt too | 2 of 48 → 0 |
| `area-sensitivity` | ratio 1.072, then "about 7.22%" | ratio 1.072, "about 7.2%", so the percentage can be read off the ratio | not seen by the scanner |

**Also fixed.** `burn-time-from-code` printed "A F32 motor", "A H128 motor": now "A motor marked F32". `choose-propulsion`: the rubric asks for at least one quantitative comparison and neither model answer had one; each now has one ($I_{sp}$ ranges from the lesson's own table; one Shuttle booster, more than 10 MN, against its main engines at 1.9 MN each, the thrust lesson's figure).

**Drawings.** `solid-hybrid-mass-balance.svg`: its title, and the same text as alt text in the lesson, printed `A_b`, `rho_p A_b r`, `A_t` and `p_c A_t over c-star`; both now say it in words. Labels untouched. `solid-hybrid-star-grain.svg`: the three perimeters recomputed from the paths (701.3, 702.6, 705.1 mm) and right; not changed.

**Left.** Nothing.

Check: `bun run check --lesson solid-hybrid` 0 errors, 0 warnings.

## electric-propulsion: finished

**Consistency findings: 11 applied** (engines report), and the two letters for the elementary charge.
- 2: 4,500 s is now "just past the top of gridded-ion-engine territory".
- 3 and 21: table row for monopropellants, "≈ 220–235 s, 1 N to hundreds of N" → "≈ 200–235 s, 1 N to a few kN".
- 4: "the gas is thousands of degrees hot" → "the gas is at 1,000 to 3,500 K".
- 5: the spiral makes "a thousand or more" turns, not "hundreds": in the alt text, and in the title and the bottom label of `electric-propulsion-spiral.svg`. (By N = (v₁⁴ − v₂⁴)/(8πμa) it is about 3,400 at the lesson's 10⁻⁴ m/s².) The longer label is 597 units wide in the course's font and still fits the 680-unit drawing where it stood.
- 9: NSTAR takes 2.3 kW, not 2.5; the example below it now gives 0.09 N instead of 0.10, and the next sentence, "so we're close", became "just what the formula gives" (90 mN measured).
- 11: the spiral has "five to ten times" the exhaust velocity, in the text and the caption. Followed through to the second prompt of `why-not-launch-electric` ("Electric thrusters have ten times the $I_{sp}$") and to the paragraph on the two jumps in the table ("another factor of ten" → "of five to ten"; and the first jump, "three or four" → "three to five", since 320/70 = 4.6). The friend's "ten times more efficient" is a quotation about ion engines and stays.
- 12: `propellant-saving`, `isp: {range: [1500, 3000]…}` → `[1500, 2500]`. **This is a change of `params`**, required by the ruling; 7,488 variants become 5,148.
- N2: the clause saying that the systems lessons use $\alpha$ for the inverse. N4: $P_{jet}$ → $P_\text{jet}$, five places. N5: $m_\text{prop}$ → $m_p$.
- $q$ is the charge of an ion in general and $e$ the constant: Dawn's example now says $q = e = 1.602\times10^{-19}$ C, and the solution of `ion-exhaust-velocity` says that a single charge means $q = e$.
- N11 ($E$ for the orbital energy): left, as the ruling says.

**Last pass's edits.** The sentence on 50 to 65 and 35 to 45 mN/kW recomputed and right; the move of `propellant-saving` to "Small thrusters" is right and nothing in the prose points to its old place. Nothing repaired apart from its printed difference (below).

**Printed arithmetic.**

| Where | Printed before | Printed now | False variants before → after |
|---|---|---|---|
| `burn-duration`, time | 45.2 × 24,520/0.280 = 3,950,000 s (it is 3,958,000); 251 × 18,630/0.060 = 7.80×10⁷ (7.79) | the propellant mass to four figures and $v_e$ to five, ≈ | 4,647 of 15,000 sampled → 0 |
| `burn-duration`, propellant | 900(1 − e^{−2500/24,520}) = 87.3 (87.2) | ≈, four figures | 516 of 15,000 sampled → 0 |
| `burn-duration` and `thrust-from-power`, $v_e$ | 2200 × 9.807 = 21,570 (21,575) | 2200 × 9.8067 = 21,575 | 929 of 15,000 sampled and 228 of 2,964 → 0 |
| `thrust-from-power`, thrust | 900/37,270 = 0.0242 (0.0241) | $v_e$ to five figures | 76 of 2,964 → 4 rounding ties |
| `ion-exhaust-velocity`, ion mass | argon: 39.95 × 1.661×10⁻²⁷ = 6.634×10⁻²⁶ (it is 6.636) | 39.95 × 1.6605×10⁻²⁷ ≈ 6.634×10⁻²⁶, and 1.6605 in the hint | 26 of 39 → 0. **The scanner did not see this one**, see "The scanner" at the end |
| `ion-exhaust-velocity`, speed | √(…) = 21.0 km/s: unit step missing | = 21,000 m/s = 21.0 km/s | 39 of 39 → 0 |
| `propellant-saving` | 63.6 − 8.9 = 54.6 (54.7) | 63.6 − 8.9 ≈ 55 | 1,972 of 7,488 → 0 |
| `spiral-dv` | 7562 − 6900 = 0.661 km/s (662 m/s) | ≈ | 10 of 525 → 0 (not seen by the scanner) |
| prose: Dawn's ion speed, best $v_e$, Starlink's $v_e$ | √(1.62×10⁹) ≈ 40 km/s and two more without the unit step | ≈ 4.0×10⁴ m/s = 40 km/s; ≈ 4.4×10⁴ m/s = 44 km/s; ≈ 24,500 m/s | |

In `burn-duration`, seconds to days misses one unit of the last figure by a hair (worst 1.07) in 5 variants per thousand: rounding ties, left.

The scanner still lists as `scaled` lines that print both units (0.0612 N = 61.2 mN) and the ≈ between seconds and days: not faults.

**Also fixed.** 790 m/s is "about 80 s" of $I_{sp}$ (it is 80.6).

**Drawings.** `electric-propulsion-ion-grids.svg` agrees with the text. `electric-propulsion-spiral.svg`: radii, the ellipse and the two burns (2.40 and 1.46 km/s) recomputed and right; only the number of turns changed.

**Left.** The frontmatter note "No figure." (not shown to readers, and the brief allows no edit there).

Check: `bun run check --lesson electric-propulsion` 0 errors, 0 warnings.

## throttling-gimbaling: finished

**Consistency findings: 1 applied**, and one optional one.
- Engines 1: the note no longer says "and not 338"; it says 300 kN is "somewhat less than 338", that either is more than the 275 kN the stage weighs, "and later lessons keep the round 338 kN".
- Optional (vehicles report, Saturn/Apollo): the lunar module's descent engine "could be throttled continuously down to about 10%" → "could be throttled down to about 10%", since the band between about 65 and 92% was avoided.
- N20 (the lever arm $l$): left, as the ruling says.

**Last pass's edits.** `injector-stiffness` in "Turning the engine down", the 70% sentence and the TEA-TEB hyphens read in place: right. Nothing repaired.

**Printed arithmetic.**

| Where | Printed before | Printed now | False variants before → after |
|---|---|---|---|
| `differential-equivalent` | 2 × 0.0175 × 8/0.8 = 0.349 (it is 0.350) | 2 × 0.01745 × 8/0.8 ≈ 0.349 | 426 of 1,330 → 0 |
| `ullage-settling-time` | √(2 × 2/0.113) = 5.96 (5.95) | the acceleration to four figures, ≈ | 795 of 8,073 → 0 |
| `gimbal-torque` | 40% × 30 kN = 12,000 N: unit step missing; 209.4 × 3 = 628.3 (628.2) | = 12 kN = 12,000 N; ≈ 628 | 105 of 105, and 41 of them also in the torque → 0 |
| `gimbal-pitch-accel` | 314.2/9500 = 0.0331 rad/s² = 1.89 °/s² (0.0331 is 1.90°) | 314.15/9500 ≈ 0.03307 rad/s² ≈ 1.89 °/s² | 114 and 7 of 504 → 0 |
| `hover-check` | 40% × 845 kN = 338,000 N: unit step missing; (12,000 − 12,120)/1236 = −0.0979 (−0.0971) | = 338 kN = 338,000 N; ≈ for the weight; the acceleration to 0.01 m/s² with ≈ (its tolerance is 0.05) | 21 of 21, 10 and 1 → 0 |
| worked example | 4,175 × 3.0 = 12,500 (12,525) | ≈ | |

Two display-only values were added (`FkN` in `hover-check` and in `gimbal-torque`). The scanner still lists the two unit steps as `scaled`; both units are printed.

**Also fixed.** "the other way round" → "around". Model answer of `landing-engine-demands`: "The pumps run away from their design point" → "run far from" (pumps that run away overspeed, which is not what is meant). Last sentence of `differential-equivalent`: a small gimbal angle "does more than a large difference in throttle" → "does as much as", which is what the problem has just computed.

**Drawings.** Both read against the text: the lever arms are drawn to 10 m and 1 m on the same scale, and the labels agree with the think block. Not changed.

**Left.** `hover-check` defines `veh` and never prints it (the editor's decision; nothing wrong for the reader). "About ±8°" as the limit of gimbals: hedged as typical, left.

Check: `bun run check --lesson throttling-gimbaling` 0 errors, 0 warnings.

## design-an-engine: finished

**Consistency findings: 1 applied.**
- Engines 19: where the lesson introduces the effective $\gamma$, it now says in a parenthesis that it's a little below the gas's own $\gamma$, "about 1.15 to 1.25 for hot exhaust", because it also counts the heat given back by recombination in the nozzle.

**Last pass's edits.** Read in place: the move of `sea-level-isp-calc` ahead of "Your sea-level engine", the 4.5 m circle, the hand check of $c^*$ in the mixture-ratio step, the pointer to the practice problem, the model answer with $\varepsilon$ about 43 and 60. All right; nothing in the prose points to the old place. Nothing repaired.

**Printed arithmetic.**

| Where | Printed before | Printed now | False variants before → after |
|---|---|---|---|
| `exit-diameter` | 10 cm × √10 = 0.316 m: unit step missing | = 31.6 cm = 0.316 m | 899 of 899 → 0 |
| `isp-from-cstar-cf` | 1780 × 1.63/9.807 = 295.9 (it is 295.85) | ≈ | 70 of 506 → 0 |
| `sea-level-isp-calc`, $I_{sp}$ | 1842 × 1.721/9.807 = 323.3 (323.2) | ≈ 323, and the vacuum value to three figures as well | 42 of 92 → 0 |
| `sea-level-isp-calc`, penalty | 15 × 1.013/260 = 0.0585 (0.0584) | ≈ | 5 of 92 → 0 |
| `cstar-from-gas` | √1.128 × (2/2.128)^8.313 = 0.6342 (0.6341) | ≈ | 1 of 3 → 0 |
| worked example | √(371.2 × 3678)/0.634 = 1,842 (1,843 from the first form); 18.9 × 5 = 94 (94.5) | ≈ in both | |

`throat-size`: its closing mass flow is now ≈ and to three figures, because the area beside it is rounded. One display-only value was added (`Decm` in `exit-diameter`). The scanner still lists `exit-diameter` and `throat-size` as `scaled`; both units are printed.

**Also fixed.** "sends you round again" → "around", in the caption and in the drawing. The alt text and the drawing's title (a tooltip on the page) printed `T_c`, `p_e over p_c`, `C_F`, `I_sp`: now in words. An 18.9 cm throat was "about the size of a dinner plate", which is about 27 cm: now one "that a dinner plate would cover", as nozzle-flow says.

**Left.** "Every relation comes from nozzle performance or combustion": the editor's decision, left.

Check: `bun run check --lesson design-an-engine` 0 errors, 0 warnings.

## glossary.yaml: finished

All five entries re-read against the lessons. Nothing to change. `bun run check --part propulsion` (after the last edit of this batch): 0 errors, 0 warnings.

## The label "wall 0.8 mm": NOT applied, needs its owner

The coordinator asked for this one while I was working. There is no `cooling-wall-temperature.svg`: it is the interactive figure `src/widgets/propulsion/cooling-wall-temperature.tsx`, on the list of batch fig-propulsion-b, whose report was still being written at 17:00 on 21 December. So I did not edit it. The change below was tried on a private copy only.

Cause: labels are centered on their `y`, and this one stands at 248 in a drawing 250 high. Its box ends about 4 units below the edge at full size, and about 7 on a phone, where the lettering is enlarged and also touches "gas film" and "coolant film" above it.

| Line | Old | New |
|---|---|---|
| 48 | `const H = 250;` | `const H = 262;` |
| 109 | `<Label x={x2 + wallPx / 2} y={248} size={10.5} color={C.muted}>` | `<Label x={x2 + wallPx / 2} y={251} size={10.5} color={C.muted}>` |

`H` is used only for the drawing's height. Looked at with `svg-shot.ts`: 0.8 mm at full size, and 0.8 and 0.3 mm with phone lettering. The label is inside the frame and clear of the row above. I have not seen it in the page itself.

Seen on the way, for the same owner: with a 0.3 mm copper wall the label "694 K" is struck through by the dashed line of the service limit.

Drawings of my own batch looked at with the same tool: `engine-cooling-wall-profile`, `engine-cooling-methods`, `design-an-engine-chain`, `electric-propulsion-spiral`, `solid-hybrid-mass-balance`. No label leaves its frame in any of the five.

## The scanner

`docs/proofread/tools/arith.ts` never tests a line whose result is below about 10⁻¹²: ion masses, charges, photon energies, noise powers. Its comparison allows an absolute error of 10⁻¹² whatever the size of the number, so "= 6.634×10⁻²⁶" passes with any digits. Line 313:

- old: `const within = (x: number, t: number) => Math.abs(x - c) <= t * (1 + 1e-9) + 1e-12 * Math.max(1, Math.abs(c));`
- new: `const within = (x: number, t: number) => Math.abs(x - c) <= t * (1 + 1e-9) + 1e-12 * Math.abs(c);`

I ran a private copy with that change against the original on my five lessons and on 20 others whose text holds very small numbers (eight of comms, five of electronics, two each of mechanics, propulsion and systems, one of orbits; up to 4,000 variants a problem on those). It had hidden two things: `ion-exhaust-velocity` (fixed, above) and `noise-power` in channel-capacity (below).

## Changes needed in files that are not mine

1. `src/widgets/propulsion/cooling-wall-temperature.tsx`: the two lines above.
2. `docs/proofread/tools/arith.ts`, line 313: as above.
3. `content/12-comms/04-channel-capacity.md`, line 102, problem `noise-power`: `(1.38\times10^{-23})` → `(1.3806\times10^{-23})`. At 150 K and 36 MHz it prints 7.46×10⁻¹⁴ W, and 1.38 gives 7.45; with 1.3806 all six variants are true. `laser-physics` already prints 1.3806.

## Totals

- Lessons finished: 5 of 5. Not finished: none.
- Consistency findings applied: 16 (solid-hybrid 3, electric-propulsion 11, throttling-gimbaling 1, design-an-engine 1), besides $q$/$e$ and the optional one on the lunar module.
- Edits of the last pass repaired: 1 (solid-hybrid, "25 mm").
- Problems whose printed arithmetic was fixed: 22 (4, 4, 5, 5, 4).
- `params` changed, both because a ruling requires it: solid-hybrid `burn-rate` (`a` 3–8 → 3–5) and electric-propulsion `propellant-saving` (`isp` 1,500–3,000 → 1,500–2,500 s). No id, heading, answer, unit, level or tolerance changed (compared with the last commit).
