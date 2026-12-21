# math-1: the finishing pass

Files: `content/02-math/01-approximations.md` … `08-state-space.md`, `glossary-math-1.yaml`, `glossary-math-2.yaml`, and the drawings those lessons show.
"Before → after" counts are the variants with at least one false printed step, from `tools/arith.ts` (`--approx` included), over every draw unless "sampled" is said.

## approximations
Consistency findings: D1 of `earth-sun-moon.md` (the 400 km orbit on the mean radius: 6,771 km, 5,545 s, 92.4 min, 6,772 km, 2.22 × 10⁻⁴) was already in the text. Recomputed and right: T = 5,544.9 s, ΔT = 1.228 s, 9.4 km per lap. Nothing else in the lesson was computed from the old radius.
Last pass's edits: all read in place (the $g_\text{surface}$ rename, the two moved problems, the example). Moved problems sit after the last thing they need; no prose points to them. None needed repair.
Printed arithmetic:
- `small-angle-limit`: 2 of 5 → 0. "$0.110 \times 180^\circ/\pi = 6.28^\circ$" (gives 6.30) is now "$0.1095 \times 180^\circ/\pi \approx 6.28^\circ$".
- `gimbal-side-force`: 53 of 135 → 0. "$14 \times 0.0175 = 0.244$ kN" (gives 0.245) is now "$14 \times \frac{1 \times \pi}{180} = 0.2443$ kN", from the given numbers. The angle prints four figures and so does the force, because the next sentence compares it with the exact value to four figures ("0.785" next to an exact "0.7853" and the words "high by 0.011%" contradicted each other).
- `period-change`: 77 of 285 → 0. "$0.00134 \times 5458\,\text{s} = 7.33\,\text{s}$" (gives 7.31) is now "$0.001343 \times 5458\,\text{s} \approx 7.33\,\text{s}$".
- `small-burn-error`: 52 of 195 → 0. "$x/2 = 0.0192/2 = 0.00962$" is now "$x/2 = 50/(2 \times 2600) = 0.00962$", from the given numbers.
Also fixed:
- "by the rule of the last section that's also roughly its error" (Standard small-quantity approximations): the rule is two sections back. Now "since the error is about the first term left out, that's also roughly its error".
- "takes 1.5% longer to go round" and "go round in a cycle" → "around".
Left: nothing. (Seven-digit arithmetic would just do where the text says eight; harmless, as the editor decided.)

## complex-numbers
Consistency findings: none.
Last pass's edits: the caption of the multiplication figure and the parentheses in `phasor-sum`, both right.
Printed arithmetic:
- `phasor-sum`: 294 of 1,815 → 2 (one part in a thousand, on a rounding tie). "$\sqrt{(1.260)^2 + (1.477)^2} = 1.942$" (gives 1.941) now has "≈".
- `vibration-acceleration`: 93 of 190 → 0. "$125.7^2 \times 0.02 \times 10^{-3} = 0.3158$" (gives 0.3160) is now "$(2\pi \times 20)^2 \times 0.02 \times 10^{-3} = 0.3158$".
- `lag-magnitude`: the exact product $\omega\tau$ printed trailing zeros ("$7 \times 0.45 = 3.150$"); now "3.15".
- `polar-magnitude`: 8 of 121 draws are whole-number triangles and printed "$\sqrt{225} \approx 15.00$"; now "$= 15$", and "$\sqrt{208} = 14.42$" for the rest.
Also fixed: "turns it round", "go round in a cycle of four", "an arrow going round" → "around".
- `phasor-sum`, the "$1\cos(\omega t + 80^\circ)$" both earlier readers left: no range change is needed. The prompt now writes "$x_2 = (1\,\text{m/s}^2)\cos(\omega t + 80^\circ)$" and the solution "$2 + 1 \times \cos 80^\circ$".
Left: nothing.

## linear-algebra
Consistency findings: none.
Last pass's edits: all right in place (parentheses in three solutions, "in the section on rotations", the reworded model answer of `singular-meaning`).
Printed arithmetic: nothing false in any problem (`product-entry` and `det3` sampled, 20,000 draws each; their steps are integer products, so exact in every draw). Two displays changed all the same:
- `rotate-vector`: the check "$\sqrt{(7.176)^2 + (3.676)^2} = \sqrt{8^2 + 1^2}$" has rounded numbers on the left, so it's now "≈"; and "$8\cos 20^\circ - 1\sin 20^\circ$" is "$8 \times \cos 20^\circ - 1 \times \sin 20^\circ$".
- `thruster-allocation`: "$\sin(120^\circ - 30^\circ) = 1.000$" is now "$= 1$".
Also fixed:
- `gimballed-thrust`, prompt (a real ambiguity): "the engine is gimbaled a further 2° *nose-upward* relative to that axis". The engine is at the tail, so a deflection that pushes the nose up tilts the thrust *below* the body axis, and rocket-6dof later defines a positive $\delta$ in just that sense. Read that way the answer would be $F\sin(\theta - \delta)$, which is marked wrong. Now "the engine is gimbaled so that its thrust points a further 2° above that axis". Answer unchanged.
- "the other way round", "The way round it" → "around".
Left: nothing.

