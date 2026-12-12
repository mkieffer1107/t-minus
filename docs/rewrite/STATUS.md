# Where things stand (rewrite paused 16 November 2026)

> **Reviewed on 12 December 2026.** See "The review round" just below.

## The review round (12 December 2026)

32 Opus 5.5 readers read all 161 lessons against `docs/rewrite/REVIEW.md`. Their reports are in `docs/rewrite/review/` (one file per chunk; each lesson ends with a "For the editor" list). Verdicts: 74 good, 86 minor, 1 needs work. The readers corrected small certain errors in place. The editor (Claude Fable) then worked through the "For the editor" lists. After it: `bun run check` 0 errors and 0 warnings, `bun run typecheck` clean, `bun test` 383 pass, `bun run build` succeeds.

**Fixed by the editor**

- `design-an-engine`: step 4 told the reader to make the bell as large as separation allows. The sea-level I_sp is best where p_e = p_a, so the step, the rubric and the model answer now say that (and that a booster nozzle may go larger, up to the separation limit).
- `buckling`: the drinks-can demonstration was backwards. It is now an empty can that holds a person and crumples at a tap, with the sealed full can as the pressure-stabilized case. New drawing `buckling-shell-strip.svg`.
- Falcon 9 masses: `staging` now says why its stack is 563 t against the published 549 t; `rocket-equation` gives both payloads; `momentum-impulse` says what its 28 t is.
- The 400 km period: 92.4 min with the mean radius everywhere except the lessons that use the equatorial radius on purpose (`orbital-maneuvers`, `rendezvous`, `approximations`); `orbital-maneuvers` now says why it switches, and the LEO glossary entry gives both.
- `rotational-dynamics`: the despin example is no longer said to be Dawn's numbers (Dawn spun at a little under 50 rpm).
- `mars-mission`: "ideal" removed from the 1.143 MJ/mol electrolysis figure in the problem, recap and SVG (it is the no-loss, all-electric figure; the thermodynamic ideal is lower).
- `lab-servo-gimbal`: no longer says the rocket is hovering where it uses full-thrust μ_c. `pid-control`: the broom's wandering is no longer blamed on the missing integral. `gnss`: the "drifts by kilometers a day" claim is qualified. `injection-ignition`: the unsourced "13 engines" is gone and the wall-gas reading of the Musk post is marked as ours. `nozzle-performance`: says how the RS-25 runs ε = 69. `lab-ascent-sim`: the 9.8 against 9.4 km/s gap is attributed mostly to the missing rotation.
- Problems: `rk4-one-step` and `comp-filter-beta` and `feedline-speed` gained a `require`; `pogo-detune`, `nose-self`, `overconfident-filter`, `tuning-q-r` now answer both of their prompts; `broom-growth` reworded so that ln(ratio)/λ is the right answer; `radiation-vs-conduction` uses an effective emissivity and no longer claims the vacuum always leaks more; `doppler-v` answers in m/s; `basquin-life` uses 250 MPa; `centripetal-from-rpm` stops at 24 rpm; `kapton-erosion`, `kick-growth`, `tolerance-check`, `why-shallow-discharge`, `eclipse-free-altitude` reworded.
- Glossary: `hill-sphere`, `navigation-drift`, `dawn-dusk-orbit`, `specific-stiffness`, `specific-strength`, `aluminum-lithium-alloy`, `space-debris`, `enthalpy`, `molniya-orbit`, `control-loop-rate`, the LEO entry.
- Widget text: `src/widgets/labs/gps-solver.tsx` said "move up" where the corrected lesson says "move down".
- New drawings: `antennas-beam-pattern.svg`, `reentry-allen-eggers.svg`, `supersonic-shocks-oblique.svg`, `buckling-shell-strip.svg`. Two labels corrected (`ascent-trajectories-gravity-turn.svg`, `starship-architecture-reuse-scale.svg`). Lead-in sentences added for the widgets in `gravitation`, `thermo-processes`, `probability-noise` and `nonlinear-linearization`.
- About forty smaller corrections of single sentences (overstatements, stale figures, unsourced claims); each is in the reader's report for its lesson.

