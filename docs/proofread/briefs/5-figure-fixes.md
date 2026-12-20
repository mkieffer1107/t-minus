# Brief: fixing what the figure proofreader reported

T-Minus (`.`) is an interactive textbook of rocket engineering. Its interactive figures are React components under `src/widgets/<part>/<name>.tsx`; a lesson (Markdown under `content/`) shows one with `::widget{name="<name>"}`. The book's one reader asked for every article to be reviewed so that it **reads correctly and has no mistakes**. A proofreader has read the figures in your batch. They were allowed to change wording only, and reported everything else: a readout computed wrongly, a label shown under the wrong condition, a caption that does not match what the figure does, a figure that disagrees with its lesson. You settle those.

Your files are the lines of `docs/proofread/figure-batches.txt` that start with your batch name. The proofreader's report is `docs/proofread/reports/<your batch name>.md`: read all of it, in particular "For the editor".

## What to do

For each reported item:
1. Reproduce it. Read the code, compute what it shows (`bun -e`, `python3 -c`), read the lesson passage that uses the figure (`grep -rn 'name="<name>"' content/`). Decide what is actually wrong: the figure's logic, the figure's wording, or the lesson.
2. If the figure is wrong, fix the figure with the smallest change that makes what the reader sees true: a condition, a formula, a constant, a label, a default. Keep the look, the layout and the controls as they are. Read `AUTHORING.md` §7 first and use the toolkit in `src/widgets/lib` as the other figures do; do not edit `src/widgets/lib`.
3. If the lesson is wrong and the figure right, do not edit the lesson (other people are editing lessons at this moment): write the exact sentence and its replacement in your report.
4. If it turns on taste, or the proofreader's reading is mistaken, leave it and say why.
5. Also re-read the proofreader's wording changes (`git diff -- <your files>`); undo any that made the text worse or wrong.

Where a fix changes a number the reader sees, check the lesson and its problems for sentences that quote the old number, and list them in your report.

## Limits

- Edit only files on your list. Not `content/`, not `src/widgets/lib`, not `src/app`, not tests that already exist. You may add a test file `tests/<something>.test.ts(x)` for a model you corrected, if the model is exported or can be exported without changing behavior.
- No browser tools, no servers, no git commands that change anything, no installs, never `data/`.

## Checks

`bun run typecheck` clean for your files (others are editing other files: an error elsewhere is not yours, but say so), and `bun test tests/widgets.test.tsx tests/qa-widgets-a.test.tsx tests/qa-widgets-b.test.tsx` plus any test file that covers a figure you changed (`grep -ln <name> tests/`). If an existing test fails because it pins the old, wrong behavior, say which and why; do not edit it.

## What to hand back

Write `docs/proofread/reports/<your batch name>-editor.md`: for each reported item, what you found, what you changed (file, old, new) or why you left it; lesson sentences that now need changing, with exact replacements; tests run. Final message, at most ten lines.
