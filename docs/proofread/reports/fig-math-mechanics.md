# fig-math-mechanics: report

I read all 25 files on my list (math, mechanics and the preflight anatomy figure). I compared each figure with the passage that shows it (grep `name="…"` in content/). For every readout I worked out the value at the default settings and compared it with the lesson. For the math helpers that was a bun scratch script importing the figure's own functions. For the orbit integrator it was a Python re-run of all three methods. I made 6 text fixes in 5 files. I changed no logic, numbers, layout or styling.

Checks:
- `bun run typecheck`: clean, with no errors in any file.
- `bun test tests/widgets.test.tsx tests/qa-widgets-a.test.tsx tests/qa-widgets-b.test.tsx`: 130 pass, 0 fail.
- No test or script quotes any text I changed (grep of tests/ and scripts/).
- `git diff` on my files shows only the six changes below.

## Math (src/widgets/math/)

- `_matha-second-order.ts`: read, nothing wrong. The class names ("growing (unstable)", "undamped", "underdamped", "critically damped", "overdamped") are right. I checked gain, phase lag, overshoot, resonant peak and the free response (both constants).
- `_matha-shared.tsx`: read, nothing wrong. `signed`, `pair` and `complexText` use a real minus, and the matrix label reads "A =".
- `_mathb-util.ts`: read, nothing wrong. `fx` shows "—" for non-finite values (a placeholder, not punctuation). The `classify2` names agree with the table in 08-state-space.md.
- `eigenvector-finder.tsx`: read, nothing wrong.
  - Defaults: v = (0.94, 0.34), Av = (2.22, 1.62), angle 16.2°.
  - The presets (Symmetric, One flips with λ = 2 and −1, Shear, Rotation) and "both arrows then turn green" (C.good) match the lesson.
- `euler-phasor.tsx`: read, nothing wrong.
  - "Press Spin" matches the button "▶ Spin".
  - The ∠ notation is introduced in the lesson (02-complex-numbers.md l.43).
  - Defaults: 30°, Re 0.87, Im 0.50, z = 0.87 + 0.50j, one turn every 2 s.
- `fourier-harmonics.tsx`: read, nothing wrong.
  - Peak of the sum: 1.273 with 1 harmonic, 1.188 with 3 (the default), 1.179 with 15. That is ≈ 9% of the jump, as the lesson's Gibbs passage says.
  - First null of the pulse spectrum: 1/w = 4.0 Hz.
  - "Number of harmonics" counts the fundamental as harmonic 1. 11-fourier.md l.38 now says the same.
- `frequency-and-step-response.tsx`: read, nothing wrong.
  - Defaults (ζ = 0.2, r = 0.8): gain 2.08, lag 41.6°, peak 2.55, overshoot 52.7%, settling 19.6/ωn.
  - The peak reads 1.00 at ζ = 0.70 and "none" at 0.71, which agrees with "past 0.7" and the lesson's "gone by ζ = 0.71".
  - There is a layout note under For the editor.
- `integrator-orbit-drift.tsx`: read, nothing certainly wrong. I simulated the defaults (60 steps per orbit, 8 orbits):
  - Euler's worst energy error is 71%, and it gains energy.
  - RK4: 1.76e-5, decreasing steadily.
  - Leapfrog: 2.96e-5, bounded.
  - At 12 steps RK4 spirals in (r 1 → 0.918) while leapfrog stays within 1.3%. At 200 steps RK4 (4.3e-8) beats leapfrog (2.4e-7).

  Every claim in the lesson holds. There are notes under For the editor.
- `matrix-transform-grid.tsx`: read, nothing wrong. The presets (Rotate 30°, Stretch, Shear, Flip, Squash) match the lesson. The default det is 1.25 and the area reads "×1.25". Column 1 is orange and column 2 blue, as the text says.
- `noise-averaging.tsx`: read, nothing wrong. The "New noise" button matches the lesson. The default prediction σ/√N is 0.300.
- `ode-first-order-response.tsx`: **1 fix.**
  - Caption: "…the curve stretches vertically but its shape never changes: it always covers 63% of the gap…" → "…but its shape never changes. It always covers 63% of the gap…".
  - Why: the sentence had two colons in a row ("…steady state: the curve … changes: it always…").
  - Checked: the defaults are initial rate 40.0 per s, 57.9 after one τ, 95% at 4.49 s and 99% at 6.91 s.
