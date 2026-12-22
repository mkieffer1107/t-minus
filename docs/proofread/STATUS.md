# Proofread of every lesson and figure: finished on 21 December 2026

The owner asked for every article to be reviewed so that it reads correctly and has no mistakes. The work ran from 19 to 21 December 2026, with two pauses. **It is finished.** This note says what was read, the one question left for the owner, which statements will go out of date, and the decisions that later edits should keep.

## What was read and tried

- **All 161 lessons**, four times each: a first read that recomputed every worked number, an editor's pass, a finishing pass, and a last look at the finished pages on a desktop and on a phone. At the very end seven lessons picked at random (booster-recovery, thermo-gases, lab-rc-filters, rendezvous, fourier, buckling, inertial-navigation) were read once more and their numbers recomputed. One was wrong in its last digit (a gain of 0.705 given as 0.70).
- **All 1,024 glossary entries**, all 1,159 problem templates (the printed working too, in every variant) and all 306 drawings.
- **All 117 interactive figures and all 39 circuits**, control by control: both ends of every slider, every option, every button, and the numbers compared with the lesson and worked out a second way.
- **Both themes.** Every figure and every drawing was also looked at in the dark theme.

Every reader's report, with each change and the reason for it, is in `reports/`. What a reader could not confirm from a source is listed there too.

## One question for the owner (answered)

**A new lesson on the Starlink satellites themselves?** The owner said yes on 22 December 2026, and it became two lessons; see "Since then" below. The question was this. The course explains the constellation, the coverage, the phased arrays, the laser links and the network's delay. It says little about routing over the moving laser mesh and about avoiding collisions, and nothing about how the satellite is built, how a stack is released, or how bright it is to astronomers.

(The other question of the earlier version of this note, the order of the design chain in design-an-engine, is settled: the chamber pressure is now chosen in box 2, with the nozzle.)

## Statements that will go out of date

They are true at the end of 2026. Look at them again in 2027.

- **The heights of Starlink's shells.** SpaceX "has been moving its satellites down to below 500 km" during 2026 (`12-comms/14-satellite-networks.md`), and "the satellites that filled [the first shell] were being retired" (`10-orbits/11-orbit-zoo.md`, `13-systems/05-starlink-satellites.md`). Both need the past tense once it has finished.
- **Starlink's satellites** (V2 Mini, about 96 Gbit/s) and the rates of direct-to-phone service (`14-satellite-networks.md`).
- **Starship** (the third version since May 2026, the first flight to orbit in September 2026, the booster lost on 13 November 2026): `14-capstone/02` to `04`, `glossary-capstone-1.yaml`, `03-propulsion/11b-injection-ignition.md`.
- **Voyager 1's distance**, about 173 AU in the table of `12-comms/09-deep-space-network.md`. The worked budgets use a round 160 AU and stay right.
- **The 2026 window to Mars**, on which the figure in `10-orbits/13-lamberts-porkchop.md` opens.
- **The two Starlink lessons** (`13-systems/05-starlink-satellites.md`, `06-constellation-operations.md`) are full of dated facts. They're listed with their sources under "Since then".

## Known and left as it is

- On a phone 390 px wide, 12 of the 209 tables, 12 of the 13 blocks of code and all the drawings are wider than the column. At 360 px it's 26 tables, and seven formulas as well. They scroll sideways, and the page says so or fades at the edge.
- In Edit mode on a phone, one label touches a part in the circuits `pmos-high-side` and `half-wave-rectifier`. Run mode, which the lessons use, is clear.

## Decisions to keep

The full list is `RULINGS.md`; every reader followed it. These came first and still hold:

