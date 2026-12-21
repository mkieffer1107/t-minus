# fig-labs-a: the labs' simulators, looked at in every state

## Where I stopped (21 December 2026, 18:10, paused on request)

| Simulator | State |
|---|---|
| `ascent-lab` | looked at in full, finished |
| `orbit-sandbox` | looked at in full, finished |
| `orbit-mission-planner` | looked at in full, finished |
| `landing-by-hand`, `landing-by-rule`, `landing-by-guidance` | looked at in full wide; on a phone only the first states and two crashes of `landing-by-hand` |
| `landing-optimiser` | looked at in full, finished (all three starts, all four fuel weights, six first guesses, fixed 17 s; on a phone before and after a run) |
| `landing-dispersion` | **only the first state** (wide and phone). No batch flown |
| `hopper-lab` (`_hopper-sim.ts`, `_hopper-jax.ts`) | **not started** |
| `gps-flatland`, `gps-solver` (`_gps-model.ts`, `_gps-jax.ts`) | **not started** |

Nothing is half made. My edits are in `_ascent-model.ts`, `_orbit-core.ts`, `_orbit-sim.ts`, `_orbit-ui.ts` and `_landing-ui.tsx`, with two new tests, `tests/ascent-verdict.test.ts` and `tests/orbit-apsis-burn.test.ts`. At 18:08 `bun run typecheck` was clean, and these passed: `widgets` (118 tests), `ascent-lab`, `ascent-verdict`, `orbit-lab`, `orbit-apsis-burn`, `landing-lab` (37 together), `control-labs`, `gps-lab`, `qa-labs` (32).

**Next, in this order**
1. `landing-dispersion`: fly closed loop, then open loop, then closed at 15 m/s of wind (`src/widgets/labs/landing-dispersion.tsx`, `launch` at line 54), and compare with `content/11-gnc/07-lab-landing.md`, the step "Fly three hundred": ellipse about 0.6 × 0.5 m against 70 × 55 m centered some 70 m short; one in eight faster than 2 m/s; at 15 m/s about six in ten succeed. The model is `_landing-disp.ts` (`makeStep`, line 101); I have read it and saw nothing wrong.
2. `landing-by-hand`, `landing-by-rule` and `landing-by-guidance` on a phone, in states other than the first, and once more wide: fig-labs-b was changing their drawings as I stopped.
3. `hopper-lab` with `content/09-control/13-lab-tvc-hopper.md`: compare `MC_SPREAD` in `_hopper-sim.ts` with the lab's table (σ 4°, 1,600 to 2,000 kg, wind ±10, gusts ±18 m/s, bandwidth × 0.5 to 1.5) and the defaults with the test rocket in `AUTHORING.md` §9, then walk stages 1 to 5. RULINGS.md: the simulator keeps its 50 Hz.
4. `gps-flatland` and `gps-solver` with `content/12-comms/13-lab-gps-solver.md`. The first reader's values to look for on the screen: GDOP 3.24 (six satellites) and 2.32 (eight); iterates 6,371 km, 1,299 km, 42.8 km, 56 m, 7.7 m; Monte Carlo 4.30 m against 4.53 m; clock bias 214.15 µs = 64.2 km; without the clock 89.1 km off.
5. `fig-labs-b-final.md` first: that reader works on the `.tsx` of the same figures and may have made some of the changes listed under "For other files".

How the pictures were made: `docs/proofread/tools/shots.ts` as in brief 8. For a long walk I used a copy of it that also runs a script inside the page; it is in the scratch directory and need not be kept.

My files are the fourteen helpers in `src/widgets/labs/` (the models and the shared drawing code). The figures that show them, the `.tsx` files, are fig-labs-b's, and the lessons are the lesson agents'. So a fault in a model is fixed here, and a fault in a picture or in a lesson is written out as an exact change under "For other files".
"Walked" means that I did what each step of the lab says, in the page, with the step's own check watched.

**The comma from 1,000 up.** I looked through all fourteen files for numbers printed by hand. One could pass 1,000 without its comma: a period or a clock of 1,000 days and more in the orbit sandbox (`fmtDuration` in `_orbit-core.ts`; just under escape speed the period runs to many thousands of days). It now prints "289,351 d 20 h". The distances, burns and whole numbers of the orbit lab had their commas already. An unused number helper without one (`fmt` in `_landing-ui.tsx`) is gone.

