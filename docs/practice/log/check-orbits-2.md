# check-orbits-2

Lessons: `keplers-equation`, `orbital-maneuvers`, `oberth-plane-changes`, `launch-windows`. All four were solved blind with `--n 2` before any lesson file or the author's log was opened. After the changes each has 0 errors and 0 warnings, `try.ts` has nothing to fix, voice 0 flags, spelling clean, and `arith.ts` is clean on the new problems.

## Blind results

| Lesson | Agreed | Differed |
|:--|:--:|:--:|
| keplers-equation | 26 | 0 |
| orbital-maneuvers | 21 | 0 |
| oberth-plane-changes | 21 | 0 |
| launch-windows | 19 | 0 |

No answer key was wrong. (Written problems aren't in the count. I worked their numbers separately and they agree with the rubrics.)

## keplers-equation

- `minutes-to-the-burn`: the prompt said "a long climb toward geostationary height", and the orbit that comes out can top out thousands of kilometers above or below that. It now says the climb was meant to reach about that height and nobody knows how high it will go. Assuming a geostationary apogee is accepted in 5% of variants.
- `how-many-in-the-ring`: leaving out the overlap gave the right number in 52% of variants. One case changed (the Tundra orbit now needs four satellites, not two), and it's 34%. Using the angles alone went from 23% to 6%. The new cases were solved again independently, 3,000 variants, all accepted.
- `in-reach-overhead` is negative in 46%. `swing-east-and-west/4` is 0 in 28%.

## orbital-maneuvers

- `aim-at-the-earth`: the solution worked with 7.569 km/s where the prompt gives 7.67 and a 0.1 km/s burn. Now 7.57 throughout, so the low point is 62 km (was 60). The rubric's "roughly 60" stands.
- The August 2014 Galileo launch in `which-way-did-it-point`: a search confirms the date, the Soyuz/Fregat stage, the upper stage firing while misoriented, and the wrong orbit.
- `low-or-halfway` is negative in 43%, `worth-the-detour` in 41%.

## oberth-plane-changes

- The last paragraph of the lesson printed cos i = cos φ sin β, which is the first stop of the next lesson. It now says only that such an equation is coming. (Reference frames derives the same relation much earlier, and the next lesson says so.)
- `two-degrees-at-perigee/4`: the best angle was found again by searching the exact costs. The key's estimate is within tolerance in every variant.
- `turn-it-farther-out`: a reader who also splits the turn between the two burns is refused in about 0.2% of variants. Left alone.
- `dive-first` is negative in 53%, `turn-it-farther-out` in 64%, and `can-this-pad-do-it` is 0 in 46%.
- Latitudes: 13.7° for Satish Dhawan is confirmed (13.72°). For Tanegashima one source gives 30°24′, which is the 30.4° used, while JAXA's overview rounds the site to 31°. Kept.

## launch-windows

- `coast-to-the-equator`: "should do that as it crosses the equator" could fairly mean a burn centered on the crossing, which lights the engine up to a minute earlier and was marked wrong every time. The prompt now says the burn starts at the crossing.
- `scrubbed-at-dawn`: "always tomorrow" was right in 54% of variants. With the limits at 112°, 115° and 120° it's 47%, and never checking the heading is right in the other 53% (it was 46%). The two add up to 100%, so neither can go much lower without the other going up.
- `coast-to-the-equator` is negative in 45%.

## Doubts

- `table-without-the-spin`: adding the ground's speed to the full orbital speed, without scaling the sum back, is accepted in every variant. It's a fair approximation (within 0.2°), so I left it, as the author did.
- `two-degrees-at-perigee/4` accepts a flat guess of 2.5° every time, because the true answer only runs from 2.25° to 2.8°. The earlier parts carry the problem.
- `south-from-vandenberg`: using the ground's speed at orbit height instead of at the surface shifts the answer by about 0.2 to 0.4°, inside the 0.6° allowed.
