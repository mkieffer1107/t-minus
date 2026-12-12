# Review: electronics-1

Six lessons, read in full: prose, examples, think blocks, problems, solutions, hints, captions. I recomputed every number in the prose and the worked examples with python3/bun, ran `content.ts sample` for every lesson and checked a variant of each problem, read every circuit-lab preset the text describes (part names, values, wiring) to check the read-outs the text quotes, and read the text labels of every SVG. None of these lessons is in the 12 December writers' corrections list. I did not open the app, so I did not see the widgets run. Where the text quotes a simulator read-out I checked it by solving the preset's circuit by hand, not by running the simulator.

## charge-voltage-current   verdict: good
Physics: all checked out. 1 A = 6.24e18 e/s; drift speed 1/(8.5e28 × 1.6e-19 × 1e-6) = 7.4e-5 m/s, and 3.8 h per meter ("about four hours"); 1 m of 1 mm² copper = 0.017 Ω; the LiPo short 3.7/0.025 = 148 A, 548 W, split 438 W in the cell and 110 W in the wrench; the E12 ratio 10^(1/12) = 1.21; the E24 values; the color-band example; the resistivity derivation R = ℓ/(nqμA). The battery-resistor preset (9 V, 1 kΩ, 9 mA) matches the text.
Corrections list: not in it.
Prose: Reads well: a good opening on the wrench, the drift derivation is done in full and tried on numbers, and "Look at what happened to the voltage. It dropped out" is the right kind of noticing. The second opening paragraph leans toward a tour ("we'll rebuild them quickly here, and then put them to the questions an engineer asks…"), but it ends on a promise the lesson keeps.
Figures: fine. Both SVGs match the text (pump/battery analogy; film track, field E = V/ℓ, area A).
Fixed by me:
- `battery-runtime` solution: the line went "t = Q/I ⇒ 182 min" with no step from coulombs/amperes to seconds to minutes. It now shows Q/I, says the result is in seconds, and divides by 60.
- `short-circuit-current` solution said "most of it inside the pack". That is false for some variants (1 cell at 5 mΩ with a 6–10 mΩ tool puts most of the heat in the tool). It now says the share falling on the cells' own resistance is heat inside the pack.
For the editor: nothing serious. Optional: the solution to `resistor-rating` does not mention that with these parameters the 1/8 W answer comes up often. That's fine as it stands.

## lab-bench-basics   verdict: good
Physics: all checked out. 5 V/1 kΩ = 5 mA and 25 mW; the ammeter trap is 5 A and 25 W against 25 µW in series (a factor of a million); LED 3 V/13.6 mA = 220 Ω; the simulator's 220 Ω → 14.0 mA at 1.92 V, and 1 kΩ → 3.16 mA at 1.84 V; a 10 MΩ meter draws 1/10,000 and 1 Ω adds 0.1%; the ohmmeter preset with S1 closed gives V = (1 mA − 5 mA)/(1/4.7k + 1/1k) = −3.30 V (I checked it against the preset's wiring). Body resistance of 100 kΩ in parallel with 10 kΩ gives a 9% error ("visibly spoils") ✓.
Corrections list: not in it.
Prose: Lively and practical. "A multimeter is really three instruments sharing a box" is a good organizing idea, and each meter mode is explained from what it does inside, not as a rule. The bench steps are procedures, as a lab should be, but they still say what each step is for.
Figures: fine; the widgets are each introduced and the text says what to do with them.
Fixed by me:
- The simulator step said "the LED's 30 mA rating", and a few paragraphs earlier the text says a 5 mm LED is "rated around 20 mA continuous". It now says the warning comes when the current passes 30 mA, "the most this LED is rated to survive" (an absolute maximum, which agrees with both).
For the editor: `tolerance-check` asks "Is it within tolerance?" but the solution never says, for the variant shown, whether it is. Some variants (for example −6%) are outside. A derived yes/no line in the solution would close it. I didn't touch it because it means adding a derived field.

