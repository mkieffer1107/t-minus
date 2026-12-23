# Handoff: all work paused on 16 November 2026

> **Derive it, then use it, finished on 22 December 2026.** Every lesson now stops for the reader to derive its results, and has a practice set that uses them. What was done, how it was checked and what is left open: [docs/practice/STATUS.md](docs/practice/STATUS.md).

> **Two new lessons, 22 December 2026.** `starlink-satellites` (The Life of a Starlink Satellite) and `constellation-operations` (Running a Constellation: Routes, Close Calls and Brightness), at the end of Spacecraft Systems. The owner had been asked whether the course should have a lesson on the satellites themselves, and said yes. What's in them, their sources, the author's own assumptions and the facts that will go out of date: `docs/proofread/STATUS.md`, "Since then". The course now has 163 lessons.

> **Proofread, finished on 21 December 2026.** The owner asked for every article to be reviewed so that it reads correctly and has no mistakes. All 161 lessons were read in full and corrected four times, the last time as finished pages on a desktop and on a phone; all 117 interactive figures and 39 circuits were tried in every state; every figure and drawing was looked at in both themes. What was done, the one question left for the owner, the statements that will go out of date in 2027, and the decisions to keep: `docs/proofread/STATUS.md`. The rules later edits should follow: `docs/proofread/RULINGS.md`. Every reader's report is in `docs/proofread/reports/`.

> **Reviewed on 12 December 2026.** After the rewrite finished, 32 Opus 5.5 readers read all 161 lessons against `docs/rewrite/REVIEW.md` (physics first, then consistency, prose and figures) and wrote their findings to `docs/rewrite/review/<chunk>.md`: 74 lessons good, 86 with minor points, 1 needing work (`design-an-engine`). The readers fixed small certain errors themselves, and Claude Fable then went through what they left for the editor. What was fixed and what is still open is in [docs/rewrite/STATUS.md](docs/rewrite/STATUS.md), "The review round". The Home page's photographic Earth was replaced the same day by an engraved one that follows the theme (`src/app/home/earth/shaders.ts`); the owner has not yet said whether it is right, and it has not been looked at on a phone, in Safari or in Firefox.

> **Finished on 12 December 2026.** The owner asked for Opus 5.5 writers to finish all the text. The 62 lessons still open (six of them half converted, finished rather than restarted) went to eight workflows of Opus 5.5 writers at extra-high effort (`docs/rewrite/batches/fin-0..7.ndjson`), and one more Opus writer wrote the new lesson `injection-ignition` with its 13 glossary terms (`content/03-propulsion/glossary-prop-inj.yaml`) and three drawings. Every line of `docs/rewrite/ORDER.txt` is now `DONE` (161 lessons). The editor ran `voice-check --max=1.8` on all 62 (62 pass), then `bun run check` (0 errors, 0 warnings; 161 lessons, 1,159 problem templates, 1,024 glossary terms, about 107.6 hours of study), `bun run typecheck` (clean), `bun test` (383 pass) and `bun run build` (builds). **Not done:** the editor did not read these 62 lessons or the new one; they passed the automated checks only. The writers reported about thirty factual corrections, listed under "Writers' corrections on 12 December" in `docs/rewrite/STATUS.md`, none independently verified. The injection lesson's drawings have not been seen in the app. Nothing has been looked at in a browser since 16 November. The Home drawings are still paused. Nothing is committed. Below this note the document describes earlier states.

> **Resumed on 5 December 2026.** The owner asked for the remaining lessons to be written in parallel, first by Claude Fable 5.2 at medium effort, then by Claude Opus 5.5, and finally by Opus 5.5 at **max** effort, with the instruction to keep any lesson already finished and never overwrite finished work. Finished and kept: 64 lessons by Fable (`docs/rewrite/batches/fable-finished.json`) and 5 by Opus at medium effort (`docs/rewrite/batches/opus-medium-finished.json`); each passed the content check and `voice-check` when its writer finished. The other 68, ten of them left half converted by stopped writers and to be finished rather than restarted, were given at about 20:50 EST to five workflows of Opus 5.5 writers at max effort (`docs/rewrite/batches/max-0..4.ndjson`), one fresh writer per lesson following `docs/rewrite/REWRITE.md`. A stopped writer had replaced the frontmatter of `lamberts-porkchop` with another lesson's; it was restored from the original before the relaunch. An Opus max writer is also writing the new lesson `injection-ignition`. `docs/rewrite/ORDER.txt` is marked `DONE` only after the editor has verified a lesson. The Home drawings are still paused.

