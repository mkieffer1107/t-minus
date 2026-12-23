# gnc-2

Lessons 4, 5 and 6 of Guidance: `powered-descent`, `landing-guidance`, `convex-landing`. For each, `check` gives 0 errors and 0 warnings, `try.ts` has nothing to fix, voice-lint has 0 flags and spelling is clean. Every new numeric or formula problem was solved again from its prompt in a spec file, several by brute force (stepping the mass in the slow descent, searching for the farthest reachable ship, bisecting for the switch). I haven't looked at the pages in the app.

## powered-descent (38 → 95 minutes)

**Stops**
1. The ignition altitude (was a plain think).
2. The Δv of the burn, from the two jobs the engine's impulse has (new; the text used to do it).
3. Ordinary think, new: which mass goes in the formula, and which mistake you'd rather make.

The existing think on who can hover is unchanged.

**Practice**
1. `finish-the-last-tons`, half done: the fastest fall that a given reserve can stop, with the mass changing.
2. `ignition-delay-margin` (existing): the longest delay full throttle can recover from.
3. `heavier-than-usual`, method not named, needs aero-forces: a booster comes back with extra propellant, so it falls faster and brakes worse.
4. `how-good-a-clock`, steps: the window in altitude for a burn with no corrections; the window in milliseconds; the legs needed if the engine's start varies.
5. `hard-touchdown`, diagnosis from a record: meters of altimeter error on top of a late start, 0 in half the variants.
6. `slow-finish`, two limits, needs delta-v-budgets: how high a steady descent may begin, limited by the reserve or by the lowest throttle (about half each).
7. `light-it-higher`, written: a colleague wants to light 300 m higher at the same thrust.

**Objective changed:** the fourth now asks how early or late a burn may start. `exercises`: aero-forces added.

## landing-guidance (38 → 105 minutes)

**Stops**
1. The acceleration command from the four conditions (was a plain think).
2. The frozen loop's natural frequency, and the damping ratio with it (the text used to do it).
3. The time to go with no jerk (the text used to state it).

The think about solving again every cycle is unchanged.

**Practice**
1. `finish-at-the-gate`, half done: throttle for a target above the pad with a velocity that isn't zero.
2. `as-long-as-you-dare`, steps, needs powered-descent and rocket-equation: the acceleration planned for touchdown; the longest time to go for a booster that can't hover; what flying it costs in propellant.
3. `still-reach-the-ship`, engineering call under two limits (lean and thrust; about 57 and 43%): meters of reach to spare, negative in half.
4. `when-to-stop-listening`, method not named: when to freeze the law, given an altimeter's errors.
5. `shortest-tgo` (existing): the other end of the range, without steps.
6. `whose-clock-is-wrong`, diagnosis: the time to go the computer used, from one line of the record. 0 in half.
7. `gains-that-stay-gentle`, written, needs second-order-odes: a colleague holds the time to go at 10 s.

**Objectives:** the second and fourth sharpened. `exercises`: rocket-equation and second-order-odes added, state-feedback taken out, because the practice leans on the second-order loop and never on pole placement.

`constant-decel-tgo` (existing) now repeats stop 3, so it isn't in the seven.

## convex-landing (40 → 100 minutes)

**Stops**
1. The height at which to switch from minimum to full thrust (new, before the worked example, which finds the switch as a time and now checks it against this).
2. Ordinary think: a thrust and slack that the relaxation allows and the engine can't do (the text used to say it).
3. The rate of change of ln m (the text used to do it).

The two existing thinks are unchanged.

**Practice**
1. `finish-the-throttle-up`, half done: the switch for a booster that brakes even at its lowest thrust.
2. `annulus-midpoint` (existing).
3. `can-this-be-flown`: check a solver's table. A third of the variants can't be flown, a third are tight, and a third are loose but can be flown.
4. `shut-it-off`, engineering call, method not named: is it worth shutting down for the fall and paying for a restart? Negative in half.
5. `the-flat-floor`, steps: a cruder way to get a convex problem, its cost in propellant, and what it forbids.
6. `is-the-solver-fast-enough`, needs powered-descent, method not named: the slowest run, not the average, against the latest ignition. Negative in just over half.
7. `a-lander-beside-a-habitat`, written: set up a landing from a list of requirements, sort the limits into convex and not, and say what to do about the others.

**Objectives:** all four reworded so that each asks for something done. `exercises`: powered-descent in place of landing-guidance.

I didn't make a stop of the switching function in the collapsed derivation, because it's bookkeeping with vectors.

## Unsure

- All the new problems treat the mass as constant, and say so, except `finish-the-last-tons` and `slow-finish`.
- These numbers are suppositions of the problems, not data: the spread in an engine's start (40 to 120 ms), the altimeter's errors, a solver's run times, the propellant a relight uses, the cap at 760 kN, and the propellant reserves.
- `whose-clock-is-wrong` can also be solved on the vertical axis, which gives a quadratic with two roots. The root near the timer's value is the right one in every variant I tried.
- In `gains-that-stay-gentle` the 35 m, 12 m/s, 15 s, 2 m/s and 14 m/s come from my own integration.

## Elsewhere

- `prereqs.ts` asks for `aero-forces` among the prereqs of `powered-descent`. I left `prereqs` alone.
