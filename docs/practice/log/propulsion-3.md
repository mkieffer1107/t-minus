# propulsion-3

All four lessons are done. Each passes `check --lesson` (0 errors, 0 warnings), `try.ts` with spec solutions of mine (nothing to fix), `voice-lint` (0 flags) and `spelling`. What `arith.ts` still reports is unit changes inside a line (W to MW, m to mm) and, in `leaning-spray` and a few variants of `late-in-the-burn`, an ≈ off by one in the last figure. The formula steps have no spec solution, only their catches.

## engine-cycles (90 min)

**Stops:** mass of a pressure tank; shaft power of a pump; I_sp of an engine with two exhaust streams; how an expander's heat per unit of pump power changes with its size.

**Practice**
1. `pumps-worth-it`: half-done. How heavy the pumps may be before they stop paying.
2. `generator-share`: steps. Fraction of flow the gas generator takes, its value, then the change in I_sp when the chamber pressure goes up (either sign). Uses thermo-gases.
3. `scale-the-expander`: method not named, I_sp not needed. Largest thrust with a margin kept.
4. `battery-or-generator`: steps, a decision. Battery per kilogram of propellant, then Δv gained or lost. Uses the rocket equation.
5. `price-of-closing`: trace the oxygen through a closed cycle; one loss in the table is a distractor. Uses combustion.
6. `rich-choice`: written. Existing problem, reworded as advice to a team.
7. `one-turbine-or-two`: how much cooler the oxygen-rich gas can be in full flow.

**Objectives:** 1 and 3 sharpened. **Tidied:** `expander-scaling`.

**Unsure:** in `scale-the-expander`, taking 5% off the answer instead of putting the margin in properly is accepted in 59% of variants, because the two are nearly equal.

## turbopumps-feed (100 min)

**Stops:** work per kilogram from an impeller; pressure arriving at the pump inlet (g₀ is offered as a temptation); fractional change of injector flow when the chamber pressure rises; water-hammer pressure.

**Practice**
1. `spin-it-faster`: half-done. Pressure rise available before the inlet runs short.
2. `water-test`: method not named, power reading not needed. Margin in oxygen from a slow test on water (either sign).
3. `late-in-the-burn`: steps. Pressure from the oxygen column as the tank drains, NPSH near cutoff, ullage needed if the engine throttles.
4. `gas-for-the-tanks`: a decision. Helium and bottles against the propellants' own vapor, in kilograms (either sign). Uses the ideal gas law.
5. `drill-it-out`: method not named. Largest injector hole that keeps 15% stiffness.
6. `tangential-mode`: existing, formula taken out of the prompt. Uses compressible-flow.
7. `thin-walls-reply`: written. Answer a colleague who wants 1 bar in the tank.

**Objectives:** all four sharpened. **Exercises:** now fluids and compressible-flow; engine-cycles removed, since nothing in the seven needs it. **Tidied:** `injector-stiffness`. **New heading:** "The same pump at another speed", because the first section had become too long; one existing think moved a few paragraphs up with it.

**Not done:** nothing on stiffness against throttle setting, which lesson 15 derives.

## injection-ignition (125 min)

**Stops:** stay time; ratio of the two angles of an unlike doublet; the d² law; pressure of a hard start.

**Practice**
1. `finish-the-chamber`: half-done. Chamber length from drop size.
2. `leaning-spray`: diagnosis from pressure readings. Angle of the spray (either sign).
3. `cold-flow-rig`: method not named. From water drops in air to kerosene drops in the engine, then time left (negative in 29% of variants).
4. `streaks-or-drops`: how much of the lost c* bad mixing doesn't explain. Uses nozzle-performance.
5. `two-limits-on-a-drop`: two constraints, evaporation and instability; each decides in at least a third of variants.
6. `slow-the-valve`: steps. Spike when the flow ramps up, its value, then the opening time that keeps it down.
7. `green-flame`: written, existing, unchanged.

**Objectives:** one added, on c* efficiency. **New heading:** "What a late flame does", splitting "Lighting it".

**Unsure**
- The c* table in `streaks-or-drops` comes from the course's own mixture-ratio model (`_propb-chem.ts`), which gives 1,811 m/s at O/F 2.36. The lessons use 1,770 for the Merlin-like chamber. The prompt calls the table ideal values.
- `two-limits-on-a-drop` takes the combustion delay to be a drop's lifetime. That's crude, and the solution says so.
- The lesson is long, about 7,000 words before the problems.

## engine-cooling (90 min)

**Stops:** mass flux at the throat; flux through the three layers. Two only, plus an ordinary think on doubling the coolant flow (the text used to give the answer) and the existing one on a radiating wall. The coolant's energy balance is one line, so I left it in the text.

**Practice**
1. `finish-the-liner`: half-done. Thickest copper skin allowed.
2. `raise-the-pressure`: steps. How h_g and the total heat load change at a higher pressure and the same flow, then degrees over the limit (either sign).
3. `coked-channels`: diagnosis from two readings. Thickness of the carbon.
4. `coking-margin`: method not named. Margin at the end of the jacket (either sign). Uses combustion.
5. `film-to-the-rescue`: two constraints, hot face and cold face; how much a film must take off the gas temperature. The hot face decides in 31% of variants.
6. `where-the-skirt-starts`: smallest area ratio for a radiating skirt. Uses heat-transfer-modes.
7. `pick-cooling`: written, existing, unchanged.

**Objectives:** all four sharpened. **Tidied:** `flux-area-scaling`. **New heading:** "How hot the wall gets".

**Unsure**
- The conductivity of coke (1 W/(m·K)) and the 680 K coking limit are round working numbers, given in the prompts. I didn't look them up.
- `where-the-skirt-starts` uses the −0.9 rule a long way down the nozzle, where it's rough. The solution says so.

## Changes needed elsewhere

None.
