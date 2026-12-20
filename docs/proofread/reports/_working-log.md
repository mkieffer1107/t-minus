# Proofread of all lessons: state (kept by the main session)

User request (2026-12-19): "Please review all articles and ensure they read correctly and have no mistakes".
Brief for readers: proof/BRIEF.md. Batches: proof/chunks.txt (26). Reports: proof/<batch>.md (each has "Left for the editor").
Each batch costs about 2% of the weekly Fable allowance. Allowance resets 2026-12-20T02:00Z.

## Batches
Done (launched BEFORE the brief gained "Four things the first readers kept finding", so they did not move
misplaced problems): preflight+systems a57689687da565ea0 · mechanics-1 a5d142a1891e5c1a5 · mechanics-2 ad33cd5c88ca0dc05 ·
math-1 a39b59bae6c2aa3c4 · math-2 a33dd7276378e558f · propulsion-1 adb4abcda41937268 · propulsion-3 a22a397168ad4c6ef
Running: propulsion-2 ad00e389e89b0f615 (old brief) · flight-1 ab44ecc3d8131cdca · flight-2 adbbf0477015cce72 ·
structures-1 a9ab914821501ae35 · structures-2 a2c01b1b2e49a4368 (new brief)
Not started (14): thermal, electronics-1, electronics-2, electronics-3, attitude, control-1, control-2, orbits-1,
orbits-2, gnc-1, gnc-2, comms-1, comms-2, capstone.
  - attitude: tell it rotations-3d / gimbal-lock-equivalent prints "\psi_2 + -15^\circ" (negative value needs parentheses).
  - Prompt template: same as the others ("You are a proofreader ... Your batch name is `X` ... read BRIEF.md ...").

## Done by the main session (uncommitted)
- src/build/markdown.ts: error when a table's rows differ in cell count (a `|` inside a formula); fixed the two tables
  (stability-poles L122, gravity-assist L318) with \lvert \rvert.
- Section headings with formulas are typeset: `titleTex` on sections (markdown.ts, pipeline.ts, core/types.ts),
  `SectionTitle` in src/app/content/Tex.tsx, used in Lesson.tsx and Practice.tsx. Section ids verified unchanged.
- Dev server restarted (serverId 967e7cd6-622f-4cf3-9ab0-c5e5c1982280) so the content watcher has the new pipeline.
- Scans in proof/scan/: scan.py (built text), variants-scan.ts and neg-scan.ts (problem variants). Clean except as noted here.

## Editor to-do (after the batches)
1. nozzle-performance heading "## A number for the nozzle: C_F" -> wrap as `$C_F$` (slug stays the same; verify ids).
2. Raw subscripts printed outside math (53 hits: objectives E_b/N_0, I_sp, R_DS(on); self-graded rubric lines; glossary
   shorts such as combustion-efficiency, direction-cosine-matrix, yaw-pitch-roll, control-moment, normal-force-slope,
   aerodynamic-moment, jet-damping, pitch-plane-model, minimum-impulse-bit, peak-deceleration; opamps V_out; lab-landing
   "Find the t_go window"). Re-run the scan at the end and wrap what is left in `$…$`.
3. First-wave lessons: move the misplaced problems the readers listed (weightless-iss; propulsive-efficiency, kinetic-per-kg;
   centrifugal-at-pad, launch-east-explain; why-shallow-discharge; square-amplitude; terminal-expression; pitch-time + its
   example) and check "problem below" wording. Cheapest: resume each first-wave agent with a follow-up message.
4. Cross-file decisions from reports: TEA-TEB dash and solid Isp range in glossary-prop-3; molar mass symbol (script M vs M)
   in combustion, turbopumps-feed, glossary-prop-2; storable Isp 310-330 vs 300-330; RL10 465 s "Centaur and Delta IV" vs
   AUTHORING §9 Centaur 450; reader-facing "the widget" (engine-cooling:182, perturbations:260, ascent-guidance:56,
   laser-physics:192); Vandenberg "due east" in three circular-motion problems; second-order-odes slow-time-constant
   tolerance; first-order-odes cooling-part needs a `require`; approximations L47 g0 source; damping 0.5-2% vs 0.01-0.05;
   design-an-engine L374/L200 "problem below"; how-this-works why-answer-first quick flag; fourier L285 link retarget.
