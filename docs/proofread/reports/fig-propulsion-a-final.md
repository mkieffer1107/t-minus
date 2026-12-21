# fig-propulsion-a: the models and drawings behind nine propulsion figures, looked at in every state

My fifteen files are all helpers (`src/widgets/propulsion/_*.ts`): the numbers and the drawings. The `.tsx` files that show them belong to fig-propulsion-b, whose checker is working at the same time. So I looked at each figure my helpers feed, fixed what was wrong in the helpers, and list below what needs a change in a file that is not mine. Pictures were taken with a scratch copy of `tools/shots.ts` that steps one figure through a list of states in one run. The figures are in the order I did them; a figure with no section is not finished.

## The items in the task

- **thrust-terms** (not my file). Both items were already fixed by its owner, and I checked them at 0, 3, 5, 12 and 60 km, wide and on a phone. The value label is clear of the curve in every state. The orange label reads **ṁ·vₑₓᵢₜ**, and that is right: the task's wording asked for ṁ·vₑ, but N11 in `notation-within.md` says vₑₓᵢₜ. In this lesson vₑ is the *effective* speed F/ṁ, so ṁ·vₑ is the whole thrust (845 kN at the pad, 914 in vacuum), while the label's 866 kN is 300 kg/s × 2,888 m/s, the exit speed. Do not change it to vₑ.
- **mixture-ratio-explorer**: see its section. The model said 3.41 for kerosene and now says 3.42, which is the consistency finding 22 of the engines report. The line's label still rounds it to 3.4: change 5 below. Findings 8 and 19 name the same file only as a source; they are settled in lessons, and nothing in it had to change for them.
- **Wall temperatures, heat fluxes, chamber pressures**: see "cooling-wall-temperature and the chamber pressures". They agree with the lessons; nothing had to change.

## Changes needed in files that are not mine

For fig-propulsion-b (`src/widgets/propulsion/`). I tried 1 to 5 on the live page, wide and on a phone; 6 and 7 are not tried:

1. **`nozzle-bench.tsx`: "doubling ε from 16 to 31".** The logarithmic slider holds 15.7 when it shows 16, so the caption doubles a number the reader does not see (also "32 to 63", "30 to 59"), and the exit diameter for "16" is 0.79 m or 0.80 m depending on how the reader got there. Hold what is shown.
   Old: `value={eps} onChange={setEps}`
   New: `value={eps} onChange={(v) => setEps(v < 10 ? Math.round(v * 10) / 10 : Math.round(v))}`
   and, so that half of an odd ratio is right as well ("from 32.5 to 65", not "33 to 65"):
   Old: `const fmtEps = (v: number) => (v < 10 ? v.toFixed(1) : v.toFixed(0));`
   New: `const fmtEps = (v: number) => (v < 10 ? v.toFixed(1) : String(Math.round(v * 10) / 10));`
2. **`engine-workbook.tsx`: the same slider.** "29" can be 28.5, so the exit is 0.894 m where 16.75 cm × √29 is 0.902, and a step of the lesson asks the reader to check this by hand.
   Old: `value={eps} onChange={setEps}`
   New: `value={eps} onChange={(v) => setEps(v < 10 ? Math.round(v * 10) / 10 : Math.round(v))}`
3. **`engine-workbook.tsx`: "Dₜ 34.8 cm" is written across the nozzle's wall** from ε of about 60 up (on a phone from the first state).
   Old: `<Label x={X(xt)} y={dn(Math.max(Rt, Rc)) + 16} size={11} color={C.accent} mono>`
   New: `<Label x={Math.max(X(xt) + 6, 82)} y={dn(Math.max(Rt, Rc)) + 20} size={11} color={C.accent} mono anchor="end">`
4. **`engine-workbook.tsx`: "flow may detach at sea level" runs into the exit line on a phone** in the first state.
   Old: `<Label x={X(xt + 0.6 * Ldiv)} y={cy - 6} size={11} color={sepColor}>`
   New: `<Label x={X(xt + 0.6 * Ldiv) - 10} y={cy - 6} size={11} color={sepColor}>`
