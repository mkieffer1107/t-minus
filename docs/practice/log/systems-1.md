# systems-1: space-environment, space-power, orbital-data-centers

All three finished: `check` 0 errors and 0 warnings, `try.ts` nothing to fix, `voice-lint` 0 flags, spelling clean, `arith.ts` clean on the new problems (only unit steps such as g to kg are listed). Every new numeric and formula problem was solved again from its prompt in a spec, with the likely wrong ways. Nothing was looked at in the browser.

## space-environment (34 → 95 min)

**Stops.** (1) The thickness that atomic oxygen takes off in a time t, from n, v and the volume per atom. (2) The chance of at least one hit, from N, by cutting the time into m stretches. The Poisson formula, which used to be quoted, is in the answer.

**Practice**
1. `wall-around-the-box`, half done: read a dose table with a margin, count the metal already there, weigh what's added.
2. `passed-on-the-bench`, no method named, needs radiation-space and thermal-circuits: the most thermal resistance a box's joint may have, once its fan is useless. The bench temperature isn't needed.
3. `flips-by-place`, reading a record: which source made which flips, then what a satellite over the equator should expect.
4. `eaten-by-the-air`, steps, needs perturbations: atoms per square meter from the Δv another satellite spent against drag, the Kapton lost, how much too thin the thickest film is (0 in about 40%).
5. `stop-the-fragment`, steps and a call: the largest fragment a shield must stop, its size, kilograms saved by a bumper over a thicker wall (negative in 22%).
6. `pick-the-altitude`, a call: the highest of six orbits that meets limits on oxygen, dose and debris (0 in about a quarter). Using the dose alone gives the right answer in about half the variants.
7. `hazards-by-orbit`, existing, written. Its second prompt now asks for a reply to "tested to 20 krad, so the environment is taken care of".

**Objectives.** Made concrete, and two added: erosion by atomic oxygen (the lesson taught it, nothing listed it) and picking an orbit.

**Exercises.** `work-energy` out (no problem in the seven needs it). `radiation-space`, `thermal-circuits`, `perturbations` in.

## space-power (37 → 95 min)

**Stops.** (1) The eclipse fraction, formerly a plain think. (2) The smallest β with no eclipse, formerly a plain think. (3) The array power that also recharges the battery. (4) New: the distance at which a kilogram of array is worth no more than a kilogram of radioisotope generator, √(α₁/α_g).

**Practice**
1. `full-before-dark`, half done: years until an aging array can no longer refill the battery.
2. `fix-it-or-turn-it`, steps and a call: average power of a panel fixed to the roof (P₀/π), its area, kilograms saved by leaving out the joint (positive in 29%).
3. `one-weak-wing`, diagnosis: has the joint slipped or are cells lost? Three power readings give the angle (0 in about half).
4. `nights-getting-shorter`, no method named: days until the eclipses stop, from two eclipse lengths, by way of β.
5. `why-shallow-discharge`, existing, written.
6. `same-bus-at-mars`, no method named, needs the period from gravitation: the largest load an unchanged satellite can carry at Mars. The battery is the limit in 35%, the array in the rest.
7. `array-or-generator`, a call, needs radiation-space: solar array with heaters against whole generators, 3.2 to 9.5 AU (generators lighter in about a third).

**Objectives.** Diagnosis added to the first; the second asks when eclipses stop; the last asks for a decision and a size.

**Exercises.** `actuators-power` and `orbit-zoo` out (nothing in the seven needs them), `gravitation` and `radiation-space` in.

**Other.** `eclipse-fraction-expression` has `lhs` and two catches and no longer says how to type the answer. The one-kilowatt example says why it starts with the eclipse.

## orbital-data-centers (40 → 105 min)

**Stops.** (1) The lowest altitude with no eclipse, from R and the smallest β. (2) The cost per kilowatt-year. It has six symbols, one more than the brief likes, but it's the formula the lesson is about. The two area formulas aren't stops, because space-power and radiators-heat-rejection derive them.

**Practice**
1. `what-it-can-really-run`, half done: check a data sheet, array and then radiator; kilowatts short of the claim (0 in 19%).
2. `fill-the-rocket`: launches for a given number of megawatts, with a fixed mass on every satellite.
3. `run-it-hotter`, a call: lighter radiator against a shorter life, with the chips on the bill (negative in 30%). Leaving the chips out gives a wrong answer nearly always.
4. `bring-the-data-home`: ground stations needed behind cloud.
5. `nobody-to-fix-it`, steps, needs first-order-odes: work delivered while computers die off, its price, then whether tougher computers pay (negative in a third).
6. `how-often-to-save`, steps: time lost to checkpoints and repeated work, the best interval, the loss, how many more computers orbit needs.
7. `critique-the-pitch`, existing, written.

**Objectives.** The first now includes checking somebody else's sizes; the third asks for numbers on the risks.

**Other.** `area-ratio` has `symbols`, `lhs` and two catches. The worked example has a sentence on how to approach it. The answer to stop 1 adds that the true eclipse-free altitude is near 1,400 km, because a higher Sun-synchronous orbit needs more tilt. I computed 1,390 km from J2.

## For somebody else

- `thermal-circuits` isn't among the prerequisites of `space-environment` or theirs, though `radiation-space` already exercises it. `prereqs.ts` will say so. I didn't change what unlocks for the learner.

## Not sure of

These numbers are mine, written from memory as round figures and given in the prompts as the problem's own data. None was looked up.

- The dose table for geostationary orbit in `wall-around-the-box`: the shape is right to a factor of a few, no better.
- The three columns by altitude in `pick-the-altitude`. The oxygen column follows the density table in perturbations up to 800 km; the dose and debris columns are plausible orders of magnitude.
- `stop-the-fragment`: a flux that falls as the cube of the size, a wall 4.5 times the fragment (from the usual cratering formula), and a bumper of a quarter with an equal wall behind it, which is on the safe side for millimeter fragments. Brackets of 3 to 6 kg/m² are a guess.
- `array-or-generator`: 4% a year of decline for a generator, and an effective emissivity of 0.05 for the insulated body. It ignores what cold and dim light do to solar cells.
- `fix-it-or-turn-it`: 3 to 9 kg for a solar array joint with its electronics.
- `how-often-to-save` adds the two losses as the standard first approximation does. It holds while the interval is short compared with the time between interruptions, which it is here.