5. One report-only agent for cross-course consistency of repeated facts (engines, vehicles, constants), then fix.
6. Tests for the table check and titleTex in tests/qa-build.test.ts.
7. Final: re-run scans, `bun run check`, typecheck, `bun test`, `bun run build`, phone sweep (qa/sweep/sweep.mjs with
   lessons.json/pages.json/gallery.json), verify ids unchanged vs qa/fresh/src/generated/course.json, commit
   (Co-Authored-By: Claude Fable 5.2), push, confirm the Pages deploy.

## Update: propulsion-2 (ad00e389e89b0f615) is DONE too, so all eight first-wave batches are in.
Extra editor items from it: molar mass symbol M vs script M across propulsion; injection-ignition L82 'Sutton's table' (may be Huzel and Huang); Starship flight 15 details and the F-1 'program manager' attribution unconfirmed; solid and hypergolic Isp/density ranges differ between combustion, specific-impulse, solid-hybrid and the glossary; injector-baffle aka 'acoustic cavity'.

## Update 2: flight-1 (ab44ecc3d8131cdca) and structures-2 (a2c01b1b2e49a4368) DONE. gnc-2 started (a41ab49739eb29d96).
Still running: flight-2, structures-1, gnc-2. Not started (13): thermal, electronics-1/2/3, attitude, control-1/2, orbits-1/2, gnc-1, comms-1/2, capstone.
A background sleep (bmznmkmcg) wakes the main session just after the 02:00Z reset: then launch the 13 remaining batches (8 first, then 5), with the extra 'raw subscript' paragraph used in the gnc-2 prompt.
Editor items: scale height 7-8.5 vs 6-8.5 km (max-q vs atmosphere); density ratio 100 km to 400 km 100,000 vs 200,000 (atmosphere L430); capsule beta 692 outside table range (aero-forces terminal-velocity); two-prompt self problems sharing a solution (several); vibrations-modes L158 burnout mass 155 t vs 138 t; mechanisms sep-velocity got require m2 > m1 (fine).

## Update 3 (2026-12-20 01:25Z): user said "run more subagents in parallel", "highest reasoning effort", "as many as possible",
"not in smaller batches", "don't worry about weekly usage limit".
All launched with model opus (Opus 5.5; Fable was at 97% until the 02:00Z reset) and effort max:
- First reads (BRIEF.md), 13: thermal ad2db02f910deb0e6 · electronics-1 ad71d4f6322ddfc76 · electronics-2 acda3bf9546a524ee ·
  electronics-3 a996695c951183dae · attitude a20f6cc12f68546ff · control-1 a3c048c29fe82e0ce · control-2 afabe1955733beeba ·
  orbits-1 ae258ee987cbce88d · orbits-2 aaafca35dcfc9b0d1 · gnc-1 a554b27eb88807729 · comms-1 a7ca02868c37931c6 ·
  comms-2 ac0291ade067fb865 · capstone ab1c7e9b4c3c0e9d5.  gnc-2 a41ab49739eb29d96 (Fable, older launch) still running.
- Editor passes (BRIEF2.md; report in proof/<batch>-editor.md), 12: preflight+systems a8fff02b7d0d96b7c · mechanics-1 a1872b30a599adf15 ·
  mechanics-2 ad11063c67d56acca · math-1 af443c6e350f5e25d · math-2 af5fda8b263159f27 · propulsion-1 abfe15f8353891d11 ·
  propulsion-2 ac7c88fe667bbdaa0 (also fixes the C_F heading) · propulsion-3 ac788909129cfde70 · flight-1 a9bf1d709000aa051 ·
  structures-1 afebf1180775a825a · structures-2 a9b60a00d78ef5939 · flight-2 adbf1aaee63521121.
