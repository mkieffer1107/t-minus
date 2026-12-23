# attitude-2: eulers-equations, rocket-6dof, attitude-actuators

All three finished: `check` 0 errors and 0 warnings, `try.ts` nothing to fix with my own solutions in the spec, `voice-lint` 0 flags, `arith` clean on the new problems.

## eulers-equations

**Stops** (the ordinary one on the two parts of dL/dt in turning axes is still there)
1. "Euler's equations": the first of the three lines, from the vector equation.
2. "Which spins are stable": the existing stop, now with a formula to enter (the second-order equation for ε₂).
3. "Precession, nutation…": the rate at which a torque across L turns the axis.

**Practice**
1. `bearing-load`: half done. The sideways force on the bearings of a spin-balance table.
2. `before-the-panels-open`: method not named. The fastest spin allowed while the spin axis is still the middle one.
3. `tips-on-booms`: engineering call; needs inertia-tensor. The least tip mass that makes the long axis the major one. A single pair of booms can never do it.
4. `spin-drift-days`: the existing problem, method not named.
5. `read-the-wobble`: steps. Inertia ratio from the gyros' pattern, the cone angle, and what the cone becomes if left alone (0° or 90°).
6. `turn-the-spinner`: steps; needs specific-impulse. Propellant to swing a spinning axis, then the angle beyond which stopping the spin is cheaper.
7. `leaky-valve`: written. A colleague takes a torque-free flip for a leaking valve; the rates in the table were integrated from Euler's equations.

Objectives sharpened (each now says what the reader does with it). `exercises`: state-space out, specific-impulse in. Minutes 40 to 105. `nutation-body-rate` tidied. The growth rate λ about the middle axis stays derived in the text, because a stop there would repeat stop 2.

## rocket-6dof

**Stops** (the ordinary ones on the pendulum fallacy and on the air's moment are still there)
1. "The moment from the air": the jet-damping moment.
2. "The linearized model": the existing stop. It asked for the exponents, which rocket-stability already asks for; it now asks for the tilt after a release from rest.

**Practice**
1. `strongest-crosswind`: half done. The wind a given gimbal allowance can hold.
2. `lopsided-cargo`: steps. Gimbal angle for an offset CG, the lean in a hover, the largest offset the legs allow at touchdown.
3. `roll-budget`: method not named; needs eulers-equations. The fastest roll before the coupling that the model dropped costs too much gimbal.
4. `where-is-the-cp`: diagnosis. The CP's position from a flight record, negative if behind the CG.
5. `stuck-gimbal`: the existing problem.
6. `fastest-safe-climb`: engineering call. A speed limit from two rules; each one decides about half the variants.
7. `test-it-in-hover`: written. A plan to measure the instability where there's no air speed.

Objectives sharpened. `exercises`: rotational-dynamics out, eulers-equations and second-order-odes in. Minutes 42 to 100. `time-to-double-expression` tidied. Two lesson links to Euler's equations became glossary links, for the voice check. No stop on the gimbal's torque or on the trim angle: two earlier lessons already ask for them.

## attitude-actuators

**Stops** (the ordinary one on the sun sensor is still there)
1. "Momentum exchange": the spacecraft's rate from the wheel's.
2. "How fast a wheel can turn a spacecraft": the existing stop on the bang-bang slew, now with a formula to enter.
3. "Saturation": ordinary. At which tilts the gravity-gradient torque vanishes and peaks, before the formula.
4. "Dumping momentum": the propellant to empty the wheels.

**Practice**
1. `finish-the-wheel`: half done; the rotor a slew needs, with a reserve.
2. `which-wheel`: engineering call. Time saved by the wheel with more capacity and less torque, negative if it's slower.
3. `who-pays-for-the-sun`: steps; needs specific-impulse. Propellant for a mission, days between dumps, and what two offers save (bigger wheels save nothing).
4. `a-slow-leak`: diagnosis, method not named. Grams a day from a record of wheel speed.
5. `thrusters-only`: steps. Time between limit-cycle pulses, propellant a year, months until the wheels would have been lighter.
6. `flying-blind`: method not named; needs angular-velocity-kinematics. Observing time lost while the star tracker is blinded.
7. `actuator-choice`: the existing written one, now with a slew to size the wheels for and numbers asked for.

Objectives sharpened. `exercises`: specific-impulse and angular-velocity-kinematics added. Minutes 36 to 115. `slew-time-expression` tidied, and one sentence added to the worked example on why it starts with the torque limit.

## Unsure

- `flying-blind`: answer 0 in about 30% of the variants. There, someone who forgets the star tracker's own error is right anyway. Combining the two errors as a root-sum-square is ruled out by the prompt.
- `before-the-panels-open`: the prompt has to say "the part that grows" to rule out the cosh, and that is a small hint.
- `strongest-crosswind`: adding the wind to the dynamic pressure is within the tolerance in nine variants of ten. It's the better physics, so I let it pass.
- `a-slow-leak`: 600–750 m/s for gas seeping through a valve is my estimate; the prompt says "or so". The wheel, thruster and impulse-bit figures are typical sizes, not any one product's.
- `actuator-choice` is an existing problem whose prompt now asks for more than it did.

## Elsewhere

Nothing needs changing.
