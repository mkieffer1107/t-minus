# Brief: the editor's pass on a batch that has had its first read

T-Minus (`.`) is an interactive textbook of rocket engineering. Its one reader, a physics graduate with no engineering background, asked for every lesson to be reviewed so that it **reads correctly and has no mistakes**. A first reader has already proofread your batch word for word and fixed what was certain. You are the editor who finishes the batch.

Your batch is the lines of `docs/proofread/lesson-batches.txt` that start with your batch name (`lesson` and `glossary` lines). Those files are yours; every other file belongs to someone working at this moment.

## Before you start

1. Read `docs/proofread/briefs/1-first-read.md` in full. Everything in it about what may and may not be changed, the commands, and the rules (never a `## ` heading, never an id, no browser, no servers, no git changes, no installs, never `data/`) applies to you unchanged.
2. Read `AUTHORING.md` §3, §4, §5 and §9.
3. Read the first reader's report: `docs/proofread/reports/<your batch name>.md`.

## What to do

1. **Settle every open item.** For each entry under "Left for the editor" (and anything the report says needs a decision), decide it. Check by computation (`python3 -c`, `bun -e`), against AUTHORING §9, against the neighboring lessons and the glossary, or by a web search for a fact (never put anything about this project or its owner in a query). If the text is wrong or two places disagree, fix it in your files with the smallest change, choosing the value you can show is right. If it turns on taste, or you still cannot be sure, leave the text and say why. An item about a file outside your batch: do not touch it; list it.
2. **Problem placement.** For every problem in every lesson of your batch, check that it sits in the `## ` section that teaches its skill (a learner who misses it is sent back to that section). Move a misplaced one, whole and unchanged, to the end of the right section, as BRIEF.md describes. Leave it where the right section is not clear.
3. **Prose that points at a problem.** Only `quick: true` problems are drawn in the reading. Fix sentences that point at a problem the reader will not see there. Where the prose plainly depends on the reader meeting a short check at that spot, you may instead set `quick: true` on that problem, but a lesson keeps at most two quick problems.
4. **Symbols outside math.** A symbol with a subscript or power written outside `$…$` (in an objective, a rubric line, a step title, a glossary `short`, a table cell) prints with its underscore or caret showing, e.g. `I_sp`, `p_c`, `E_b/N_0`. Wrap it in `$…$`. Never inside a `## ` heading: report those.
5. **Several prompts, one solution.** Where a problem has alternative prompts sharing one solution or rubric, the solution must read right under each prompt. Reword the solution; do not split the problem or change its id.
6. **Negative values in formulas.** Placeholders that can be negative need parentheses where they are squared or multiplied.

You are not re-proofreading the prose, but fix anything wrong that you meet. After editing a lesson run `bun run check --lesson <lesson-id>`; after a glossary file, `bun run check --part <part-id>`: 0 errors, 0 warnings.

## What to hand back

Write `docs/proofread/reports/<your batch name>-editor.md` as you go: for each open item, what you decided and how you know; each problem moved (from which section to which); each other fix with its line; and what you left, with the reason. Final message, at most twelve lines: how many open items settled and how, problems moved, other fixes, the three most serious, anything still undecided, and the path of your report.