- flight-2 and structures-1 first reads are DONE (reports in proof/).
- When each of the 14 second-wave first reads finishes, launch its editor pass (same BRIEF2 template) if its report leaves open items.
- Editor to-do 6 (tests) is DONE: tests/qa-build.test.ts has "content pipeline: tables" and "formulas in section headings" (5 tests pass).
- Editor to-do 1 (C_F heading) and 3, 4 are delegated to the editor passes; check their reports.
- New scans to write/run at the end: "last lesson / next lesson" references vs course order; bare [[term]] at a sentence start (prints
  lower case); bare [[abbr]] next to the spelled-out name (prints the name twice); raw subscripts outside math.

## Update 4 (2026-12-20 01:45Z): 13 more agents launched (opus, effort max). 39 running in all.
- Figure wording (BRIEF3.md, files in proof/figs.txt, reports proof/fig-*.md; text-only edits in src/widgets/<part>):
  fig-propulsion-a af2b5aa37ae17182b · fig-propulsion-b a02bdb5c978f7a5f0 · fig-labs-a a9f5911a99c39e83e · fig-labs-b ae7f4c66c3e663177 ·
  fig-electronics a07e422a8bec7e1a3 · fig-comms abc43f7b30f766019 · fig-orbits-gnc aa04dfba2a9126cec · fig-attitude-control af86dbd051e8f4387 ·
  fig-math-mechanics ae6ac7ae80538ed15 · fig-flight-structures ab5d33100b8c57759.
- Report-only consistency checks (BRIEF4.md): engines a9a289f006ec75c0c -> proof/consistency-engines.md · vehicles a2a1331c7b2921f0b ->
  proof/consistency-vehicles.md · constants acc6cef9ad8d54618 -> proof/consistency-constants.md. Apply their fixes myself after the lesson agents finish.
- After the 02:00Z reset launch new agents on Fable 5.2 (omit `model`) with effort max: user said highest effort, don't worry about the weekly limit.
- My own fixes to make once files are free (scan: proof/scan/links-scan.ts, `bun links-scan.ts <repo> start|order`):
  12 bare glossary links that start a sentence or a table cell and print in lower case (proof/scan/start.txt) -> write [[id|Capitalized]]
  (in a table: [Text](term:id)); radiation-space L36/L46 "the last lesson" points at heat-transfer-modes, two lessons back (check the thermal
  reader fixed it); re-run raw-subscript scan; `bun test` after figure-text agents (a test may quote text they corrected).
- Tests added: tests/qa-build.test.ts "content pipeline: tables" and "formulas in section headings" (pass).

