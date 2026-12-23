# math-2: first-order ODEs, second-order ODEs, forced response, state space

All four lessons pass `check` with 0 errors and 0 warnings. `try.ts` finds nothing to fix, every new numeric and formula problem was solved again from its prompt in a spec, and `arith.ts` is clean on the new problems. "New" marks a problem written for this pass.

## first-order-odes (minutes 40 → 100)

**Stops (4).** The temperature T(t), from ln y = −t/τ + C onward. The time to cover a fraction f of the gap. The time for a tank to empty, from "√h falls at a constant rate". How far a sensor trails a ramp (try x = rt − b).

**Practice**
1. `finish-the-rise-time`, new, half done: time constant from a data sheet's 10–90% rise time, then the wait for a given accuracy.
2. `read-from-ode`, existing.
3. `battery-warm-up`, new, steps: T(t) for a heated, leaking box; the smallest heater that's ready in time; whether the batteries survive a thermostat that sticks on (negative in about 23% of variants).
4. `when-is-it-empty`, new, method not named: draining tank from two readings; the diameter isn't needed.
5. `early-shutdown`, new, method not named, needs momentum-impulse: how early to send engine cutoff, with a dead time and a half-life.
6. `room-for-a-trip`, new, engineering call: trip setting for a turbine temperature with a lagging probe (negative in 24%).
7. `predict-the-thrust-trace`, new, written: prediction before a throttle test.

**Other changes.** The long last section was over the length limit, so the ramp part now has a heading of its own, "A sensor chasing a ramp". The worked ramp example keeps its whole derivation and now asks how the sensor gets to the steady lag. One objective added (allow for a lagging sensor), two sharpened. `exercises`: momentum-impulse.

**Left alone.** The rocket equation is still derived in full in the text here. The rocket-equation lesson later asks for that same integral at a stop, so a reader who remembers this page has seen it. I kept it because every derivation has to stay, and a second stop in that section would have been too much.

## second-order-odes (minutes 45 → 90)

**Stops (4).** The roots from trying e^{st}. The slow time constant 2ζ/ω_n for heavy damping. The constant B from the starting velocity. ζ from the logarithmic decrement.

**Practice**
1. `finish-the-knock`, new, half done: a camera kicked by stage separation.
2. `underdamped-release`, existing.
3. `soft-capture`, new, steps: critically damped docking ring; compression against time, its maximum, then a force limit against the travel available (negative in 36%).
4. `cold-valve`, new, method not named, a call: critically damped when warm, overdamped when cold; time to spare (negative in 51%).
5. `after-the-shake-test`, new, diagnosis from readings: cracked spring or leaking damper; answer 0 if the springs are fine (a third of variants).
6. `fastest-pitch-loop`, new, method not named, needs rotational-dynamics: rate gain when the gimbal limit sets the angle gain.
7. `stiffen-the-bracket`, new, written: doubling the stiffness doesn't shorten the ringing.

**Other changes.** Two objectives added. `exercises`: complex-numbers removed (nothing in the seven needs it on its own), rotational-dynamics added.

## forced-response (minutes 42 → 100)

**Stops (3).** The whole step response (which start does the transient have?). The overshoot from ζ. The frequency ratio of the resonant peak. The amplitude formula isn't asked for, because the oscillations lesson already asks for it.

**Practice**
1. `finish-the-step-test`, new, half done: settling to 1% from an overshoot and a peak time.
2. `spec-to-omega`, existing.
3. `sudden-start`, new, method not named, a call: a strut that passed a slow pull test, loaded at engine ignition (negative in 52%).
4. `chase-the-pitch-program`, new, steps: lag behind a ramp command; numbers; room between a floor and a ceiling on ω_n (negative in 27%).
5. `two-wheel-speeds`, new, method not named, needs circular-motion: imbalance force grows as speed squared (negative in 60%).
6. `short-burst`, new, needs first-order-odes: resonance that doesn't have time to build up (negative in 38%). Checked against the exact solution of the equation.
7. `quiet-at-both-ends`, new, written: two quiet shaker readings that place the resonance exactly at the pump's frequency.

**Other changes.** One objective widened (ramp forcing), one added (sudden loads and short bursts). `exercises`: first-order-odes and circular-motion added.

## state-space (minutes 45 → 105)

**Stops (3).** The velocity equation in state form. det(A − λI) for the mass, spring and damper (this was already a think). The weight of the growing mode for a rocket without fins, which is a short new passage and gives the saddle a number.

**Practice**
1. `finish-the-two-box-model`, new, half done: battery and plate; how long until temperatures can be believed.
2. `stuck-for-a-moment`, new, method not named, needs rotational-dynamics: gimbal stuck, then hard over; does the lean stay within its limit (negative in 48%).
3. `heater-that-hunts`, new, steps: the largest integral gain that doesn't swing; the period it has now; the quickest setting the heater can support.
4. `one-autopilot-for-the-climb`, new, a call: one pair of gains at three moments; answer 0 if unstable (a third of variants).
5. `mode-weights`, existing.
6. `one-late-reading`, new, method not named: a damper's coefficient from one reading late in the creep, using the slow eigenvector.
7. `it-was-coming-back`, new, written: a start near a saddle's stable line that looked stable.

**Other changes.** The passage on the growing mode has a new heading, "When one of the modes grows", because the section was over the length limit. `mode-weights` moved from after the recap to the end of the section that teaches it, so that a miss leads back there. One objective added. `exercises`: rotational-dynamics added.

## In all four

Existing `expression` problems have `symbols` or `lhs` where they help and a `catch` or two, and instructions such as "use `xs` for…" are gone. No existing id, answer or `##` heading was changed.

## Unsure of, or needs a decision

- **Minutes.** They follow the brief's formula and come out at about twice the old values. The same formula gives about 100 for the pilot, which says 65. If the pilot's figure is the one you believe, all of these want scaling down together.
- `heater-that-hunts` part 2: leaving out the plate's own heat leak is accepted in about a third of variants, because the leak is small. Part 1 catches that mistake.
- `mode-weights` (existing): using the slow mode alone is accepted in about 40% of variants. I left its numbers alone.
- Hardware numbers (docking speeds and forces, valve and bracket sizes, thermal capacities, the a and b of the pitch problems) are plausible round values, chosen to be sensible, and not taken from a source.
- `voice-lint` still flags a few older sentences in first-order-odes (6), forced-response (2) and state-space (3). They were there before and aren't mine to rewrite.

## Needed elsewhere

- `catch` answers can't contain `pi` (the check refuses it as an unknown symbol, though it's allowed in `answer`). I wrote the number out. Worth a line in AUTHORING.md §5 or a fix in `fieldKeys`.
- A `catch` whose answer is a bare number must be quoted (`answer: "1"`).
