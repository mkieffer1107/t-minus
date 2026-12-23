# Guide for AI agents (and human tutors)

T-Minus is an adaptive, interactive rocket-engineering course. This file tells an agent how to do the two jobs it is most likely to be asked to do:

1. **See how the learner is doing** and tell them.
2. **Adjust the course** in response — clarify a lesson, add practice where they struggle, re-pace, answer their questions.

For writing or editing content, the contract is [AUTHORING.md](AUTHORING.md).

**Work on the course was paused part way on 16 November 2026** (a rewrite of every lesson into the voice of AUTHORING.md §3, drawings for the Home page, a new lesson). What is done, what is left and how to continue each piece: [HANDOFF.md](HANDOFF.md). Read it before changing anything under `content/` or `src/widgets/`.

## 1. Inspecting the learner

Everything the learner does is stored as an append-only log of small events (page read, problem attempted, practice finished, review done, lab step ticked, note written, setting changed). All progress figures are *derived* from that log by one pure function, [src/core/engine/state.ts](src/core/engine/state.ts), which the app, the server and the report all share.

```bash
bun run report                    # Markdown report from the local database (data/tminus.db)
bun run report --json             # the same, structured
bun run report --file export.json # from a file exported in the app (Progress → Export), for learners using the static site
bun run report --events           # the raw event log, one JSON object per line
```

With the server running (`bun run dev` or `bun run start`) the same is available over HTTP:

| Endpoint | Returns |
|---|---|
| `GET /api/report` | Markdown report |
| `GET /api/report.json` | structured report |
| `GET /api/events` | `{ events: [...] }` — the raw log |
| `GET /api/export` | a progress export file |
| `POST /api/events` | append events: body `{ "events": [...] }`; idempotent by event `id` |

### Reading the report

| Section | What to look for |
|---|---|
| **Summary** | lessons mastered, hours of material mastered, accuracy (mean credit: first try = 1, second try = 0.5), study time, streak |
| **Pace** | `status` (`ahead` / `on-track` / `behind` / `no-goal`), minutes per day needed vs. the last week's actual pace, projected finish |
| **Observations** | plain-language pointers computed for you: who is behind, what they are struggling with and why, unanswered questions |
| **Queue** | what the app will offer next: reviews due, lessons resting after a failed practice, in-progress and suggested lessons, part reviews available |
| **Parts** | each part's state: not started → in progress → ready for review → complete. (The JSON report and the code use the engine's own names for these: `STANDBY`, `IN WORK`, `FRR`, `GO`.) |
| **Struggles** | lessons with failed practices, review lapses, low accuracy or far more time than estimated, with the weakest problem ids |
| **Learner notes and questions** | what they wrote on lessons. Questions are requests for help. |
| **Stop-and-think jots** | what they typed before revealing an answer — the most direct window into their misconceptions |
| **Lab measurements** | values they recorded on the bench |
| **Every lesson touched** | per-lesson attempts, accuracy, practice tries/fails, next review |

To see exactly what a learner was asked, regenerate the problem: an `attempt` event carries `lesson`, `problem` and `seed`, and

```bash
bun scripts/content.ts sample <lesson-id> --problem <problem-id> --n 2
```

prints concrete variants with answers and worked solutions (generation is deterministic in lesson, problem and seed).

### The learning model in brief

