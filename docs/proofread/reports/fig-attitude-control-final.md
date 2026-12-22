# fig-attitude-control: the figures looked at, state by state

**This group is finished (21 December 2026): all 14 figures, wide and on a phone, in the light theme and in the dark one.**

Files: the 23 of the group in `src/widgets/attitude/` and `src/widgets/control/`. Figures are in lesson order. The dark theme has a section of its own after them. Changes needed in files that are not mine are at the end.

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
6. *In flight about axis 1 the name "ω" covered the number "1"* in half of all frames, and in 84% of them with a nudge of 3°: both stood on the same side of their arrows at the same height. (Found on the second look.) The "1" now sits lower beside its arrow. Counted over the whole 24 s, at four nudges and three views: none left up to 3°, at most 2% at 10°.

**Recomputed**, with a separate integration of Euler's equations (the box's half-sizes 1, 0.6 and 0.18 give I = 0.131, 0.344, 0.453): the wobble is 0.664 Ω about axis 1 and 0.884 Ω about axis 3 (shown 0.66 and 0.88), the growth rate 0.63 Ω about axis 2. First flips at 2.32, 1.73 and 1.15 s for nudges of 0.1, 1 and 10°, and 6, 8 and 13 flips in 24 s, the figure's own numbers. **L** drifts by less than one part in 10⁸, so "100.00 %" is honest.

**Left.** ω is the blue of axis 3 and its curve. The names tell them apart, and the palette has no free color that is not already used beside it.

## pitch-plane (06-rocket-6dof) — finished

**States looked at.** The sweep of 8 states; the balance the caption asks for (gimbal −0.30°); tilt 10°, CP 3 m ahead with the same gimbal (phone); tilt −3°, gimbal 5°, CP 1 m behind, 90 m/s; CP on the CG with no tilt.

**Wrong, and fixed.**
1. *"CP" and "CG" were cut by the outline of the body* in every state, and "CP" by the moment arc at high speed. Both names now stand inside the body, on the far sides of their marks, so they do not meet when the CP passes the CG.
2. *The zero line of the bars ran through their names*, and θ̈ in "net I·θ̈" was printed with its dots beside the letter (the font has no such letter). The names now start to the right of the line, with proper subscripts: "control: F·l_cg·δ", "aero: N_α·l_cp·α", "net: the sum".
3. *The name of the normal force fell on a wind arrow* with the CP 3 m ahead. The wind arrows stand farther out.
4. *"velocity ↑ along the dashed line"*: that line was almost invisible, and the dashed line one sees is the orange line of thrust. The line is darker and the label says "gray dashed line". "F" moves to the side of its arrow away from it.
5. *The three moments had no comma*: "12566", "−13050". They reach 19,821 N·m. (Found on the second look, by reading every number in all the slider corners of the 14 figures.)
6. *θ̈ was orange*, the color of the thrust and of the control moment, also with the gimbal at zero, where the air alone turns the rocket. It follows from the net moment, whose bar is plain, and is plain now.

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
4. *The readout "Poles" stayed orange* when the crosses and the curve turned yellow on the imaginary axis and red past it. It turns with them now.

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
3. *At a high gain "ω_c" stood on the wrong line.* At ×10, where "Raising it moves ω_c right" ends, the name lay on the blue line of the gain margin, right under the blue dot. When the blue line runs there, the name now stands on the other side of the crossover. Looked at in eight states, wide and on a phone.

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

## sampled-pitch-loop (09-control/09-digital-control) — finished

**States looked at.** The sweep of 3 states; 10, 5, 4.2, 4.0, 3.8 and 3.0 Hz; one sample late at 13, 12, 10 and 3 Hz; the hover box on both plots. Wide and on a phone.

**Wrong, and fixed.**
1. *The gimbal's staircase was a row of bare vertical lines* at 4.0 Hz, and at 12 Hz one sample late: the states the caption and the lesson send the reader to. Its axis was fixed at −8 to 3°, and the steps reach −16 to +14°. The axis now grows with the steps, to ±30° at most.
2. *f_c, in the readout "Rate ratio f_s/f_c", was defined nowhere.* Old: "below a few times the crossover frequency, the loop fall over". New: "below a few times the crossover frequency f_c, the loop fall over". And, since the axis now passes ±8°, a last sentence: "The gimbal's stops at ±8° are left out."

**Recomputed** with a separate discrete model. Crossover 9.050 rad/s = 1.440 Hz, phase margin 62.3°. The loop is stable down to 4.119 Hz, and to 12.373 Hz one sample late: 3.00 times apart, as the caption says. 20 Hz: 13.0° lost, |z| 0.793, 0.216 s; the same late: 38.9°, 0.806, 0.23 s. 3 Hz: 86.4°, 2.750. 200 Hz: 1.3°, 0.979. All as shown. The overshoot rises steadily as the rate falls (4.6% at 200 Hz, 6.2% at 10, 26% at 5), so "watch the overshoot grow" holds.

