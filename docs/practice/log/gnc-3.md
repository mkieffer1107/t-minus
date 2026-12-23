# gnc-3

Lessons: `lab-landing`, `booster-recovery`, `entry-guidance`. For each: `check` gives 0 errors and 0 warnings, every new numeric problem was solved a second time from its prompt in a spec file (by stepping the motion numerically or by searching for the answer where that was possible), and the arithmetic and spelling tools are clean. Voice-lint has 0 flags on the last two. On the lab it has five, all "names an equation with no link", all on sentences that were there before and are about the simulator's **Use formula** button or a formula a few lines up.

## lab-landing

**Stops**
1. "A booster that gets lighter", after the step that corrects the rule: the distance covered while the deceleration grows steadily. The text then gets from it the rule of thumb "use the mass when a third of the propellant is gone" (1,510 m, against 1,514 m found by hunting).
2. "By optimization": how far over a limit a quadratic penalty leaves a knot.
3. End of "Gradients through a simulation": the derivative of the final height with respect to one throttle setting.

None of them stands before a bench step, a warning or a measurement in its section. Steps, warnings and measurements are as they were.

**Practice** (six; the bench work is the lesson)
1. `finish-the-correction`: half done. Correct the ignition altitude for the propellant burned.
2. `jammed-throttle`: steps. Speed at ignition as a formula, the propellant left, the lowest setting that still works.
3. `farthest-divert`: method not named; needs landing-guidance. Lean limit and thrust limit, whichever bites first (lean in about 70% of the variants).
4. `tighten-the-scale`: diagnosis. What to change in the loss so the landing isn't short.
5. `fix-one-thing`: engineering call; needs probability-noise. Which of three errors to spend money on.
6. `fly-the-optimum`: written. Why the cheapest landing shouldn't be played back.

`exercises` gains `probability-noise`. `ignition-from-start` tidied. Minutes 85 to 135 (the tool says 110, which leaves out about 25 minutes at the simulator).

## booster-recovery

**Stops**
1. "The sequence of maneuvers": the existing stop on the boostback, now with a formula to enter.
2. "Why an entry burn?": the greatest dynamic pressure on a ballistic way down, from reentry's peak deceleration. New text, with numbers beside the simulation's (the formula leaves gravity out and comes out low; the text says so).
3. "The payload price": the Δv lost to a reserve. The derivation that was in the text is now the answer.

**Practice**
1. `finish-the-reserve`: half done. Landing Δv, then the propellant for the whole trip home.
2. `what-the-webcast-shows`: diagnosis; needs delta-v-budgets. The thrust during an entry burn from speeds read off a screen.
3. `size-the-entry-burn`: steps. Speed allowed by a pressure limit, propellant, then a heating limit (which adds something in about half the variants).
4. `arrive-without-drift`: method not named. What body lift can make up if the stage has to arrive without sideways speed.
5. `can-it-come-home`: engineering call; needs staging. Propellant to spare after a return to the pad (short in about 43%).
6. `legs-or-tower`: engineering call. Legs against hovering in front of a tower (legs win in about 42%).
7. `work-on-the-landing-burn`: written. How much a harder landing burn could save, and where to look instead.

Objectives sharpened (sizing the reserve and the entry burn, reach of the steering). `exercises` gains `rocket-equation` and `delta-v-budgets`. `reserve-dv-loss` tidied. Minutes 36 to 100.

## entry-guidance

**Stops**
1. "Rolling the lift vector": the vertical lift a glide needs. The derivation is now the answer.
2. "Choosing the drag chooses the range": the ground covered while a little speed is lost. The integral follows from it.
3. "Tracking a drag profile": the heating ceiling on drag, in full. The text had only the proportionality.

The paragraph on pitch in the Starship section is now an ordinary stop-and-think, without a formula.

**Practice**
1. `time-to-reverse`: half done. When to roll over to the other side.
2. `how-far-is-a-glide`: steps. Drag on a glide, range, the number, the bank for a nearer runway.
3. `two-piece-profile`: method not named. Whether the second piece of a profile breaks the airframe's limit (it does in about 30%).
4. `this-pass-or-the-next`: engineering call; needs circular-motion. Which pass reaches the runway (none in about half).
5. `pinch-point`: steps. The narrowest place in the corridor, the heaviest vehicle that fits, a hotter nose for more cargo.
6. `cargo-in-the-nose`: method not named; needs rotational-dynamics. The heaviest cargo the forward flaps can hold.
7. `why-reverse`: written; it was there already.

Two objectives extended and the Starship one sharpened. `exercises` gains `circular-motion` and `rotational-dynamics`. `range-constant-drag` tidied. The worked example says why it starts where it does. Minutes 33 to 110.

## Not done

- No stop on body lift in `booster-recovery`: the figure's caption gives the answer away.
- No stop on the reversal in `entry-guidance`: the existing question there is a better one without a formula.

## Unsure

- `cargo-in-the-nose` and `legs-or-tower` use made-up numbers of a plausible size. The first says in its prompt that the real ones aren't published. The second names no vehicle.
- `what-the-webcast-shows` takes 914 kN and 3,050 m/s for one engine high up, the values the lesson's simulation uses.

## Elsewhere

Nothing.
