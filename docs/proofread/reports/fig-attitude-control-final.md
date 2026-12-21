# fig-attitude-control: the figures looked at, state by state

## Where I stopped (21 December 2026, 18:10; paused at the user's request)

**Looked at in full, 11 of 14:** euler-angles, quaternion-rotation, tumbling-box, pitch-plane, momentum-exchange, feedback-loop-delay, splane-pole-explorer, pid-step-explorer, loop-bode-margins, pole-placement-pendulum, lqr-pitch-designer. Each has a section below. Every file I touched is whole: the type check is clean and 138 tests pass.

**Not looked at, 3:** sampled-pitch-loop, kalman-1d-tracker, tvc-loop-designer. I have not edited them or `_ctrlb-tvc.ts`, and I have not compared them with the test rocket or recomputed their verdicts.

**Next, in this order:**
1. `src/widgets/control/sampled-pitch-loop.tsx` with `content/09-control/09-digital-control.md` line 65. Run its sweep at 1280 and `--width 390`, then recompute "stable" at three rates. An earlier report gives values to test, not confirmed by me: unstable below 4.12 Hz (12.37 Hz one sample late); at 20 Hz 13.0° lost, |z| 0.793, 0.22 s. `tests/qa-fig-attitude-control.test.tsx` pins its caption.
2. `src/widgets/control/kalman-1d-tracker.tsx` with `10-estimation-filters.md` line 346. A search found no measurement labeled y in it (line 7 says z_k); check that on the screen. Values to test: final K 0.139, σ 0.75 against RMS 0.66.
3. `src/widgets/control/tvc-loop-designer.tsx` with `12-tvc-control.md` line 177. Values to test: phase margin 46°, the gain may fall 20.0 dB or rise 18.2 dB, crossover 9.0 rad/s, peak gimbal 2.8°. Compare all its defaults with AUTHORING §9. Line 211 writes the delay τ, as its lesson does (line 238), while the earlier lessons write T_d.
4. In these three, look for what went wrong in the others: names printed on curves or on each other near the boundary; a row of readouts or a legend that re-wraps and moves the slider being dragged; a caption that the readouts contradict; numbers from 1,000 up printed with `toFixed`.

**How to see a first state's faults:** `shots.ts` with `--only` does not check the first state. Run the whole lesson without `--only` and read `faults.json`. Still to run that way: digital-control, estimation-filters, tvc-control.

**Helper scripts**, while the scratch folder exists: `<scratch>/fig-attitude-control/lab/heights.ts <lesson> <figure> <width> "Label=raw value; Button" …` prints the card's height in each state (not for log sliders); `lqr.py`, `bode.py`, `pid.py`, `pp.py` and `fl.py` beside it are the independent computations.

Files: the 23 of the group in `src/widgets/attitude/` and `src/widgets/control/`. Figures are in lesson order. A figure with no section is not finished. Changes needed in files that are not mine are at the end.

## euler-angles (08-attitude/01-rotations-3d) — finished

**States looked at.** The first state, wide and on a phone; the sweep of 20 states; pitch ±90°; yaw 180°, roll 180°; both other orders; pitch 90° with yaw 60° and roll 40°; pitch → yaw → roll with yaw 90° and roll 40° (phone); pitch −90° with roll 45° (phone).

**Wrong, and fixed.**
1. *The axes showed through the rocket.* Faces are drawn in the order of the depth of their centers, and the barrel was one face from tail to shoulder, so the parts of the axes inside it showed on its near side. I counted the pixels over 936 attitudes: 36 a picture on average before, 0.7 after; 602 attitudes with more than 6 before, 40 after. The barrel in `_scene3d.tsx` is now six short rings. quaternion-rotation has the same rocket (20 before, 0.9 after, over 840 attitudes).
2. *The rings and the gray axes looked beaded*: they are drawn in short pieces with round ends at 85 to 90% opacity, so every joint was darker. They are now opaque.
3. *At gimbal lock the name "x" sat on the outer ring's pivot.* It now stands beside its arrow, inside the rings.
4. *The banner was false as written*: "GIMBAL LOCK: yaw = roll" with the sliders at yaw 20° and roll 0°. It is the axes that are equal. New, on two lines: "GIMBAL LOCK" / "yaw axis = roll axis".
5. *"D" ran 11 px past the frame* in the first state, and 38 when the reader turns the scene to a level view. The scene is 8% smaller and a little higher, and the gray axes end nearer the ring, so that no letter leaves the frame at any view up to 50° of elevation. The same change in quaternion-rotation, where "n" ran 6 px past the top with n pointing up.

