# Design language

T-Minus should feel like a well-made illustrated textbook that happens to be interactive: paper, ink, type and thin rules. It is not a dashboard, a game or a product page. When in doubt, take something away.

References for the feeling (not to be copied): the web edition of *Crafting Interpreters* (book layout, numbered sections, margin notes), *Making Software* (one ink colour on paper, pixel display type, labelled technical drawings) and *tiny mysteries* (monochrome, hairline boxes, small flat controls).

## Principles

1. **Flat.** No gradients, no glows, no drop shadows, no blur, no glassy panels. Depth comes from hairlines and whitespace. (One exception: a popover or modal may have a 1px border and the faint `--shadow-pop` so it separates from the page.)
2. **Ink on paper.** Text is near-black on warm off-white (or the reverse in the dark theme). One UI accent, `--accent` (ink blue), used for links, focus, the current item and progress. Semantic colours (`--good`, `--warn`, `--bad`) only where they carry meaning. Figures have their own colours (below).
3. **Type does the work.** Body and headings are the serif (`--font-body`). Controls and small UI use the sans (`--font-ui`). Numbers and code use the mono (`--font-mono`). The pixel face (`--font-pixel`) is the voice of the "apparatus": the wordmark, kickers, part and section numbers, figure labels, small tags. Pixel text is always uppercase, small (0.68–0.8rem), letter-spaced 0.04em, and never used for sentences.
4. **Plain names.** Home, Map, Review, Labs, Glossary, Progress, Settings. A part is "Part 4", a lesson "4.2". No mission metaphors, call signs, badges or scores presented as a game. Progress is stated plainly: lessons mastered, hours of material, days to the target date.
5. **Quiet controls.** A primary button is solid ink (`background: var(--text); color: var(--bg)`), square-ish (`--radius`), no shadow; hover changes opacity or shows an underline, never a glow or a lift. A secondary button is a 1px `--border-2` outline. Icons are used sparingly and never as decoration.
6. **Rules, not boxes.** Prefer a hairline above or beside a block to a filled card. Where a container is needed (a figure, a problem, a callout) it is a 1px `--border` rectangle on the page colour, radius `--radius`.
7. **Both themes are the same design.** Dark is not "space": it is the same page with the lights off, flat `--bg` with off-white text. With no saved choice the app follows the system setting.
8. **Motion is functional.** 120–180 ms opacity or colour transitions. Nothing pulses, shimmers or floats.

## Tokens (`src/app/styles/tokens.css`)

Colours: `--bg` page · `--bg-2` recessed (sidebar, code, wells) · `--surface` raised · `--surface-2`, `--surface-3` · `--border` hairline · `--border-2` stronger rule · `--text`, `--text-2`, `--text-3` · `--accent`, `--accent-soft`, `--accent-ink` (text on accent) · `--good`, `--warn`, `--bad` and their `-soft` · `--part` (a part's hue: only on the map and as a small marker).

Type: `--font-body`, `--font-ui`, `--font-mono`, `--font-pixel`; `--font-display` is the serif. Radii: `--radius-s` 2px, `--radius` 4px, `--radius-l` 6px. Measure: `--measure` 44rem.

Useful classes: `.kicker` (pixel label), `.rule` (hairline), `.num` (tabular mono number).

## Layout

- **Sidebar** (15rem, `--bg-2`, a hairline on its right): the wordmark in the pixel face, the search field, the plain text navigation, then the list of parts with a small "mastered/total" count each. The footer holds only the theme switch and Settings. ⌘B / Ctrl+B hides and shows it (remembered); ⌘K / Ctrl+K searches.
- **Home** is the picture and nothing else: the window filled edge to edge, with the name in it and a small group of plain buttons in a corner ("Begin" or "Continue" with the lesson it leads to, or the reviews that are due; and "Contents"). The sidebar opens over it from a menu button; the credit line sits small at an edge.
- **Contents** (`#/contents`) is the book's contents page: the one-line statement of progress and the target date, then every part with its lessons listed and marked.
- **The Home picture** is the one place for realism, dark in both themes: the Earth from low orbit, drawn as an engraved chart (sea ruled along the parallels, land bare inside one coast line, a graticule every 15°; nothing is fetched), which the reader can turn by dragging; one spacecraft drawn in ink, fixed in the foreground, a different one on each visit (`src/app/home/craft/`); and the name set flat in the pixel face along the Earth's limb. No text effects or scrims over it. The Earth's WebGL code is a lazy chunk in `src/app/home/earth/`; without WebGL the Earth is drawn plainly in SVG.
- **Lesson** is a chapter: a pixel kicker (`PART 4 · PROPULSION`), the lesson number large and light at the right of the title, the title and summary in the serif, then the body at `--measure`. Section headings carry their number (`4.2.1`) in the pixel face. Callouts, think prompts and examples are hairline blocks with a pixel label; nothing is tinted more than `--accent-soft`.
- **Practice** is a single quiet column: the problem, the answer line, a thin progress rule at the top.

## Figures

A figure is a hairline frame on the page colour. Its header is a pixel label (`FIG`) and a serif title; the stage may carry the faint dot grid (`--w-grid`); read-outs are mono; the caption is small sans. Controls follow the UI (ink sliders and toggles).

Inside a drawing, colours are the series colours `C.s1 … C.s6` (`--w-1 … --w-6`; `C.accent` is `--w-1`), which stay the same hues in both themes so that lesson text naming a colour stays true: 1 vermilion-orange, 2 blue, 3 green, 4 ochre, 5 violet, 6 rose. Use as few as the figure needs; line work in `C.fg`/`C.muted`.

Static illustrations (the inked drawings between paragraphs) are SVG files drawn with a small set of shared classes (`ink`, `thin`, `faint`, `tone1`, `c1`…, see AUTHORING.md §7): line drawings in the text color, pale tone fills, at most two series colors and each with a meaning, labels on the drawing. They are the book's main kind of picture; charts are for data.

Isometric "look-around" figures (hardware you can open, pull apart, turn and label) follow the Colorfigures idea and are drawn with the kit in `src/widgets/lib/iso/`: inked solids shaded in a few flat paper tones, one part inked in colour (the one selected), names in the course's own controls around the drawing and never inside it. They sit in the same hairline frame as every other figure. The soft contact shadow the kit puts under an object's base belongs to the drawing and is the only blur anywhere.
