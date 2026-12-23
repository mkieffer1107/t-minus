# T-Minus

**An interactive textbook of rocket engineering.**

T-Minus teaches the engineering behind a launch vehicle to a reader who knows physics and has not studied engineering: the mechanics, mathematics, propulsion, structures, thermal design, electronics, control, orbital mechanics, guidance and communications needed to understand how a rocket reaches orbit, lands on its tail and talks to the ground. It ends with a study of reusable launch vehicles and a vehicle of the reader's own design.

It is a book to work through, not only to read. Lessons are short, ask before they tell, and do not count as learned until you have solved problems with them. Mastered lessons come back for spaced reviews, and the app keeps track of what you read and solve each day against a target date.

## What is in it

163 lessons in 15 parts, about 270 hours of study, over half of it practice, with 2,177 problem templates (every attempt gets new numbers), a glossary of 1,030 terms, about 310 inked drawings, 121 interactive figures (eight of them isometric models you can open, turn or pull apart), 11 labs and 2 design projects. ⌘K (Ctrl+K) searches lesson and glossary names and, below those, the full text of the book, with typo tolerance.

| | Part | Lessons | Time |
|---|---|---|---|
| 1 | Introduction: how the book works; the anatomy of a rocket | 2 | 2 h |
| 2 | Mechanics & Thermodynamics, as working tools for rocket problems | 12 | 18 h |
| 3 | Mathematics for Engineers: ODEs, linear algebra, transforms, probability, optimization | 15 | 24 h |
| 4 | Propulsion: the rocket equation, nozzles, combustion, engine cycles | 17 | 27 h |
| 5 | Atmospheric Flight: drag, maximum dynamic pressure, shocks, stability, the gravity turn, reentry | 9 | 14 h |
| 6 | Structures & Materials: stress, bending, buckling, pressure vessels, vibration | 9 | 14 h |
| 7 | Thermal Engineering: conduction, radiation, cryogenics, heat shields | 6 | 10 h |
| 8 | Electronics & Avionics: Ohm's law to a flight computer, with a circuit simulator and bench labs | 21 | 37 h |
| 9 | Rigid Bodies & Attitude: rotations, quaternions, Euler's equations | 7 | 12 h |
| 10 | Control: feedback, PID, state space, LQR, Kalman filters, thrust vector control | 13 | 24 h |
| 11 | Orbital Mechanics: Kepler to Hohmann, rendezvous, interplanetary transfers, Lagrange points | 16 | 27 h |
| 12 | Guidance, Navigation & Landing: inertial navigation, ascent guidance, propulsive landing | 9 | 16 h |
| 13 | Communications & Navigation Signals: bandwidth, information theory, link budgets, lasers, satellite navigation and networks | 14 | 23 h |
| 14 | Spacecraft Systems: the space environment, power, data centers in orbit, systems engineering, Starlink's satellites and how they're run | 6 | 10 h |
| 15 | Capstone: Reusable Launch Vehicles, with a launch vehicle of your own design | 7 | 12 h |

The labs: a circuit simulator you can wire up freely (and five electronics labs that are done twice, in the simulator and on a breadboard), a two-stage ascent to orbit with a Δv ledger, PID tuning, a thrust-vectored hopper, an orbit sandbox and Mars transfer planner, propulsive landing by hand, by rule, by guidance law and by gradient descent, and a GPS position solver.

## Run it

