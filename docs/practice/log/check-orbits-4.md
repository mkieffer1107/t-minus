# check-orbits-4

Lessons: `lamberts-porkchop`, `gravity-assist`, `three-body`, `lab-orbit-sandbox`. Solved blind with `--n 2`, then read. After the changes: check 0 errors and 0 warnings, `try.ts` nothing to fix, with my own solutions accepted in all of the 800 variants of every new numeric problem, voice 0 flags, spelling clean. `arith.ts` lists only "1 AU = 1.496×10⁸ km" (`still-in-orbit`, `room-to-orbit`), which is true with its units.

## Blind results

| Lesson | Agreed | Differed |
|:--|:--:|:--:|
| lamberts-porkchop | 19 | 0 |
| gravity-assist | 19 | 0 |
| three-body | 15 | 0 |
| lab-orbit-sandbox | 15 | 0 |

No answer key was wrong. The written problems aren't in the count; I recomputed their numbers when I read them.

## lamberts-porkchop

- The caption and alt text of the family figure said that the minimum-energy ellipse has its empty focus on the chord, which is the step the first stop asks for. Taken out of both. The drawing still shows it.
- `how-close-to-180`: the last solution said Perseverance's 140° "stayed well clear" of the limit. In some variants the limit is below 140°, down to about 130°, so that was false. Removed.
- `days-we-can-launch`: the solution said which limit sets each end of the period, and in some variants both do. Reworded to what is true in every variant. I ran the course's Lambert solver for both arrival dates: all 22 rows match, two of them to 0.1 in C3, which changes no answer. Using only the arrival limit is right in 30% of variants, only the launch limit in 10%.
- `finish-the-velocity`: its solution put the porkchop plot "in the next section", and it's two sections on.
- The solver's trial values in the ordinary think (107, 177, 306 days, z about 6.1) are right.
- The plan breaks the rule in 37% of `still-in-orbit`, the line is impossible in 55% of `can-this-be-right`, and Type I wins in 20% of `long-way-or-short-way`. That last one is a bare fifth, but the answer is in kilograms, so guessing the type isn't enough.

## gravity-assist

- The glossary link on "turning angle" just before the first stop shows the formula that the second stop asks for when you hover over it. The link now comes after both stops.
- `tour-of-a-moon`: a reader who rounded the turn per flyby to 0.1° was marked wrong in 10% of variants, because the error is multiplied by the number of flybys. The prompt now asks for a hundredth of a degree. The solution spoke of "one more flyby" where up to two are needed. The flybys suffice in 38%.
- `three-times-around-jupiter`: it asked for the fastest possible speed, 18.7 km/s, which the worked example gives. It now asks how much the second and third passes could add between them (2.4 km/s). The solution didn't need changing.
- `out-of-the-solar-system` is negative in 41%, `how-low-did-it-go` in 50%.

## three-body

- `park-it-on-the-point`: "a month and a half later nearly 100,000" km was wrong. Ten times takes 23 ln 10 = 53 days. Now "less than two months after that, 100,000".
- The 5° zone was from memory. A NASA paper gives 4.5° for SOHO, for the same reason (ntrs.nasa.gov, 20040171613). The prompt keeps 5° as its own requirement, and the solution now gives SOHO's 4.5°.
- The 1.53 g/m² in `sunward-of-l1` is right: I get 1.53 from the Sun's luminosity and μ, and a paper on sails has 1.54.
- Minutes 125 to 100. The rule gives 100, and the log gave no reason for more.
- Negative in 54% of `beacon-at-l4`, 31% of `room-to-orbit`, 26% of the last part of `sunward-of-l1`.

## lab-orbit-sandbox

- `read-the-panel`: ε and h can't tell a burn above the horizontal from one below it, and the prompt simply assumed above. It now says that the spacecraft began to climb. The prompt also spoke of a simulator log as if there were one; it's now a supposition.
- `straight-up`: "dragged down within days" from 145 by 676 km. My estimate for an ordinary satellite is a couple of weeks, so it says "within weeks".
- `one-more-lap`: the linear shortcut agrees with exact orbits within the tolerance in all 800 variants.
- Negative in 53% of `near-enough`, 23% of `one-more-lap`, 51% of `missed-mars`; late in 22% of `price-of-a-bad-step`.
- The practice stays at six. Every objective is tested and the bench steps come on top.

## Doubts

- Titan's and Ganymede's μ and radii agree with the values I know, and I didn't look them up. The flyby limits (1,000 and 300 km) and the approach speeds are plausible and given in the prompt as that problem's own.
- The masses in `long-way-or-short-way` and the sail's weight in `sunward-of-l1` are suppositions, and read as such.
- Nothing is needed elsewhere.