Read this first. It says what was being worked on when everything was paused, where the notes for each piece are, and how to pick each one up. Nothing in the repository has been committed.

The round of work this covers began on 15 November 2026. The owner asked for: all prose rewritten in a voice that sounds like a person, Python coding labs, a new Home page, better material on engine cycles, injection and ignition, and a number of smaller fixes. Most of the building is done. Two long jobs are part way through: the lesson rewrite and the drawings for the Home page.

## The threads, at a glance

| Thread | State at the pause | Notes | Who should do it |
|---|---|---|---|
| Rewrite of every lesson | 23 of 160 lessons done | [docs/rewrite/STATUS.md](docs/rewrite/STATUS.md) | one Claude Opus 5.5 writer at a time, each lesson reviewed before the next |
| New lesson: injection, mixing and ignition | researched and outlined; the lesson itself is not written | [docs/handoff/lesson-injection-ignition.md](docs/handoff/lesson-injection-ignition.md) | an Opus writer |
| Home: the ISS drawing | finished and live. Since 12 December 2026 it has a 150 s sequence of visitors: the Dragon leaves, a Shuttle orbiter docks and leaves, the Soyuz on Poisk leaves and returns, the Dragon returns (`scripts/craft/iss.ts`; the orbiter model is shared in `scripts/craft/orbiter.ts`) | [docs/handoff/craft-iss.md](docs/handoff/craft-iss.md) | Claude Fable (the owner asked for Fable for these drawings) |
| Home: Starship releasing Starlink satellites | finished on 12 December 2026 and in the cast (`scripts/craft/starship.ts`) | [docs/handoff/craft-starship.md](docs/handoff/craft-starship.md) | Fable |
| Home: Space Shuttle releasing Hubble | finished on 12 December 2026 and in the cast (`scripts/craft/shuttle.ts`); the aperture door is drawn open, as at a servicing-flight release | [docs/handoff/craft-shuttle.md](docs/handoff/craft-shuttle.md) | Fable |
| Home: Apollo with the Saturn V third stage | finished on 12 December 2026 and in the cast (`scripts/craft/apollo.ts`) | [docs/handoff/craft-apollo.md](docs/handoff/craft-apollo.md) | Fable |
| Home: Orion, Skylab, Falcon 9 | finished on 12 December 2026 and in the cast (`scripts/craft/orion.ts`, still; `skylab.ts`, an Apollo craft docks; `falcon9.ts`, the fairing halves come away) | this file, below | Fable |
| Home: add the cast, tune placement | all seven are in `CAST` (ISS, Apollo, Starship, Shuttle, Orion, Skylab, Falcon 9); each was looked at on a wide window in the light theme, not yet one by one on a phone or in the dark theme | this file, below | anyone |
| Favicon | finished and wired in (a small upright rocket; ink and paper swap in dark mode); not yet seen in a real browser tab | [docs/handoff/favicon.md](docs/handoff/favicon.md) | Fable |
| Final checks, tests and build | not run as a final pass (the state at the pause is recorded below) | this file, below | anyone |

Each note under `docs/handoff/` was written by the worker doing that piece at the moment of the pause, and says what exists, what was decided and why, and the next steps. The raw working log of the session, for anything these notes leave out, is [docs/handoff/session-log.md](docs/handoff/session-log.md).

## State of the repository at the pause

Run once after every worker had stopped, to record the state and not as the final pass:

- `bun run check`: 0 errors, 0 warnings (160 lessons, 1,151 problem templates, 1,011 glossary terms, 117 interactive figures, about 91 hours of study).
- `bun run typecheck`: clean.
- `bun test`: 383 tests pass.
- `bun run build`: not run by the editor at the pause; the favicon designer ran it successfully just before.

Every worker was stopped by request and wrote its note before stopping. Nothing is half-applied in the app: unfinished drawings and the unwritten lesson are outside the built site.

## Decisions waiting on the owner

