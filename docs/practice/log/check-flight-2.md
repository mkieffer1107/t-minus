# check-flight-2

Lessons: `supersonic-shocks`, `rocket-stability`, `ascent-trajectories`. Solved blind with `--n 2`, then read. After the changes: check 0 errors and 0 warnings, `try.ts` nothing to fix, voice 0 flags, spelling clean, `arith.ts` clean on every new problem. The stated minutes agree with `minutes.ts` (105 against 110, 100, 90).

## Blind results

| Lesson | Agreed | Differed |
|:--|:--:|:--:|
| supersonic-shocks | 24 | 0 |
| rocket-stability | 19 | 0 |
| ascent-trajectories | 19 | 0 |

No answer key was wrong. The three written problems aren't printed by `ask`; I read them with their answers and checked the numbers in them.

## supersonic-shocks

- `nose-length`: a reader who knows cone tables would get a nose about a tenth longer than the key and be marked wrong. The prompt now says a first estimate of the drag will do. "By then" is now "at that moment".
- `tunnel-compressor`: all ten rows recomputed from the shock relations. Wedge angle, Mach number and pressure fraction agree to the figures given. "Two weak shocks" is now "two weaker shocks", since the second is a normal shock at up to Mach 2.4.
- `wedge-photograph`: all twelve rows recomputed. Typing in the tunnel's setting passes in 18% of variants.
- Objective 3 also promised "why shocks can only compress", which none of the seven asks. Dropped from the objective. The stop on the reverse shock still covers it.
- `tip-temperature` is negative in 56% of variants and the analyst's margin never passes. `nose-length` is negative in 34%.
- The solution to `nose-length` says a proper cone calculation is something like a fifth above Newton. Rasmussen's approximate formula gives 10% (at 20°) to 28% (at 8°) at Mach 6, so that stands.
- Every step of the old derivation is still there.

## rocket-stability

- `forward-tank`: copying the time of the accident out of the prompt passed in 51% of variants. There's a third case now, with the accident at 0.7 of the predicted time, and it passes in 33%. The prompt also asks the reader to use the answer to decide who's right, which only the solution did before.
- `burnout-margin`: the solution said "a margin this size would weathercock badly on the pad", but the margin comes out as low as 1.05 calibers. Reworded to hold for all variants.
- `ballast-window` is negative in 43% of variants, `gimbal-record` in 50%, `blind-computer` in 26%. Using the growing exponential alone in `blind-computer` never passes. Using w = v tan α in place of vα in `gimbal-record` always does.

## ascent-trajectories

- `hold-level`, part 3: "What percentage of the engine's push is the stage losing in this way?" can fairly be read as sin α (32% where the key says 5.3%), because the sentence before it spoke of the thrust that points up. It now asks by what percentage the stage gains speed more slowly than with all its thrust along the path. The answer is unchanged.
- `kick-from-tilt`: typing in the planned pitch-over passed in 53% of variants. There's a third case now, where the kick was too big and the acceleration too low, and it passes in 34%.
- `one-step-by-hand`: "one more number is needed" overlooked the mass. Now "apart from the mass".
- `which-profile`: steep wins in 52% of variants, so either fixed choice passes about half the time. That's as low as a choice of two can go.

## Needed elsewhere

- `content/04-flight/figures/supersonic-shocks-mach-cone.svg`: the `<title>` inside the drawing ends "sin mu = a tau over v tau = 1/M". The app puts the drawing into the page as it is, so the browser can show that as a tooltip when the pointer rests on it, just above the stop that asks for it. The alt text in the lesson was already cleaned. The title should get the same wording. I wasn't to edit figures.

## Doubts

- `blind-computer` is the hardest of the set, as its author says. The prompt is complete, so I left it.
- I didn't look at any page in the app.
