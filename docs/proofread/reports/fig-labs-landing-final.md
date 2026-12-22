# The labs' simulators by eye: landing and hopper

Brief: `docs/proofread/briefs/8-figures-by-eye.md`, with `10-dark-theme.md` (figures only). Figures: landing-dispersion, landing-optimiser, hopper-lab, landing-by-hand, landing-by-rule, landing-by-guidance, and pid-lab in the dark theme only. What was already settled is in `fig-labs-a-final.md` (models) and `fig-labs-b-final.md` (pictures).

"Wide" is a 1,280 px window, "phone" is 390 px.

## landing-dispersion

**Looked at.** Wide: the first state; in flight; closed loop at wind σ 0, 6, 10 and 15 m/s; open loop at 0, 6 and 15 m/s; "Open loop" chosen but not yet flown. On a phone, and wide in the dark: the first state, in flight, closed 6, open 6, closed 15. The sweep of `shots.ts` at both widths: no faults.

**Changed** (`src/widgets/labs/landing-dispersion.tsx`)

1. *Far landings were drawn in the wrong place.* x and y were cut off separately at the edge of the view, so a landing 400 m out in a 200 m view sat on an invisible square, sometimes in its corner, in a direction it never went. They now sit on the rim of the circle in their own direction, and a label counts them ("3 farther out, drawn on the rim").
2. *The batch did not say which wind it had flown in.* Move the slider and the old dots stayed, beside the new wind. The label over the dots now carries it: "touchdowns · closed loop" / "wind σ 6 m/s".
3. *The flight was over before it could be seen:* 60 steps a frame, a quarter of a second in all, though the caption asks the reader to watch the cloud. Now at most 10 steps a frame, about 1.5 s. The results do not depend on it.
4. *The closed-loop cloud was drawn at half the size the figure can give it.* The view radius started at 5 m and was then multiplied by 1.05, so 10 m was the smallest ever chosen. It starts at 4 m now, and a normal closed-loop batch fills a 5 m view.
5. *Too many figures:* "69.75 × 50.26 m". 300 landings fix a σ to about 4%. From 10 m up it is now whole meters ("70 × 57 m"); below that two decimals, as before.
6. *Caption.* "±15 m, ±2 m/s", "±2%" and "±0.5 m" were standard deviations, and the start error in height is half of the one across: now "(σ 15 m across, 7.5 m in height and 2 m/s)", "σ 2%", "σ 0.5 m". The blue disk was explained nowhere: "the blue disk reaches 3 m from the center of the pad". "t_go = 20" and "s" fell on two lines: now one formula. The numbers come from the model's own constants.
7. *Phone, first state:* the "Press ▶ Fly 300 landings" box covered the start of "r = 5 m". The label stands 30 units higher on the rim.

**Recomputed.** An independent double-precision version of the batch, written from the lesson's equations, agrees with the figure's to 0.4 mm in every landing. Over 40 batches of 300:

| Wind σ | Guidance | 1-σ ellipse | Center | Landed | Too fast on the pad | Off the pad |
|---|---|---|---|---|---|---|
| 0 | closed | 0.53 × 0.48 m | 0 | 99% | 1% | 0 |
| 6 | closed | 0.62 × 0.51 m | 0.1 m long | 86% | 13% | 0.1% |
| 6 | open | 70 × 56 m | 74 m short | 0 | | |
| 10 | closed | 4.2 × 1.5 m | | 72% | 25% | 3% |
| 15 | closed | 39 × 26 m | | 58% | 29% | 14% (3% beyond 100 m) |
| 15 | open | 180 × 153 m | 84 m short | 0 | | |

Every number the lesson gives is right (0.6 × 0.5 m, 70 × 55 m some 70 m short, one in eight, six in ten at 15 m/s, a few carried hundreds of meters).

**Left.** A landing is frozen at the end of the 0.05 s step in which it crosses the ground, so its speed is read up to 0.05 s late. Read at the ground, 88.5% land at 6 m/s instead of 86.4%, and 59.5% at 15 m/s instead of 57.8%. The lesson's words hold both ways.

## landing-optimiser

**Looked at.** Wide: every start before Run (first guess 10, 18 and 30 s); Divert run to the end with stops at 180, 525, 875 and 2,110 iterations; Gentle and Late divert run to the end; Divert with t_f fixed at 17 s; fuel weight 1,000 run to its stop at 6,000. On a phone, and wide in the dark: Divert, and Late divert before, during and after a run. The sweep at both widths: no faults.

**Changed** (`src/widgets/labs/landing-optimiser.tsx`)