**The test rocket.** μ_c 10, K_p 4, K_d 0.84 and μ_α 4: the design of the TVC lesson.

**Left.** The hover box of the upper plot says "x 1.65" and that of the lower "time 1.65", because the upper has no axis title (shared `Plot`).

## kalman-1d-tracker (09-control/10-estimation-filters) — finished

**States looked at.** The sweep of 5 states; both sliders at both ends, alone and together; R = 40; "New noise". Wide and on a phone.

**Wrong, and fixed.**
1. *The filter did not "start knowing nothing".* It started at 0 m with σ = 10 m, and the vehicle hovers at 20 m. With R at 400 m² the estimate began below the frame and climbed for ten seconds, and that error made the verdict "consistent" (2.18 against 2.50 m). It now starts with σ = 100 m, so the first reading decides the first estimate, and a filter told that its sensor is ten times worse than it is reads "underconfident" (1.19 against 2.51 m). The readouts of the first state do not change. A test was added.
2. *"Q" stood alone on a second line* of its slider's label at 1280 and 390 px, and "R" at 375. Each now stays with "noise". The caption's "Q = 0.09 m²" and "R = 4 m²" can no longer break at the equals sign.
3. *"Final gain K" was orange*, the color of the estimate, beside a blue gain curve. It is plain now.

**Recomputed** with the filter written in information form. First state: K 0.139, σ 0.75, RMS 0.66 against 1.75 raw. Q 0.001: 0.016, 0.26, 1.17, 4.6 times its own σ. Q 10: 0.766, 1.75, 1.34. R 0.04: 0.750, 0.17, 1.32. The same K, 0.146, for 0.001 with 0.04 and for 10 with 400: it depends only on Q/R, as the lesson says. The verdicts are not luck: of 400 sets of noise the first state is "consistent" in 399, and "overconfident" in all 400 with Q at 0.001 and with R at 0.04. With R at 400 it is "underconfident" in 282 (176 before) and "consistent" in the rest.

**Notation.** No measurement is called y on the screen: the dots are "barometer", and the lesson writes z.

## tvc-loop-designer (09-control/12-tvc-control) — finished

**States looked at.** The sweep of 10 states; the lesson's μ_α = 12; μ_α 9 and 10; K_p 0.4, 0.5 and 1; 80 ms with μ_α 30; K_d 0 and 2; both gains at their lowest; 1 and 2 Hz with K_d 1.6 and 2; 20 Hz with no delay and μ_α 14, 19 and 30. Wide and on a phone, the ruler also at 360 and 320 px.

**Wrong, and fixed.**
1. *The peak gimbal was not the gimbal's.* The readout said "8° (at the stop)" whenever the command was cut off, also where the trace above it peaked at 6° or 7° because a slow actuator never got that far (2 Hz, K_d 2, μ_α 8: 6.8°). It now goes by the gimbal. A test was added.
2. *On a phone the sliders jumped by 49 px* as μ_α reached 10.5, on the way to the lesson's 12, because "8° (at the stop)" took a third row of readouts (at 375 px K_p and K_d did it too). It now reads "8° stop", and the other four readouts keep the room of their longest value: one card height along every slider at eleven widths from 1280 to 360 px.
3. *"gimbal limit −8°" was struck through by the trace* with μ_α between 9 and 10.5, and with K_d at 0. It now stands under its line, where the gimbal never goes; the axis runs to −11° instead of −9.5°.
4. *In the caption's last step the two zone names ran into each other* on a phone ("…the loop reactslag eats…"). A name now stays in the part of its zone that is free of the other zone and of the crossover marker, and shortens when that part is narrow.
5. *The marker ran into the red limit labels*: its top end made one stroke with the "/" of "0.5/(τa+τ)". There are now 3 px between them. In one corner (20 Hz, no delay) that label left the ruler by 4 px at 360 px; it stays inside.
6. *The marker was green in a red zone* (K_d 2: crossover 19, "lag eats the phase margin"), because its color followed the phase margin alone. Green now also needs the window.
7. The ruler writes real subscripts: μ_α, τ_a, ω_c. Without a crossover it says "no crossover: too little gain", and the readout "—" instead of "— rad/s".
8. The gimbal's trace ended in mid-plot with no reason given, in the lesson's own μ_α = 12 too. Added to the caption: "The traces stop where the lean passes 40°."

**Recomputed** with a separate script (complex loop, midpoint steps of 0.1 ms), 12 states. First state: ω_c 8.97, phase margin 46.2°, 20.0 and 18.2 dB, peak 2.79°, settling at 0.556° and −2.22° as in the lesson. μ_α 12: 45.3°, 10.5 and 18.2 dB, at the stop from 0.54 s, past 40° at 1.81 s. 80 ms: 12.8°, 3.4 dB. 1 Hz: 2.2°, 3.8 dB, window 4.0 to 2.9. 80 ms with μ_α 30: 18.9°, floor 11.0 and ceiling 5.2. All as shown.

