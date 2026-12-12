# Drawing a craft for Home

Each spacecraft on Home is one static SVG, `src/app/home/craft/<id>.svg`, written by a script here: `scripts/craft/<id>.ts` builds a model in metres out of simple solids and `ink.ts` inks it. `iss.ts` is the worked example (`bun scripts/craft/iss.ts` writes the station; `--out x.svg` writes a trial somewhere else). Read it beside this page.

`ink.ts` is shared by every craft. Add to it if you must; do not change what an existing export does.

## What the page expects

- A `viewBox`, no `width` or `height`, a transparent background, no text.
- Only these classes, and no inline colours: lines `ink`, `thin`, `faint`; fills `paper`, `tone1`, `tone2`, `solid`. No accent: `c1` and `f1` are not used (the owner asked for no highlights).
- Every part is a closed, filled shape, so the craft hides the Earth behind it.
- No ids unless you need them, and then prefixed with the craft's id (`iss-…`); the same for any class or keyframe of your own.
- The page colours the classes in one of two treatments: **paper** (pale fills, dark lines) and **engraving** (dark, nearly opaque fills, light lines). So never rely on a line being dark or a fill being light, only on the difference between them. The page draws the three line weights in screen pixels whatever the drawing's size (ink 1.5, thin 0.9, faint 0.7).

## The view

`camera(45, 35.264, scale)`: orthographic and isometric. Azimuth 45° and elevation 35.264° make the three model axes equal on the page: verticals stay vertical and the two horizontal axes run at 30° to the horizontal, the same convention as the book's isometric figures. Every craft uses this camera, so the cast reads as one hand. To show a craft's best side, turn the model, not the camera.

In the model, z is up. The viewer stands at −x, +y, +z. On the page +x runs up and to the left, +y down and to the left, +z straight up; so a long axis laid along x runs from upper left to lower right, and whatever sits at +y is nearest the reader. Along any line of sight, nearer means smaller x, larger y, larger z. The station has x to starboard, y forward and z to the zenith: its truss crosses the page from upper left to lower right and the Dragon, at the forward end, is nearest.

Pick `scale` (drawing units per metre) so the drawing is about 1000 units wide: the station, 109 m across, uses 8. Home shows a drawing roughly 900 px wide on a laptop and 390 px on a phone, so 1 unit is between 0.4 and 0.9 px.

## The light

One light, fixed in screen terms: from the upper left and a little toward the reader (`[-0.52, 0.62, 0.58]` as right, up, toward the viewer; it is the default of `camera`). Do not move it.

## Tones

Tone is decided by how a surface faces that light, never by hand.

| Surface | Tone |
|---|---|
| Flat face toward the light (tops, in this view) | `paper` |
| Flat face turned aside (faces toward +y, lower left) | `tone1` |
| Flat face turned away (faces toward −x, lower right) | `tone2` |
| Turned body (cylinder, cone, ball) | `paper`, with a `tone1` band and a narrow `tone2` band along the edge away from the light |
| The end face of a turned body | by its own facing, as a flat face |
| An opening, a window, the inside of something hollow | `solid` |

A tone can also name a material where a craft needs it, and then it is stated once and kept. Across the cast: **solar cells are `tone2`** (the station's blankets, the arrays of its visiting craft, the cell-covered half of the Dragon's trunk), so a solar array is the darkest thing on a craft and holds its shape against white cloud. On the station the newer roll-out arrays standing in front of the old wings are `tone1`, to part them from the wings behind, and the radiator panels alternate `paper` and `tone1` so the accordion reads. Use this sparingly: three fills is all there is.

## Line weights

| Class | Used for |
|---|---|
| `ink` | the outline of each part: every module, tank, wing, truss piece |
| `thin` | edges and creases inside a part (where a cone meets a cylinder, the folds of a box), and the whole outline of a small part: anything under about 2 m (boxes of equipment, booms, arms, fins, small panels) |
| `faint` | what is drawn on a surface: seams, fold lines, lattice, panel lines |

