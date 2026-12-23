# orbits-2

Lessons: `keplers-equation`, `orbital-maneuvers`, `oberth-plane-changes`, `launch-windows`. For each: `check` gives 0 errors and 0 warnings, every numeric or formula problem in the practice was solved a second time from its prompt in a spec file, the arithmetic and spelling tools are clean, and voice-lint has 0 flags.

## keplers-equation

**Stops** (the ordinary one about the turning rates is still there)
1. r = a(1 − e cos E).
2. The swept area of the ellipse, ½ab(E − e sin E). It was an ordinary stop. The step from area to time now follows it in the text.
3. The Newton step for Kepler's equation.
4. The fraction of the period spent in the far half, ½ + e/π.

**Practice**
1. `time-to-the-next-photo`: half done. Minutes until a given true anomaly comes round at Mars, past periapsis.
2. `swing-east-and-west`: steps; needs approximations. The daily swing of a geostationary satellite, and how much of its eccentricity has to go.
3. `in-reach-overhead`: engineering call, method not named. Range in hand at a given time, negative if out of reach.
4. `outside-the-belts`: steps. The fraction and hours outside the radiation belts, then the largest belt edge that keeps a promise.
5. `minutes-to-the-burn`: method not named; needs vis-viva. From radius, speed and perigee to the minutes left before apogee.
6. `how-many-in-the-ring`: engineering call. How many satellites keep one in view with an overlap.
7. `quarter-past-perigee`: written. Mean against true anomaly on a Molniya orbit.

Objectives unchanged. `exercises` is now conic-orbits, vis-viva, approximations. Minutes 38 to 110. New heading "A transfer orbit, two hours later", because the section had grown too long. `dwell-fraction` tidied and left out of the practice: stop 4 now derives its answer.

## orbital-maneuvers

**Stops** (the two ordinary ones, on a prograde burn and on a far-away target, are still there)
1. The first burn of the Hohmann transfer.
2. The phase angle at departure.
3. The cost of a bi-elliptic transfer in the limit, (√2 − 1)(v₁ + v₂).

**Practice**
1. `down-from-the-high-orbit`: half done. A descending transfer at Mars.
2. `price-of-a-kilometer`: steps. The small-change form of the first burn, a reboost, the reserve for deorbiting, the years left.
3. `low-or-halfway`: engineering call; needs rocket-equation. Tons gained by one launch offer over another, negative if it loses.
4. `when-to-leave`: method not named. Minutes until the first burn of a rendezvous.
5. `which-way-did-it-point`: diagnosis; needs two-body-problem. The pointing error that explains an orbit that came out wrong.
6. `worth-the-detour`: engineering call. m/s saved by the three-burn route, negative if it costs more.
7. `aim-at-the-earth`: written. Why pointing the deorbit burn at the Earth is the wrong idea.

Fourth objective reworded so that a number can test it: "Explain why a bi-elliptic transfer can cost less than a Hohmann transfer, and find out whether it does for a given target". `exercises` is now two-body-problem, vis-viva, rocket-equation. Minutes 40 to 110. New heading "Meeting something at the far end", with the text on the phase angle and the aside on Hohmann moved under it. `dv1-formula` tidied and left out of the practice: it repeats stop 1.

## oberth-plane-changes

**Stops** (the ordinary one on dε = v·dv is still there)
1. The speed left far away after a burn at escape speed, √(2 v_esc Δv + Δv²).
2. The pure plane change, 2v sin(Δi/2).
3. The combined burn, by the law of cosines.

**Practice**
1. `brake-at-mars`: half done. The capture burn.
2. `two-degrees-at-perigee`: steps. What a small turn adds to a burn, the net saving, the best angle.
3. `dive-first`: engineering call, method not named. km/s saved by braking first and burning low, negative if it costs more.
4. `where-did-the-rest-go`: diagnosis. How far the plane turned, from the accelerometers and the radar.
5. `can-this-pad-do-it`: method not named; needs rocket-equation. Propellant for the turn the site can't provide, 0 if it can.
6. `turn-it-farther-out`: engineering call. Kilograms gained in geostationary orbit by a higher apogee that costs the rocket payload, negative if it loses.
7. `a-new-plane-for-sale`: written.

Objectives unchanged. `exercises` is now vis-viva, rocket-equation, orbital-maneuvers. Minutes 35 to 95. `oberth-energy` tidied and left out of the practice, since the text derives it.

## launch-windows

**Stops** (the ordinary one on Vandenberg is still there)
1. cos i = cos φ sin β. It was an ordinary stop. The paragraph before it gave the answer away, so that paragraph now opens the answer.
2. New: what the Earth's turning saves, to first order, ω_E R cos i. The site's latitude cancels.
3. New: where the site meets the plane, sin Δλ = tan φ / tan i. The lesson used to state this only inside a problem.

**Practice**
1. `south-from-vandenberg`: half done. The heading over the ground for a retrograde orbit.
2. `how-wide-is-the-window`: steps. The angle between the planes after a delay, m/s per minute, the width of the window.
3. `table-without-the-spin`: diagnosis. The inclination you'd see if the headings had been worked out for a still Earth.
4. `scrubbed-at-dawn`: engineering call. Hours to the next allowed launch.
5. `payload-over-the-poles`: method not named; needs rocket-equation. The payload for a polar orbit, from the payload for the station's inclination.
6. `coast-to-the-equator`: method not named; needs orbital-elements. Minutes to spare in the parking orbit, negative if there aren't any.
7. `twenty-minutes-late`: written. Why a new heading doesn't rescue a late launch.

Fourth objective reworded, because "compare" couldn't be tested with a number: "Explain what a parking orbit buys over direct ascent, and work out how long the coast in it has to last". `exercises` is now reference-frames, rocket-equation, orbital-elements, oberth-plane-changes (circular-motion is out). Minutes 32 to 95. One line added to the recap for stop 2. In the solution of `late-launch-cost` I took out the small-angle form, which the new steps problem asks for. `window-spacing` isn't in the practice: it gives the formula of stop 3 in its prompt.

## Unsure

- Real things written from memory, not looked up: the August 2014 launch that left two Galileo satellites on the wrong orbit (`which-way-did-it-point`), and the latitudes of Tanegashima (30.4°) and Satish Dhawan (13.7°).
- `table-without-the-spin`: someone who adds the ground's speed to the full orbital speed, and doesn't scale the sum back, lands inside the tolerance every time. It's a fair approximation, so I let it pass.
- `scrubbed-at-dawn`: someone who always says "tomorrow" is right in about half of the variants, and so is someone who never checks the heading.
- `can-this-pad-do-it`: the answer is 0 in a little under half of the variants.

## Elsewhere

Nothing needs changing in other lessons, the glossary or the app.