Requires [Bun](https://bun.sh) ≥ 1.2.

```bash
bun install
```

```bash
bun run dev
```

Open http://localhost:5173. This starts the content watcher, the progress server (SQLite, port 8787) and the frontend with hot reload.

Other commands:

```bash
bun run build      # static site → dist/
bun run preview    # serve dist/ as plain static files, as GitHub Pages would
bun run start      # serve dist/ together with the progress server on :8787
bun run check      # validate all course content
bun test           # unit tests: core, learning engine, widgets, labs
bun run report     # learner progress report (Markdown; --json for structured)
```

While the dev server runs, `http://localhost:5173/#/widgets` is a gallery of every interactive figure (`#/widgets/<part>` for one part), for looking at figures without touching your progress.

## Two ways to use it

| | Static site | With the local server |
|---|---|---|
| How | `bun run build`, host `dist/` anywhere (GitHub Pages workflow included) | `bun run dev`, or `bun run build && bun run start` |
| Where progress lives | in the visitor's browser (IndexedDB) | in the browser **and** in `data/tminus.db`, synced automatically |
| Moving progress | Progress → Export / Import (a JSON file; imports merge, never overwrite) | the same, plus `GET /api/export` |
| AI-readable progress | `bun run report --file export.json` | `bun run report`, or `GET /api/report` |

The frontend is identical in both modes: it looks for the server at startup and syncs if it finds one. Progress is an append-only log of events, so merging two histories (two devices, or a browser and the server) is a set union.

### Publishing to GitHub Pages

`.github/workflows/pages.yml` builds and deploys on every push to `main`. In the repository settings choose **Pages → Source → GitHub Actions**. The site uses relative paths and hash routing, so it works from a project sub-path without configuration.

## How the course works

- **A knowledge graph.** Every lesson declares what it builds on. A lesson's practice unlocks when its prerequisites are mastered; anything unlocked can be worked on in any order. The Map page draws the graph.
- **Lessons** are a few short sections that stop for you to derive the result yourself, in a box that sets formulas the way you'd write them. Around those are stop-and-think prompts (answer hidden until you ask), worked examples, quick checks, interactive figures and a glossary with hover definitions.
- **Practice.** Up to seven problems per lesson, a half-done one first, with new numbers every time. Many go in steps: derive a formula, put numbers in it, then decide something with the answer. No multiple choice: answers are numbers (the box is a calculator), formulas (checked numerically at random points, with a hint for the common slips) or short written answers graded against a model answer. Two tries each; 80% on first exposures masters the lesson. Missed problems return once for a second look; a failed practice comes back later, not immediately.
- **Reviews.** Mastered lessons are reviewed at widening intervals. Practicing an advanced lesson gives partial review credit to the lessons beneath it, which keeps the review load small.
- **Labs.** Circuits are built twice, in the built-in simulator and on a breadboard. Flight, control, landing, orbit and GPS labs run simulations in the browser; the numerically heavy ones use [jax-js](https://github.com/ekzhang/jax-js) (automatic differentiation and batched simulation compiled to WebAssembly).
- **Progress and pace.** Progress is counted in lessons mastered and hours of material. Set a target date and the Contents page says how much new material per day keeps you on schedule; each part ends with a mixed review of its lessons.

The approach follows the published methods of [Math Academy](https://www.justinmath.com/files/the-math-academy-way.pdf): mastery learning on a knowledge graph, spaced repetition that accounts for prerequisites, and a constant mix of new lessons and reviews.

## Working on the course with an AI agent

The project is set up so an agent can look at your progress and adapt the material:

- [AGENTS.md](AGENTS.md): how to read the progress report, what each figure means, and which levers to pull.
- [AUTHORING.md](AUTHORING.md): the content format (lessons, problems, glossary, figures, labs) and the voice the lessons are written in.
- [DESIGN.md](DESIGN.md): the design language of the app and its figures.

Typical requests: *"Look at my progress and tell me where I'm weak."* *"I keep missing the nozzle problems; add some easier ones."* *"I'm three days behind; re-plan the rest."* *"Answer the questions I left on the Kalman filter lesson."*

## Project layout

```
content/      lessons (Markdown + YAML), glossaries, course.yaml
src/core/     shared logic: expression engine, problems, learning engine, report
src/build/    content pipeline (Markdown → validated JSON)
src/app/      React app
src/widgets/  interactive figures and labs; lib/ is the figure toolkit
server/       optional Bun + SQLite progress server
scripts/      dev / build / content / report CLIs
tests/        bun test
```

Built with Bun (runtime, package manager, tests, server, SQLite), Vite + React + TypeScript, KaTeX, and jax-js. The isometric figures are drawn with the MIT-licensed *anatomy* kit (a copy is in `src/widgets/lib/iso/`, with its license). Type is set in Source Serif 4, Inter, JetBrains Mono and WDXL Lubrifont JP N.

## A note on the content

The lessons were written with the help of AI and are checked mechanically: every formula is compiled, every problem is generated dozens of ways and its reference answer verified against its own grader, every simulation has unit tests against analytic results, and every figure and lab has been looked at and exercised in a browser. That catches broken content; it does not replace an expert reading every line. Historical details, figures quoted for real vehicles and component values in the bench instructions were written from general knowledge and are hedged in the text where they are uncertain; the Arduino sketches in the bench tracks are illustrative and have not been run on hardware. Treat the course as you would a good set of lecture notes: if a number matters to you, verify it, and if something looks wrong, it may be — leave a question on the lesson or fix it.

Nothing here is a substitute for the safety codes and certified procedures of real rocketry. See the last lesson, *Where to Go from Here*.
