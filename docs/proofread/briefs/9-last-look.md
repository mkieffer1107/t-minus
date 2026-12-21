# Brief 9: the last look at one batch of lessons

T-Minus is an interactive textbook of rocket engineering (this repository). Its reader, a physics graduate with no engineering background, asked for every article to be reviewed so that it **reads correctly and has no mistakes**. Your batch has been read three times as Markdown, by three people. You are the first to read it the way the reader will: as finished pages, from the first line to the last, with fresh eyes. You are also the last before it is published.

Your batch is the lines of `docs/proofread/lesson-batches.txt` that start with your batch name (`lesson` and `glossary` lines), and the drawings those lessons show (`content/<part>/figures/<lesson-id>-*.svg`). Those files are yours. Every other file belongs to someone else: never edit it; put the exact change you want in your report instead.

## Read first

1. `docs/proofread/briefs/1-first-read.md`: what may and may not be changed. Its limits all apply to you.
2. `docs/proofread/RULINGS.md`: decisions that hold for the whole course. Do not undo them.
3. `AUTHORING.md` §3 (voice) and §9 (symbols and numbers).

Do not read the earlier reports before you have read the lesson. If you then want to know why something is as it is, `docs/proofread/reports/<your batch>-final.md` says so.

## The pages

Pictures of every page of your lessons are in `<pages>/<lesson-id>/page-01.png`, `page-02.png` and so on, in order, with every answer, solution and derivation opened. Open them with the Read tool, one lesson at a time, all pages in order. The drawings and figures are there separately as `<n>-<name>.png`, larger. On a phone the page looks as in `<pages>-phone/<lesson-id>/`: go through those quickly, looking only for what is cut off, too small to read or badly wrapped.

The pictures come from a build that may be an hour old. Where a picture and the Markdown differ, the Markdown is right.

The practice problems are not on these pages. When you have finished a lesson's pages, read one variant of every problem as the reader meets it, and work it out before you look at its solution:

```bash
bun scripts/content.ts sample <lesson-id> --n 1
```

To see a page again after an edit you do not need a new picture: check the Markdown. For a drawing you changed, take a picture of it with a browser of your own (five seconds, no server involved):

```bash
bun docs/proofread/tools/svg-shot.ts content/<part>/figures/<name>.svg <scratch>/<name>.png
```

## What to do

Read each lesson from top to bottom as someone who knows physics and has read only the lessons before it. Work out every step yourself. Stop wherever you:

- **have to read a sentence twice**, meet a word or symbol that has not been explained, cannot see why one line follows from the last, or are told something twice;
- **do not believe something**: recompute it, or look it up. Numbers in the text, tables, drawings, captions, worked examples and answers must agree with each other and with the world;
- **see something wrong on the page**: a label on top of a line or another label, an arrow that points the wrong way, a curve or bar that contradicts its numbers, a formula that did not come out, a table that wraps badly, a list where a sentence was meant, an empty space where something should be, a caption under the wrong picture;
- **answer a question and get a different answer** than the solution, or cannot tell what is being asked;
- **notice a seam**: a sentence that refers to something that is no longer there or has not come yet ("as we saw above", "the next figure"), a word repeated by two edits, a tone that changes in mid-paragraph.

Then fix it with the smallest edit that does the job. Most pages should need nothing: do not restyle what is right, and do not add. If you are not sure that something is wrong, leave it and say so in your report.

Read the glossary entries of your batch too (`content/<part>/glossary*.yaml`): each must be true, make sense to someone who arrives from another lesson, and use the symbols the lesson uses.

## Checks

After each lesson you change: `bun run check --lesson <lesson-id>` must give 0 errors and 0 warnings, and for a problem you change, read `bun scripts/content.ts sample <lesson-id> --problem <problem-id> --n 3` and run `bun docs/proofread/tools/arith.ts <lesson-id> <problem-id>`. After a glossary: `bun run check --part <part-id>`. If a check complains about a file that is not yours, wait a minute and run it again.

## Limits

- Never change a lesson id, a problem id, or the text of a `## ` heading.
- Never change a problem's answer, unit, level or tolerance, unless you have proved it wrong (say so in your report).
- No browser tools (the `mcp__` ones), no servers, no `bun run content`, `bun run build` or `bun test`, no git command that changes anything, no installs or downloads, never `data/`. Web searches for facts are fine; never put anything about this project or its owner in a query.
- Do the work yourself; do not start other agents.

## What to hand back

Write `docs/proofread/reports/<your batch>-last-look.md` as you go, one section per lesson: what you changed (old, new, why) and what you left. "Read to the end, nothing to change" is a good section.

Final message, at most ten lines: lessons read and not read; how many things you fixed; the three most serious; changes needed in files that are not yours (exact file, old text, new text); anything that needs a decision; the path of your report.
