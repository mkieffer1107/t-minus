# capstone-2: mars-mission, capstone-design, where-next

## mars-mission (120 min, was 45)

**Stops.** (1) *How long the trip takes*: the wait on the surface, from how far ahead each planet is at the two ends, `(2π − 2φ)/(n_E − n_M)`. (2) *Heavy landers at Mars*: the ballistic coefficient of a lander `k` times as long (`kβ`); this was a plain think. (3) *Power for the plant*: the day-and-night average on a flat array, `S/π`. The two other thinks (the transit-time table, the net reaction) are as they were.

**Practice.**
1. `finish-the-methane` (half done): the methane to land if the plant makes only the oxygen.
2. `shortest-crossing` (choice under two limits, tanks and heat shield; nobody names the method).
3. `last-of-the-fall` (steps): Δv of a landing burn from the speed and the deceleration, its propellant, then a heavier ship.
4. `thirsty-plant` (diagnosis): from one day's readings, is hydrogen being lost, and how much.
5. `plant-pays-for-itself` (steps): how long a power plant takes to make its own mass in propellant, then what an earlier window saves.
6. `storm-before-the-window`: tons over or short on departure day after a dust storm.
7. `long-poles` (written, existing): now asks for a size and a number of windows.

**Objectives.** All four reworded to what the practice tests. `exercises` is now rocket-equation and interplanetary (reentry and space-power removed).

**Suppositions of mine, plausible and stated as givens in the problems:** power plant 100 to 160 kg/kW; 35 to 55 MJ of electricity per kg of propellant; generator 4.5 MJ/kg (about 37% of the 12 MJ/kg in the propellant); 4 to 8% of the light left in a storm; landing reserve 0.9 to 1.1 km/s. The crossings in `shortest-crossing` come from the same family of orbits as the lesson's table.

## capstone-design (135 min, was 100)

**Stops.** (1) *The design chain*: the mass of a tank wall, `2pVρ/σ`. (2) *Sizing one stage*: the closed form for the propellant (was a plain think; "is there a ratio with no answer?" stays with it). (3) Same section: the ceiling on Δv, `v_e ln(1 + 1/a)`. (4) *Can it lift off, and can it steer?*: `μ_c = 6F/(mL)`. A new plain think works out the 9.75 km/s for the reader's orbit. The think on the best split is as it was.

**Practice.**
1. `finish-the-booster` (half done): thrust-to-weight of a booster just sized.
2. `heavier-on-top` (steps): pad mass as a formula, a number, what a heavier upper stage costs, and how much growth the engines allow.
3. `do-the-numbers-agree` (diagnosis): does the dry mass on a sheet fit the tanks on its drawing; 0 in half the variants.
4. `narrowest-that-steers` (choice): a diameter, limited by the steering or by the building's height, about half and half.
5. `engine-came-in-short` (needs staging): Δv against the 3% rule with a stage that came out heavy and an engine that came out weak.
6. `design-review` (written, existing): now about the reader's vehicle for the new requirement.

Six and not seven: the design itself is the big exercise, and the review takes longer than any problem.

**Objectives.** Unchanged. `exercises` is now rocket-equation, staging, pressure-vessels. `tvc-rod` has a proper left side and two catches. The minutes rule gives 105; I added 30 for the work in the workbook, which the rule leaves out.

### The workbook

**The requirement:** 25 t to a 400 km Sun-synchronous orbit from Vandenberg, 9.75 km/s (9.4 + 0.28 for the lost head start + 0.07 against the rotation), 10% margin. It's passed from the lesson as `payload=25 dv=9.75 margin=10`. The reference design's worked numbers in the text are untouched.

**The starting vehicle there** (reference hardware): 1,155 t, both stages close, and four checks fail: liftoff F/W 0.45 (needs 1.2), upper-stage F/W 0.47 (needs 0.5), length over diameter 36 (limit 30), μ_c 0.20 (needs 0.5).

**What changed in the code** (`vehicle-workbook.tsx`, `_cap2-vehicle.ts`):
- The limits and one pure function, `judge`, moved to `_cap2-vehicle.ts` so that tests can reach them. The sizing model isn't touched.
- The first line of the check list is the requirement. Lower it and the line turns to ✗ and says that it isn't the reader's to lower; a button on the Mission page puts it back. Values are compared as shown, because the payload slider can't always land on exactly 25.
- All four `auto` steps need the requirement met and hardware that differs from the start. `stages-close` needs a change to the split, propellant, Isp, material, pressure or diameter, because the handed-over stages do close and changing engines isn't sizing. The step says so.
- **New limit:** length over diameter above 30 is now a failure, not a warning (above 20 is still a warning), and it counts for `tvc-authority-ok`. Without it, adding engines alone passed everything with a rocket 142 m long and 3.7 m wide. The 30 is my own line; Falcon 9 is at 19.

**Designs that pass**, pinned in `tests/qa-fig-flight-structures.test.tsx` with the starting vehicle's failures, engines alone, and a lowered requirement: kerosene with 9 × 1,900 kN or 20 × 850 kN (1,233 t), methane with 7 × 2,000 kN (972 t, the model answer), methane in steel (1,057 t), hydrogen with 4 × 1,900 kN (526 t).

Hydrogen looks best by payload fraction because the model charges nothing for cost or handling. The payload-fraction step says so.

## where-next (65 min, was 20)

**Stops.** One, in *Build a controlled rocket*: the gimbal angle that holds a rocket whose center of gravity is off the centerline, `e/l`. It comes with two new paragraphs. None in *Fly real hardware, safely*, because a stop would hide the propellant warning.

**Practice.**
1. `finish-the-rail` (half done; needs work and energy): speed at the end of the launch rail, against 15 m/s.
2. `up-the-ladder` (needs energy and momentum, method not named): the lowest certification level that could possibly reach a height.
3. `off-center` (steps): what the gimbal has left on its weak side, then how far off-center is allowed in a gust.
4. `two-parachutes` (go or no-go): where to open the big parachute, or 0 to wait for a calmer day; about half and half.
5. `first-project` (written, existing).
6. `course-reflection` (written, existing): now about the vehicle designed for the 25 t.

Two written ones, because the last lesson is mostly about what the reader does next. `certification-path` and `next-book` stay in the text.

**Objectives.** Rewritten, four instead of three. `exercises` added: momentum-impulse, work-energy, tvc-control.

**My own givens:** 15 m/s off the rail and the big parachute open by 150 m are stated as this club's rules, not as a code's.

## Elsewhere

Nothing needed in other files. The changes were not looked at in a browser, only rendered in tests: worth a look at the workbook's Mission page (the button that appears once a slider moves) on a phone.