## eigenvalues
Consistency findings: none names this lesson, but it had the same unit without its dot as state-space ("kg m²" in the principal-axes example and in `principal-moment`). Now $\text{kg·m}^2$, as in the rest of the course.
Last pass's edits: all right in place. `complex-eigen-meaning` sits in "What the eigenvalues say", which teaches everything it asks.
Printed arithmetic (false before → after, of all draws):
- `eigenvector-slope`: 257/1,441 → 0. "$(1.414 - (0))/2 = 0.7071$" (the line gives 0.707), "$(1.414 - (2))/1 = -0.5858$". The eigenvalue in the prompt has four figures, so the slope is now printed to three: "= 0.707". A whole eigenvalue prints as "6", not "6.000".
Also fixed:
- `oscillation-frequency`: with c = 1 the prompt read "$\ddot x + 1\,\dot x + 25\,x = 0$". Now "$\ddot x + c\,\dot x + k\,x = 0$, with $c = 1$ and $k = 25$ in SI units". The discriminant "$3.5^2 - 4(29) = -103.7$" (it is −103.75) is now "$c^2 - 4k = 12.25 - 116$, which is negative" (two display-only derived values, `c2` and `k4`, in place of `disc`).
- `eigen-trace-det`, `principal-moment`: whole and exact numbers lose their trailing zeros ("5.000 and −3.000", "$50.00 \pm \sqrt{(20.00)^2 + 15^2}$").
- "flipped round", "Turn v round" → "around".
Left: `principal-moment` has `unit: kg m²` (shown beside the answer box); the course's other three write `unit: kg·m²`. The limits of this pass don't let me touch a `unit`. Wanted: `unit: kg m²` → `unit: kg·m²`, one line; it changes no answer.

## first-order-odes
Consistency findings: none.
Last pass's edits: all right in place; `first-order-solution` and `five-tau` sit in the sections that teach them, and "the interactive figure of the last section" is where it says.
Printed arithmetic: nothing false in any problem (all draws of all six numeric problems) or in the prose.
Also fixed:
- "[Linearizing] the drag about that speed makes the problem first order again": the equation with $v^2$ drag is first order already; what linearizing brings back is the form with a constant $\tau$. Now "puts the problem back into this form".
- `read-from-ode` (left by the editor): "$1\,\dot x + 1\,x = 15$", and then "dividing through by 1 so that $x$ has a coefficient of 1". The equation is now in letters, "$c\,\dot x + k\,x = F$ with $c = 1$, $k = 1$ and $F = 15$", and the solution says "$\tau$ is … $5/0.5 = 10\,\text{s}$". No range changed.
- `ramp-lag-error` (left by the editor): "which is $1\tau$" → "we have $t/\tau = 1$".
- `actuator-step`, `ramp-lag-error`: given times print without trailing zeros ("0.0750 s" → "0.075 s").
- "the other way round" → "around".
Left: nothing.

## second-order-odes
Consistency findings: none. The damper's unit "N s/m" has its dot now, $\text{N·s/m}$ (5 places here, 1 in forced-response), as "N·s" has everywhere else in the course.
Last pass's edits: all right in place.
Printed arithmetic (false before → after, of all draws unless "sampled"):
- `zeta-from-mck`: 352/13,546 sampled → 0. "$\zeta = 580/1073 = 0.540$" (the line gives 0.541) is now "$\approx 0.540$".
- `slow-time-constant`: 68/152 → 0. "$\tau = 1/0.3431 = 2.914$ s" → "$\approx 2.91$ s", and the approximation beside it also has three figures.
- `underdamped-release`: about 7,200 false lines over 12,150 draws → 0. The answer was printed to four figures from inputs rounded to four, so near a zero crossing the line could even give the wrong sign ("$e^{-1.200\cdot0.8}(5\cos(\dots) + 3.637\sin(\dots)) = 8.267\times10^{-5}$", which from the numbers shown is $-7.7\times10^{-4}$). Now $B$ has three figures and $x$ two decimals, both with "≈", which suits the problem's tolerance of ±0.02.
Also fixed:
- Opening paragraph (wrong fact): "The spring, which might be a crushable core or a gas strut". A crush core isn't a spring; the mechanisms lesson teaches exactly that difference (a spring gives the energy back, a crush core doesn't). Now "a gas strut or the flex of the leg itself".
- `overdamped-release`: "$-1c_1 - 7c_2 = 0$" → "$s_1c_1 + s_2c_2 = 0$"; "$7e^{-1\cdot0.6} - 1e^{-7\cdot0.6}$" → "$7 \times e^{-1 \times 0.6} - 1 \times e^{-7 \times 0.6}$".
- `underdamped-release`: "$1\cos(\dots)$" gone, and $\sigma$ has its unit, s⁻¹.
Left: nothing.

