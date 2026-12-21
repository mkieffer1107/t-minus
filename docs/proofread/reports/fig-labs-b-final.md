# fig-labs-b: looking at the lab simulators

## Where I stopped

Paused on 21 December 2026 at 18:12, because work stops at 18:20.

**Looked at in full** (every state, wide and at 390 px, with the lab's steps played): pid-lab, hopper-lab, landing-by-hand, landing-by-rule, landing-by-guidance. After the last pictures of landing-by-rule I shortened one heading (to "Phase plot: altitude vs downward speed (dot: ignition)", so that it fits one line on a phone); that line I have not looked at again.

**Not looked at:** landing-optimiser, landing-dispersion, orbit-sandbox (its three missions), orbit-mission-planner, gps-flatland, gps-solver, ascent-lab. gps-flatland and ascent-lab are unchanged; the other five have only changes of wording and number format ("Changes in several files at once", near the end). For landing-optimiser and landing-dispersion I have read the code but played nothing.

**Next:** landing-optimiser, `src/widgets/labs/landing-optimiser.tsx`, the first state, line 187 on (`return ( <Figure title="Stage 4…`). Press Run from the Divert start and compare with the lesson (`content/11-gnc/07-lab-landing.md`, steps "Watch the optimizer land it" and "Beat the guidance law"): about 2,000 iterations, 146 kg, 15.5 s, low phase near 60%, tilt pinned at 30°. Then Gentle, Late divert, t_f fixed at 17 s, fuel weight 0 and 1,000. From reading only, to check by eye: the ground is a 24-unit band and the path is cut at 20 m below ground (`const Z =`), so a first guess that dives may leave the drawing, as in stage 3; the tilt axis is ±60.

**Also open for the whole group:** the sweep of `docs/proofread/tools/shots.ts` that the coordinator asked for (it now reports labels cut off at the frame) has been run, wide and `--width 390`, on pid-lab (59 states) and hopper-lab (685 states): no faults. It has not been run on the other ten figures, the three finished landing stages included. The command, from the repository root: `bun docs/proofread/tools/shots.ts --base http://localhost:5190/ --out <folder> --only <figure> --sweep [--width 390] <lesson-id>`. No figure has been looked at in the dark theme.

**Checks at the stop** (21 December, 18:09): `bun run typecheck` clean. The nine test files that name my figures: 194 pass, 1 fail. The failure was in a figure that is not mine (`suicide-burn-lander`, "the caption's F_min/W is the Falcon 9's", in tests/qa-fig-orbits-gnc.test.tsx); run again by itself a minute later, that test passed. I did not find out why it failed the first time.

A tip that cost me time: the review page reloads whenever anyone saves a shared file, so a scenario that dies half way usually needs only to be run again.

Brief 8. The five figures below were played on the review server in a headless Chrome, step by step as its lesson tells the reader to, at 1,280 px and at 390 px, and its numbers were compared with the lesson and with the figure's own model run from a script.

## pid-lab (lesson lab-pid-tuning, three times: hover, broom, hover)

**States looked at.** All eight lab steps in order: P only at K_p 0.5 and 2 on the 2 m step, then with engine lag; the 5 m specification; feed-forward off and the integral; the 20 m windup step; the same with anti-windup; noise, filter, half K_d; the broom with every change the step asks for; pole placement. Then every slider at both ends, a gust at the top of a climb, a fall, Reset from every state, and the phone.

**Wrong, and fixed** (`pid-lab.tsx`)
1. At the top of the windup step, which is the thing step 4 tells the reader to watch, the rocket's nose was drawn over the figure's title bar (the scale left 15 units above the highest altitude for a rocket 56 units tall). Scale `(ground - 15)` → `(ground - 60)`; the gust arrow is held inside the drawing the same way.
2. The labels "max" and "min 40 %" sat inside the band the throttle trace moves in. In the noise step the trace fills that band and both were unreadable. "max" now stands above its line (axis 0–110 → 0–125) and "min 40 %" below its line.
3. The altitude mark "0" was struck through by the ground line; it is now under it. The marks stopped at 50 m although climbs reach 60 to 80 m; they now go to the top of the scale.
4. Broom: two marks of the ground scale were drawn past the end of the ground, beside the plot. Clipped.
5. Broom: the hand's acceleration was a blue bar with no head and no explanation, and it stayed on after the broom had fallen. It is now an arrow, it goes when the broom falls, and the caption says "(limited to ±2 g), drawn as a blue arrow".
6. "≤" was separated from its number at a line end, and on a phone a line of the caption began with a comma. Kept together.

**Numbers that agree** (figure = lesson): sag 5.1 m at K_p 2; period 8.9 s and 4.4 s; overshoot 57.7 % without and 22 % with anti-windup; 1.86 s at full throttle; pole placement 2.6 % and 4.7 s (2 m step: 2.6 %, 4.2 s); broom falls at K_i = 25; K_p 9 and K_d 0 fall. The four `auto:` steps tick as their text says. (Step 5 already ticks on the way *down* with anti-windup on, because that is also a 20 m step that pins the throttle for more than a second. The text says "a 20 m step", so nothing is wrong; left.)


## hopper-lab ("Fly the test rocket", lesson lab-tvc-hopper, stages 1 to 5)

**States looked at.** All seven lab steps played as written. Stage 1: first state, 3, 18 and 30 s on the starting gains, a kick, the tuned gains, K_pθ 6 with K_dθ 0, both gains 0, wind ±12. Stage 2: first state, the top of the climb, 20 s, the minute without a mass model and with K_iz = 0, the integral put back, K_dz = 0. Stage 3: first state, paused half way, landed, K_px 0 / 1.2, gusts of 20 m/s, soft and stiff attitude gains, 140 ms of delay. Stage 4: cascade, LQR at its defaults, at 0.7 m and at both ends of its three sliders. Stage 5: 256 flights with seven designs. First states and the main flights again on a phone. Every slider's ends were also flown without a browser, with the figure's own model.

**What was wrong, and the change** (all in `src/widgets/labs/hopper-lab.tsx`)

1. *The rocket left its picture.* The frame ended 18.8 m up and the nose is 8 m above z, so every climb pushed the nose out at the top (z reaches 11.3 m), the minute-long creep that step 2 asks the reader to watch (z = 12 m) put it on the figure's title bar, and with K_dz = 0 the rocket covered the title. The scale is now 12.5 px per meter instead of 15, which holds z up to 13.5 m; above that the window rises with the rocket. Everything outside the frame is cut off.
2. *The altitude lines were at the wrong height.* "z = 5 m" was drawn 8 m above the ground by the picture's own scale, because the lines were placed for the center of mass while z is zero on the pad. They are now at their true heights, and the feet stand on "z = 10 m" in the hover.
3. *The engine bell was drawn under the ground* whenever the rocket stood on the pad (the first state of stages 2 to 5). The legs are now half a meter longer.
4. *Labels on top of things.* The line of status ("Press Fly", "Landed on the pad. …") was struck through by the 15 m line; "PAD" was hidden behind the rocket once it had landed, and on a phone the pad stuck out of the frame in the first state; "pad" in the position plot was crossed by the curve. Status and wind now have rows of their own above the rocket, PAD stands beside the pad, and the plot names the pad in its key.
5. *The plot's "pad" label stood where no pad was.* While x was far from 20 m the line lay above the plot, but its label was still drawn inside it, at about 8 m. The plot now always includes the pad (stages 3 to 5) or the 10 m line (stages 1 and 2). The empty plots used to open on a scale of 0 to 1.
6. *The gain table was cut off on the right*, in the middle of the poles ("−0.47 ± 0.3"), in the first state of stages 4 and 5. "Hand-tuned cascade" is now "Hand-tuned" there and the columns are closer: 540 px in a space of 598.
7. *"spec" lay under the dots* of the Monte-Carlo plot. It now stands on top of its box.
8. *Readouts.* μ_c still showed 5.70 s⁻² after touchdown, with the plume already gone (now "engine off"). At K_px = 0 the ratio read "— ×" in green and ζ read 0.00 (now a plain "—"; ζ also at K_pθ = 0).
9. The gray dashed lines of the plots had no name anywhere: one sentence in the caption gives the gimbal's ±8° limits and the lowest throttle, 40 %. Numbers no longer part from their units at a line end ("for 10 / s").

**Numbers recomputed.** At the start ω_n = √(6.54 × 0.3) = 1.40 and ζ = 0.12; the peaks on the plot are 4.6 s apart; μ_c 5.70 at 1,745 kg = 1,745 × 9.807 × 3/9,000. Without a mass model 10 m + 9.807 × (1 − 1,570/2,000) = 12.1 m against 12.06 shown. LQR at 2,000 kg [0.026, 0.092, 1.344, 0.795] as the lesson says. Monte-Carlo 88.7 % on the reference gains, 98.8 % at K_px 0.4, 98.0 % with LQR at 0.7 m, then 97.7 % at 140 ms, 92.2 % at 160 ms, 35.2 % at 200 ms: every figure in the lesson's last paragraph. The stiff loop is lost from 140 ms, the default gains survive 200 ms. Steps 1, 2, 3, 4 and 7 tick when their text says so.

**The three limits the task asked about** are all in the lesson now: the 15° tilt limit beside the landing lab's 30°, the 20 ms delay at 50 Hz, and the row "Initial tilt and pitch rate, σ = 4° and σ = 3°/s". The defaults are AUTHORING §9's numbers. Nothing to add.


## landing-by-hand (lesson lab-landing, stage 1)

**States looked at.** Before the drop; falling; burning high up and just above the pad; all outcomes (never lit, too late, too early, engine off, ran dry, soft landing), at 100, 60 and 40%, at 1× and ½×, wide and on a phone, with the pointer, with the keys and with real key events.

**Wrong, and fixed** (`landing-by-hand.tsx`)
1. **The space bar threw the verdict away.** A reader still braking at touchdown is holding the space bar. The button with the focus had just become "Try again", so letting go pressed it: the explanation vanished and a new fall began. A press that began in flight is now kept from the page until it is let go. Tested with real key events before and after. The space bar is also left alone while the reader types in a text field elsewhere on the page.
2. The message at the end covered the middle of the altitude curve it explains, and cut numbers of the scale in half. It now stands beside the booster, and under the drawing on a phone.
3. The hint after "Too late" used the throttle at touchdown. A reader who braked at 100% and feathered at 60%, as the lesson says to, was told "At 60% the engine cannot stop the booster in time". It now uses the highest throttle burned, and someone who lit early enough reads "First lit at 1,697 m, soon enough at 100%. Keep braking until the speed is nearly gone, then use short bursts."
4. The flame was drawn into the ground at touchdown; the ground now hides it. Numbers no longer part from their units at a line end.

**Numbers that agree:** start 2,500 m, 200 m/s, 4.4 t; T/W 2.87 at full throttle and 1.15 at 40%; "about 1,500 m" (corrected ignition 1,514 m); 298 m/s if never lit. The step can be done: it ticked on a landing at 1.3 m/s with 3.96 t used. In the model, a pilot who brakes in bursts lands from anywhere between about 1,690 and 1,870 m.

## landing-by-rule (stage 2)

**States looked at.** The lesson's two steps in order, then ignition at 300 and 2,500 m and throttle at 40, 65, 70 and 100%, with depletion on and off, wide and on a phone.

**Wrong, and fixed** (`landing-by-rule.tsx`)
1. The phase plot ended at 280 m/s, but the booster reaches 298, so a late ignition lay outside it, point and all. Axis 0–280 → 0–300.
2. After "Use formula" the slider printed 1,580 m beside a formula of 1,581 m (2,260 beside 2,258 at 70%). It now prints whole meters.
3. The velocity plot rescaled itself so far that a crash at 177 m/s ended at the top of the plot. Its axis is now fixed, −300 to 20 m/s, with the zero line always in view.
4. The labels "light" and "ignition" were printed on top of the curves. The first is now in the heading ("dot: ignition"); the second moves to the foot of its line when the engine lights early.
5. Caption: "In the phase plot the burn should ride the dashed constant-deceleration parabola down to the origin" closed the instructions for depletion *on*, where it is false (the landing that works starts below the parabola). The sentence now belongs to the constant-mass flight.

**Numbers that agree:** 1,581 m and 0.0 m/s; 70% runs dry; 100 m up and 44 m/s with depletion; 1,514 m lands at 2.9 m/s, 67 m lower; 3.68 t against 4.01 t. The step ticks.

## landing-by-guidance (stage 3)

**States looked at** before the corrections: t_go 8, 15, 16.5, 17, 30 and 40 s from Divert, 8 to 40 s from Late divert, 8, 15 and 40 s from Gentle, the plan switched off, a replay, wide and on a phone.

**Wrong, and fixed** (`landing-by-guidance.tsx`)
1. A short t_go throws the rocket up to 560 m past the pad, and the crash site was drawn outside the figure. The scale now fits both sides of the pad.
2. The free fall after t_go has run out was red, "a limit clips the command", although the engine is off. It is gray, and the caption says so.
3. Demands beyond the axes ran along the top edge (throttle) or vanished (tilt over 60°). The axes now make room, and the heading says "demand cut off at 200" (or 90) when it is. The two headings are now one line each, so the plots line up.
4. "Hit 0 m off at 2.7 m/s" → one decimal under 10 m. The label "pad" no longer touches the crash mark. After a replay, moving a slider left the rocket hanging part way along the new path; the playback now resets.

**Numbers that agree:** 15 s hits hard (17.1 m/s); 17 s is the shortest that lands, on 152 kg; 30 s takes 235 kg; Late divert lands from 14.5 to 25 s and its plan is underground from 27.5 s. The step ticks at 17 s, not before.

**Looked at again after the corrections:** 15, 17, 9 and 12 s from Divert, 28 and 40 s from Late divert, 8 s from Gentle, and a replay; the probe found nothing at either width, and I looked at the pictures of 15, 9 and 40 s and the replay (wide) and 9 s (phone).

## Changes in several files at once

- The coordinator's rule on thousands: `orbit-sandbox.tsx`, the time warp in two places ("3000×" → "3,000×"); `orbit-mission-planner.tsx`, the day counter ("day 1200" → "day 1,200"). Every other number of my figures that can pass 1,000 already goes through `formatNumber`.
- "40 %" → "40%" in pid-lab, hopper-lab and the landing figures, as the lessons and the shared read-outs now print it.
- `gps-solver.tsx`, the coordinator's two wording changes: "some low all around, one high" and "with four satellites that's three drags at most".

## Changes for files that are not mine

1. `src/widgets/lib/Plot.tsx`: a reference line that lies outside the axis still prints its label inside the plot. In the `l.y` branch, old: `if (!Number.isFinite(Y)) return null;` new: `if (!Number.isFinite(Y) || Y < m.t - 1 || Y > m.t + ph + 1) return null;`. In the `l.x` branch, old: `if (!Number.isFinite(X)) return null;` new: `if (!Number.isFinite(X) || X < m.l - 1 || X > m.l + pw + 1) return null;`.
2. `content/09-control/05-lab-pid-tuning.md` (optional): "so a real minute of hovering would cost it a quarter of its mass" → "about a fifth of its mass" (1 − e^(−60/250) = 21%).