## ascent-lab (`_ascent-model.ts`, `_ascent-jax.ts`)

Finished.

**States looked at.** First state and a sweep of 54 states, wide and at 390 px: 0 suspected faults from the tool, and every slider looked at by eye at both ends. All seven steps walked. Besides: kicks of 0, 0.5, 1, 2, 2.5, 3, 3.5, 4 and 8°, payloads of 5, 15, 20, 22 and 25 t, the three views, all five time histories, the sweep map in both colorings (and a click on a cell), the throttle switch, the optimizer from five starting points and pressed twice.

**Every `auto:` step can be met.** `reached-space` (Replay at kick 0), `orbit-reached` (kick 2°), `low-losses` (kick 3°, level-off 400 s, θ₂ 27 to 29.5°), `optimised` (Optimize from here) each ticked their step.

**Wrong, and fixed in `_ascent-model.ts`: 2**
1. *Space was judged by the apogee of the last orbit, not by the height flown.* A flight that climbed to 143 km under power and came down again (vertical rise 4 s, kick 0.5°, θ₂ 0°, level-off 100 s) was told "Never left the air", and the step that is "checked off when your flight passes 100 km" did not tick. 324 of 19,040 designs I scanned were like that. The other way round, 13 of 42,240 were credited with space for the far side of an orbit they would never reach: at most 71 km up, already coming down, perigee below the ground.
   Old: `reachedSpace: end !== "crash" && apogee > SPACE_APOGEE`. New: the highest point flown passes 100 km, or the vehicle is still climbing (or has its perigee above the ground) at the end and its apogee is above 100 km. The key it reports is the same.
2. *Unused propellant after a crash on the first stage.* At kick 8° the note said "107.5 t (≈ 2,204 m/s more)" and the "unused" bar was drawn that long, because the empty first stage was still counted in the mass. The upper stage burns alone: ≈ 6,470 m/s, which is also what the ledger gives stage 2 when it does burn everything.
   New test: `tests/ascent-verdict.test.ts` (four tests).

**Numbers recomputed.** Ideal Δv 3,992 + 6,470 = 10,462 m/s from the two mass ratios; ideal minus losses equals the final speed in every state; Max-Q 33.1 kPa at 61 s; the numbers the lab and the ascent lesson quote, in the table. All agree.

| Kick | Orbit or end | What the lab quotes |
|---|---|---|
| 0° | −2,741 × 640 km | losses 4,224, of which gravity 3,432 (stage 1: 1,482) and steering 715 m/s |
| 2° | 352 × 448 km | ideal 9,790, losses 2,062, gravity 1,973, final speed 7,727 m/s; MECO at 89 km, 2.68 km/s, 35° |
| 2.5°, 3° | 152 × 648 km, −70 × 870 km | MECO 2.77 and 2.87 km/s at 26° and 18° |
| 3.5°, 4° | never above 91 km, hits the ground | drag 8,036 and 4,261 m/s |

Throttling down lowers Max-Q by 1.9 to 4.5 kPa. The default steering misses orbit at 5 t and at 20 t, as the lab says. The optimizer reaches 151 × 649 km with losses of 1,478 m/s in 0.6 s, and pressed again says that it found nothing better.

**Left.** The model's drag loss (20 to 26 m/s for a good ascent) is below the 0.05 to 0.15 km/s of the ascent lesson: the simulator has the 3.66 m body and no fairing. The lab doesn't compare the two, and changing the vehicle would move every number it quotes.

## orbit-sandbox (`_orbit-core.ts`, `_orbit-sim.ts`, `_orbit-ui.ts`)

Finished. The figure stands in the lab three times (free flight, mission A, mission B); each was walked.

**States looked at.** First states and a sweep of 90 states wide, first states at 390 px: 0 suspected faults from the tool. By eye: prograde 100, 163, 164 and 3,000 m/s, radial out and in, retrograde 100 and 300 m/s (reentry), escape; Euler for one lap, five hours and a day, RK4 for one lap and a day, then Kepler; all four Hohmann targets, and GEO with the second burn 20 minutes early; the rendezvous with first burns of 21.5, 21.2 and 21.0 m/s, the correction after it, 10 m/s straight at the target, 10° ahead and 5° behind.

**Every `auto:` step can be met.** `apoapsis-raised` (163 m/s), `hohmann-done` and `hohmann-efficient` (159 + 156 m/s to 1,000 km; 2,399 + 1,457 to GEO), `rendezvous-done` (21.5 + 21.5 m/s: 131 m from the target) each ticked.

