# Proofread of every lesson and figure: paused on 19 December 2026

The owner asked for every article to be reviewed so that it reads correctly and has no mistakes. The work was done on 19 December 2026, by many readers working in parallel, and was paused at the owner's request before it was finished. This note says what is done, what is left, and how to pick it up.

Everything described here is committed. Nothing is waiting in the working tree.

## What was done

Each of the 161 lessons was read in full, word for word, twice, by two different readers:

1. **First read** (`briefs/1-first-read.md`). One reader per batch of five to eight lessons. Language, references to other lessons, consistency inside the lesson, physical correctness, and markup that prints wrong. Every problem was sampled and every worked number recomputed.
2. **Editor pass** (`briefs/2-editor-pass.md`). A second reader settled what the first left open, with evidence, and checked that each problem sits in the section that teaches it.

Beside the lessons:

3. **Figure wording** (`briefs/3-figure-wording.md`). Every caption, label, readout and message in the interactive figures, compared with the lesson that shows the figure.
4. **Figure fixes** (`briefs/5-figure-fixes.md`). Faults the figure readers found in what a figure computes or shows.
5. **Consistency across the course** (`briefs/4-consistency.md`). Facts that are repeated in several lessons (engines, vehicles, constants, notation), compared with each other and with sources. Report only: nothing from these three reports has been applied yet.
6. **Printed arithmetic** (`briefs/6-printed-arithmetic.md`). A script tries every variant of every problem and lists printed lines of working that are false for the numbers printed in them.

The batches are listed in `lesson-batches.txt` and `figure-batches.txt`. Every reader's report is in `reports/`.

## Where each part stands

"Both reads" means the first read and the editor pass are finished for every lesson in the part.

| Part | Two reads | Printed arithmetic | Other things left |
|---|---|---|---|
| 00 Preflight | done | done (2 of 2 lessons) | none known |
| 01 Mechanics | done | done for 08 to 10; 01 to 07 had only the first, weaker scan; 11 and 12 not scanned | none known |
| 02 Math | done | not scanned (0 of 15) | none known |
| 03 Propulsion | done | done for 01 and 02 (2 of 17) | consistency report (engines) |
| 04 Flight | done | done for 01 and 02 (2 of 9) | consistency report (vehicles) |
| 05 Structures | done | not scanned (0 of 9) | consistency report (vehicles) |
| 06 Thermal | done | done for 01 and 02 (2 of 6) | none known |
| 07 Electronics | first read done; editor pass finished for batch 3, paused for batches 1 and 2 | not started | see section 2 |
| 08 Attitude | done | not started | none known |
| 09 Control | done | not started | six older alt texts print raw subscripts ("ω_n") |
| 10 Orbits | first read done; editor pass paused for both batches | not started | see section 2 |
| 11 GNC | done | not started | consistency report (vehicles) |
| 12 Comms | first read done; editor pass finished for batch 1, paused for batch 2 | not started | see section 2 |
| 13 Systems | done | not scanned (0 of 4) | none known |
| 14 Capstone | done | not started | consistency report (vehicles) |

So the two reads are finished for 20 of the 26 lesson batches, which is every lesson in parts 00 to 06, 08, 09, 11, 13 and 14. The printed-arithmetic check, which was added late, is finished for 11 of the 161 lessons.