## Update 5 (01:31Z): gnc-2 first read DONE; its editor pass launched a1b893fb053e65b0c (opus, max). 40 agents out, 39 running.
Cross-batch item from gnc-2: glossary-gnc-2 `landing-burn` (in gnc-1's files) says "sometimes starting on three"; make it agree with what
the gnc-2 editor decides for booster-recovery L44.

## Update 6: page-code fixes by the main session (uncommitted), all tested
- src/app/content/sentence.ts (new) + Blocks.tsx `Inlines` `lead` prop: a bare [[term]] that opens a sentence prints with a capital
  (not in table cells: `<td>` passes lead={false}, because many tables write row labels small). So the 12 "START" scan hits need NO
  content edits. Verified in the browser (glossary capture-burn: "Aerocapture and aerobraking").
- src/app/content/Tex.tsx `aliasTex` + `Aliases`, used in Term.tsx and Glossary.tsx: glossary aliases typed as plain symbols (I_sp, v_esc,
  48 of them) are typeset. Verified in the browser. Tests: tests/qa-text.test.tsx (5 pass).
- The user is reading in browser tab-1: never navigate tab-1. Use tab-2 (mine, background).
- Done: structures-1 editor, math-2 editor, fig-attitude-control, fig-math-mechanics (reports in proof/). BRIEF5.md = brief for
  "figure editor" agents that fix logic faults the figure proofreaders reported (report proof/<batch>-editor.md).
- Leftovers for me: laplace-transform summary "e^(-st)" -> "e⁻ˢᵗ"; figures with no alt text at control/02-transfer-functions:103,
  control/01-feedback:50, preflight/02-anatomy-of-a-rocket:55; lesson vectors-kinematics L139 "press play" -> "press **Coast**";
  anatomy figure "About 2.7 t" of propellant per second vs lessons' 2.8.

## Update 7 (01:45Z)
Figure editors launched (BRIEF5, opus max): fig-attitude-control a052cdc42001808a6 · fig-math-mechanics ac854ec185633d95a ·
fig-electronics aa0e219e8affa0c94 (may also edit message strings in the sim circuit.ts) · fig-propulsion-a a90c73468c0b78ccd.
Still to launch a figure editor for (when their proofreader finishes): fig-propulsion-b, fig-labs-a, fig-labs-b, fig-comms, fig-orbits-gnc,
fig-flight-structures.
Sent to propulsion-2 editor: make full-flow wording exact ("nearly all of each propellant to its own preburner") in engine-cycles L320/L379
and glossary-prop-2 L119.
flight-2 editor DONE (12 fixes; Apollo 5.6 to 7.2 g; skydiver glossary now ~44 m/s). Cross-batch leftovers:
- nonlinear-linearization uses a 55.4 m/s skydiver vs glossary terminal-velocity "about 44 m/s" (β = 120): decide after the constants
  consistency report (maybe glossary should give the β and say real jumpers reach 50 to 55 m/s).
- thermal: lesson 04-radiators-heat-rejection L261 has the radiator claim backwards (see fig-electronics.md / its editor report) -> give to
  the thermal editor pass.
- fig-math-mechanics: lesson vectors-kinematics L139 "press play" -> "press **Coast**".
- math-1 editor DONE (13 settled, 7 problems moved, g_surface in approximations, require on cooling-part).
- preflight+systems editor DONE; fig-orbits-gnc proofread DONE. laplace summary fixed by me (e to the −st).
- Figure editors also launched: fig-orbits-gnc a9d24e987a649c66c · fig-propulsion-b a124225e5fe0a84a1 (owns engine-plumbing.tsx and
  engine-cycle-diagram.tsx; fig-propulsion-a editor owns _engine-plumbing-model.ts and was told so).
- Lesson sentences reported by figure readers, to apply when the propulsion editors are done: 10-engine-cycles:175, 16-design-an-engine:347,
  11-turbopumps-feed:233 (see proof/fig-propulsion-b.md and its -editor.md).
- Figure editors still to launch when proofreaders finish: fig-labs-a, fig-labs-b, fig-comms, fig-flight-structures.
- propulsion-3 editor DONE (16 settled, 4 problems moved; design-an-engine 4 m -> 4.5 m; throttling 70% wording; electric-propulsion mN/kW). Check at the end: glossary-prop-3 solid-rocket-motor Isp reads 265–295 s (propulsion-2 editor should have done it).
- Launched: figure editors fig-comms ad2c46b17cde44228 · fig-flight-structures af07eef3df1a66018; lesson editor passes gnc-1
  afe5a0b955d21f35a · capstone (just now). Figure editors still to launch: fig-labs-a, fig-labs-b.
- mechanics-2 editor DONE; I fixed its leftover `isentropic-temperature` (per-gas temperature ranges via cases tlo/dt + derived T1).
- src/widgets/lib/Plot.tsx tickLabel: axis ticks now print a real minus sign (my fix).
- Lesson editor passes still to launch when first reads finish: thermal, electronics-1/2/3, attitude, control-1/2, orbits-1/2, comms-1/2.
- capstone editor a49f9907262af5740 · fig-labs-b editor a19e2c7717dcc8d6b launched. Only fig-labs-a figure editor remains to launch.
- Lesson replacements that figure editors will report (apply when lesson owners are done): PID lab lesson (4.4 s period, "several seconds"),
  landing ellipse 65 × 55 m (gnc-2 editor may already have it), GPS recap "nearly 100 km" -> 89 km (comms-2), "Nelder-Mead" -> en dash in
  the ascent lab lesson, capstone-design L375 (capstone editor has it), radiators L261 (thermal), engine-cycles 175 / design-an-engine 347 /
  turbopumps-feed 233, vectors-kinematics L139, laser-physics pump sentence.
- thermal first read DONE (22 fixes, 8 problems moved); thermal editor a5985454b315f8e16 launched (has the radiators L261 item).
- electronics-3 first read DONE (20 fixes); its editor ad47fcb6301d49f08 launched. Remaining first reads: electronics-1, electronics-2, attitude, control-1, control-2, orbits-1, orbits-2, comms-1, comms-2.
- control-2 first read DONE (26 fixes, 3 problems moved); its editor a2873fc070c44b6ce launched. Remaining first reads: electronics-1, electronics-2, attitude, control-1, orbits-1, orbits-2, comms-1, comms-2.
- structures-2 editor DONE (21 settled, 2 problems moved). Both structures batches are finished.
- electronics-1 first read DONE (23 fixes, 1 problem moved); its editor launched. Remaining first reads: electronics-2, attitude, control-1, orbits-1, orbits-2, comms-1, comms-2. Note: the three consistency checkers spawned their own sub-agents (about 20, report-only).
- control-1 first read DONE (12 fixes, 2 moves); its editor ab6bf70c811d7083e launched (owns the PID lab lesson fixes, alt text for feedback L50 and transfer-functions L103). electronics-1 editor aae0ba5580bbbb614. fig-labs-b editor told: 'setpoint' in labels, do not change the PID sim. Remaining first reads: electronics-2, attitude, orbits-1, orbits-2, comms-1, comms-2. Remaining alt text: 00-preflight/02-anatomy-of-a-rocket.md:55 (mine at the end).
- gnc-2 editor DONE (18 settled, 1 move; landing burn 'on one engine (on some flights three, cut back to one before touchdown)'; ellipse 70 × 55 m). gnc-1 editor told to match landing-burn glossary entry.
- propulsion-2 editor DONE (23 settled, 2 moves, C_F heading typeset with slug unchanged, molar mass now \mathcal{M} in combustion + turbopumps-feed). Passed on: capstone L303 full-flow wording; mixture-ratio-explorer M label; attitude 'the problem below' (tell attitude editor).
- orbits-1 first read DONE (22 fixes, 3 moves); its editor launched (told to re-check the 'orbit plane through the launch site' rewording, mu values per §9). Remaining first reads: electronics-2, attitude, orbits-2, comms-1, comms-2.
- comms-1 first read DONE (20 fixes, 10 moves); its editor launched (decides T_sys vs T_s: tell the comms-2 editor to follow; default T_sys). Remaining first reads: electronics-2, attitude, orbits-2, comms-2.
- propulsion-1 editor DONE (11 of 13 fixed, 12 moves; delta-v total now 8.5–9.8; solids 265–295 s; RL10 450/465 s). Propulsion lessons all finished.
- attitude first read DONE (29 fixes, 2 moves); its editor launched (glossary short/formula hover card; yaw/roll at 90°; precession wording). Remaining first reads: electronics-2, orbits-2, comms-2. Unit carets: gnc lab-landing fixed by me; control-1 and control-2 editors told.
- comms-2 first read DONE (12 fixes, 3 moves); its editor launched: owns the latency model change to 2h + d(R+h)/R in lesson + problem + src/widgets/comms/latency-by-route.tsx (fig-comms editor told to leave the formula). T_sys is the part's symbol. Remaining first reads: electronics-2, orbits-2. FINAL CHECK: latency numbers agree in lesson, drawing, problem and widget; tests pinning latency.
- flight-1 editor DONE (15 settled: 9 fixed, 6 left with reasons; atmosphere density ratio 200,000; glossary 'formula:' key exists and keeps the hover card). Flight part finished. Still running lesson editors: mechanics-1, gnc-1, capstone, thermal, electronics-1, electronics-3, control-1, control-2, orbits-1, comms-1, comms-2, attitude.
- electronics-2 first read DONE (31 fixes incl. 5 moves); its editor launched ('widget' -> 'figure' in reader text, 'round' -> 'around'). Only first read still out: orbits-2. FINAL SCAN to add: reader-facing 'widget' and British 'round' across content/.
- fig-electronics editor DONE (238 tests pass; new tests/qa-fig-electronics.test.tsx; I2C write now 200 µs; UART bits D0–D7; heat-modes throat 50 MW/m²). I unified the two ripple labels. FOUND: 39 circuit presets + sim + lib files were on no list -> batch fig-circuits added to figs.txt and launched.
- fig-propulsion-a editor DONE (150 tests pass; new tests/engine-plumbing-labels.test.ts). fig-circuits agent launched (39 presets + sim strings + lib strings). At the end (mine): lesson 10 engine-cycles 'gas-gas' x2 -> 'gas–gas'; lesson 09 line 201 tidy-up (see fig-propulsion-a-editor.md).
- fig-attitude-control editor DONE (momentum-exchange LOOP 0.25->0.05 so the slew ends at 67 s; euler-angles lock only at ±90°; full suite 492 pass at that time; new tests/qa-fig-attitude-control.test.tsx). Figure editors still running: math-mechanics, orbits-gnc, propulsion-b, comms, flight-structures, labs-b, circuits. fig-labs-a proofread still running.
- orbits-2 first read DONE (27 fixes, 0 moves). ALL 26 FIRST READS DONE. orbits-2 editor launched. Lesson editors running (14): mechanics-1, gnc-1, capstone, thermal, electronics-1/2/3, control-1/2, orbits-1/2, comms-1/2, attitude.
- fig-labs-a proofread DONE (0 text fixes needed). I fixed: fmtDuration "60 min" (3570 s threshold), "S2 burnout" -> "Stage 2 burnout",
  lab-landing L381 max–min–max sentence. No fig-labs-a editor needed.
- mechanics-1 editor DONE (18 settled, 6 moves, 10 solutions' printed arithmetic). TOOL: scratchpad/m1/arith2.ts finds printed products
  that do not multiply out across every variant -> run course-wide AFTER the lesson editors finish (launch an agent per few parts).
- fig-math-mechanics editor DONE (136 tests; new tests/qa-fig-math-mechanics.test.tsx; free-body labels, anatomy 2.8 t/s, oscillator cycles).
  I applied its 3 lesson sentences (forced-response L328, thrust L386 -> 2.8, vectors-kinematics L139 -> press **Coast**).
- NEXT: arithmetic-scan agents (proof/scan/arith2.ts) on finished parts: A = preflight+mechanics+math+systems, B = propulsion, C = flight+structures.
  Later the same for thermal, electronics, attitude, control, orbits, gnc, comms, capstone once their editors are done.
- 02:00Z reset passed. Launched on Fable 5.2 (effort max), BRIEF6.md (printed arithmetic, scan/arith2.ts): arith-a a6c7976dc4242d2b6
  (preflight, mechanics 08–12, math, systems) · arith-b a073630f5c8349ac6 (propulsion) · arith-c a177e232341b8655f (flight, structures).
  Reports proof/arith-{a,b,c}.md. STILL TO LAUNCH arith for: thermal, electronics, attitude, control, orbits, gnc, comms, capstone
  (after each part's lesson editors finish).
- fig-comms editor DONE (147 tests; new tests/comms-figures.test.tsx; crosslink 1,970 km both figures; handover 270 s visible / 260 s cadence; EIRP label). Lesson items sent to comms-1 and comms-2 editors. Figure editors still running: orbits-gnc, propulsion-b, flight-structures, labs-b, circuits.
- fig-orbits-gnc editor DONE (142 tests; new tests/qa-fig-orbits-gnc.test.tsx; Lagrange (m/3M)^(1/3); Kepler step count; lander caption). inertial-navigation L353 wording sent to gnc-1 editor. Its report lists optional lesson changes (orbits lessons?) -> check at the end. Figure editors still running: propulsion-b, flight-structures, labs-b, circuits.
- thermal editor DONE (9 fixed, 6 left with reasons; radiators L261 corrected). I fixed the radiators summary. Thermal lessons finished -> arith-d launched for thermal. AT THE END: 'the other way round' -> 'around' course-wide (about 26 uses), after all editors finish.
- fig-propulsion-b editor DONE (148 tests). I applied: plumbing model 'most of the hydrogen' x3, engine-cycles L175, turbopumps-feed L233. Figure editors still running: flight-structures, labs-b, circuits.
- electronics-3 editor DONE (7 settled; serial-buses figure intros; lab-servo-gimbal L445; two problems made quick). UART stop label 'P' left: the group row under it already reads 'stop'. Lesson editors running (11): gnc-1, capstone, electronics-1, electronics-2, control-1, control-2, orbits-1, orbits-2, comms-1, comms-2, attitude.
- fig-labs-b editor DONE (201 tests; all lab numbers via formatNumber; hopper tilt message; 'setpoint'). I fixed fmtKm '−0 m' and Nelder–Mead. PID measurements sent to control-1 editor; GPS 'about 90 km' to comms-2 editor. Figure work left: fig-flight-structures editor, fig-circuits.
- control-2 editor DONE (14 settled; Kalman measurement function renamed h -> c in lesson + 2 glossary entries; slosh 0.6 Hz; muc-for-h1 prompt). CHECK AT END: figures/other lessons still writing h(x) for the measurement function.
- 02:2x USER: make a note, prioritize finishing the earlier lessons, pause; resume later. ACTION: wind down later-part agents at a clean point; let arith-a/b/c/d and fig-flight-structures finish; then checks, note, commit, push.
- WIND-DOWN (user asked to pause). Editors back: attitude (done, complete), electronics-1 (paused; NOT DONE: why-low-pass placement,
  several-prompts pass on 14 of 18 multi-prompt problems), electronics-2 (paused; NOT DONE: pwm-average-current should say the motor is
  stalled; figures/transistors-bjt-energy.svg title mixes drift/diffusion), gnc-1 (complete; landing-burn source is secondary).
  fig-flight-structures editor done (new tests/qa-fig-flight-structures.test.tsx); I applied vibrations-modes L104 and stress-strain
  L222/226 (150 -> 100 MPa). Full suite at 02:15Z: 519 pass, typecheck clean. ids.ts (scan/): BAD 0, 118 problems moved, 4 quick changes.
  Still to hand back: capstone, control-1, orbits-1, orbits-2, comms-1, comms-2 editors; fig-circuits; arith-a/b/c/d; 3 consistency checkers.
- Back and complete: control-1 editor (PID lab numbers all match the simulator; 2 m step; Engine lag on only in Feel P; setpoint),
  capstone editor (18 settled, 8 moves; ship Isp 365 s throughout; design-review always drawn). control-1 NOT DONE: six older alt texts
  with raw "ω_n" subscripts in 09-control. Still out: orbits-1, orbits-2, comms-1, comms-2; fig-circuits; arith-a/b/c/d; consistency x3.
- Back: orbits-1 editor (paused; 11 settled; NOT DONE: several-prompts sweep, negative-placeholder sweep, window-spacing still uses
  Baikonur/Tanegashima), orbits-2 editor (paused; 6 of 8 lessons settled, 4 moves; NOT DONE: three-body (Lucy tense L232, why-halo rubric
  L341, recap L358, placement), lab-orbit-sandbox (6,371 vs 6,378 sentence, numbers vs figure model, L196, L91, placement of 7 problems),
  glossary-orbits-3 halo 'Lissajous' alias). Kepler figure: slider goes to e = 0.9 where the counter shows 5–6 steps (check its caption).
  Still out: comms-1, comms-2; fig-circuits; arith-a/b/c/d; consistency x3.
- Back: comms-1 editor (complete for its items; T_sys everywhere in comms-1; Ka 27–40 GHz; 2 moves; NOT DONE: deep-space-network T_s
  (comms-2 has it), Huffman SVG "code word", link-budget L351 EIRP 51 dBW, gain-beam-trade array half), fig-circuits (paused: 39 presets
  simulated, 37 compared with lessons; NOT DONE: gate-pulldown and valve-driver vs lessons, all of src/widgets/lib and registry.ts;
  lesson replacements NOT applied: electronics 09 L338 and 12 L253 "about 1,200 V" (readout 1.00 kV), 04 L358, 14 L115; decision on
  units.ts FLOOR). Still out: comms-2 editor; arith-a/b/c/d; consistency x3.
- Back: comms-2 editor (paused; latency model changed everywhere to 2h + d(R+h)/R, break-even ~1,300 km, saving 12 ms; T_sys in
  deep-space-network; crosslink 1,970; NOT DONE: lab matrix rename A -> W (L228-232), move pseudorange-partial, photons-per-bit solution
  wording, BRIEF2 tasks 5 and 6 not re-scanned, placement not checked in deep-space-network and laser-physics).
  ALL LESSON EDITORS BACK. arith-a/b/c/d told: finish lessons in course order for ~15 min, then report done/not scanned.
  Still out: arith-a/b/c/d; consistency x3 (told to write up).
- consistency-engines report in (26 disagreements + 9 notation, NOT applied; replacements in consistency-engines.md). Anatomy figure alt text added by me.
- consistency-constants report in (39 value disagreements + ~36 notation clashes, NOT applied). Worth applying first in earlier parts:
  02-math/01-approximations "One kilometer higher" a = 6,780 km/92.6 min -> 6,771 km, 5,545 s, 92.4 min (answer 1.23 s unchanged);
  06-thermal/03-radiation-space eclipse "about a third ... 35 minutes" vs 0.39 and 36 min elsewhere. §9 itself: Moon mu 4,905 (JPL 4,903),
  "Orbits part uses 6,378" while orbits 01–05, 15 and the lab use 6,371.
- Browser (tab-2): glossary delta-v-budget table cells lower case and consistent; no KaTeX errors. docs/proofread/ created (briefs, lists, tools).
- Waiting: arith-a/b/c/d, consistency-vehicles. Then: apply 2 fixes above, full checks, STATUS.md, copy reports, commit, push.
- consistency-vehicles report in (31 disagreements + 9 single-place errors + 10 notation; stopped part way; NOT applied; helper reports in proof/vehicles-parts/). All three consistency reports are in. Waiting: arith-a/b/c/d only.
- arith-d back (paused): thermal lessons 1–2 done (8 problems fixed), 4 not scanned (faults already located listed in arith-d.md). sigma now printed to 8 figures in lessons 1–2 (taste question). Waiting: arith-a/b/c.
- arith-c back (paused): flight 01 atmosphere and 02 aero-forces done (8 problems); 16 lessons NOT DONE with tool output listed in arith-c.md; wider checker copied to docs/proofread/tools/arith-check.ts. Decisions open: bare SI numbers set equal to kPa/kN results (14 more problems); beta at two precisions in drag-deceleration. Waiting: arith-a, arith-b.
- arith-a back (paused): done how-this-works, anatomy-of-a-rocket, rotational-dynamics, oscillations, fluids (13 problems); NOT DONE thermo-gases, thermo-processes, all math (15), all systems (4); chain.ts copied to docs/proofread/tools/arith-chain.ts. I applied: approximations 6,771 km/5,545 s/92.4 min; radiation-space eclipse two-fifths/36 min; thermal sigma back to 5.67 with approx signs. Waiting: arith-b only.
- arith-b back (paused): propulsion 01 thrust and 02 rocket-equation done (7 problems); 15 lessons NOT scanned; deep.ts checker. ALL AGENTS BACK. Next: review arith-b prompt change, full checks, STATUS, commit, push.