## kirchhoff-dividers   verdict: good
Physics: all checked out. Series-parallel preset: 2.81 mA and 6.19 V, then with R3 in 3.60 mA, 2.45 + 1.15 mA, and 5.40 V; figure 12 × 20/30 = 8 V with 0.4 mA, 0.4 V/kΩ; battery monitor 3/8.4 = 0.357, R1 = 1.8 R2, 18k/10k gives 3.00 V, 6.0 V reads 2.14 V, 0.3 mA × 168 h = 50 mAh; continuity check 0.66 mV / 3.0 V / 0.33 mA; loaded-divider table 4.29, 3.0, 0.75 V; ×10 rule 10/11; GPS divider 25/20 Ω gives 3.29 V unloaded, R_out 11.1 Ω, 164 mA ("some 170 mA", more than five times 30 mA). The loading algebra in the think block is correct step by step.
Corrections list: not in it.
Prose: One of the better ones. The opening is a real problem (an igniter you can't test by firing), the divider is argued out before the algebra ("it can only depend on their ratio"), and the loaded-divider formula is read back as "unloaded voltage behind R1∥R2", which sets up Thévenin.
Figures: the potential figure matches the text (12 V, 8 V, 0 V, 4 V and 8 V drops, I = 0.4 mA). Gap: worked example (b), the igniter continuity check, is described only in words (sense resistor, pull-down and igniter in parallel). It is the circuit the whole lesson opens on, and a small schematic would make "the igniter and the pull-down are in parallel, together they're the bottom resistor" visible at a glance.
Fixed by me: nothing.
For the editor: the e-match no-fire current is given as "typically hundreds of milliamps" with a pointer to the datasheet. That's properly hedged, and I believe it's right for common matches (no-fire about 0.2–0.25 A), but I didn't check a source.

## circuit-analysis   verdict: good
Physics: all checked out. The two-node example (V1 = 6, V2 = 3, 6 mA, KCL check); the conductance matrix and the 12 mA injection; superposition preset 8.12 = 6.83 + 1.29 V, and the power warning 14.1 + 0.5 ≠ 20.0 mW; Thévenin preset 6 V behind 2.2 kΩ → 1.875 V; battery-sag preset 3.52 A and 3.52 V, then at 51 mΩ 36.3 A, terminals 1.89 V (cell terminal, upstream of the switch's own resistance, about 0.9 mΩ, which is what makes the numbers agree), 67.1 W and 65.8 W, and P_max = 3.7²/0.2 = 68 W; the derivative for maximum power; 8 A × 50 mΩ = 0.4 V; Pt1000 4.8 mV/°C in a 1k divider ("about 5 mV"); bridge preset −119 mV at 1100 Ω (26 °C), and 1.001k → 1.25 mV; the small-Δ expansion; strain gauge 0.2% at 1000 µε. Problem variants (`node-two` by Cramer, `battery-rint`, `bridge-output`) are right.
Corrections list: not in it.
Prose: Good. Thévenin is derived from superposition, not asserted ("Linearity says it isn't"), and the battery section ties back to the servo resets in the opening. The why of R_L = R_int is shown with both extremes first.
Figures: the Thévenin SVG matches the text. Gap: the "Two nodes" worked example, the first and most important example of node analysis, has no schematic. The reader has to draw it from the sentence, and the `node-two` problem reuses it. A small static drawing (source, R1 to node 1, R2 down, R3 across to node 2, R4 down) would help a lot. This is the longest stretch of hard material in my chunk without a picture (about 650 words from "Node analysis" to the superposition widget).
Fixed by me: nothing.
For the editor: "Drag Load RL down to 51 mΩ, the standard resistor value nearest RINT". The slider is continuous, so the reason for 51 rather than 50 is not obvious to the reader. It's harmless, and the text does explain the 67 W against 68 W. Leave it, or say plainly that 50 mΩ would match exactly.

## capacitors-rc   verdict: good
Physics: all checked out except one read-out, which I fixed. Gauss's-law plate field and C = εA/d; i = C dv/dt; rc-charge preset τ = 1 s, 3.16 V at 1 s, 4.97 V at 5 s, 0.5 mA; the power-on delay 47 ms × ln(1/0.3) = 56.6 ms; energy ½CV² by integration; decoupling 100 mA × 10 ns = 1 nC, 10 mV in 100 nF; hold-up 50 mA × 10 ms / 0.5 V = 1000 µF; `holdup-capacitance` variant (exact 949 µF against approximately 1000 µF, so the rule errs on the safe side as stated).
- Line 337 (capacitor-holdup preset: 5 V, 1 Ω supply, 100 Ω load, 1000 µF) said the load is "still above 4.5 V about 10 ms later". It starts from 4.95 V with τ = 0.1 s, so it reaches 4.5 V at 0.1 × ln(4.95/4.5) = 9.5 ms and is at 4.48 V at 10 ms. The 3 V at about 50 ms and the 4.7 mF case (about 45 ms) are right.
Corrections list: not in it.
Prose: Reads well. The opening problem (a reset during a pyro firing) is answered with numbers in the simulator. "Why should a resistance times a capacitance be a time" is answered with the charge-needed over initial-current argument, which is the best part of the lesson.
Figures: the plates SVG matches. Fine.
Fixed by me:
- Line 337: now says the load comes down to 4.5 V about 10 ms later, "9.5 ms, to be exact, a little early because it started from 4.95 V and not 5".
For the editor: "There are 'supercapacitors' that reach whole farads" undersells them (they run to thousands of farads). It's harmless, but "farads, even thousands of farads" would be truer. Also: "the parts you'll actually solder run … up to a few thousand microfarads" is fine for a small rocket.

## inductors-rlc   verdict: good
Physics: all checked out. Solenoid L = μ0N²A/ℓ = 2.5 mH for the stated coil; trace 10 nH × 0.1 A/1 ns = 1 V; RL τ = 1 ms, 120 mA, 76 mA after 1 ms; the kick 0.12 A × 10 kΩ = 1.2 kV, spike τ = 0.1/10,100 ≈ 10 µs, and about 0.98 kV at the first 2 µs sample ("about 1 kV"); the switch node settling at 12 × 10,000/10,100 = 11.88 V; clamp at about 12.7–12.8 V, decay L/R1 = 1 ms; ½LI² by integration; LC ω² = 1/LC by both units and energy; f0 = 1.59 kHz; ζ = 0.1, Q = 5, overshoot e^(−0.316) = 0.73, peak 8.65 V, R_crit = 200 Ω; damped period 0.632 ms; the Q/π derivation. Variants of `rl-current-after-t`, `kick-voltage` and `ring-cycles` are right. I checked the rl-kick and rlc-ring presets against the text (part names, values, the switch node sitting below the winding resistance, the 2 µs time step).
Corrections list: not in it.
Prose: Good. The dead-transistor opening is set up, left open, and paid off in the simulator. The electrical-inertia think block earns its name. The mass-on-a-spring table comes after the term-by-term match and not before.
Figures: the LC-cycle SVG matches the caption and text. The "Electrical inertia" section (about 700 words, with a table and a think block) has no picture. A small cut-away of a solenoid valve (coil, plunger, field lines) would give the opening's hardware a face, but it's not urgent.
Fixed by me:
- `kick-voltage` solution: "all of it is delivered … within microseconds" became "nearly all of it … within a fraction of a millisecond". With the problem's parameters L/R_path runs from about 2 µs up to 200 µs (200 mH into 1 kΩ), and the winding takes a small share of the energy.
- `ring-cycles` prompt: "How many full cycles" became "How many cycles", because the answer is fractional (for example 7.46).
For the editor: "The iron in a real solenoid valve raises that many times over, which is why the coils later in this lesson are around 100 mH" gives the iron as the reason for an author's choice of example value. That's a small non-sequitur; "and real valve coils are often around 100 mH, which is what we'll use" would be truer.

## Not checked
I did not run the widgets. I did not check external facts beyond memory: e-match no-fire currents, DMM shunt values ("around an ohm on a milliamp range"), Arduino USB-path drop (4.7–5.0 V), and filament resistance rising "roughly tenfold". All are plausible and hedged.
