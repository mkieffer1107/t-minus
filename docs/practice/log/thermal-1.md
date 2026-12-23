# thermal-1: heat-transfer-modes, thermal-circuits, radiation-space

All three pass `check` (0 errors, 0 warnings), `try.ts` with my own solutions in a spec file, `arith.ts`, `voice-lint.ts` and `spelling.ts`. I didn't look at the pages in a browser.

## heat-transfer-modes

**Stops** (one per section, sections 1 to 4)
1. The heat through a stack of n slabs, $\dot Q_1/n$. It asks for n slabs because the figure after it shows two.
2. The flux through the fluid film, $k_f(T_s - T_\infty)/\delta$.
3. The net radiated flux, by the equilibrium argument. Catches $(T - T_0)^4$ and the wrong use of ε on what comes in.
4. The coefficient $h_{rad} = 4\varepsilon\sigma T^3$.

The two older thinks (gradient, 16 times) are unchanged.

**Practice**
1. `valve-heater` (half done, L2): the bracket's loss is worked; find the radiated loss, then the heater to order for a 70% duty.
2. `foam-on-test` (method not named, L2): guarded hot plate with two samples; the thickness needed once the real k is known.
3. `hot-duct` (3 steps): derive the wrap thickness that holds its outer face at T; number; extra thickness when the tape's limit drops.
4. `coolant-lost` (engineering call, uses thermo-gases, L3): time for a dry chamber wall to overheat against the controller's reaction time. Signed margin, negative in 64% of variants.
5. `vacuum-or-foam` (method not named, L2): largest effective emissivity to write in a specification. The gap width isn't needed.
6. `two-tests` (test record, L3): h from a run in air and a run in vacuum.
7. `shiny-box` (written): shiny tape on a box that makes its own heat.

**Objectives** all four rewritten so that the seven test them. `exercises` is now `thermo-gases` (specific heat, in `coolant-lost`); it had none.

## thermal-circuits

**Stops**
1. The first layer's share of a series drop. The intuition box after it said the same thing, so I cut that part of the box and changed its title.
2. dT/dt of a lump, from the leak and the store.
3. The drop inside a body against the drop across its film, which becomes the Biot number.

**Practice**
1. `foam-two-limits` (half done, two constraints, L2): the ice limit is worked; do the leak limit and give the thickness that meets both. Ice decides in about 41%.
2. `actuator-run` (3 steps, uses first-order-odes): rise of a motor on a mount; temperature after a burn; aluminum to add for a longer one.
3. `which-link` (diagnosis from a test record, L3): predicted and measured temperatures at different powers; the kelvin regained by fixing the one bad link. The three faults come up about equally.
4. `strap` (method not named, L3): copper strap in parallel with a bad joint, with clamp resistances.
5. `tank-strut` (uses stress-strain, L3): strength sets the area, the heat budget sets the length. Young's modulus isn't needed.
6. `slug-in-the-gas` (3 steps): h from a copper slug's record; the number; the thickest steel slug with Bi of 0.1.
7. `insulate-to-chill` (written): doubling the foam on the feed line of the worked example.

**Objectives** all four rewritten. `exercises`: added `stress-strain`. It isn't among the lesson's prerequisites, though it comes earlier in the course; the solution and a hint link to it.

The chill-down example now says why it goes looking for a time constant.

## radiation-space

**Stops**
1. The sphere's temperature (the old think, now with a formula).
2. $T_1/\sqrt d$ for distance.
3. The Earth's $T^4$ from its albedo. It asks for the fourth power because the field samples symbols from 0.6 to 2.4, and a root of $1 - A$ wouldn't be real there.

Also a new ordinary think, gold or black paint in sunlight. The paragraph on polished gold moved from below the table into its answer.

**Practice**
1. `warm-satellite` (half done, L2): the least power that must stay on inside a sphere.
2. `array-near-sun` (3 steps): temperature of a solar array, its value near the Sun, the angle to turn it.
3. `which-face` (engineering call, L3): radiator facing out or down, with α at end of life. Facing down wins in 47%.
4. `six-years-on` (diagnosis, L3): has the paint darkened, or is there more heat behind it? Answer 0 in about half.
5. `coat-for-the-trip` (method not named, L3): the farthest a passive probe can go when the coating is free.
6. `eclipse-heater` (uses thermal-circuits, L3): heater power through an eclipse, counting stored heat. Answer 0 in 22%.
7. `lamp-test` (written): a test with infrared plates that couldn't show the difference between two paints.

**Objectives** all four rewritten; the last was "account for … qualitatively" and is now tested with numbers. `exercises`: added `thermal-circuits`, which isn't a prerequisite of this lesson either, though its text already leaned on it.

## Minutes

By the brief's rule: 100, 100 and 95 (they were 34, 34 and 36). The same count gives about 100 for the pilot, which states 65, so one of the two wants changing.

## Not done, or worth a look

- The older problems keep their answers. `h-radiation`, `sphere-expression` and `tau-expression` got symbols, a left side and catches.
- `h-radiation` and `sphere-expression` now repeat a stop. They're not in the practice lists.
- Physical figures I chose as typical and not from a source: averages of k between 90 and 300 K (5.5 for Ti-6Al-4V, 12 for cold-rolled stainless), end-of-life α (mirror tiles 0.2, white paint 0.45, anodized aluminum 0.7), orbit-averaged fluxes in low orbit (sunlight 410 to 440 facing out, albedo 90 to 120 and infrared 200 to 220 facing down), 400 J/(kg·K) for a warm copper alloy. They're given in the prompts, so the answers don't depend on them.
- `coolant-lost` holds the flux at its starting value, and says so. The exact exponential gives a few milliseconds more.
- Nothing is needed in the app, the glossary or another lesson.