5. **`mixture-ratio-explorer.tsx`: "stoich. 3.4"** where the lesson's text, table and problem say 3.42 (and 3.99 and 7.94 for the other two, which show as 4.0 and 7.9).
   Old: ``label: `stoich. ${p.stoich.toFixed(1)}` ``
   New: ``label: `stoich. ${p.stoich.toFixed(2)}` ``

Smaller, if its owner agrees:

6. **`nozzle-profile.tsx`: the exit pressure is down to one figure, "0.9 kPa"**, at ε = 200 with air, and "1863 kPa" at the other end has no comma. Three figures everywhere do both (0.924, 65.7, 1,860).
   Old: `value={(exit.p * PC) / 1000 >= 100 ? ((exit.p * PC) / 1000).toFixed(0) : ((exit.p * PC) / 1000).toFixed(1)}`
   New: `value={(exit.p * PC) / 1000} sig={3}`
7. **`solid-grain-burn.tsx`: why the star stops with propellant left.** At 100% the star still shows green slivers and 0.5 MPa, because the model puts the motor out below 0.5 MPa, and nothing says so. In the caption:
   Old: `constant <M>{"c^*"}</M> and <M>{"C_F"}</M>. The side section`
   New: `constant <M>{"c^*"}</M> and <M>{"C_F"}</M>, and a flame that goes out below 0.5 MPa. The side section`

## engine-plumbing (10-engine-cycles) — finished

**Looked at.** All six cycles settled, all 33 steps of "Follow the flow" and the wrap back to step 1 in each cycle, eleven places under the pointer (ten on the engine, one off it), the dark theme (three cycles); wide and on a phone, with close-ups at 4×. The sweep's own pictures of this figure are taken in the middle of its fade and look half drawn; that is the tool, not the figure.

**Wrong, and fixed.**

