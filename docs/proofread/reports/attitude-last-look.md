# attitude: the last look (21 December 2026)

## Where I stopped (18:10, on request)
**Read to the end and finished:** `rotations-3d`, `quaternions`, `angular-velocity-kinematics`, `inertia-tensor`. Each passes `bun run check --lesson <id>` with 0 errors and 0 warnings, and none of their displayed formulas is wider than the column.
**Not read at all:** `eulers-equations`, `rocket-6dof`, `attitude-actuators`, each from its first section on, with their drawings (`eulers-equations-three-spins`, `-precession`, `rocket-6dof-pendulum-fallacy`, `-pitch-plane`, `attitude-actuators-gravity-gradient`, `-cmg`) and their problems. I changed nothing in them; what `git status` shows there is older work.
**Glossary** (`glossary-attitude.yaml`): read once, the physics checked, nothing found wrong, nothing changed. Still to do: compare its symbols with the last three lessons, then `bun run check --part attitude`.

**Next step:** `content/08-attitude/05-eulers-equations.md`, from line 1, beside its pages. Then, already known:
1. `content/08-attitude/07-attitude-actuators.md`, line 99 (worked example, `$$t = 2\sqrt… \qquad h_peak = …$$`): 708 px wide in a 704 px column, so its end is cut off. `\quad` for `\qquad` should do it.
2. `content/08-attitude/06-rocket-6dof.md`, line 348: the bandwidth sentence already says "at least about twice √μ_α", as STATE.md wanted. Check only that it fits what stands around it.
3. `content/08-attitude/07-attitude-actuators.md`, lines 105, 110 and 184 all say 67 s and agree with each other. Still to compare with what the momentum-exchange figure shows.

**Tools** (all under `<scratch>/last-look/attitude/`, which a reboot can clear): `wide.ts <lesson-id>…` lists displayed formulas wider than their column, `formula-shot.ts <file.md> <out.png> <line>…` pictures them, `sheets/<lesson-id>-<n>.png` are the phone pages, four to a sheet, for all seven lessons. Run them with `bun` from the repository root.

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