The primitives default to this (`outline: "ink"`, `crease: "thin"`, seams and decoration `faint`); small parts pass `{ outline: "thin", crease: "faint" }`. Lines on a surface run edge to edge; nothing stops in mid-air.

Keep repeated lines at least 12 units apart (the station's fold lines are 21 apart). On a phone the lines keep their pixel weight while the drawing shrinks, and anything closer closes up into a grey patch.

## What to leave out

A craft is a few dozen parts, each of which a reader could name. Leave out handrails, cables, bolts, most antennas, lettering. If a part would show only as a sliver behind something else, leave it out too (`scene.sliver = 0.03` does this for you and says so when the script runs).

## Overlap

You never set a paint order by hand. Every primitive hands back, with its drawing, a convex solid in model space; `Scene` looks along the lines of sight where two items overlap on the page, finds which is nearer, and sorts the items so the nearer is painted later. This only works if the pieces are honest:

- **Convex pieces.** A `lathe` profile must be convex (it warns if not), and `poly` bodies are convex. Build a waisted or stepped body from several pieces in one item: the station's Zvezda is a ball, a narrow cylinder, a wide cylinder and a neck.
- **One item for one rigid thing.** `scene.add(name, [parts…])` paints its parts in the order given and sorts the group as a whole. Use it for things whose pieces touch end to end (a capsule and its trunk, an arm's booms and joints): put the piece nearest the viewer last, or sort with a small helper as `backToFront` does in `iss.ts`.
- **Separate items for things that pass in front of and behind others.** Each truss segment, each wing, each module is its own item.
- **Flat things** are `panel`s with a real (small) thickness in the depth test. A group of thin parts can carry one `unseen` slab that stands in for the group in the test (the station's radiators do this); a decoration that rides on another part is `ghost` (drawn, but not tested).
- **Overrides.** Where two items touch and the test cannot decide, say so: `scene.add("dish", …, { after: ["dish-mast"] })`. `before` is the other way.
- The script prints a note for every pair that is in front of each other in different places (`interlocked`) and for every loop it had to break. Treat each as a modelling fault: split a piece, or move it so the contact is a clean face. The station prints none.

## The file

- Build the scene twice, as the end of `iss.ts` does: once to measure (`scene.extent()`), then with `cam.shift` set so the drawing starts at 0 0 with a pad of 6 units; `scene.svg(width, height)` returns the text.
- Coordinates are rounded to 0.1 unit. Circles and their arcs are written as arc commands, not polylines. Neighbouring strokes of one class in an item are joined into one path.
- Aim for under 150 KB. The station is 95 items, about 790 paths, 126 KB. Detail costs bytes mostly in repeated lines, so the rule about spacing above keeps the file small as well.
- `--names` (see `iss.ts`) wraps each item in a group that carries its name, for finding out which item is which while you work. Do not ship that.
- **Hidden lines: turn on `scene.cut = true`.** Without it the file is a painter's stack (a nearer part's fill covers the lines behind it), and in the engraving treatment, whose fills are a little transparent, every covered line shows through as a faint ghost. With it the covered part of each line is taken out of the file. It costs about a tenth more bytes (cut arcs are written as short straight runs). The station uses it; compared pixel by pixel with the uncut drawing in the paper treatment, nothing changes but slivers along edges.
- **The edge against the background: turn on `scene.contour = true`.** Small parts are outlined in `thin`, which is right where they lie on the craft and too weak where they meet bright cloud. With `contour`, the outline of every part that has no `ink` outline of its own is also laid down in `ink` underneath everything, so it shows only where that part borders the background. The station uses it.

## Motion

A drawing may carry one calm, looping motion that the real craft performs, and it must cost almost nothing: CSS in the SVG's own `<style>`, animating `transform` or `opacity` of a whole group, with classes and keyframes prefixed by the craft's id, all inside `@media (prefers-reduced-motion: no-preference)`, so the still drawing is complete without it. No script, no SMIL, no filters, no animated path data.

- Give the moving items a group: `scene.add("dragon", parts, { group: "iss-dragon" })`. Items that share a group are painted together, on top of the rest, in one `<g class="iss-dragon">`. Nothing under a group is cut away or left out because the group hides it, since the group may move off.
- Because a group is painted on top, it must be something that nothing else ever passes in front of, at rest or anywhere along its path.
- Under a parallel projection a part moving in a straight line is an exact `translate()` on the page: take the two ends from `project(cam, …)`, as the end of `iss.ts` does. A flat panel turning about an axis is an exact `matrix()`. A solid body that turns shows new faces and cannot be done this way.
- Slow and eased: a loop of 20 to 60 seconds, with long rests. The station's Dragon backs 12 m off its port, waits, and docks again, in 44 s.
- To look at a moment of the motion, freeze it from the page that shows the drawing: `.iss-dragon { animation-play-state: paused; animation-delay: -20s }`.

## The kit, by example

```ts
import { ball, block, box, camera, frame, lathe, marks, panel, prism, rungs, Scene, tube, type V3 } from "./ink";

const cam = camera(45, 35.264, 8);
const scene = new Scene(cam);
scene.sliver = 0.03;
scene.cut = true;
scene.contour = true;
```

| Function | Makes | On the station |
|---|---|---|
| `frame(o, a, up?)` | an axis through `o` along `a`; angle 0 points as nearly along `up` (default +z) as it can, so patches and ribs can be placed by angle | every module |
| `lathe(cam, F, profile, options)` | a turned body from `[s, r]` pairs along the axis. Options: `rings` (seams at `s`), `ribs` (lines along the surface at an angle), `patches` (an area of another tone between two rings and two angles: solar cells, windows), `smooth` (profile corners that are a curve, so no crease is drawn), `cap` (the end face that shows: its `tone`, `rings` on it, a `bore` into it), `base`, `shade`, `outline`, `crease` | modules, docking adapters, the Dragon and the hollow end of its trunk |
| `tube(cam, a, b, r, options)` | a round bar between two points | arm booms, masts |
| `ball(cam, c, r, options)` | a ball, shaded as a clean crescent | joints, Zvezda's node |
| `block(cam, lo, hi, options)` | a box along the model's axes, from two corners. `decor` draws lines on a face: `{ n, lines }` shows only when the face with normal `n` is in view | equipment boxes, Kibo's platform |
| `box(cam, c, axes, half, options)` | a box on any three axes | parts that turn with the solar wings |
| `prism(cam, F, shape, s0, s1, options)` | any convex polygon carried along an axis | the six-sided truss |
| `poly(cam, verts, faces, options)` | any convex body with flat faces | (what the three above are made of) |
| `panel(cam, corners, options)` | a flat convex plate seen from either side: `front` and `back` tones, `decor` for lines and filled areas on it, `thick` for the depth test | solar wings, radiator panels, fins |
| `rungs(quad, count)` | evenly spaced lines across a four-cornered plate, for `decor` | fold lines, cell grids |
| `marks(cam, decor)` | loose lines with no body, painted in the item's order | the outline round a radiator's panels |
| `scene.add(name, parts, { after, before, group })` | puts an item in the scene | |
| `scene.sliver`, `scene.cut`, `scene.contour` | leave out slivers; take out hidden lines; ink the outer edge (see "The file") | all three |

`panel` wants its corners wound so the front is the side you mean; `facing(corners, n)` in `iss.ts` does that. All options and their defaults are documented where they are declared in `ink.ts`.

## Looking at it

The drawing is only done when you have looked at it large and small, in both treatments: on the page at `http://localhost:5173/?scratch&craft=<id>&treatment=paper#/` and `…&treatment=engraving#/` (1440 by 900 and 390 by 844), and close up (4×) over both dark sky and bright cloud. Look for: parts painted in the wrong order, lines that stop short, grey patches where lines crowd, a silhouette that is lost against white cloud in the paper treatment, and anything a person who knows the craft would call wrong.
