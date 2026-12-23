# attitude-1: rotations-3d, quaternions, angular-velocity-kinematics, inertia-tensor

All four finished: `check` 0 errors and 0 warnings, `try.ts` nothing to fix with my own solutions in the spec, `voice-lint` 0 flags, `arith` clean on the new problems.

## rotations-3d

**Stops** (the ordinary ones on v_ref = R v_b and on the order of yaw and pitch are still there)
1. "Turns about a single axis": the x component of where z lands after a turn about y.
2. The entry R₁₁ of the 3-2-1 matrix, before the whole matrix is shown.
3. Gimbal lock: the existing stop, now with a formula to enter (one entry of R at 90° of pitch, in φ − ψ).

**Practice** (all seven new)
1. `sun-in-the-tracker`: half done. Degrees to spare between a star tracker's axis and the Sun.
2. `two-axes-sent`: method not named. Rebuild the third body axis from the two that were sent.
3. `bracket-cut-backwards`: engineering call. Two turns made in the wrong order; is the bracket still inside its limit?
4. `level-from-gravity`: steps; needs sensors. Pitch and roll from an accelerometer, then why roll goes bad near the vertical.
5. `camera-out-the-side`: method not named. Where a side-mounted camera really looks.
6. `phantom-roll`: diagnosis. Gimbal lock in telemetry.
7. `move-the-singularity`: written. A colleague's other angle sequence moves the trouble somewhere worse.

Objectives sharpened. `exercises`: linear-algebra, reference-frames, sensors. Minutes 36 to 115. `r32-expression` tidied. `nose-north-angle` now has `abs: 0.5` (0.3 refused some answers rounded to three figures).

## quaternions

**Stops** (the ordinary ones on ij and on the four-component dot product are still there)
1. "Axis and angle": the y component after the second half of the sandwich, 2cs.
2. "Why flight software uses them": how long a vector comes out if |q| has drifted to n.

**Practice**
1. `finish-the-sandwich`: half done. The second multiplication, for an antenna's angle above the horizontal.
2. `scalar-in-the-wrong-place`: diagnosis. A tracker sends the scalar last and the ground software sees nearly 180°.
3. `tilt-without-trig`: steps. Cosine of a tilt from x and y alone, a threshold for the flight program, the margin from telemetry.
4. `the-test-that-passed`: method not named. A reversed product that a test on the total angle can't see.
5. `pass-starts-soon`: engineering call; needs rotational-dynamics. Will the slew finish before the pass?
6. `double-cover-telemetry`: the existing written problem.
7. `subtract-the-angles`: written. A controller that subtracts Euler angles near the vertical.

Objectives sharpened. `exercises`: rotational-dynamics added. Minutes 40 to 100. `angle-from-scalar` tidied.

## angular-velocity-kinematics

**Stops** (the three ordinary ones are still there)
1. What the roll gyro reads, before the body-rate matrix.
2. The yaw-angle rate from the gyros, before the inverse relations. The old problem `yaw-rate-expression` asks the same thing, so it now comes just after its own answer. It's not in the practice.
3. Coning: the turn about z left by two small turns about x and y, ab/2.

**Practice**
1. `finish-the-roll-rate`: half done. The roll-angle rate when the roll gyro reads almost nothing.
2. `tilted-over-the-ground`: method not named. An Earth-pointing satellite's roll from its gyros alone.
3. `first-order-under-rotation`: the existing problem.
4. `drift-on-granite`: diagnosis; needs reference-frames. Most of the "bias" is the Earth turning.
5. `cheaper-gyros`: engineering call; needs rocket-equation. Mass saved against propellant for trimming.
6. `coning-budget`: steps. Turn lost per interval, drift rate, update rate needed.
7. `integrate-each-gyro`: written. A bench test of quarter turns that breaks a simple method.

Objectives sharpened. `exercises`: reference-frames and rocket-equation added. Minutes 35 to 110. The coning section had passed 900 words, so it's split with a new heading, "When the lost turns pile up"; the old heading stays.

## inertia-tensor

**Stops** (the ordinary one on expanding the triple product is still there)
1. L_x per unit of ω_y for one lump, −mxy.
2. The larger eigenvalue of the 2×2 block (the existing stop, now with a formula to enter).
3. The angle at which the product of inertia vanishes, tan 2φ.

**Practice** (all seven new)
1. `finish-the-wheel-load`: half done. What a wheel must hold to cancel an off-center instrument.
2. `swing-test`: method not named; needs oscillations. Measured inertia against the model's.
3. `whose-sign`: method not named. A table with an unknown sign convention, settled by where the battery is.
4. `spin-table-says`: engineering call; needs angular-velocity-kinematics. Tilt of the free spin axis from the load on the bearings.
5. `balance-weights`: steps. What two weights add, full balance, and the least that meets the requirement.
6. `counterweight`: written. An opposite weight fixes the center of mass and doubles the product of inertia.
7. `steering-at-burnout`: method not named. Angular acceleration at burnout against liftoff.

Objectives sharpened. `exercises`: eigenvalues out (still a prerequisite), oscillations and angular-velocity-kinematics in. Minutes 35 to 100. `slenderness-ratio` tidied. Two sentences pointed at "one of this lesson's practice problems"; they now point at the problem itself.

## Not done, and why

- rotations-3d and inertia-tensor have seven new problems, more than the four to six in the brief. Their old problems are drills on one formula, and I left them in the text.
- No stop on q̇ = ½ q ⊗ ω: the existing ordinary stop already leads the reader to it.

## Unsure

- `spin-table-says` here and `bearing-load` in eulers-equations (attitude-2) are both about the bearings of a spin table. Mine goes from the load to a tilt and a decision. I haven't changed theirs.
- `steering-at-burnout` uses a made-up medium two-stage rocket with round numbers, and treats the propellant as a solid rod. The answer, about 8 to 16 times, depends on that layout.
- `drift-on-granite` says to take the gyros' error along the Earth's axis. A real bias wouldn't line up so neatly.
- The wheel sizes in `finish-the-wheel-load` (one to ten N·m·s for a small satellite) are from general knowledge, not looked up.

## Elsewhere

- Tool, not lessons: a `catch` whose `answer` is a bare `0` is refused as missing. `0 * m` works.
- `try.ts` reports "text not filled in" for any text with the word "undefined" in it. I reworded two sentences to get past it.
