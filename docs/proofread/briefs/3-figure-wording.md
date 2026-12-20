# Brief: proofreading the wording inside the interactive figures

T-Minus (`.`) is an interactive textbook of rocket engineering: 161 lessons in Markdown under `content/`, with interactive figures (React components) under `src/widgets/<part>/<name>.tsx`. A lesson shows a figure with `::widget{name="<name>"}`. The book's one reader, a physics graduate with no engineering background, asked for every article to be reviewed so that it **reads correctly and has no mistakes**. Other people are proofreading the lessons at this moment. You proofread what the reader sees inside the figures.

Your files are the lines of `docs/proofread/figure-batches.txt` that start with your batch name. Files whose names start with `_` are helpers of the figures beside them: read them too, they often hold the text or the model.

## Before you start

Read `AUTHORING.md` §3 (voice), §7 (figures), §8 (labs) and §9 (notation and reference data).

## For each figure

1. Find where it is used: `grep -rn 'name="<name>"' content/`. Read the passage around each use (the paragraphs before and after, and any instructions that tell the reader what to do with the figure), so that you know what the lesson says the figure shows and does.
2. Read the whole file and every piece of text the reader can see or hear: titles, labels, axis names, units, readouts, button and slider names, legends, hints, notes, messages for each state, and `aria-label`s.
3. Look for:
   - spelling (American), grammar, a missing or doubled word, a sentence that does not parse;
   - a wrong unit or symbol, or one that differs from the lesson and AUTHORING §9 (for example `Isp` in one place and `I_sp` typeset in another is fine, but `kN` where the value is in N is not); a hyphen used as a minus sign in a displayed number;
   - a label, legend or readout that names the wrong thing, or two that are swapped;
   - a number, range or statement in the figure that contradicts the lesson, or the lesson naming a control, a label, a colour or a default the figure does not have;
   - a displayed quantity whose formula is wrong: for each readout, work out one value yourself at the default settings (`python3 -c` or `bun -e`) and compare with what the code computes;
   - the words "Hopper" (the vehicle is "the test rocket"), an em dash used as punctuation, exclamation marks, game-like or sales-like wording, a second person "you" where the rest of the figure says "we" or the reverse inside one figure.
4. Fix what is certainly wrong with the smallest change.

## What you may and may not change

- You may change only text the reader sees: string literals, template text and JSX text in your own files. Keep the meaning, the voice and the length.
- You may not change logic, numbers, constants, layout, styling, names of exports, props or files. If a formula, a constant or a behavior is wrong, do not fix it: report it with the evidence (what the code computes, what it should be, how you know).
- You may not edit lessons or glossaries (`content/`), `src/widgets/lib`, tests, or any file that is not on your list. If the lesson is the one that is wrong, report the sentence and the fix.
- No browser tools, no servers, no git commands that change anything, no installs, never `data/`.

## Checks

When you have finished editing: `bun run typecheck` (other people are editing other figure files at the same time: an error in a file that is not yours is not yours to fix, but say so), and `bun test tests/widgets.test.tsx tests/qa-widgets-a.test.tsx tests/qa-widgets-b.test.tsx`. If a test fails only because it quotes text you corrected, say which test and which text; do not edit the test.

## What to hand back

Write `docs/proofread/reports/<your batch name>.md` as you go: for each file, "read, nothing wrong" or the list of changes (old text, new text, why); then "For the editor": wrong formulas, constants or behaviors with evidence; disagreements between a figure and its lesson where the lesson should change; anything you were unsure of. Final message, at most ten lines: files read out of files assigned, number of text fixes, the three most serious findings, what needs a decision, and the path of your report.
