# check-orbits-3

Lessons: `rendezvous`, `perturbations`, `orbit-zoo`, `interplanetary`. All four were solved blind with `--n 2` before any lesson file or the author's log was opened, then read. At the end each has 0 errors and 0 warnings, `try.ts` has nothing to fix, spelling is clean, and `arith.ts` is clean on the new problems (it lists only two unit conversions in `orbit-an-asteroid`). Voice is at 0 flags except one in `perturbations`, below.

## Blind results

| Lesson | Agreed | Differed |
|:--|:--:|:--:|
| rendezvous | 18 | 0 |
| perturbations | 20 | 0 |
| orbit-zoo | 20 | 0 |
| interplanetary | 17 | 0 |

No answer key was wrong. (Written problems aren't in the count. I worked those by hand, and their numbers agree with the solutions.)

## rendezvous

Nothing changed. The working in the stops and solutions was followed line by line. Signs: `tool-adrift` negative in 49%.

## perturbations

- `what-pulls-it-down`: the tolerance (9 µN) was wide enough that someone who never asked whether the air explains the loss, and just reported the leftover force, could be marked right when the answer is 0. The loss with no leak is now 15 or 20% off the model, still inside the stated 25%, and the tolerance is 2.5 µN. The satellites are 500 to 900 kg and the leaks 80 to 250 µN. Over 800 variants the answer is 0 in 52%, and the leftover force is now marked wrong in 90% of those (47% of all variants). The other variants do have a leak, so there it's the right answer. I solved the two new variants again and they agree. The solution also no longer says "−1.2 m a day more than that".
- `same-light-again`: "the same angle to the Sun again" had a second reading, because a plane usually makes the same angle with the Sun twice in one cycle, and the Sun's height above the equator changes too. It now asks when the node is back in the same place relative to the Sun, and says to leave the seasons out.
- `read-the-records`: the reply to the manager called satellite A "the station". Fixed.
- `finish-the-drag-budget`: the last sentence of the solution was muddled ("would have needed 6 times less"). It now gives the hours for the middle of the cycle.
- Signs: `slipping-clock` negative in 50%; the last part of `time-to-come-down` is 0 in 30%.

## orbit-zoo

- `finish-the-download`: the prompt ended by asking for the average pass, while the answer is in gigabytes. It now says to work that out and then the gigabytes.
- One `catch` in the first stop had the "isn't X, it's Y" shape. Reworded.
- Signs: `dish-behind-the-trees` negative in 26%, `polar-rings` part 3 in 44%.

## interplanetary

- `stopped-early`, part 3: "the next probe" had no trajectory, and the answer depends on it. It now leaves the same parking orbit with the same C3.
- Signs: `room-on-the-stage` negative in 46%.

## Numbers the author had from memory

- The 5-year rule: confirmed (FCC, adopted September 2022, for satellites ending their mission below 2,000 km).
- Iridium: 6 planes of 11 at 780 km confirmed. The λ of about 20° is my own calculation from 780 km and a lowest elevation of 8.2°, and that 8.2° is from memory; the search didn't turn it up.
- Aiming to one side in inclination: a search confirmed that the Sun's gravity drifts the inclination and that operators correct it (Landsat about once a year). It didn't show the deliberate offset in so many words. The sentence says "often", and I left it.
- Densities and scale heights at 450, 550 and 600 km: they fit the lesson's own table (interpolating gives H of 56 km between 400 and 500, 62 between 500 and 600).

## Left alone

- The voice flag in `perturbations` ("Lagrange's planetary equations", no link) was in the lesson before this work. A glossary entry would clear it.
