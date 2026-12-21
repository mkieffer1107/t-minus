# fig-propulsion-b: the figures looked at, state by state

## Where I stopped (21 December 2026, 18:10, paused at the user's wish)

**Looked at in full, wide and on a phone, against their lessons, and fixed: all fourteen** — thrust-terms, rocket-equation, staging-payload, nozzle-profile, expansion-altitude, mixture-ratio-explorer, engine-cycle-diagram, engine-plumbing, turbopump-cutaway, cooling-wall-temperature, solid-grain-burn, gimbal-mount, engine-workbook, nozzle-bench. No figure is half changed.

**Not done:**
1. *The last sweep after the last edits.* My sweep of all fourteen (1280 and 390 px) found nothing at 1280 px and, at 390 px, two labels under 1 px outside their frames (nozzle-profile, mixture-ratio-explorer; both moved since) and one failed visit (turbopump-cutaway; the page reloaded under it). Those three, and the four edited after it (solid-grain-burn, gimbal-mount, engine-workbook, nozzle-bench), have been looked at in single pictures but not swept again.
2. *The dark theme.* I did not look at it. fig-propulsion-a did for engine-plumbing, turbopump-cutaway, gimbal-mount, nozzle-bench, nozzle-profile, expansion-altitude and solid-grain-burn, before some of the changes here. Nobody has for thrust-terms, rocket-equation, staging-payload, mixture-ratio-explorer, engine-cycle-diagram, cooling-wall-temperature and engine-workbook.

**To pick it up:** with the server running, sweep the seven figures of point 1 at both widths, starting with the workbook, and look at the pictures:
`bun docs/proofread/tools/shots.ts --base http://localhost:5190/ --out <folder> --width 390 --only engine-workbook --sweep design-an-engine`
(then nozzle-bench, same lesson; gimbal-mount in throttling-gimbaling; solid-grain-burn in solid-hybrid; turbopump-cutaway in turbopumps-feed; nozzle-profile in nozzle-flow; mixture-ratio-explorer in combustion). With `--only`, that tool does not report a fault that is already there in a figure's first state, so look at the first picture yourself. Then the seven figures of point 2 with `--dark`.

**Checks when I stopped:** `bun run typecheck` clean; `tests/widgets.test.tsx` and the eight test files that name these figures: 153 pass, 0 fail. No test was changed. Nothing of mine is running.

Files: the 14 `.tsx` files of the group in `src/widgets/propulsion/`, and one small helper I added, `_label-spot.ts`. The other helpers (`_*.ts`) belong to fig-propulsion-a. Figures are in lesson order.

## thrust-terms (01-thrust) — finished

**States looked at.** Altitude 0, 3, 5, 12 and 60 km, wide and on a phone.

**Wrong, and fixed.**
1. *The two force arrows were on different scales.* At 3 km the thrust and the momentum leaving are both 866 kN, and the thrust arrow was half as long as the other (87 units against 174). Both now use one scale (0.17 units per kN): at sea level the thrust arrow is slightly the shorter, in vacuum slightly the longer, as the numbers say. Old: `const Lf = thrust * 1e-4;`, `x2={166 - Lf}`, `x2={566}`. New: `const pxPerN = 1.7e-4;`, `x2={166 - thrust * pxPerN}`, `x2={392 + MOMENTUM * pxPerN}`.
2. *The marker's label sat on the curve* in every state ("845 kN" at the pad, "914 kN" struck through by the flat end of the curve). It is now drawn below the marker, where the rising curve never is, and below the momentum line where that line would cut it (about 4 to 6 km).
3. *Consistency finding N11 (RULINGS).* "momentum out: ṁ·v = 866 kN" → "momentum out: ṁ·vₑₓᵢₜ = 866 kN". The label is now anchored at its left end, because the longer text touched the exit-pressure arrows on a phone.

**Recomputed.** With ṁ = 300 kg/s, v_exit = 2,888 m/s, pₑ = 70 kPa, Aₑ = 0.681 m²: at 12 km pₐ = 19.4 kPa, pressure thrust +34.5 kN, F = 900.9 kN, v_e = 3,003 m/s; at 60 km +47.7 kN, 914.1 kN, 3,047 m/s. All as shown. The pressure thrust crosses zero between 3.0 km (−0.1 kN) and 3.5 km (+2.9 kN), as the caption asks the reader to find. The lesson's "from about −21 kN through zero to about +48 kN" holds, and so does "nearly all of the gain arrives in the first 20 km" (65 of 69 kN).

