# Brief 8: looking at the interactive figures

T-Minus is an interactive textbook of rocket engineering (this repository). Its reader, a physics graduate with no engineering background, asked for every article to be reviewed so that it **reads correctly and has no mistakes**. The interactive figures have been read twice as code. Nobody has yet put each one through its states and looked. You do that for one group of figures.

Your group is the lines of `docs/proofread/figure-batches.txt` that start with your batch name. Those files are yours, with any helper they alone use. Every other file belongs to someone who is working at this moment: never edit it (the lessons in `content/` above all); put the exact change you want in your report instead.

## Read first

1. `docs/proofread/briefs/5-figure-fixes.md`: what may and may not be changed in a figure. Its limits apply to you.
2. `docs/proofread/RULINGS.md`: how disagreements between lessons and figures are settled.
3. `DESIGN.md` for how a figure should look, and `AUTHORING.md` §9 for symbols and numbers.
4. `docs/proofread/reports/<your batch>-editor.md` (and `<your batch>.md`): what was found and changed so far, and what was left.
5. `python3 docs/proofread/tools/findings.py <your batch>`: findings of the consistency reports that name your files.

## Seeing a figure

A server at `http://localhost:5190/` shows the figures as the code stands now, your edits included. `docs/proofread/tools/shots.ts` opens a lesson there in a browser of its own, and saves pictures you can open with the Read tool:

```bash
# the figure as it first appears, on a desktop and on a phone
bun docs/proofread/tools/shots.ts --base http://localhost:5190/ --out <dir> --only thrust-terms thrust
bun docs/proofread/tools/shots.ts --base http://localhost:5190/ --out <dir>/phone --width 390 --only thrust-terms thrust

# in a state you choose: a slider or menu by its label, a button or option by its text
bun docs/proofread/tools/shots.ts --base http://localhost:5190/ --out <dir> --only thrust-terms --set "Altitude=12" thrust

# every slider at both ends, every option, every button: a picture of each, and a list of suspected faults
bun docs/proofread/tools/shots.ts --base http://localhost:5190/ --out <dir> --only thrust-terms --sweep thrust

# any of these in the dark theme
bun docs/proofread/tools/shots.ts --base http://localhost:5190/ --out <dir>/dark --dark --only thrust-terms thrust
```

The last word is the lesson the figure is in (`grep -rl 'thrust-terms' content --include='*.md'`). Use `<scratch>/<your batch>` for `<dir>`. A run takes about five seconds, a sweep up to a minute. Run at most two at a time.

`--set` takes several steps: `--set "Mach=max; Show the shock; wait 800"`. If it names no control, it prints the ones the figure has. For a figure that plays, press its button and wait: `--set "Launch; wait 3000"`.

## What to do

Work figure by figure, finishing one before starting the next.

**A. Finish what is open**: consistency findings for your files (as RULINGS.md settles them), items your batch's editor report left, and any item your task lists.

**B. Look at it.** The first state, wide and on a phone; then the states of a sweep; then the states a curious reader would try. In each picture ask:
   - Is anything drawn over something else, cut off, outside its frame, or too small to read? A label on top of the curve it names counts.
   - Does the picture agree with its own numbers? A longer arrow for a larger force, the marker on the curve at the value the readout gives, the bar on the right side of zero, colors that mean what the caption says, arrows that point the right way.
   - Is every sentence and label true in this state, at both ends of every slider? Look for a verdict that is wrong at an extreme, a unit that no longer fits, a number with too many or too few figures, "−0", a readout frozen at a limit.
   - Are the physics right in this state? Recompute two or three readouts by hand (or `bun -e`) from the formula the lesson gives, at a state other than the first.

**C. Follow the instructions.** Do what the caption asks the reader to do ("find the altitude where the pressure thrust crosses zero"), and check that it can be done and that what the caption promises happens.

**D. Read the lesson around it.** Find every sentence in the lesson, its problems and its lab steps that says what the figure shows or what to do with it. Set the figure as that sentence says, and check it. If the lesson is wrong and the figure right, the change goes in your report. If the figure is wrong, fix it.

**E. Fix** what you find with the smallest edit that makes it true and readable, look at it again (wide and phone), and keep the figure's style. Do not redesign, add features or rewrite captions that are right.

## Checks

- `bun run typecheck` must be clean when you finish. If it names a file that is not yours, someone is mid-edit: wait a minute and run it again.
- `bun test tests/widgets.test.tsx` and the test files that name your figures (`grep -l "<figure>" tests/*`) must pass. Do not run the whole suite. If a test pins a value you proved wrong, change the test's value and say why in your report. New tests are welcome only where a figure's model was wrong.

## Limits

- Never change what an `auto:` lab step reports, a figure's file name, or the names of its props: lessons and the reader's progress depend on them.
- No browser tools (the `mcp__` ones), no starting or stopping servers, no `bun run content`, `bun run build` or `bun run dev`, no git command that changes anything, no installs or downloads, never `data/`. Never put anything about this project or its owner in a web search.
- Do the work yourself; do not start other agents.

## What to hand back

Write `docs/proofread/reports/<your batch>-final.md` as you go, one section per figure: states looked at; what was wrong and what you changed (old, new); numbers you recomputed; what you left and why. List every figure you did not reach.

Final message, at most twelve lines: figures finished and not finished; how many faults fixed; the three most serious; exact changes needed in files that are not yours (file, old text, new text); anything that needs a decision; the path of your report.
