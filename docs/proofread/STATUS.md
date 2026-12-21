# Proofread of every lesson and figure: paused on 21 December 2026

The owner asked for every article to be reviewed so that it reads correctly and has no mistakes. The work began on 19 December 2026, was paused, went on in the afternoon of 21 December, and was paused again at the owner's request at 18:20. **Most of it is finished.** This note says where it stopped and how to start again.

Everything described here is committed. Nothing is half made: every reader stopped between two files, and all checks pass (last section).

## Where it stopped

- **All 161 lessons** have been read in full and corrected three times, by three readers. Everything the first pause left open is done: the three consistency reports are applied, the paused second reads are finished, and the arithmetic printed in every problem's solution has been checked.
- **137 of the 161 lessons** have also had the *last look*: a fourth reader goes through the finished pages, desktop and phone, as the learner will see them. **24 lessons are still to be read this way** (table 1).
- **The interactive figures** are being tried in every state, control by control. Six of the eleven groups are finished. **29 circuits and figures and most of the lab simulators are left** (table 2).
- **Not started:** the last course-wide sweeps and a few small changes, listed under tables 3 and 4.

## How to start again

Tell the agent: *"Continue the proofread. Read docs/proofread/STATUS.md."* The agent then does this:

1. `git status` should be clean. Save the ids to compare with at the end: `bun run content && cp src/generated/course.json <scratch>/base.json`.
2. Build and serve a private copy of the site. (Not on 5173, which is the learner's.)
   ```bash
   bun run build && cp -R dist <scratch>/site
   bun docs/proofread/tools/serve.ts <scratch>/site 4180
   ```
3. Photograph the lessons of table 1, on a desktop and on a phone. The old pictures were temporary.
   ```bash
   bun docs/proofread/tools/shots.ts --base http://localhost:4180/ --out <scratch>/pages --slices --jobs 4 <lesson-id …>
   bun docs/proofread/tools/shots.ts --base http://localhost:4180/ --out <scratch>/pages-phone --slices --width 390 --jobs 4 <lesson-id …>
   ```
4. For the figures, serve the app with hot reload: `bunx vite --port 5190 --strictPort`.
5. Start one agent for each row of tables 1 and 2, all at once. (The owner asked for Opus 5.6 at max effort, as many as possible in parallel, in batches of the original size.) What to tell each one:
   > Finish batch `<batch>`. Your task is `docs/proofread/briefs/9-last-look.md` (figures: `8-figures-by-eye.md`). Another reader did the first part and stopped: begin with "Where I stopped" at the top of `docs/proofread/reports/<batch>-last-look.md` (figures: `<batch>-final.md`), do only what is listed there as not done, and go on in the same report. Page pictures: `<scratch>/pages` and `<scratch>/pages-phone` (figures: the app is on port 5190).
6. When they are back: apply what they ask for in files that are not theirs, then table 3, table 4, the checks in the last section, this note, `HANDOFF.md`, commit and push. The site deploys by itself from `main`.

### Table 1. Lessons still to have the last look

| Batch | Lessons not read | Glossaries not read | First thing to do |
|---|---|---|---|
| `math-2` | optimization | | two formulas run off a phone (lines 186, 211) |
| `propulsion-1` | staging, compressible-flow | glossary-prop-1, glossary-prop-2 | |
| `propulsion-2` | turbopumps-feed, injection-ignition | glossary-prop-3, glossary-prop-inj | |
| `thermal` | thermal-protection | glossary-thermal | |
| `electronics-1` | ac-impedance-filters, lab-rc-filters | glossary-e2 | nine formulas wider than a phone, listed in the report |
| `electronics-2` | digital-logic, microcontrollers | glossary-e4 | |
| `electronics-3` | none; six phone pages of lab-servo-gimbal, and the simulator's numbers in its steps 4 to 7 | | |
| `attitude` | eulers-equations, rocket-6dof, attitude-actuators | the symbols, against these three lessons | compare "67 s" in attitude-actuators with the momentum-exchange figure |
| `orbits-1` | keplers-equation, orbital-maneuvers, oberth-plane-changes, launch-windows | both | the report lists what the first four lessons promise of these |
| `orbits-2` | gravity-assist, three-body, lab-orbit-sandbox | glossary-orbits-2, glossary-orbits-3 | |
| `gnc-2` | entry-guidance | glossary-lab-landing, against its lesson | line 46 probably hides its second equation on a phone |
| `comms-1` | link-budget | glossary-comms-2 | the report lists four claims to verify |
| `comms-2` | lab-gps-solver, satellite-networks | glossary-lab-gps, and the satellite-networks entries of glossary-comms-3 | satellite-networks is the Starlink lesson; read it with the most care |

Finished: preflight+systems, mechanics-1, mechanics-2, math-1, propulsion-3, flight-1, flight-2, structures-1, structures-2, control-1, control-2, gnc-1, capstone.

### Table 2. Interactive figures still to be tried

| Group | Done | Left |
|---|---|---|
| `fig-circuits` | 20 of 39 circuits | half-wave-rectifier, zener-regulator, reverse-polarity, diode-or, npn-switch, emitter-follower, nmos-led-switch, pmos-high-side, mosfet-pwm, the five op-amp circuits, cmos-inverter, cmos-nand, pullup-button, h-bridge-switches, servo-brownout; three small tests; two averages that change with the time step, unexplained |
| `fig-attitude-control` | 11 of 14 | sampled-pitch-loop, kalman-1d-tracker, tvc-loop-designer |
| `fig-math-mechanics` | 12 of 19 | ode-root-locations, frequency-and-step-response, state-phase-portrait, integrator-orbit-drift, fourier-harmonics, pendulum-linearization, noise-averaging |
| `fig-orbits-gnc` | all 17 | the last sweep reports three overlaps of labels in orbit-3d on a wide screen; five figures have not had that sweep (listed in the report) |
| `fig-labs-b` (the pictures) | 5 of 12 | landing-optimiser, landing-dispersion, orbit-sandbox, orbit-mission-planner, gps-flatland, gps-solver, ascent-lab |
| `fig-labs-a` (the models behind them) | 7 of 11 | landing-dispersion, hopper-lab, gps-flatland, gps-solver. Give both lab groups to one agent; "For other files" at the end of this report has the exact changes wanted in the pictures |

Finished: fig-comms, fig-propulsion-a, fig-propulsion-b, fig-flight-structures, fig-electronics, and fig-orbits-gnc but for the sweep above. **No group has been looked at in the dark theme**, apart from seven propulsion figures. `shots.ts --dark` does not help yet (table 4).

### Table 3. Sweeps of the whole course, after the readers

1. **Wide formulas on a phone.** 674 of the 2,422 displayed formulas in the lessons are wider than a phone's column. They scroll sideways, but nothing shows that there is more, and some read as finished where they are cut. The readers put the worst on two lines by hand. A single change would settle the rest: shrink a formula that is too wide to no less than about 75%, and fade the edge of any that still does not fit. `FormulaLine` in `src/app/content/Tex.tsx` already does the fading for the glossary. Wide tables need the same hint (drawings have one, "Swipe sideways").
2. `bun docs/proofread/tools/arith.ts <lesson-id>` for every lesson. The tool used to skip a result followed by a full stop inside a formula; it no longer does, and only the comms-2 lessons have been run since.
3. `bun docs/proofread/tools/katexscan.ts` (every formula with its numbers filled in; should print only "done"), `python3 docs/proofread/tools/commas.py` (should find 0) and `python3 docs/proofread/tools/round.py`.
4. New pictures of every page changed since the last ones, and a look at the places the reports name ("not yet seen on a page").
5. `shots.ts` over all 161 lessons at 1280 and at 390 px, and with `--sweep` for the figures.

### Table 4. Small changes wanted, not made yet

Each is written out in the report named; all are cosmetic unless marked.

- **A real fault:** `src/widgets/labs/orbit-mission-planner.tsx` lines 64, 65 and 137: on about a fifth of the departure days a launch says at once that it missed Mars "on day 0". And `landing-by-guidance.tsx` line 80: `< -0.5` → `< -0.002`. (`fig-labs-a-final.md`)
- **A real fault:** `src/widgets/electronics/circuits/rl-kick.ts` opens at 120 nA under a caption that says 120 mA. Also `loaded-divider.ts`, `wheatstone-bridge.ts` line 7, `battery-resistor.ts` line 7. (`electronics-1-last-look.md`)
- `src/widgets/lib/Plot.tsx`: a reference line outside the axis still prints its label (`fig-labs-b-final.md`); the hover box gives a value for a curve that has ended (`fig-propulsion-b-final.md`).
- `src/widgets/systems/power-system-sizer.tsx` lines 120 and 128: in the dark theme the shadow is lighter than the sunlit side. `src/widgets/lib/widgets.css`: center the wrapped rows of buttons. (`fig-electronics-final.md`)
- Labels that touch a line: `state-phase-portrait.tsx` (`math-1-last-look.md`), `integrator-orbit-drift.tsx` and `noise-averaging.tsx` (`math-2-last-look.md`), `cw-relative-motion.tsx` and `sun-sync-designer.tsx` (`orbits-2-last-look.md`), `servo-gimbal-rig.tsx`, `bjt-load-line.tsx`; `rocket-6dof-pitch-plane.svg` and one sentence in `08-lqr.md` (`fig-attitude-control-final.md`).
- `docs/proofread/tools/shots.ts`: `--dark` photographs the light theme (after the page opens, run `document.documentElement.dataset.theme = "night"`), and with `--only` the first state of a figure is never checked.

### For the owner to decide

- **design-an-engine:** box 2 of the design chain uses the chamber pressure, which is chosen only in box 3. The numbers are right. Putting it right means redrawing the chain and rewriting a paragraph and a question (`propulsion-3-last-look.md`).
- **A new lesson on the Starlink satellites themselves?** The course explains the constellation, the coverage, the phased arrays, the laser links and the network's delay. It says little about routing over the moving laser mesh and about avoiding collisions, and nothing about how the satellite is built, how a stack is released, or how bright it is to astronomers.

## What was done

Steps 1 to 6 are from 19 December, 7 to 9 from 21 December. Each has a brief in `briefs/`, and every reader's report is in `reports/`.

1. **First read**: every lesson word for word; every worked number recomputed.
2. **Editor pass**: a second reader settled what the first left open, and checked that each problem sits in the section that teaches it.
3. **Figure wording**: every caption, label and message of the interactive figures.
4. **Consistency**: facts repeated in several lessons, compared with each other and with sources.
5. **Figure fixes**: faults in what a figure computes.
6. **Printed arithmetic**: the lines of working in every solution, for every variant.
7. **Finishing pass** (`reports/<batch>-final.md`): a third reader applied the consistency reports, finished what was paused, and checked the printed arithmetic. All 26 batches.
8. **Figures by eye** (`reports/fig-*-final.md`): table 2.
9. **Last look** (`reports/<batch>-last-look.md`): table 1.

## Decisions to keep

The full list is `RULINGS.md`; every reader follows it. These came first and still hold:

- **Words.** The reader is shown a "figure", never a "widget". "setpoint" is one word. "codeword" is one word. The test rocket is "the test rocket".
- **Symbols.** Molar mass is $\mathcal{M}$ (a plain $M$ is the Mach number). System noise temperature is $T_{\text{sys}}$. In the Kalman filter lesson the measurement function is $c$, so $h$ means only altitude. Units in a problem's `unit:` use superscript characters (`m/s²`), never a caret.
- **Numbers.** Falcon 9 burns about 2.8 t of propellant a second at liftoff. Solid motors 265–295 s; storable propellants 310–330 s; RL10 about 450 s on Centaur and 465 s on Delta IV; Starship's ship engines 365 s as a mix. Saturn V liftoff mass 2,970 t. Laser crosslink 1,970 km. Ka band 27–40 GHz (IEEE Std 521). Total Δv to orbit ≈ 8.5–9.8 km/s.
- **Falcon 9 landing burn.** "On one engine (on some flights three, cut back to one before touchdown)". The source for the three-engine case is secondary.
- **Full-flow staged combustion.** Nearly all of each propellant goes through its own preburner; the small remainder burns in the other one. For the RS-25, "most" of the hydrogen goes through the preburners (76%).
- **Satellite-network latency.** The laser route is 2h + d(R+h)/R: straight up, along the shell, straight down. The lesson says what this leaves out.
- **An orbit's plane** contains the Earth's center always and the launch site only at the moment of launch.
- **Problems.** A problem sits in the section that teaches the last thing it needs. 119 problems moved to another section during this pass; no id changed. A self-graded problem with two prompts must have a rubric and solution that read right under either prompt.

## Page code changed along the way

- **19 December:** a `|` inside a formula in a table cell is a build error; a `## ` heading may hold a formula; a glossary alias written as a symbol is typeset; a glossary link that opens a sentence gets a capital; readouts print a real minus sign.
- **21 December:**
  - `bun run check --lesson` and `sample` read only the lesson they need (seconds instead of a minute), in `src/build/pipeline.ts`.
  - A drawing with a malformed path is a content error (`src/build/markdown.ts`).
  - Numbers from 1,000 up have a comma everywhere (`src/core/format.ts`, `src/widgets/lib/`).
  - A number in scientific notation, or a negative one, gets brackets when it is raised to a power (`src/core/problem.ts`).
  - On its way to the page (`src/app/content/typeset.tsx`), a number keeps its unit on the same line, an opening bracket stays with the formula after it, and CO₂ and 10⁻⁶ have real subscripts and superscripts.
  - Table cells no longer widen hyphens (`src/app/styles/prose.css`), and a title does not break inside "T-Minus" (`src/app/pages/Lesson.tsx`).

## Tools

In `tools/`, run from the repository root: `shots.ts` (pictures of pages and figures, and a list of faults), `svg-shot.ts` (one drawing), `sheet.py` (several pictures on one sheet, as an SVG), `serve.ts` (a private copy of the site), `arith.ts` (printed arithmetic of one lesson), `katexscan.ts`, `commas.py`, `round.py`, `figure-numbers.tsx` (long numbers a figure prints without a comma), `breaks.js` (for `shots.ts --eval`: units and brackets left on the wrong line), `findings.py`, `ids.ts`.

## Checks at the pause

Run on the whole tree on 21 December 2026 at 18:12, after the last edit, with every agent stopped:

- `bun run check`: 161 lessons, 1,159 problem templates, 1,024 glossary terms, 117 figures; 0 errors, 0 warnings.
- `bun run typecheck`: clean.
- `bun test`: 545 pass, 0 fail, in 43 files.
- `bun run build`: builds.
- `ids.ts` against the commit before this session (`082a8fc`): no lesson, section or problem id lost or renamed, no heading changed; 5 problems moved to another section. `BAD: 0`.
- `grep -rn "^unit: .*\^" content` finds nothing.

Run them again before the next commit. Not checked since the last edits: the look of the changed pages on a phone (table 3, points 4 and 5).
