# flight-2: supersonic-shocks, rocket-stability, ascent-trajectories

All three pass `check` (0 errors, 0 warnings), `try.ts` with my own solutions (100% accepted), `arith.ts` on the new problems, `voice-lint` (0 flags) and `spelling`. I haven't looked at any page in the app.

## supersonic-shocks (44 → 105 min)

**Stops (4 formulas, and the reverse-shock `:::think` as it was)**
1. sin μ from the triangle in the Mach-cone drawing.
2. The pressure rise p₂ − p₁ across a normal shock, from momentum.
3. The density ratio across an oblique shock, from β and θ alone.
4. Newtonian pressure on a tilted surface.

**Text moved.** "The shock relations" used to open with the boxed results and send the reader to a collapsed derivation. Now mass and momentum are worked in the text, only the energy algebra (a page) stays in the collapsed block, and the box comes last. Every step is still there. "Oblique shocks" was over the length the check allows, so I added a heading, "From the wedge angle to the shock angle", at its midpoint. The alt text of the Mach-cone figure no longer states the answer to stop 1.

**Practice**
1. `pitot-behind-the-shock`: half done. What a pitot gauge reads behind the shock (compressible-flow).
2. `boom-delay`: steps. Derive the delay of a sonic boom, get the Mach number from a microphone record, then the arrival at a second microphone.
3. `tip-temperature`: an analyst has used the wrong temperature. Margin of an aluminum tip, positive or negative (compressible-flow).
4. `wedge-photograph`: no method named. A tunnel's true Mach number from the shock on a photograph.
5. `tunnel-compressor`: steps. Derive the stagnation-pressure ratio, size the compressor for one shock, then for a ramp and a shock.
6. `nose-length`: engineering call. Drag limit against length limit, positive or negative.
7. `nose-self`: written, same id. The prompt is now a reply to two wrong claims, with a number.

**Objectives:** all four sharpened; expansion fans are no longer named in them, because nothing in the seven tests fans.

## rocket-stability (34 → 100 min)

**Stops (3 formulas, 1 new prediction, and the dart as it was)**
1. The center of pressure of a nose and fins.
2. The gimbal angle that balances the air's moment.
3. The growth rate λ of the instability.
4. Prediction: which way the nose tips in a crosswind, and which way the rocket drifts.

Stops 2 and 3 were worked inside the Falcon-class example. They now stand before it, and the example only puts numbers in. The opening no longer says that CP ahead of CG means tumbling, which gave away the dart question.

**Practice**
1. `burnout-margin`: half done. Static margin after the propellant has gone.
2. `size-the-fins`: steps. Derive the fin slope for a target margin, its number, then the margin once the fins' own mass is counted.
3. `forward-tank`: diagnosis. When a draining tank would have made a rocket unstable, against when it swapped ends.
4. `ballast-window`: engineering call. Least ballast for the margin against most ballast for rail speed in a wind, positive or negative (max-q, newtons-laws).
5. `gimbal-record`: no method named. The wind at Max-Q from a steady gimbal angle, against the balloon (max-q).
6. `blind-computer`: time to spare while the computer restarts, positive or negative (second-order-odes).
7. `fins-self`: written, same id. Now a reply to a colleague who wants fins doubled on the model and fitted to the launcher.

**Objectives:** all four sharpened.

## ascent-trajectories (40 → 90 min)

**Stops (3 formulas)**
1. dv/dt along the path.
2. dγ/dt with the turning horizon (was a plain `:::think`).
3. The growth of the tilt after the kick (was a plain `:::think`).

**Practice**
1. `one-step-by-hand`: half done. One Euler step of the ascent equations; the reader finds the new angle (numerical-integration).
2. `hold-level`: steps. Derive the thrust angle that keeps an upper stage level, its number, then the share of thrust lost (delta-v-budgets).
3. `webcast-numbers`: no method named. Force on a satellite's mounting from two lines of a webcast (newtons-laws).
4. `kick-from-tilt`: diagnosis. The real pitch-over from two tilt readings: kick too big, or acceleration too low.
5. `which-profile`: engineering call. Steep or shallow, with a limit on q. Each wins in about half the variants (delta-v-budgets, max-q).
6. `upper-stage-silent`: no method named. Where a dead second stage comes down (vectors-kinematics).
7. `trajectory-self`: written, same id. Now a reply to "go straight up, then turn".

**Objectives:** all four sharpened. "Describe a typical ascent timeline" became reading an ascent from its numbers.

## Not done, and why

- The static margin, the restoring moment and the circular-speed remark in the ascent lesson are still told. They're one-line steps, and a quick problem already covers the first.
- The θ–β–M relation is still derived for the reader. It's a page of trigonometry.
- No stop in "Losses, and the shape of the ascent": the decision is asked in `which-profile`.

## Unsure of

- `nose-length` uses the Newtonian estimate at Mach 6. I estimate the exact cone value to be 15 to 30% higher for these angles, from an approximate formula; the solution says "something like a fifth".
- `gimbal-record`, `blind-computer` and `ballast-window` use plausible made-up vehicles, like the lesson's own example.
- `blind-computer` needs both exponentials (a cosh). Someone who uses only the growing one is marked wrong; the prompt says the vehicle isn't turning at the start, a hint points at it, and the solution explains it. It's the hardest of the set.
- `forward-tank` treats the propellant as sitting at the tank's center, and says so.
- In the problems where both outcomes occur, `try.ts` flags guesses such as "always steep" as accepted too often. That's the even split, not a loose tolerance.
- The minutes follow the brief's formula, and these are now long lessons.

## Needed elsewhere

Nothing.
