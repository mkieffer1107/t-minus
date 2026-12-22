# fig-math-mechanics: looked at in every state

This group is finished: all nineteen figures are done, in both themes.

Nineteen figures (25 files). Each was photographed in its first state on a desktop (1280 px) and a phone (390 px), put through a sweep of every control, and then set to the states a curious reader would try. Pictures are in the scratch directory, not kept. I drove the figures with a scratch copy of `tools/shots.ts` that steps one figure through a list of states in one run and prints its readouts.

When the first twelve were read, `shots.ts --dark` still photographed the light theme. It has been repaired since, and the section "Dark theme" at the end was made with pictures that are really dark.

## rocket-anatomy (preflight, anatomy-of-a-rocket)

**Looked at:** the first state, wide and phone; all eleven parts selected with the skin on, and with it off; skin off and pulled apart, from the engines and from the nose; the payload, avionics, vacuum engine, grid fins, engines and legs in that state; the dark theme; close-ups at 4× of the floor strip, the interstage and the nose.

**The drawing agrees with the words.** Nine bells, four legs, four grid fins; the oxygen tank above the kerosene tank with its feed line running down through it; helium bottles in the oxygen tanks; the vacuum engine's bell inside the interstage; each name inks the part it names, in both views. The floor strip has a tick every meter and a stronger one every ten. The drawing's stations give 47.7 m of first stage with interstage, a 13.1 m fairing of 5.2 m and 70 m in all.

**Every number, against AUTHORING §9 and the lessons.** 549 t, 70 m, 7,607 kN, 94% (518.5/549 = 94.4%); 411 t in 25.6 t (94.1%); 107.5 t in 4 t (96.4%); 22.8 t and 17.5 t, 3–4% of liftoff mass (3.2 to 4.2%); 348 s against 311 s (11.9%, "about 12% more"); 981 kN; 7,607/(282 × 9.80665) = 2.75 t/s ("about 2.8 t"); 40% of 845 = 338 kN against 28 t × 9.81 = 275 kN, so the stage cannot hover; oxygen 2.36/3.36 = 70%; stages part 3 s after cutoff; 2 km/s to 7.8 km/s. All agree.

**Changed (`_anatomy-data.ts`):**

1. The oxygen tank's card listed "Thermal Engineering" and "Structures & Materials". The lesson's last think-block uses this very card as its example of a part that belongs to several specialties, and names three: thermal, structural, and "a propulsion problem, because it feeds the engines". Added **Propulsion**.
2. Payload: "Inside the fairing", over a sentence that names a crew capsule as one of the payloads. A capsule has no fairing around it. Now "Inside the fairing (a crew capsule flies without one)".
3. Engines: "9 × ≈845 kN = 7,607 kN at liftoff" (9 × 845 = 7,605) → "9 × 845 kN ≈ 7,607 kN at liftoff", as RULINGS asks for a rounded factor.
4. "−183 / °C" and, on a phone, "3 / km/s" were split across two lines. No-break spaces in those and in "2 km/s" and "7.8 km/s".

The consistency report's one item for this figure (the size of the landing deck) was already settled: the grid fins' card says "about the size of a football field", as the lessons do.

**Lesson:** its sentences about the figure are all true of it (eleven parts from nose to engines, near half of the skin, joints). No change needed.

## projectile-coast (mechanics, `vectors-kinematics`)

**States looked at**: 18 at 1280 px and the same 18 at 390 px: the first one; both ends of each slider; 2,500 m/s at 60° (the highest arc) and at 45° (the longest), before and after the fall; 500 m/s at 0°, 20° and 60°; just before, at and just after the top; near the sea and at splashdown; playing and played out; the arrow dragged up, down and to the middle.

**Wrong, and changed** (`src/widgets/mechanics/projectile-coast.tsx`):

| What the reader saw | Change |
|---|---|
| At splashdown, where every press of Coast ends, "493 km" was printed through the label vₓ. | The distance moves up a line while vₓ is there. |
| At the top of the arc, the moment the lesson is about, vₓ was printed through "apogee 114 km", and the orange arrow hid the blue one. | vₓ stays under the arrow until the booster is clearly falling, and the blue arrow is drawn last, so the figure shows that only vₓ is left. |
| At 500 m/s the drag handle covered the apogee's label ("apoge●80 km"). | The label starts to the right of the handle when the handle is in its way. |
| At 2,500 m/s and 45° the green arrow and v_y ran through "real sea level", and the velocity arrow touched the axis numbers. | That label moves left along its line when the arrows reach it; the picture is 14 px taller. |
| At 500 m/s the label vₓ sat on the booster; "cutoff" crossed the altitude axis on a phone. | vₓ keeps at least 11 px from the booster; "cutoff" moved 5 px. |
| On a phone the subscripts of vₓ and v_y stayed small while the letter grew. | The subscript is set in proportion to its letter. |
| In the caption a line began with ", no air". | "constant g," is kept together. |

