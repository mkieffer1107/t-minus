# orbits-3: rendezvous, perturbations, orbit-zoo, interplanetary

All four are finished: `check` at 0 errors and 0 warnings, `try.ts` with nothing to fix, `arith.ts` clean on the new problems (one unit conversion it doesn't follow), spelling clean. Every new numeric or formula problem was solved again from its prompt in a spec file, by another method where there was one (free drift evaluated directly, laps tried one by one, the decay integrated in steps, planets moved day by day), with the likely wrong ways. The existing problems in the lists weren't solved again, except `catch-up-time`. Nothing was looked at in the browser.

"Half done", "steps", "unnamed" (nobody says which method), "earlier" (needs an earlier lesson), "call" (an engineering decision) and "written" are the kinds in the brief. No id, answer or existing `##` heading was changed.

## rendezvous (105 min)

**Stops:** the period of the phasing orbit; the leftover acceleration at a height x (the 3n²x term); the average drift −3C; where a forward push leaves you after one orbit. Two ordinary thinks: how slowing down can catch anything (reworded, because the heading and the summary give away "retrograde"), and, new, where a cargo ship goes if its thrusters quit below the station.

**Practice**
1. `finish-the-hop` (new, half done): a radial hop along the V-bar, and what it costs with the stop.
2. `catch-up-time` (existing).
3. `fewest-laps` (new, unnamed, call, earlier: rocket-equation, vis-viva): an altitude floor against a propellant allowance. Each limit decides in about half the variants, and the two never give the same number of laps.
4. `burn-from-below` (new, steps, earlier: orbital-maneuvers): the gain during the last coast, when to burn, how late it may be.
5. `tool-adrift` (new, unnamed): a lost tool one orbit later; ahead or behind, half and half.
6. `if-it-quits` (new, unnamed, call): the fastest safe approach at a given distance.
7. `which-way-in` (new, written): V-bar or R-bar for a ship that mustn't fire at the station.

**Objectives:** the last is now choosing an approach and saying where the chaser goes on each if its thrusters quit.

**Other:** the first section was over the length limit, so the part on different circular orbits has a new heading, "When the chaser starts in a lower orbit", and `catch-up-time` moved there with it. `keplers-equation` came out of `exercises` (only the mean motion is used).

## perturbations (100 min)

**Stops:** the node's rate from the torque and the part of **h** that goes around; the decay rate da/dt (the existing think, now with a formula). The rough inclination of a Sun-synchronous orbit is a new ordinary think; it used to be worked out in the text.

**Practice**
1. `finish-the-drag-budget` (new, half done): hours a day a thruster has to run when the Sun is active.
2. `sso-inclination` (existing).
3. `same-light-again` (new, steps, call): how often the light repeats, then the inclination for a wanted interval.
4. `slipping-clock` (new, unnamed, diagnosis): an inclination error from a drifting crossing time.
5. `time-to-come-down` (new, steps, call, earlier: first-order-odes, atmosphere): lifetime through thickening air, then how far to lower the orbit for a 5-year limit. The answer is 0 in 30% of variants.
6. `what-pulls-it-down` (new, unnamed, diagnosis): air or a leaking valve; 0 in half.
7. `read-the-records` (new, written): name the force behind each change, and explain the budget to a manager.

**Objectives:** all four sharpened.

**Other:** new heading "The space station's node", for length. The one voice flag (Lagrange's planetary equations) was there before. `decay-formula` asks the same as the second stop, so it isn't in the list. A stop for the apsidal rate would be a page of algebra; it's still quoted, as before.

## orbit-zoo (95 min)

**Stops:** the footprint angle from R, z and ε; the least number of caps that cover the Earth. The geostationary think now asks why 23 h 56 min, because the table above it gives the period and the altitude.

**Practice**
1. `finish-the-download` (new, half done): gigabytes a day through one station, with the average pass.
2. `walker-phasing` (existing).
3. `dish-behind-the-trees` (new, unnamed, call): does the line to a geostationary satellite clear the trees; blocked in about a quarter.
4. `polar-rings` (new, steps, call): the strip one ring covers, the whole constellation, and whether one fewer per ring saves anything. It uses 32 fixed pairs of λ and S, picked so that one fewer costs satellites in a bit more than half of them.
5. `delay-limit` (new, unnamed, call): fewest satellites under a limit on delay.
6. `move-the-slot` (new, steps, call, earlier: rendezvous): the cost of moving along the ring, and the number of days that loses the least service.
7. `two-tilts` (new, written, earlier: perturbations): two inclinations in one shell.

**Objectives:** all five sharpened.

**Other:** new heading "How many it takes", for length; `walker-phasing` stays with the notation just before it. `footprint-expression` asks the same as the first stop, so it isn't in the list.

## interplanetary (100 min)

**Stops:** the sphere of influence from the two errors; the departure burn; the synodic period. The wait at Mars is a new ordinary think, with its working moved into the answer.

**Practice**
1. `finish-the-arrival` (new, half done): capture into a long ellipse at Mars or Venus.
2. `hohmann-vinf` (existing).
3. `orbit-an-asteroid` (new, unnamed, earlier: vis-viva): mass from size and density, sphere of influence, longest lap.
4. `next-window` (new, unnamed): days to the next departure, from the date of the last opposition.
5. `room-on-the-stage` (new, unnamed, call, earlier: rocket-equation): room left for the probe, negative in 46%.
6. `stopped-early` (new, steps, earlier: oberth-plane-changes): how an error in the burn grows, then the accuracy to require.
7. `station-up-high` (new, written, earlier: orbital-maneuvers): why a filling station in a high orbit costs more.

**Objectives:** all four sharpened.

**Not done:** the phase angle isn't a stop, because orbital-maneuvers derives it.

## Less sure of

- From memory, not looked up: the 5-year rule for bringing satellites down (the prompt says only "the rules it's licensed under"); Iridium's λ of about 20° with 6 rings of 11; that operators aim a little to one side in inclination so that the crossing time drifts back.
- The scale heights (57 to 66 km) and the densities at 450 and 550 km in `time-to-come-down` and `what-pulls-it-down` are values between those in the lesson's table, good to a factor of a few like the rest.
- `polar-rings` leaves out the seam where the last ring meets the first going the other way. The prompt says so.
- `move-the-slot` is to first order. The exact answer is within 2% over the ranges used, inside the tolerance.
- The later lesson starlink-satellites also teaches waiting for the node to drift and the race between thruster and drag, so I kept away from both here.

Nothing is needed from anybody else's files.