1. **How long the rewritten lessons may be.** They are running about 50 percent longer in prose than before. Keep that, or hold writers to about 25 percent? (`docs/rewrite/STATUS.md`)
2. **How closely the editor reads each rewritten lesson:** every word, or the sampled read in use since `fluids`.
3. **Hubble's aperture door.** The owner asked for the Shuttle "deploying Hubble". At the April 1990 release the telescope's aperture door was shut; it was open at the later servicing-mission releases. Which to draw is in `docs/handoff/craft-shuttle.md`.
4. **The seventh craft.** Falcon 9 with its fairing separating was the editor's choice from the owner's aside about Falcon 9 or Falcon Heavy. Not started.
5. **The favicon's flame** is the site's vermilion accent. The owner asked for no orange on the Home drawings; if the same should hold for the icon, it is a one-line change (`docs/handoff/favicon.md`).
6. **A first commit.** Nothing has been committed.

## 1. The lesson rewrite

Everything is in [docs/rewrite/STATUS.md](docs/rewrite/STATUS.md): why it is happening, the voice (`AUTHORING.md` §3), how it is done, which lessons are finished, how to resume, the decisions the owner has not yet made (how long the lessons may grow; how closely the editor reads), and facts to verify.

Where it stopped: all of Mechanics is done, Mathematics is done through `numerical-integration`, and `anatomy-of-a-rocket` and `specific-impulse` are done. The next lessons in line are `how-this-works`, `lab-code-integrators`, `laplace-transform`, `fourier`, `nonlinear-linearization`, `probability-noise`, `optimization`, and then Propulsion from `thrust`. The full order, with finished lessons marked, is `docs/rewrite/ORDER.txt`.

The owner's instruction for this job, which still stands: the writing is done by Opus 5.5, one lesson at a time and never many at once, so that each can be reviewed before the next.

## 2. The Home page

What it is now (changed on 12 December 2026 at the owner's request): a full-window Earth drawn as an engraved chart from an embedded land outline (sea ruled along the parallels, land bare inside one coast line, a graticule every 15°; slowly turning, draggable; no satellite imagery is fetched any more, and the old loader sits with the retired 3D code in `src/app/home/earth/unused-3d/`), the name T-MINUS set flat along the Earth's limb (on a wide window it drifts slowly along the limb and comes round again), two buttons (begin or continue, and contents), and in front of the Earth one spacecraft drawn in ink, picked at random with equal odds from a cast each time the page is opened.

- The page: `src/app/pages/Home.tsx`, `src/app/home/`, `src/app/styles/home.css`. The Earth is one WebGL pass in a lazily loaded chunk of about 22 kB; it draws 20 frames a second while idling and 60 while dragged, and nothing when hidden.
- The cast: `src/app/home/craft/index.ts` (the list, the contract for a drawing, and the two color treatments, of which "paper" is in use). In the development build `?craft=<id>&treatment=paper|engraving` picks a craft.
- The drawings: each is made by a script under `scripts/craft/` using a shared ink renderer, `scripts/craft/ink.ts`, and written to `src/app/home/craft/<id>.svg`. The conventions for drawing a craft in the same hand are in `scripts/craft/README.md`. The brief every illustrator works to is [docs/home/CRAFT-BRIEF.md](docs/home/CRAFT-BRIEF.md).

What the owner has said about it, which any further work must respect: an earlier real-time 3D station and 3D name looked "like old 1990s, 2000s CGI" and were replaced by ink drawings (that code is kept, unused, in `src/app/home/earth/unused-3d/`); no accent color or highlight on the craft; some calm, GIF-like motion "where it makes sense"; "as efficient as possible"; and the drawings are to be made by Claude Fable, not Opus.

Still to do:

1. Finish the three drawings in progress (Starship, Shuttle, Apollo; their notes are in the table above). The ISS is finished; its note says why the solar wings were not animated and how that could be done.
2. Draw the three that were not started, to the same brief:
   - **Orion** (`orion`): the Artemis crew capsule with its European Service Module and four solar array wings in an X. Motion: the slow roll a spacecraft keeps up for even heating, or the array wings turning on their joints.
   - **Skylab** (`skylab`): the workshop with its one remaining solar wing, the sunshade, and the telescope mount with its four arrays. Motion: an Apollo command and service module easing in to dock.
   - **Falcon 9** (`falcon9`): the second stage with its payload, as the two fairing halves separate and drift away. The owner mentioned Falcon 9 or Falcon Heavy in passing and left it open ("or maybe not that"); this one was the editor's choice.
3. Add an entry to the cast list for each finished drawing (id, name, one-line caption, placement for wide and for tall windows), look at each in place at 1440 by 900 and 390 by 844, and tune the placement.

## 3. The favicon

Finished: `public/favicon.svg`, two PNG fallbacks and an apple-touch icon, with the link tags in `index.html`. [docs/handoff/favicon.md](docs/handoff/favicon.md) records the ideas that were tried and two loose ends: it has only been rendered in headless Chrome, never looked at in a real tab, and the `theme-color` it sets follows the system setting, not the in-app theme switch (the note describes the fix).

## 4. The new lesson on injection, mixing and ignition

See [docs/handoff/lesson-injection-ignition.md](docs/handoff/lesson-injection-ignition.md). It is to be `content/03-propulsion/11b-injection-ignition.md`, id `injection-ignition`. At the pause the lesson had not been written: nothing under `content/` was changed. The note has the outline section by section, eight planned problems, thirteen glossary ids (checked to be free), every fact verified on the web with its source, and the overlaps with neighboring lessons. Three drafts of drawings, not yet rendered or checked, are in `docs/handoff/lesson-injection-ignition/figures/`. The writer confirmed the owner's anecdote from a public source (a Super Heavy booster's exhaust turning green on 13 November 2026 as the engine ran oxygen-rich and burned copper); the note gives the source and says how far it can be trusted. When it is done, add a `DONE` line for it to `docs/rewrite/ORDER.txt` (it is written in the new voice from the start), and let the later rewrites of `combustion`, `turbopumps-feed`, `engine-cooling` and `throttling-gimbaling` point to it.

