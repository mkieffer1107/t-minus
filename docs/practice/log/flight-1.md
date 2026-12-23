# flight-1: atmosphere, aero-forces, max-q

All three finish with 0 errors and 0 warnings, 0 things to fix in `try.ts`, `arith.ts` clean on the practice problems, 0 voice flags. Every new problem was solved again from its prompt in a spec, with the likely wrong ways. Nothing was looked at in the browser.

## atmosphere (minutes 32 → 95)

**Stops with a formula:** dp/dh from the balance on a slab; p(h) for a constant temperature (the solution of the cooling equation is no longer printed just before it); the density ratio from the pressure ratio and two temperatures. The "half the mass" think stays an ordinary one. The line of the 7-kilometer rule that gave it away moved into its answer.

**Practice**
1. `finish-the-altimeter`, half done: height above a desert pad from two pressure readings.
2. `fairing-vents`, steps: derive dp/dt for a climbing rocket, its value, the fastest climb a satellite's limit allows.
3. `balloon-morning`, no method named, a call: is today's air inside the density allowance? (gas law)
4. `coast-to-altitude`, existing: burnout speed for a coast (work-energy).
5. `lost-hatch`, no method named, diagnosis: could trapped air have torn a hatch off? (fluids)
6. `venus-balloon`, no method named, needs thermo-gases: height of a pressure level, choosing a fair temperature.
7. `three-sentences`, written: a reply on drag at 300 km, the 1,000 K, and "most of the work is done".

**Exercises:** now fluids, thermo-gases, work-energy. first-order-odes came out: only the text uses it, not the seven.

**Not done:** the troposphere's power law stays in its collapsed derivation (a page of algebra beside the main line). No derivation for the Kármán line, which needs lift from the next lesson.

## aero-forces (34 → 90)

**Stops with a formula:** the force if the body stops all the air (the drawing moved below the stop, because it prints the answer); terminal velocity; q at terminal velocity from β. The units think now asks whether any other combination was possible.

**Practice**
1. `finish-the-parachutes`, half done: diameter of a capsule's main canopies.
2. `the-coefficient-box`, no method named: convert a C_D from the fairing's area to the body's.
3. `coefficient-comparison`, existing, written: its second wording is now a wind-tunnel number at Mach 0.3 offered for Mach 1.5.
4. `open-the-mains`, steps: load if the mains open at once, its size, how far to reef them.
5. `coast-down`, no method named, needs newtons-laws: C_D in flight from two radar speeds.
6. `fire-the-drogues`, a call with two limits, needs atmosphere: greatest height, or 0 if none will do (42% of variants).
7. `land-in-the-field`, a call with two limits: choose a parachute off the shelf, then its highest opening.

**Exercises:** atmosphere, newtons-laws.

**Not done:** the Reynolds number is still derived in the text. C_L is used in the text but no practice problem computes a lift.

## max-q (34 → 90)

**Stops with a formula:** q(h) at constant acceleration; the height of the peak; d(ln q)/dt for any climb.

**Practice**
1. `still-rising`, half done: is Max-Q ahead or behind, in percent per second?
2. `price-of-the-bucket`, no method named, needs delta-v-budgets: Δv cost of a throttle bucket.
3. `gust-at-any-height`, steps: N in terms of wind and speed, the height where it peaks (H/2, not H), its size.
4. `loadrelief-self`, existing, written: now also asks which measure you'd take first.
5. `uprated-engines`, a call, needs newtons-laws: margin to the tested q after a thrust increase.
6. `gauge-reading`, diagnosis: wind or steering, from a bending moment (0 in 40% of variants).
7. `wind-this-morning`, go or no-go: qα margin when the wind isn't the one the steering was written for.

**Exercises:** aero-forces, atmosphere, newtons-laws, delta-v-budgets.

## All three

- No objective was changed. Six new problems in each lesson.
- The existing expression problems have `symbols`, `lhs` and `catch` as needed, and no "write it as" instructions.
- The minutes follow the brief's formula, and come to about 95, 90 and 90. That's well above the pilot's 65, mostly because seven problems at levels 2 and 3 count for 52 to 55 minutes. Somebody should decide whether that's wanted.

## Less sure of

- `venus-balloon` uses the midpoint of the two temperatures and gives 53 to 58 km, where probes found about 50 to 55. The tolerance is 8%, which also admits a logarithmic mean temperature. I wrote the Venus temperatures and pressures from memory of the standard model atmosphere.
- `uprated-engines` scales the peak with the liftoff acceleration. That overstates the increase for a real rocket, and the prompt and solution say what the model is good for.
- The limits on fairing pressure drop (2.4 to 3 kPa/s), the drogue limits, the qα limits (90 to 130 kPa·degrees) and the ballistic coefficients under parachutes are realistic round values from memory, not from a cited source. They're presented as this vehicle's numbers.
- Apollo's and Orion's main parachutes are given as 25 and 35 m wide, also from memory.

## Needed elsewhere

Nothing has to change. The glossary entries for Max-Q, terminal velocity and scale height state the results the stops ask for, so a reader who hovers over the term sees the answer.
