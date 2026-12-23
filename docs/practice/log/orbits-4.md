# orbits-4: lamberts-porkchop, gravity-assist, three-body, lab-orbit-sandbox

All four are finished. Each passes `check` with no errors or warnings, and `try.ts` with nothing to fix. The new problems were solved again from their prompts in spec files, with the likely mistakes, and `arith.ts` finds nothing wrong on them.

"Half done", "steps", "unnamed" (nobody says which method), "earlier" (needs an earlier lesson), "call" (an engineering decision) and "written" are the kinds in the brief.

## lamberts-porkchop (105 min)

**Stops:** the smallest semi-major axis that still reaches both points; what it becomes at a 180° sweep; the tilt of the transfer plane near 180°. An ordinary think in "Solving it numerically" asks what two trial values say and what to try next. The section on porkchop plots was too long for the checker, so its last part has a new heading, "The ridge at 180°".

**Practice**
1. `finish-the-velocity` (new, half done): departure energy from the Lagrange coefficients.
2. `still-in-orbit` (new, unnamed): days between a flight time and the parabolic limit; negative if the path is a hyperbola.
3. `can-this-be-right` (new, unnamed, call): one line of solver output, possible or not.
4. `how-close-to-180` (new, steps, earlier: oberth-plane-changes): how close to 180° a launch may come.
5. `days-we-can-launch` (new, call, earlier: interplanetary): count the usable days in a table, against a launch limit and an arrival limit.
6. `long-way-or-short-way` (new, unnamed, call, earlier: rocket-equation): Type I or Type II by mass delivered.
7. `no-solver-today` (new, written): how to solve it with nothing but a propagator.

**Objectives:** the first, third and fifth now ask for something done with the result.

**Left out:** `pick-a-launch-period` stays in the lesson but not in the practice.

## gravity-assist (95 min)

**Stops:** the size of the velocity change; the turn angle from the closest approach (was an ordinary think); the approach speed that gives the most (was an ordinary think).

**Practice**
1. `finish-the-flyby` (new, half done): the speed after an oblique approach.
2. `aim-point` (new, steps): how far to one side to aim, then the burn that corrects a miss.
3. `out-of-the-solar-system` (new, unnamed, call, earlier: vis-viva): room between the farthest pass that escapes and the radiation limit.
4. `how-low-did-it-go` (new, unnamed): altitude of a flyby from the velocities before and after.
5. `falling-toward-the-sun` (new, unnamed, earlier: conic-orbits): the new perihelion after a pass at Venus.
6. `tour-of-a-moon` (new, call): what the engine must supply if the flybys don't suffice.
7. `three-times-around-jupiter` (new, written): a colleague wants more from one flyby than it can give.

**Objectives:** the last now includes deciding whether one flyby is enough.

**Left out:** `best-vinf-expression`, because a stop now has the same answer.

## three-body (125 min)

**Stops:** the distance to L1, from the balance of forces. An ordinary think asks where the 0.0385 for L4 comes from (its answer is a condition with working, which doesn't fit one formula). The three thinks that were there stay.

**Practice**
1. `never-get-away` (new, half done): the fastest a dead satellite may move and be sure to stay near the Moon.
2. `beacon-at-l4` (new, unnamed, call): will a beacon stay at L4 of a pair of asteroids?
3. `sunward-of-l1` (new, steps, call): a solar sail that holds a spacecraft nearer the Sun, down to the kilograms left for it.
4. `room-to-orbit` (new, unnamed, call): is there any room to orbit a small asteroid?
5. `silent-relay` (new, unnamed): days a relay can stay silent at Mars or Venus.
6. `l2-eclipse` (existing).
7. `park-it-on-the-point` (new, written): why not to sit exactly on L1.

**Objectives:** the first now asks what stays constant.

## lab-orbit-sandbox (115 min: 95 by the rule and the 20 there was for the bench)

The steps, figures and measurements are as they were. The lab has no safety warnings.

**Stop:** one, the burn that closes a small gap in one lap. It comes after the last step of its section. Every other section ends in a step or a measurement, so none of them could take one.

**Practice** (six)
1. `read-the-panel` (new, half done, earlier: two-body-problem): which way a burn pointed, from energy and angular momentum.
2. `price-of-a-bad-step` (new, steps, earlier: numerical-integration): Euler's false climb against real drag, and whether the run is done in time.
3. `near-enough` (new, unnamed, call): can an engine that may stop early do without a correction?
4. `one-more-lap` (new, unnamed): the burn after a missed rendezvous, starting from an orbit that isn't circular.
5. `missed-mars` (new, unnamed): days to move the departure after a miss.
6. `straight-up` (new, written): a colleague wants to climb by burning upward.

**Objectives:** the second, third and last ask for more than flying it.

**Left out:** the five older problems that aren't quick checks stay in the text. They prepare each step.

## Doubts

- From memory, not looked up: Titan's and Ganymede's μ, radius and lowest flyby altitudes in `tour-of-a-moon`; the 1.53 g/m² for a perfect sail in `sunward-of-l1`; and in `park-it-on-the-point`, the 5° zone around the Sun. The launch vehicle's mass figures in `long-way-or-short-way` are plain suppositions.
- `room-to-orbit` states that same-sense orbits hold out to about half the L1 distance. That's a rule of thumb, and the prompt says so.
- Some wrong ways still pass now and then: altitude for radius in `finish-the-flyby` (11%), all the velocity taken as sideways in `falling-toward-the-sun` (22%), only the arrival limit in `days-we-can-launch` (30%), distance from the Earth in place of the center of mass in `never-get-away` (9%).
- `one-more-lap` uses the linear shortcut. Against exact orbits it's inside the tolerance in every variant tried.

## Changes needed elsewhere

None.
