# attitude: the last look (21 December 2026)

The batch is finished: all seven lessons with their drawings and problems, the glossary and the phone pages.

Read as finished pages, first line to last, then one variant of every problem worked before its solution, then the glossary. Every drawing's arrows were checked against the text by recomputing the projection from the SVG's own coordinates.

## rotations-3d
Read: all pages, the phone pages, all 8 problems, 3 drawings, 1 figure.
Changed:
- **"Order matters", first paragraph (wrong, and the reader is told to try it).** The book was to be turned "about one of its edges and then a quarter turn about the vertical", then the same in the other order, and "ends up sitting differently". It doesn't: a turn about a book edge moves with the book and a turn about the vertical doesn't, so both orders are R_z(90°)·R_x(90°) and the book ends the same way up. (Turned step by step in a small script: identical both ways.) Now "about its spine and then … about its bottom edge": in one order the book ends standing on its spine, in the other on its bottom edge.
- "Turns about a single axis": the three matrices R_x, R_y, R_z stood in one row 774 px wide in a 704 px column, so R_z was cut off on every screen. Now one under the other.
- "Yaw, pitch and roll": "Euler angles, which are three successive rotations" → "the angles of three successive rotations"; "the 3-2-1 sequence" → "the 3-2-1 sequence (axis z, then y, then x)", which was explained only in a hover text.
- Same section: "The product acts on that from the right, so the roll matrix gets it first" → "The three matrices act on that one at a time, the rightmost first, so…". R stands to the left of the column, and "acts from the right" means the opposite.
- Aside: Apollo had three gimbals "to save mass" → "to keep it small and simple". The design laboratory's memo of April 1963 (Hoag, E-1344) gives simplicity, size and reliability.
- Drawing `rotations-3d-yaw-pitch-roll.svg`: the head of the pitch arc lay exactly on the head of the y_b axis (the two made one blob); the arc now stops earlier. The z_b label of the second panel sat on the dashed "down" line; lowered.
Checked and right: the 3-2-1 matrix, both nose directions in "sequence A and B", the gimbal-lock matrix, the numbers in the two-triads drawing (its body axes are orthonormal and right-handed, and R turns one list into the other), the sense of all three curved arrows, the rings of the gimbal drawing.

## quaternions
Read: all pages, the phone pages, all 6 problems, 2 drawings, 1 figure.
Changed:
- "Axis and angle", first paragraph: on the page it read "That pair is the axis–angle representation description", because the glossary link shows the term's full name. Now "the axis–angle description".
- Worked example, last paragraph: the nose column (1 − 2(y² + z²), 2(xy + wz), 2(xz − wy)) arrived from nowhere. One clause added: it is the sandwich q⊗[0, x̂]⊗q* multiplied out. (Multiplied out by hand: right.)
- Problem `nose-rise`, solution: "Put the two pieces together with θ = 35° and v′ = (…)" read as if v′ were given; now "…together, with θ = 35°, and we get v′ = (…)". Answer unchanged.
Checked and right: the products of i, j, k, the multiplication rule, both sandwiches, Rodrigues' formula, the slerp derivation, the example's 120° about (−1, 1, 1)/√3, the turning sense and the half angles in both drawings (110° from v to v′, by way of the far side, for an axis pointing up).

## angular-velocity-kinematics
Read: all pages, the phone pages, all 6 problems, 2 drawings.
Changed:
- "Body rates aren't Euler-angle rates": the three Euler-rate formulas stood in one 722 px row and the last fraction was cut off at the page edge ("ω_y sin φ + ω_z cos"). Now stacked, one to a line.
- Same section: "The three axes … aren't perpendicular to one another" → "aren't all perpendicular to one another". The pitch axis *is* square to both of the others; only the vertical and the nose aren't, as the caption says.
- "Strapdown integration", last paragraph: "This is exact if…" pointed back over the paragraph about renormalizing. Now "The update is exact if…".
- Drawing `-coning`: (1) the label β sat on the dashed cone axis; arc moved out a little (radius 95 → 124) and the label put between the two axes. (2) The notes said pitch rate ~ sin Ωt, yaw rate ~ cos Ωt. Integrated numerically, those rates carry the nose around *left-handed* about its own direction, and the drawn arrow is right-handed. Now pitch rate ~ cos Ωt, yaw rate ~ sin Ωt, which goes the way the arrow does. Nothing in the text depends on which is which.
- Problem `one-step-update`, solution: in about 1 variant in 8 the vector-part formula was 33 px too wide for its box (very small sines print as powers of ten). Now on two lines. Answer unchanged.
Checked and right: the body-rate matrix, the inverse, Ṙ = R[ω×], q̇ = ½ q⊗[0, ω], a + b + ½ a×b, the 120° composite, the ⅔ coefficient, the bias arithmetic, and all three curved arrows in `-euler-axes` (yaw clockwise from above, i.e. right-handed about "down"; pitch nose-up; roll right-handed about the nose).

