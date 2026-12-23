# math-3: numerical-integration, lab-code-integrators, laplace-transform, fourier

All four finish with 0 errors and 0 warnings and 0 things to fix in `try.ts`. `arith.ts` is clean on every new problem with numbers in it. Every new problem except the written ones was solved again from its prompt in a spec, with the likely wrong ways. Nothing was looked at in the browser.

## numerical-integration (minutes 42 → 100)

**Stops with a formula:** one Euler step on the decay; total error after a time T from an error C·Δt² per step; the longest step for which Euler's decay doesn't grow; |1 + jωΔt|. Two ordinary thinks stay.

**Practice**
1. `half-a-step-behind`, half done: how many meters Euler is behind in free fall.
2. `how-far-off`, no method named: longest step allowed, from two runs and the method's order.
3. `flipping-gimbal`, diagnosis: a printout that changes sign, then the longest step that wouldn't.
4. `bending-mode-in-euler`, steps, needs second-order-odes: a damped mode under Euler.
5. `which-modes-stay`, a call: which modes a real-time simulation can afford.
6. `month-in-orbit`, no method named, needs gravitation: the step for a month in orbit, from a table of drifts.
7. `choose-an-integrator`, existing, written.

**Text:** the stability section was over the length limit, so there's a new heading, "Oscillations, and choosing a step". The formula x_n = x_0(1 − Δt/τ)^n came out of the prose because it gave away `euler-n-steps`; its derivation is in that problem's solution. Objective 2 now says to use a method's order to judge how far off a run is.

## lab-code-integrators (75 → 130)

The code steps and their checks are byte for byte what they were.

**Stops with a formula:** the fraction of amplitude RK4 loses in a cycle; combining two runs for a better answer. Both come after the last lab step of their section, so nothing needed for a step is hidden. For the same reason the order formula p = log₂(…) is still derived in the text.

**Practice** (six)
1. `count-the-steps`, half done: a loop that takes one step too many.
2. `pick-the-stepper`, a call: Euler or RK4 at a fixed step.
3. `wrong-slope`, steps: the order left when k3 is built from k1.
4. `predict-the-climb`, steps, needs gravitation: how fast Euler lifts an orbit.
5. `drag-or-integrator`, no method named: is the decay in the run real?
6. `perfect-energy`, written: energy is conserved exactly and the orbit is wrong. A list was changed in place.

**Text:** objective 4 now adds "and tell either one from real physics". `rk4-drift-smaller-step` no longer hands over its argument in the prompt.

## laplace-transform (44 → 95)

**Stops with a formula:** the transform of e^(−at); the transform of a derivative; X/F for the mass, spring and damper; the chain from gimbal command to pitch.

**Practice**
1. `gauge-after-shutdown`, half done: what a lagging gauge reads after shutdown.
2. `pole-oscillation-frequency`, existing.
3. `valve-then-pump`, steps: thrust after two lags in a chain, and what a faster valve buys.
4. `pick-the-sensor`, a call: the quickest of four that also reads true.
5. `hard-over`, no method named, needs rotational-dynamics: time from a gimbal fault to an abort.
6. `damper-or-strut`, no method named, diagnosis, needs second-order-odes: has the stiffness changed? (0 in 48% of variants)
7. `cancel-the-pole`, written: a zero placed on an unstable pole.

No objective was changed.

## fourier (45 → 90)

**Stops with a formula:** b_k for the square wave; the fraction of power in harmonic k; the transform of a pulse. The symmetry think stays an ordinary one.

**Practice**
1. `what-the-peaks-leave`, half done: rms left once the shaft's peaks are gone.
2. `quiet-thruster`, steps: harmonics of a pulsed thruster, then a pulse length that leaves the solar arrays alone.
3. `moving-peak`, no method named, diagnosis: an aliased peak traced to its true frequency from two shaft speeds.
4. `shock-recorder`, needs first-order-odes: the true height of a shock the recorder was too slow for.
5. `switching-near-a-mode`, no method named, needs forced-response: a harmonic near a mast's resonance.
6. `one-filter-enough`, a call: can one first-order filter meet both limits?
7. `sharp-edges`, existing, written.

Objectives 3 and 4 were extended, to say what a recorder will miss and to choose a cutoff.

## Not done, and why

- The square wave's two stops stand close together, with one sentence and the integral between them. They ask for different things, so I kept both.
- The gain |H(f)| and the scaling rule in fourier are still derived in the text. Four stops seemed enough.
- The cover-up method in laplace is explained in the text, and the practice uses it instead of a stop.

## Needs somebody else

- fourier's practice needs first-order-odes and forced-response, and its only prerequisite is complex-numbers. They come earlier in the course and the text already leans on them, but a reader who jumps ahead can unlock the practice without them. I didn't change `prereqs`.
- The minutes follow the brief's formula and come to about double what they were.

## Less sure of

- In the lab, "the orbit's coefficient is about four times the oscillator's" comes from my own numerical runs (4.007), and isn't derived.
- `how-far-off` accepts a reader who takes the gap between two runs as the whole error of the first in 31% of variants. For a fourth-order method that's nearly true.
- `gauge-after-shutdown` accepts "the true pressure, one time constant ago" in 44% of variants. It's a fair approximation.
- `pick-the-sensor` is won by sensor A in 45% of variants, B in 36% and C in 20%.
- `voice-lint` still has two flags in numerical-integration and two in laplace-transform ("names an equation with no formula nearby"), all on sentences that were there before.