**Wrong, and fixed: 4**
1. *The correction that mission B asks for could not be made* (`_orbit-core.ts`, `timeToApsis`). The step says: a few kilometers short, "repeat the maneuver with a burn of a few tenths of a m/s". But an orbit with e < 10⁻⁴ counted as circular, so after any burn under 0.38 m/s "At apoapsis" was gray and said "No apoapsis". That is every gap from 2 to 6.4 km. The limit is now 10⁻⁵ (the smallest burn on the slider, 0.1 m/s, gives 2.6 × 10⁻⁵). Seen in the page: 21.2 m/s leaves 4.78 km, 0.29 m/s closes it to 47 m, and the step ticks.
2. *The second burn of the phasing maneuver could fire at once* (the same function). "Burn now" and then "At apoapsis", with the clock paused or the picture scrolled off a phone's screen, happen at the same moment, with the ship exactly at the apoapsis. In 8 to 13% of the trials (2,000 for each of six burns from 0.4 to 73 m/s) round-off put it some microseconds short of it, so the return burn was made immediately, undid the first, and left the ship where it was with 43 m/s spent. An apsis less than half a second away now counts as the one the ship is at, and the next is a lap later: 0 trials.
3. *A planned burn stayed at its old time when another burn was made in between* (`_orbit-sim.ts`, `burnNow`), while its diamond moved to the new orbit's apsis. It now moves to that apsis, or is dropped if the new orbit has none.
4. *Labels of distance and Δv at a change of unit* (`_orbit-ui.ts`, `fmtKm`, `fmtDv`): "1000 m", "10.00 km" and "100.0 km" are now "1.00 km", "10.0 km" and "100 km". The "−0 m" of the open item was already fixed in the last pass; −0.3 m prints "0 m".
   New test: `tests/orbit-apsis-burn.test.ts` (four tests).

**Numbers recomputed.** 7.673 km/s, −29.4344 MJ/kg and 51,951 km²/s at 6,771 km; 100 m/s gives an apoapsis of 765 km; ideal Hohmann 319, 1,723, 3,419 and 3,857 m/s, 5 h 17 min to GEO; phasing burns 21.49, 73.08 and 35.04 m/s for 3°, 10° and −5°; Euler gains 18.4% in the first lap (periapsis 1,640, apoapsis 2,216 km), RK4 drifts 1.0 × 10⁻⁹. The lab quotes the same. Every prediction in its hidden answers was seen to happen: the early second burn leaves 30,587 × 41,412 km, the ship first falls back from 354 to 363 km and then gains, and 10 m/s toward the target opens the gap to 853 km in 4 h 17 min.

**The Earth's radius.** The sandbox takes 6,371 km, so do the lab's problems, and the lab now has its sentence about it ("measures altitude from the Earth's mean radius, 6,371 km … 6,771 km, not the 6,778 km"). True: the readouts at the start are those of 6,771 km.

## orbit-mission-planner (`_orbit-helio.ts`)

Finished. No fault in my file.

**States looked at.** First state and a sweep of 16 states, wide and at 390 px; departures on days 298 to 302 at 2.94 km/s; launch, flight, arrival and end of the flight; the window strip at 2.94, 4, 5 and 6 km/s; days 160, 700, 900, 1080 and 1200.

**The `auto:` step can be met.** v∞ 2.94 km/s and day 300 (φ 44.3°): 169,503 km after 260 days, `mars-arrival` ticked. Days 299 to 301 work too, which fits "expect to fiddle with both controls".

**Numbers recomputed.** v∞ 2.945 and 2.649 km/s, 258.9 days, φ 44.3°, sphere of influence 577,227 km, synodic period 779.9 days. The window moves from day 300 to 306 (4 km/s) and 311 (5 km/s) and narrows, as the lab says; at 6 km/s the trip takes 113 days.

## landing-by-hand, landing-by-rule, landing-by-guidance (`_landing-model.ts`, `_landing-ui.tsx`)

**States looked at.** By hand: never lit, lit late, lit early and held, cut off high, and a landing flown exactly as the lab advises, with the space bar at half speed. By rule: the formula at 100% and 70%, depletion on, 1,510 to 1,516 m one meter at a time, 2,151 to 2,153 m at 70%, 60% and 40%, both ends of the altitude. By guidance: all 65 values of $t_{go}$ from each start in the model, 24 of them in the page.

