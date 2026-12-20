# Sub-brief: one slice of the "vehicles, missions, history" consistency check

You are one of several readers splitting one report-only job on the T-Minus textbook at
`.` (161 lessons of rocket engineering in Markdown under `content/`,
glossary files `content/<part>/glossary*.yaml`, static drawings `content/<part>/figures/*.svg`, interactive figures
in `src/widgets/<part>/*.tsx` with helpers `src/widgets/<part>/_*.ts`).

First read, in full: `docs/proofread/briefs/4-consistency.md` (the brief for the whole job)
and `AUTHORING.md` section 9 "Notation and reference data" (about lines 656-733 of
`AUTHORING.md`). Section 9 is the course's own reference table and counts
as one of the "places" a fact is stated. It can itself be wrong: if every lesson and the real world agree and section 9
does not, report section 9 as the wrong place.

## Hard rules

- **You change no file in the repository.** Other people are editing the lessons right now. No `Edit`/`Write` inside
  `.`, no `sed -i`, no formatters.
- No browser tools, no servers (never `bun run dev` / `bun run start`), no installs, no git command that changes anything.
- Read-only helpers you may run: `grep`, `rg`, `sed -n`, `awk`, `cat`, and
  `cd . && bun scripts/content.ts sample <lesson-id> --problem <problem-id> --n 2`
  which prints concrete variants of a problem with answers and worked solutions.
- Web: `WebSearch` and `WebFetch` are deferred tools; load both in one call with ToolSearch query
  `select:WebSearch,WebFetch`. Prefer primary or standard sources (NASA, ESA, JAXA, the manufacturer's user's guide or
  press kit, FAA filings, peer-reviewed or textbook sources; Wikipedia only to find the primary source). **Never put
  anything about this project, its files or its owner in a query** — query the fact only ("Falcon 9 Block 5 liftoff mass").
- Today is 19 December 2026. Some lessons describe 2025-26 events (Starship flights, Falcon records); your training data
  may stop earlier, so search before you call a recent fact wrong, and say when you could not confirm.

## What to do

1. For every fact in your slice, search **all** of `content/` and `src/widgets/` with several spellings: with and without
   thousands separators (`549 t`, `549,000`, `549{,}000`, `549000`, `549 000`, `5.49e5`, `549\,\text{t}`), other units
   (t / kg / tonnes / lb; kN / MN / lbf; km/s / m/s; km / mi; s / min), symbols, and the vehicle's other names
   (e.g. "Falcon 9", "Falcon", "F9", "the booster", "first stage"). LaTeX thousands separators look like `2{,}000`.
   Also search the SVG drawings (`content/*/figures/*.svg`) and widget code (constants, labels, captions, comments a
   reader can see).
2. Collect every place that states a value: lesson prose, tables, `:::example` / `:::think` blocks, problems
   (```` ```problem ```` YAML: `params` ranges, `cases`, `derived`, `prompt`, `hints`, `solution`), glossary `short` and
   `long`, figure captions, widget constants and labels.
3. Compare. Two statements disagree when the values differ by more than their stated rounding and the context does not
   explain it (sea level against vacuum, one vehicle version or block against another, one mission against another,
   an explicitly rounded "about"). A problem's parameter range that excludes the value the course quotes elsewhere for
   the *same named vehicle* is a disagreement. A derived value (a thrust-to-weight, a mass ratio, a Δv) computed in one
   place from the course's inputs and stated with a different value elsewhere is a disagreement — show the arithmetic.
4. For each disagreement decide which value is right: AUTHORING §9 first; then a computation you can show; then a web
   search of a primary or standard source. Say how sure you are (high / medium / low).
5. Also note a symbol that means two things inside one lesson, or one quantity written with different symbols in
   different lessons, against AUTHORING §9 (only for quantities in your slice).

Search widely first and read closely second: a fact stated in twelve places is worth more of your time than one stated
in two. A fact stated in only one place is not your job (single-lesson proofreaders check those), but if you notice a
clearly wrong real-world value while comparing, list it briefly under "Single-place errors noticed".

## How to cite a place

Line numbers move while others edit, so cite each place as the file path plus a **short exact quote copied verbatim
from the file** (5-20 words, enough to find it with grep), optionally "(near line N)". For each wrong place give the
**exact replacement text** for that quote, in the file's own style (LaTeX `\,` and `{,}`, "≈" or "about", the same
units).

## Severity

Most serious first: a wrong number a learner computes with or is graded on (problem prompts, ranges, solutions, worked
examples); a contradiction between lessons a learner reads in sequence; a wrong date, flight number, vehicle or person;
a real-world value off by more than about 5%. Least serious: a passing mention off by a few percent.

## What to hand back

Create your output file (path given in your assignment) at the start and add to it as you go, so the work survives if
you are interrupted. Sections:

- **Disagreements**, most serious first. For each: the fact; every place it is stated (`file` + exact quote); which
  value is right, the evidence (with source URL or the arithmetic) and how sure you are; and for each wrong place the
  exact replacement text.
- **Notation** disagreements, the same way.
- **Checked and consistent**: one line per fact, with how many places you compared.
- **Single-place errors noticed** (optional, brief).
- **Could not settle**: what you would need.

When you finish, return the whole file's content as your final report (SubagentHandback), not a summary of it.
