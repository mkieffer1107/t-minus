# fig-math-mechanics: editor's report

Every item in the proofreader's report is settled below: 9 fixed in the figures, 3 left with a reason, and 3 lesson sentences given with exact replacements (2 from the report, 1 found while checking the 2.8 t/s number). I edited only files on my list, plus a new test file, `tests/qa-fig-math-mechanics.test.tsx`.

Files changed by me: `src/widgets/mechanics/free-body-rocket.tsx`, `src/widgets/math/taylor-approximation.tsx`, `src/widgets/preflight/_anatomy-data.ts`, `src/widgets/mechanics/oscillator-resonance.tsx`, `src/widgets/mechanics/gravity-well-energy.tsx`, `src/widgets/math/integrator-orbit-drift.tsx`, `src/widgets/math/pendulum-linearization.tsx`, `src/widgets/mechanics/isothermal-adiabatic.tsx`.

## The items the summary named

### 1. free-body-rocket: "thrust < weight: no liftoff" shown where it is false (fixed)

**Reproduced.** The condition was `netAlong < 0 && angle > 87`, with `netAlong = thrust − drag − weight·sin γ`. Rendered:
- Throttle 72%, drag 100 kN: T/W reads 1.02, yet the label said "thrust < weight: no liftoff".
- Throttle 40%, 50% burned: the rocket is flying, yet the label said "no liftoff".

**Also wrong, in the one state where "no liftoff" is true.** That state is on the pad: nothing burned, no drag, throttle under 71%. There the readouts still came from F = ma without the pad's push: "Along the path −1.49 m/s²", a downward acceleration arrow, and "Crew feel 0.848 g". A rocket that does not lift off sits still. Its crew feels 1 g, which is the lesson's own case: 03-newtons-laws.md l.147, "Standing on the pad, n = 1". AUTHORING §7 rule 9 covers exactly this state ("none: thrust below weight").

**Changed (free-body-rocket.tsx).**
- Moved `short` up. Added `held = short && angle > 87 && burned === 0 && drag === 0` (on the pad, unable to lift off).
- In that state only: `aAlong = 0`, `aAcross = 0`, `gLoad = 1`. Everything downstream follows: the readouts, the inset arrow (zero length, not drawn) and "0.0 m/s²".
- The label is now two short lines at the same place, so the longest one still fits on a 375 px phone:
  - line 1: `thrust < weight:`, or `thrust − drag < weight:` when there is drag
  - line 2: `no liftoff` when held, otherwise `slowing down`
- Each is true in its state. Short means thrust − drag < W sin γ ≤ W. With something burned or with drag, the rocket is in flight and its along-path acceleration is negative.

**Not changed:** the look, the controls, and every state where the net force is positive. Rendered after the change:

| State | Label | Readouts |
|---|---|---|
| Default | none | Crew 1.41 g, 4.05 m/s² |
| Pad, 60% | "thrust < weight: / no liftoff" | Along the path 0, Crew feel 1 g |
| 72%, drag 100 | "thrust − drag < weight: / slowing down" | |
| 40%, 50% burned | "thrust < weight: / slowing down" | |

**Lesson:** no sentence quotes these states.

### 2. taylor-approximation: legend and caption false where a term is zero (fixed)

