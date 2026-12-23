# gnc-1: gnc-architecture, inertial-navigation, ascent-guidance

All three are finished: 0 errors and 0 warnings from the check, 0 voice flags, every numeric or formula problem in the practice solved again from its prompt in a spec file, all catches answered, printed arithmetic clean on the new problems. Kinds: H half-done, S derive then use, N nobody names the method, E needs an earlier lesson, C engineering call, W written.

## gnc-architecture (minutes 33 → 95)

**Stops** (2 with a formula, 1 without)
1. The tilt for a sideways acceleration a while holding height. (The old think, now with a formula.)
2. (plain, new) What you'd gain by running guidance at 100 Hz.
3. The phase an inner loop takes from the outer loop's margin. (The old think, now with a formula.)

**Practice**
1. `cutoff-on-time` H C: the slowest on-board task that can stop the engine within the allowed overspeed, and that overspeed.
2. `stop-over-the-pad` S C, 3 parts: distance to stop a sideways drift, its value, then the same with a heavy vehicle where either the autopilot's tilt limit or the engine's thrust decides (42% / 58%).
3. `seas-under-the-deck` N C: from the period of the swell to the gimbal bandwidth needed; how far short the actuator on offer is (0 in 38%).
4. `margin-after-nesting` (was there) E: margin left after a lag and a delay.
5. `steady-swing` N E: the attitude loop's real bandwidth, from a swing that neither grows nor dies (needs `frequency-domain`).
6. `one-engine-out` S E, 3 parts: gimbal angle that cancels the torque, its value, the new burn time (needs `rocket-6dof`).
7. `one-mode-for-the-whole-flight` W: reply to a colleague who wants a single flight mode.

`exercises`: `feedback` out, `rocket-6dof` in. Objectives unchanged.

## inertial-navigation (38 → 105)

**Stops** (3 with a formula; the plain ones on what an accelerometer reads and on leveling were there)
1. Position error from a gyro bias.
2. The acceleration that a position error causes on a round Earth (the Schuler term).
3. The heading error of gyrocompassing.

The drawing of the strapdown chain has the gyro result printed on it, so I moved it from the end of "The strapdown equations" to just after stop 1. The drawing itself is unchanged.

**Practice**
1. `one-pass` H: from rotated accelerometer readings to altitude gained.
2. `grade-for-requirement` (was there) C: the largest gyro bias allowed, and the grade that means.
3. `bench-drift` N: which sensor is out of its data sheet, from the drift at two times.
4. `first-fix-after-the-gap` N E C: how far the first GPS fix after a gap moves the estimate, 0 if the filter throws it out (40%); needs `kalman-filter`.
5. `leveled-then-launched` S C, 3 parts: the leveling tilt and the bias cancel on the pad and not in the climb; the error; whether an optical level would help (it makes things worse in 43%).
6. `a-pad-in-the-north` N C: sideways speed at cutoff after moving to a high-latitude pad, and how far over the limit (0 in a third).
7. `the-better-accelerometer` W: reply to a colleague who wants a ten times better accelerometer.

**Objectives.** The first now says "Use the strapdown navigation equations to turn sensor readings into a position…" instead of "Write…". `exercises`: only `kalman-filter` is really needed. `gyrocompass-limit` no longer gives its formula in the prompt (it's a hint now); `gyro-drift-expression` tidied.

## ascent-guidance (45 → 110)

**Stops** (4 with a formula; the plain one arguing both sides of open loop was there)
1. What vertical speed bought at time t is worth at cutoff.
2. The thrust direction that gets the most, as a tangent.
3. The time to go, out of the rocket equation.
4. How far the far side of the orbit moves for a small speed error.

**Practice**
1. `aim-the-last-minute` H: solve the two end conditions for the steering constant A, and the pitch to command now.
2. `when-to-close-the-loop` N E C: earliest time at which guidance may take over, given a qα limit, its own steering angle and the wind (needs `max-q`). Forgetting the wind gives the wrong row in about three quarters of the variants.
3. `will-it-make-orbit` N E C: propellant left after the engine weakens, negative if short (51%); needs `vis-viva` and `rocket-equation`.
4. `insertion-burn-time` (was there) E: seconds to cutoff for an elliptical orbit.
5. `let-the-engine-die-away` S C, 3 parts: speed gained in the thrust tail, when to give the order, how repeatable the tail must be.
6. `which-error-was-it` N: speed error or direction error, from a tracked orbit (speed was right in 37%).
7. `a-library-of-failures` W: reply to a manager who wants stored paths instead of closed-loop guidance.

Objectives unchanged. `exercises`: `ascent-trajectories` out, `max-q` in. The worked example got two sentences on why propellant is what links a speed to a time.

**Not done.** The result e = δγ for a tilted cutoff stays derived in the text; four stops are enough.

## Unsure

- Numbers I chose as plausible, not from a source: the swell period and "three times the sway frequency", the task rates in `cutoff-on-time`, the kPa·degree limits and the climb table in `when-to-close-the-loop` (its densities agree with the course's own standard-atmosphere function), the 0.2 to 0.4 s thrust tail, and the pad latitudes (Andøya 69°, Kodiak 57°, SaxaVord 61°, rounded).
- In the first stop of gnc-architecture, a reader who types asin(a/g) is told it's wrong but gets no hint, because a stop can't be given sampling ranges. The question warns that the thrust may change.
- `will-it-make-orbit`: a shortfall could be counted for the present mass or for a stage loaded with more. The prompt says which.

## Elsewhere

- `formula` blocks accept only a plain list for `vars`. Ranges there would allow catches such as asin(a/g).
