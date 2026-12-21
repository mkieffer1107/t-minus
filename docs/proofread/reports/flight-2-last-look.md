# flight-2: the last look (21 December 2026)

Every page read in order as a picture (desktop, then phone), every drawing and figure looked at in its larger version, one variant of every problem worked before its solution was opened. Where the text states what an interactive figure or the lab does, the figure's own model was run and the numbers compared.

Where a formula ran off the right edge of a phone (or of the page) so that its *result* was out of sight, it is now split over several lines. Formulas whose hidden part is only an intermediate step were left to scroll.

## ascent-trajectories

Read: all.

Changed:
- "Then three numbers say **where the rocket is** and what it's doing" → "**how high the rocket is**". The three numbers are $r$, $v$ and the direction; they do not say how far downrange it is, and the distance $x$ is added two sections later.
- "On a normal ascent that's small … But it **climbs** quickly if the vehicle stays low and fast" → "**grows** quickly". "It" is the drag loss, and the sentence read as if the rocket climbed.
- Problem `kick-growth`, solution: the small-angle law holds "only while ε stays **well** below about 20°" → "below about 20°". Its variants reach 17.5°, where the law is still good to 1 or 2%, so the solution was warning against its own answer.
- Key box "Planar ascent equations": five equations in two long rows, both cut off on a phone → one equation per row. "The second equation" in the text below still means the second row.
- Think block, growth of the tilt: the last step, $\varepsilon = \varepsilon_0(t/t_0)^{g/a}$, was out of sight on a phone while the next sentence says "It's a power law" → on its own line.
- Drawing `ascent-trajectories-horizon.svg`: the two gray notes at the bottom straddled the edge of the shaded Earth → moved inside it.

Checked and left: the figure's model gives MECO at 74 km, 2.34 km/s and 38° for the 1° kick, and falls back from 2.5° up, as the text says. The figure calls first-stage shutdown "MECO" where the table says "Stage-1 shutdown"; the term was defined in Part 0.

## lab-ascent-sim

Read: all.

Changed:
- Problem `optimiser-orbit`, rubric and solution (**wrong comparison**): the 0.14 km/s circularization burn was set against "0.6 km/s of losses saved", and the design was said to come out "well ahead". Losses and Δv spent are different things here. The low trajectory cuts off lower at the same orbital energy, so it ends up 0.23 km/s faster, and in Δv spent it saves only 0.35 km/s (9.44 against 9.79, the two totals the lab itself shows). After the burn about 0.2 km/s is left. Both now say so. The answer to the question (the saving survives) is the same.
- Step "Reach orbit": "move the mission time to the MECO line" → "**switch the view to Time histories**, move the mission time to the MECO line". That line is drawn only in that view.
- Step "Let the optimizer try": "total losses of about 1.48 km/s, **and so** a total ideal Δv of about 9.44 km/s" → "**and** a total ideal Δv of…". 1.48 added to the 7.7 quoted earlier is not 9.44; the final speed at the 150 km perigee is 7.96.
- "Where every meter per second goes": "where α is the angle between the thrust and the velocity" repeated the sentence just before the formula → removed.

Checked and left: the lab's model was run for every design the text mentions (kicks of 0, 2, 3, 3.5 and 4°, both ways of cutting the losses, throttling, the payload sweep, the optimizer); every number in the text holds.

## reentry

Read: all.

Changed:
- Worked example "Heating of a capsule": the heat-flux formula ran off the page **on a desktop too**, hiding its result, $3.1\times10^5$ W/m² → three lines.
- The Allen–Eggers law itself, its key box, the 17 g of the worked example and the 1,600 K were cut off on a phone → split the same way.
- "At the peak, the exponent in $v = v_E\exp(-\rho H/(2\beta\sin\gamma))$ is $\rho_c H/(2\beta\sin\gamma) = \tfrac12$" → the minus signs put in ($-\tfrac12$), and the same for "the exponent in $v$ is only $\tfrac16$".
- "(The Earth's rotation and the exact orbit move this by **a few percent**.)" → "**up to ten percent**". The air turns with the Earth: that alone takes 7% off for the Space Station's orbit and 9% for a due-east orbit from the Cape.
- "I made **four** approximations…: a straight path, a constant γ, no gravity, and a single scale height" → "**three**…: a straight path at a constant γ, no gravity, and a single scale height". The derivation introduced the first two as one.
- "the viscosity … rises as the gas gets hotter, and **the hotter it is the faster the vehicle was going**" → "and the faster the vehicle goes, the hotter that gas is". It had cause and effect the wrong way around.
- Rule of thumb, peak heating: $\sqrt{\beta/r_n}$ → $\sqrt{\beta\sin\gamma/r_n}$. The lines above and below it carry the angle, and the text has just said that a steeper entry is heated harder.
- Drawing `reentry-allen-eggers.svg`: the 0.5 gridline ran through "0.61 $v_E$" and "plenty of air, no speed left" and touched "deceleration" → the labels moved into clear cells.
- Drawing `reentry-corridor.svg`: "heights greatly exaggerated" touched the edge of the shaded ground → moved in.