**Every `auto:` step can be met.** `landed-by-hand` (2.1 m/s, 4.11 t), `landed-by-rule` (1,514 m, 2.9 m/s), `landed-by-guidance` (17 s) each ticked.

**No fault in the model.** Out of my files: one unused number helper removed (see above).

**Numbers recomputed.** Formula 1,580.8 m, 0.0 m/s, 13.1 s, 4.01 t; at 70% it runs dry and hits at 11 m/s; with depletion it stops 99.9 m up and hits at 44 m/s; corrected 1,513.7 m, 67 m lower, 3.68 t; net deceleration 22.3 against 18.4 m/s² at the end of the burn (+21%). Divert: 15 s hits at 17.1 m/s, 17 s lands with 151.6 kg, 30 s with 234.8 kg. Late divert lands from 14.5 to 25 s. All as the lab says.

## landing-optimiser (`_landing-opt.ts`)

**States looked at.** Divert, Gentle and Late divert; fuel weights 0, 10, 100, 1,000; first guesses of 10, 14, 18, 22, 26 and 30 s; $t_f$ fixed at 17 and 18 s. `optimiser-converged` and `optimiser-beats-guidance` ticked.

**The code does what it says, but the lab explains its answer wrongly, and this is the most serious thing I found in this lab.** The lab says that the throttle near 60% in the low phase is "a real optimum, not the optimizer getting stuck". It is not. I solved the same problem exactly (a linear program with the same 50 knots, limits and mass) and put the answer into the lab's own loss:

| Start | The lab's optimizer stops at | The exact minimum | Exact throttle |
|---|---|---|---|
| Divert | 146.4 kg, 15.5 s, loss 14.640 | **145.7 kg, 15.75 s, loss 14.576** | 100% for 2 s, 40% for 6 s, 100% to the ground |
| Gentle | 107.2 kg, 12.8 s | 105.7 kg, 12.5 s | 40% for 6.3 s, then 100% |
| Late divert | 142.6 kg, 14.1 s | 140.9 kg, 14.2 s | 100% for 5 s, 40% for 4 s, then 100% |

So the textbook's max–min–max is the optimum here too. The optimizer ends in a long, almost level valley: while the tilt is pinned at 30° only the total push and its average time matter, so a steady 60% does nearly as well as 100% and then 40%. The lab's own figure shows it: with the fuel weight at 0, where nothing asks for less propellant, the throttle comes out the same (146.7 kg), and at 1,000 it takes the textbook's shape. At a fixed 17 s the optimizer needs 152.8 kg, more than the guidance law's 151.7; the exact minimum there is 150.8.
I left the optimizer alone, because every number the lab quotes comes from it, and wrote the words that make the lab true under "For other files".

## landing-dispersion (`_landing-disp.ts`)

Not finished: only the first state was looked at. The model was read; nothing wrong seen.

# For other files

The changes to the ascent and orbit figures were tried on the drawn picture, wide and at 390 px, before they were written down. The four to the landing figures, at the end, were not: they follow from the numbers.

## `src/widgets/labs/ascent-lab.tsx` (fig-labs-b)

1. **Needed by fault 1 above.** A flight that crashes can now have been in space, and must not look half good. Line 202, old: `tone={flight.inOrbit ? "good" : flight.reachedSpace ? "warn" : "bad"}`. New: `tone={flight.inOrbit ? "good" : flight.end !== "crash" && flight.reachedSpace ? "warn" : "bad"}`.
2. Phone, trajectory legend: "stage 1" runs into the blue swatch of "stage 2". Lines 412–413, old: `x1={W - 170}`, `x2={W - 152}`, `x={W - 148}`. New: `x1={W - 186}`, `x2={W - 168}`, `x={W - 164}`.
3. Phone, ledger: "course figure ≈ 9.4 km/s" (y 110) touches the tick labels "8 km/s" and "10 km/s" (y 124). It needs about 8 more units between them and a drawing that much taller.
4. Time histories: curves and lines run through the labels of events. The altitude curve crosses "Stage 2 burnout" and "SECO" (kicks 0 and 2°), the Max-Q line and the curve cross "Stage 2 burnout" (kick 3.5°), the flight-path angle, 90° throughout, runs through "Max-Q" and "MECO" (kick 0), and the q curve crosses "Impact" (kick 4°). About 15% of headroom in the y domain clears all four.
5. Ledger, kick 0.5°, θ₂ 0°, level-off 100 s: "final speed" does not fit its narrow green segment (1,159 m/s). Leave the label out when the segment is narrower than the text.
6. Optional: line 755, "stronger color = fewer losses" → "stronger color = smaller losses".