- **Words.** The reader is shown a "figure", never a "widget". "setpoint", "codeword" and "readout" are one word. The test rocket is "the test rocket".
- **Symbols.** Molar mass is $\mathcal{M}$ (a plain $M$ is the Mach number; only the Mechanics part, before Mach appears, writes $M$). System noise temperature is $T_{\text{sys}}$. In the Kalman filter lesson the measurement function is $c$, so $h$ means only altitude. Units in a problem's `unit:` use superscript characters (`m/s²`), never a caret. A subscript that is a word is upright ($p_{\text{inj}}$, $T_{\min}$).
- **Numbers.** Falcon 9 burns about 2.8 t of propellant a second at liftoff. Solid motors 265–295 s; storable propellants 310–330 s; RL10 about 450 s on Centaur and 465 s on Delta IV; Starship's ship engines 365 s as a mix. Saturn V liftoff mass 2,970 t. Laser crosslink 1,970 km. Ka band 27–40 GHz (IEEE Std 521). Total Δv to orbit ≈ 8.5–9.8 km/s.
- **Falcon 9 landing burn.** "On one engine (on some flights three, cut back to one before touchdown)". The source for the three-engine case is secondary.
- **Full-flow staged combustion.** Nearly all of each propellant goes through its own preburner; the small remainder burns in the other one. For the RS-25, "most" of the hydrogen goes through the preburners (76%).
- **Satellite-network latency.** The laser route is 2h + d(R+h)/R: straight up, along the shell, straight down. The lesson says what this leaves out.
- **An orbit's plane** contains the Earth's center always and the launch site only at the moment of launch.
- **Problems.** A problem sits in the section that teaches the last thing it needs. 119 problems moved to another section during this work; no id changed. A self-graded problem with two prompts must have a rubric and solution that read right under either prompt.

## Page code changed along the way

**19 December.** A `|` inside a formula in a table cell is a build error. A `## ` heading may hold a formula. A glossary alias written as a symbol is typeset. A glossary link that opens a sentence gets a capital. Readouts print a real minus sign.

**21 December, afternoon.** `bun run check --lesson` and `sample` read only the lesson they need (`src/build/pipeline.ts`). A drawing with a malformed path is a content error (`src/build/markdown.ts`). Numbers from 1,000 up have a comma everywhere (`src/core/format.ts`). A negative number, or one in scientific notation, gets brackets when it is raised to a power (`src/core/problem.ts`). CO₂ and 10⁻⁶ have real subscripts and superscripts.

**21 December, evening.**

- **Wide formulas on a phone.** A displayed formula that is too wide for its column is set on several lines, one for each statement or each `=`, and a little smaller if it has to be (`src/app/content/formula.ts`, `Tex.tsx`). Before, about 670 formulas ran off a phone's screen with nothing to show it. Now none of the 2,279 does at 390 px.
- **Tables and code** wider than the screen say "Swipe sideways" on a phone.
- **Line breaks** (`src/app/content/typeset.tsx`): a number stays with its unit, a symbol with its value, a bracket and a full stop with the formula they belong to, and X-band and RS-25 in one piece. The notes under the interactive figures are set the same way (`typesetNote`).
- **Charts** (`src/widgets/lib/Plot.tsx`): the box under the pointer reads the line where it is drawn. It used to read the nearest stored point, which on some charts was well away from the pointer.
- **Step buttons** (`StepButton` in `src/widgets/lib/controls.tsx`): "+" and "−" beside a slider repeat while they are held. The orbit sandbox uses them, since its first burn has to be set to a few meters per second.
- **Dark theme.** In drawings the class `black` is for what is black in both themes (soot, black paint, the inside of a crack) and `shade` for shadow (`src/app/styles/prose.css`). Solid bodies in the 3D figures are lit from above in both themes (`src/widgets/attitude/_scene3d.tsx`).
- **Circuit simulator** (`src/widgets/electronics/sim/engine.ts`): a source that jumps cuts the time step in two, so PWM is on for exactly its share of the time, and averages weigh by time.
- **App pages.** In mixed practice on a phone the bar with "Leave" no longer slides under the top bar. With Free roam on, a lesson no longer says that practice is closed. The tables of the Progress page fit a phone, or say that they scroll.

## Tools

In `tools/`, run from the repository root: `shots.ts` (pictures of pages and figures in either theme, and a list of faults), `svg-shot.ts` (one drawing), `sheet.py` (several pictures on one sheet, as an SVG), `serve.ts` (a private copy of the site), `arith.ts` (printed arithmetic of one lesson), `katexscan.ts` (every formula with its numbers filled in), `commas.py`, `round.py`, `figure-numbers.tsx` (numbers a figure prints without a comma, or with a hyphen for a minus sign), `breaks.js` (for `shots.ts --eval`: units, brackets and values left on the wrong line), `findings.py`, `ids.ts`.