- `ode-root-locations.tsx`: read, nothing wrong. Defaults (ζ = 0.25, ωn = 2): roots −0.50 ± 1.94j, underdamped, ωd 1.94 rad/s, envelope τ 2.00 s.
- `pendulum-linearization.tsx`: read, nothing certainly wrong. "Linearize about" with "Hanging (θ = 0)" and "Inverted (θ = π)" matches the lesson. There are minor notes under For the editor.
- `state-phase-portrait.tsx`: read, nothing wrong. The "Inverted" preset matches the lesson. The defaults give eigenvalues −0.30 ± 1.38j, "stable spiral". (The title writes "mass–spring–damper" with en dashes while 08-state-space.md writes "mass-spring-damper"; the course uses both, so I left it.)
- `taylor-approximation.tsx`: read, no text changed. There is a behavior/wording item under For the editor. Defaults: exact 0.7174, approximation 0.8000, error 12%.

## Mechanics (src/widgets/mechanics/)

- `discrete-rocket.tsx`: **1 fix.**
  - Caption: "Pieces drawn in yellow are moving <em>forwards</em>" → "…moving <em>forward</em>".
  - Why: American usage, AUTHORING §3 rule 13 (scripts/spelling.ts maps backwards → backward and towards → toward). It was the only reader-visible "forwards" in my files.
  - Checked: the defaults match the lesson's example (11.5 m/s after the last throw, smooth limit 13.9 m/s, short by 17.3%). The limit line is dashed, as "the dashed curve" says.
- `free-body-rocket.tsx`: read, no text changed. There is a behavior item under For the editor.
  - Defaults: T/W 1.41, along the path 4.05 m/s², across 0, crew feel 1.41 g.
  - "71% of the thrust only holds the rocket up": 5,384 / 7,607 = 70.8% ✓.
  - At 100% burned it reads 5.62 g, as the lesson says.
  - "Gain about 8%": 914 / 845 ✓.
