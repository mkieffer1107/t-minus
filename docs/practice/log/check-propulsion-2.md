# check-propulsion-2

Lessons: `compressible-flow`, `nozzle-flow`, `nozzle-performance`, `combustion`. Solved blind with `--n 2`, then read. After the changes: check 0 errors and 0 warnings, `try.ts` nothing to fix, voice 0 flags, spelling clean, `arith.ts` clean on every new numeric problem.

## Blind results

| Lesson | Agreed | Differed |
|:--|:--:|:--:|
| compressible-flow | 18 | 0 |
| nozzle-flow | 18 | 0 |
| nozzle-performance | 17 | 0 |
| combustion | 17 | 0 |

No answer key was wrong, so there is no difference to explain. The four written problems aren't in the count. I didn't write their answers out before opening the files. I checked their numbers and physics against the rubrics afterward.

## compressible-flow

- `pressure-tap`: the solution said a thrust worked out from the reading is "that much too low" after "13% above". Low by the reading is 11%, not 13%. The solution and the rubric now give both.
- `tunnel-heater`: air from 200 bar isn't quite ideal, so the prompt now says to treat it as an ideal gas.
- The one voice flag, from before this work ("That formula" in the opening), is gone.
- `hot-gas-duct`: answering 0 is right in 32% of variants, and taking the whole static fall never is. `chamber-tone`: the calculated 3,500 K is right in 33%.

## nozzle-flow

- `leaking-bottle`, second part, never said the hole was round. It does now.
- `finish-the-exit-mach` said "runs full". The course's words, defined in the thrust lesson, are "flows full". Changed.
- `minutes` 95 → 90, by the brief's rule.
- Lazy ways: in `sagging-chamber`, "no change" and "pressure only" are each right in a third of variants. In `leaking-bottle`, third part, a straight line through the two readings lands within the tolerance in 32%. In `finish-the-exit-mach` a straight line between the two values is within the 1% asked for in about half, which is a fair way to answer.

## nozzle-performance

- Nothing changed. The derivations are all there, and the numbers of `test-the-vacuum-engine` come out right (3.4 kPa, 890 kN, 1,020 kN).
- `injector-or-bell`: the bell wins in 50%. `bigger-bell-or-not`: the long bell loses in 64%.

## combustion

- `finish-the-alcohol`: "loaded with about 1.3 kg of oxygen per kilogram of fuel" was from memory, and I couldn't confirm the load. The flows are published (159 lb/s of oxygen and 128 lb/s of alcohol, or 68 and 55 kg/s), so it now says the pumps delivered about 1.24. The 25% water is confirmed.
- `coast-before-the-burn`: 20 to 35 kg a day is roughly 0.2 to 0.5% of the load. A paper on Centaur gives just under 2% a day. The prompt now says the hydrogen stage is a design on paper with far better insulation than stages flying today. The ignition mass is printed to one more figure.
- `cold-oxygen`: the mixture moves by only 1 to 6%, so the solution now says "a little leaner". Liquid oxygen at 70, 75 and 80 K is 1,237.0, 1,213.9 and 1,190.5 kg/m³ in NIST's tables, as the problem has it. Chilled kerosene at 826 to 834 fits the 2.5 to 4% gain quoted for Falcon 9.
- `lopsided-load`: the engine misses by 1.7 to 3.6%, so "two or three percent off" is now "a few percent off".
- `predict-the-lean-step`: the course's own gas model gives a fall of 3.6% in $c^*$, which agrees with the solution's 93 or 94 bar.
- Signs: `fuel-on-the-wall` is negative in 48%, `coast-before-the-burn` in 39%.

## Doubts

- `two-bells`, second part, asks for the altitude where two bells tie, and a problem in the thrust lesson asks the same with the same air model. The inputs differ (coefficients here, exit speeds and pressures there). I left both.
- In nozzle-performance the objective "tell whether a nozzle is underexpanded, overexpanded…" is tested in the practice only through its effect on thrust. `diagnose-plume` asks it directly and isn't in the list.
- The 10 to 20% by which a real relief valve falls short of its size (`stuck-regulator`, solution) is plausible, and I didn't look it up. No answer depends on it.
- The stops' keys drawn as fractions haven't been looked at in a browser.