## inertia-tensor
Read: all pages, the phone pages, all 6 problems, 2 drawings.
Changed:
- Three displayed formulas ran past the edge of the column and lost their ends; each is now stacked, with the same content: the pitch and roll inertia of the test rocket (768 px; the "290 kg·m²" was cut), I_x′y′ (709 px), and the three ΔI of the worked example (753 px; the "−10" was cut).
- "Mass properties in flight": "because most of the vehicle is propellant" → "because so much of the vehicle is propellant". The next line gives the test rocket as 2,000 → 1,200 kg, which is 40%.
- Problem `hopper-wet-dry`, solution: the quotient printed one unit off in its last figure in 5 of 112 variants (2,669.1/6,400 = 0.4171; it is 0.4170). Now three figures. Answer unchanged.
Left: "measured on spin and swing tables" (moments of inertia are usually measured on a torsion pendulum; I had no time to look up whether anyone says "swing table"). The identity prints as a plain 1, because the font has no double-struck 1; the text says "With 1 for the identity", so it can be followed.
Checked and right: the sideways angular momentum m ω d_x d_y, the tensor, the kinetic energy, the table, both rocket inertias, the parallel-axis derivation, the eigenvalues, tan 2φ and the 0.51° toward the box, the 1.4°, both drawings (scale 72 px/m; L square to the ellipse at the tip of ω).

## eulers-equations
Read (second session, 22:05 on): all pages, all 7 problems, 2 drawings, 1 figure. Phone pages: see the end of this report.
Changed:
- **Three problems gave a satellite that can't exist.** For any body I₁ + I₂ − I₃ = 2Σm z², which can't be negative, so no moment is larger than the other two together. `gyroscopic-acceleration` broke that in 93% of its variants (the page showed 150, 540 and 1,140 kg·m²), `intermediate-growth` and `major-axis-wobble` in 47% (20, 50, 100). Each has a new line `require: i1 + i2 > i3`. Ranges, answers, units and tolerances are as they were; 1,540 and 620 sets of moments are left.
- "Which spins are stable", the worked number: "Try a box with moments of 30, 60 and 90 kg·m²" → "Try a thin flat plate with…". 30 + 60 = 90 exactly, so its thickness is zero; the numbers are right for a plate. Below it, "you can throw the box yourself" → "a box", since the figure's box is another body.
- Same section, the linearization: "On the left, Ω is constant, so ω̇₂ = ε̇₂ and ω̇₃ = ε̇₃" doesn't follow, because Ω is in neither. The constancy matters in the first line, and stands there now ("With Ω constant, that leaves ε̇₁ = 0"); the other is "On the left, ω₂ and ω₃ are just ε₂ and ε₃."
- Problem `major-axis-wobble`: "The same kind of satellite (…) is spun instead at…" pointed at another problem, which isn't there when this one comes up alone in a review or in mixed practice. Now "A box-shaped satellite with principal moments … is spun at … about axis 3."
- Rule box "Spin stabilization in practice": "Environmental torques in orbit (solar pressure, gravity gradient, magnetic) are mostly a few to a few tens of micronewton-meters" disagreed with attitude-actuators, where the gravity gradient alone gives 10 to 1,000 µN·m in low orbit. Now "In a high orbit the environmental torques, mostly from the pressure of sunlight, are a few to a few tens of micronewton-meters". Computed for geostationary orbit: sunlight 4 to 44 µN·m (5 to 20 m², arm 0.1 to 0.3 m), gravity gradient under 1. The problem after the box has sunlight and 5 to 50 µN·m.
- Drawing `-precession`: θ_n was printed on top of one of the thin lines of the cone, on the far side of **L** from its angle. The arc is larger and the letter stands inside the angle.
- Drawing `-three-spins`, middle panel: axis 2 seemed to come out of the cover. It leaves through the far side, which can't be seen, so it now starts at the edge.
Checked and right: the turning-frame rule, all three equations, both linearizations and the signs, λ and the 0.55 s, 5.7 and three seconds, L²/2I, the nutation angle, Ω_p = τ/L, the drift of degrees in weeks (10 µN·m on 300 N·m·s is 1.2° a week), Explorer 1; the sense of all three curved arrows (right-handed about their axes); dL square to L in the drawing; the figure's 0.63 Ω for its box of 1 : 0.6 : 0.18.