Checked and left: against the figure's model the formula is within 20% from 5° up (within 23% for the heaviest bodies at 5°), 1.4 to 1.8 times too low at 2° and 2.6 to 3.2 at 1°, as the text says. The figure at its default 4° shows the two peaks 11 km apart and not 8, because a real shallow path is not straight. In the Starship table "50 m" breaks between the number and the unit; the course has no non-breaking spaces, so left.

## reference-frames

Read: all.

Changed:
- Section on the frames (**a wrong definition**): "The angle of attack α … is the angle between the body x-axis and **the velocity of the air relative to the vehicle**" → "**the vehicle's velocity relative to the air**". The air's velocity relative to the vehicle points backward along the body, so the old wording made α about 180° in straight flight. The glossary entry had the same slip; its own reader has corrected it since.
- Same paragraph: "the **strapdown** accelerometers and gyroscopes" → "the accelerometers and gyroscopes". The word is explained only in the attitude part.
- Thrust example: the matrix still had 7607 and 7148 beside 2,602 → commas.
- The 408 m/s at the Cape, the direction ĥ of the orbit's axis, and the $\sin A_z$ that leads to 45° were cut off on a phone with the result out of sight → split; "Due northeast." → "That's $A_z = 45^\circ$, due northeast."
- "by launching due east ($A_z = 90^\circ$)" left a lone "(" at the end of a line, on the desktop page too → the parentheses moved into the formula. In the same paragraph "**That's** the geometry behind it: the orbit's plane…" points forward, to what comes after the colon → "**Here's**".
- Problem `frames-self`: "**An** inertial navigation works in ECI" and "the one **an** inertial navigation has to start from" → without the article.

Checked and left: all eight problems worked, and every number in the text and the two drawings recomputed (rotation rate, the Cape's coordinates and speed, the speed table, the matrices, the 45° azimuth and its difference of about 2° over the ground). The ENU matrix and the solution of `surface-speed` still scroll on a phone; the first is used part by part in the text after it, and the answer to the second is shown above it.

## glossary-flight.yaml

Read: all 12 entries, each against the lesson that teaches it.

Changed:
- "Kármán line": staying in low orbit takes about 30 MJ/kg of kinetic energy, "**almost** all of it in sideways speed" → "all of it". In a circular orbit there is no other part.

Checked and left: "Fitted to density over the lowest 15 km, the Earth's value is nearer 8.5 to 9 km; … to 80 km it is about 7.2 km" holds for a fit that keeps the sea-level density fixed (8.8 and 7.2). A free fit gives 8.3 and 7.1.

## Wanted in files that are not mine

- Numbers the comma pass missed, all inside `$…$` (as of this evening; others are being corrected as their readers reach them):
  - `R = 6371\,\text{km}` → `R = 6{,}371\,\text{km}`: `content/10-orbits/16-lab-orbit-sandbox.md`, lines 74, 76, 151, 153.
  - `R = 6378\,\text{km}` → `R = 6{,}378\,\text{km}`: `content/10-orbits/06-orbital-maneuvers.md` 395 and 397, `07-oberth-plane-changes.md` 326 and 328, `08-launch-windows.md` 184 and 186.
  - `20\log_{10}1695` → `20\log_{10}1{,}695`: `content/12-comms/08-link-budget.md` 325.
- The app, a suggestion and not a fault of any one lesson: a "(" directly before an inline formula can be left alone at the end of a line, because the formula may not break and the parenthesis is ordinary text. The pattern `($` occurs about 420 times in the lessons. Keeping a trailing "(" together with the formula that follows it, in the renderer, would settle all of them.