**Recomputed** (g = 9.81, 70 km): 2,200 m/s at 25°: vₓ 1,993.9, v_y 929.8, apogee 114.06 km, 247.3 s, 493.0 km, curve 19.1 km. 2,500 at 60°: 308.9 km, 471.7 s, 589.6 km, 27.3 km. 500 at 60°: 79.56 km, 171.5 s, 42.9 km, 0.14 km. 2,000 at 30°: 121.0 km, 448.6 km, 15.8 km. The figure prints the same. Dragging to (1,200, 1,466) m/s gives 1,890 m/s at 51°, as it should, and stops at 2,500 m/s, 60° and 0°.

**Lesson**: its sentences about the figure (press Coast; the blue arrow never shrinks; the dashed line is where the sea is) are true. Nothing left.

## free-body-rocket (mechanics, `newtons-laws`)

**States looked at**: 26 at 1280 px and at 390 px: the first one; each slider at both ends; 30° (the angle the lesson asks for); 0°, 5°, 8°, 10°, 15°, 18°, 20°, 25°, 44°, 45°, 60°, 70°, 85°, 86°, 88° and 90°, with full and lowest throttle, with full, half and empty tanks, with and without drag; on the pad with too little thrust; slowing down in flight.

**Wrong, and changed** (`src/widgets/mechanics/free-body-rocket.tsx`; only the places of labels, no number and no arrow):

| What the reader saw | Change |
|---|---|
| At 30°, the angle the lesson tells the reader to set, "γ = 30°" was printed over the rocket's skin, and "12.3 m/s²" over the tip of the component across the path. | Below 45° the angle stands to the right of the rocket's nose; the size of the acceleration goes under the tip of the component. |
| From 3° to about 20°, "mg cos γ" was printed over "weight 5,384 kN". | "mg cos γ" stands to the right of its arrow's tip. |
| Near level flight, "drag … kN (drawn ×5)" ran along the rocket's nose. | It starts at the nose and runs to the right. |
| Near level flight at low throttle, "thrust 3,043 kN" ran over the nozzle and the tail. | It ends at the arrow's head. |
| Straight up at full thrust on a phone, "thrust 7,607 kN" touched the bar of thrust below it, and "weight 5,384 kN" the nozzle (the first state of the figure). | The thrust label stands beside the foot of its arrow, the weight label 5 px further from the nozzle. |
| With too little thrust, the size of the acceleration was crossed by the dashed path line. | It goes to the left of that line. |

**Recomputed** (g₀ = 9.80665, 7,607 kN, 549 t with 411 t to burn, as in AUTHORING §9): at 30°, along 8.953 and across 8.493 m/s², together 12.34; level with 400 kN of drag 13.13 and 9.81, together 16.39; 100% burned 5.62 g, 45.3 m/s²; 45°, half burned, 200 kN: 14.6 and 6.93, together 16.2, crew 2.20 g. All as printed. "71% of the thrust": 5,384/7,607 = 70.8%. "about 8%": 914/845 kN per engine = 8.2%.

**Lesson**: "Drag the propellant burned slider", "5.6 g at 100% burned", "Set the flight-path angle to 30°" all happen as written. Left: the big acceleration reads 4.0 in the picture and 4.05 in the readout (4.049, both rounded correctly).

## discrete-rocket (mechanics, `momentum-impulse`)

**States looked at**: 24 at 1280 px, the same at 390 px: the first one; 1, 2, 3, 4, 8, 20, 30 and 64 pieces; 0.5, 1.5, 3 and 9 times your mass; before, during and after the throwing; one throw of everything.

**Wrong, and changed** (`src/widgets/mechanics/discrete-rocket.tsx`):

| What the reader saw | Change |
|---|---|
| After the last throw with many small pieces, which the caption asks for, "limit 13.9 m/s" was printed under the end of the curves, with the orange and blue lines running through it; with 50 kg of propellant too. | The limit's label stands at the left end of its line, where no curve ever comes. |
| On a phone "you + sled" was printed over the person; on a wide screen it touched them. | The two lines start to the right of the person. |
| 50 kg cut in four read "4 × 13 kg" (52 kg). | Three figures: "4 × 12.5 kg", "64 × 4.69 kg". |