## forced-response
Consistency findings: none.
Last pass's edits: all right in place; `steady-amplitude` and `gain-expression` sit after the derivation they need, and `pogo-detune`'s solution answers both of its prompts.
Printed arithmetic (false before → after, of all draws):
- `steady-amplitude`: 6,853/15,000 sampled → 0 of all 29,760. "$X = 1.463 \times 10.41\,\text{mm} = 15.22\,\text{mm}$" (the line gives 15.23) is now "$\approx 15.2\,\text{mm}$".
- `spec-to-omega`: 2/44 → 0. "$4/(0.517\times2.5) = 3.10$" → "$4/(0.5169\times2.5) = 3.10$".
- The step-response table (overshoot, rise and settling times) recomputed from the exact response: every entry right, and so is "the shortest settling time is between about 0.7 and 0.9" (it's at $\zeta = 0.78$).
Also fixed:
- "Four numbers do this, and each comes out simply in terms of $\zeta$ and $\omega_n$" contradicted "I don't know a simple closed form for it" about the rise time a few paragraphs on. Now "and they depend on nothing but $\zeta$ and $\omega_n$".
- `forced-response-force-phasors.svg`: the damper's label read jcΩX; the text writes $j\Omega cX$. Now jΩcX, both panels, same place.
Left: nothing.

## state-space
Consistency findings:
- Unit dot: applied. "9,000 kg m²" → "kg·m²", and the damper's "N s/m" in `stiffness-entry` → "N·s/m".
- `critical-gain` ("the test rocket … flying through air", $a$ from 1 to 6 s⁻²): left, as the finding itself says it's "not a strict disagreement"; no lesson gives the test rocket's top speed, and narrowing $a$ would change the problem's parameters.
Last pass's edits: none in this lesson.
Printed arithmetic (false before → after, all draws):
- `oscillation-period`: 88/625 → 0. "$2\pi/2.449 = 2.565$ s" (the line gives 2.566) → "$\approx 2.57$ s". The envelope no longer prints "$e^{-1\,t}$"; it now shows the step, "shrinks by a factor of $e$ every $1/0.4 = 2.5$ s" (new display-only value `decay`).
- `mode-weights`: 818/2,160 → 0. "$(2)(0.6065) + (-1)(0.3679) = 0.8452$" (gives 0.8451) → "$\approx 0.845$".
Also fixed:
- "Every trajectory of a stable node ends up running along that same line" is false for the ones that start on the fast eigenvector, as the lesson's own section on portraits says. Now "comes in along its slow line like this, except for the few that start exactly on the fast one".
- "bends round" → "bends around" (caption and example).
- Both drawings checked against the equations (arrow tangent to the spiral; dotted path, legs and the t = 0.5 point of the mode split): right.
Left: nothing.

## glossary-math-1.yaml, glossary-math-2.yaml
Last pass's one edit ("counterclockwise") is right. All 63 entries read. Four statements in glossary-math-1 fixed:
- `mode`: said a pair of coupled thermal masses has modes "each with its own frequency and damping"; those modes don't oscillate. Now "its own rate of decay and, if it oscillates, its own frequency".
- `undamped-natural-frequency`: $\omega_n$ is the distance of the roots from the origin only when they're a complex pair; it now says so.
- `damping-ratio`: "the resonance peak is about $1/(2\zeta)$" holds for light damping only; it now says so, as `frequency-response` already did.
- `determinant`: the 3×3 formula used letters $d$ to $i$ that nothing introduced; the rows are named now.
glossary-math-2: nothing to change.

## Changes wanted in files that are not mine
- `src/widgets/math/ode-root-locations.tsx`, line 77 (caption). Old: `they travel round a circle of radius{" "}`. New: `they travel around a circle of radius{" "}`.

## For a decision
- eigenvalues, `principal-moment`: `unit: kg m²`, where the course's other problems of this kind write `kg·m²`. I may not touch `unit`; the change wanted is `unit: kg·m²`.

## Totals
- Finished: all 8 lessons, both glossaries and their drawings. Not finished: none.
- Consistency findings that name these files: 4. Applied: 1 (unit dot). Already in the text and recomputed: 1 (Earth radius, D1). Nothing to do: 2 (`critical-gain`, not a disagreement by the finding's own words; the launch-azimuth notation).
- Last pass's edits: all read in place, none needed repair.
- Items the editor had left: 3. Settled: 2 ("$1\cos$" in `phasor-sum`; "$1\,\dot x$" and "$1\tau$" in first-order-odes). Left as harmless: 1 (eight-digit arithmetic).
- Problems with false printed arithmetic: 14, all fixed (approximations 4, complex-numbers 2, eigenvalues 1, second-order-odes 3, forced-response 2, state-space 2). A last scan of all 8 lessons shows no false step but the rounding tie in `phasor-sum` (2 of 1,815).
- No problem's id, answer, unit, level, quick, tolerance or params changed, and no heading (compared with copies taken before the first edit). New display-only values: listed in the sections above.
- `bun run check --part math` after the last edit: 0 errors, 0 warnings.
