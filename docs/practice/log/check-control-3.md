# check-control-3

Lessons: `lqr`, `digital-control`, `estimation-filters`. Solved blind first, from the prompts alone (two variants of each new problem, and every stop), then read in place. No answer key was wrong. After the fixes all three have `check` 0 errors and 0 warnings, `try.ts` nothing to fix, `voice-lint` 0 flags, and `arith.ts` clean on the new problems.

## lqr

22 answers agreed, 0 differed. The written one matched its rubric (18° first command, 41° lost, about 42° left).

Fixed:
- `weights-from-the-stop`, part 3: "for which any choice of weights keeps the first command off the stop" can be read as "for which every choice does". It now asks for the largest error "for which there are still weights that keep" it off.
- `minutes` 135 to 110, by `minutes.ts`.

Checked: the three equations of `rigid-body-lqr` multiplied out from the matrix equation; the closing claim of `wrong-gain-loaded` (10% off in the gain costs 1% or less) at the corner of its range that's hardest on it. In `wrong-gain-loaded` the extra cost runs from 14 to 65%, 27% in the middle.

## digital-control

22 agreed, 0 differed.

Fixed:
- `twenty-hertz-is-plenty`, rubric: it said that about 35 to 40 Hz keeps 45° of margin. The budget is 62 − 45 = 17° = 0.297 rad, so 1.5 T = 33 ms and the rate is 45.5 Hz. It now says about 45 Hz. The solution itself (50 Hz for 15°) was right.

Checked: each pair of aliases in `wobble-that-moves` has one answer below 400 Hz (searched in half-hertz steps). `trace-one-tick`: "always integrate" is right in 53% of 600 variants, "never" and "only when unclipped" in 47%. The command is clipped in every one of the 600, so the author's log is a little off there, but no shortcut does much better than half. `late-by-how-many-ticks` is never more than 0.09 of a tick from a whole number.

## estimation-filters

20 agreed, 0 differed. The written one matched its rubric.

Fixed:
- `two-limits-one-filter`: a strongback leaning back at 3 to 10°/s before launch isn't believable; I know of none that moves that fast then. The numbers suit the lesson's own tilting test stand (its text uses 10°/s), so the problem is now about that. Numbers and answers are unchanged.

Checked: the exact lag of the sampled filter, (1 − α)vT/α, differs from the lesson's τv by up to 5.4%, inside the 6.5% tolerance.

## Doubts

- "Within 5% is close enough" in `two-limits-one-filter` and the 5.4% above nearly touch. The key accepts 6.5%, so nobody is marked wrong for it.
- `kalman-one-step` in the practice is close to the worked example with new numbers, as its author says. I left it as the one plain drill.
- The strongback judgment is from general knowledge, not looked up.
- Stated minutes are 5 above `minutes.ts` in `digital-control` and `estimation-filters`. Left.
