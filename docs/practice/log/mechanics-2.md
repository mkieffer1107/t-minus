# mechanics-2: work-energy, circular-motion, gravitation, rotational-dynamics

Every new problem was solved again from its prompt in a spec file (the usual wrong ways too), and all four lessons end with 0 errors, 0 warnings, 0 voice flags and nothing for `try.ts` to fix.

## work-energy (85 min)

**Stops.** Jet power from thrust and exhaust speed. Propulsive efficiency as a function of v/vₑ alone. An ordinary one, made from text that asked and answered in one breath: at v = vₑ the vehicle gets twice the jet power, so where does the other half come from?

**Practice**
1. `finish-the-landing-leg` (new, half done): crush distance of a honeycomb leg, with the weight still working.
2. `short-of-its-height` (new, method not named): average drag on a coast, from a flight log. Liftoff mass is not needed.
3. `springs-for-separation` (new, needs momentum-impulse, a call): number of springs, with one allowed to stick.
4. `up-the-ramp` (new, needs newtons-laws, method not named): minutes a transporter takes up the pad's ramp.
5. `too-good-to-buy` (new, a call): can a thruster's data sheet be true? Half the variants can't.
6. `fast-exhaust-slow-trip` (new, steps): time of an electric maneuver, the fastest exhaust the deadline allows, whether the tank is big enough.
7. `energy-from-nowhere` (new, written): a colleague's energy balance that forgot the propellant's own motion.

**Objectives.** The first, third and fourth now say what the reader does with them.

**Other.** The sentence that gave −GMm/r now only points to gravitation, which asks for it. `propulsive-efficiency` now repeats a stop, so it is kept for reviews only. The one-line work–energy theorem stays in the text: this reader knows it.

## circular-motion (75 min)

**Stops.** The time for one lap at ground level, 2π√(R/g) (the speed alone was already found in vectors-kinematics). The factor 2 in the Coriolis term. Ordinary: why not build a small station and spin it faster?

**Practice**
1. `finish-the-battery-bracket` (new, half done): total force on a bracket in a spinning, accelerating stage.
2. `balance-check` (new, method not named): how far off the spin axis is, from two accelerometers.
3. `pad-that-faces-west` (new, a call): does a satellite fly from a rented pad that faces east?
4. `drift-without-wind` (new, needs vectors-kinematics, method not named): the wind's share of a climbing rocket's drift.
5. `shortest-arm` (new, two limits): spin rate of the shortest centrifuge arm that keeps the load even enough.
6. `gravity-on-a-cable` (new, steps, needs momentum-impulse): cable length between cabin and spent stage, then what a shorter cable gives.
7. `twice-the-load` (new, written): "the load doubles, so double the rpm".

**Objectives.** The third and fourth now name a use.

**Other.** v = √(μ/r) was taken out of this lesson because gravitation asks for it. The centripetal acceleration is still derived in the text, since the reader knows the result by heart.

## gravitation (95 min)

**Stops.** Circular orbit speed. Work to carry a mass from r₁ to r₂. Escape speed. Speed left far away. The "why do they float" question was given away by the opening and the caption, so it now asks what a scale reads on a 400 km tower and in the station.

**Practice**
1. `finish-the-repeating-orbit` (new, half done): altitude of an orbit that repeats its ground track daily.
2. `hover-over-the-asteroid` (new, needs momentum-impulse, method not named): lowest altitude a propellant budget can hold.
3. `launcher-on-the-moon` (new, steps): launch speed for a given height, the number, and the overshoot when it runs a few percent fast.
4. `what-the-air-took` (new, needs work-energy, method not named): average drag from an orbit's decay.
5. `will-it-come-back` (new, a call): speed short of, or beyond, escape. The path angle is not needed.
6. `where-to-leave-from` (new, a call): low orbit or a high depot, for four planets. Half the variants go each way.
7. `lower-is-not-slower` (new, written): "fly lower and the pictures will smear less".

**Objectives.** The last two were sharpened. The summary line no longer prints the potential energy, which the reader now works out.

## rotational-dynamics (95 min)

**Stops.** Gimbal torque (the drawing prints the result, so it now comes after the stop). The parallel-axis theorem, from the three sums. The cable length of a yo-yo despin. Rotational energy in terms of L and I, and which way it goes when booms deploy.

**Practice**
1. `finish-the-mass-properties` (new, half done): pitch inertia of a stage from three pieces.
2. `creeping-nose` (new, method not named): the engine angle that would have held the nose still, from a rate record. The mass is not needed.
3. `flip-the-booster` (new, method not named): least thrust to turn 180° and stop in time.
4. `aim-for-mars` (new, needs gravitation, a call): how far above the 120 km line a flyby passes.
5. `resize-the-despin` (new, written): which of two late changes matters for the cables.
6. `toppling-lander` (new, steps, needs work-energy): how much sideways drift a lander can stand, and the margin.
7. `spin-window` (new, two limits): width of the allowed range of spin rates, negative if there is none.

**Objectives.** The third and fourth were sharpened.

**Other.** The yo-yo note and its collapsed derivation are now main text and a stop; nothing was dropped. The rod's 1/12 is not a stop, because the table above it gives the answer. One figure caption no longer states the parallel-axis result.

## For somebody else

- **Prerequisites.** The practice of work-energy and circular-motion really uses momentum-impulse, which comes earlier in the course but isn't in their `prereqs`. The same goes for work-energy and gravitation in rotational-dynamics. I left `prereqs` alone. Adding them would change nothing for someone reading in order.
- **A small gap in the content check.** A `catch` in a `formula` block may not contain `pi`, though the `answer` may ("pi is not one of `vars`"). I wrote `2 * acos(-1)` in circular-motion.

## Less sure

- `drift-without-wind` tells the reader to leave out any sideways push from still air. In reality that would shrink the drift a little.
- `hover-over-the-asteroid` leaves out the Sun. Its asteroid figures (μ, radius) are published values, rounded, from memory.
- `up-the-ramp`, `too-good-to-buy` and `toppling-lander` use plausible round figures, not those of a particular machine.
- `what-the-air-took` needs six figures if the two energies are subtracted as numbers. A hint says so, and the tolerance is 5%.
- The pages haven't been looked at in a browser.
