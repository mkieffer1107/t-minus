# Rulings on the consistency reports (21 December 2026)

Three reports (`reports/consistency-engines.md`, `-vehicles.md`, `-constants.md`, with detail in `reports/consistency-*-parts/`) list places where the course disagrees with itself. This page settles each one, so that people editing different lessons at the same time end up with the same number, word or symbol.

**How to use it.** For each finding that touches your files, make the replacement the report gives, unless a line below says otherwise. Where a report offers alternatives, this page picks one. Find each place by its quote; line numbers have moved, and some items were fixed after the report was written, so check the text as it stands before you edit. If you find that a ruling is wrong, do not follow it and do not improvise: leave the text, and say why in your report.

A finding marked "code comment" or "author note" (frontmatter `notes:`) is not seen by readers. Fix it only if you are editing that spot anyway.

## Numbers

| Fact | Use | Notes |
|---|---|---|
| Merlin at its lowest throttle, sea level | **338 kN** as the course's round figure (40% of 845) | Make the two edits the engines report recommends (item 1): soften the note in throttling-gimbaling so it no longer says "and not 338", and add the clause in powered-descent. Do not change problems, labs or figures. |
| Ion and Hall specific impulse | ion 3,000–4,000 s, Hall 1,500–2,500 s, "electric thrusters (Hall and ion)" 1,500–4,000 s | engines 2, 12 |
| Hydrazine monopropellant | **200–235 s** | engines 3 |
| Storable propellants' bulk density | **≈ 1,160 kg/m³** in both tables (combustion and specific-impulse) | constants, thermal D2 |
| Saturn V | lift-off mass **2,970 t**, thrust **about 34 MN** (33,900 kN where three figures are given), T/W 1.16, five J-2 engines on the second stage | In `engine-out-tgo` keep `n: {choice: [4, 5]}` and change the prompt so it no longer calls a four-engine stage "like the Saturn V's". |
| Falcon 9 first stage | burns for **about two and a half minutes**; stack at burnout **138 t** when all 411 t is burned; lands at about 28 t; separates at about 45–70 t when it will be recovered | Where a worked example uses 28 t at separation (momentum-impulse, mechanisms), keep the number and say the flight is one where the stage is thrown away. |
| Falcon 9 landing burn | starts at **about 300 m/s, four or five kilometers up** | vehicles 10 |
| What rotation saves a launch to the Space Station from Florida | **0.28 km/s** (283 m/s) | Change −0.29 to −0.28 in delta-v-budgets, its notes and its drawing. "About 0.3 km/s" elsewhere is fine. The 9.4 km/s total stands. |
| What the 9.4 km/s is for | an orbit like the Space Station's, flown north-east from Florida | capstone-design; use the replacement in `earth-orbits-launch.md` D1 |
| Molniya orbit | perigee **500 km**, apogee 39,900 km | Change orbit-zoo (table, figure, alt text) and glossary-orbits-3. Leave two-body, conic-orbits and keplers-equation. |
| Moon | μ = **4,903 km³/s²** (JPL 4,902.8), mass **7.346 × 10²² kg** | Change every `mu: 4905`, "4,905" and "4.905". The built-in constants are changed centrally. |
| Earth's radius | 6,371 km in mechanics, math and Orbits 01–05 and 15; 6,378 km in Orbits 06–14, where orbital-maneuvers announces it | The sandbox lab gets one sentence saying it goes back to 6,371 km. |
| Earth's year | 365.26 days | In the lab, only if no printed result changes. |
| Mars | mean radius 3,390 km; where 3,396 km is used, call it the equatorial radius | planets D2 |
| Saturn's distance | **9.54 AU** | planets D1 |
| Speed of the ground at the Cape | **409 m/s** | earth-orbits D4 |
| Liquid methane | **422 kg/m³** | thermal D4; carry it into any result built on it |
| Aluminum | 2,700 kg/m³ | materials D1; recompute what depends on it |
| Molar mass of air | 28.96 g/mol | atmosphere D5 |
| Starship, ship belly-first | ballistic coefficient **about 300 kg/m²**, about 20 times below nose-first (5,500) | starship D1 |
| Starlink's first shell | 550 km, with one dated clause that SpaceX is lowering these satellites to about 480 km during 2026 | constellations D4. One mention in satellite-networks and one in orbit-zoo are enough. Problems and figures keep 550. |
| Voyager 1 | "more than 160 AU" | spacecraft |
| Shuttle reentry | about 1.5 g | shuttle-history D1 |

## Symbols