## 5. The final pass that has not been run

When the pieces above are in:

```bash
bun run check       # content: 0 errors, 0 warnings expected
bun run typecheck
bun test
bun run build
bun scripts/back-nav-check.ts          # Back and Forward return to the same place (needs `bun run dev` running)
```

Then look at the things nobody has yet watched in a real browser on real hardware: the Home page on a phone and in Safari and Firefox, the theme switch's circular reveal, the engine-cycle figure's six cycles, and the coding lab on a touch screen.

## 6. Ideas noted and not started

- More coding labs (candidates are listed at the end of `docs/rewrite/STATUS.md`).
- An interactive isometric cut-away of an injector head and chamber, to go with the new lesson (the method and brief for such figures: `docs/handoff/briefs/isometric-figures-common-brief.md`).
- A restrained polish of the course's plots (`docs/handoff/briefs/plot-polish.md`), deferred twice.
- A light pass over the glossary's 1,011 entries once the lessons are done.

## 7. Standing instructions from the owner

- Prose: the voice of `AUTHORING.md` §3. Written by Opus 5.5, sequentially, reviewed. American spelling. No em dashes as punctuation.
- Look: `DESIGN.md`. Flat ink on paper, no gradients or glows, no game-like theming.
- Lesson and problem `id`s are never renamed. The learner's events are never edited or erased (some test events from development are still in the local database; the owner has not asked for them to be removed).
- Commit or push only when the owner asks. Nothing has been committed yet; with this much uncommitted work, a first commit is worth suggesting.

## 8. Where the new things are

| What | Where |
|---|---|
| The voice, with samples | `AUTHORING.md` §3 |
| Prose tools | `scripts/voice-lint.ts`, `scripts/voice-check.ts`, `docs/rewrite/tools/` |
| Coding labs | `src/core/codelab.ts`, `src/app/codelab/`, `src/build/codelab-*.ts`; how to write one: `AUTHORING.md` §8 |
| Engine-cycle figure | `src/widgets/propulsion/engine-plumbing.tsx` and `_engine-plumbing-*.ts` |
| Formulas on hover | `formula:` in the glossary files; `AUTHORING.md` §6 |
| Back and Forward | `src/app/scrollMemory.ts`; proof script `scripts/back-nav-check.ts` |
| Theme switch | `src/app/ui/themeSwitch.ts` |
| Home | `src/app/pages/Home.tsx`, `src/app/home/`, `scripts/craft/` |
| Contents page | `src/app/pages/Contents.tsx` (`#/contents`) |
