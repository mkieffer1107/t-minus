# comms-4: gnss, lab-gps-solver, satellite-networks

All three are finished. For each: `check` 0 errors and 0 warnings, `voice-lint` 0 flags, `try.ts` nothing to fix with my own solutions accepted 100%, `arith` clean on the new problems (apart from its misreading of `arccos` in degrees). Nothing was looked at in the browser.

## gnss (minutes 45 → 100)

**Stops:** processing gain (chip rate over data rate); how a step changes the predicted pseudorange; HDOP of the toy geometry (an existing think, now with a formula); net rate of an orbiting clock. The plain "subtract the pseudoranges" think is unchanged.

**Practice**

| Problem | Kind | Asks |
|:--|:--|:--|
| `finish-the-fix` | half done | one linearized step, distance from the guess |
| `bad-clock` | method not named | which way and how far one satellite's clock is off, from a station's residuals |
| `inside-the-building` | method not named, uses channel-capacity | how many dB a building may take |
| `second-beacon` | engineering call | cable to spare, or short |
| `second-frequency` | steps, uses probability-noise | ionosphere-free range, L1 delay, whether it's worth it |
| `atomic-clock-for-the-rocket` | written | reply to a proposal |
| `clock-for-a-low-orbit` | steps | altitude where the effects cancel, factory setting, time to a given error |

**Objectives:** sharpened, five now. **`exercises`:** channel-capacity, probability-noise (linear-algebra and orbit-zoo removed, the seven don't need them).

## lab-gps-solver (minutes 55 → 120, including about 20 at the bench)

**Stops:** the east entry of a row of the geometry matrix; VDOP with one satellite overhead and three lifted to an elevation. Both come after the last step of their section. Steps and measurements are untouched.

**Practice**

| Problem | Kind | Asks |
|:--|:--|:--|
| `finish-the-flat-sky` | half done | predicted scatter in Flatland |
| `rocket-sled` | method not named | clock error from two beacons at the ends of a track |
| `one-iteration` | steps, uses approximations | error left after one step, its size, longest time between fixes |
| `clear-the-trees` | engineering call | meters of forest to cut, 0 if none (about half the variants) |
| `bunched-satellites` | written, existing | |
| `supplier-claims` | method not named, uses probability-noise | how many σ the measured scatter is above the claim |
| `a-clock-held-wrong` | steps | height error from a clock held wrong, and when the alarm goes |

**Not done:** no stop in Flatland, "Four unknowns" or the Monte-Carlo section, because steps follow there or the practice already asks for it.
**Objectives:** sharpened, six now. **`exercises`:** gnss, probability-noise, approximations (optimization removed).

`supplier-claims` comes out negative (better than claimed) in only about 3% of variants. It asks for a number and not for a verdict, so I left it.

## satellite-networks (minutes 42 → 105)

**Stops:** the footprint's half-angle; the break-even distance between fiber and lasers; Δv to drop the perigee (the existing "guess the Δv" think keeps its guess and now asks for the formula too). The old derivations are in the answers in full.

**Practice**

| Problem | Kind | Asks |
|:--|:--|:--|
| `how-far-from-a-gateway` | half done | greatest user to gateway distance with two different masks |
| `hill-to-the-west` | method not named, uses orbit-zoo | seconds without service, 0 if none (37% of variants) |
| `fiber-or-sky` | engineering call | ms saved by laser, negative if the cable wins (30%) |
| `homes-in-one-cell` | method not named, uses channel-capacity | homes that can still sign up, negative if oversold (61%) |
| `whole-band-everywhere` | written | reply to "use the whole band in every cell" |
| `lower-the-shell` | steps | capacity per area, gain from a lower shell, extra satellites |
| `how-low-can-it-get` | method not named, two limits, uses electric-propulsion | altitude reached before a wheel fails (time limits 59%, propellant 41%) |

**Objectives:** sharpened, one added on how long a satellite can serve a terminal. **`exercises`:** orbit-zoo, channel-capacity, electric-propulsion (link-budget removed; it's still a prerequisite).

## Needed elsewhere, and doubts

- `electric-propulsion` and `rocket-equation` are not among the prerequisites of `satellite-networks`, directly or through others. Part 3 comes earlier, and the lesson used the rocket equation before I came, so a learner going in order is fine. Someone jumping ahead could meet `how-low-can-it-get` unprepared. Adding `electric-propulsion` to `prereqs` would settle it; I left `prereqs` alone.
- I didn't check whether glossary cards (DOP, processing gain and so on) show a stop's answer on hover.
- Written from memory and not looked up: how long indoor receivers integrate, and a chip-scale atomic clock's stability of about 1 part in 10¹¹ (both in gnss).
- Made up to be plausible: the signal ratios in `homes-in-one-cell` and `whole-band-everywhere`, the hold times in `fiber-or-sky`, the thruster and failure numbers in `how-low-can-it-get`.
- `how-low-can-it-get` leaves out drag, and says so.