**Still open** (none is a physics error that misleads; all are in the readers' reports)

- Drawings asked for and not made: the four reference frames (`reference-frames`), a lead compensator and the complementary filter (`frequency-domain`, `estimation-filters`), schematics for the two-node example and the igniter continuity check (`circuit-analysis`, `kirchhoff-dividers`), a speed–torque plot (`actuators-power`), slerp on a sphere (`quaternions`), the three rotations (`orbital-elements`), the rendezvous derivation, a gain–bandwidth plot (`opamps`), a quarter bridge (`sensors`), a dose–depth curve (`space-environment`), and figures for three stretches of `injection-ignition`.
- 40 lessons have drawings but no interactive figure (the list is in the 12 December session notes; the readers did not call any of them a gap that hurts).
- `turbopumps-feed` and `injection-ignition` both tell the injector types, the F-1 story and the start sequence; the older lesson should be trimmed to pointers.
- `fatigue-fracture`: the leak-before-break example uses Y = 1.12 for a through-crack. `transistors-mosfet`: the back-to-back-junction passage against the body diode. `materials`: the `buckling-skin-mass` problem asks for the shortcut the text calls wrong. `tvc-control` and `lab-tvc-hopper` use different inertias for the hover μ_c. `landing-guidance`: the widget does not do what the text says practice does.
- Thin worked solutions: `product-angle`, `gimballed-thrust`, `muc-for-h1`, `payload-for-reserve`; `e^{-1t}` formatting in three `laplace-transform` solutions.
- Things to check against a source before release: the status box in `orbital-refilling`, Starlink maneuver counts in `orbit-zoo`, booster flight counts, the 20 MW heat load in `engine-cooling`, the Comet crack origin in `fatigue-fracture`.

> **Finished on 12 December 2026.** The owner asked for Opus 5.5 writers to finish all the text. The 62 lessons still open (six of them half converted, finished rather than restarted) went to eight workflows of Opus 5.5 writers at extra-high effort (`docs/rewrite/batches/fin-0..7.ndjson`), and one more Opus writer wrote the new lesson `injection-ignition` with its 13 glossary terms (`content/03-propulsion/glossary-prop-inj.yaml`) and three drawings. Every line of `docs/rewrite/ORDER.txt` is now `DONE` (161 lessons). The editor ran `voice-check --max=1.8` on all 62 (62 pass), then `bun run check` (0 errors, 0 warnings; 161 lessons, 1,159 problem templates, 1,024 glossary terms, about 107.6 hours of study), `bun run typecheck` (clean), `bun test` (383 pass) and `bun run build` (builds). **Not done:** the editor did not read these 62 lessons or the new one; they passed the automated checks only. The writers reported about thirty factual corrections, listed under "Writers' corrections on 12 December" in `docs/rewrite/STATUS.md`, none independently verified. The injection lesson's drawings have not been seen in the app. Nothing has been looked at in a browser since 16 November. The Home drawings are still paused. Nothing is committed. Below this note the document describes earlier states.

> **Resumed on 5 December 2026.** The owner asked for the remaining lessons to be written in parallel, first by Claude Fable 5.2 at medium effort, then by Claude Opus 5.5, and finally by Opus 5.5 at **max** effort, with the instruction to keep any lesson already finished and never overwrite finished work. Finished and kept: 64 lessons by Fable (`docs/rewrite/batches/fable-finished.json`) and 5 by Opus at medium effort (`docs/rewrite/batches/opus-medium-finished.json`); each passed the content check and `voice-check` when its writer finished. The other 68, ten of them left half converted by stopped writers and to be finished rather than restarted, were given at about 20:50 EST to five workflows of Opus 5.5 writers at max effort (`docs/rewrite/batches/max-0..4.ndjson`), one fresh writer per lesson following `docs/rewrite/REWRITE.md`. A stopped writer had replaced the frontmatter of `lamberts-porkchop` with another lesson's; it was restored from the original before the relaunch. An Opus max writer is also writing the new lesson `injection-ignition`. `docs/rewrite/ORDER.txt` is marked `DONE` only after the editor has verified a lesson. The Home drawings are still paused.

The master handoff for everything that was paused is `HANDOFF.md` at the repository root; this file is its chapter on the lesson rewrite, plus a summary of the other work.

This is the record of the round of work that began on 15 November 2026: what was done, what is half done, and how to pick the lesson rewrite up again. Nothing in the repository has been committed yet.

## The lesson rewrite

### Why it is happening

The owner read three versions of the prose and rejected each as not sounding like a person. The voice that was finally approved is "a lecture, written down": one person talking to one other person, in the first person, in plain spoken words, thinking aloud, with the picture before the symbols and every derivation walked through in full. The owner's summary: "a down to earth socratic walk up to a topic". Two rules were added after they read the first rewritten lesson: any equation the text leans on must be in sight where it is used, and the telling should have some life in it (not terse, no decorative similes).

All of this is written down in `AUTHORING.md` §3, with sample passages. That section is the standard. The reference lesson is `content/03-propulsion/03-specific-impulse.md`, and the best example of the voice is `content/02-math/05-first-order-odes.md`, which contains the two passages the owner called "perfect".

### How it is done

One writer (Claude Opus 5.5) rewrites one lesson at a time, in reading order, and an editor reads each before the next begins. The owner asked for exactly this: sequential, reviewed, never many at once.

- The writer's brief: `docs/rewrite/REWRITE.md`.
- What the editor has had to correct so far, which every writer reads: `docs/rewrite/EDITOR-NOTES.md`.
- The order of work and what is done: `docs/rewrite/ORDER.txt` (a line starting `DONE` is finished).
- Extra material owed to particular lessons: `docs/rewrite/ADDITIONS.md`.
- The lessons as they were before the rewrite: `docs/rewrite/baseline-content.tar.gz`. `scripts/voice-check.ts` compares a rewritten lesson with these to prove that nothing was lost.

### What is done: 23 of 160 lessons

| Part | Done | Lessons |
|---|:--:|---|
| Introduction | 1 of 2 | anatomy-of-a-rocket |
| Mechanics & Thermodynamics | 12 of 12 | all of it |
| Mathematics for Engineers | 9 of 15 | approximations, complex-numbers, linear-algebra, eigenvalues, first-order-odes, second-order-odes, forced-response, state-space, numerical-integration |
| Propulsion | 1 of 16 | specific-impulse (also given new sections on how specific impulse is measured, the energy in a kilogram of propellant, and the propellant families) |
| Everything else | 0 of 115 | Atmospheric Flight, Structures, Thermal, Electronics, Attitude, Control, Orbits, Guidance, Communications, Spacecraft Systems, Capstone |

Each finished lesson passes `bun run check` with no errors or warnings and `voice-check` with nothing lost. The editor read the first eleven in full, and from `fluids` on read the opening, every paragraph containing a number the old lesson did not have, and a sample of the rest.

### To resume

```bash
mkdir -p docs/rewrite/baseline && tar -xzf docs/rewrite/baseline-content.tar.gz -C docs/rewrite/baseline
grep -v '^DONE' docs/rewrite/ORDER.txt | head        # what is next
docs/rewrite/tools/review.sh <lesson-id>            # after a writer finishes: the three checks and a sample of the prose
FULL=1 docs/rewrite/tools/review.sh <lesson-id>     # the same, printing all of the prose
```

Give a writer `docs/rewrite/REWRITE.md`, the lesson's id and path, and the path of the lesson before it. When the editor accepts the lesson, put `DONE ` at the start of its line in `ORDER.txt`, and add a note to `EDITOR-NOTES.md` if a new kind of mistake turned up.

Next in line: `how-this-works`, then `lab-code-integrators`, then `laplace-transform`, `fourier`, `nonlinear-linearization`, `probability-noise`, `optimization`, then the rest of Propulsion from `thrust`.

Three lessons need more than the standing brief:

- `how-this-works` should describe the Home page and the coding labs as they are once Home is finished.
- `lab-code-integrators` was written in the old voice by the builder of the coding labs. Its prose needs the rewrite. Its code blocks, checks and solutions must not change.
- `engine-cycles` has two sentences introducing the new `engine-plumbing` figure that were written in the old voice.

### Decisions the owner has not yet made

1. **Length.** Lessons rewritten since the two later rules run 30 to 90 percent longer in prose, close to 50 percent on average (the first few, written before those rules, grew 8 to 22 percent). The extra is written-out algebra, equations shown again and fuller telling. If the whole book follows, it goes from about 89 hours to an estimated 115 to 125. The alternative is to hold writers to about 25 percent. The question was put on 16 November and not answered; work continued at the longer length.
2. **How closely the editor reads.** Every word, as for the first eleven lessons, or the sampled read used since.

### Writers' corrections on 12 December

Reported by the Opus writers as changes of fact, not of wording. None has been checked by the editor except where noted.

- `inertia-tensor`: example's angle between L and the spin axis 0.5° → 1.4° (0.5° is the principal-axis tilt).
- `gnss`: HDOP think: error grows across the shared line of sight, not along it.
- `starship-architecture`: reuse-scale 5.8% → 5.9%; dropped "T/W near 1, so allow more Δv".
- `inertial-navigation`: a gyro bias's error keeps growing linearly past the Schuler period.
- `orbital-data-centers`: low dawn-dusk orbits have eclipses for months each year, not weeks.
- `em-waves`: laser beam "microradians" → "tens of microradians".
- `digital-control`: loop goes unstable near 4.1 Hz, not 4.5.
- `powered-descent`: test rocket's hover propellant "last few kg" → about 23 kg.
- `optical-comms`: "tens of thousands times more gain" → about 90 dB.
- `falcon9-case-study`: ten table numbers, not twelve; the one-ton sensitivity is to I_sp, not dry mass.
- `kalman-filter`: Q's example source "unmodeled drag" → tilt.
- `perturbations`: tenfold variation is the density's, not UV's; "most propellant" (GEO) dropped; Molniya credited to the Soviet Union.
- `modulation`: `ber-to-ebn0` 0.5–1 → 0.8–1.6 dB per decade.
- `lab-gps-solver`: overhead satellite confuses moving down, not up, with advancing the clock.
- `eulers-equations`: precession: the axis moves along τ.
- `lqr`: opening's 6 rad/s → 3; hand-PD comparison now computed (≈6.4 rad/s, ζ≈0.8).
- `laser-physics`: thermal stimulated-emission fraction is not always small (reaches about 82%).
- `systems-engineering`: fault-tree solution no longer says the igniters add almost nothing.
- `keplers-equation`: 1/r² is not all from h; one factor is geometry.
- `entry-guidance`: Starship pitch statement was backward; pre-2012 Mars landers "unguided", not "ballistic".
- `space-power`: reason for the flat LEO eclipse time replaced; dawn-dusk "β near 90° all year" softened.
- `link-budget`: c = 2.998e8 so the constant is 92.45; options (a), (d) reach exactly zero margin.
- `three-body`: Moon's Hill radius 61,000 → 61,500 km; L1 radio geometry corrected.
- `lab-pid-tuning`: "almost exact" → "close" (sim: 2.6%, 4.2 s).
- `tvc-control`: dash speed 100 → 115 m/s; dropped "leans into the wind".
- `orbit-zoo`: a stricter mask does not cut λ twice.
- `error-correction`: turbo/LDPC "within ~1 dB of the Shannon limit for their rate"; Voyager "more than 160 AU".
- `satellite-networks`: footprint radius about 940 km, not "a few hundred".
- `orbital-refilling`: opening compares with the ship's own ascent burn (6.3 km/s), not 9.4.
- `interplanetary`: "landers never orbit" → "many landers". `space-environment`: 1 cm debris unshieldable for "most spacecraft". `capstone-design`: closure-limit claim softened. `pid-control`: derivative kick comes from ṙ generally.
- `antennas`: first side lobe 13 dB is for a line or rectangle; a circle is 17.6 dB. The editor brought the `side-lobe` glossary entry into line.
- `mars-mission`: the writer doubted "286 kJ even in an ideal cell". The editor reworded it: 286 kJ is the total (ΔH); an ideal cell needs only about 237 kJ of it as electricity.
- `deep-space-network`: the writer doubted "a few tens of kelvin". The editor changed it to roughly 10 to 20 K, from memory of the DSN's cooled HEMT amplifiers; worth a source.
- `injection-ignition`: the working d² constant of 2 mm²/s (hedged to a factor of two), the critical Weber number of 12, the L* ranges, and "about two thousand" F-1 firings are hedged in the text; reading "closer to stoichiometric" as the wall gas heating up is the writer's interpretation. `turbopumps-feed`, `engine-cooling` and `throttling-gimbaling` do not yet point to this lesson.

### To verify before the book is called finished

- `rotational-dynamics`: the yo-yo despin puzzle says 36 rpm and "roughly those of NASA's Dawn probe". Dawn was, as far as the editor recalls, nearer 46 rpm.
- `momentum-impulse` uses 28 t and 126.5 t at stage separation (154.5 t together); `newtons-laws` has about 138 t at first-stage cutoff. Both are hedged, and `anatomy-of-a-rocket` says the public figures do not add up exactly, but one consistent set would be better.
- The glossary (1,011 entries) is still in the earlier, plainer register. It may want a light pass once the lessons are done.
- A final pass over the whole book for consistency of numbers between lessons.

## Other work from this round

Done, and checked by running it:

- **Coding labs.** A small Python (MicroPython compiled to WebAssembly) runs in the page, with step-by-step exercises that have hidden checks, hints and a reference solution. `bun run check` runs every solution against its checks. First lab: `content/02-math/09b-lab-code-integrators.md`. How to write one: `AUTHORING.md` §8, "Coding labs". Candidates for more labs are listed at the end of this file.
- **Engine cycles.** `src/widgets/propulsion/engine-plumbing.tsx`: one engine whose plumbing changes between six cycles, placed in `engine-cycles`.
- **Formulas on hover.** Hovering a glossary link shows the entry's formula on its own line (`formula:` in the glossary files, with a fallback to the first equation of the long text). All 99 equations, laws and theorems are covered. `AUTHORING.md` §6.
- **Back and Forward.** They return the reader to the element they left from, in the same place in the window (`src/app/scrollMemory.ts`). `bun scripts/back-nav-check.ts` proves it in headless Chrome.
- **Theme switch.** One icon in the sidebar; the new theme spreads from it as a circle (`src/app/ui/themeSwitch.ts`). "System" is on the Settings page.
- **Prose tools.** `scripts/voice-lint.ts` (counts the habits §3 lists), `scripts/voice-check.ts` (a rewrite lost nothing).

In progress when this was written:

- **Home.** The page is a full-window photograph of the Earth (real satellite imagery of a recent day from NASA GIBS, slowly turning, draggable), with the name set flat along the limb and two buttons. In front of it sits one spacecraft from a cast, drawn in ink and picked at random with equal odds on each visit. The frame is built (`src/app/home/`, cast list in `src/app/home/craft/index.ts`). The drawings are made by scripts under `scripts/craft/` with a shared ink renderer, `scripts/craft/ink.ts`; the brief for them is `docs/home/CRAFT-BRIEF.md`. The owner asked that these drawings be made by Claude Fable, not Opus. State of the cast: the International Space Station is drawn and being revised (no accent color, tidying, a calm motion); Starship releasing Starlink satellites, the Space Shuttle releasing Hubble, and Apollo with the Saturn V's third stage are being drawn; Orion, Skylab and a Falcon 9 with its fairing separating are not started. Still to do once the drawings exist: add them to the cast list, tune their placement, and smooth the ground texture, which looks blocky near the bottom of the window. An earlier real-time 3D station and 3D name were rejected by the owner as looking like dated CGI; that code is kept, unused, in `src/app/home/earth/unused-3d/`.
- **Favicon.** Being designed (`public/favicon.svg` and fallbacks).
- **Injection, mixing and ignition.** The owner asked for content on how propellants are injected, atomized, mixed and ignited, with a cut-away drawing. Being written as a new lesson in Propulsion.

## Candidates for more coding labs

First- and second-order response by simulation; Kepler's equation by Newton's method; a Hohmann transfer and vis-viva calculator; a discrete PID loop; a one-dimensional Kalman filter; landing-burn timing; a Hamming (7,4) encoder and decoder; entropy and Huffman coding; strapdown dead reckoning from gyro and accelerometer samples.