**Recomputed** (sum of 10μ/M against 10 ln m₀/m_f): 4 pieces of 75 kg 11.468 against 13.863, short by 17.3%; 64 pieces 13.689, 1.3%; 20 pieces of 45 kg 21.165 against 23.026, 8.1%; one piece of 50 kg 3.333 against 4.055, 17.8%; 4 × 12.5 kg 3.854, 5.0%. The figure prints all of these. The amber pieces (the caption said "yellow"; see "Dark theme") are the ones thrown when the sled is faster than 10 m/s, as it says.

**Lesson**: the example (1.88, 2.31, 3.00, 4.29; 11.5; 7.5 for a single throw; the dashed line at 13.9) agrees with the figure. Left: in the first state "all thrown: 11.5 m/s" crosses the dashed curve; the toolkit clears the line behind the letters, so it reads well.

## gravity-well-energy (mechanics, `gravitation`)

**The Moon**: this figure has no Moon in it, only the Earth (`MU_EARTH`, `R_EARTH` from the toolkit). No file in `src/widgets/math`, `mechanics` or `preflight` mentions the Moon, and in all of `src/widgets` the only number for the Moon's μ is `MU_MOON` in `lib/math.ts` (searched for 4.90…e12, 4,902 to 4,905, and the mass ratios 0.0123 and 81.3).

**States looked at**: 19 at 1280 px and at 390 px: the first one; dropped from rest, circular and escape speed at 0, 400 and 2,000 km; 2, 5, 9, 9.8, 10, 10.4, 10.7, 10.85 and 12 km/s; the lesson's sounding rocket (100 km, 3 km/s); the pointer on the plot.

**Wrong, and changed** (`src/widgets/mechanics/gravity-well-energy.tsx`):

| What the reader saw | Change |
|---|---|
| On a phone the blue well ran through the word "kinetic", and the GEO line through "ε = 0: free of the Earth", in every state. | Both labels clear the lines behind their letters, as the plot's other labels do. |
| Just below escape speed (10.82 to 10.85 km/s at 400 km) the verdict was a height like "5.3 × 10⁷ km", a third of the way to the Sun, worked out as if the Earth were alone. | Above a million km: "peaks over a million km up". |
| Caption: "at √2 times that it reaches zero and never comes back down": a level does not come down. | "it reaches zero, and the craft never comes back down". |
| At 12 km/s from 2,000 km the orange energy line ran through the letters "GEO" at the top of the plot. | The energy axis goes up to 36 (it was 30), so the name stands above the highest energy the sliders can reach, +24.4. |