- `gravity-well-energy.tsx`: **1 fix.**
  - Caption: "Try the two buttons: at circular speed … and at √2 times that…" → "Try the first two buttons: …".
  - Why: the figure has three buttons ("Set circular speed", "Set escape speed", "Drop from rest"), and the sentence is about the first two.
  - Checked: the defaults (400 km, circular) are 7.67 km/s circular, 10.85 km/s escape, ε −29.4 MJ/kg (as the lesson's table says) and "peaks at 7171 km".
  - There is a note under For the editor.
- `isothermal-adiabatic.tsx`: read, nothing wrong. Defaults (γ = 1.4, ratio 4):
  - work: isothermal 1.39 p₁V₁, adiabatic 1.06 p₁V₁
  - T₂/T₁ 0.574 and p₂/p₁ 0.144, which agree with the lesson's 172 K / 1.4 bar example.
- `oscillator-resonance.tsx`: read, no text changed. Defaults (ζ = 0.1, r = 1): response 5.00× static, peak 5.03, Q 5.00, lag 90.0°. There is a formula item under For the editor.
- `projectile-coast.tsx`: **1 fix.**
  - Caption: "…set the booster's velocity at engine cutoff, then press play." → "…then press <strong>Coast</strong>."
  - Why: the button is "▶ Coast"; there is no "Play" control. Other captions name their buttons in bold ("Press <strong>Throw</strong>").
  - Checked: the defaults (2200 m/s, 25°) give vx 1990, vy 930, apogee 114 km, splashdown 493 km and curve drop 19 km.

## Preflight (src/widgets/preflight/)

- `_anatomy-data.ts`: **2 fixes.**
  - Grid fins, `does`: "…toward a landing deck smaller than a football pitch." → "…smaller than a football field."
    - Why: "pitch" is British usage. The course's other mentions are 11-gnc/01-gnc-architecture.md l.31 and 05-landing-guidance.md l.30 ("about/roughly the size of a football field").
    - The claim still holds: the deck is about 91 × 52 m, less in area than a US field's 110 × 49 m.
  - Payload, `facts`: "≈ 17.5 t if the booster lands on a droneship" → "≈ 17.5 t if the booster lands on a ship at sea".
    - Why: AUTHORING §3 rule 11 says to avoid company vocabulary. The glossary names this term "landing at sea", and its entry calls "drone ship" "the operator's name" (glossary-gnc-2.yaml l.157–162).
    - This lesson says "an uncrewed ship at sea" (l.69). The reader meets this figure in the course's second lesson, where "droneship" is never defined.
  - Checked against AUTHORING §9 and the lesson:
    - 22.8 t and 17.5 t; 3–4% of liftoff mass (3.2–4.2%) ✓
    - 107.5 t in a 4 t stage, 96% (96.4%) ✓
    - 981 kN; 348 s versus 311 s, "about 12% more" (1.119) ✓
    - 411 t in 25.6 t, 94% (94.1%) ✓; LOX ≈ 70% of the propellant (O/F ≈ 2.36 → 70.2%) ✓; −183 °C ✓
    - throttle to about 40% ✓; landing mass ≈ 28 t ✓
    - separation about 3 s after MECO ✓; 2 km/s → 7.8 km/s (lesson: 2.2 km/s, 7.8 km/s) ✓; fairing gone by T+3 min ✓
    - lower third (RP-1) and upper two-thirds (LOX) agree with the drawing (13.8 m and 22 m of tank)
    - one landing engine at 40% gives 338 kN against 275 kN of weight, so "cannot hover" ✓
    - the COURSE titles match content/course.yaml exactly
  - There is one number item under For the editor (2.7 t/s).
- `_anatomy-kit.ts`: read, nothing wrong. It holds geometry only and has no reader-visible text ("centre" appears only in identifiers and comments).
- `_anatomy-scene.ts`: read, nothing wrong. It holds geometry only and has no reader-visible text. The drawing agrees with the words:
  - 9 engines (centre plus a ring of 8), 4 legs and 4 grid fins at the diagonals
  - a floor strip ticked every 1 m with longer ticks every 10 m ("marked every meter")
  - the MVac bell inside the interstage
- `rocket-anatomy.tsx`: read, nothing wrong.
  - The title, caption, readouts, toggles and aria texts all match the lesson. The readouts are 70 m, 549 t, "7,607" kN and 94% of liftoff mass, which is the lesson's "roughly 94%". The lesson's "take the near half of the skin off and pull the vehicle apart at its joints" matches the "Take the skin off" and "Pull it apart" toggles, and there are eleven parts. The aria-live text is "Part n of 11: name".
  - I found no em dashes, exclamation marks, "Hopper" or British spellings in any visible string of the 25 files.

## For the editor

### Behaviors, formulas and numbers (not changed)

1. **free-body-rocket.tsx: the label "thrust < weight: no liftoff" shows in states where it is false.**
   - Condition: `short && angle > 87`, with `short = netAlong < 0` and `netAlong = thrust − drag − weight·sin γ`.
   - (a) Thrust > weight with some drag. Throttle 72%, nothing burned, γ = 90°, drag 100 kN: thrust 5,477 kN > weight 5,384 kN (the T/W readout says 1.02), but net = −7 kN, so the label claims "thrust < weight".
   - (b) Mid-flight. Throttle 40%, 50% burned (343.5 t), γ = 90°: thrust 3,043 < weight 3,369 is true, but the vehicle is already flying, so "no liftoff" is wrong. It decelerates instead.
   - Suggested fix (logic): show "no liftoff" only when burned = 0 and drag = 0. Otherwise show something like "thrust − drag < weight: slowing down".
2. **taylor-approximation.tsx: at its own default (sin x about a = 0) the order control contradicts the caption and legend.**
   - sin″(0) = 0, so the 2nd-order polynomial is identical to the 1st. Going from order 1 to 2 the green band does not widen, though the caption says "Raise the order and the green band (within 1%) widens". Meanwhile the legend says "parabola (2nd order)" over a straight line.
   - Likewise cos x about 0: the 3rd order equals the 2nd, so "cubic (3rd order)" labels a parabola.
   - The lesson explains just above (01-approximations.md l.218) why sin has no x² term, so this could be a teaching moment rather than a bug. The caption and legend should then allow for it.
   - Suggested fix: name the approximant by its actual degree, or add "(for sin x about 0 the x² term is zero, so order 2 adds nothing)" to the caption.
3. **_anatomy-data.ts, engines fact: "About 2.7 t of propellant burned every second".**
   - 7,607 kN / (282 s × 9.80665) = 2.751 t/s. The course quotes "about 2.8 t/s" in 01-units-estimation.md l.294 (as the model honest estimate) and "about 2.8 t of propellant every second" in 02-vectors-kinematics.md l.106.
   - This is a number, so I left it. Suggested fix: "About 2.8 t of propellant burned every second".
4. **oscillator-resonance.tsx: "Cycles to fall to 10%" counts undamped periods.**
   - Code: `Math.log(10) / (2π ζ)`.
   - 09-oscillations.md l.208 has each damped cycle shrink by exp(−2πζ/√(1−ζ²)), which gives ln 10·√(1−ζ²)/(2πζ).
   - The two agree at the default (3.66 against 3.65), but they part at larger ζ (the slider goes to 1.5, and the readout runs below ζ = 1):

     | ζ | figure | damped cycles |
     |---|---|---|
     | 0.3 | 1.22 | 1.17 |
     | 0.5 | 0.73 | 0.64 |
     | 0.9 | 0.41 | 0.18 |

   - Suggested fix: multiply by √(1−ζ²), or relabel it "Periods (2π/ωn) to fall to 10%".

### Figure against lesson (the lesson should change)

5. **02-vectors-kinematics.md l.139:** "In the figure, set the velocity at cutoff, press play, and watch what each component does." The button is "▶ Coast", so suggest "press Coast". The figure caption now says so.
6. **07-forced-response.md l.328:** "The step response on the right and the peak of the magnitude plot on the left". That is true on a wide screen, but on a phone the two plots stack. A neutral wording would be "The step response and the peak of the magnitude plot".

### Unsure / minor (left as they are)

7. **gravity-well-energy.tsx:** the caption opens "Raise the <strong>speed</strong> from zero", but the figure opens at circular speed (7.67 km/s), so the reader must press "Drop from rest" first. Either start at 0 (behavior) or reword, for example "Drop from rest, then raise the speed".
8. **discrete-rocket.tsx:** forward-moving pieces are C.s4, ochre #a96d0a in the light theme and gold #e8b84a in the dark. The caption and 02-vectors-kinematics.md l.277 call them "yellow", which reads as a stretch in the light theme. I left it because the lesson depends on the word.
9. **integrator-orbit-drift.tsx:**
   - The "worst energy error" readouts switch format: "71%" at 0.01 and above, but a bare fraction "1.8 × 10⁻⁵" below. A reader comparing the rows may read the second as 1.8 × 10⁻⁵ % rather than a fraction.
   - "escaped" is shown whenever r > 12, which in every case I tried also had E > 0.
10. **pendulum-linearization.tsx:**
    - The eigenvalue readout is toned "bad" (red) for the undamped hanging pendulum (c = 0, eigenvalues ±j), which is marginal, not unstable. Maybe "warn".
    - The axis "time (scaled by √(L/g))" could say "in units of √(L/g)".
11. **oscillator-resonance.tsx:** "a heavily damped reference (ζ = 0.5)": ζ = 0.5 is moderate damping. It is only "heavy" next to the default 0.1.
12. **isothermal-adiabatic.tsx:** "keeps the isothermal gas hot" is slightly loose, since the isothermal gas stays at its starting temperature. I left it.