1. *A guess that flies into the ground was drawn sliding along under it.* The height was cut off at −20 m, so with Late divert (at once, before Run) half of the orange track ran sideways below the ground with thrust arrows on it. The track now leaves the picture through the ground band, and the scale no longer makes room for the part nobody can see.
2. *Caption:* "for a clean 40% → 100% switch" → "where the throttle goes from 40% to 100%" (asked for in `fig-labs-a-final.md`: the climb takes 3 s of 12.8).
3. *Caption:* "about a thousand times a second" → "hundreds of times a second". I timed 970 a second on this computer when it was idle and 220 when it was busy, and a phone is slower.
4. *Too many figures:* "470.14 m · 23.78 m/s" for a first guess → "470 m · 24 m/s". Below 10 two decimals, as before.
5. *The Run button was stretched to twice its height* beside the taller "Start" row. It keeps its own height now.
6. *The last zero of "1,000" was cut off* under the empty loss plot: the axis runs to 1,100 before the first iteration.

**Recomputed** (the same optimizer outside the browser): Divert 146.4 kg, t_f 15.5 s; first converged at about 2,100 iterations and holding from about 2,300; at 3,000 within 0.25 m, at 3,700 within 1 cm. Late divert 142.6 kg against 143.0. Weight 0: 146.7 kg. Weight 1,000: 143.0 kg, 0.79 m off at 1.75 m/s, never converged. t_f fixed at 17 s: 152.8 kg, so the saving does disappear. All as the lesson says.

**Left.** On a wide page the three plots stand two and one, with an empty quarter: three in a row would each be narrower than the smallest width `Plot` draws (220 px).

## hopper-lab (the model; the picture was done before)

**How it was checked.** I wrote the lesson's equations again as an independent simulator (fourth-order steps of 1 ms, the same controller sampled at 50 Hz with its delay). Over a whole hop in 0, 5 and 8 m/s of wind the figure and mine stay within 3 cm of each other. The LQR gains were checked by integrating the Riccati equation itself instead of the figure's sign function: equal to three decimals at 2,000, 1,800, 1,600 and 1,200 kg. Then I flew every case the lesson describes, and ran the 256 flights in the page.

**Every number of the lesson comes out.** Stage 1 with 0.3 / 0.05: a swing every 4.5 s, each 57% of the one before. No mass model, no integral: 11.7 m at 50 s, 12.0 m at 60 s. The hop fails from a ratio of 3.1 down. Soft gains land in calm air and fail in 15 m/s gusts. The stiff loop lands at 120 ms with the gimbal at its stops for 4 s, and is lost at 140 ms; the reference gains stand 200 ms. Standing error in wind: 1.54 times a_w/K_px (lesson 1.56). Least damping at 1,200 kg: 0.05 and 0.41. Monte-Carlo 88.7%, 98.8% (K_px 0.4), 98.0% (LQR 0.7 m), 97.7% at 140 ms, 92.2% at 160 ms, 35.2% at 200 ms.

**Changed** (`src/widgets/labs/hopper-lab.tsx`, all in the Monte-Carlo panel of stage 5)

1. *An old result passed for a new one.* The lesson asks the reader to keep the design and raise the delay. After that the panel went on saying "Success 98.0%", because it compared only the gains. It now compares everything the batch depends on, and says "Success (older settings)".
2. *"with your current gains" was not true for LQR.* The batch flies the LQR gains solved for 1,800 kg, while the table above it shows those of the present mass, and the difference counts near the edge: at 160 ms 236 of 256 land, with gains that follow the mass 246. The sentence now ends "with your delay and the LQR gains for 1,800 kg" when LQR is chosen.
3. *Flights that came down far away were drawn as if they had missed by 5 m,* as half dots on the edge of the plot. At 200 ms they are 146 of 256, and the farthest is 161 m off. The dots are whole now and a line counts them: "146 flight(s) landed beyond the plot's scale and are drawn at its edge."
4. *Red dots inside the blue "spec" box had no explanation.* They met both plotted limits and broke another (all by tilt). A line says so when there are any: "17 flight(s) failed inside the box, on tilt or sink rate, which the plot doesn't show."

## landing-by-hand

**Looked at.** The first state, and seven flights at each width, flown by a small pilot in the page that holds and lets go of the space bar: never lit, lit late, 40% all the way, stopped 338 m up and let fall, lit early (climbs and runs dry), a long gentle descent, and a landing flown the way the lesson says, with pictures of the fall and the burn on the way. The verdict and its advice were right in each, and nothing covers the curve. The longest flight the tanks allow is 45 s, so the time axis never needs more than the 50 s I saw.

**Changed** (`landing-by-hand.tsx`). The altitude readout printed tenths at 690 m and millimeters in the last ten meters. Now whole meters, one decimal below 100 m, and "0 m" on the ground.

## landing-by-rule

**Looked at.** Both widths: first state, the formula at 100, 70 and 75%, depletion switched on, 1,514 m, both ends of the altitude, 40%, and 2,151 and 2,152 m at 70%. The shortened heading of the phase plot fits on one line of a phone. In the model: every whole meter from 300 to 2,500 at all 13 throttle settings, with and without depletion.

