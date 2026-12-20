# Sub-brief: do the lessons agree with each other? (one slice of "constants, planetary data, standard numbers, notation")

T-Minus (`.`) is an interactive textbook of rocket engineering: 161 lessons in Markdown under `content/<NN-part>/` (problems are fenced YAML blocks tagged `problem` inside the lessons; glossary entries are in `glossary*.yaml` beside them; static drawings are `content/*/figures/*.svg`) and interactive figures (React) under `src/widgets/<part>/*.tsx`. Its one reader, a physics graduate, asked for every article to be reviewed so that it reads correctly and has no mistakes. Other people are proofreading each lesson on its own at this moment. Your job is what no single-lesson reader can see: **the same fact stated in two places with two different values.** You are one of several people each taking one slice of the theme; your slice is in your assignment.

## Rules

- **You change nothing in the repository.** Every file is being edited by someone else right now. You read, compare, decide and write a report. Because the files are changing under you, identify each place by its **file and a short exact quote** (enough words to find it with grep; line numbers move, give them only as a hint).
- No browser tools, no servers (`bun run dev`/`start`), no `bun test`/`bun run build`, no git commands that change anything, no installs, never touch `data/`. Do not launch sub-agents: do the work yourself.
- Web search is allowed for a primary or standard source (NASA/JPL fact sheets, NIST/CODATA, US Standard Atmosphere 1976, manufacturer or MIL/ECSS/ITU/CCSDS documents). Never put anything about this project or its owner in a query.
- Temporary files go in `docs/proofread/reports/consistency-constants-parts/` only.

## Before you start

1. Read `AUTHORING.md` §9 "Notation and reference data" (about lines 656–733): it is the course's own reference table. Where a lesson disagrees with it, one of the two is wrong (usually the lesson; say so if you think §9 itself is wrong).
2. Read the built-in constants that problems and figures use silently: `src/core/expr.ts` (`CONSTANTS`: e.g. `R_earth` = 6.371e6 m *mean* radius, `Ru` = 8.314 J/(mol·K), `S_sun` = 1361 W/m², `g0` = 9.80665, `mu_earth`, `mu_mars`, `R_mars` = 3.3895e6, `AU`, `d_moon`) and `src/widgets/lib/math.ts` (`G0`, `MU_EARTH`, `R_EARTH` = 6.371e6, the standard-atmosphere model near line 107). A problem whose prompt or solution states one value while its `answer`/`derived` uses a built-in constant with another value is a disagreement; so is a figure readout computed with a constant that differs from what its lesson states.
3. Know the problem format (AUTHORING §5): `params` give ranges (`{range: [lo, hi], step: s}`), `cases` give rows of scenario data (`- {body: Mars, g: 3.71, R: 3390}`), `derived` computes, `prompt`/`prompts`/`hints`/`solution` are text with `{{placeholders}}`. `bun scripts/content.ts sample <lesson-id> --problem <problem-id> --n 2` (read-only) prints concrete variants with answers. Frontmatter `notes:` are author-facing and not shown to learners: report a wrong number there, but mark it "author note (not shown)" and rank it low.

A search helper that prints a short window around each match (lesson lines are whole paragraphs): `python3 -I docs/proofread/reports/consistency-constants-parts/tools/ctx.py 'REGEX' [-w 80] [-i] [--only md|yaml|svg|ts] [--count] [paths…]` (default paths: `content` and `src/widgets`). Plain `grep -rn` works too; pipe it through `cut -c1-300`.

## Method

1. For each fact in your slice, search all of `content/` and `src/widgets/` with several spellings: with and without thousands separators (`6,378`, `6378`, `6{,}378`, `6\,378`), in scientific notation (`3.986e14`, `3.986\times10^{14}`), in other units (km vs m, kPa vs Pa vs bar vs psi, K vs °C, minutes vs hours vs seconds, km/s vs m/s), and as the names and symbols the text would use. Collect **every** place that states a value: lesson prose, worked examples, tables, problems (prompts, `cases`, `params` ranges, `derived` constants, hints, solutions), glossary entries, figure SVG text, widget constants and readouts, lab code in lessons.
2. Compare. Two statements **disagree** when the values differ by more than their stated rounding and the context does not explain it (sea level against vacuum, mean against equatorial radius, sidereal against solar day, 15 °C against 20 °C, one mission or vehicle against another, an explicitly rounded "about"). A parameter range in one place that excludes a value quoted in another is a disagreement. A problem that says one value and computes with another is a disagreement. A number that is simply wrong physics, even if stated once, is worth reporting too when you meet it, but your main job is the comparison.
3. For each disagreement decide which value is right: AUTHORING §9 first; then a computation you can show (`python3 -c`); then a primary or standard source. Say how sure you are (high / medium / low).
4. Search widely first and read closely second: a fact stated in twelve places is worth more of your time than one stated in two.

## What to write

Write your findings to the file named in your assignment, **as you go** (append after each fact or two, so nothing is lost if you are cut off). Use exactly this shape:

```
# <slice name>

## Disagreements (most serious first)

### D1. <fact>: <one-line verdict>
Right value: <value> — <evidence: §9 / computation shown / source URL>; confidence: high|medium|low
Places:
- `content/…/file.md` (≈L123): "exact quote" — OK
- `content/…/other.md` (≈L45): "exact quote" — WRONG
- `src/widgets/…/x.tsx` (≈L67): "exact quote" — WRONG (readout)
Replacements:
- `content/…/other.md`: "exact old text" → "exact new text"
Notes: <anything the editor must know: knock-on changes to answers, tolerances, ranges; whether a problem's answer changes>

## Notation (only if your slice has any)
(same shape)

## Checked and consistent
- <fact> = <value(s) seen>: <N> places compared (<the files, briefly>)

## Could not settle
- <fact>: <what you would need>
```

Rank by how much a reader would be misled: a wrong value a learner will compute with, or a contradiction between two lessons a learner reads a day apart, ranks above an author note or a third significant figure. Do not invent findings: "consistent" is a good answer when it is true, and an invented disagreement costs more than a missed one. Quote exactly: the editor will search for your quotes.

## Final message

At most ten lines: how many facts compared, how many disagreements, the three most serious (one line each), and the path of your findings file. The detail belongs in the file.