## `src/widgets/labs/orbit-sandbox.tsx` (fig-labs-b)

1. When an apsis is at the top or bottom of the picture (every radial burn made at the start, and the first step asks for one), its label is pushed onto the marker and the orbit. After line 214, `let ly = p.y + uy0 * (side ? 12 : 16);`, add:
   ```tsx
       // No room between the orbit and the lines of text above or below it: write it inside the orbit instead.
       if (!side && (ly < 48 || ly > H - 44)) ly = p.y - uy0 * 22;
   ```
2. "target" lies on "Ap 400 km" after every retrograde burn at the start, and on the "planned: …" line at the top of the picture. Put it inside the orbit. Lines 455–457, old: `X(tgt.r[0]) + ox * 18`, `Y(tgt.r[1]) - oy * 16`, `anchor={ox > 0.35 ? "start" : ox < -0.35 ? "end" : "middle"}`. New: `X(tgt.r[0]) - ox * 18`, `Y(tgt.r[1]) + oy * 18`, `anchor={ox > 0.35 ? "end" : ox < -0.35 ? "start" : "middle"}`.
3. Lines run through labels: the dashed target circle through "Pe 400 km" (targets 1,000 and 5,000 km), an escape path through the status, "planned" and "energy drift" lines, the path of the strip through "range … · relative speed …" after an arrival. `orbits/orbit-3d.tsx` has the halo for this (`OVER_LINES`); wrap these labels in `<g style={OVER_LINES}>`.
4. Optional: the caption's "it changes only when you burn" is untrue with the Euler integrator, and the free-flight step has the reader switch to it. "(with an exact integrator it changes only when you burn)".
5. Optional: a Δv near 2,400 m/s is slow to set. One pixel of the slider is 130 to 190 m/s there and "+" moves 1 m/s; the arrow keys (6 m/s) are the way.

## `src/widgets/labs/orbit-mission-planner.tsx` (fig-labs-b)

1. On about a fifth of all departure days (400–660 and 1180–1200 at 2.94 km/s) the ship is nearest to Mars at launch and only falls away from it. The readouts then say "Time of flight 0 days" and "Arrival v∞ 9.33 km/s", and a launch says at once "Missed: closest pass … on day 0". Treat it like the other edge of the search:
   - line 64, old: `const atEdge = !hit && ca.tau >= (TAU_MAX_DAYS - 1) * DAY;` new: `const atEdge = !hit && (ca.tau >= (TAU_MAX_DAYS - 1) * DAY || ca.tau < DAY);`
   - line 65, old: `const flightDays = Math.min(TAU_MAX_DAYS, ca.tau / DAY + 90);` new: `const flightDays = atEdge ? TAU_MAX_DAYS : Math.min(TAU_MAX_DAYS, ca.tau / DAY + 90);`
   - line 137, old: `launched && !hit && tau * DAY >= ca.tau` new: `launched && !hit && tau * DAY >= (atEdge ? (TAU_MAX_DAYS - 1) * DAY : ca.tau)`
2. "Mars at closest approach" is struck through by Mars's orbit in the lab's own answer (day 300) and cut off at the left edge of a phone (day 1080). Line 251: text → `closest pass`. Line 250: `y={Y(caMars[1]) + 14}` → `y={Y(caMars[1]) + (caMars[1] >= 0 ? -9 : 13)}`.
3. "Earth" is struck through by its own orbit on day 300. Line 257: `y={Y(earth[1]) - 10}` → `y={Y(earth[1]) + (earth[1] >= 0 ? -10 : 12)}`.
4. "Mars" at the top runs into the status line on a phone (day 1200). Line 260: `y={Y(mars[1]) - 10}` → `y={Math.max(34, Y(mars[1]) - 10)}`.
5. The dashed path crosses the status line from v∞ 4 km/s up: the same halo as in the sandbox.

## `content/10-orbits/16-lab-orbit-sandbox.md` (orbits-2), optional

"its drift is about one part in $10^9$ per orbit, too small to see here" → "too small to see in the picture": the panel does print 1.0 × 10⁻⁹.

## `content/11-gnc/07-lab-landing.md` (gnc-2)