**Reproduced** for every function and every slider operating point (a script copied the figure's own `taylor` and band code):
- sin x about 0: order 2 equals order 1, with the same band ±0.248. The legend said "parabola (2nd order)" over a line.
- cos x about 0: order 3 equals order 2 (band ±0.660). The legend said "cubic (3rd order)".
- Even where the new term is not zero, "the band widens" is not a rule. Of the 242 other sin/cos cases (slider grid of 0.05, orders 1→2 and 2→3), the band gives ground on one side in 26 and is narrower overall in 22. It never fails for exp or (1+x)⁻² (164 cases). Two examples:
  - sin a = 0.05, order 1→2: −0.262…0.258 becomes −0.170…0.318.
  - sin a = 1.3, order 2→3: width 1.66 becomes 1.32.
- Cause: in those cases the lower order gains from a cancellation between the first two omitted terms on one side.

**Changed (taylor-approximation.tsx).**
- `ORDER_NAME` is replaced by `orderName(fn, a, order)`. It names the polynomial by its last nonzero term, testing the coefficient against 1e-9.
- The legend is unchanged where the term is not zero: "tangent line (1st order)", "parabola (2nd order)", "cubic (3rd order)".
- Where it is zero it reads "2nd order: still the tangent line" (sin about 0) or "3rd order: still the parabola" (cos about 0).
- Caption, old: "Raise the **order** and the green band (within 1%) widens."
- Caption, new: "Raise the **order** and the green band (within 1%) usually widens, but not when the new term is zero: sin x about 0 has no x² term, so its second-order approximation is still the tangent line."
- The rest of the caption is unchanged. The lesson's think-block just above (01-approximations.md l.219) explains why the x² term is missing, so the figure's default now demonstrates it.

**Lesson:** l.222 ("watch the tangent line and the parabola peel off the curve") is still true. No change needed.

### 3. Anatomy figure: "About 2.7 t of propellant burned every second" (fixed)

7,607 kN / (282 s × 9.80665) = 2.751 t/s, which is 2.8 to two figures. That agrees with:
- 01-units-estimation.md l.245 and l.294, where "about 2.8 t/s" is the course's own example of an honest estimate;
- 02-vectors-kinematics.md l.106;
- the anatomy lesson's own burn-time check (l.206): 411 t / 2.75 t/s ≈ 150 s.

**Changed (_anatomy-data.ts):** "About 2.7 t of propellant burned every second" → "About 2.8 t of propellant burned every second".

**A third lesson says 2.7.** content/03-propulsion/01-thrust.md l.386 has 9 × "about 300 kg/s". That is within that lesson's stated uncertainty, but it is the one 2.7 left in the course. Recommended replacement in the lesson list below.

### 4. oscillator-resonance: "Cycles to fall to 10%" counted undamped periods (fixed)

**Reproduced.** The code was `ln 10 / (2πζ)`. That is the time for the envelope to fall to 10%, measured in undamped periods 2π/ωₙ. The lesson's cycle (09-oscillations.md l.204–208, and the `decay-cycles` problem) is a cycle of the ringing, 2π/ω_d, which keeps e^(−2πζ/√(1−ζ²)) per cycle.

**Changed (oscillator-resonance.tsx):** `cycles10 = (Math.log(10) * wd) / (2 * Math.PI * zeta)`, with `wd = √(1−ζ²)` (already computed in the figure). The label is unchanged and now true. Values:

| ζ | old | new |
|---|---|---|
| 0.1 (default) | 3.66 | 3.65 |
| 0.3 | 1.22 | 1.17 |
| 0.5 | 0.733 | 0.635 |
| 0.9 | 0.407 | 0.178 |

At ζ ≥ 1 it still reads "no oscillation". The ω_d/ω_n readout beside it says how the count relates to the plot's undamped-period time axis.

**Lesson:** no sentence quotes this number.

### 7. gravity-well-energy: "Raise the speed from zero" while the figure opens at circular speed (fixed)

**Reworded, not re-defaulted.** The default (400 km, circular, ε −29.4 MJ/kg) is the second row of the lesson's table just above the figure, so it is worth keeping.

**Changed (gravity-well-energy.tsx):**
- Old: "Raise the **speed** from zero. … Try the first two buttons: at circular speed …"
- New: "Press **Drop from rest**, then raise the **speed** from zero. … Try the other two buttons: at circular speed …"

This supersedes the proofreader's "first two".

## The other items

### 5. Lesson: 02-vectors-kinematics.md l.139, "press play" (lesson change, below)

The button reads "▶ Coast". The figure caption now says "press **Coast**".

### 6. Lesson: 07-forced-response.md l.328, "on the right … on the left" (lesson change, below)

Confirmed in the code. The two columns are `flex: 1 1 280px` and wrap. On a phone the step response sits below the magnitude and phase plots, so "on the right" is false there.

### 8. discrete-rocket: "yellow" for C.s4 (left)

- It is ochre (#a96d0a) in the light theme and gold (#e8b84a) in the dark. It is the only other colour a piece can have besides the orange of the backward pieces, so "yellow" picks them out unambiguously.
- 02-vectors-kinematics.md l.277 relies on the same word.
- A truer colour would mean changing the theme tokens (not my files) and the lesson.
- Checked: at the defaults the last (4th) piece really does move forward, at +1.47 m/s.

### 9a. integrator-orbit-drift: "71%" next to "1.8 × 10⁻⁵" (left)

Both are true and unambiguous. The percent sign appears only at 1% and above. Below that the bare power of ten is the same fraction |ΔE/E₀| that the plot's log axis shows, with its ticks written the same way (10⁻⁴, 10⁻⁶…). This is a choice of format, not an error.

### 9b. integrator-orbit-drift: "escaped" whenever r > 12 (fixed; the proofreader's sample missed it)

**Ran every slider state.** That is steps 8–500, e from 0 to 0.7, 30 orbits, all three methods. Of 3,873 stops at r > 12, 1,868 had ε < 0: still bound, so "escaped" was false. Examples:
- leapfrog, 10 steps, e 0.4: ε = −0.0045
- Euler, 20 steps, e 0: ε = −0.058
- RK4, 12 steps, e 0.3, 30 orbits: ε = −0.051

**Changed:** `lost = r < 0.03 ? "fell in" : energy(s) >= 0 ? "escaped" : "flung out"`. The `Run` type and its comment are updated. "fell in" was checked too (r < 0.03 lies inside the drawn central body). The defaults are unchanged: 71% / 1.8 × 10⁻⁵ / 3.0 × 10⁻⁵.

**Lesson:** it does not use the word.

### 10. pendulum-linearization (both fixed)

- **Eigenvalue readout tone.** Hanging with c = 0, the eigenvalues are ±1j. The readout was red ("bad"), while the drawing beside it marks the hanging point "stable" and the lesson says "an oscillation that neither grows nor dies".
  - Changed: `tone={about === "hang" ? (c > 0 ? "good" : "warn") : "bad"}`.
- **Time axis.** "time (scaled by √(L/g))" → "time (in units of √(L/g))". "Scaled by" can be read as multiplied by.

### 11. oscillator-resonance: "a heavily damped reference (ζ = 0.5)" (fixed)

- In the standard light/critical/heavy vocabulary, "heavy damping" means overdamped (ζ > 1), and ζ = 0.5 is underdamped.
- The slider also goes to 1.5, where the reference is the lighter curve.
- Changed: "a heavily damped reference" → "a well-damped reference" (peak 1.15×, so true at any slider setting).

### 12. isothermal-adiabatic: "keeps the isothermal gas hot" (fixed)

"keeps the isothermal gas hot" → "keeps the isothermal gas at its starting temperature". The lesson says "keeps T fixed" (12-thermo-processes.md l.128). The formulas are unchanged and were rechecked: W_iso = ln r, W_ad = (1 − r^(1−γ))/(γ−1), T₂/T₁ = r^(1−γ), p₂/p₁ = r^(−γ).

## The proofreader's wording changes, re-read

Kept:
- ode-first-order-response: two colons split into two sentences.
- discrete-rocket: "forwards" → "forward".
- projectile-coast: "press play" → "press **Coast**".
- _anatomy-data: "droneship" → "ship at sea".

Superseded: gravity-well-energy, "Try the first two buttons" → "Try the other two buttons" (see 7).

Amended: _anatomy-data grid fins, "smaller than a football pitch" → "smaller than a football field". Swapping a soccer pitch (≈105 × 68 m) for an American football field moved the claim onto the edge:
- The deck is about 91 × 52 m (300 × 170 ft).
- That is smaller than the field with its end zones (360 × 160 ft), but as long as and wider than the 100-yard playing field.
- Now: "toward a landing deck about the size of a football field". This matches 11-gnc/01-gnc-architecture.md l.31 ("about the size of a football field") and 05-landing-guidance.md l.30 ("roughly the size of a football field").

## Lesson sentences that need changing (I did not edit content/)

1. **content/01-mechanics/02-vectors-kinematics.md l.139**
   - Old: "In the figure, set the velocity at cutoff, press play, and watch what each component does."
   - New: "In the figure, set the velocity at cutoff, press Coast, and watch what each component does."
2. **content/02-math/07-forced-response.md l.328**
   - Old: "The step response on the right and the peak of the magnitude plot on the left are two views of the same pair of roots: the longer one rings, the taller the other's peak."
   - New: "The step response and the peak of the magnitude plot are two views of the same pair of roots: the longer one rings, the taller the other's peak."
3. **content/03-propulsion/01-thrust.md l.386** (recommended, so that the course has one number)
   - Old: "…and a Falcon 9 leaves the pad on nine Merlins that together get through about 2.7 metric tons of propellant every second."
   - New: "…and a Falcon 9 leaves the pad on nine Merlins that together get through about 2.8 metric tons of propellant every second."
   - 01-units-estimation.md l.245 already pairs "about 2.8 metric tons every second" with "300 kg/s for each of the nine engines", so the lesson's own 300 kg/s table still fits.

No other lesson or problem quotes a number I changed. I checked by grepping for 2.7 t, 2.75, "no liftoff", "escap", "cycles to", "heavily" and "10%".

## Tests

- `bun run typecheck`: clean (`tsc --noEmit`, no output).
- `bun test tests/widgets.test.tsx tests/qa-widgets-a.test.tsx tests/qa-widgets-b.test.tsx tests/qa-fig-math-mechanics.test.tsx`: 136 pass, 0 fail.
- No existing test covers these figures by name (grep of tests/), and none pinned the old behavior.
- New file `tests/qa-fig-math-mechanics.test.tsx` has 6 tests. Each fails on the old code and passes now. It renders the figures through their props and checks:
  - free-body-rocket, three states: pad, drag, flying;
  - the Taylor legends for all functions, and the band equalities that the caption now claims;
  - the integrator's "flung out" / "escaped" cases and its unchanged defaults;
  - the pendulum's tone at c = 0;
  - the anatomy flow, as 7,607 kN / (282 s·g₀) to one decimal.
- The oscillator's free-decay mode cannot be reached through props, so its new count was checked by hand (table above).