- **Mastery.** A lesson is mastered by scoring ≥ 80% on first exposures in its practice (up to 7 problems, the ones the lesson's `practice:` list names, in that order; a half-done problem comes first and the help fades). Missed problems return once as a "second look" that does not count toward the score.
- **Failure is spaced.** Under 80%, the lesson rests until the learner has finished two other tasks (or eight hours pass), then returns with new numbers.
- **Prerequisites.** A lesson's practice unlocks when its `prereqs` are mastered (unless the learner switched on free-roam).
- **Reviews.** Mastered lessons are reviewed at widening intervals (ladder of 1, 3, 7, 16, 35, 75 days, scaled by a per-lesson ease). One problem per review.
- **Implicit repetition.** A lesson lists in `exercises` the earlier lessons its problems genuinely re-practise. Success on it gives those lessons fractional review credit; a miss pulls their reviews forward.
- **Part reviews.** When all core lessons of a part are mastered, a mixed quiz (one problem per lesson, from twelve lessons picked at random if the part has more) decides whether the part is complete (`GO`; the engine calls this review `frr`); misses go straight into the review queue.
- **What is counted.** Lessons mastered and the hours of material they stand for (each lesson's `minutes`). There is no score.

- **Mixed practice.** The Practice page (`#/practice`) draws ten questions from every section the learner has read, mastered or not: problems, and up to three multiple-choice questions on glossary terms, which are made from the glossary and are not authored. Each problem and term keeps its own streak and comes round at 1, 3, 7, 16, 35, 75 days; a miss comes straight back. Its attempts carry `ctx: "mix"` and its vocabulary answers are `recall` events. It changes neither mastery nor the lesson review schedule. Code: `src/core/engine/mix.ts`.

The code for all of this is small and readable: [src/core/engine/](src/core/engine/) (`state.ts`, `srs.ts`, `plan.ts`, `practice.ts`), tested in [tests/engine.test.ts](tests/engine.test.ts).

## 2. Adjusting the course

Use the lightest lever that addresses what the report shows.

| The report shows | Lever |
|---|---|
| A specific problem is missed repeatedly | Read it with `sample`. Fix an unclear prompt, add a hint, or add an easier level-1 problem in the same section so practice builds up to it. |
| A lesson failed twice, or took far longer than estimated | Re-read the section the misses point to. Add a worked `:::example`, split a dense section, add a `:::think` that isolates the hard step, raise `minutes`. |
| Misses trace back to an earlier lesson | Add that lesson to the struggling lesson's `prereqs` or `exercises`, or add a short recap paragraph with a `lesson:` link. |
| Accuracy above ~93% and fast | The material is too easy: raise problem levels, add level-3 problems, suggest test-outs. |
| Behind pace | Suggest a later goal date, or mark non-essential lessons `tier: deep` (they stop counting toward the pace), or lower `minutes` where estimates are clearly too high. Do not silently delete content. |
| A learner question | Answer it in conversation, and if the lesson caused the confusion, fix the lesson. Then mark it answered (below). |
| Interest in a topic the course lacks | Add a lesson: a new `NN-id.md` in the right part with `prereqs`, its glossary entries, and problems. Renumber file prefixes freely; never change existing lesson `id`s. |

Marking a learner's question as answered, or setting something on their behalf, is done by appending an event (with the server running):

```bash
# resolve a question (ref = the id of the learner's note event, from `bun run report --events`)
curl -s -X POST localhost:8787/api/events -H 'content-type: application/json' -d '{"events":[
  {"id":"agent-'$(date +%s)'","t":'$(date +%s000)',"type":"note","lesson":"rocket-equation","kind":"question","text":"","ref":"<note-event-id>","resolved":true}
]}'

# set or move the goal date
curl -s -X POST localhost:8787/api/events -H 'content-type: application/json' -d '{"events":[
  {"id":"agent-goal-'$(date +%s)'","t":'$(date +%s000)',"type":"setting","key":"goalDate","value":"2026-12-31"}
]}'
```

Event shapes are defined in [src/core/types.ts](src/core/types.ts) (`ProgressEvent`).

### Rules

- **Never rewrite or delete the learner's events** to "fix" their progress. The log is their record. Erasing is the learner's decision (Progress → Erase).
- **Lesson `id`s and problem `id`s are stable keys.** Statistics are stored against them. Renaming one orphans its history; add a new one instead.
- **Validate every change**: `bun run check` (content) and `bun test` (engine, widgets, labs) must pass. `bun run check --lesson <id>` for a quick loop.
- **Keep the voice and the accuracy bar** described in AUTHORING.md §3. Physical correctness comes first.
- **Tell the learner what you changed and why**, in a sentence or two, pointing at the lesson.

### A check-in, step by step

1. `bun run report` — read Observations, Struggles, Notes, Pace.
2. For each struggle, `bun scripts/content.ts sample <lesson> --problem <id>` and read the section it sits in.
3. Decide the smallest change that would have helped; make it; `bun run check --lesson <id>`.
4. Answer open questions; mark them resolved.
5. If pace is off, propose (do not impose) a new date or a trimmed path.
6. Summarise for the learner: where they are, what is going well, what you changed, what to do next.

## 3. Where things are

```
content/            lessons (Markdown + YAML frontmatter), glossaries, course.yaml      → AUTHORING.md
src/core/           pure shared logic: expression engine, problem generation/checking,
                    learning engine (state, srs, plan, practice), report
src/build/          content pipeline: Markdown → validated JSON (run by `bun run content`)
src/app/            the React app: pages, content renderer, progress store (IndexedDB + sync)
src/widgets/        interactive figures; lib/ is the toolkit; one widget per file
server/             optional Bun server: SQLite event store + report endpoints
scripts/            dev, build, content CLI (check / graph / sample), report CLI
tests/              bun test: core, engine, widgets (render smoke test), labs, circuits
data/tminus.db      the learner's progress (created on first run; not in git)
```

Commands:

```bash
bun install
bun run dev        # http://localhost:5173 (hot reload) + API on :8787
bun run check      # validate all content
bun test           # all tests
bun run typecheck
bun run build      # static site → dist/
bun run start      # serve dist/ + API on :8787
bun run report     # learner progress
```
