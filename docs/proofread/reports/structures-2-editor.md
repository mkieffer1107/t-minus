# Editor's pass: batch structures-2

Files: content/05-structures/06-vehicle-loads.md, 07-vibrations-modes.md, 08-fatigue-fracture.md, 09-mechanisms.md, glossary-struct-2.yaml.
Read first: BRIEF.md, BRIEF2.md, AUTHORING §3–5 and §9, the first reader's report (structures-2.md). Every problem in the batch sampled (`bun scripts/content.ts sample <id> --n 2`) and its section checked.

(Sections below are appended lesson by lesson as the work is done.)

## vehicle-loads

Open items from the first reader:
1. **"Structural mass fraction" has no problem after the `loads-design-self` move.** Left. The move is right (both prompts and all three rubric lines are about which load case governs where, taught in "Load cases"; nothing in it touches the mass fraction). Practising that section would need a new problem, which is new content, not an edit. The engine copes with a section that has no problem (practice round-robins over the sections that have them).
2. **SI numbers into a product, result printed in kN or kN/m with no conversion step** (`axial-line-load`, `equivalent-load`, `pressure-relief`, `wind-alpha`; also `loads-margin` here and `pusher-force`, `leg-force` in mechanisms). Left. Each is a correct equation of quantities, e.g. (120×10³ kg)(3.25)(9.807 m/s²) = 3,825 kN, and the lesson's own prose does the same (line 126: "0.35×10⁶×1.83/2 = 320 kN/m"). Adding a "= 3,825×10³ N" step to seven solutions is a restyle, not a correction.
3. **Worked example, max-qα row, P = 2.30 MN** (exact 130×10³×9.807×1.8 = 2.2948 MN). Left. The text tells the reader to use P = 1.275×10⁶ n, and 1.275×1.8 = 2.295, which is 2.30; printing 2.29 would make the table disagree with the reader's own step. The line loads under it (200, 171, 371 kN/m) are right from either value (exact 199.6 + 171.1 = 370.7).
4. **Line 209, "tan α = w/V, so α ≈ arctan(w/V)".** Fixed: now "so α = arctan(w/V)". If tan α = w/V then α = arctan(w/V) exactly; the problem `wind-alpha` and the glossary already use arctan(w/V) as the model.
5. **Glossary `structural-mass-fraction` writes m_s, m_p; the lesson writes m_struct, m_prop.** Left. The glossary's m_s, m_p are the course's symbols (AUTHORING §9 gives m_p for propellant; the staging lesson and glossary-prop-1 `structural-coefficient` define the same ε = m_s/(m_s + m_p)). The lesson's subscripts are self-explanatory and used consistently inside it; switching them means defining two symbols and rewriting a table header, a restyle that fixes nothing a reader would misread.

Problem placement: all eight checked. `axial-line-load` (Axial load), `equivalent-load`, `nx-expression`, `pressure-relief` (Adding the bending, where pr/2 is derived), `wind-alpha` (Where the bending comes from), `governing-case`, `loads-margin` (Load cases), `loads-design-self` (Load cases, moved there by the first reader; confirmed). No moves.

Prose pointing at problems: none. Several prompts: `loads-design-self` reads right under both prompts (the second prompt's answer is the first prompt's examples plus the envelope). Raw subscripts: none outside math. Negative values: only `loads-margin`'s MS can be negative, printed at the end of an equation, never squared or multiplied.

Other fixes:
- line 207: "(the [aerodynamic-forces lesson](lesson:aero-forces) and [stability](lesson:rocket-stability) treat it fully)", said of the normal-force slope C_Nα. The aero-forces lesson never introduces C_Nα (it says only that a tilted rocket feels a sideways force roughly proportional to α and that "the Max-Q lesson deals with it"); max-q (a prereq of this lesson) derives N = C_Nα α q A and names the normal-force slope. Now "(the [Max-Q lesson](lesson:max-q) and [stability](lesson:rocket-stability) treat it fully)". (Reference.)

