# Brief 7: the finishing pass on one batch of lessons

T-Minus is an interactive textbook of rocket engineering (this repository). Its reader, a physics graduate with no engineering background, asked for every article to be reviewed so that it **reads correctly and has no mistakes**. Two days ago every lesson had a first read, and most had an editor's read. You take one batch of lessons to the end.

Your batch is the lines of `docs/proofread/lesson-batches.txt` that start with your batch name (`lesson` and `glossary` lines), and the drawings those lessons show (`content/<part>/figures/<lesson-id>-*.svg`). Those files are yours. Every other file belongs to someone who is working at this moment: never edit it; put the exact change you want in your report instead.

## Read first

1. `docs/proofread/briefs/1-first-read.md`: what may and may not be changed. Its limits all apply to you.
2. `docs/proofread/RULINGS.md`: how each disagreement between lessons is settled, and the rules for printed arithmetic.
3. `AUTHORING.md` §3 (voice), §5 (problems and the `{{name:4}}` formats) and §9 (symbols and numbers).
4. `docs/proofread/reports/<your batch>-editor.md` (and `<your batch>.md` where you need it): what was done, and what was left.

## What to do

Work lesson by lesson, in course order, finishing one before starting the next, so that nothing is left half done if you are stopped.

**A. Settle the consistency findings that touch your files.** `python3 docs/proofread/tools/findings.py <your batch>` prints every finding that names one of your files. Apply them as RULINGS.md says. After changing a number, follow it: search the lesson, its problems, its glossary entries and its drawings for anything computed from the old one.

**B. Check the last pass's edits.** `git diff 32ef929 082a8fc -- <file>` shows what the readers changed two days ago; many people were working fast. Read each changed sentence in its place. Undo or repair any that is wrong, reads worse than what it replaced, repeats its neighbor, or no longer fits the sentence after it. Check that each problem that was moved now sits in the section that teaches the last thing it needs, and that no prose still points to it in its old place.

**C. Finish what the editor left.** Do every item under "left", "not done" or "undecided" in your batch's editor report that falls in your files. If your task says the editor's read of your batch is unfinished, do the rest of it as `briefs/2-editor-pass.md` describes.

**D. Make the printed arithmetic true.** For every problem in every lesson of your batch, and every worked example and calculation in the prose:
   - `bun docs/proofread/tools/arith.ts <lesson-id> [problem-id …]` tries the variants of each problem and lists printed steps that are false for the numbers printed in them (`off`), steps that hold only after a power of ten (`scaled`), and false inequalities. Add `--body` to scan the lesson's prose, `--approx` to test lines joined by ≈, `--verbose` to see the template of each line. It reads the files as they are now, so no build step is needed. The state of your lessons when this pass began is in `docs/proofread/arithmetic/leads/<lesson-id>.txt`.
   - The scanner cannot see everything (arithmetic spread over a sentence, some units) and it has false positives (a fraction inside a longer product). So also read two sampled variants of every problem as a learner would: `bun scripts/content.ts sample <lesson-id> --problem <problem-id> --n 2`. Is the question clear, does the solution answer it, does every line hold, do the units come out?
   - Fix the text as RULINGS.md "Printed arithmetic" says, with the smallest edit. You may add a display-only `derived` value under a new name. You may not change a problem's `id`, `answer`, `unit`, `level`, `quick` or tolerance, nor its `params`, `cases` or `require`, except where a ruling or a fact you have proved wrong requires it (say so in your report).

**E. As you read, fix anything else that is wrong**: a typo, a missing word, a sentence that does not say what it means, "round" for "around", an alt text that prints a raw subscript such as `ω_n` (write "omega n" or "the natural frequency"), a drawing or table that disagrees with the text. Do not restyle prose that is right.

## Checks

After each lesson: `bun run check --lesson <lesson-id>` must give 0 errors and 0 warnings. After a glossary file: `bun run check --part <part-id>` (the directory name without its number). If it complains about a file that is not yours, someone is mid-edit: wait a minute and run it again. For an SVG, run `python3 -c "import xml.dom.minidom,sys; xml.dom.minidom.parse(sys.argv[1])" <file>` after editing, and keep every label where it was unless the new text needs the room.

## Limits

- Never change a lesson id, a problem id, or the text of a `## ` heading: the reader's progress is stored against them.
- No browser tools, no servers, no `bun run content`, `bun run build` or `bun test`, no git command that changes anything, no installs or downloads, never `data/`. Web searches for facts are fine; never put anything about this project or its owner in a query.
- Do the work yourself; do not start other agents.

## What to hand back

Write `docs/proofread/reports/<your batch>-final.md` as you go, one section per lesson: consistency findings applied; edits of the last pass repaired; items finished; problems whose arithmetic you fixed (what was printed, what is printed now, how many variants were false before and after); anything else fixed; anything left, with the reason. List every lesson you did not finish.

Final message, at most twelve lines: lessons finished and not finished; how many findings applied, edits repaired and problems fixed; the three most serious things you corrected; changes needed in files that are not yours (exact file, old text, new text); anything that needs a decision; the path of your report.
