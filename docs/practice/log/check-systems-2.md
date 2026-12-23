# check-systems-2

Lessons: `systems-engineering`, `starlink-satellites`, `constellation-operations`. Solved blind with `--n 2`, then read. After the changes each lesson has 0 errors and 0 warnings, `try.ts` has nothing to fix, voice 0 flags, spelling clean, and `arith.ts` is clean on every new problem. `tests/starlink-lessons.test.ts` passes (19 of 19). No sourced Starlink figure was changed.

One slip in the method: I printed the author's log together with the briefs, before the blind part. It describes the situations and names some of the formulas (1/√n, βq + q², and the (R_E + h) cos α in the twilight drawing), so those three stops weren't really blind. The problems were solved from the printed prompts alone.

## Blind results

| Lesson | Agreed | Differed |
|:--|:--:|:--:|
| systems-engineering | 17 | 0 |
| starlink-satellites | 17 | 0 |
| constellation-operations | 25 | 0 |

No wrong key. The three new written problems aren't in the count; I worked their numbers and they agree with the model answers.

## systems-engineering

- `nine-engines`: the remark about Falcon 9 blast shields is out. I couldn't confirm shields between the engines from a primary source (NASA's octaweb page doesn't mention them; the Falcon user's guide and two other pages wouldn't load). In its place is what SpaceX said after the engine loss of October 2012, as quoted by Universe Today (universetoday.com/97753): panels came off to relieve the pressure in the engine bay and protect the stage and the other engines. The date agrees with `lab-ascent-sim`.
- `nine-engines`, third part: the tolerance was 5%, and the shortcut 1/n, which leaves out the double failures the question asks for, was accepted in 42% of variants. At 2% it's 7%.
- `one-change`: the second controller is now "just like the first". Its reliability wasn't given.
- The two-of-three think asked for a formula that's printed in the drawing just above it. It now quotes the formula and asks where it comes from. (This was there before the new work.)
- Counts: `will-it-close` negative in about a quarter, `radar-minutes` limited by power in 65%, `one-change` 35 / 36 / 29% for the three changes, `clean-firings` 0 in just under a fifth.

## starlink-satellites

- `short-train`, third part, had two answers. A train that short also fits a stack that had turned past 90° (16 s or 29 s in one variant). The prompt now says that the rods let go before another quarter turn.
- `leave-the-dispenser`: looking at lift alone gave the right number in 51% of variants, and the dispenser won in only 17%. With new ranges (thickness, dispenser mass, stiffening) it's 43% and 27% (600 variants).
- Same problem, solution: "the lighter and thinner the satellites, the worse that bargain looks" was wrong about "thinner", and right about "lighter" only when lift is the limit. Reworded.
- `where-to-wait`: each height wins in about a third.

## constellation-operations

- `worst-uncertainty` (an old problem, met before `is-it-safe`) gave away the first two parts of `is-it-safe` in its solution: the largest P and what it's good for. Those lines are out, and the remark about a stretched cloud has moved into the solution of `is-it-safe`, where the result is still derived in full.
- `bigger-and-lower`, third part: "the light it would send down now" could mean the present satellite. Reworded.
- `wait-for-better-tracking` uses a V2 Mini's mass and thruster, so its invented number of warnings could be taken for Starlink's. It now starts "Imagine a constellation".
- Counts: `laser-or-cable` negative in 32%, `wait-for-better-tracking` in 45%, `is-it-safe` above the limit in 53%, C or G about even in `where-the-spare-goes`.

## Round figures

I went through the author's list. Failure rates, satellite powers, dispenser mass, drags, milliseconds per hop and the share of warnings are all given in the prompts as the problem's own data, and none is attached to a named vehicle.

## Doubts, and things for somebody else

- `systems-engineering` uses `rocket-equation` and `vibrations-modes`, which aren't upstream of it in `prereqs`. The author noted it too. `prereqs.ts` is the tool.