Figures: all nine groups are read and fixed. The 39 circuit presets were found late (they were on nobody's list): all were run through the simulator and 37 compared with their lessons.

## What is left, most important first

### 1. Apply the three consistency reports

Nothing in them has been applied except the two items marked "applied" below. Each report gives the file, the exact quote, the evidence and replacement text. Lines have moved since they were written, so find each place by its quote.

- `reports/consistency-engines.md`: 26 disagreements and 9 notation points. The most serious: Merlin's minimum thrust (300 kN in throttling-gimbaling, 338 kN in the guidance lessons, the capstone and three figures); ion and Hall specific impulse ranges mislabeled in two glossaries and two lessons; hydrazine at 220–235 s in four places and 200–230 s in one problem; a spiral to geostationary orbit drawn and described as "hundreds" of turns where it is about 3,200.
- `reports/consistency-vehicles.md`: 31 disagreements, 9 single-place errors, 10 notation points. It stopped part way; its last section lists what it did not check. The most serious: `gps-ebn0` offers a 100 bit/s GPS message (it is 50); `doppler-v` has the ground station transmit at 8.4 GHz (the uplink is 7.2); a problem gives the Saturn V second stage 4 or 5 engines (five); Falcon 9 burnout mass 155 t in vibrations-modes against 138 t elsewhere; the Shuttle's reentry peak (3 g in the table, about 1.5 g flown).
- `reports/consistency-constants.md`: 39 value disagreements and about 36 notation clashes. Applied: the orbit radius in approximations ("One kilometer higher" now uses 6,771 km, 5,545 s and 92.4 minutes) and the eclipse time in radiation-space (up to two-fifths of the orbit, about 36 minutes). Not applied, and needing a decision by the owner or by AUTHORING §9: §9 says the Orbits part uses an Earth radius of 6,378 km, but orbits lessons 01 to 05 and 15 and the sandbox lab use 6,371 km; §9 gives the Moon's μ as 4,905 km³/s², JPL gives 4,903 (the orbits lessons were set to §9's value during this pass).

### 2. Finish the five paused editor passes

Each report ends with a NOT DONE list, by file and line.

- `reports/electronics-1-editor.md`: placement of `why-low-pass`; the several-prompts check on 14 of 18 multi-prompt problems.
- `reports/electronics-2-editor.md`: `pwm-average-current` should say the motor is stalled; the title in `figures/transistors-bjt-energy.svg` mixes up drift and diffusion.
- `reports/orbits-1-editor.md`: the several-prompts and negative-number sweeps; `window-spacing` still uses Baikonur and Tanegashima.
- `reports/orbits-2-editor.md`: three-body and lab-orbit-sandbox are not started (Lucy "is visiting" the Trojans, though its first Trojan flyby is August 2027; the `why-halo` rubric; the lab's radius sentence and its numbers against the figure's model); the "Lissajous" alias in glossary-orbits-3.
- `reports/comms-2-editor.md`: rename one of the two matrices called A in the GPS lab; move `pseudorange-partial`; the wording of the `photons-per-bit` solution; placement not checked in deep-space-network and laser-physics.

### 3. The printed-arithmetic check, which is barely started

This check was added late, after one editor found that a problem's printed working can be false for the numbers printed in it: the answer is right, but a line such as "140/15.6 = 9" does not hold, because 15.6 is a rounded copy of the number the code used. Four checkers then worked for about twenty minutes each before the pause. In the 11 lessons they finished they fixed 36 problems, about three in every lesson, so the rest of the course certainly has more. The answers themselves are not affected. Only the working shown in solutions is.

Finished, with every remaining hit explained in the report: how-this-works, anatomy-of-a-rocket, rotational-dynamics, oscillations, fluids (`reports/arith-a.md`); thrust, rocket-equation (`reports/arith-b.md`); atmosphere, aero-forces (`reports/arith-c.md`); heat-transfer-modes, thermal-circuits (`reports/arith-d.md`).

Not scanned: every other lesson. Each report lists, lesson by lesson, what the tools flagged in the lessons its checker did not reach. These are leads, not findings: nobody has read them. The raw tool output is in `arithmetic/`. The heaviest:

- systems `rss-reserve` (5,683 of 9,826 variants print a false line) and `array-with-recharge` (3,852 of 4,050).
- mechanics `heat-rigid-tank` and `enthalpy-of-exhaust`: a bare product set equal to a result in joules, in every variant.
- buckling `pressure-net-stress` (1,726 of 1,809); stress-strain `parallel-load-share` ("70,000 × 0.00133 = 93.33 MPa", 1,780 of 2,014); materials `cryo-thickness` ("1.19 − 0.676 = 0.515"); lab-ascent-sim `vertical-gravity-loss` ("9.807 × 139.1 = 1365").
- thermal `radiator-area` (2,355 of 8,640) and `zbo-power` (77 of 120); three thermal-protection results printed in a different unit from the product beside them.
- propulsion: specific-impulse `fixed-volume` prints "× 9.807" where the code uses 9.80665 (confirmed, not fixed); leads in nozzle-flow `choked-mass-flow`, engine-cooling `wall-temperature`, electric-propulsion `burn-duration`, staging `equal-stages`, throttling-gimbaling `differential-equivalent`, combustion `fixed-volume-dv`.

