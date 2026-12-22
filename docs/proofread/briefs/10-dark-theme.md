# Brief 10: the figures in the dark theme

T-Minus is an interactive textbook of rocket engineering (this repository). Its reader can switch the whole site to a dark theme (the moon at the top of the page). Every drawing and interactive figure has been checked in the light theme; hardly any has been looked at in the dark one. You do that for one group.

Read `docs/proofread/briefs/8-figures-by-eye.md` first: how to take pictures, what may be changed, the checks, the limits. All of it applies to you. Add `--dark` to every `shots.ts` command. `DESIGN.md` says how the dark theme should look.

## Your group

1. The interactive figures: the lines of `docs/proofread/figure-batches.txt` that start with your batch name(s).
2. The drawings: every `content/<part>/figures/*.svg` of the parts your task names. `bun docs/proofread/tools/shots.ts --base http://localhost:5190/ --out <dir> --dark --jobs 2 <lesson-id …>` photographs every drawing and figure of a lesson at once.

## What to look for

Look at each figure's first state and at the states where it draws something different (each option of a menu, each end of a slider that changes the picture), and at each drawing once. In each picture ask:

- Can everything be read? Dark text or lines on the dark page, a label in a color that sinks into its background, a hairline that disappears.
- Is light still lighter than dark? A shadow, a night side, soot, black paint or the inside of a tank drawn with a color that turned *light* with the theme says the opposite of what it means. The Sun, a flame and a sunlit face must be brighter than what is around them.
- Is there a white box, a white halo around letters, or a patch of the light page's color where the dark page should show through?
- Do two colors that must be told apart (two curves, hot and cold, before and after) still differ? Does the color still agree with the words ("the orange edge", "the gray band")?

Fix what is wrong with the smallest edit, using the theme's own color variables, and look at it again **in both themes**. If a fix would change how the light theme looks, find another. Leave what is only a matter of taste.

## What to hand back

Write `docs/proofread/reports/dark-<your group>.md`: one line for each figure and drawing looked at and right, one short paragraph for each fault (what was wrong, old, new). List what you did not reach.

Final message, at most ten lines: how many figures and drawings you looked at; how many faults you fixed; the three most serious; exact changes needed in files that are not yours; the path of your report.