**Recomputed** (μ = 3.986 × 10¹⁴, R = 6,371 km): 400 km: 7.673 and 10.851 km/s, ε −29.43, peak 7,171 km; 100 km at 3 km/s: ε −57.10, 610 km (the lesson's 610); 9 km/s: −18.37, 15,330 km; 10 km/s: −8.87, 38,570 km; 2,000 km at 12 km/s: +24.38, keeps 6.98 km/s. All as printed.

**Lesson**: "Pick a starting altitude and a speed" and "Set the speed to the escape speed and the coast never ends" happen as written.

## oscillator-resonance (mechanics, `oscillations`)

**States looked at**: 17 at 1280 px and at 390 px: driven at ζ = 0.02, 0.10, 0.50, 0.70 and 1.50, with the drive at 0.05, 0.5, 0.7, 0.9, 1 and 3 times the natural frequency; free decay at ζ = 0.02, 0.1, 0.3, 0.5, 0.9, 1 and 1.5; the pointer on the plot.

**Wrong, and changed** (`src/widgets/mechanics/oscillator-resonance.tsx`):

| What the reader saw | Change |
|---|---|
| Free decay: the dashed "decaying envelope" did not contain the motion. At ζ = 0.5 the motion ran up to 0.12 outside it at the start, and at 0.9 it lay outside it all the way down. The dashed curve was e^(−ζωt); for a mass released from rest it has to be e^(−ζωt)/√(1 − ζ²). | The factor is in. Checked at six values of ζ from 0.05 to 0.99, in steps of 1/2,000 of a period: the motion never leaves the envelope and touches it to better than one part in 10⁷. At light damping nothing visible changes (0.5% at ζ = 0.1). |
| Above critical damping ω_d/ω_n read "0", a frequency that does not exist (the root is imaginary). | It reads "none"; at exactly ζ = 1 it is still 0. |
| Caption: "the lighter damping is, the taller". | "the lighter the damping, the taller". |

**Recomputed**: gain 5.171 and lag 10.73° at ζ = 0.02, r = 0.9; 1.891 at ζ = 0.1, r = 0.7; 0.1246 at r = 3; peak 25.005 at ζ = 0.02; cycles to 10% 1.165 at ζ = 0.3. All as printed. The lesson's "25 times for ζ = 0.02" is what the figure shows.

**Lesson**: "turn the damping down, sweep the drive frequency, and watch the peak grow" happens. Its envelope e^(−ζω_n t) is the same one without the constant in front, which is what the lesson needs for the ratio of two swings; no change there.

## isothermal-adiabatic (mechanics, `thermo-processes`)

**States looked at**: 10 at 1280 px and at 390 px: the first one; γ at 1.1 and 1.67; V₂/V₁ at 1.2, 2 and 10; the corners of both sliders; the pointer on the plot.

**Wrong, and changed** (`src/widgets/mechanics/isothermal-adiabatic.tsx`):

| What the reader saw | Change |
|---|---|
| With the pointer on the plot the readout gave four numbers for two curves (0.2500, 0.1436, 0.1938, 0.1005): the two shaded areas were counted as curves of their own and answered with their last value. | The areas are drawn as areas. The pointer reads two numbers, one per curve. |
| On a phone the volume axis carried only "5" and "10". The start, V/V₁ = 1, had no number, though the caption says both gases start at (1, 1). | Every whole number from 1 to 10. |

**Recomputed** (isothermal ln r; adiabatic (1 − r^(1−γ))/(γ − 1)): γ = 1.4, r = 2: 0.693, 0.605, T 0.758, p 0.379 (the lesson's 0.38); γ = 1.67, r = 10: 2.303, 1.173, 0.214, 0.0214; γ = 1.1, r = 10: 2.303, 2.057, 0.794, 0.0794. All as printed.

**Lesson**: both things it asks the reader to do happen: the adiabatic curve drops below the other, and with a higher γ the two move further apart.

## taylor-approximation (math, `approximations`)

**States looked at**: 24 at 1280 px and at 390 px: the four functions; orders 1 to 3; the operating point at both ends and at 0.05, 0.5 and 1; steps of 0, 0.1, 0.24, 0.26 and 0.4 and both ends.

**Wrong, and changed** (`src/widgets/math/taylor-approximation.tsx`):

| What the reader saw | Change |
|---|---|
| "Within 1% for x from −0.25 to 0.25" for sin x ≈ x, while the error at 0.25 is 1.05%. The limit is 0.2441. The test for the band had a slack of 0.0001 on top of the 1%, and the walk outwards took coarse steps; of 612 settings of function, point and order, 209 printed a limit off by at least one in the last figure. | The band ends at the last x that is really within 1%: "−0.24 to 0.24". Now 0.24 reads 0.97% and 0.26 reads 1.14%. The slack is used only to step over a point where the exact value is zero and no percentage means anything. |
| "within 1%" hung over the side of every narrow band. | Beside the band when it does not fit inside. |
| The letter "a" was printed on the curve, and on a phone the moving point covered it at small steps. | On the free side of the curve: below a rising one, above a falling one. |

**Error recomputed** (the task asks for three settings): sin x, 1st order, step 0.8: 0.7174 against 0.8000, 11.5% (printed 12%); step 2: 0.9093 against 2, 120%; cos x, 3rd order about 1.5, step 0.8: −0.6663 against −0.6648, 0.23%; eˣ, 2nd order about 1.5, step −2: 0.6065 against 4.4817, 639%; (1+x)⁻², 3rd order about 0.5, at x = −0.5: 4.0000 against 2.1564, 46%. All as printed.

**Lesson**: the problem `small-angle-limit` answers 14.0° (0.245 rad) for 1%, from the first neglected term; the exact limit is 0.2441 rad, 14.0° too.

**Left**: at the first state the two points nearly touch and hide the red gap between them. It really is that small there (0.08), and it opens as the caption says.

## euler-phasor (math, `complex-numbers`)

**States looked at**: 11 at 1280 px, 4 at 390 px: the first one; phase 0, ±90, 180, −180 and −45°; amplitude 0.2 and 1.2; spinning, after 1.3 and 3.3 s.

**Wrong, and changed** (`src/widgets/math/euler-phasor.tsx`):

| What the reader saw | Change |
|---|---|
| The title said "A spinning phasor". The lesson brings the figure in as "the arrow is A e^{j(ωt + φ)}" and two paragraphs later defines the phasor as the factor that "doesn't change with time". | "A spinning arrow and its two shadows", and "arrow" in the key too. |
| With the phase at 180° the angle read −180°. | 180°. |
| In the key, "z = A∠(ωt + φ)" was drawn with a tiny substitute for ∠, which the typeface lacks. | "z, the arrow: length A, angle ωt + φ". |

**Recomputed**: A = 1.2, φ = −45°: 0.85 − 0.85j; A = 0.2, 30°: 0.17 + 0.10j; one turn in 2 s is ω = π rad/s. As printed.

**Left**: at the smallest amplitude the dashed line to the right-hand curve runs through the letters "Re". Any other place for them is crossed at some other angle.

## matrix-transform-grid (math, `linear-algebra`)

**States looked at**: 21 at 1280 px, 19 at 390 px: the five presets and the identity; both arrows equal, opposite, nearly in line, both zero; the corners of the sliders; an arrow tip dragged by the pointer.

**Wrong, and changed** (`src/widgets/math/matrix-transform-grid.tsx`):

| What the reader saw | Change |
|---|---|
| The hat of x̂ in "Ax̂" stood to the right of the x. The typeface cannot put a combining hat over an x. | The hat is set over the letter. |
| After **Flip**, which the lesson asks for twice, "Ax̂" was printed on the rocket. | Each name stands past the tip of its arrow, on the side away from the other arrow. |
| "Line the two arrows up", says the caption, and the two names were then printed on each other. | The same rule sets them on opposite sides. |
| With a short column beside a long one (a = 0.5, b = 3) the grid lines ended inside the frame, as if the plane had an edge. | The lines are long enough to leave the frame. |
| A tip dragged to the top left corner went under the matrix and could not be picked up again. | The arrows are drawn over the matrix. |

**Recomputed**: 1.5 × 1 − 0.5 × 0.5 = 1.25; rotation 1.00; flip −1.00; squash 1 × 1 − 2 × 0.5 = 0; a = −3, b = c = d = 3: −18. As printed. **Lesson**: everything it says about **Flip** (−1, 0), det −1, areas unchanged, holds.

**Left**: with a = −3 and c = 3 together the name "Ax̂" touches the matrix in the corner.

## eigenvector-finder (math, `eigenvalues`)

**States looked at**: at 1280 px, the four matrices at 14 directions each, the eigenvector lines shown for all four, the arrow keys, the End key, and v at 5° and 174° on the shear (69 in all, then 11 more after the last two edits). At 390 px, 38 of those 69 (the machine was overloaded and the run broke off), then 6 more.

**Wrong, and changed** (`src/widgets/math/eigenvector-finder.tsx`):

| What the reader saw | Change |
|---|---|
| **A false result.** On the **Shear**, 26 of the slider's 360 directions turned both arrows green and said "an eigenvector", with λ anywhere from 0.88 to 1.14 (at 5°: "Av = 1.09 v"). A shear has one eigenvalue, 1, and one eigen-direction. The figure accepted any direction whose image was turned by less than 1°, and a shear turns all directions near its own by less than that. | It says so only on the eigen-direction itself, where the snap puts v exactly. At 5° it now reads "not this direction". |
| The arrow keys stuck on every eigen-direction (45°, 45°, 45° …) because the slider snapped back from 2° away, and the End key threw it to 0°. | It snaps on the way in only. Keys now go 45, 46, 47 …, and End gives 360°. |
| For λ = −1 the angle read "−180.0°". | "180.0°". |
| "unit circle" was printed over "v" at 0° for every matrix, and "λ = 3.00" stood on its own dashed line. | The circle is named in the corner; a climbing line has its name underneath. |
| At the opening angle the ellipse ran through the letters "Av", and with the lines shown so did the dashed one (item 4 of `math-1-last-look.md`). | The names "Av" and "v" stand where they stood and break the lines behind them, as the plots' labels do. |

**Recomputed**: symmetric, v = (0.94, 0.34): Av = (2.22, 1.62), 16.2°; eigenvalues 3 and 1, 2 and −1, 1, and none for the rotation. As printed. **Lesson**: two directions for the symmetric matrix and none for the rotation, as it says.

## ode-first-order-response (math, `first-order-odes`)

**States looked at**: 21 at 1280 px and at 390 px: both ends of the three sliders; start equal to, just under and just over the steady state; falling and rising; τ = 2, 2.8, 3, 3.2, 3.3 and 3.4 s, where the 3τ mark nears the edge.

**Wrong, and changed** (`src/widgets/math/ode-first-order-response.tsx`):

| What the reader saw | Change |
|---|---|
| In the first state "63% of the gap closed" lay across the curve. | The names stand under a climbing curve and over a falling one. |
| At τ = 3.2 s "steady state" was pushed onto the curve and under the 95% point, unreadable. | It keeps its place. |
| With the start equal to the steady state it still read "95% of the way at 4.49 s". | "no gap". |

**Recomputed**: 80 − 60/e = 57.9; τ ln 20 = 4.49 s and τ ln 100 = 6.91 s at 1.5 s; 60/0.3 = 200 per s; from 60 to 20: 20 + 40/e = 34.7. As printed.

**Left**: on a phone at τ = 0.3 s the marks τ, 3τ and 5τ stand so close that the 5τ line touches the "3τ".

## ode-root-locations (math, `second-order-odes`)

**States looked at**: 16 at 1280 px, 8 of them again after the edits, 4 at 390 px; then a probe over 198 settings (ζ from −0.2 to 1.5, ωₙ from 0.5 to 3) that reports a line through a label or two labels on each other.

**Wrong, and changed** (`src/widgets/math/ode-root-locations.tsx`; places of labels, one word):

| What the reader saw | Change |
|---|---|
| In the first state and most others the names (ωₙ, ω_d, −ζωₙ, θ) lay on a line of the triangle, on the dashed circle or under a cross. | Each name stands beside its own line, at every size of the triangle, with a rim of the ground's color where it must cross one. |
| The dashed circle and the crosses struck out the numbers of the axes ("2j", "−2"). | The numbers are drawn over the circle, and one that a cross or a name would cover is left out. |
| At a small ωₙ the arc of θ was larger than the triangle it belongs to. | θ is drawn only where it fits. |
| At ζ = 1 the readout named an "Envelope time constant", though nothing oscillates. | "Time constant". |

**Recomputed**: ζ = −0.2, ωₙ = 2: 0.40 ± 1.96j, doubles in 1.73 s; ζ = 0.7: −1.40 ± 1.43j, 0.71 s; ζ = 1.05: −1.46 and −2.74, 0.69 s; ζ = 1.5: −0.76 and −5.24, 1.31 s; ωₙ = 3, ζ = 1.5: −1.15 and −7.85, 0.87 s; the first minimum of the opening response, −0.44 at 1.62 s. As printed.

**Lesson**: line 228 now says "The first panel", as asked, and on a phone the panels do stand one above the other. Every sentence about the figure is true. **Left**: near ζ = 1 the dashed envelope starts far above the plot (a factor 7 at 0.99). That is right.

## frequency-and-step-response (math, `forced-response`)

**States looked at**: 10 at 1280 px, 12 at 390 px, then 4 wide after the edits: ζ from 0.05 to 1.5, the drive from 0.5 to 10 times ωₙ.

**Wrong, and changed** (`src/widgets/math/frequency-and-step-response.tsx`):

| What the reader saw | Change |
|---|---|
| The green band had no name. The settling time is measured by it. | "±2%", under its right-hand end. |
| At ζ = 0.9 the figure read "Overshoot 0.0%" and "peak 1.00", while the lesson says a little overshoot hangs on until ζ = 1. | 0.15%, 0.01%, "under 0.01%", and "none" from ζ = 1 up; the peak is labeled 1.002, and not at all when it is under 0.1%. |

**Recomputed** with my own integration: settling at ζ = 0.05, 0.2, 0.3, 0.5, 0.7, 0.85, 0.9, 0.95, 1, 1.2, 1.5: 76.0, 19.6, 11.2, 8.08, 5.98, 4.19, 4.70, 5.26, 5.83, 7.92, 10.65; peaks 1.854, 1.527, 1.372, 1.163, 1.046, 1.0063, 1.0015, 1.0001; gain and lag at (ζ 0.2, 0.8) 2.076 and 41.6°, (0.7, 1.41) 0.453 and 116.6°, (1.2, 0.5) 0.707 and 58.0°, (0.9, 3.01) 0.103 and 146.1°. As printed.

**Left**: at ζ = 1.5 and Ω = 10 ωₙ the gain, 0.0097, is half a pixel under the lowest number of its axis; the dot is still drawn.

## state-phase-portrait (math, `state-space`)

**States looked at**: 14 at 1280 px (the five presets, the corners of both sliders, equal and nearly equal eigenvalues, the door closer of the lesson), 5 with the dot dragged (on the saddle's stable line and just off it, both top corners), 6 at 390 px.

**Wrong, and changed** (`src/widgets/math/state-phase-portrait.tsx`; places of labels):

| What the reader saw | Change |
|---|---|
| In every state the top row of arrows ran through "x(0) = (1.50, 0.00)" like a line through a word. | The arrows leave room for it, and an eigenvector line that passes is broken behind it. |
| Steep eigenvector lines and the arrows ran through their own names ("λ = −2.62", "λ = −2.00"). | The name stands clear of its line at any slope, and the arrows leave room. |
| With two nearly equal eigenvalues (k/m = 0.9, c/m = 1.9) both names went to the same side, one on the other line. | The second stands on the other side of the pair. |
| Dragged to the top left corner, the dot covered its own coordinates. | They move to the other corner while it is there. |

**Recomputed**: −0.30 ± 1.38j; −0.38 and −2.62; 0.78 and −1.28; 0.20 ± 1.40j; 0.45 and −4.45. As printed. **Lesson**: the trajectories run clockwise and cross the axis vertically, the saddle's stable line leads to the origin, and a start beside it is carried off: all as written.

## integrator-orbit-drift (math, `numerical-integration`)

**States looked at**: 13 at 1280 px, 3 at 390 px: 8 to 500 steps, 1 to 30 orbits, e from 0 to 0.7, the 12 steps the caption and the lesson ask for, the hover box.

**Wrong, and changed** (`src/widgets/math/integrator-orbit-drift.tsx`):

| What the reader saw | Change |
|---|---|
| Euler's spiral ran through both gray notes, at 200 steps and 30 orbits several times. | The notes stand under the picture. |
| "Dashed: true orbit": no dashed orbit was to be seen, since RK4's blue circle covered it. | It is drawn on top. |
| The central body was a dot in RK4's blue. When RK4's own dot had left the picture (12 steps, e = 0.3), RK4 seemed to have ended in the middle. | The body is gray. |
| At 12 steps and e = 0.7, where the caption sends the reader, only RK4's error was in the plot: Euler's (3,900%) and leapfrog's (1,300%) were above its top. | The axis goes to 10² instead of 10. |
| In the first state Euler's end point was cut by the frame. | The view is 2.4 wide instead of 2.3. |

**Error recomputed** (the task asks for three settings; I did twelve, with my own program): 60 steps, 8 orbits: 0.7109, 1.762 × 10⁻⁵, 2.958 × 10⁻⁵ (printed 71%, 1.8 × 10⁻⁵, 3.0 × 10⁻⁵); 12 steps: Euler gone after 2.8 orbits, 8.67%, 1.34%; 200 steps, 30 orbits: 0.703, 1.60 × 10⁻⁷, 2.43 × 10⁻⁷; 100 steps, e = 0.5, 30 orbits: 8.96 × 10⁻⁴, 1.08%. The others agree too. RK4's energy falls on every single step of a circular orbit, as the caption says.

**Lesson**: "RK4 visibly spirals inward while leapfrog stays on a closed ring" at 12 steps, "clearly better at 200 steps", "raise the eccentricity and all three suffer": all happen.

## fourier-harmonics (math, `fourier`)

**States looked at**: 9 at 1280 px, 5 at 390 px: 1, 2, 3, 7 and 15 harmonics; pulses of 0.05, 0.25, 0.5 and 1 s.

**Wrong, and changed** (`src/widgets/math/fourier-harmonics.tsx`): the axis name "|spectrum| ÷ its value at 0 Hz" left the frame by 2 px at both widths. That plot is 206 px high instead of 190, and the name fits.

**Recomputed**: the peaks 1.273, 1.200, 1.188, 1.181 and 1.179 for 1, 2, 3, 7 and 15 terms, so the overshoot settles at 9% of the jump, as the lesson says; stems 1.273, 0.424, 0.255; nulls at 20, 4, 2 and 1 Hz. As printed.

## pendulum-linearization (math, `nonlinear-linearization`)

**States looked at**: 11 at 1280 px, 5 at 390 px, dragged with a finger there: starts at 0.2, 0.7, 2.5, 3.0, −3.2 and 4.4 rad, one over the top, damping 0, 0.15 and 1, both equilibria.

**Wrong, and changed** (`src/widgets/math/pendulum-linearization.tsx`):

| What the reader saw | Change |
|---|---|
| Without damping, half of the linear model's dashed curve was solid, like the real pendulum's: its second lap filled the gaps of the first. | The closed loop is drawn once. |
| The label "start (…)" lay over the dot in the top left corner, and the dot could not be picked up through it. | The label is under the dot's layer and moves to the other corner while the dot is there. The dotted line at −π no longer runs through it. |

−c/2 = −0.075 was already printed with three decimals when I came to it.

**Error of the linear model recomputed** (the task asks for three settings): start 0.7, c = 0.15: 0.057 rad (printed 0.06); 2.5, 0.15: 2.257 (2.26); 2.5, 0: 4.800 (4.80); 2.5, 1: 1.354 (1.35); 0.2, 0.15: 0.0013 (0.00). Eigenvalues −0.075 ± 0.997j, and 0.928 and −1.078 upright. As printed.

**Lesson**: the four things it asks the reader to do happen as written. **Left**: from a start beyond ±π the pendulum falls over the other side and settles at ±2π, outside the picture; only the plot against time shows it.

## noise-averaging (math, `probability-noise`)

**States looked at**: 14 at 1280 px, 3 at 390 px: N = 1, 4, 10, 25, 100, 159, 160 and 200; σ = 0.3, 1.5 and 3; new noise three times; the hover box.

**Wrong, and changed** (`src/widgets/math/noise-averaging.tsx`):

| What the reader saw | Change |
|---|---|
| "true value" was printed among the dots and could not be read; "average" lay among them too, and vanished from N = 160 up. | Both are in a legend over the plot, with the two kinds of dots, which had no names ("in the average", "not used"). |
| The band ±σ/√N, which the caption and the lesson tell the reader to watch, could hardly be seen under the dots. | It is drawn over them, with an edge. |
| Inside the window the hover box listed the same reading twice. | Once. |
| The average is a blue line, and its number was orange like the dots. | The number is black. |

**Recomputed**: σ/√N = 0.300, 0.150, 0.119, 0.106 and 0.600. As printed. The simulated scatter lies within its own chance error of 1/√N. **Lesson**: the average settles, the band closes in, and "New noise" sends the average elsewhere, as it says.

## Two items from the last-look reports, and the missing test

- `taylor-approximation.tsx`: the exact value is now read out in the orange of its curve, and the approximation in black (it was the other way round, with the approximation in the exact curve's color).
- `oscillator-resonance`: the envelope has its test. The two formulas are now a small exported function, `freeDecay`, which the figure calls; nothing it draws has changed. The test checks at five dampings that the motion never leaves the envelope and that it touches it. The old formula fails it.

## Dark theme

All nineteen figures, each in its first state and in the states where it draws something different: about ninety states, wide, always beside the light picture of the same state. The rocket, the eigenvector figure and noise-averaging were seen on a phone in the dark as well. One fault, in the rocket, and one word.

**rocket-anatomy: black parts turned light.** The interstage, the legs, the skirt around the engines and the other carbon parts are drawn a step darker than the painted tanks. The step was made by mixing in 20% of the ink, and at night the ink is off-white: the black interstage became the lightest thing on the rocket (54, 55, 53 between tanks of 22, 23, 23). In `src/widgets/preflight/rocket-anatomy.tsx`:

- Old, for each of the five face tones: `color-mix(in srgb, var(--anatomy-top) 80%, var(--anatomy-hi))`
- New: `light-dark(color-mix(in srgb, var(--anatomy-top) 80%, var(--anatomy-hi)), color-mix(in srgb, var(--anatomy-top) 40%, black))`, written once as `carbon(tone)`

The interstage is now 6, 6, 6 at night, black between two dark gray tanks, with its bright outline. The light picture has not changed by a single pixel (two states compared). Like the other figures that use `light-dark()`, it needs a browser from the middle of 2024 or later.

**discrete-rocket: "yellow" was true in the dark only.** The caption says "Pieces drawn in yellow are moving forward". At night they are yellow; on paper the same series color is a brownish ochre. "Pieces drawn in amber" fits both; lagrange-points and link-budget-calculator already call a color of nearly the same shade amber. One lesson speaks of these pieces too, in a file that is not mine: `content/01-mechanics/02-vectors-kinematics.md`, line 279, "this is why some of the pieces turn yellow late in the burn" → "this is why some of the pieces turn amber late in the burn".

**Right as they are (17):**

- projectile-coast: velocity orange, v_x blue and v_y green, as the caption says; the path, the ground and the dashed real sea level can all be read
- free-body-rocket: thrust, weight and drag keep three colors, in the arrows and in the bars below
- gravity-well-energy: orange level and blue well, as the caption says; the Earth's band is faint and has its name
- oscillator-resonance: the motion and its envelope, the resonance curve and the dashed one it is compared with
- isothermal-adiabatic: the two curves and the two shaded areas under them
- taylor-approximation: red gap and green band, as the caption says
- euler-phasor: orange arrow, blue and green shadows; the two curves are pale and can be seen
- matrix-transform-grid: orange and blue arrows, as the caption says; the turned-over square still changes color
- eigenvector-finder: both arrows turn green on an eigenvector, as the caption says
- ode-first-order-response: the curve, the dashed line of its first slope and the steady state
- ode-root-locations: the "grows" half is a dark red, and the labels clear the lines on both halves
- frequency-and-step-response: the ±2% band is faint and has its name
- state-phase-portrait: the field of arrows, the path and the names of the eigenvector lines
- integrator-orbit-drift: three methods in three colors, the central body gray, the dashed true orbit on top of RK4's
- fourier-harmonics: the dashed target and the sum
- pendulum-linearization: filled and open equilibrium points, and the dashed linear model
- noise-averaging: the four kinds of mark in the legend, and the band around the true value

Not reached: nothing.