**Recomputed.** The rotation matrix at yaw 20°, pitch 15° in all three orders, at pitch −90° with yaw 20° and roll 45°, and at yaw 180°: as shown. The angle between first and last axes 75.0°, 70.0° and 75.0°: as shown. At lock the attitude depends only on the difference of yaw and roll, as the lesson says.

**Senses.** N × E = D as drawn; positive yaw turns the nose from N to E, positive pitch raises it, positive roll takes the right side down. These are the right-hand turns about z, y and x, and the lesson's.

**Left.** The letters N and E can fall on a ring at some view angles, and "z" on the rocket when its arrow is behind it. Moving names out of the way of everything needs a layout pass at every angle; each letter stays readable.

## quaternion-rotation (02-quaternions) — finished

**States looked at.** The first state and 480°, wide and on a phone; the sweep of 6 states; tilt 90°; quarter turns about x, y and z.

**Wrong, and fixed.**
1. *The names "z" and "n" were printed on each other* whenever n lies along a reference axis, and the two arrows fought for the same line. There the n arrow is now in front and its name stands beside it.
2. *A quaternion component of 0.000 showed a colored dot*, and every bar stuck out past zero to the wrong side, because the bars had round ends. They are square now.
3. *The readout of n was orange*, the nose's color, while the n arrow is blue. It is plain now.
4. The axes showing through the rocket, as above.

**Recomputed.** 120° about (1, 1, 1)/√3 gives q = (0.500, 0.502, 0.502, 0.497) at the slider's nearest angles and carries the nose onto y, as shown. "−q", "second lap" and "two full turns" are right at 0, 360, 480 and 720°.

**Senses.** Quarter turns about x, y and z take z to −y, the nose up, and the nose from x to y: the right-hand rule each time.

## tumbling-box (05-eulers-equations) — finished

**States looked at.** The sweep of 10 states; nine frames of the flight about axis 2, twice; axis 1 and axis 2 in flight on a phone.

**Wrong, and fixed.**
1. *The numbers 1, 2 and 3 were always drawn on top*, so "3" stood on the orange face of axis 1 while axis 3 and its arrow were behind the box. A number now goes behind the box with its arrow.
2. *L and ω were drawn from the center of the box, through its front face.* They now start where they leave the box.
3. *"L" and "1" read as "L1"* with the spin about axis 1, and "L" left the frame by 9 to 11 px at the largest nudge and in flight. The number of the spin axis now stands beside its arrow on the side away from L, ω's name changes sides with ω, and the scene is 9 px lower.
4. *L, ω and the spin axis broke each other up* where they coincide. The shorter arrow is now in front.
5. The caption said "Press play"; the button says "Throw". New: "Press Throw for each axis in turn."

**Recomputed**, with a separate integration of Euler's equations (the box's half-sizes 1, 0.6 and 0.18 give I = 0.131, 0.344, 0.453): the wobble is 0.664 Ω about axis 1 and 0.884 Ω about axis 3 (shown 0.66 and 0.88), the growth rate 0.63 Ω about axis 2. First flips at 2.32, 1.73 and 1.15 s for nudges of 0.1, 1 and 10°, and 6, 8 and 13 flips in 24 s, the figure's own numbers. **L** drifts by less than one part in 10⁸, so "100.00 %" is honest.

**Left.** ω is the blue of axis 3 and its curve. The names tell them apart, and the palette has no free color that is not already used beside it.

## pitch-plane (06-rocket-6dof) — finished

**States looked at.** The sweep of 8 states; the balance the caption asks for (gimbal −0.30°); tilt 10°, CP 3 m ahead with the same gimbal (phone); tilt −3°, gimbal 5°, CP 1 m behind, 90 m/s; CP on the CG with no tilt.

**Wrong, and fixed.**
1. *"CP" and "CG" were cut by the outline of the body* in every state, and "CP" by the moment arc at high speed. Both names now stand inside the body, on the far sides of their marks, so they do not meet when the CP passes the CG.
2. *The zero line of the bars ran through their names*, and θ̈ in "net I·θ̈" was printed with its dots beside the letter (the font has no such letter). The names now start to the right of the line, with proper subscripts: "control: F·l_cg·δ", "aero: N_α·l_cp·α", "net: the sum".
3. *The name of the normal force fell on a wind arrow* with the CP 3 m ahead. The wind arrows stand farther out.
4. *"velocity ↑ along the dashed line"*: that line was almost invisible, and the dashed line one sees is the orange line of thrust. The line is darker and the label says "gray dashed line". "F" moves to the side of its arrow away from it.

