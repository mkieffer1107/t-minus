# Task C: a restrained polish of the course's plots

T-Minus is an interactive textbook of rocket engineering at `the repository root` (Bun + Vite + React + TypeScript). Its figures are React components under `src/widgets/<part>/`, built on a small toolkit in `src/widgets/lib/` (`Plot.tsx` for charts, `svg.tsx`, `controls.tsx`, `widgets.css`). Read `DESIGN.md` first (the design language: flat, ink on paper, hairlines, one accent, quiet) and `AUTHORING.md` §7 (the rules figures follow).

## Why

The owner sent three collections of advice on scientific figures and said they "should be used sparingly maybe as we don't want suuuuper scientific figures":

- https://github.com/qhy991/Scientific-Figure-Design
- https://github.com/zhoy0409-debug/polish-sci-figures
- https://github.com/ChenLiu-1996/figures4papers

They want the figures to have taste and variety without turning into journal plots. The course's look is an illustrated textbook, not a paper.

## The job

1. **Read the three sources** (their READMEs and the main skill or guide files; fetch the raw Markdown from GitHub). Write down, for yourself, the handful of principles in them that would make an on-screen textbook plot clearer or better looking. Ignore everything that is about matplotlib mechanics, journal column widths, export formats or dense multi-panel layouts.
2. **Audit the plot toolkit against those principles**, looking at `src/widgets/lib/Plot.tsx`, `widgets.css` and four or five representative figures that use it (for example `propulsion/rocket-equation`, `thermal/equilibrium-temperature`, `control/loop-bode-margins`, `orbits/porkchop-plot`, `comms/latency-by-route`). The things worth checking are the ordinary ones: tick density and tick label format (true minus signs, thousands separators, no "1e+3"), axis titles with units, line weights and their hierarchy (data over reference lines over grid), direct labels in place of legends where a legend can be avoided, series distinguishable without colour (dash pattern or marker as well as hue), sensible padding around the data, a consistent treatment of markers and annotations, and nothing decorative.
3. **Make the few changes that earn their place, in the toolkit**, so that every plot improves at once: `src/widgets/lib/Plot.tsx` and `src/widgets/lib/widgets.css` (and `svg.tsx` if needed). Keep the existing API working: every current figure must render as before or better, with no per-figure rework required. Do not restyle the figure frame, the controls or the read-outs, do not add dependencies, and do not change any figure's content. A change to an individual figure is in scope only where the audit finds a real defect in it (a clipped label, a legend covering data, an axis without a unit); keep such edits to a handful and list them.
4. **Stay inside the design language.** No gradients, shadows or glows; series colours come from `--w-1 … --w-6` and keep their hues in both themes; type is the UI sans for labels and the mono for numbers. If a principle from the sources conflicts with `DESIGN.md`, `DESIGN.md` wins.

## Checking

- A dev server is running at `http://localhost:5173` (do not start, stop or restart servers). The figure gallery shows figures without touching anyone's progress: `http://localhost:5173/?scratch#/widgets/<folder>?only=<name>&theme=paper` (or `&theme=night`). Take before-and-after screenshots of the representative figures in both themes and at 390 px wide, with headless Chrome (for instance the capture script at `~/.claude/skills/anatomy/scripts/capture.mjs`, or `--headless --screenshot`), and look at every image you make. Keep at most one headless Chrome alive and leave none running. Do not use any `mcp__Claude_Browser__*` tool: that pane belongs to the owner. Put screenshots in `<scratch>/figures/plots/`.
- `bun run typecheck` and `bun test` must pass (293 tests now).
- Other people are editing lessons under `content/` and building new figures under `src/widgets/preflight/` and `src/widgets/propulsion/nozzle-bench*`, and using `src/widgets/lib/iso/`. Do not touch those. No git commands.

## Report

Short: the principles you took from the sources (five to eight bullets) and the ones you deliberately left out; what you changed in the toolkit and why; any individual figures you fixed; the paths of the most telling before/after screenshots; anything you would still change.