`bun run check --lesson vehicle-loads`: 0 errors, 0 warnings.

## vibrations-modes

Open items from the first reader:
1. **`stretch-scaling` in "The ladder of frequencies" or "How fast a rocket bends"?** Confirmed where the first reader put it, "The ladder of frequencies": the problem is the L^(-3/2) scaling, which that section derives (the dimensional argument) and states in its key box ("as m^(-1/2) and L^(-3/2)"). "How fast a rocket bends" uses only the m^(-1/2) law, and that is what `f1-flight` there practises.
2. **`pogo-self`, rubric against prompts.** Fixed by aligning the two prompts with the rubric, so that each of the three rubric lines ("A complete answer mentions", ProblemCard.tsx) is asked for under either prompt; rubric and solution unchanged. Prompt 1 now also asks "say how pogo differs from an ordinary forced resonance" (and "breaks the loop" for "breaks it"); prompt 2 now begins "Trace the loop that drives pogo". Before, a learner given prompt 1 was marked on the resonance distinction, and one given prompt 2 on the four links, neither of which they had been asked for, and the self-rating (Got it / Partly / Missed it) is mastery credit. Not split, id unchanged.
3. **Line 158, burnout mass "about 155 t".** Left, with evidence. 155 t is the empty first stage (25.6 t) plus the 130 t "whole second stage and its payload" of vehicle-loads, so it agrees with the neighboring lesson. The alternative, 549 − 411 = 138 t, is the stack with no payload: the course's 549 t liftoff mass (§9) equals the four stage masses alone, 25.6 + 411 + 4.0 + 107.5 = 548.1 t. A Falcon 9 that lands its booster also still carries propellant at first-stage cutoff, so the real stack is heavier than either figure. 0.70·√(549/155) = 1.32 → 1.3 Hz is right for the stated mass; the text says "about", and the point (the mode climbs as propellant burns) holds for either.
4. **`accumulator-freq` printed A to 3 figures and an inertance computed from the unrounded A** (11,410/0.0241 = 473,400, printed 474,400). Fixed: the area now prints to 4 figures (`{{A:4}}`, both places), so the division shown reproduces the printed inertance (11,410/0.02405 = 474,400). Over all 324 (fluid, l, d) combinations the 4th-figure disagreement drops from 266 cases (worst 0.23%) to 97 cases of last-digit rounding (worst 0.015%). Answer and tolerance unchanged.
5. **`mode-n-freq` printed the mode-2 root as 7.8532 where the prompt gives 7.853.** Fixed: `{{lam:5}}` → `{{lam:.3f}}`, which prints 7.853 and 10.996, exactly the roots in the prompt. Answer unchanged (it uses the full-precision roots; (7.853/4.730)² and the exact ratio differ by 3×10⁻⁵).

Problem moved:
- `pogo-self`: from the end of "Breaking the loop" (where the first reader had put it) to the end of "Pogo: coupling between structure and engine", after the note. Both prompts are "explain pogo": the four-link loop and how it differs from forced resonance (two of the three rubric lines) are taught in "Pogo: coupling", which also names the cure in its figure caption ("An accumulator on the feedline breaks the loop"); "Breaking the loop" keeps `accumulator-freq`, which practises the accumulator itself. Before the move the "Pogo" section had no problem. A learner who misses it is now sent back to the section that teaches two of its three points.

Placement of the rest confirmed: `mode-n-freq`, `stretch-scaling` (The ladder of frequencies); `f1-bending` (quick), `f1-flight` (How fast a rocket bends); `slosh-freq` (Slosh); `accumulator-freq` (Breaking the loop); `grms-flat` (Noise and random vibration).

Prose pointing at problems: none ("Try it on a simple bow" and the like are in-prose calculations). Raw subscripts outside math: none. Negative values: no parameter or derived value can be negative.

`bun run check --lesson vibrations-modes`: 0 errors, 0 warnings.

## fatigue-fracture

