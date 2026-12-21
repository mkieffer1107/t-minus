# fig-flight-structures: looked at by eye (21 December 2026)

## Where I stopped

Work was paused at about 18:10 on 21 December 2026. **All fifteen figures are looked at in full, wide and on a phone, and none is left half made.** The last code edit was in `src/widgets/structures/stress-strain-curve.tsx`; the type-check and the tests ran clean after it.

Still open, all of it outside this group's files or outside what I was asked:
1. `content/14-capstone/03-starship-flight.md`, line 256: one sentence, given under "Lesson changes wanted".
2. `src/widgets/lib/controls.tsx`, lines 67 to 69: the unit spacing and a comment that has come loose, given under "For the toolkit".
3. Dark mode: I looked at no figure in it.

To pick it up cold: with the site served on port 5190, `bun docs/proofread/tools/shots.ts --base http://localhost:5190/ --out <scratch folder> --width 390 --only <figure> --sweep <lesson-id>` takes the pictures of one figure and lists what is covered or cut off. The lesson of each figure is in its heading below.

## How I looked

Fifteen figures, one section each. "Wide" is 1280 px, "phone" is 390 px. "The sweep" is the picture tool's walk through a figure: the first state, both ends of every slider and every option, each measured for text that is covered or cut off. The tool does not see a line drawn through a word, so I also opened every picture of a complete sweep. The other states named below I set by hand and opened, except where it says otherwise. The checks, the lesson changes I want and two notes on the toolkit are at the end. Dark mode I have not looked at.

## Flight