## rocket-6dof
Read: all pages, all 6 problems, 2 drawings, 1 figure. Phone pages: see the end of this report.
Changed:
- **"The pitch-plane model", below α = θ − γ + α_w:** γ was "the direction of the flight path". In ascent-trajectories γ is the angle above the *horizontal*, 90° in a vertical climb, and with that the formula gives nonsense. Here it has to be counted from the vertical. Now "the direction of the flight path, measured from the vertical like θ".
- **Problem `time-to-double-expression`, solution:** from rest the first doubling "takes a little longer" → "takes nearly twice as long". arcosh 2/ln 2 = 1.90, and the lesson itself makes a point of it (1.5 s against 0.8 s). Answer unchanged.
- "The moment from the air": a practice problem "works out N_α for this case, about 3,460 N/rad". The problem draws its own speed and arm, so it's rarely this case. Now "works out N_α for the test rocket; here it's about 3,460 N/rad".
- Drawing `-pendulum-fallacy`: the dashed thrust line ran down onto the words "both lines pass…"; it now stops short of them.
Not changed: drawing `-pitch-plane`. The request at the end of `fig-attitude-control-final.md` (the "l" of "l_cg sin δ" touches a dimension line) was about the drawing as it stood before the finishing pass moved that label. In today's drawing the two are 37 units apart and nothing else touches.
The bandwidth sentence ("at least about twice √μ_α") fits what stands around it: at 2√μ_α the loop answers in 1/(2√μ_α) = 0.72 t₂.
Left: "μ_c = 10 s⁻² per radian" says "per radian" twice over, since the sentence before it has just explained that s⁻² is rad/s² per radian. Three lessons of the Control part write it the same way, as a reminder, so I left it.
Checked and right: the four equations and which axes each lives in, the pendulum answer, 1,570 N·m a degree, 240 N and 480 N·m, a third of a degree, jet damping (177 N·m·s/rad, 0.02 rad/s²), the pitch line of Euler's equations, μ_c, μ_α, the two roots, cosh = 2 and 4 (1.5 and 2.35 s), the transfer function, every number of the big rocket, both problems' signs; in the drawing, the sense of δ, N, θ and the lever arm, and in the figure 484 N·m, 0.770 s⁻², 3.1°/s² and 0.79 s.

## attitude-actuators
Read: all pages, all 7 problems, 2 drawings, 1 figure.
Changed:
- **Drawing `-cmg`: the wheel showed its far side.** Rebuilt from the drawing's own points, **h** is turned 35° toward the viewer and the scene is seen from 22° above. So the face we see is the one **h** comes out of, with the rim behind it on the left. The drawing had the other face in front and the rim on the right, as if **h** pointed away from us, and then the right hand doesn't give the drawn Ω_g × **h**. The two faces are swapped, and the axle is hidden where it runs behind the wheel. The arrows were right and haven't moved.
- **Derivation of the gravity-gradient torque:** "The −**ρ** term gives **ρ** × **ρ** = 0, so the squeeze makes no torque" → "so it makes no torque". Just above, the squeeze is "μ/r³ per meter across" the vertical, and that gives exactly a third of the torque (computed for a tilted dumbbell: 5.70 of 17.10 × 10⁻⁵ N·m). Only the −**ρ** term as a whole, which points at the center, gives none.
- Problem `actuator-choice`: the prompt asked for "a set of attitude actuators", and the rubric has a line for the star tracker, gyros and other sensors. Now "actuators and sensors". In the rubric, "since the orbit is in LEO" → "since the satellite is in LEO".
- Drawing `-gravity-gradient`: the turning arrow cut through the "pulled up" arrow just under its head. The same arc, 16 units further out.
- Problem `slew-time-expression`, solution: "41.9 + 25 = 67 s" → "≈ 67 s", as in the worked example.
**67 s against the figure:** the figure's own clock gives 67.3 s for a 30° command, the formula 66.9 s, the torque alone 64.7 s. So "67 s" is right in the example, below it, in the solution and in the figure's caption ("67 s instead of 65").
Checked and right: the rest of the figure (wheel full from 25.3 to 41.4 s, saturated by the fourth push, 1.46 g for a full wheel); 1.8 × 10⁻⁶ s⁻², 2 × 10⁻⁴ N·m, 5,000 s, 5 × 10⁻⁴ N·m, 100 N·m; every other line of the derivation; all seven problems. The formula that was 4 px too wide (line 99) already has `\quad` and fits.
Left: in the table "0.1–100 N·m" breaks after its dash, and in `-gravity-gradient` the "pulled down" arrow ends on the Earth's curve. Neither misleads.

## Glossary
Its 21 entries for the last three lessons use the lessons' symbols, signs and numbers. Nothing changed. `bun run check --part attitude`: 7 lessons, 46 problem templates, 0 errors, 0 warnings.

## Phone pages
Every page of the last three lessons. Nothing is cut off: wide formulas break at their equals signs by themselves, wide drawings scroll and say so, and the wide table in `attitude-actuators` scrolls and fades at its edge.
Left: the four equations of motion in `rocket-6dof` (line 45) come out small, between 0.7 and 0.8 of full size. They stand in two columns, so there is no equals sign to break at. Legible. If the site is to do better, it would have to stack the columns.

## Open, for the coordinator
- `content/08-attitude/04-inertia-tensor.md`, line 289, the doubt left above. Searching finds moments of inertia measured with a torsion pendulum or in a "swing test", as a pendulum; it finds no "swing table". Proposed, not made, because that lesson was closed: "Real hardware is measured on spin and swing tables before flight as well, because" → "Real hardware is measured before flight as well, on a spin table and by timing how it swings, because".

Looked up: how moments of inertia are measured ([NASA 19710013516](https://ntrs.nasa.gov/api/citations/19710013516/downloads/19710013516.pdf), [NASA 19650000174](https://ntrs.nasa.gov/api/citations/19650000174/downloads/19650000174.pdf)); that sunlight is the largest disturbance in geostationary orbit (one of the patents [7051981](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/7051981), [5850992](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/5850992), [5626315](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/5626315)). I read the search summaries, not the documents.