To proofread a lesson after changing it: `bun run check --lesson <id>`, then `bun docs/proofread/tools/arith.ts <id>`, then look at its pages:

```bash
bun run build && cp -R dist <scratch>/site
bun docs/proofread/tools/serve.ts <scratch>/site 4180
bun docs/proofread/tools/shots.ts --base http://localhost:4180/ --out <scratch>/pages --slices --width 390 <id>
```

The briefs the readers worked from are in `briefs/`, in the order they were used.

## Checks at the end

On the finished tree, on the night of 21 December 2026:

- `bun run check`: 161 lessons, 1,159 problem templates, 1,024 glossary terms, 117 interactive figures; 0 errors, 0 warnings.
- `bun test`: 580 tests in 45 files, all pass. `bun run typecheck` is clean.
- `ids.ts` against the state of 19 December: no lesson or problem id changed.
- `katexscan.ts`: every formula parses with its numbers filled in. `commas.py`: every number from 1,000 up has its comma.
- **Every lesson's page at 360 px wide, with every control of every figure moved** (2,866 states): no label is cut off or lies on another, and nothing runs off the page without the page saying so.
- **Every lesson's page at 1,280 px**, the same way: nothing. (The controls were moved on the tree of an hour earlier, and again afterward in the figures whose drawing had changed.)
- **Every lesson's page in the dark theme**: no text has a contrast under 3 to 1, except the label of a control that is switched off and the empty circles beside the goals of lab-tvc-hopper.

## Since then: two lessons on Starlink (22 December 2026)

The course now has 163 lessons, 1,174 problem templates, 1,031 glossary terms, 311 drawings and 121 interactive figures. The counts above are those of the proofread and are left as they were.

- **`starlink-satellites`, The Life of a Starlink Satellite** (14.5): the flat shape, the release of the stack from a turning stage, the drift into a train, thruster against drag, one launch spread over three planes by the Earth's bulge, and what reaches the ground. Seven problems, two drawings, the figures `stack-release` and `climb-or-fall`.
- **`constellation-operations`, Running a Constellation** (14.6): routes through the laser mesh, the probability of a collision, dodging, and how bright the satellites are. Eight problems, three drawings, the figures `mesh-routing` and `close-approach`.

It was going to be one lesson. That came to 11,000 words, a third longer than any other in the book, and a practice of six problems would have skipped half of it.

**How they were checked.** Eight readers went over the first version, two each for the facts (against the sources below), the physics (every number worked out again), the reading, and the figures and drawings. Their findings were judged one by one. What they changed most: the release now turns at 3° per second, flat, and lets go across the track, as in SpaceX's patent, where the first version had assumed 1° and an upright turn; the falls in `climb-or-fall` follow the real path, since averaging over the laps made each about 20 minutes too short; the dodge is 2.7 km, the distance that gets a satellite out of Starlink's box, where the first version had 1.3; the example of routing no longer shows its answer in the drawing; and the passage on solar arrays was put right (on station they're turned edge-on, so they aren't the main thing one sees). The four models are tested in `tests/starlink-lessons.test.ts`, each against a slower second method.

**The author's own numbers**, for want of public ones, and marked as such where the reader meets them:

- a layer 25 cm thick in the stack, 4.5 t left in the stage (in the figure only), a lid 30 cm square;
- 8 m² of drag area edge-on, of which 6 m² is worked out in the lesson;
- an error of 100 m in each direction and a target of radius 15 m;
- four laser links per satellite, the two sideways ones to the satellites level with it (phasing F = 1). V2 Minis carry three terminals and V3 six, and how SpaceX links them isn't public. The choice matters: with the next plane 7° farther back, London to Johannesburg takes 36 ms and not 56, and the lesson says so. The real first shell flew with a phasing of 45 and, in the end, 18 satellites to a plane (arXiv 2603.25835);
- the reason why Starlink's box is flat. SpaceX gives none.

**Facts that will go out of date**, all true at the end of 2026:

