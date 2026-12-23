# check-flight-1

Lessons: `atmosphere`, `aero-forces`, `max-q`. Solved blind with `--n 2`, then read. After the changes: check 0 errors and 0 warnings, `try.ts` nothing to fix, voice 0 flags, spelling clean, `arith.ts` clean on the new problems. Nothing was looked at in the browser.

## Blind results

| Lesson | Agreed | Differed |
|:--|:--:|:--:|
| atmosphere | 17 | 0 |
| aero-forces | 19 | 0 |
| max-q | 19 | 0 |

No answer key was wrong. The written problems aren't in the count: I read their rubrics and solutions with the lesson instead of writing my own answers first.

## atmosphere

- `balloon-morning`: in some variants the air was thinner than the standard, so "how much of the allowance is left" came out larger than the allowance. The air is now always denser than the standard. Outside the allowance in about 42% of variants. Its closing moral is gone.
- `venus-balloon`: the tolerance is 10% instead of 8%, because the geometric mean of the two temperatures, a fair choice, was refused at the lowest pressures. The surface's or the balloon's temperature alone is still refused every time. The hint now writes the molar mass as the course does in this part. Pressures and temperatures checked against a published table (50 km: 1.066 bar, 75 °C; 55 km: 0.53 bar, 27 °C).
- `fairing-vents`: some variants had the rocket at 440 m/s only 2 km up, about 5 g of net acceleration. Speeds are now held to what 20 m/s² from the pad gives. The limits (2.4 to 3 kPa/s) are sound: a search shows 2.8 in SpaceX's guide.
- Summary: "thins out exponentially" gave away the second stop. Now "thins out".
- `lost-hatch`: the air was enough in 35% of variants. Ignoring the outside pressure gets the sign right in 58%, but never the number.

## aero-forces

- `coast-down`: with a light rocket the speed fell by up to 7% in the half second, and somebody who used the first radar speed instead of the middle one was refused in 12% of variants. The drop is now under 4.4%, inside the tolerance.
- `fire-the-drogues`: when the answer is 0 the solution went on to work out a height without saying why. It now says the speed limit is being taken by itself. 0 in 42% of variants.
- `coefficient-comparison`: Mach 0.3 was placed in "the first seconds" of a flight. Now "the first twenty seconds or so".
- Apollo's 25 m and Orion's 35 m main parachutes confirmed (83.5 and 116 feet, NASA).

## max-q

- `wind-this-morning`: the tolerance is 3 kPa·degrees instead of 2. Subtracting the two exact wind angles, which is a fair way to do it, differs from the small-angle key by up to 2.9 and was refused in 6% of variants. Forgetting that a weaker wind also hurts is refused in half the variants.
- Would exceed the limit: `uprated-engines` 24%, `wind-this-morning` 30%. `still-rising` is past the peak in 58%, `gauge-reading` is 0 in 40%.

## Left, or in doubt

- max-q, second objective ("altitude, time and size"): the seven test the size, and the height only for the gust force. The time of Max-Q is tested only by `toy-time`, which isn't in the practice.
- The drogue limits (kPa and m/s) and the qα limits I couldn't confirm from a source. The prompts give them as this vehicle's own numbers, so I left them.
- The author's note stands: the glossary entries for Max-Q, terminal velocity and scale height state what the stops ask for.