Open items from the first reader:
1. **`fatigue-self`: two prompts asking two different questions, one solution and rubric answering both.** Fixed without splitting: each prompt now asks both halves, so every rubric line ("A complete answer mentions") is asked for under either prompt, and the solution was reworded where it leaned on one prompt.
   - Prompt 1 (Comet window, hole in a tank) gains: "If that tank flies again and again, why does it need inspecting even when it shows no visible damage, and what does the inspection look for?"
   - Prompt 2 (ten-flight booster) gains: "...and why the holes and sharp corners of its tanks are where cracks are most likely to start."
   - Solution, paragraph 2: "So a booster that shows no visible damage after ten flights can still have cracks in it" (the first reader's wording still quoted prompt 2's "ten flights") → "So a tank that shows no visible damage after many flights can still have cracks in it", which reads under either prompt.
   - Solution, paragraph 1, first sentence: "A square corner concentrates stress strongly, and at the Comet's window corners..." → "Holes and corners concentrate stress, a square corner most of all, and at the Comet's window corners...", so the paragraph answers prompt 2's "why holes and corners" before it reaches the Comet example.
   - Rubric line 2: "repeated pressurization grew cracks from the corners" (the Comet, past tense, a detail of prompt 1) → "grows cracks from the corners".
   Placement: left in "Flying again". Rubric lines 1–2 (K_t, life as σ^(-m)) are taught in "Holes and corners", line 3 (inspection against a_c) in "Flying again", and the prompts lead with different halves. Unlike `mech-self` it was not misplaced: its section teaches part of it, comes after everything it uses (a_c is taught in "Cracks", after "Holes and corners"), and opens with exactly this synthesis ("Reuse, then, is a budget of fatigue cycles and of inspections"). With no clearly better home, the brief says leave.
2. **Lines 84 and 307, the Comet's fatigue life "used up in a few thousand flights" / "a few thousand pressurizations".** Left. Checked: the water-tank fuselage (G-ALYU) failed after about 3,060 cycles in all, 1,230 real pressurized flights plus about 1,830 in the tank (FAA Lessons Learned, Comet 1 accident page; Cohen inquiry figures), which is the life the lesson's own opening describes and is "a few thousand". The two aircraft lost in 1954 broke up after fewer flights (about 1,300 and 900 by the usual accounts; my search did not confirm those two figures), which is fatigue scatter, the subject of the "Flying again" section; the sentence is about the design's life and stands as written.
3. **`flights-allowed` prints non-integer flights ("33.3 flights").** Left. The quotient is what the arithmetic gives; the 3% tolerance accepts the whole number of flights in every draw (worst case 27.78 → 27, 2.8%; I enumerated all Nf, cyc, sf). Turning the answer into floor(...) would change an answer that is not wrong as marked.
4. **Line 84, "windows nearly square, with tightly rounded corners".** Left; consistent with the record. The test fuselage tore from the corner of the forward escape-hatch window (FAA page), and the 1962 RAE review traces every fatigue crack to rivet holes at window and hatch corners; the inquiry put the in-flight failure of G-ALYP in the region of the ADF window. The lesson's "the tear started at the corner of a window" (line 25) is about the test fuselage and agrees.

Placement confirmed: `basquin-life` (Cycles), `kt-life` (Holes and corners), `critical-crack` (quick), `crack-expression` (Cracks: fracture toughness), `lbb-ratio` (Leak before break), `flights-allowed`, `fatigue-self` (Flying again). No moves.

Prose pointing at problems: none. Raw subscripts outside math: none. Negative values: none possible.

`bun run check --lesson fatigue-fracture`: 0 errors, 0 warnings.

## mechanisms