**The test rocket.** μ_c 10, ±8°, 10 Hz, 15 ms: as AUTHORING §9.

## The comma and the percent sign (asked for during the work)

Applied to all 14 figures. The slew time of momentum-exchange could pass 1,000 s: it now prints "48 of 2,543.9 s". Its elapsed time stopped at 999, and the longest slews (up to 5,029 s, a full turn against three pushes) read "none: wheel full"; both are right now. tumbling-box prints "100.00%" without a space. pitch-plane printed its moments without one; that is fixed too (above). I then set every slider of the 14 to its start and both ends in all combinations, up to 243 a figure, and read every number on the screen: none of four digits or more is left without a comma.

## Dark theme

All 14 figures, by brief 10: the sweep of each at 1280 px, and one state or more of each at 390 px. The sweeps report 0 faults. One fault, in the two figures that show the rocket:

**The mouth of the nozzle was light** (euler-angles, quaternion-rotation; `ROCKET_COLORS` in `_scene3d.tsx`). It was drawn in the text color: dark on paper, but in the dark theme a light gray, brighter than the bell around it, so the hole looked like a lid. Old: `exit: C.fg`. New: `` exit: `light-dark(${C.fg}, black)` ``. Looked at again in both themes: dark in both, and the light theme is unchanged.

Looked at and right:
- **euler-angles**: the three orders, pitch ±90°, every slider end. Rings, letters, matrix columns and slider names keep one color each; the locked rings and "GIMBAL LOCK" are rose. The faces toward the light are the light ones.
- **quaternion-rotation**: every slider end, 0°, 480° and 720°. The rocket's starting attitude is faint but there.
- **tumbling-box**: the three axes, at rest and in flight. The colored faces and the gray backs differ, and ω₂ is green, as the caption says.
- **pitch-plane**: every slider end, the balance, CP ahead and behind. "The gray dashed line" is gray, and "CP" and "CG" stand clear on the body.
- **momentum-exchange**: at rest, in the slew, a push, the wheel full, the thrusters. The top faces are lighter than the sides, the shadows darker than the page. The gas is a few thin rings, as faint as in the light theme.
- **feedback-loop-delay**, **pid-step-explorer**: every option and slider end.
- **splane-pole-explorer**, **pole-placement-pendulum**: "blue rays", "stable" and "unstable" read, the unstable half is dark red, and the faint × differ from the bright ones.
- **loop-bode-margins**, **lqr-pitch-designer**: every slider end. The open-loop poles are gray, as the caption says.
- **sampled-pitch-loop**: 3, 4.2, 20 and 200 Hz. The gray dashes stay visible beside the blue steps.
- **kalman-1d-tracker**: Q and R at both ends. "Gray line" and "dots" hold, and the band is brown but clearly the estimate's.
- **tvc-loop-designer**: every slider end. The names read on the red zones, which are still red, and the window is still green.

**Left, for a decision.** In the *light* theme the solids of the first three figures are shaded the other way around: a face turned to the light gets more ink and is the darker one. `shade()` in `_scene3d.tsx` mixes the color toward the page, which is white there and black in the dark theme. It reads as a drawing in ink, and a change would alter the light theme, which brief 10 rules out.

## Changes needed in files that are not mine

1. `content/09-control/12-tvc-control.md`, line 248, the end of "The bandwidth window". Old: "slide $\mu_\alpha$ up or the actuator bandwidth down, and the two red zones close in on each other until no gains fit between them." New: "slide $\mu_\alpha$ up and the actuator bandwidth down, and the two red zones close in on each other until no gains fit between them." With $\mu_\alpha$ alone at its largest, 30 s⁻², a window from 11.0 to 16.2 rad/s stays open. With both it closes: at 30 s⁻² below 5.2 Hz.
2. `src/widgets/lib/Plot.tsx`, line 552 (optional). The hover box of a plot whose x axis has no title is headed "x 1.5": the upper plots of sampled-pitch-loop, lqr-pitch-designer, tvc-loop-designer and pid-step-explorer, whose time axis is named once, below. Old: `` `${x.label ? x.label.split(" (")[0] : "x"} ${xf( `` New, the number alone: `` `${x.label ? `${x.label.split(" (")[0]} ` : ""}${xf( ``

Done by others since I first asked: the idle tour of gimbal-mount, the first state in `shots.ts`, and the sentence in `08-lqr.md`. The label "l_cg sin δ" of `rocket-6dof-pitch-plane.svg` is clear of its line now.

## Checks

`bun run typecheck` clean. `tests/widgets`, `tests/momentum-exchange`, `tests/qa-fig-attitude-control`, `tests/qa-widgets-a` and `tests/qa-widgets-b`: 140 pass, 0 fail. Sweeps of `shots.ts` at 1280 and 390 px: 0 faults on each of the 14 figures, run again after the last edits to those I changed; in the dark theme at 1280 px, 0 faults on each. Three tests were added, for the slew clock, the Kalman filter's verdict and the TVC peak gimbal; no test value was changed.
