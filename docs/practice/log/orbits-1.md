# orbits-1: two-body-problem, conic-orbits, vis-viva, orbital-elements

Every new numeric problem was solved again from its prompt in a spec file, with the usual wrong ways too. Formula steps were checked by reading only. All four lessons end with 0 errors, 0 warnings, 0 voice flags and nothing for `try.ts` to fix. Nothing was looked at in a browser.

## two-body-problem (100 min)

**Stops.** μ = G(m₁ + m₂), from subtracting the two equations (adding them, for the center of mass, is now in the text). The quantity whose rate of change is −μṙ/r². dA/dt = h/2. The ordinary one about the fixed plane stays.

**Practice**
1. `finish-the-high-point` (new, half done): greatest altitude after an engine stops early.
2. `weigh-the-moonlet` (new, steps, needs momentum-impulse): total mass from a pair's motion, a number, the small body's mass from the wobble, the speed change from an impact.
3. `one-orbit-late` (new, written): a colleague wants to launch one lap later.
4. `keep-the-camera-on-it` (new, steps, a decision): turning rate, its value at perigee, the span of altitudes a camera can use (none in 40%).
5. `engine-seen-from-the-ground` (new, method not named, needs rocket-equation and specific-impulse): a supplier's Isp checked against a radar fix.
6. `areal-rate-sweep` (existing).
7. `visit-the-navigation-satellite` (new, method not named, a call): Δv margin for matching velocity at the top.

**Objectives.** The first, second and fourth now name a use.

**Other.** `rotational-dynamics` left `exercises`, since the seven don't need it. No aiming-beside-a-planet problem, because rotational-dynamics has `aim-for-mars`.

## conic-orbits (100 min)

**Stops.** r̈ = −h²u²u″. r = h²/(μ(1 + e cos ν)). ε = −μ(1 − e²)/(2p). r = a at the end of the short axis.

**Practice**
1. `finish-the-two-fixes` (new, half done): apoapsis altitude at Mars from two sightings.
2. `far-side-of-the-burn` (new, steps): e after a burn, apogee altitude, allowed speed error.
3. `visitor-or-not` (new, method not named): farthest distance from the Sun, 0 if it leaves (44%).
4. `oscillator-not-quite-one` (existing, written).
5. `how-long-an-ellipse` (new, a call with two limits, about half each).
6. `bent-by-the-flyby` (new, method not named): turn angle of a hyperbola.
7. `where-to-fire-the-deorbit-burn` (new, method not named, needs rocket-equation and gravitation): angle ahead of the target, 0 if it never gets down (28%).

**Objectives.** The first no longer prints the orbit equation, which gave a stop away. The second now asks what becomes of the body.

**Other.** Two paragraphs in "Solving for the shape" were trimmed to stay under the length warning.

## vis-viva (95 min)

**Stops.** ε = −μ/(r_p + r_a). v from the two forms of the energy. The period (an existing stop, now with a formula to type). The ordinary one about a circle and a → ∞ stays.

**Practice**
1. `finish-the-mars-capture` (new, half done): burn into an orbit of a given period.
2. `which-drop-off` (new, a call, needs rocket-equation): two launch offers compared by mass on station.
3. `speed-up-or-slow-down` (existing, written).
4. `drifting-off-the-slot` (new, steps, needs approximations): period error, drift a day, change of size for a move.
5. `apogee-from-period` (existing).
6. `how-many-thrusters-fired` (new, method not named, needs momentum-impulse): a diagnosis from two periods.
7. `room-on-the-stage` (new, a call, needs rocket-equation): probe mass left to add, or to take off.

**Objectives.** The first and fourth now name a use.

**Other.** `how-many-thrusters-fired` takes a small difference of large numbers, and the prompt says to carry every figure. Five in the semi-major axis are enough. Answering "eight" is right in about a quarter of variants.

## orbital-elements (105 min)

**Stops.** ṙ = (h/p) e sin ν. sin φ = sin i sin u. The westward shift 360° T/T_sid (an existing stop, now with a formula). The ordinary one about elements that lose their meaning stays.

**Practice**
1. `finish-the-point-below` (new, half done): longitude below the satellite, after the last of the three rotations.
2. `orbit-from-a-map` (new, steps, needs vis-viva): size, altitude and inclination read off a ground track.
3. `what-changed-overnight` (new, written, needs vis-viva): two days of catalog entries.
4. `lowest-inclination` (new, a call): the cities or the launch pad decides (about 65 to 35).
5. `refund-for-three-degrees` (new, a diagnosis, needs reference-frames): GPS velocity is relative to the ground.
6. `next-pass-over-the-dish` (new, method not named): hours to the first usable crossing.
7. `raan-from-state` (existing).

**Objectives.** The second, third and fourth now name what the reader does.

**Other.** In `refund-for-three-degrees`, taking the angle from the northward speed and √(μ/r) is accepted when the orbit is prograde. That's a sound method. In `next-pass-over-the-dish`, going to the nearest crossing is often right; the window decides the rest.

## Elsewhere, and what I'm unsure of

- Nothing outside these files has to change. Glossary cards for terms used near a stop may show the result it asks for.
- Decision problems have a lazy answer that is right in a share of variants, given above.
- From memory, not looked up: the DART remark in two-body-problem (no figures given), slot width of about a tenth of a degree in vis-viva, and "about 1° a day" for Ω in orbital-elements. Masses, thrusts and limits in the problems are plausible round values and describe no particular machine, though the 130 N thrusters are close to those on real cargo ships.