**Recomputed.** At 50 m/s: q = 1,531 Pa, N_α = 3,464 N/rad, μ_α = 0.770 s⁻², doubling in 0.79 s; at 4° the air gives 484 N·m and the balancing gimbal is −0.31° (the slider's −0.30° leaves 12 N·m). At tilt 10°, CP 3 m ahead, gimbal −0.30°: 1,814 − 471 = 1,342 N·m, 8.5 °/s², μ_α = 1.155 s⁻², 0.65 s, and 45° passed at 2.27 s. With the CP 1 m behind at 90 m/s: μ_α = −1.247 s⁻², period 5.6 s. All as shown.

**The test rocket.** Thrust 30 kN, arm 3.0 m, 9,000 kg·m², μ_c = 10 s⁻², gimbal ±8°, body 8 m by 1.2 m: as AUTHORING §9 has it.

**Senses.** θ, α and δ positive turn the nose to the right, the nozzle swinging right and the line of thrust passing left of the CG: the same as in the lesson's own drawing just above.

## momentum-exchange (07-attitude-actuators) — finished

**States looked at.** Everything the caption and the lesson ask for, wide and on a phone: at rest, the 30° slew while it coasts and when it ends, one push, three, four and the drift, the thrusters firing, the way back; four pushes the other way; the sweep of 5 states.

**Wrong, and fixed.**
1. *The figure took itself back from the reader.* 3.6 s after the last touch its idle tour started again and set the target to 0°, in the middle of the slew the lesson asks for ("Command 30° …, 67 s in all"), which takes 6.7 s on the screen. I set 45° and left it alone: at 3.7 s the target went to 0° by itself, then to 30°. The tour now ends for good at the first touch.
2. *The push buttons were the wrong way around.* "Push ↺" (its tip and the spoken text say counterclockwise) turned the body clockwise, seen from above as it is drawn. The two signs are exchanged. A positive angle is clockwise in the drawing; the comment in the model said the opposite.
3. *The slew clock was wrong after anything but a command from rest*: "20 of 7.6 s" and rising after a push, "0.0 s" after a drift, 65 s for a slider dragged to 30°. The time is now found by running a copy of the rig forward, and a dragged slider counts as one slew: 67.3 s for 30°, 18.2 s to take up a push, 421 s for −30° with three pushes stored. A fourth push still says "none: wheel full".
4. *The page below jumped.* The row of readouts re-wrapped as its numbers grew, so the figure was 881 or 930 px tall (889, 938 or 987 on a phone) and changed twice in every slew of the tour, moving the text the reader was on. Each readout now keeps the room of its longest value: 930 px and 987 px, always.

**Recomputed.** 30°: 64.7 s by torque alone, 25 + 16.9 + 25 = 66.9 s with the wheel's limit, 67.3 s in the figure. A push of 0.15 N·m·s: 1,800 rpm, 30%, and 0.8° off target. A drift of 0.1 N·m·s: 0.143 °/s. A full wheel costs 0.5/(0.5 × 70 × 9.81) = 1.457 g. h_w + Iω stays at its value through every slew. All as the figure, the caption and the lesson say.

**Test added** in `tests/qa-fig-attitude-control.test.tsx`: the clock after a dragged slider, a push, a drift and a dump.

## feedback-loop-delay (09-control/01-feedback) — finished

**States looked at.** The sweep of 5 states, wide and on a phone; six more around the limit: delay 1.00 with gain 2.20 and 2.35, delay 0.20 with 4.2, 0.10 with 7.9, 0.06 with 30, 0.30 with 20.

**Changed.** The product was written $K_pK$; the lesson writes $KK_p$ everywhere. The figure now does too (the label of the slider and of "Speed-up").

**Verdicts recomputed** with a separate integration of τẏ + y = K(1 − y(t − T_d)) + d and the rightmost root of s + 1 + K e^(−sT_d):

| Delay | Limit, mine | Limit, figure | Just under (0.98 of it) | Just over (1.02) |
|---|---|---|---|---|
| 1.00 | 2.262 | 2.26 | root −0.015 ± 2.02j: decays | +0.015 ± 2.03j: grows |
| 0.20 | 8.502 | 8.50 | −0.073 ± 8.40j: decays | +0.071 ± 8.48j: grows |
| 0.06 | 26.82 | 26.82 | | gain 30: grows, as shown |

"Ringing" starts at half the limit, where the overshoot is 33 to 50 % and at least one more swing is visible. End values: 0.740 (gain 4), 0.958 (gain 30), −0.083 (gain 0.2), 0.800 without the disturbance: as shown.

**Left.** A ringing curve crosses the small words "setpoint" and "disturbance arrives" for a moment. That is the shared `Plot`.

## splane-pole-explorer (09-control/03-stability-poles) — finished

**States looked at.** The sweep of 9 states, wide and on a phone; the pair at −0.1 ± 0.35j, 0 ± 1.5j, 1.4 (double), −3.4 ± 3.4j, −0.5 ± 1j, 0.05 ± 2j and 1 ± 2j (phone).

**Wrong, and fixed** (in `_ctrla-splane.tsx`, the drawing this figure shares with pole-placement-pendulum).
1. *Every ζ label was struck through by its own ray*, "ζ=0.2" ran into the imaginary axis, and "stable" lay on a ray and against "ζ=0.6". Each label now sits on its ray, which breaks behind it. "stable" and "unstable" stand at the bottom, "stable" halfway between two rays, and "Im s" stands at the top end of its axis instead of the bottom.
2. *A pole on the real axis covered "Re s"* and the numbers of the arcs. Both stand a few pixels farther from the axis.
3. *The sliders jumped by 49 px* in the middle of the move the caption asks for, "cross the imaginary axis": the row of readouts re-wrapped at σ = 0. The two readouts that change their words keep a fixed width. The card is now equally tall in every state at 1280, 1024, 900, 768, 600, 390 and 360 px.

**Recomputed.** −1 ± 2j: ω_n 2.236, ζ 0.447, overshoot e^(−π/2) = 20.8%. −0.1 ± 0.35j: 0.364, 0.275, 40.7%. Close to the axis, 0.05 ± 2j: ζ −0.025, doubles in 13.86 s. −3.4 ± 3.4j: 4.81, 0.707, 4.3%. As shown. Along a ray (−1 ± 2j to −0.5 ± 1j) the overshoot stays at 21 % and the time doubles, as the caption says. Both step and impulse formulas and their envelopes are the textbook ones.

## pole-placement-pendulum (09-control/07-state-feedback) — finished

**States looked at.** The sweep of 8 states, wide and on a phone; tilt 20 and 20.5°; μ_α = 9 with 8.5°; μ_α = 0; poles at +2 (double); μ_α = 9 with the poles at −4.

**Wrong, and fixed.**
1. *A wrong verdict at the point of no return.* At exactly 20.0° (the value the figure prints, one the slider can hit) the tilt stays at 20° forever and the figure said "recovers, gimbal pinned at first". The same at μ_α = 5 with 16° and 8 with 10°. New: "stuck at the point of no return".
2. The ray labels, "stable" and "Im s", as in the figure above.
3. *At the largest μ_α the open-loop × covered "Re s"* and its label "+3.00" left the shaded half; at μ_α = 0 the words "double pole" were crossed by the imaginary axis. The drawing is 0.2 s⁻¹ wider on the right and "double pole" stands beside the axis.
4. *"μc·δmax/μα" was printed without subscripts.* It is set as mathematics now. For μ_α = 0 the line says "none, since μ_α = 0"; its old text took a second line and moved the sliders.
5. The caption calls the open-loop marks faint, but they were as strong as the others (opacity 0.85, now 0.55). It also said that one of them is in the unstable half, which is not so at μ_α = 0. New: "…; unless μ_α is zero, one of them is in the unstable half."

**Verdicts recomputed** with a separate integration, 20 settings. With the lesson's design (K_θ 1.303, K_ω 0.42 s, peak 5.2°): 19.5° recovers after 1.76 s on the stop, 20.0° never moves, 20.5° falls at 2.54 s. At μ_α = 9: 8.5° recovers, 9.0° falls; the figure's limit is 8.9°.

**The test rocket.** μ_c = 10 s⁻² and ±8°, as AUTHORING §9; μ_α = 4 s⁻² and the poles −2.1 ± 2.15j are the lesson's example (−2.1 ± 2.14j on a slider that moves in steps of 0.05).

## pid-step-explorer (09-control/04-pid-control) — finished

**States looked at.** The sweep of 22 states, wide and on a phone; the lesson's K_p 0.9, K_d 0.42 with and without the limit; K_i = 1 and 3 with and without anti-windup; the slow actuator with K_d 0.24 and 0.21; the heater with K_i = 20.

**Wrong, and fixed.**
1. *The curve ran through the word "limit"* (heater, integral on), because the name stood under its line. The axis reaches a little higher now (1.4 instead of 1.3 times the limit), so the name stands above the line, where the output never goes.
2. *With the slow actuator the blue curve was called "actuator output u"*, while its axis says "gimbal command". It is the command: the output lags it by 0.15 s. The legend now says "command u" for that plant.
3. "half-way" in the title is "halfway", as everywhere else in the book.

**Verdicts recomputed** with a separate integration:

| Setting | Mine | Figure |
|---|---|---|
| 0.9 / 0 / 0.42, limit | 4.5%, 2.07 s, −0.556° | 4%, 2.1 s, −0.56° |
| the same, no limit | 4.6%, 1.99 s | 5%, 2.0 s (the lesson: about 5%, 1.9 s) |
| 0.9 / 1 / 0.42 | 52%, 3.98 s, 0 | 52%, 4.0 s, 0.00° |
| the same, anti-windup | 33%, 3.9 s | 33%, 3.9 s |
| 0.9 / 3 / 0.42, limit | runs away (stable without the limit: K_i < 3.78) | runaway |
| the same, anti-windup | 69%, never within 2% | 69%, never |
| slow actuator, K_d 0.24 and 0.21 (boundary 1.5 × 0.15 = 0.225) | dies away; grows | the same |
| heater 3 / 20 / 0 | 46%, 2.52 s | 46%, 2.5 s |

**The test rocket.** θ̈ = 10 δ and ±8°, as AUTHORING §9. "A slow actuator" is 0.15 s, ten times the test rocket's own, and is named as such.

**Left.** In the first state the pitch swings for ever, so it crosses the small word "setpoint". That is the shared `Plot`.

## loop-bode-margins (09-control/06-frequency-domain) — finished

**States looked at.** The sweep of 5 states, wide and on a phone; delay 245, 250, 300 and 400 ms; no delay with gain 0.1 and 1; gain 4, 6 and 10 with 60 ms; gain 0.3 with 150 ms; gain 0.1 with 400 ms.

**Wrong, and fixed.**
1. *The names landed on each other and on the curves*, worst at the place the lesson sends the reader to ("Raise the delay toward 250 ms"): there "gain margin −0.3 dB", "ωc" and "0 dB" were printed on one spot. With no delay the phase curve ran through "phase margin 65°". Each margin's name now stands at the top of its plot, on the vertical line it is read at, where neither curve ever comes; the dashed line breaks behind it. "ω_c" has its subscript and stands where the curve cannot reach it.
2. *The card grew by 18 px when the loop became unstable*, and the slider being dragged moved with it, because "this loop (unstable)" took a second line in the legend. The entry is now "unstable", and the card is equally tall in every state at 1280, 900, 600 and 390 px.

**Verdicts recomputed** (crossover in closed form, ω₁₈₀ by bisection, and the closed loop's rightmost root as an independent test of stability):

| Gain, delay | ω_c | Phase margin | Gain margin | Rightmost root | Figure |
|---|---|---|---|---|---|
| 1, 60 ms | 4.63 | 49.2° | 15.4 dB | −2.45: dies away | the same |
| 1, 245 ms | 4.63 | 0.2° | 0.0 dB | −0.009 ± 4.63j: dies away | the same, "1 ms" to spare |
| 1, 250 ms | 4.63 | −1.1° | −0.3 dB | +0.054 ± 4.59j: grows | the same, unstable |
| 6, 60 ms | 25.3 | −1.8° | −0.2 dB | +0.26: grows | 25.16, −1.4°, −0.1 dB (the slider stands at 5.97) |
| 0.1, 400 ms | 1.00 | 2.1° | 7.3 dB | −0.020 ± 1.00j: dies away | the same |

**The test rocket.** The loop is the course's PD design (μ_c K_p = 9 s⁻², μ_c K_d = 4.2 s⁻¹). The 60 ms of delay is the lesson's own example, not the vehicle's 15 ms, and the lesson says so: "The figure starts with 60 ms of delay".

## lqr-pitch-designer (09-control/08-lqr) — finished

**States looked at.** The sweep of 7 states, wide and on a phone; θ_max 20° alone, with δ_max 1°, and with ω_max 5 and δ_max 30; ω_max 5; θ_max 0.3 with the other two at their largest; δ_max 3°.

**Wrong, and fixed.**
1. *The caption said the opposite of the readout.* "Shrink θ_max and the regulator buys a stiffer response with more gimbal; shrink δ_max and it gets thrifty". Done in the figure, θ_max from 20 to 2 to 0.3° takes the peak gimbal from 3.5 to 2.6 to 2.6°, and δ_max from 30 to 8 to 1° takes it from 2.5 to 2.6 to 3.4°. In the end the gimbal has to balance 0.4 × (5° + the lean), so the regulator that lets the rocket lean uses more. New: "Shrink θ_max and the gains rise: each degree of error moves the gimbal further, and the rocket leans less in the gust. Shrink δ_max and they fall: the regulator is reluctant to gimbal and lets the rocket lean. (The peak gimbal then usually goes up, not down, because the air pushes harder on a rocket that leans further.)" "Usually", because with θ_max at 0.3° the rocket hardly leans and the peak stays between 2.6 and 2.7° (36 settings computed).
2. *The damping was always 1.00 for two real poles*, because it was worked out from one of them. It is now (p + q)/(2√(pq)): 1.08 for −1.6 and −3.5, 1.48 for −2.5 and −16.6. With one real pole and a pair it is the pair's, 0.87.
3. *"closed-loop poles" showed two of three.* The legend now says where the third is: "(the third, the actuator's, is off to the left at −63)", or, when a wide pole plot shows it, "(all three are in view, the actuator's among them)", which is as long, so the card keeps its height on a phone.
4. "±√μα" in the legend had no subscript and is dropped (the caption gives it); θ_max, ω_max and δ_max have an upright "max", as in the lesson.

**Recomputed** with a separate solver (Kleinman's iteration) and integration, 16 settings. 2°, 30°/s, 8°: K = [4.482, 1.045, 0.154], −4.88 ± 4.05j and −62.8, ζ 0.77, peak lean 0.59°, peak gimbal 2.61°. 20° with 1°: −1.90 and −2.12, lean 5.13°, gimbal 4.09°. 0.3° with 300 and 30: K_θ 100.7, −20.8 ± 23.3j, ζ 0.67. As shown, and the loop is stable in all 16.

**The test rocket.** μ_c = 10 s⁻², ±8°, 10 Hz actuator (16 ms): as AUTHORING §9. μ_α = 4 s⁻² is the lesson's.

## The comma and the percent sign (asked for during the work)

Applied to the 11 finished figures. The slew time of momentum-exchange could pass 1,000 s: it now prints "48 of 2,543.9 s". Its elapsed time stopped at 999, and the longest slews (up to 5,029 s, a full turn against three pushes) read "none: wheel full"; both are right now. tumbling-box prints "100.00%" without a space. No other number in the 11 can pass 1,000 outside `formatNumber`. The three figures not reached are not checked for this.

## Changes needed in files that are not mine

1. `src/widgets/propulsion/gimbal-mount.tsx`, line 20 (`TOUR_BACK = 3600`) and `takeOver`, lines 192 to 201. It has the same idle tour that took momentum-exchange back from the reader 3.6 s after a touch. I read the code only and did not test it. Suggested: end the tour for good at the first touch.
2. `docs/proofread/tools/shots.ts`, near line 363 (`if (!only) … PROBE`): with `--only`, the first state is not checked for faults. Suggested: check it always.
3. `content/09-control/08-lqr.md`, the answer after the LQR figure (optional). Old: "The rocket leans much further in the gust, because the controller is reluctant to gimbal." New: "The rocket leans much further in the gust, because the controller is reluctant to gimbal. In the end it even needs more gimbal, about 4° instead of 2.6°, because the air pushes harder on a rocket that leans further."
4. `content/08-attitude/figures/rocket-6dof-pitch-plane.svg` (optional): the "l" of the label "l_cg sin δ" touches a thin dimension line.

## Checks

`bun run typecheck` clean. `tests/widgets`, `tests/momentum-exchange`, `tests/qa-fig-attitude-control`, `tests/qa-widgets-a` and `tests/qa-widgets-b`: 138 pass, 0 fail. Sweeps of `shots.ts` at 1280 and 390 px: 0 faults on each of the 11 figures. One test was added, for the slew clock; no test value was changed.