A later small change: the readout of the thrust was orange, the color of the momentum arrow and line; it is now plain, as the thrust arrow and the curve are.

## rocket-equation (02-rocket-equation) — finished

**States looked at.** The first state, I_sp 200, 250, 340 and 470 s, mass ratio 1.2, 16 and 30, and I_sp 470 s with ratio 30; wide and on a phone.

**Wrong, and fixed.**
1. *The marker's label sat on the curve* ("7,137 m/s" at the first state, "9,584 m/s" cut by the curve and by the orbit line). It now stands below and to the right of the marker, or above and to the left near the right-hand edge, where the rising curve never is, and past the orbit line where that would cut it.
2. *"to low Earth orbit ≈ 9.4 km/s" was struck through by the curve* in the first state on a phone, and on a wide screen at I_sp 300 to 340 s. The label now stands over the line before the curve crosses it, or under the line after, whichever stretch is longer. The vertical axis runs to 18,000 m/s (was 16,000), so that the marker's label at I_sp 470 s and ratio 30 (15,677 m/s) stays inside the plot.
3. *Readout and label disagreed*: 11,670 m/s beside a marker labeled 11,674 m/s; 625.8 beside 626. Both now show the same whole number, written the same way (`formatNumber`; the label used the reader's own number format).

**Recomputed.** I_sp 350 s, ratio 8: v_e = 3,432 m/s, Δv = 7,137 m/s, propellant 87.5%, ratio needed for 9.4 km/s 15.47. I_sp 470 s: 9,584 m/s and 7.686. All as shown. The caption's steps do what it says, and the lesson's "ratio 4 to 16 doubles Δv" holds (4,758 → 9,516 m/s).

A later small change: the readout "> 1000" is "> 1,000" (RULINGS: a comma from 1,000 up).

## staging-payload (05-staging) — finished

**States looked at.** The first state, ε 0.03, 0.055 and 0.2, I_sp 250 and 460 s, ε 0.2 with 250 s, and the pointer resting on the plot; wide and on a phone.

**Wrong, and fixed.**
1. *The one-stage curve stopped in mid-air* at about 0.2%, as if the calculation gave out there. Each curve now ends exactly where it meets the bottom of the plot (0.1%).
2. *A stage count that cannot reach orbit showed only "—"*, red for one stage and black for two. It now says "none" in red, whichever it is.
3. *The readout "2 stages" was orange*, the color of the one-stage curve. It is plain now.

**Recomputed.** ε 0.08, 340 s: one stage none, two 3.2%, three 3.9%, single-stage limit 8.42 km/s; 460 s: 4.8, 8.8, 9.5%, 11.39 km/s; ε 0.055: 0.49, 4.0, 4.5%, 9.67 km/s; ε 0.2, 250 s: none, none, 0.095%, 3.95 km/s. All as shown; the lesson's table agrees. The caption can be followed: ε = 0.055 is where one stage just makes it.

**Left, because the file is not mine** (`src/widgets/lib/Plot.tsx`, lines 306–326). With the pointer at 13 km/s the box says "Total Δv 8.383" and gives the one-stage curve a value, 0.001: the box takes its heading from the first curve, and that curve ends at 8.4. Before the change here it was the same. A curve that does not reach the pointer should have no row. Exact change under "Changes needed in files that are not mine", below.

## nozzle-profile (07-nozzle-flow) — finished

**States looked at.** ε 1.5, 4, 16, 165 and 200, each with γ 1.2, 1.3 or 1.4; wide and on a phone.

**Wrong, and fixed.**
1. *The caption's last sentence was false.* "It needs far more expansion to get as fast": at ε = 16 the combustion gas (γ = 1.2) is the faster of the two in m/s for the same R·T_c (2.604 against 2.365 √(R T_c)). What it lags in is the Mach number. New: "at the same ε the combustion gas leaves at a lower Mach number, and it needs a far bigger exit to reach the same one" (ε 54.5 against 16 for Mach 4.46). The caption now also says what the colors mean: blue where the gas is slower than sound, orange where it is faster.
2. *Stripes in the shading*, where the strips overlapped by 0.6 px; and the color changed a little to one side of the throat. The strips now abut, and blue turns to orange exactly at the throat.
3. *Labels ran into each other*: "exit, M = …" into "chamber, M ≈ 0.15" on a phone at small ε, "throat" into the curve for ε under 4. The exit's label stands under the exit, and "throat" on the other side of its line there. The two lower labels were 0.8 px over the edge of the frame on a phone; they stand 2 px higher.
4. *The slider hid the value in use*: it showed "16" for anything from 15.6 to 16.4. It shows what it holds.
5. *Exit pressure* has three figures everywhere (0.9 kPa → 0.924; 1885 kPa → 1,880), as fig-propulsion-a asked.

**Recomputed.** γ 1.2: ε 1.5 → M 1.77, p/p_c 0.194, T/T_c 0.761; 16 → 3.60, 0.00677, 0.435, 65.7 kPa; 165 → 5.26, 3.52 × 10⁻⁴, 0.266, 3.4 kPa; 200 → 5.40, 2.77 × 10⁻⁴, 0.255, 2.7 kPa. γ 1.3, ε 16 → 4.00, 0.00495, 0.294, 48.0 kPa. γ 1.4 → 4.46, 0.00364, 0.201, 35.3 kPa. All as shown. The lesson's sentences hold (Merlin 1D at M ≈ 3.6 and ≈ 0.7 bar; ε 165 at M ≈ 5.3 and a few kPa).

## expansion-altitude (08-nozzle-performance) — finished

**States looked at.** ε 3, 16, 24, 40, 165 and 200; altitude 0, 1, 3, 9, 62 and 80 km; wide and on a phone.

**Wrong, and fixed.**
1. *The dashed curve "always ideally expanded" was wrong above about 53 km*, because the model stopped it at ε = 5,000: 2.119 at 80 km where the ideal is 2.168. No limit now.
2. *Separated flow showed contradictory readouts*: a number for C_F and "— s" for I_sp. Both now give the number and say "if it flowed full" (at ε 200 on the ground: C_F −0.095 and −17 s).
3. *Ambient pressure "0.00 kPa"* at height; under 1 kPa it has two significant figures ("0.0011 kPa" at 80 km).
4. *Shock diamonds were drawn while the label said "ideally expanded".* They appear only when it does not.
5. *Labels*: the marker's value sat on the dashed curve; "separation likely" on both curves on a phone; the name of the state lay over the plume; "flow separates" ran 1.7 px past the left edge on a phone at ε 200. All stand clear.
6. *The plume* was cut flat by the frame and had a jagged edge at large ε.
7. *The slider and the legend* show the value in use, not a rounded one.

**Recomputed.** c* 1,773 m/s. ε 16: C_F 1.797 in vacuum and 1.630 at sea level, 325 and 295 s; ε 165: 1.983 and 0.260, 359 and 47 s, pₑ 3.41 kPa; ε 3 at sea level 1.523, 275 s. All as shown. The lesson holds: ideal expansion of ε 16 at 3 to 4 km, separation from ε ≈ 26 (rule 0.35) to 33 (rule 0.25), where it says 25 to 35.

## mixture-ratio-explorer (09-combustion) — finished

**States looked at.** The three fuels, each at the first state, both ends of the slider and two or three ratios between (15 on a phone after the last change, 6 wide).

**Wrong, and fixed.**
1. *The value beside each marker sat on its own curve* in most states, and in the lowest plot on the "best I_sp" line or its label. The temperature and the molar mass only climb, so their labels stand below on the right, or on the left near the end. In the c* plot the label takes the first free place around the marker (new helper `src/widgets/propulsion/_label-spot.ts`, which solid-grain-burn uses too).
2. *Axes*: they started at 2,300 K and 6 g/mol, and the marker for hydrogen at O/F 3 left no room for its label. Now 1,800 to 4,400 K and 0 to 36 g/mol, and the c* plot has a third of its range free on top for the "best I_sp" label.
3. *The names in the tank bar* ran out of their boxes on a phone or were hidden. They are "CH₄", "RP-1", "LH₂" and "LOX", always shown. The lowest line of text was 0.9 px outside the frame.
4. *The c* readout was orange*, the color of the temperature curve. Plain now.
5. *"stoich. 3.4"* where the lesson says 3.42: two decimals now (3.99, 3.42, 7.94), as fig-propulsion-a asked. Numbers from 1,000 up have their comma.

**Recomputed.** c* at O/F 3.6 = 1,842 m/s; bulk densities 833, 1,017 and 362 kg/m³, that is 1.20, 0.98 and 2.76 m³/t; best I_sp at 3.45, 2.80 and 4.82, which the lesson rounds to 3.5, 2.8 and 4.8. The caption can be followed: from the stoichiometric line to the left the temperature hardly changes (3,675 K at 4.0, 3,678 K at 3.6) while the molar mass falls from 23.3 to 22.4 g/mol and c* climbs.

## engine-cycle-diagram (10-engine-cycles) — finished

**States looked at.** All seven cycles wide, four of them on a phone (the gas generator and the fuel-rich staged cycle among them).

**The items in the task.** Both were settled in the file when I came to it, and I checked them: the note for Raptor says "Nearly all the fuel drives the fuel turbopump and nearly all the oxygen drives the oxygen turbopump; the little left of each burns in the other preburner", and the RS-25's readout "fuel-rich preburner (most of the fuel)".

**Wrong, and fixed.**
1. *"Turbine exhaust goes: —"* for the pressure-fed engine → "no turbine".
2. *"dumped overboard" ran across the oxidizer line* on a phone. It stands at the open end of the dashed duct now, which is also what it names.
3. *The caption of the pressure bars was cut off* at the bottom by about 2 px.
4. *"thin arrows: small propellant taps"* stood in every cycle, also where there is one arrow and where it is not a tap. Now: the gas generator keeps the sentence; the staged cycles say "thin arrow: a little of the other propellant" ("arrows" for full flow).

**Engine data.** ≈ 100 bar Merlin, 206 RS-25, 257 RD-180, 300 Raptor, 40–45 RL10, 7 AJ10: they agree with AUTHORING §9 and with the lesson, which rounds to 200 and 260.

## engine-plumbing (10-engine-cycles) — finished

**States looked at.** All six cycles after their fade; single steps of the fuel-rich, oxygen-rich and full-flow engines; the pointer resting on the cooling jacket; wide and on a phone. (fig-propulsion-a stepped through all 33 steps after its repairs to the drawing.)

**Changed.** Only the row of buttons "Follow the flow": where it wraps, its two lines stood far apart (`alignContent: "center"`).

**True of the figure.** The legend, the sentence under the drawing and the lit parts agree in every state seen. "All the oxygen passes through the preburner … most of the fuel goes through the cooling jacket instead" (RD-180), "most of the hydrogen" (RS-25) and "nearly all" (Raptor) agree with the lesson and with RULINGS; "Nothing in the engine moves" for the pressure-fed engine is the lesson's "There are no moving parts".

## turbopump-cutaway (11-turbopumps-feed) — finished

**States looked at.** 12,000, 30,000 and 33,000 rpm; inlet 1.5, 4 and 6 bar; taken apart, with and without cavitation; wide and on a phone.

**Wrong, and fixed.**
1. *Readout "−14 (cavitating) m"* → "−14 m (cavitating)".
2. *The caption promised cavitation "or speed up"*: from the first state (4 bar) even full speed does not reach it, since 33,000 rpm needs an inlet below 3.44 bar. The caption now says only "Lower the inlet pressure until …".
3. *"At this speed that happens below 1.32 bar"* at 12,000 rpm, where the slider stops at 1.50. Below about 14,950 rpm the sentence now adds "lower than the control goes".
4. *"Hover over a part"* does not work on a phone → "Point at a part or tap it, or focus the drawing and press the arrow keys, to name it".

**Not a fault.** Some phone pictures show the pump whole after "Take it apart". That is the picture tool, which takes the picture with the drawing off the screen, where its motion rests. In the page itself, at 390 px, the pump comes apart and its inducer turns orange when it cavitates.

**Recomputed.** 30,000 rpm and 4 bar: 300 bar, 18.2 MW, +8.8 m, cavitation below 3.01 bar; 12,000: 48.0 bar, 1.17 MW, +24 m, 1.32 bar; 33,000: 361 bar, 24.2 MW, +5.0 m, 3.44 bar; inlet 1.5 bar: 36 bar, 8.34 MW, −14 m; 6 bar: 18.3 MW, +27 m. All as shown, and the lesson agrees.

## cooling-wall-temperature (12-engine-cooling) — finished

**States looked at.** Copper 0.3, 0.8 and 3.0 mm; nickel 0.3 and 0.8 mm; coolant flow 0.2, 0.8, 1.2 and 2.5; wide and on a phone.

**Wrong, and fixed.**
1. *"wall 0.8 mm" ran 4 px past the bottom of the frame* (the item sent during the work): height 250 → 262, label at y = 251.
2. *The wall temperature was struck through by the dashed limit line* when the two are close (747, 694, 971 K). In the drawing and in the plot it now stands on the side away from that line.
3. *"rough service limit, copper alloy ≈ 800 K"* ran over the wall and the temperature line on a phone with a 3 mm wall → "rough service limit ≈ 800 K"; the material is on the button beside it.
4. *"gas film", "coolant film", "Gas film's share"* → "gas layer", "coolant layer", "Gas layer's share". The lesson says "layer", and keeps "film" for film cooling.
5. Commas: 3,400 K, 1,100 K.

**Recomputed.** Copper 0.8 mm: 39.8 MW/m², 747 K, 648 K, 84%; 3.0 mm: 36.6, 959, 616, 77%; flow 2.5: 42.6, 561, 455, 90%. Nickel 0.8 mm: 27.0, 1,600, 520, 57%; 0.3 mm with flow 2.5: 36.4, 971, 425, 77%. All as shown. Copper crosses 800 K at 0.83 of the nominal flow, and doubling the flow lowers the wall by 151 K, the lesson's "about 150 K".

## solid-grain-burn (13-solid-hybrid) — finished

**States looked at.** The four grains, each at two to five moments of the burn, with n 0.35 and 0.7; wide and on a phone.

**Wrong, and fixed.**
1. *"Burning area (cm²)" ran 3 px past the frame* (the item sent during the work): plot height 130 → 150. Its label is whole at both widths.
2. *The marker's value sat on the curve or on the average line* in most states, and "average 1583 N" was struck through by the end of the burn. The value takes the first free place around its marker, and the average is explained in the free corner: "dashed line: average, 1,583 N".
3. *Peak pressure 8.88 MPa* for the tube, because the model's last sample is a step before the end. It is now taken from the largest area: 8.90 (and 17.4 at n = 0.7).
4. *At burnout* a ring of flame was left outside the case, and the end burner kept a disk of propellant. Both are gone.
5. *The end burner's label* ran past its circle on a phone: two lines now. "the bright edge" → "the orange edge" (AUTHORING §7, rule 10; it is not bright in the dark theme).
6. *p_c was colored by the peak pressure*, amber when the pressure of the moment was low. It goes by the present pressure now.
7. *Why a star stops with slivers left at 100%*: the caption says that the flame goes out below 0.5 MPa, as fig-propulsion-a asked.

**Recomputed.** Tube, n 0.35, at 40%: 442 cm², 3.91 MPa, 1,278 N; average 1,583 N, 5,103 N·s, 3.22 s. With n 0.7: 366 cm², 1.57 MPa, 513 N; 1,209 N, 4.22 s. BATES at 40%: 725 cm², 5.29 MPa, 2,330 N, 6,889 N·s, 3.13 s. End burner 50.3 cm², 5.00 MPa, 158 N, 37.5 s. All as shown; the star is as fig-propulsion-a left it (4,917 N·s, 7.17 MPa). The lesson's sentences hold (area × 2.7, pressure × 4 and × 26).

## gimbal-mount (15-throttling-gimbaling) — finished

**States looked at.** At rest, ±8° in pitch, 8° in yaw, both together, 4°; the tour, a drag and its release, Home and the arrow keys; wide and on a phone.

**Wrong, and fixed.**
1. *The figure took itself back from the reader.* 3.6 s after the last touch the idle tour started again, so whoever set 8° to compare with the lesson's example lost it while reading. The tour now ends for good at the first touch, as in `momentum-exchange`. At 8° left alone for 6 s the readouts stay.
2. *The readouts could re-wrap as their numbers grew* and move the page. Each keeps the room of its longest value; the figure measured 1,091 px (1,215 on a phone) at every moment of the tour and at 8°.
3. *"1 N · 0.00%"* at half a degree → "1 N · 0.004%".
4. *The text for screen readers* said "1 newtons" and "extended 0 mm" → "1 newton", "at its middle length".

**Recomputed.** 8°: 4,175 N, 12,526 N·m, 292 N, 0.97%; 4°: 2,093 N, 6,278 N·m, 73 N; 0.5°: 262 N, 785 N·m, 1.1 N. As shown, and as the caption and the lesson say. The thrust line lands on the 4° and the 8° ring. Numbers of the test rocket (30 kN, ±8°, 3.0 m) as in AUTHORING §9.

## engine-workbook (16-design-an-engine) — finished

**States looked at.** 13: the first; the model answer (250 bar, ε 29); ε 4 at 350 bar; ε 9, 12, 20, 60, 100 and 200; 30 bar; thrust 50 and 3,000 kN; quoted at sea level and in vacuum; O/F 2.6; wide and on a phone.

**Wrong, and fixed.**
1. *The ε slider showed 16 and held 15.7* (fig-propulsion-a's change 2), and the thrust slider did the same under 100 kN. Both hold what they show, so the lesson's check by hand comes out.
2. *"Dₜ 34.8 cm" was written across the nozzle's wall* (change 3).
3. *"flow may detach at sea level" ran into the exit line on a phone* (change 4). Moving it 10 units was not enough for a short bell (30 bar, ε 12), where it crossed both the throat and the exit line. It is in two lines now, one on each side of the axis.
4. *"chamber" touched the bell* on a phone at ε 200.
5. *"3678 K"* → "3,678 K". "(pₑ = 0.27 pₐ)" is no longer broken in the middle on a phone.

**Recomputed**, with a separate solution, at 14 settings, and all agree with the figure or the lesson: first state 1.564 / 1.969, 294 / 370 s, 347 kg/s, 28.5 cm, 1.80 m, 0.277 bar; 250 bar with ε 29: 341 / 363 s, 16.8 cm, 0.902 m, 1.02 bar; 100 bar with ε 14: 318.8 s, 0.99 pₐ; ε 43: 1.10 m; ε 60: 332.4 s. The lesson's sentences hold, including "about 319 s" and "about 9 s on the pad".

## nozzle-bench (16-design-an-engine) — finished

**States looked at.** ε 4, 16, 30, 32 and 120; bell 60, 80 and 100%; throat 0.10, 0.20 and 0.40 m; whole and cut; wide and on a phone.

**Wrong, and fixed.**
1. *"doubling ε from 16 to 31"*: the slider held 15.7 (fig-propulsion-a's change 1). It now holds what it shows: "from 16 to 32", "from 60 to 120".
2. *The lesson says "Set the expansion ratio to the value from your workbook", and the slider was called "Area ratio".* It is "Expansion ratio ε = Aₑ/Aₜ" now, as in the workbook and the nozzle lessons, and so is the caption.

**Recomputed**, all as shown: ε 16, 80%: 0.80 m, 0.90 of 1.125 m, M 3.60, C_F 1.797, doubling +3.8% and +55%; ε 120: 2.19 m, 2.98 of 3.72 m, 5.02, 1.964; ε 30, 100%: 1.10 m, 1.68 m, 4.04, 1.859.

## Engine data, compared

*In my figures.* The only engine figures shown are chamber pressures (engine-cycle-diagram and engine-plumbing), the Merlin-like engine of thrust-terms (845 kN at sea level, 914 in vacuum, 300 kg/s), its chamber at 97 bar in nozzle-profile and expansion-altitude, Merlin Vacuum's ε of 165, the mixture ratios 3.6 (Raptor), 2.36 (Merlin) and 6.0 (RS-25), and the test rocket's 30 kN. All agree with AUTHORING §9 and with their lessons.

*Throttle ranges, engine masses and thrust-to-weight ratios.* No figure of this group shows any. What the lessons say agrees with itself: Merlin down to 40% (lessons 07, 08 and 15, the glossary, AUTHORING), 338 kN at the lowest setting, with lesson 15 explaining why it is nearer 300; RS-25 67 to 109%; the lunar module's descent engine about 10%; the test rocket 40 to 100%. One engine mass is given, Merlin's "roughly half a metric ton" (lesson 01), a thrust-to-weight ratio of about 170. The capstone sizes engines at 120, a cautious round figure for a design, not a contradiction.

## Changes needed in files that are not mine

`src/widgets/lib/Plot.tsx`, hover rows (lines 306–326). The box takes its heading and crosshair from the first series and gives every series a row, also where its curve does not reach the pointer (staging figure, pointer at 13 km/s: "Total Δv 8.383", 1 stage 0.001). Not tried. Inside `series.map`:
- before `for (const p of s.points) {` add
  `const at = x.log ? Math.log(hoverX) : hoverX; let from = Infinity; let to = -Infinity;`
- replace `const d = Math.abs((x.log ? Math.log(p[0]) : p[0]) - (x.log ? Math.log(hoverX) : hoverX));` by
  `const u = x.log ? Math.log(p[0]) : p[0]; from = Math.min(from, u); to = Math.max(to, u); const d = Math.abs(u - at);`
- before `return best ? …` add
  `const slack = 0.01 * Math.abs(x.log ? Math.log(xd[1] / xd[0]) : xd[1] - xd[0]); if (at < from - slack || at > to + slack) return null;`

No change is needed in a lesson.
