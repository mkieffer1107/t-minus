# check-mechanics-2: work-energy, circular-motion, gravitation, rotational-dynamics

Solved blind, two variants of every new problem and every formula stop, before opening the files. All 76 checked answers agreed with the key at the first try, so there was no difference to settle. The four written problems were worked by hand too, and their rubrics and numbers hold. All four lessons end with 0 errors, 0 warnings, 0 voice flags, nothing for `try.ts` to fix, and `arith.ts` clean on the new problems (what it lists for two problems in work-energy is a change of unit within a line).

## work-energy: 18 agreed, 0 differed

Nothing changed. `energy-from-nowhere` uses the idea of the ordinary think just above it (the propellant's own kinetic energy), but with a finite burn and its own numbers, so I left it.

## circular-motion: 18 agreed, 0 differed

- `drift-without-wind`: somebody who does it exactly, with angular momentum in the inertial frame, and measures the drift along the ground gets up to 3.9 m less than the constant Coriolis acceleration gives. The tolerance was 3 m and is now 4.

## gravitation: 20 agreed, 0 differed

- `where-to-leave-from`: every variant's solution ended "Somebody does pay the tugs, though…, which is why ships leave from low orbit". For Jupiter and Saturn the low orbit had already won, so the "though" contradicted the line before it. It now belongs to Mars and Venus only.
- `what-the-air-took`: "a few thousandths of a newton" was wrong for the smallest variants (0.24 mN). Now "less than a hundredth of a newton", true for all.
- `launcher-on-the-moon`: a tug can't just wait 250 km up, and a reader who has just learned about orbits would ask. It now hovers on its engine.
- First stop (circular speed): the reply to √(2μ/r) said we'd meet that speed at the end of the lesson, which gave away the escape-speed stop. Reworded.
- Asteroid figures, which the author had from memory: a web search gives GM 4.892 m³/s² for Bennu and 30.0 for Ryugu, and a mass of 3.58 ± 0.18 × 10¹⁰ kg for Itokawa, so 2.4 ± 0.1. The prompt's "≈ 2.3" is inside that.

## rotational-dynamics: 20 agreed, 0 differed

- `aim-for-mars`: said there's enough air at 120 km to wreck a spacecraft, which overstates it. Now "where the air starts to be a danger to it".

## Doubts left

- `toppling-lander` promises drifts of up to several meters per second, more than a real lander would be designed for. The rigid, sideways-only model needs that much to tip. The arithmetic is right.
- `up-the-ramp`: in some variants the transporter is faster on the ramp at full power than it was on the level, because the level speed wasn't its top speed. Consistent, but a real one would be held to a lower speed.
- Stated minutes are 5 under the rule for work-energy, gravitation and rotational-dynamics. Left alone.
- Not looked at in a browser.
