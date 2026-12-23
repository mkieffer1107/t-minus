# mechanics-1

Four lessons, all finished: `units-estimation`, `vectors-kinematics`, `newtons-laws`, `momentum-impulse`. Each ends at 0 errors and 0 warnings in the check. `try.ts` finds nothing to fix, with a spec that solves every new checked problem from its prompt, and `arith.ts` is clean on the practice problems.

## units-estimation

**Stops.** (1) The product of powers of ρ and v that is a pressure (was an open `:::think`, now checked; the half is caught as "true, but not from dimensions"). (2) New: the propellant flow in letters, `n m0 / Isp`, right after the numerical example. Gravity cancels, which the numbers hid. The two ordinary thinks (seconds of specific impulse, length of the tank) stay.

**Practice (six; the lesson is small).**
1. `bolt-in-megapascals`, half done: lbf over square inches to MPa. The trap is squaring the 25.4.
2. `line-that-cannot-be-right`, formula: four lines of a tank report, one dimensionally impossible; find it and correct it.
3. `overnight-leak`, diagnosis: a log entry with no unit against a data system in MPa; percentage lost, or 0.
4. `water-for-oxygen`, steps: speed from Δp and ρ, then a water test scaled to liquid oxygen, then the pressure drop needed.
5. `how-many-engines`, two constraints: thrust-to-weight against feed-line capacity; 0 if no number works. Needs `anatomy-of-a-rocket`.
6. `order-the-oxygen`, written: how many tankers for a three-minute test, with assumptions, uncertainty and figures quoted.

**Also.** The sentence after stop 1 used to print ρv²A just before `force-combination` asked for it; it no longer does. First objective extended to finding the form of a law. The example says why it starts from the mass.

**Not done.** Significant figures are tested only inside `order-the-oxygen` (asked for in the prompt and in the rubric). `sig-figs-burn` would have been a second written estimate, so it stays outside the practice.

## vectors-kinematics

**Stops.** (1) v(t) for a rocket of falling mass (was an open think). (2) The ground's drop, x²/2R, which the text used to derive in full. (3) √(gR), in symbols; it was done for one second in numbers and then generalized underneath, and both are now in the answer. The think about the top of the arc stays.

The curvature drawing prints h ≈ x²/2R, so it now comes after stop 2, and the triangle is described in words before it.

**Practice.**
1. `target-velocity`, half done: the correction for a speed and an angle that are both slightly off.
2. `tower-camera`, unnamed method: apogee from two passes in front of a camera, then the error of an altimeter that reads in feet. Needs `units-estimation`.
3. `light-the-landing-burn`, steps: ignition height, its number, impact speed after a late start, extra deceleration that would save it.
4. `coast-range` (existing).
5. `straight-up-quote`, written: a customer who thinks 400 km up is orbit.
6. `clear-to-light`, two constraints: gap between stages against speed lost while coasting; carries two numbers that aren't needed.
7. `over-the-poles`: extra speed for a polar orbit compared with due east, as a vector difference.

**Objective changed.** Relative velocity now includes what the turning Earth gives a launch and what it doesn't.

## newtons-laws

**Stops.** (1) a = g(F/W − 1). (2) The seat force. (3) Acceleration along a tilted path. All three were handed over in the text.

The think after the 5.6 g example asked what changed, which the example had just said. It now asks what liftoff ratio an unthrottled 3 g vehicle would need (0.75, so it never leaves).

**Practice.**
1. `thrust-on-the-stand`, half done: thrust from a bolt load, with the propellant already burned taken off the weight.
2. `hopper-hover` (existing).
3. `release-or-abort`, a decision from the clamp load alone; 0 if the rule says shut down.
4. `when-to-throttle`, steps: time at which the g limit is reached, its number, how many engines may still run at burnout.
5. `escape-motor`, conflicting limits: distance from an accelerating booster against the crew's g limit; 0 if both can't be met. Needs `vectors-kinematics`.
6. `propellant-afloat`, written: why a settling burn is needed, seen from both frames, with its length.
7. `axis-accelerometer`: speed gained from an accelerometer reading on a tilted path.

**Objective changed.** Frames now includes what an accelerometer reads.

**Length.** "Weight, mass and what we feel" is just under the 900-word warning. A new heading would have made a lesson already read look unread, so I trimmed instead.

## momentum-impulse

**Stops.** (1) Total impulse of a burn with changing throttle, m_p v_e. The old text did it for steady flow only. (2) Speed gained in one throw (was an open think). The think about the firework stays.

The first think asked what a rocket pushes on, right after the text had said it. It now gives the Merlin's sea-level thrust and asks what should happen to it on the way up.

**Practice.**
1. `leg-load-record`, half done: bounce speed from a force record; the reader has to remember gravity's impulse.
2. `missing-piece`: speed of an unseen fragment, from momentum in two directions.
3. `jet-hits-panel`, written: a jet that strikes the satellite's own panel.
4. `which-motor`, engineering call: two thrust records, gravity during the burn, a g limit. The motor with more impulse is slower. Needs `newtons-laws`.
5. `one-big-throw` (existing).
6. `separation-too-soon`, steps: impulse left in a dying thrust, the speed it gives, how long to wait.
7. `pump-it-across`: how far two docked ships move while propellant is pumped between them.

**Not done.** I left the step from the sum of throws to the logarithm in the text. It is the main derivation of `rocket-equation`, which asks the reader for it.

## Unsure of

- `separation-too-soon` tells the story of Falcon 1's third flight (August 2008: leftover thrust after shutdown, contact between the stages, a longer wait on the fourth flight) from memory. I'm confident of the outline and gave no figures for it.
- `propellant-afloat` says the Saturn V's third stage settled its propellant with small thrusters before relighting. Also from memory.
- In the decision problems, a reader who ignores the second constraint is still right in the variants where it doesn't bind (`how-many-engines` 67%, `escape-motor` 76%, `release-or-abort` 55%, `which-motor` 26%). That comes with letting both outcomes turn up.
- `minutes` went from 24–31 to 70–85, by the brief's formula.

## Needed elsewhere

Nothing.
