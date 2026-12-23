# check-mechanics-1

Four lessons checked. Every answer worked blind (two variants of each new problem and every stop, 68 answers) agreed with the key at the first try, so no key was wrong. What follows was found by reading the lessons and by running fresh solutions, and the likely wrong ones, over 800 to 2,000 variants. All four end at 0 errors and 0 warnings, nothing to fix in `try.ts`, 0 voice flags, and `arith.ts` clean apart from rounding in the last figure.

## units-estimation (16 agreed, 0 differed)

- `overnight-leak`: the "within 1%" rule was never tested. When the answer was 0 the computed loss was 0.1 to 0.5%, inside the 0.7-point tolerance, so somebody who ignored the rule was always marked right. The loss is now 0.75 to 0.9% in that case and the tolerance 0.5; ignoring the rule is right in 51%. The prompt now says that both instruments read above the outside air, because gauge against absolute is worth about 0.4% here and could have tipped it. Solution prints 6,895 Pa and five figures.
- `how-many-engines`: ignoring the feed lines was right in 67%. Now 50%.
- `order-the-oxygen`: "tons" is now "metric tons".
- Practice had six, and significant figures were tested only in passing. Added the existing `sig-figs-burn` as the seventh. That makes two written problems.
- `minutes` 70 to 80, by `minutes.ts` with the seventh problem.

## vectors-kinematics (19 agreed, 0 differed)

- `target-velocity`: giving only the vertical component was accepted in 11% of the variants. The shutdown speed is now 7,540 to 7,600 m/s, and it no longer is.

## newtons-laws (17 agreed, 0 differed)

- `escape-motor`: ignoring the crew's limit was right in 78%. Limits are now 5, 6 or 7 g and the booster gains 8 to 17 m/s each second: 51%.
- `release-or-abort`: ignoring the rule was right in 55% (the author's count). Now 49%.
- "That second equation" (gravity turn) now shows the equation.
- `minutes` 80 to 85, by `minutes.ts`.
- The Saturn V third stage settling its propellant with small thrusters: a web search supports it.

## momentum-impulse (16 agreed, 0 differed)

- `which-motor`: always taking the motor with more impulse was right in 74%, although seeing past that is the point of the problem. Limits are now 5, 6 or 7 g and motor A gives 80 to 115 N: 55% for B, 45% for A. Neither blind choice is far from half. Impulses are printed to four figures so that the lines are true as printed.
- `separation-too-soon`: the leftover impulse is printed to four figures for the same reason. The Falcon 1 flight 3 story: a web search confirms the leftover thrust, the contact, the new engine and the plan to wait longer. That flight 4 reached orbit I know but the search didn't show.

## Doubts left

- `momentum-impulse` says "recoil, explosions and collisions" in its second objective. No problem in the lesson, old or new, is about a collision (the text derives the docking formula). The practice is full at seven, so I left it.
- `water-for-oxygen`, last part: somebody who makes two mistakes at once (scales in proportion and forgets the change of density) is accepted in 5.5% of the variants. Not worth narrowing.