1. *The flow marks broke at every joint of a pipe*, badly on a phone. The drawing kit keeps strokes, and so dashes, at a fixed size in screen pixels, but the marks of each piece of pipe were phased in drawing units, so they met only where the drawing is shown at exactly its own size (it is 1.10 times that on a desktop and 0.54 on a phone). The marks now scale with the drawing. (`_engine-plumbing-geometry.ts`, `flowSvg`: `vector-effect:none` in the marks' style.) A hairline still cut the marks at each joint, because the neighbor's shine runs half a unit over; the marks now do the same.
2. *Half the outlines were painted under the surface they belong to*: the lower domes of both tanks and, in the pressure-fed cycle, most of the nozzle looked dotted.
3. *The cooling jacket's ribs were hidden* on a belt of the bell and all around the chamber, in all five cycles that have a jacket, although the caption and four of the steps talk about the jacket on the chamber wall.
   For 2 and 3: the order in which parts are painted is worked out from measured depth, and an outline or a rib lies too close to its own shell to be measured. `_engine-plumbing-settle.ts` now has a table of what is drawn on which shell (`ON_SHELL`) and paints each right after the last piece it lies on. Rerunning it changed only those keys (and a few of their neighbors by 0.005); a second run changes nothing, and its audit finds no problem in any cycle.
4. *The weld ring under the chamber looked like an open cup* in the pressure-fed cycle, because ring and wall were one solid with one outline. They are two solids now, and the chamber's ribs start on top of the ring (z + 3, was z + 2, inside it).

**True of the figure.** Every step lights the parts and pipes its sentence names, in order. The chamber pressures (5–20, 100, about 40, 260, 200 and 300 bar) agree with the lesson's table; the RL10's 40 bar is not in the lesson. "Still mostly hydrogen" for the RS-25's preburner gas holds: at the preburners' O/F of about 0.8 the gas is a little over half hydrogen by mass and about 90% by molecules.

## mixture-ratio-explorer (09-combustion) — my file finished

**Looked at.** For each of the three fuels: the first state, the stoichiometric ratio, the best I_sp and both ends of the slider; wide and on a phone.

**Changed** (`_propb-chem.ts`): three constants that did not agree with the lesson.

| | Was | Now | Why |
|---|---|---|---|
| Kerosene, stoichiometric O/F | 3.41 | 3.42 | the lesson works it out as 48.0/14.03 = 3.42 and prints 3.42 in its table and its problem |
| Liquid hydrogen, kg/m³ | 70.8 | 71 | the lesson's value; the figure printed a bulk density of 361 at O/F 6 where the lesson has 362 |
| Liquid methane, kg/m³ | 422.6 | 422 | RULINGS |

**Recomputed.** I checked the three tables behind the curves with an equilibrium calculation of my own (eight species, 150 bar, liquid propellants at their boiling points) at 15 mixtures: temperatures agree within 10 K, molar masses within 0.04 g/mol, c* within 0.8% and vacuum I_sp within 0.8 s. The numbers the lesson quotes "from the same data" are the figure's: 3,678 K and 22.4 g/mol at 3.6; 3,675 and 23.3 at 4.0; 3,812 and 26.04 for kerosene at 3.42. The best mixtures, 3.45, 2.80 and 4.82, are the lesson's "about 3.5, 2.8 and 4.8". Bulk densities 833, 1,017 and 362 agree, and so do the 43% of the volume for 22% of the mass. Moving the ratio to 3.42 keeps one slider position per fuel that reads "stoichiometric" (4.00, 3.40, 7.95).

## cooling-wall-temperature and the chamber pressures (12-engine-cooling, 10-engine-cycles) — agree, nothing changed

**Looked at.** Eleven states of the wall figure, wide and on a phone: the first, coolant flow 0.2, 0.8, 0.85, 2 and 2.5, wall 0.3 and 3 mm, and the nickel alloy at 0.3, 0.8 and 3 mm.

**Against the lesson's worked example.** 39.8 MW/m², 747 K and 648 K (the lesson rounds to 750 and 650), 84% of the drop in the gas film; nickel at 0.8 mm 27.0 MW/m² and 1,600 K; doubling the flow lowers the hot face by 150 K. All agree. The caption can be followed: the copper wall crosses its 800 K limit between 0.85 of the nominal flow (793 K) and 0.80 (811 K).

**Chamber pressures.** The two figures of lesson 10 give the same engines: 100 bar for Merlin and 300 for Raptor in both; the schematic has 206 for the RS-25 and 257 for the RD-180 where the lesson and the other figure say "about 200" and "about 260". They agree when rounded, so I would leave them.

## gimbal-mount (15-throttling-gimbaling) — finished

**Looked at.** At rest; ±8° in pitch, in yaw and on the four diagonals; 0.5°, 2° and 4°; dragged left, down and far outside the limit; the arrow keys and Home; the dark theme; wide and on a phone, with close-ups at 6×.

**Wrong, and fixed** (`_gimbal-mount-art.ts`).

1. *The plumb bob read 3.3° too much in every pose.* The caption tells the reader that it "reads pitch on the protractor", but at rest the line hung a tick and a half to the right of the zero mark, and at 8° it stood at 11.3°. The line hung 1.2 units in front of the plate, and the slanted view turned that gap into a shift along the scale. It now hangs against the plate's face, as the figure's own description says, and reads −8, −4, 0, 4 and 8 exactly. It also stays clear of the actuator that nearly hid it at +8°. A new test in `tests/gimbal-mount.test.ts` compares the drawn line with the drawn ticks; it fails with the old position.
2. *The label plate covered one of the base's four screws.* Moved 3.5 units toward the center.

**Recomputed.** 30,000 N × sin 8° = 4,175 N; × 3.0 m = 12,526 N·m; 30,000 (1 − cos 8°) = 292 N, 0.97%. At 5.5° in both axes the angle is 7.77°, 4,057 N and 12,171 N·m. As shown, as the caption and the lesson say, and with the test rocket's numbers (30 kN, ±8°, 3.0 m). The actuators move 24 to 26 mm at 8° (176 mm × sin 8° = 24.5), and the thrust line lands on the 4° and 8° rings.

**Left, not in my file.** The text for screen readers says "axial loss 1 newtons" at about half a degree, and "extended 0 mm" at rest.

## nozzle-bench (16-design-an-engine) — my files finished, nothing changed in them

**Looked at.** The first state; area ratio 4, 16, 30, 32, 60 and 120; bell length 60, 80 and 100%; throat 0.1, 0.2 and 0.4 m; the ends of the first two together; whole and cut; the dark theme; wide and on a phone.

**Recomputed.** ε 16, 80%: D_e = 0.20 √16 = 0.80 m; a 15° cone of 11.25 throat radii, 1.125 m, and 80% of it 0.90 m; M_e 3.60, vacuum C_F 1.797; divergence loss (1 − cos 14.1°)/2 = 1.5%. Doubling ε: C_F +3.8%, length × 4.67/3.01 = +55%. As shown. The bell's two angles (at 80%, 21.5° and 14° at ε 4, 33.5° and 7° at 100) are within a degree or two of the usual chart of Rao's bells as I remember it; I did not look the chart up.

**The picture against its numbers.** The pointer on the rule reads the bell length 1 cm low and the rider the cone 3 cm low, because both stand a little above the rule; that is less than one graduation (5 cm). The caliper stands across the outside of the exit lip, so its jaws are 0.08 m farther apart than D_e; nothing in the caption or the lesson says that it reads D_e. Left.

**Lesson.** "A bell of about 80% … loses no more thrust to divergence than the cone does" holds from ε of about 8 up (1.71% against the cone's 1.70% at 8, 1.5% at 16, 1.4% at 29), and so for any design the lesson leads to (ε 14 to 43). At ε 4 the bell loses 2.0%. "Double the expansion ratio" works. The warning that γ = 1.2 gives a slightly different C_F than the workbook holds (1.856 against 1.933 at ε 29).

**Wrong, not in my file:** the caption's "from 16 to 31"; see change 1.

## engine-workbook (16-design-an-engine) — uses only my `sizeEngine`, nothing changed in it

**Looked at.** The first state; the model answer (250 bar, ε 29); ε 4 at 350 bar; ε 100 at 100 bar; ε 200 at 30 bar, quoted at sea level (no thrust: the readouts show dashes and the sketch says why) and in vacuum; thrust 50 and 3,000 kN; O/F 2.6 and 4.4; wide and on a phone.

**Recomputed.** All the lesson's numbers come out of the figure's model: the worked example (1,842 m/s; 1.915 and 1.788; 336 and 360 s; 18.9 cm; 304 kg/s; 0.98 bar); 100 bar's best attached nozzle, ε 13.9 with 318.8 s; the model answer 341 and 363 s, 16.8 cm, 0.90 m, and ε 43 for an exit of 1.10 m at a cost of 2.2 s; c* highest at O/F 3.0 and I_sp at 3.4 to 3.5; 23 to 31 s gained by ε 120. The five cases of `sea-level-isp-calc` and `min-pc-for-attached` agree, except one last digit (below). The step that ticks itself off does so where the lesson says it can: from about 160 bar up.

**Wrong, not in my file:** changes 2, 3 and 4.

**Lesson, two small things** (`content/03-propulsion/16-design-an-engine.md`), if its editor agrees:
- in `sea-level-isp-calc`, `- {eps: 40, cfv: 1.970}` → `- {eps: 40, cfv: 1.969}` (1.96949; the workbook shows 1.969);
- in the model answer, "The separation rule would allow about $\varepsilon = 60$ at this pressure, at a cost of about 10 s on the pad" → "… about 9 s on the pad" (341.0 − 332.4 = 8.6).

## turbopump-cutaway (11-turbopumps-feed) — finished

**Looked at.** Shaft speed 12,000, 24,000, 30,000 and 33,000 rpm; inlet 1.5, 2, 3, 4 and 6 bar, with the extremes of both together; at the edge of cavitation and deep in it; put together, apart, apart and cavitating, and back again; all eleven parts named with the arrow keys, and Escape; the dark theme; wide and on a phone, with close-ups at 7×.

**Wrong, and fixed** (`_turbopump-geometry.ts`).

1. *The ball bearings had no balls.* The outer race was meant to be an open ring, but its fill had no hole, so it was painted over the balls and the inner race as a blank white disc, on the two parts that the figure names "a ball bearing". The hole is now cut out of the fill, and the race goes on in two passes, its far inside before the balls and its wall and face after them.
2. *When the pump was apart, four bolts hung in the air* above the inlet flange, on the half that went away with the top of the casing. Only the lower half's bolts are drawn now.
3. *Broken hairlines across the inside of the casing*, where two sections with the same bore meet: the first one's edge line was half covered by the next one's surface. There is no edge there, and no line is drawn now.
4. *The inlet line started with a straight cut*, which left a pale crescent between it and its flange. It now starts with a round end.
5. *Fuel pump: "raise the kerosene by 330 bar"* was true at one speed only (it is 53 bar at 12,000 rpm). Now "… by 330 bar at design speed".

In `_turbopump-model.ts` only a comment changed: the inlet pressure is the total pressure, as in the lesson's NPSH, not "static".

**Recomputed.** Power at the design point 300 × 3 × 10⁷/(1141 × 0.7) + 120 × 3.3 × 10⁷/(810 × 0.7) = 18.25 MW; suction head at 4 bar 3 × 10⁵/(1141 × 9.807) = 26.8 m, margin +8.8 m; cavitation below 1 + 18 ρg₀ = 3.01 bar. At 33,000 rpm 361 bar, 24.2 MW and +5.0 m. All as shown. The impellers are drawn at 72.5 and 90 mm, and the heads at ψ = 0.5 ask for 73.0 and 90.9. The vanes trail the rotation and the inducer's screw drives the oxygen toward the impeller. Both needles agree with their dials (8 and 400 bar full scale).

**Lesson.** The two things it asks the reader to do work: the pressure rise climbs with the square of the speed and the power with its cube (0.5% less at 33,000 rpm and 4 bar, where the head already sags), and lowering the inlet pressure makes the inducer cavitate at 3.00 bar. The part names agree with the lesson's text.

**Left.** Apart, the turbine's nozzle ring shows a pale disc where its center hole should let the background through; at the size it is drawn it reads as the ring's hub.

**Not in my file:** the readout "−14 (cavitating) m" had its unit after the word; its owner has fixed it since.

## solid-grain-burn (13-solid-hybrid) — finished

**Looked at.** The tube at 0, 40, 60 and 100% of the burn and with n = 0.35 and 0.70; the end burner at 50 and 100%; BATES at 50 and 100%; the star at 0, 50, 60, 75, 90 and 100% with n = 0.35 and 0.70; the dark theme; wide and on a phone.

**Wrong, and fixed** (`_prop3-grain.ts`).

*The star's thrust curve had ripples that no motor has.* Its burning area was counted on a grid of points and smoothed. What was left of the grid showed as a wavy line, plain to see at n = 0.7, where the exponent of 3.3 magnifies it into something that looks like rough burning. The smoothing also rounded off the moment when the points reach the case (734 cm² at a web of 12.9 mm; it should be 818). The front of a star has an exact form, one straight piece and one arc per half point, and the model now uses it, in 20 lines instead of 84. I checked it against a separate count along the front itself at 13 webs: no difference beyond the last digit. The star's readouts move a little: peak pressure at n = 0.35 from 7.11 to 7.17 MPa, total impulse from 4,913 to 4,917 N·s. No lesson quotes them. New test, `tests/solid-grain.test.ts`: the burning area of each of the four grains, added up over the web, must equal the propellant that was there, and the star's must fall at every step.

**Recomputed.** Tube: 2π × 15 × 300 = 283 cm² at the start and 754 at the end; peak 5 × (754/518)^1.54 = 8.9 MPa. End burner: 300 mm at 8 mm/s = 37.5 s; 1,750 × 50.3 cm² × 8 mm/s × 1,500 × 1.5 = 158 N. BATES at half web: 3 (2π × 27.5 × 110 + 2π (40² − 27.5²)) = 729 cm². The class letters are right (L up to 5,120 N·s, M above).

**Lesson.** Every number in the question under the figure comes out of it: 754/283 = 2.7, a pressure ratio of 4 at n = 0.3 and 26 at 0.7, a longer burn at 0.7 (4.22 s against 3.20), and a total impulse that does not change. The star falls by 6% before its points reach the case, where the lesson's drawing, of a slightly different star, stays within 1%; both are "almost constant".

**Left.** In the dark theme the end burner's "solid: burns only from the aft face" is white on mid green, readable but pale.

## nozzle-profile (07-nozzle-flow) — nothing changed in my files

**Looked at.** Expansion ratio 1.5, 3, 5, 16, 165 and 200 with γ = 1.2, and 1.5, 16 and 200 with 1.3 or 1.4; the dark theme; wide and on a phone.

**Recomputed**, with a separate solution of the area–Mach relation, for three gases and five ratios: every exit Mach number, pressure ratio and temperature ratio agrees to the last digit shown (ε 16: 3.60, 0.00677, 0.435, 65.7 kPa; ε 165: 5.26, 3.4 kPa). The lesson's table, Γ, the critical ratios and its two Merlin examples agree. At the same ε the combustion gas does leave at the lower Mach number, 3.60 against 4.46.

**Not in my file:** change 6.

## expansion-altitude (08-nozzle-performance) — nothing changed in my files

**Looked at.** ε 16 at 0, 2, 3.5, 5, 10, 20, 40 and 80 km; ε 165 at 0, 10, 15, 24 and 80 km; ε 3 at 0 and 80 km; ε 28, 35 and 200 on the ground; the dark theme; wide and on a phone.

**Recomputed** from the exit speed and the pressure term separately: C_F 1.630 and 1.797 for ε 16 on the ground and at 80 km, 0.260 and 1.983 for ε 165, I_sp 295, 325, 47 and 359 s. These are the lesson's numbers. The dashed curve is never below the solid one. The nozzle with ε 16 is ideally expanded at 3.5 km (the lesson says roughly 3 to 4), and separation starts on the ground at ε 26, inside the lesson's "25 to 35".

**Caption.** Followed step by step; everything it announces happens.

## Where this stands

All fifteen files are done, and every figure they feed has been looked at in all the states listed above. Fifteen faults fixed: four in engine-plumbing, three constants in mixture-ratio-explorer, two in gimbal-mount, five in turbopump-cutaway, one in solid-grain-burn. Not looked at, because they use none of my files: rocket-equation, staging-payload and engine-cycle-diagram (of the last I compared only the chamber pressures). They are fig-propulsion-b's.

Files changed: `_engine-plumbing-geometry.ts`, `-keys.ts`, `-settle.ts`, `_gimbal-mount-art.ts`, `_prop3-grain.ts`, `_propb-chem.ts`, `_turbopump-geometry.ts`, `_turbopump-model.ts` (a comment), `tests/gimbal-mount.test.ts` (one test added), `tests/solid-grain.test.ts` (new). No prop, file name or lab step was touched.

Checks at the end: `bun run typecheck` clean; `tests/widgets.test.tsx` and the seven test files that name these figures, 147 tests, all pass; the anatomy audit of engine-plumbing finds nothing in any cycle.