- 11,171 working satellites (29 November 2026); about ten built a day; the V2 Mini at 575 kg and 29 to a Falcon 9; V3 on Starship "since September 2026, about two dozen at a time", with six laser terminals of 400 Gbit/s.
- The first shell retired, the ones after it moved down to between 460 and 485 km.
- 207,152 avoidance maneuvers from December 2025 to May 2026; the limit of 3 in 10 million on station (1 in a million while climbing or coming down), and the 1 in 10 million that a dodge is planned to leave. SpaceX reports to the FCC every half-year.
- The measured brightness: V2 Mini about magnitude 6.4 at 550 km and 6.1 at 475 km, the direct-to-phone satellites and V3 about 5, a quarter of all possible passes above the limit in the Ontario survey (fall of 2024).

**Sources**

- SpaceX: [starlink.com/technology](https://starlink.com/technology); [the patent on releasing a stack](https://patents.google.com/patent/US11878820B1/en) (US 11,878,820, for the flat turn, the 3° per second and the release across the track); [conjunction avoidance](https://starlink.com/public-files/space_station_conjunction_avoidance.pdf); [demisability](https://starlink.com/public-files/Starlink_Approach_to_Satellite_Demisability.pdf); [second-generation satellites](https://starlink.com/public-files/Gen2StarlinkSatellites.pdf); [brightness](https://api.starlink.com/public-files/BrightnessMitigationBestPracticesSatelliteOperators.pdf); [latency](https://www.starlink.com/public-files/StarlinkLatency.pdf) (lasers only where no gateway is in view, or a busy one); its articles on [launch collision avoidance](https://space-safety.starlink.com/docs/space-safety-articles/launch_cola/), [the heights of its shells](https://space-safety.starlink.com/docs/space-safety-articles/constellation_altitudes/) and [how a Starlink decides to move](https://space-safety.starlink.com/docs/space-safety-articles/starlink_cola_conops/); the [Falcon user's guide](https://www.spacex.com/media/falcon-users-guide-2025-05-09.pdf); the [semiannual report to the FCC of 1 July 2026](https://api-prod.fcc.gov/icfs-attachment/exp/api/v1/bff0244acfb947505791bf252f851ce6).
- Spaceflight Now on [the first sixty](https://spaceflightnow.com/2019/05/24/spacexs-first-60-starlink-broadband-satellites-deployed/), the launches of [February 2020](https://spaceflightnow.com/2020/02/17/spacex-delivers-more-starlink-satellites-to-orbit-booster-misses-drone-ship-landing/), [September 2021](https://spaceflightnow.com/2021/09/14/spacex-launches-first-full-batch-of-laser-equipped-starlink-satellites/) (the first with lasers) and [OneWeb 15](https://spaceflightnow.com/2022/12/08/falcon-9-oneweb-15-coverage/), the first V2 Minis (26 and 27 February 2023) and [the first 29 to a rocket](https://spaceflightnow.com/2025/05/03/live-coverage-spacex-to-launch-29-starlink-satellites-on-falcon-9-rocket-from-nasas-kennedy-space-cente/). NASASpaceflight on [how the first shell was filled](https://www.nasaspaceflight.com/2020/06/evaluating-spacexs-starlink-push/), Hackaday on [what Musk said of the release](https://hackaday.com/2019/05/20/everything-we-know-about-spacexs-starlink-network).
- The piece that came down in Saskatchewan: [CBC](https://amp.cbc.ca/news/canada/saskatchewan/2nd-piece-of-space-junk-landed-on-saskatchewan-farmland-in-2024-1.7502192).
- Starship: [SpacePolicyOnline on the first flight to orbit](https://spacepolicyonline.com/news/starship-achieves-orbit-for-the-first-time/), Tesla North on [flight 15](https://teslanorth.com/2026/11/13/spacex-starship-flight-15-starlink-deployment/) and on [V3](https://teslanorth.com/2026/11/14/starlink-v3-satellites-healthy-orbit-capacity-starship/).
- Routing: M. Handley, "Delay is Not an Option: Low Latency Routing in Space", HotNets 2018. The real phasing of the first shell: arXiv 2603.25835.
- Brightness: [measured magnitudes, kept up to date](https://satmags.netlify.app); arXiv 2610.10834, 2612.15623 (V3), 2407.03092, 2502.03651, 2401.01546, 2506.19092. The flares that pilots reported: arXiv 2405.13091 and 2403.08155.
- Counts of satellites: [Jonathan McDowell's statistics](https://planet4589.org/space/con/star/stats.html), 29 November 2026.