Open items from the first reader:
1. **`mech-self` sits in "Grid fins", and neither prompt is about grid fins.** Moved, whole, to the end of "Stage separation" (after its last paragraph, before "## The push"), together with the fix in item 2. Once both prompts ask the same two halves, three of the four rubric lines (pyrotechnic advantages, disadvantages, why reuse favors pneumatic release) are taught in "Stage separation", and the fourth (crush core) in "Landing legs". In "Grid fins" a learner who missed it was sent back to a section that teaches none of it; now the larger half sends them to the right place. "Stage separation" had no problem before, and the lesson's first objective ("Compare pyrotechnic, pneumatic and hot-staging separation") is practised only by this one. One cost, noted for the coordinator: mixed practice offers a problem once its own section has been read (`src/core/engine/mix.ts`, `ls.sections[p.section]`), so a learner who has read "Stage separation" but not yet "Landing legs" could meet the crush-core half before reading it. I judged the send-back (AUTHORING §5: "when a learner misses it, the app sends them back to that section") the stronger reason.
2. **`mech-self`, two prompts asking different questions, one solution and rubric.** Fixed without splitting: each prompt now asks both halves, and the rubric's leg point, which was a parenthesis "(for the leg question, ...)" hung on the reuse line, is its own fourth line.
   - Prompt 1 (pyrotechnic separation) gains: "Then explain why a landing leg absorbs the landing with a crush core and not a spring, and what sets the stroke the core needs."
   - Prompt 2 (crush-core leg) gains: "Then give two advantages and two disadvantages of pyrotechnic stage separation, and say why the designer of a reusable vehicle might use pneumatic pushers instead."
   - Rubric line 3: "Reuse favors devices that can be tested and recycled; pneumatic ones can be (for the leg question, a crush core dissipates energy so the stage does not rebound, and the stroke is set by touchdown speed and allowed deceleration)" → "Reuse favors devices that can be tested and recycled; pneumatic ones can be", plus a new line 4: "A crush core dissipates the energy, so the stage does not rebound, and its stroke is set by the touchdown speed and the allowed deceleration". Solution unchanged: its two paragraphs now answer the two halves of either prompt.
