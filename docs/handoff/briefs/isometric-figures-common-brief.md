# Isometric "look-around" figures for T-Minus: common brief

You are building one interactive isometric figure for T-Minus, an interactive textbook of rocket engineering at `the repository root` (Bun + Vite + React 19 + TypeScript; one figure per file under `src/widgets/<part>/<name>.tsx`, auto-registered, lazy-loaded; shared toolkit in `src/widgets/lib/`).

## Why

The owner reviewed the course and asked for figures with more life. They pointed to this very skill (github.com/wheresryan22/anatomy) as the way to do it. Their words: "we definitely need more visualizations… not just these interactive little chart things… more varied… I'm aiming at a magical experience that makes you want to keep reading". And earlier: "it'd be cool if there were maybe some 3D things where you could look around and stuff, or design things… not too involved"; "we could talk about parametric design in CAD a little bit, but we don't want a whole CAD thing". They pointed at the Colorfigures gallery (hand-inked isometric figures of real objects that you can open, turn and label) as the style they like, and said of the whole site that "the main thing it's lacking is soul, spirit, taste". The figure you build is meant to be one of the places the course has that.

## The method: the `anatomy` skill

Follow the skill at `~/.claude/skills/anatomy/`. Read `SKILL.md` in full first, then `references/craft.md` (before designing), `references/kit.md` (API), `references/react.md`, `references/motion.md`, `references/verify.md`. Study the closest examples: `examples/test-rig/` (the React layout and the quality bar for the drawing) and `examples/raptor-engine/` (round parts from the lathe, pipes, exploded assemblies, the audit). Follow its workflow: truth first, the object, a written parts list before any geometry, plan the world, build geometry once, painter's order, make it live, verify like a critic at 4× in both themes. Its craft rules apply in full.

Differences from the skill's defaults, because this figure lives inside an existing app:

- **The kit is already installed** at `src/widgets/lib/iso/` (`iso-kit.ts`, `lathe.mjs`, `tube.mjs`, `react/draw.tsx`, `react/live.tsx`; import everything from `"../lib/iso"`, which also exports the lathe as `G` and the tube helper as `TUBE`). Its stylesheet and a bridge to the course's themes (`src/widgets/lib/iso/theme.css`) are loaded globally. The bridge maps the kit's tones to the course's paper (light) and night (dark) themes, which are selected by `data-theme="paper" | "night"` on `<html>`, and inks the one `lit` part in the first series colour (vermilion). Several people are building isometric figures at the same time, so do not edit `theme.css` or the kit files: if your drawing needs a different tone, override the kit's `--anatomy-*` variables on your own figure's wrapper element (an inline `style` object), for both themes. If you need `audit.mjs` or another kit file that is not installed, import it from the skill folder in a build-time script, or copy it next to the others.
- **No kit card.** Do not use the kit's `Plate` or page builders. The drawing (`IsoFigure` and its children) goes inside the course's own figure frame, `Figure` from `src/widgets/lib` (`import { Figure, Button, Toggle, Segmented, Slider, Readout, C, … } from "../lib"`; look at `src/widgets/lib/controls.tsx` and at a few existing widgets to see the conventions). `Figure` gives the hairline frame, the `FIG` label and number, the serif title, the read-out row, the controls row and the caption. Wrap the drawing in an element with `className="iso"`. Read `DESIGN.md` (the design language: flat, ink on paper, hairlines, quiet controls, no gradients or glows) and `AUTHORING.md` §7 (how figures are written and what they must do).
- **SVG only.** No WebGL in this figure.
- **Text.** Captions and labels follow `AUTHORING.md` §3 (plain textbook voice, no em dashes, American spelling). Words stay out of the drawing, as the skill says; names appear in the course's own UI around it.
- **It must work everywhere the course does:** both themes, a phone (390 px wide: the drawing must still read; controls wrap), keyboard (every control reachable, the selected part announced), reduced motion (no motion, final poses only), and with the figure offscreen (no running loop).

## Working in this repository

- A dev server is already running at `http://localhost:5173` (do not start, stop or restart servers). Your figure alone is at `http://localhost:5173/?scratch#/widgets?only=<widget-name>` and `&theme=paper` / `&theme=night` forces a theme for that tab. Use the skill's `scripts/capture.mjs` / `scripts/drive.mjs` (headless Chrome) against those URLs for screenshots and 4× close-ups, and read every PNG you make. Keep at most one headless Chrome alive and make sure none is left running when you finish. Do not use any `mcp__Claude_Browser__*` tool: that pane belongs to the owner.
- Put screenshots and scratch files in `<scratch>/shots/<widget-name>/`, not in the repository.
- Geometry is computed once at module load (pure functions), moving groups are transformed through refs, and nothing re-renders per frame. Keep the widget's chunk reasonable: no new dependencies.
- Before you finish: `bun run typecheck` and `bun test` must pass (`tests/widgets.test.tsx` renders every figure once in a DOM without layout, so the figure must render there without throwing), and `bun run check` must report 0 errors if you touched anything under `content/`.
- Other people are editing lessons under `content/` and other figures under `src/widgets/` right now. Touch only the files named in your task, and **do not edit any lesson file**: instead, end your report with a placement note (the lesson id, the sentence or heading after which the figure should go, a one-sentence lead-in for the text, and any sentence of the lesson that the new figure makes wrong). No git commands.

## Report

Short: what the object is and what moves; the parts count; which interactions work; what you verified and where the screenshots are (list the three or four most telling PNG paths, including one 4× close-up per theme); anything unfinished or that you would do with more time.