### atmosphere-profile (04-flight/01-atmosphere)
- **States:** the sweep, wide and phone; altitude 50 and 110 km with H = 8.5 km; about ten altitudes from 75 to 110 km with H from 5 to 10 km, most on a phone.
- **Fixed** (`src/widgets/flight/atmosphere-profile.tsx`):
  - The label "12.0 km" beside the marker lay on the three curves at every altitude. It is gone. I tried it at other places on its line, and at some altitude each of them meets a curve or the Kármán line. The slider gives the number.
  - Between 102 and 105 km the altitude line ran through the words "Kármán line". They now have a paper-colored edge.
  - "thermosphere" and "mesosphere" were crossed by the temperature curve. They now sit at the right of their bands.
  - Temperature read 288.1 K at the ground and 270.6 K from 47.5 to 51 km (288.15 and 270.65 rounded down by the computer's arithmetic). The glossary's table and the usual rounding give 288.2 and 270.7. Now it does too.
  - Caption: "because the temperature on the right is not constant" → "because the temperature (the green curve) is not constant". On a phone that plot is below, not on the right.
- **Recomputed:** 12 km (216.65 K, 19.4 kPa, 0.312 kg/m³, model 0.71 of the standard), 50 km (79.8 Pa, 1.03 g/m³), 100 km (32.0 mPa, 5.60 × 10⁻⁷). The caption's two scale heights hold: 8.6 km is the best fit to the density up to 15 km (within 9%), 7.2 to 7.3 km up to 80 km.
- **Left:** in the temperature plot the altitude line runs through a layer's name while it is within about 1.5 km of it ("thermosphere" at 88 km). The toolkit draws those names under the lines; the words stay readable. The comment in `_atmo.ts` about the tail above 120 km (constants D1) is not shown to readers.

### ballistic-entry (04-flight/08-reentry)
- **States:** the sweep, wide and phone; β = 5,000 with 12° and a 0.2 m nose, wide and phone.
- **Fixed** (`src/widgets/flight/ballistic-entry.tsx`): the peak's label ("128 W/cm²") lay on the heat flux curve in every state, because the plot had no room above the peak. The plot now has 20% of headroom, as the deceleration plot above it already had.
- **Recomputed** with the lesson's formulas at 12°, β = 400, 2 m: peak flux 223 W/cm² by formula (figure 226), heat load 48.7 MJ/m² (51), Allen–Eggers 33.9 g (33.9). The lesson's claims about the figure hold: the true peak is 1.6 times the formula's at 2° and 3.0 times at 1°; 8.5 and 9.2 g at one and two degrees; within 11% above 5°.
- The caption's three instructions do what they say: β from 50 to 5,000 takes the peak from 12.0 to 14.6 g, its height from 55 to 21 km and the flux from 48 to 499 W/cm².

### cp-cg-stability (04-flight/05-rocket-stability)
- **States:** the sweep, wide and phone; zero margin (CG 11.65, span 1.40), wide and phone; CG and span both at their lowest.
- **Fixed** (`src/widgets/flight/cp-cg-stability.tsx`):
  - A margin a hair below zero read "0.00" with "unstable: tumbles" and a red arrow. The words, the color and the arrow now go by the margin as shown. At 0.00 the verdict is "neutral: nothing turns it back", the drawing says "no moment" and shows no turning arrow. The same rule keeps "1.00" from standing beside "marginal: too little" and "3.00" beside "over-stable".
  - The word "airflow" lay across the end of its own arrow (worse on a phone). It now stands above the arrow.
- **Recomputed** at span 1.0: fin slope 9.69 per radian at 12.875 cal, CP 10.91 cal, margin 2.91. The directions are right: with N up behind the CG the nose goes down, into air that comes from below.
- "Shrink the fins until the diamond crosses it": with the CG at 8.00 it crosses between spans 0.45 and 0.50 (checked).

### gravity-turn-ascent (04-flight/06-ascent-trajectories)
- **States:** the sweep, wide and phone; 0° with 18 t (phone); 2.5° with 10 t; 1.8° with 2 t; 2.6° and 5.0° with 10 t, wide and phone.
- **Fixed** (`src/widgets/flight/gravity-turn-ascent.tsx`):
  - A vehicle that hits the ground with its engine still running (from 2.6° up with 10 t, 415 of the 867 slider positions) read "End of burn: 0 km · 0.58 km/s". The label is then "At impact".
  - "MECO" beside its marker covered the start of the second stage's path in every state on a wide screen. It now stands at the top of a dashed line through the marker, as it already did in the plot below.
  - In the plot below, "MECO" lay on the angle curve when the first stage climbs almost straight up (0°). There it now stands on the other side of its line.
  - Caption, vehicles item 27: "approximate Falcon 9 figures" → "rough Falcon 9 figures for a flight that recovers its booster". The comment in `_flight2-ascent.ts` now says that stage 1 is loaded with 370 t, not 411 t, and keeps 10 t.
- **Recomputed:** first state, cutoff at T+143 s, 73.5 km, 2,338 m/s, 37.7°; end of burn 190 km, 7,801 m/s, perigee 183 km. With 10 t the flight reaches orbit for kicks of 0.2 to 1.6°, skims the air at 1.7 and 1.8°, is suborbital at 2.0 to 2.2° and falls back from 2.5°. The caption's three claims hold for every payload, though at 18 t only about 1.2° is safe.

### max-q-ascent (04-flight/03-max-q)
- **States:** the sweep, wide and phone; real rocket at 1.40 and 80%, 2.00 and 60, 70 and 100%, 1.15 and 60%.
- **Fixed** (`src/widgets/flight/max-q-ascent.tsx`):
  - Throttled, the label "Max-Q 19.6 kPa" covered the dashed full-throttle curve it is to be compared with. The label is now on the full-throttle peak ("27.9 kPa at full throttle"), which the figure did not show at all; the readout gives the throttled one.
  - At a thrust-to-weight of 2.00 the label was pushed down onto the curve. The plot now reaches 70 kPa, not 60, and is taller by the same share.
  - "speed squared (rising)" was false after the engines stop (from 1.65 up) and under a deep throttle at 1.15, and nothing said why the curve turns down. The legend now says what 1 stands for ("air density (1 at sea level)", "speed squared (1 at its largest)"), and the lower plot marks "Max-Q" and "engines off".
- **Recomputed** with the lesson's formulas: 1.15, 1.40 and 2.00 give 5.63, 15.0 and 37.6 kPa at 107.5, 65.8 and 41.6 s (figure 5.63, 15.0, 37.5). The altitude stays at 8.5 km. The real rocket at 1.40 gives 27.9 kPa at 10.9 km, and 80% takes it to 19.6, which is the lesson's "roughly a third".

### terminal-fall (04-flight/02-aero-forces and 14-capstone/03-starship-flight)
- **States:** the sweep in both lessons, wide and phone; β = 5,500 at 1,000 m/s; β = 10,000 from rest (phone); β = 3 and 120 at 1,200 m/s.
- **Fixed** (`src/widgets/flight/terminal-fall.tsx`):
  - "fastest: drag = weight" lay along the dashed curve in nearly every state, the first included. It now stands in two short rows below and to the right of its point, or in one row above and to the left where there is no room on the right. I checked all 1,934 combinations of the two sliders I tried at four widths: it is never cut off and never on a curve.
  - "326 m/s" lay on the start of the orange curve. It is gone: the first readout gives the same number.
  - The last step ran up to 200 m below the ground, so the speed at the ground was up to 1.3% low. First state 326 → 329 m/s; β = 10,000 from 2,000 m/s, 1,369 → 1,381. A run with steps twenty times finer gives 329 and 1,382.
  - For a light body the steps were too long to settle: at β = 3, which the caption asks for, it read 7.03 m/s at the ground beside a terminal velocity of 6.93. It now reads 6.93. Over sixteen values of β and four starting speeds the speed at the ground is now within 0.1% of a much finer run (it was up to 1.9% off).
- Vehicles item 10 (the drag coefficient held constant, so the booster is too fast low down) is already said in the lesson, and it is right: the figure has 498 m/s at 3 km.
- **Lesson changes wanted:** see the list at the end (starship-flight, two sentences).

## Structures

### beam-diagrams (05-structures/02-beams-bending)
- **States:** the sweep, wide and phone; simply supported with the load at 0.50 (phone) and 0.61; the uniform load on a cantilever (phone).
- **Fixed** (`src/widgets/structures/beam-diagrams.tsx`, `_struct1-beam.ts`):
  - The peak moment on a simply supported beam was read off a grid the load did not sit on, so at 50 of the 95 load positions its third digit (or the place of the peak) was wrong. At a/L = 0.61 it gave 0.236 where the lesson's Pab/L gives 0.238. The grid now has a point at every position of the slider, and all 95 agree.
  - "largest: V = 1.000 P at x = 0.00 L" named one point for a value that holds everywhere up to the load. It now says "left of P", "right of P" or "on each side of P", and for a uniform load "at the wall" or "at the supports".
  - The peak deflection had one digit left with the load near the wall ("0.0004"). It now has three ("4.46 × 10⁻⁴").
- **Recomputed:** the four rows of the lesson's table, 1/3, 1/8, 1/48 and 5/384 (0.333, 0.125, 0.0208, 0.0130); the slope of M is V in all four cases.

### bending-modes (05-structures/07-vibrations-modes)
- **States:** the sweep, wide and phone, and the animation running.
- **Nothing to fix.** The lesson's "in slow motion", which the editor's report asked to change, is gone.
- **Recomputed:** 0.702, 1.935 and 3.793 Hz in the first state with EI = 7.3 GN·m² (the lesson's 0.70 Hz); 1.40 Hz at 138 t (the lesson's 1.4); 4.60 Hz at 20 m, which is 0.702 × 3.5^1.5. Nodes at 0.224 and 0.776 of the length for mode 1.

### material-chart (05-structures/05-materials)
- **States:** the sweep, wide and phone; 500 °C with the aluminum–lithium highlighted; 500 °C on a phone.
- **Fixed** (`src/widgets/structures/material-chart.tsx`):
  - On a phone at 500 °C "Stainless, cold-rolled" ran into "Titanium", and "Inconel 718" and "Stainless, soft" crossed the frame. The names of the dense metals now end just inside it.
  - Dashed lines ran through "CFRP", "Titanium", "Stainless, cold-rolled" and "Al–Li: unusable". The names now have a paper-colored edge, as in other figures.
  - At −196 °C Inconel's point covered part of the highlighted steel. The highlighted point is now drawn last.
  - "Specific stiffness" showed the 20 °C value at every temperature without saying so (a metal is less stiff when hot). The label now says "20 °C".
- **Recomputed:** all six rows of the lesson's table (204, 27, 122, 199, 375 and 134 kN·m/kg). The lesson's sentences on temperature match the data: the annealed steel gains 90% at −196 °C, aluminum–lithium 25%, titanium 59%; titanium keeps 45% at 500 °C.

### stress-strain-curve (05-structures/01-stress-strain)
- **States:** the sweep, wide and phone (every material, both ends of the slider); zoom off with the soft steel at 54%, wide and phone; zoom off with aluminum–lithium past its break; on a phone, zoom off with carbon fiber and with the cold-rolled steel at 8%, titanium at full stretch, carbon fiber past its break.
- **Fixed** (`src/widgets/structures/stress-strain-curve.tsx`):
  - The dot's own label ("567 MPa") covered "ultimate 590 MPa" at full stretch and lay on the curve elsewhere. It is gone; the first readout gives the same stress.
  - Titanium's curve ran through "yield 965 MPa", and the dashed path back through the yield label. The two notes now have a paper-colored edge and are drawn over the path.
  - With the zoom off, "yield 550 MPa" stood on the end of the soft steel's curve and hid it. In that view the two aluminum–lithium notes now stand above their two lines, in the order of the lines.
  - On a phone the cross that marks carbon fiber's break touched "ultimate 600 MPa". The note is now 5 px higher.
  - The circle where the path back lands was cut in half by the axis. It is now a whole dot.
  - "springs back to here" ran off the edge for the soft steel (by 23 px on a phone at 54%). It moves to the left of its line when there is no room.
  - "1.6 %" is now "1.6%", as in the lesson.
- **Recomputed:** aluminum–lithium at 1.60%: 567 MPa, 0.85% kept. Soft steel at 0.50%: 236 MPa, 0.38% kept. Cold-rolled steel at 0.50%: 862 MPa, 0.05% kept. The lesson's table and the breaking strains it quotes (more than 50%, about 10%, about 1%) match the figure (55%, 10%, 1.09%).
- The editor's request for this lesson (100 MPa in place of 150 in the stop-and-think) has been made.

### tank-sizing (05-structures/03-pressure-vessels)
- **States:** the sweep, wide and phone (every material, both ends of all three sliders); soft steel at 170 bar with the smallest tank; soft steel at 400 bar with 1 m³ at 340 px wide.
- **Fixed** (`src/widgets/structures/tank-sizing.tsx`):
  - On a phone each line's name ran across the other line, and "pressure-fed tank ≈ 20 bar" began at the axis, left of the 3 bar line. Each name now stands on two short rows beside its own line ("pump-fed / ≈ 3 bar", "pressure-fed / ≈ 20 bar").
  - "0.45 %" lay on the line it measured. The dot has no label now; the third readout gives the same percentage.
  - At 1 m³ the wall mass read "4 kg" beside 0.45% of 1,000 kg. Below 100 kg it now has three digits (4.48).
  - Just short of the thin-wall limit r/t read "10", in the warning color, beside "needs ≥ 10" (soft steel from 168 to 177 bar). Below 20 it now has a decimal: 9.9.
  - Caption: "to several percent" is now "to a few percent". At the line marked 20 bar the default tank is 2.6% of its propellant.
- **Recomputed:** 3.5 bar, 1.83 m, 400 m³: 1.52 mm, 1,794 kg, 0.45%, r/t 1,204. At 25 and 300 bar 3.2% and 38%, the lesson's "3%" and "more than a third". Working stresses and σ/ρ for all five rows of the lesson's table. The mass is the same at 0.2, 1.83 and 4.5 m, as the caption says.

## Capstone

### falcon9-dv-workbook (14-capstone/01-falcon9-case-study)
- **States:** the sweep, wide and phone (both ends of all three sliders); no payload; 17.5 t with a 40.6 t reserve at 305 s; 17.5 t with 60 t at 282 s.
- **Fixed** (`src/widgets/capstone/falcon9-dv-workbook.tsx`):
  - For payloads below about 7 t the dashed line ran through "stage 2: 11.36". The label is now centered in the part of the bar short of the line.
  - The pale reference bar carried near-white numbers that could hardly be read. They are now dark.
- **Recomputed:** 22.8 t: 3,744 + 5,500 = 9,244 m/s, mass ratios 3.57 and 5.01. 17.5 t: 3,816 and 6,115 m/s, as the stop-and-think says. A 15.6 t reserve leaves 20.5 t, the lesson's figure. 17.5 t reaches the line again at 40.6 t of reserve ("about 40 t"). Moving the line up by 100 m/s costs 0.85 t, as the lesson says.
- **Left:** nothing. Published values: 22.8 t expendable, 17.5 t recovered, 411 t and 25.6 t for the first stage. The burnout mass with a full 411 t burned (159.9 t here, with the 22.8 t payload) is consistent with the ruling's 138 t for the stack without a payload: 25.6 + 111.5 = 137.1 t.

### starship-payload-sensitivity (14-capstone/02-starship-architecture)
- **States:** the sweep, wide and phone (both ends of all three sliders); the worst corner (200 t, 330 s, 10,200 m/s), where no payload is left; 200 t at 366 s on a phone.
- **Fixed** (`src/widgets/capstone/starship-payload-sensitivity.tsx`):
  - "115 t" beside the dot covered the 380 s line, and at the heavy end "35 t" lay on the dot's own line. The label is gone; the first readout gives the payload.
  - Caption: on a phone a line began with the comma after the formula ("the ship Isp / , and the Δv"). It now reads "the ship Isp and the Δv the ascent needs".
  - The booster's cost read 0.082 t, where the lesson works out 0.083 a few lines on. The figure added ten metric tons and divided by ten; it now adds one, as its label says, and gives 0.083.
- **Recomputed:** baseline 115.1 t, 3,209 + 6,291 m/s. One metric ton more on the ship −1.00 t, on the booster −0.083 t; one second +1.34 t; 100 m/s −7.6 t. All as in the lesson's table. The figure uses no ballistic coefficient, so the Starship ruling does not touch it.

### tanker-campaign (14-capstone/04-orbital-refilling)
- **States:** the sweep, wide and phone (both ends of all four sliders); the ceiling just above, just below, 17 px above and 11 px above the needed line, wide or phone; 40 flights that never fill; 1,600 t from 30 t tankers a month apart; two 200 t tankers a day apart; 1,600 t from 30 t tankers at 0.1% a day every 20 days, wide and phone.
- **Fixed** (`src/widgets/capstone/tanker-campaign.tsx`):
  - Where the ceiling meets the needed line, the point the caption asks the reader to find, the toolkit pushed "boil-off ceiling" onto its own dashed line. The two names now stand side by side above the pair when the lines nearly meet, and each above its own line otherwise.
  - "1 days" and "1 flights" are now "1 day" and "1 flight".
  - A campaign that never fills was drawn for 40 flights, whatever the boil-off. With a small one the curve stopped while it was still climbing (817 t under a ceiling of 1,484 t), beside "never fills". It is now drawn until it comes within 5% of the ceiling, so it can be seen to level off. Every state the lesson names is drawn as before.
- **Recomputed:** 1,200 t from 100 t tankers at 0.5% a day and one a week: 16 flights, 105 days, ceiling 2,842 t. At 1% and two weeks the ceiling is 747 t and the ship never fills. No boil-off: 13 flights. All three as in the lesson.
- **Left:** nothing.

### vehicle-workbook (14-capstone/06-capstone-design)
- **States:** the sweep, wide and phone (32 states over the five pages); then the lesson's route to the control flag (hydrogen, 2 m, 6 × 330 and 6 × 350 kN); hydrogen alone; steel with hydrogen at 8 and 10 bar and a 20% split; a stage that cannot close; 5 × 690 kN with a 50 kN upper engine; nine upper engines of 2,500 kN at 470 s; 40 engines of 2,500 kN on a 1.5 m vehicle; 12 m across with 10 t and with 0.5 t.
- **Fixed** (`src/widgets/capstone/vehicle-workbook.tsx`, `_cap2-vehicle.ts`):
  - "T/W" is "F/W" in all eight places, as in the lesson (ruling).
  - A number just short of its limit was rounded onto it. At 6 × 330 kN, on the route the lesson gives, the list said "Liftoff T/W 1.20 < 1.2"; elsewhere "1.00: it does not leave the pad". Such a number now gets as many decimals as it needs (1.199, 0.996). What a step reports has not changed.
  - "Payload capacity (no margin)" stopped at the edge of its own search (20 times the payload plus 50 t) when a stage was within 0.1% of not closing: 250 t where the answer is 5,873 t. It is now right in all 8,345 designs I tried.
  - "its propellant is 6× what weightless tanks would need" was false: the factor is over what the payload and engines alone would need, as the lesson derives it (without tanks the ratio is 5.0, not 5.9). It now says so.
  - A high liftoff thrust-to-weight got a ✓ and a ! for the same number. It now gets the warning only, and the readout has the warning's color.
  - Caption: "✗ must be fixed before the design closes" is not true of the control check, and the figure itself says "Design closes, but the control check fails". It is now "✗ must be fixed".
  - "no engine-out margin" is not true of a vehicle with 40 engines (1.19 becomes 1.16). It is now "little or no engine-out margin".
  - Small ones: Δv is written the same way in all the slider labels; "10.0 t" and "150.0 t" in the list are "10 t" and "150 t", as on the slider; the ✗ in "fix the 2 checks marked ✗" no longer stands alone on a second line on a phone; "37100.7" and "1591.9°/s²" have their commas.
- **Recomputed** by hand from the rocket equation: a = 0.0413, 58.6 and 271.6 t of propellant, 359.4 t at liftoff, F/W 1.447, 50.9 m, μc 1.672. The lightest vehicle is at a split of 34%, and 30 to 40% stays within 1.2% of it (the lesson's "about a third", "within about a percent"). On the lesson's route the control flag comes on below F/W 1.40, so "1.3 or a little less" works. Bulk densities 1,020, 830 and 360 kg/m³ follow from the propellants' own densities, with liquid methane at 422.
- The two changes the editor's report asked for in this lesson (the gimbal range, the engine thrust) have been made.
- **Left:** on a phone "stage-1" can break after its hyphen in the check list.

## The task's open items
- Thrust-to-weight is F/W in the workbook. The ascent figure has the clause of item 27. A stability margin of 0.00 now reads "neutral: nothing turns it back".
- **Starship:** the fall figure's lesson uses 300 and 5,500 kg/m², and the figure is right for both. No other figure here uses a ballistic coefficient for the ship. **Falcon 9's burnout mass (138 t) and Saturn V** (2,970 t, 34 MN): no figure here shows them.

## Lesson changes wanted
One, in `content/14-capstone/03-starship-flight.md`, line 256, just before the fall figure.
- Old: "Nose-first, the same ship would fall at about 300 m/s."
- New: "Nose-first, the same ship's terminal velocity at sea level would be about 300 m/s, and it would reach the ground still going about twice as fast as that."
- Why: line 260 sends the reader to β = 5,500, where the figure shows 637 m/s at the ground.

The other change I had noted for this lesson ("its last minutes" at 70 to 90 m/s) and those for `08-reentry.md` and `05-rocket-stability.md` have since been made by someone else.

## For the toolkit
- `src/widgets/lib/controls.tsx`, line 69. `unitText` closes up "%" and "°" but not the units that begin with them, so the boil-off slider reads "0.50 %/day" and the workbook's pitch acceleration "10.0 °/s²", while the workbook's own check list writes "10.0°/s²".
  - Old: `const unitText = (unit: string) => (unit === "%" || unit === "°" ? unit : ` ${unit}`);`
  - New: `const unitText = (unit: string) => (/^(%|°(?![CF]))/.test(unit) ? unit : ` ${unit}`);`
- The same file, line 67: the comment "The plain text of a label, for an accessible name…" belongs to `labelText` and now stands over `unitText`. Move `unitText` and its own comment above it.
- `src/widgets/lib/Plot.tsx` draws the names of bands under the lines, so a line can run through one (atmosphere-profile, above). Nothing needs to change for these fifteen figures.

## Numbers from 1,000 up
The course-wide comma rule is applied. I went through every number the fifteen figures print without `formatNumber`. Only one of them can pass 1,000: the workbook's pitch acceleration ("1,591.9°/s²" on an extreme design), and it has its comma now. The largest values I met in 300,000 random designs for its neighbors in the list were 65.7 (F/W) and 211 (μc).

## Checks
- `bun run typecheck`: clean.
- `bun test tests/widgets.test.tsx tests/qa-fig-flight-structures.test.tsx tests/qa-widgets-a.test.tsx tests/qa-widgets-b.test.tsx`: 140 pass, 0 fail. I did not run the whole suite.
- Three tests are new, at the end of `tests/qa-fig-flight-structures.test.tsx`, for the three models that were wrong: the beam's peak moment, the workbook's payload capacity, the speed at the ground in the fall. They fail on the old code. I changed no existing test.
- The sweep, wide and phone, was run on every figure after its last edit and reports nothing covered or cut off.