The tools. `tools/arith2.ts` is the scanner the brief names. It sees only two-number products, quotients, sums and differences, so it misses most faults; each checker wrote a wider one, kept with its outputs:

- `arithmetic/a-preflight-mechanics-math-systems/chain.ts` evaluates whole printed chains. `arith2.ts` never finishes on linear-algebra (`product-entry` and `det3` have tens of millions of combinations); give it the other problem ids.
- `arithmetic/b-propulsion/deep.ts` (`bun docs/proofread/arithmetic/b-propulsion/deep.ts <lesson-id> [problem-id …] [--cover] [--prose]`) knows each placeholder's printed precision. Its `before/<lesson-id>.txt` files hold the leads for the 15 propulsion lessons not done.
- `arithmetic/c-flight-structures/check.ts` also reports steps that hold only after a power of ten. It learned the unit "g" late.
- `arithmetic/d-thermal/steps.ts` recomputes every printed step, but needs a recipe written for each lesson; it has them for lessons 1 and 2 only.

None of the tools sees arithmetic spread over a sentence. Those were found only by reading samples.

Choices to keep, or to change everywhere at once:

- A constant is printed as a textbook would print it (σ as 5.67 × 10⁻⁸, not to eight figures), and a line that then holds only to the figures shown ends in ≈, not =.
- A bare product in base units is not set equal to a result in kPa, kN or MPa. Show the base-unit value first ("= 500 Pa = 0.500 kPa"). This is done in the two finished flight lessons. The same pattern is in 14 more problems in flight and structures; the second structures editor had left seven of them alone on purpose.
- To make a line exactly true, some problems now print a value with more figures than before, and a prompt can show trailing zeros: `dv-from-masses` gives the burnout mass to five figures ("22.500 t") and `throttled-at-sea-level` prints "768.00 kN". If that reads badly, the other way is three figures and ≈.
- `drag-deceleration` prints β to four figures as a result and to six in the next division, because no single precision makes both lines true.

### 4. Figures

- `reports/fig-circuits.md`: compare `gate-pulldown` and `valve-driver` with their lessons; read the reader-visible strings in `src/widgets/lib/` and `src/widgets/registry.ts`; four lesson sentences that disagree with what the circuit simulator shows (electronics lesson 09 near line 338 and lesson 12 near line 253 say the switch node reaches "about 1,200 V" where the readout shows 1.00 kV; lesson 04 near line 358; lesson 14 near line 115); a decision on the display floor for tiny readings in `sim/units.ts`.
- The Kepler figure's eccentricity slider goes to 0.9, where its counter shows five or six Newton steps; the lesson now says at most four up to about 0.75. Check the figure's caption says the same.
- `reports/fig-flight-structures-editor.md`: two items left with reasons (an aria-label, and a stability margin that reads "0.00" beside "unstable").

### 5. Smaller items

- British "round" for "around" ("the other way round", "goes round the") is still in about 90 places outside the second electronics batch.
- nonlinear-linearization uses a 55.4 m/s skydiver; the glossary's terminal-velocity entry says about 44 m/s.
- `reports/comms-1-editor.md`: the Huffman drawing still says "code word"; link-budget near line 351 calls 51 dBW the EIRP although line loss is counted elsewhere.
- Optional sentences offered by the figure editors: booster-recovery near line 126, entry-guidance near line 160, capstone-design ("trim the engines").
- The Falcon 9 flight-profile drawing in anatomy-of-a-rocket had no description; it has one now. Other drawings were not checked for this.
- A phone-width sweep of every page was not run after this pass.

