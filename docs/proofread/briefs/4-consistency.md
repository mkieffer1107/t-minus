# Brief: do the lessons agree with each other?

T-Minus (`.`) is an interactive textbook of rocket engineering: 161 lessons in Markdown under `content/` (with glossary files `glossary*.yaml` beside them) and interactive figures under `src/widgets/`. Its one reader asked for every article to be reviewed so that it **reads correctly and has no mistakes**. Other people are proofreading each lesson on its own at this moment. Your job is the thing no single-lesson reader can see: the same fact stated in two places with two different values.

**You change nothing.** Every file is being edited by someone else right now. You read, compare, decide, and write a report. Because the files are changing under you, identify each place by its file and a short exact quote (line numbers move).

## Method

1. Read `AUTHORING.md` §9 (notation and reference data): it is the course's own reference table, and where a lesson disagrees with it one of the two is wrong.
2. For each item in your theme (below), search all of `content/` and `src/widgets/` (`grep -rn`, with several spellings: with and without thousands separators, in other units, as symbols) and collect every place that states a value for it, in lessons, problems (prompts, parameter ranges, solutions), glossary entries, tables, and figures.
3. Compare. Two statements disagree when the values differ by more than their stated rounding and the context does not explain it (sea level against vacuum, one engine version against another, one mission against another, an explicitly rounded "about"). A range in one place that excludes a value quoted in another is a disagreement.
4. For each disagreement decide which value is right: AUTHORING §9 first; then a computation you can show; then a web search of a primary or standard source (never put anything about this project or its owner in a query). Say how sure you are.
5. Also note a symbol that means two things inside one lesson, or one quantity written with different symbols in different lessons, against AUTHORING §9.

Search widely first and read closely second: a fact that appears in twelve places is worth more of your time than one that appears in two.

## What to hand back

Write your report to the path given in your assignment as you go:
- **Disagreements**, most serious first. For each: the fact; every place it is stated, as `file` + exact quote; which value is right and the evidence; and for each place that is wrong, the exact replacement text.
- **Notation** disagreements, the same way.
- **Checked and consistent**: one line per fact, with how many places you compared.
- **Could not settle**: what you would need.

Final message, at most twelve lines: how many facts compared, how many disagreements, the five most serious, and the path of your report. No browser tools, no servers, no git commands that change anything, no installs, no edits to any file in the repository.