- **Convex landing** keeps the papers' $\mathbf T$ for thrust. Say so once where it first appears, and use $\lVert\mathbf T\rVert$ in its problem too (`notation-across` N1, the lighter path). Do not switch the lesson to $\mathbf F$; leave $\hat{\mathbf z}$ and $z = \ln m$.
- **ε** keeps both its uses (structural coefficient, expansion ratio), with the sentence `notation-across` N2 gives for nozzle-flow and the clause for capstone-design.
- **Launch azimuth** stays $A_z$ in reference-frames and $\beta$ in the Orbits part, with the bridging sentence in launch-windows (N3).
- **Speed** is $v$, not $V$, in rocket-6dof, glossary-attitude and entry-guidance, and in the label of `entry-guidance-bank.svg` (N4).
- **Heat flux** keeps $\dot q$ in Flight and $q$ in Thermal, with the sentence in thermal-protection (N5).
- **Footprint triangle**: add the sentence in satellite-networks (N6).
- **Altitude** is $h$ outside the Orbits part (N7); in lab-landing write the ignition height $h_{ign}$ (N18).
- **Attitude in inertial-navigation**: as N8. **Measurement** is $z$ in state-feedback and glossary-ctrl-1 (N9). **Drag coefficient** is $C_D$ (N10). **Orbital energy** is $\varepsilon$ in the integrator lab (N11); electric-propulsion already explains its $E$, leave it.
- **Boltzmann's constant**: the Comms part keeps plain $k$. Add the clause in channel-capacity saying it is the $k_B$ of the earlier parts (N12). Change nothing else.
- **Optical frequency**: add the clause in laser-physics (N13); keep $\nu$.
- **Latitude** is $\phi$ everywhere: change `\varphi` (circular-motion, oberth-plane-changes, launch-windows, glossary-orbits-2) and $L$ (inertial-navigation, glossary-gnc-1), and in the last two write the Earth's rate $\omega_E$ (N14, N15). Do not touch a $\varphi$ that means a phase, a bank angle or anything else.
- N16, N17, N19 and N21: make the replacements. N20 (the lever arm $l$ or $\ell$): leave every file as it is.
- `notation-within` N1 to N12: make the replacements (N5 is covered by the first line above). For N2 use $x$ for the fraction of flow that arrives before ignition, if $x$ is free in that lesson.
- Engines report N2 to N9: make the replacements. N7 ($L$ to $h_{fg}$ in injection-ignition) included.
- Thrust-to-weight is written $F/W$ in the capstone figure, as in its lesson.
- Reduced mass in mechanisms: if the lesson does not already say so, say that this $\mu$ is not the gravitational parameter.

## Printed arithmetic

An equals sign promises that the line is true for the numbers printed in it. Four ways to keep the promise, in order of preference:

1. **Print what the code uses.** A constant or an intermediate value to one or two more figures, when it still reads like something a person would write (at most five figures).
2. **Show the step from exact numbers.** Write the quotient or product of the given values instead of a rounded intermediate.
3. **Use ≈ instead of =** when a number shown is itself rounded and the result can differ from it in its last figure. This is what a textbook does, and it is right wherever the line then holds to one unit in the last figure shown. ≈ does not excuse a line that is off by more than that: show more figures.
4. **Say the unit step.** A product in base units is not equal to a result in kPa, kN, MPa, km or tonnes: write "= 500 Pa = 0.500 kPa", or put the power of ten in.

Not wanted: a constant to eight figures ($\sigma = 5.6703744\times10^{-8}$; write 5.67 and ≈), more than five figures in a prompt, or trailing zeros that claim precision ("22.500 t", "768.00 kN"). The first pass left a few of these; put them right (`dv-from-masses` and `throttled-at-sea-level` in propulsion, for example: four figures, and ≈ in the solution).

A result that differs by one unit in the last figure in a few variants in a thousand, because it falls on a rounding tie, needs no fix.

A comma marks the thousands from 1,000 up, in prose, in formulas (`6{,}371`) and in everything the app prints ({{x}} does it by itself). Not in years, names (Al–Li 2195, Walker 1584/72/F), binary strings, code, or the YAML values of a problem.

## Words

- "Max-Q" with capitals wherever a reader sees it (ids and link targets stay `max-q`).
- "figure", never "widget"; "setpoint"; "codeword"; "the test rocket".
- "around", not British "round", for motion or position about something ("the other way around", "goes around the Earth"). "All year round", "a round number", "round to three figures" and "round off" are fine.
- "anymore" where it means "any longer" ("isn't constant anymore"); "any more" for a quantity ("can't take on any more momentum").
- "disk", never "disc". "gotten" for the participle ("had gotten slower"); "got" for the past ("we got 45 m").
- "readout" is one word. "Read out" as a verb is two.

## On the page

- Formulas are written on one line, as on paper, and the page breaks a wide one for a narrow screen. Don't split one by hand; put `\quad` or `\Rightarrow` between two statements on a line, so that it knows where to break.
- No no-break spaces in the text: the page adds them where they're needed (a number and its unit, `≈ 5`, `(` and a formula, X-band, RS-25).
- In a drawing, `solid` is ink and turns white in the dark theme. Use `black` for what is black in both (soot, black paint, the inside of a crack) and `shade` for shadow. No `light-dark()` in a drawing: older phones paint it black.
- A subscript that is a word, or short for one, is upright: `T_{\min}`, `V_{\text{in}}`, `p_{\text{inj}}`. Two-letter labels of the trade stay italic: `I_{sp}`, `t_{go}`, `x_{cg}`.
- A line of code has at most 80 characters, 72 inside a box. A long comment goes on a line of its own, above.