## Decisions made during the pass

A later reader should keep these, so the course stays consistent.

- **Words.** The reader is shown a "figure", never a "widget". "setpoint" is one word. "codeword" is one word. The test rocket is "the test rocket".
- **Symbols.** Molar mass is $\mathcal{M}$ (a plain $M$ is the Mach number). System noise temperature is $T_{\text{sys}}$. In the Kalman filter lesson the measurement function is $c$, so $h$ means only altitude. Units in a problem's `unit:` use superscript characters (`m/s²`), never a caret.
- **Numbers.** Falcon 9 burns about 2.8 t of propellant a second at liftoff. Solid motors 265–295 s; storable propellants 310–330 s; RL10 about 450 s on Centaur and 465 s on Delta IV; Starship's ship engines 365 s as a mix. Saturn V liftoff mass 2,970 t. Laser crosslink 1,970 km. Ka band 27–40 GHz (IEEE Std 521). Total Δv to orbit ≈ 8.5–9.8 km/s.
- **Falcon 9 landing burn.** "On one engine (on some flights three, cut back to one before touchdown)". The source for the three-engine case is secondary.
- **Full-flow staged combustion.** Nearly all of each propellant goes through its own preburner; the small remainder burns in the other one. For the RS-25, "most" of the hydrogen goes through the preburners (76%).
- **Satellite-network latency.** The laser route is 2h + d(R+h)/R: straight up, along the shell, straight down. The lesson says what this leaves out.
- **An orbit's plane** contains the Earth's center always and the launch site only at the moment of launch.
- **Problems.** A problem sits in the section that teaches the last thing it needs. 119 problems moved to another section during this pass; no id changed. A self-graded problem with two prompts must have a rubric and solution that read right under either prompt.

## Page code changed along the way

- A table cell with a `|` inside a formula is now a build error (`src/build/markdown.ts`); use `\lvert … \rvert`.
- A `## ` heading may contain a formula; the section id still comes from its plain words (`titleTex`).
- A glossary alias written as a plain symbol (`I_sp`) is typeset (`aliasTex` in `src/app/content/Tex.tsx`).
- A bare glossary link that opens a sentence prints with a capital (`src/app/content/sentence.ts`); table cells are left as written.
- Axis ticks and readouts print a real minus sign and never "−0".

## How to resume

1. Read this note, then the brief for the step you are picking up.
2. One agent per batch, with the batch's lines from `lesson-batches.txt` or `figure-batches.txt`, the brief, and the earlier report for that batch from `reports/`. Paths in the briefs and reports have been rewritten to point into `docs/proofread/`; a path that starts `<scratch, not kept>` was a working file that was not saved. `reports/_working-log.md` is the coordinator's running log, with every decision in the order it was made.
3. Rules that held throughout: never change a lesson id, a problem id or the text of a `## ` heading; never touch the learner's events; a lesson's editor edits only its own batch; figure editors edit only their own files; every change passes `bun run check`.
4. Before committing: `bun run check`, `bun run typecheck`, `bun test`, `bun run build`, and `bun docs/proofread/tools/ids.ts <course.json from the last commit> src/generated/course.json`, which must report `BAD: 0`.

## Checks at the pause

Run on the whole tree on 19 December 2026, after the last edit:

- `bun run check`: 161 lessons, 1,159 problem templates, 1,024 glossary terms, 117 figures; 0 errors, 0 warnings.
- `bun run typecheck`: clean.
- `bun test`: 519 pass, 0 fail, in 40 files.
- `bun run build`: builds.
- Ids against the last commit before this work (`32ef929`): no lesson, section or problem id lost or renamed; no heading text changed; 119 problems moved to another section; 4 problems changed whether they show in the reading (`why-light-gas`, `predict-counts-at-tilt` and `predict-overshoot` now do; `photon-energy` no longer does).
- No `unit:` prints a caret.

Not checked after this pass: the pages at phone width, and the look of each changed figure in a browser (the figure tests render every figure, but nobody looked at them).