1. **Wrong physics, the step "Watch the optimizer land it".** Old: "The tilt explains it. Through that phase the tilt is pinned at its $30°$ limit, so more thrust is the only way to get more sideways push for the divert. (It's a real optimum, not the optimizer getting stuck: started from a perfect step from 40% to 100%, it climbs back to this profile and lands with the same propellant to within a kilogram.)" New:
   > The textbook is still right, though. Worked out with an exact solver, the best profile for this start is max–min–max: 100% for two seconds, 40% for six, and then 100% to the ground. It uses only about 0.6 kg less than the one on the screen, and that's why the optimizer never gets there. While the tilt is pinned at its $30°$ limit, all that counts is how much thrust the low phase delivers in total and roughly when, so a steady 60% does almost as well as a burst at 100% followed by 40%. The bottom of the valley is nearly flat, and gradient descent stops making progress before it reaches the lowest point.

   The sentences before and after it (the look at the throttle, and **Gentle** with its three-second climb) are right as they stand.
2. The hidden answer of the think before that step. Delete: "And a tilt limit can lift the low phase off the minimum: once the thrust is leaning as far as it's allowed to, more thrust is the only way to get more sideways push."
3. The step "Beat the guidance law". Old: "but its margin almost vanishes, because guidance at its best $t_{go}$ is already saturated into a nearly bang-bang profile." New: "but its margin almost vanishes, 142.6 kg against 143.0, because guidance at its best $t_{go}$ is already clipped into something close to it. (The exact answer is 140.9 kg.)"
4. The same step. Old: "At 0 the answer hardly changes, because the landing conditions and the limits leave the optimizer little room." New: "At 0 the answer hardly changes: the landing terms and the limits bring the optimizer to much the same place by themselves, and a weight of 10 only moves it a few hundred grams further." (The optimizer does have room, 1 kg of it from Divert. The sentence about 1,000 is right: 143.0 kg, 0.79 m off, 1.75 m/s, not converged. The throttle there does go down to 40% and jump to 100%.)
5. Problem `why-bang-bang`, the bonus line of the rubric. Old: "(Bonus) In the lab's divert the low phase sits near 60%, not 40%, because with the tilt pinned at its limit, more thrust is the only source of more sideways push. The Gentle start, with little divert, shows the switch from min to max". New: "(Bonus) The lab's optimizer stops a little short of this. In the divert its low phase sits near 60%, because with the tilt pinned at its limit a steady 60% costs almost the same as 100% and then 40%. The Gentle start, with little divert, shows the switch from min to max".
6. **The step "Correct the rule" can't be met as written.** The step before it leaves the throttle at 70%, and there no whole meter lands under 4 m/s (2,151 m hits at 4.3 m/s; from 2,152 m the booster stops 1 m up and falls at 4.8). Old: "With mass depletion on, find the ignition altitude". New: "Put the throttle back at 100% and switch mass depletion on. Then find the ignition altitude".

## `src/widgets/labs/landing-*.tsx` (fig-labs-b)

That reader was working on `landing-by-hand`, `landing-by-rule` and `landing-by-guidance` as I stopped, and had already made the changes I would have asked for there: the verdict off the curve, the picture's scale for a flight that overshoots, the fall after shutdown in gray, the 1 m steps of the ignition altitude, the phase plot to 300 m/s. Left:

1. `landing-by-guidance.tsx`: from Late divert at $t_{go}$ 25.5 to 27 s the flight hits 3 to 34 m short, while the readouts say "Time saturated 0%" and give the plan a propellant as if it could be flown. It already goes underground. Old: `Math.min(...plan.z) < -0.5`. New: `Math.min(...plan.z) < -0.002` (the plan dips by 0.005 m at 25.5 s, and round-off is below 0.001 m).
2. `landing-by-rule.tsx`: "Hit at 4 m/s" for 4.3 m/s, when the goal is under 4. In the three outcome texts `formatNumber(run.vTouch, "int")` → `formatNumber(run.vTouch, run.vTouch < 10 ? ".1f" : "int")`.
3. `landing-optimiser.tsx`, caption: "Try **Gentle** for a clean 40% → 100% switch" → "Try **Gentle**, where it goes from 40% to 100%" (the climb takes 3 s of 12.8).
4. `landing-dispersion.tsx`, caption: "(σ set below)" → "(σ set by the slider)"; the slider is above the caption.
