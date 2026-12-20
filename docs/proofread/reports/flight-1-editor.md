# Editor's report: batch flight-1

Files: content/04-flight/01-atmosphere.md, 02-aero-forces.md, 03-max-q.md, 04-supersonic-shocks.md, 05-rocket-stability.md, glossary-flight-2.yaml.
Baseline before editing: `bun run check` on each lesson and `--part flight`: 0 errors, 0 warnings. Variant scan of all problems (60 seeds each, 2,280 variants: NaN, placeholders, float garbage, -0, double signs, negative values squared or multiplied): clean. No placeholder can be negative in this batch, so item 6 needs nothing.

(Sections below are appended lesson by lesson.)

## atmosphere
Open items:
- L430 "smaller again by a factor of roughly 100,000" (density at 400 km against 100 km). Decided: wrong by a factor of two; now "roughly 200,000". How I know: the lesson says it uses the 1976 US Standard Atmosphere, whose tables give 5.60e-7 kg/m³ at 100 km and 2.80e-12 at 400 km (ratio 2.0e5); the perturbations lesson, linked in the same sentence, uses 3e-12 at 400 km "for the middle of the cycle" (ratio 1.9e5 against 5.6e-7); and the sentence's own "half a millionth of sea level" (6e-7) over 3e-12 is 2.0e5. "Roughly 100,000" would need 6e-12 at 400 km, twice the neighbor lesson's figure. (A web search did not surface the 1976 table itself; the figures above agree with each other and with the first reader's.)
- `karman-meaning`, two prompts, one solution: reworded so it reads right under the "why does the Station need its engines" prompt. The second paragraph now opens "Crossing the line also isn't the same as reaching orbit, because height on its own doesn't keep anything up" and ends "The Station has that speed, and its reboosts only put back what the thin air takes away", so the orbit-speed point answers the friend's premise as well as the news story's "reached orbit altitude". Rubric unchanged (all three lines apply to both prompts). Checked both variants with `sample`.
- L378 "all of its weather": now "nearly all of its weather". The plain "all" is an overstatement (thunderstorm tops overshoot into the lower stratosphere, polar stratospheric clouds form at 15 to 25 km); "nearly all" is true on any reading, and is the usual wording.
Placement: all 8 problems checked. All in the section that teaches them (the first reader's move of `ambient-pressure-time` stands). `scale-height-worlds` could also be claimed by "The exponential atmosphere" (where H = RT/g is defined and read "as a statement about planets"), but "One number to remember" is where H is put into numbers; left.
Prose pointing at problems: none. Symbols outside math: none (frontmatter `notes` is not shown to readers). Quick problems: 1.
Check: `bun run check --lesson atmosphere` 0 errors, 0 warnings.

## aero-forces
No prose edits. Three solutions now show their intermediates to four figures (`drag-force`, `drag-deceleration`, `subsonic-altitude`): see "Printed working" below.
Open items:
- `terminal-velocity`, case "a 9-metric-ton crew capsule", m = 9,000 kg, C_D A = 13 m², so β = 692 kg/m², above the table's "Crew capsule, heat shield first: 350–600" (roughly). Decided: leave both. The problem gives m and C_D A explicitly and its answer is right for them (105 m/s at 1.225 kg/m³). Real capsules span about the same range as the two together: Apollo (about 5.6 t on a 3.9 m shield, C_D 1.3) β ≈ 360; Orion (about 9.3 t, 5.0 m) ≈ 360; Soyuz descent module (2.95 t, 2.2 m) ≈ 610; a Crew Dragon-class capsule (about 9.5 t, 3.7 m) ≈ 650 to 700. So 692 describes a real kind of capsule, the table's "roughly" covers the overlap, and the problem sits in "Terminal velocity", before β is introduced, so a learner is not invited to compare. Changing case data is outside what I may change.
- `reynolds-number` can draw up to 4.8 × 10⁹ (1.2 kg/m³, 500 m/s, 121 m, μ = 1.5e-5), above the rule box's "10^7 to 10^9". Decided: leave. The problem is a plug-in exercise; its solution only says inertia outweighs viscosity, which is true for every draw, and says nothing that contradicts the rule box. The lowest draw is 8.9 × 10⁶.
Placement: all 9 problems checked. `coefficient-comparison` sits in "What the coefficients conceal"; its reference-area point is taught in "Drag and lift", its Mach-number point in its own section, and the learner has read both by then; left. `subsonic-altitude` needs β, so it belongs in "The ballistic coefficient"; it is there.
Prose pointing at problems: none. Symbols outside math: none. Several prompts, one solution: `dynamic-pressure`, `drag-force`, `coefficient-comparison` (fixed by the first reader) all read right under each prompt. Quick problems: 1.

## max-q
Open items:
- L47 and L85, scale height "7 to 8.5 km" against "6 to 8.5 km" in the atmosphere lesson (L202 and recap) and in the `scale-height` glossary short, which the `[[scale-height|scale heights]]` link six lines above L47 pops up. Decided: both now "6 to 8.5 km". H = RT/g runs from 287 × 217/9.81 = 6.35 km (lower stratosphere) to 287 × 288/9.81 = 8.43 km (sea level), so "7 to 8.5 km on Earth" leaves out real values, and the reader has just been told 6 to 8.5. Nothing else moves: the problems draw H from 7, 7.5, 8 and 8.5 (all inside), the widget states its own 8.5 km, and L85's comparison ("the real thing is at about 12 km ... it's low") reads the same.
- q at Max-Q quoted as 33 kPa (L192, computed ½ × 0.31 × 460² = 32.8; L222 "at 33 kPa") and then 32 kPa in the gust example (L245) for the same 3.66 m vehicle at the same 460 m/s. Decided: one figure, 33 kPa, the one the lesson computes from the standard-atmosphere density at 12 km (0.312 kg/m³). Gust example now q = 33 kPa; N = 2 × 0.054 × 33,000 × 10.5 = 37.4 kN, printed "≈ 37 kN" (was 36); bending moment "37 kN × 15 m, about 0.56 MN·m" (was 36 and 0.5). "About half a percent" of 7,600 kN still holds (0.49%), and the half-speed paragraph is unchanged. No other lesson or figure quotes these numbers (searched). The aero-forces lesson's "≈ 32 kPa" uses ρ = 0.3 and is marked approximate; left.
- `design-limit` in "Relieving the load". Decided: leave. It inverts q_max = ρ0 a H/e (first section), but its point, that the structure's limit caps the acceleration in the dense air, is the third measure of "Relieving the load", which restates the formula. Not clearly misplaced.
- `toy-peak-q` and `design-limit` "product in pascals equal to a value in kilopascals". Decided: leave. `design-limit` has no such step (24,000 Pa over 1.225 × 7,000 m gives m/s², consistent). In `toy-peak-q` the fraction's value is 18,927 in SI units, i.e. Pa, which is 18.9 kPa, and the sentence before says so; the book writes every such step this way (aero-forces L149, this lesson's gust example, rocket-stability L257).
- `loadrelief-self`, two prompts (jet-stream measures; why throttle down near Max-Q): under the throttle prompt the model answer spent its first paragraph on wind-biasing and load relief before reaching the question. Reworded by reordering: the first paragraph now states the qα aim and answers the throttle question (goes after q, costs tens of m/s, small beside the structural saving); the second gives "the other two measures", which go after α, with their costs. Same sentences and facts; reads right under both prompts (checked with `sample`). Rubric unchanged.
Placement: all 8 problems checked; all in the section that teaches them (first reader's move of `maxq-expression` stands).
Prose pointing at problems: none. Symbols outside math: none. Quick problems: 1.
Check: `bun run check --lesson max-q` 0 errors, 0 warnings.

## supersonic-shocks
Open items:
- `nose-self`, two prompts on two different questions (pointed against blunt noses; why C_D peaks near Mach 1) sharing one three-paragraph solution and a four-line rubric. No rewording of the solution alone can fix this: the rubric is headed "A complete answer mentions", so under either prompt it listed points from the other question (three nose lines under the Mach 1 prompt; "For the Mach 1 question" under the nose prompt). Decided: the one place where I changed prompt text (BRIEF.md allows prompt text; problem and id unchanged, not split). Each prompt now asks both parts, in its own order and wording: the nose prompt adds "Then explain in a few more why the rocket's drag coefficient peaks near Mach 1 and doesn't just keep increasing with speed"; the Mach 1 prompt adds "Then use what you know about shocks to say, in a few more, why the launcher's nose is a slender cone while a capsule's heat shield is blunt". Rubric line 4 "For the Mach 1 question," is now "For the peak near Mach 1,". The model answer and all four rubric lines now answer exactly what either prompt asks, and the problem covers objective 4 ("Explain why drag peaks near Mach 1, and compare pointed and blunt noses") on every draw. If the coordinator prefers single-topic prompts, the alternative is two problems, which the brief forbids.
- The four normal-shock problems in "The shock in numbers" rather than "The shock relations". Decided: leave. The relations are boxed in "The shock relations", but the worked example that does exactly what `shock-pressure` and `shock-temperature` ask (pressure and temperature behind a normal shock, from the air forms) and the large-M limit that `density-ratio-expression`'s solution ends on are in "The shock in numbers", along with the table that `shock-mach` reproduces. Either section can claim them.
- Last-digit mismatch in `shock-pressure`, `shock-temperature`, `oblique-pressure`: the solutions printed "1 + 1.167(M² − 1)" with the exact ratio to four figures, so the printed equation was false in the last digit in most draws (computed: 18 of the 28 Mach numbers of `shock-pressure`, 8 of 11 in `shock-temperature`, e.g. M = 2.7 prints 8.338 where 1.167 gives 8.340). Fixed by writing the coefficient exactly, 2γ/(γ+1) = 2.8/2.4, in the three solution formulas, so each printed equation is now exact. Hints and lesson prose keep 1.167 (2.8/2.4 = 1.1667). Answers untouched.
Other fix:
- L361, L363, L367 (the "10° wedge at Mach 2" example): the printed chain did not reproduce its own results. From the printed M_n1 = 1.27, 1 + 1.167(1.27² − 1) = 1.715, which is 1.72, not the printed 1.71; and 0.80/sin 29.3° = 1.635, which is 1.63, not the printed 1.64. The results themselves are right (β = 39.31°, M_n1 = 1.2671, p2/p1 = 1.707, M_n2 = 0.8032, M2 = 1.6405, recomputed). Now M_n1 = 2 sin 39.3° = 1.267 (three places) and M_n2 = 0.803 (two places), and the printed chain gives 1.706 and 1.641, i.e. the printed 1.71 and 1.64. θ_max table re-checked (22.97, 34.07, 41.12°).
Placement: all 9 problems checked; all where the teaching is (see the item above for the four shock problems).
Prose pointing at problems: none. Symbols outside math: none. Quick problems: 2 (`mach-angle`, `shock-mach`).
Check: `bun run check --lesson supersonic-shocks` 0 errors, 0 warnings; edited problems resampled.

## rocket-stability
Open items:
- `divergence-time`, closing line "A few seconds is very slow for a flight computer, and much too fast for a person with no help", printed for every draw. Computed over the whole parameter grid: doubling times run from 0.85 s to 12.3 s (median 3.5 s; 15% under 2 s, 25% over 5 s), so "a few seconds" is wrong at both ends and "much too fast for a person" is wrong at the long end. Now "That's slow for a flight computer, which goes round its control loop dozens of times a second." True for every draw: even 0.85 s is dozens of cycles of a 25 to 100 Hz control loop.
- `divergence-time` wrote "the pitch angle obeys Iθ̈ = kθ" and then defined k per radian of angle of attack. The example it reworks explains that θ̈ = α̈ here and ends on α̈ = (k/I)α. Now the prompt says "For small angles the angle of attack obeys $I\ddot\alpha = k\,\alpha$", and hint 2 and the solution use the same α form, so the problem matches the example's result symbol for symbol. Numbers unchanged.
- `gimbal-angle` takes C_Nα = 2 where the example takes 2.5. Decided: leave. Each value is stated where it is used, and the lesson calls the slope "a number of order 2 per radian" (L36); not a contradiction.
Placement: all 7 problems checked; the first reader's move of `gimbal-angle` and `divergence-time` to "Why a large launcher can be unstable" stands; `fins-self` belongs in "Fins or a computer".
Several prompts, one solution: `fins-self` reads right under both prompts. Prose pointing at problems: none. Symbols outside math: none. Quick problems: 2.
Check: `bun run check --lesson rocket-stability` 0 errors, 0 warnings; `divergence-time` resampled.

## glossary-flight-2.yaml
- `peak-deceleration` short printed "v_E² sin γ/(2eH)" with its underscore showing. Now `$v_E^2\sin\gamma/(2eH)$`. A short that contains math stops lending the hover card the long's first equation (`glossaryFormula` in src/build/pipeline.ts), so I also added `formula: 'a_{max} = \frac{v_E^2\sin\gamma}{2eH}'`, identical to the long's first line: the hover card and the Glossary page show the same formula as before, and the page does not print it twice (Glossary.tsx skips a long that opens with the formula). Checked in the built public/content/glossary.json.
- No other underscore or caret outside math in the file's 37 entries. Unicode forms such as "√(ρ/rₙ) v³" print correctly; left.
Check: `bun run check --part flight` 0 errors, 0 warnings.

## Printed working in problem solutions (found on a final scan; all five lessons)
I parsed every printed step of the form "numbers = number" in the solutions of all 41 problems, over 200 draws each (`flight-1-ed/tools/dump.ts` and `chain4.py` in the scratchpad), and recomputed each from the numbers as printed. In ten problems a rounded 3-figure intermediate (an area, an exponential, a time constant) was printed and then multiplied or divided to a 3-figure result computed from the unrounded value, so the printed step disagreed with itself in the last figure in 25 to 77% of draws, often by 2 or 3 units: e.g. `drag-force` "0.35 × 24 × 10.5 = 88.4 kN" (the product is 88.2), `ambient-pressure-time` "21.4 × 4.605 = 98.7 s" (98.5), `gust-load` "2 × 0.0526 × 45,100 × 10.5 = 50.0 kN" (49.8). Answers were right; the working a learner checks by hand was not.
Fixed by printing the intermediate to four figures where it feeds the next step (format only, `{{x:3}}` → `{{x:4}}` in the solution; no answer, range or wording changed):
| Problem | Intermediate now 4 figures | Draws with a false last figure, before → after (of 200) |
|---|---|---|
| atmosphere `pressure-at-altitude` (quick) | e^(−h/H) | 49 → 2 |
| atmosphere `ambient-pressure-time` | τ | 79 → 10 |
| atmosphere `density-two-step` | p | 67 → 5 |
| aero-forces `drag-force` | A | 63 → 9 |
| aero-forces `drag-deceleration` | A; β where it is divided into q (β itself still printed to 3 figures as the result) | 154 → 21 |
| aero-forces `subsonic-altitude` | ρ | 85 → 6 |
| max-q `gust-load` | q, α, A | 97 → 10 |
| supersonic-shocks `newtonian-nose` | C_D, A | 105 → 11 |
| rocket-stability `gimbal-angle` (quick) | M_aero | 55 → 5 |
| rocket-stability `divergence-time` | A | 108 → 34 |
What is left is ordinary rounding at a boundary, never more than 1 unit in the last figure (e.g. `toy-peak-q` 1.225 × 7.5 × 7,500/2.718 = 25,352, printed 25.3 because e is 2.71828; `design-limit`, `shock-pressure`, `shock-temperature`, `accel-at-maxq` similar, 2 to 12% of draws). Left. In `drag-deceleration` β is printed to 3 figures as the result and to 4 where it is divided into q (e.g. "β = 16,000/(1.4 × 10.52) = 1090 kg/m²", then "20,000/1086"): with 3 figures there, the division was still off by 2 to 4 units in 15 draws of 200, because q/β carries all of β's rounding. In `divergence-time` k stays at 3 figures in both places: the square root halves its rounding, and what is left is never more than 1 unit. If the coordinator prefers one precision per quantity, changing `{ {{beta:4}} }` back to `{ {{beta:3}} }` in `drag-deceleration` reverts that one (83 draws of 200 then show a false last figure, 15 of them by 2 or more units).
The same pattern is probably in other batches (propulsion-3's editor left one as ordinary rounding; structures-2's editor fixed one the same way): a coordinator decision.

## Outside my batch
Nothing needs changing. Checked and consistent with my edits: `scale-height` in content/04-flight/glossary-flight.yaml ("between 6 and 8.5 km"); the perturbations lesson's 3e-12 kg/m³ at 400 km; the max-q-ascent widget's own H = 8.5 km.

## Final checks
`bun run check --lesson` on all five lessons and `bun run check --part flight`: 0 errors, 0 warnings. Variant scan re-run on the rebuilt lessons (2,280 variants, 60 seeds per problem): clean. Every edited problem resampled with `bun scripts/content.ts sample`.

## Summary
- First reader's open items: 15, all settled. Fixed 9: density ratio at 400 km (100,000 → 200,000), `karman-meaning` solution, "nearly all of its weather", scale height "6 to 8.5 km" (max-q L47, L85), one Max-Q figure of 33 kPa (gust example now 37 kN, 0.56 MN·m), `nose-self` prompts and rubric line, exact 2.8/2.4 in three shock solutions, `divergence-time` closing line, `divergence-time` θ → α. Left with reasons 6: capsule β = 692, Reynolds range, `design-limit` placement, Pa/kPa products, four shock problems' placement, C_Nα 2 against 2.5.
- Problems moved: none by me; the first reader's four moves stand.
- Other fixes: `loadrelief-self` solution reordered (several prompts); 10° wedge example printed chain (1.267, 0.803); `peak-deceleration` glossary short wrapped in math, plus a `formula` key; ten solutions print intermediates to four figures.
- Undecided, for the coordinator: whether `nose-self` should keep two-part prompts; β at two precisions in `drag-deceleration` (revertible, see above); a book-wide policy on 3-figure intermediates.
