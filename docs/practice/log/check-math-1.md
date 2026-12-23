# check-math-1

Four lessons checked: 73 answers asked for blind (two variants of each new problem, and every stop). 71 agreed with the key at first, one differed, and one couldn't be answered from the blind print. No key was wrong. The rest was found by reading, and by running fresh solutions and likely wrong ones over 800 to 2,000 variants. All four end at 0 errors and 0 warnings, with nothing to fix in `try.ts` and `arith.ts` clean (it lists the `2 × 0.1 = 0.2 %` lines of `loosest-gauge` as scaled, which is only the percent sign).

`voice-lint.ts` still gives 4 flags, 2 in approximations (lines 36 and 812), 1 in complex-numbers (235) and 1 in eigenvalues (736). All are "names an equation with no formula nearby", in old prose this round didn't touch, and all are false alarms: "formulas engineers design with", "linear equations", a line right under the formula it names, and a link to the lesson Euler's Equations. I left them.

## approximations (18 agreed, 0 differed)

- `catch-the-station`: the worked example just above it ended by saying that a spacecraft 1 km lower gains about 9 km a lap. That is the whole idea of the problem, and a reader who used the 9 was marked wrong (the exact figure is 9.42, the tolerance 3.5%). The example now says only that it gets a little farther ahead with every lap. The problem's solution derives the 9.42.
- `loosest-gauge`: the hole is now "much smaller than the pipe". Otherwise the pipe's own diameter comes into the formula.

## complex-numbers (21 agreed, 0 differed)

- Nothing to change.

## linear-algebra (16 agreed, 1 differed)

- Stop 3 (the factor p): I answered d/(ad − bc), the whole entry, because `blind.ts` prints the question without the line before it that defines p. In the lesson, p is defined in the sentence just above. No change.
- `rescue-the-log`: the solution said that flipping the sign of the logged vertical speed "would have been close". It's off by anything from 11% to more than double. It now prints the number that would give and says it's wrong.
- `how-far-to-cant`: ignoring the maximum thrust was right in about 95% of the variants, so one of the two constraints hardly counted. The numbers are redrawn. Now ignoring the maximum is right in 79%, ignoring that a thruster can't pull in 78%, always taking the small angle in 43% and always the large one in 57%.
- The answer to stop 2 named the angle-addition formulas without showing them. Reworded, and the voice flag is gone.

## eigenvalues (17 asked: 16 agreed, 1 not answered)

- Stop 2 (first component of Aⁿ(1, 0)) can't be done from the blind print, which doesn't say what A is. I read its lead-in and worked it from there: (3ⁿ + 1)/2, as in the key.
- `what-is-left`: in 29% of the variants a part gained more heat from its neighbor than it lost in all (a diagonal entry no larger than the coupling beside it). That can't happen when both also lose heat to the plate. Two constraints added.
- `two-boxes`: in 52% of the variants the faster frequency already met the 20% rule from below, so there was no reason to change the brace in part 3. It now always starts inside the forbidden band.

## Doubts left

- `matrix-power` (an existing problem, second in the eigenvalues practice) reruns stop 2 with new numbers. Nothing else in the lesson would serve better in its place, and it leads up to `filter-cycles`, so I left it.
- `how-far-to-cant`: each of the two constraints decides the choice by itself in a bit over a fifth of the variants, not half. Pushing one up pushes the other down.
- The tolerances, vibration limits and stiffnesses are the author's round figures. They read as each problem's own supposition and no real vehicle is named with them, so I didn't search for sources.
- `docs/practice/tools/prereqs.ts` suggests adding `fluids`, `oscillations` and `rotational-dynamics` as prerequisites in these lessons. I left `prereqs` alone.