3. **`pusher-force` and `leg-force`: "With the mass in kilograms the energy comes out in joules" then a result in kJ / kN.** Left, as in vehicle-loads item 2: the equations are correct as equations of quantities (½(31.9×10³ kg)(0.75 m/s)² = 8.98 kJ), and the lesson's worked example does the same (line 96: "E = ½(23,000)(1.5)² = 25.9 kJ"). (`grid-fin-moment` is the exception that states its units: "With q in kPa and the area in m² the force is in kN".)
4. **Line 92 (72 in the first reader's report), "a 130 t upper stage" where vehicle-loads says "the whole second stage and its payload".** Left. Same mass, and "upper stage" is the ordinary name for everything above the separation plane in a two-stage vehicle; nothing a reader would misread.
5. The first reader's own fix (`sep-velocity`, `require: m2 > m1`) checked: m1 runs 15–60 and m2 60–200, so 60/60 was the only draw it removes; the solution's "It's the heavier of the two" now always holds.

Other fixes:
- line 182 (162 before `mech-self` moved above it): "[[hot-staging]], which Starship uses, gets around this" printed "hot staging, which Starship uses, ..." with a lower-case letter at the start of a sentence (it is in the main session's scan, proof/scan/start.txt). Now "[[hot-staging|Hot staging]], which Starship uses, ...". (Markup.)

Placement of the rest confirmed: `sep-velocity` (quick), `pusher-force`, `pusher-energy-expr` (The push); `leg-force`, `leg-stroke` (Landing legs); `grid-fin-moment` (Grid fins).

"Hot staging" has no problem. Left: like "Structural mass fraction" in vehicle-loads, it would need a new problem, which is new content.

Prose pointing at problems: none. Raw subscripts outside math: none. Negative values: none possible.

`bun run check --lesson mechanisms`: 0 errors, 0 warnings.

## glossary-struct-2.yaml

Open items from the first reader:
1. **`critical-crack-size`, `short`, called a_c "the crack length"**; for a crack inside a plate a_c is half the length, so read literally the tooltip was a factor of two out, the same fault the first reader fixed in `fracture-toughness`. Fixed: "The crack length at which ... runs: a_c = ..." → "The crack size at which the stress intensity reaches the fracture toughness and the crack runs, $a_c = ...$. Here $a$ is the depth of a crack from an edge, or half the length of a crack inside a plate." (37 words.) The lesson's "The length that comes out is the critical crack size" (line 149) stays: there a has just been defined in context (a crack of length 2a at lines 117 and 131, an edge crack's full depth at line 135), and the quick problem `critical-crack` (Y = 1.12, an edge crack) asks for exactly the depth.
2. **`structural-mass-fraction` symbols.** Left; see vehicle-loads item 5.
3. **`mode-shape`, `long`, "Mode shapes are normally orthogonal".** Left. Both readings are true: modes of different frequency are orthogonal (with the mass as weight; plainly so for the uniform beam of the lesson), and where frequencies coincide they can be chosen so, which the "normally" covers. Rewording it would be taste.

Also checked: every other entry's numbers against the four lessons and the materials lesson (2195 density, yield and modulus; 304L and 301 yields; Inconel 718; specific stiffness 24–28 MN·m/kg from E/ρ; 3¹⁰ ≈ 59,000; 140 dB = 200 Pa; 8.9 g rms; Falcon 9 ε 5.9% and 3.6%). No other change.
- `aka` lists print as plain text in the term popover ("also: running load, N_x") and on the glossary page, so "N_x", "K_t", "K_Ic" show their underscores. They cannot be wrapped in `$…$` (the app joins aka as text, so the dollars would print), and AUTHORING §6's own example is `aka: [Isp, "I_sp"]`, so this is a course-wide convention for search aliases. Left; listed below for a decision.

`bun run check --part structures`: 0 errors, 0 warnings.

## Final checks

- `bun run check --lesson` for vehicle-loads, vibrations-modes, fatigue-fracture, mechanisms, and `bun run check --part structures`: each 0 errors, 0 warnings.
- Every problem of the four lessons instantiated with 300 seeds each (9,000 variants, through the build pipeline in memory) and every printed string scanned for NaN/undefined/Infinity, unreplaced `{{…}}`, float noise, e-notation, −0, doubled signs, and a negative number squared or multiplied without brackets: no hits.
- Raw subscripts outside math in the batch: only the three glossary `aka` aliases below (and a `derived:` line of code, which never prints).

## Left, for the coordinator

- Glossary `aka` aliases "N_x" (`line-load`), "K_t" (`stress-concentration`), "K_Ic" (`fracture-toughness`) print with their underscores in the term popover and on the glossary page. Math cannot go in `aka` (it is joined as plain text), and AUTHORING §6's own example is `"I_sp"`, so whether to keep such aliases is a course-wide call.
- Solutions that put SI numbers into an equation and print the result in kN, kJ or kN/m with no conversion step (vehicle-loads ×5, mechanisms ×2). Correct as equations of quantities and consistent with the prose; if the course wants an explicit "= … N" step, it is a course-wide restyle.
- Sections with no problem, which only new content could fill: vehicle-loads "Structural mass fraction", vibrations-modes "Every structure vibrates", fatigue-fracture "Why a long crack is dangerous", mechanisms "Hot staging".
- vibrations-modes line 158, burnout "about 155 t" (1.3 Hz) against 549 − 411 = 138 t (1.4 Hz): left, since 155 t is consistent with vehicle-loads' 130 t upper stack; a reader who checks against §9 alone will get 138 t.
- `mech-self` in "Stage separation" can, in mixed practice, reach a learner who has read that section but not yet "Landing legs" (see mechanisms item 1); likewise `pogo-self` in "Pogo" before "Breaking the loop" (though the Pogo figure's caption already names the accumulator as the cure). Both placed by the send-back rule of AUTHORING §5.

Totals: all 21 items the first reader left open are settled, 8 fixed and 13 left with evidence (vehicle-loads 1+4, vibrations-modes 3+2, fatigue-fracture 1+3, mechanisms 2+2, glossary 1+2). 2 problems moved (`pogo-self`, `mech-self`). 2 other fixes (vehicle-loads line 207 link, mechanisms line 182 capital).