**Changed**

1. The outcome texts give one decimal below 10 m/s ("Hit at 4.3 m/s", not "4", when the goal is under 4). This was in the file already when I reached it; I checked it.
2. *A landing in red.* At 75% with depletion off, **Use formula** empties the tanks 6 cm above the ground and the booster touches down at 1.6 m/s. The figure said "Ran dry, hit at 1.6 m/s". It is a landing by the limit of 4 m/s, and stage 1 calls it one. `_landing-model.ts`, in `flyRule`: old `if (run.outcome !== "dry") run.outcome = run.vTouch <= SOFT_1D ? "soft" : "crash";`, new: the speed is asked first, and "dry" stays for faster touchdowns. It is the only state that changes, and it can't tick the lab step, which needs depletion on.
3. On a phone "44" and "m/s" stood on different lines. They stay together now, here and in stage 3.

**Left.** With depletion on, no whole meter lands at 70, 75 or 85% (at 70%, 2,151 m hits at 4.3 m/s and 2,152 m stops 1 m up and falls at 4.8). The lesson now sends the reader back to 100%, where 1,514 m lands, so I added no finer steps.

## landing-by-guidance

**Looked at.** On a phone: Divert at 8, 15, 17 and 40 s, Late divert at 8, 25, 25.5, 27 and 40 s, Gentle at 8, 13.5 and 40 s. Wide: Divert at 8, 15 and 17 s, Late divert at 25.5 and 40 s, Gentle at 8 and 13.5 s. At both: the plan switched off, and a replay (moving the slider afterward shows the new flight landed). In the model: all 65 times of flight from each start. The lesson's numbers hold: 17 s is the shortest that lands, on 152 kg, and 30 s takes 235 kg.

**Changed** (`landing-by-guidance.tsx`)

1. *A plan through the ground passed for a good one.* From Late divert at 25.5 to 27 s the flight hits 3 to 34 m short, while the readouts said "Time saturated 0%" and gave the plan's propellant as if it could be flown. The plan dips by only 5 mm at 25.5 s, and that is enough. Old `Math.min(...plan.z) < -0.5`, new `< -0.002`; round-off is below a thousandth of a millimeter. Now 25 s lands and 25.5 s reads "goes underground".
2. *"Landed 0.0 m off at 2.0 m/s"*, with the limit "under 2 m/s" printed below it (Gentle, 13.5 s). It is 1.96, and says so: two decimals within 0.05 m/s of the limit, one everywhere else.
3. In the captions of stages 1 and 3 numbers stay with their units at a line end.

## The dark theme

All right, nothing changed. Light stays lighter than dark (flames, the rocket's outline), nothing sits in a white box, and red, green, orange, blue and gray keep their meanings and stay apart.

- landing-dispersion: first state, in flight, closed loop at 6 and 15 m/s, open loop at 6 m/s.
- landing-optimiser: Divert before and after a run, Late divert in flight.
- hopper-lab: stages 1, 2, 3 (in a gust and landed) and 5 with its table and plot.
- landing-by-hand: ready, burning, a late crash, a landing.
- landing-by-rule: first state, stopped high, landed, 40% throttle.
- landing-by-guidance: 8, 15 and 40 s, the replay, a plan underground.
- pid-lab: hover at rest, climbing, settled, in a gust, with noise on a 20 m step; the broom at rest, poked, steady and fallen.

All of these on a wide page. On a phone in the dark I looked at the broom and landing-by-guidance only; the colors are the same at every width.

## For other files

Both optional, neither made by me:

1. `src/widgets/lib/Plot.tsx`, line 215: a tick label of five characters at the right end of the x axis ("1,000") loses 2 to 3 px. Old `r: 14`, new `r: 18`.
2. `src/widgets/lib/widgets.css`, `.w-play`: a main button beside a taller control is stretched to the height of the row. Add `align-items: center;`. I set it by hand in landing-optimiser, the only place where I saw it.

No change is wanted in `content/11-gnc/07-lab-landing.md` or `content/09-control/13-lab-tvc-hopper.md`: every number I recomputed agrees, and the corrections asked for in `fig-labs-a-final.md` are in.

## Checks

- `shots.ts --sweep` after the changes, at 1,280 and 390 px: landing-by-hand, -by-rule, -by-guidance, landing-dispersion and landing-optimiser, no faults. The sweep does not press Run, so hopper-lab's Monte-Carlo panel was checked by eye and with the same probe.
- One new test in `tests/landing-lab.test.ts`, for the landing with empty tanks. No test pinned a value that I changed.
- What each `auto:` step reports is unchanged.

## Not reached

Nothing in the group. pid-lab was looked at in the dark theme only, as asked.
