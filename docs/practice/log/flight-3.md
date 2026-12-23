# flight-3

Lessons: `lab-ascent-sim`, `reentry`, `reference-frames`. For each: `check` gives 0 errors and 0 warnings, every numeric or formula problem was solved a second time from its prompt in a spec file, the arithmetic and spelling tools are clean, and voice-lint has 0 flags.

## lab-ascent-sim

**Stops**
1. "The simulator": the apogee altitude, when the semi-major axis is fixed and the perigee altitude is known.
2. "Where every meter per second goes": the missing acceleration term (back pressure and steering).

**Practice** (six; the bench work is the lesson)
1. `close-the-ledger`: half done. Finish the Δv ledger to get the steering loss.
2. `hold-it-up`: steps. The pitch that holds the stage level, the slowest speed at which it can, the pitch later on.
3. `a-ton-of-payload`: steps. What a ton costs in Δv on each stage, then accept or reject a trade of mass between stages.
4. `engine-out`: method not named; needs delta-v-budgets. The Δv left over after losing one engine.
5. `choose-the-kick`: engineering call, from a table of real runs of the simulator with scatter in the kick and two limits.
6. `trim-the-steering`: written. Reply to a colleague who wants thrust along the velocity all the way.

Objectives and `exercises` unchanged. Minutes 55 to 110. The existing `optimiser-orbit` is not in the practice, because its solution leans on vis-viva, which comes later.

## reentry

**Stops**
1. "Ballistic entry": integrate the separable equation for v as a function of density.
2. "The peak deceleration": the existing stop, now with a formula to enter.
3. "Heating along the entry": the existing stop, now with a formula to enter.

**Practice**
1. `heaviest-on-tiles`: half done. The heaviest capsule a reusable tile can protect.
2. `who-takes-the-heat`: method not named; needs work-energy. The share of the energy that goes into the ablator.
3. `time-for-a-parachute`: steps, on Mars. Density at a given speed, altitude at parachute speed, heaviest capsule for a needed altitude.
4. `steep-or-slippery`: diagnosis. The real ballistic coefficient from a recorded peak.
5. `heavier-coming-home`: method not named. Tile temperature after a mass change, as a margin to the limit.
6. `angle-window`: engineering call. The band of entry angles between a g limit and a heat-load limit.
7. `lighter-capsule`: written. Why halving the mass doesn't soften the ride, and what would.

Objectives and `exercises` unchanged. Minutes 46 to 90. `allen-eggers-expression` tidied.

## reference-frames

**Stops** (the ordinary one about which frames are inertial is still there)
1. "A turning Earth": the x-component of the changing matrix times the position.
2. "The local axes": the x-component of the north unit vector.
3. "Frames at work": the existing stop on cos i, now with a formula to enter.

**Practice**
1. `where-did-it-land`: half done. Longitude from ECEF, with the quadrant trap, then a distance.
2. `radar-says`: method not named. Altitude from range and elevation over a round Earth.
3. `which-way-is-north`: method not named; needs linear-algebra. Heading from the Earth rate on level gyros.
4. `gps-speed`: steps; needs circular-motion. Speed in ECI, the overshoot if GPS speed is used for cutoff, the right cutoff value.
5. `drifting-ground-track`: diagnosis. How wrong the program's day is, from the drift.
6. `can-we-sell-it`: engineering call. Degrees of inclination the site can't provide, 0 if it can.
7. `one-frame-for-everything`: written. Reply to a colleague who wants all the software in ECEF.

One objective added, on azimuth and the inclinations a site can reach, because the lesson teaches it and none named it. `circular-motion` added to `exercises`. Minutes 38 to 90. `eci-expression` tidied, and `inclination-from-azimuth` no longer gives the formula in its prompt (it's in the hint).

I left out a stop in "Rotation matrices": it would repeat what linear-algebra already derives.

## Unsure

- In `gps-speed`, last part, taking the overshoot straight off the target lands within the tolerance. It's a sound first-order method, so I let it pass, and the solution says so.
- In `can-we-sell-it`, someone who checks only the two ends of the azimuth range is right in about four variants of five. Only a range with due east inside it catches them.
- In `choose-the-kick`, someone who ignores the max-q limit is right in about two thirds of the variants.

## Elsewhere

- `lab-ascent-sim`'s old `optimiser-orbit` uses vis-viva before it's taught. Nothing else needs changing.
