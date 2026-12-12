# Handoff: the ink drawing of the International Space Station for Home

Written when the owner paused all work. A fresh illustrator can continue from this note alone. The common brief for the whole cast is `docs/home/CRAFT-BRIEF.md`; the conventions for drawing any craft with the kit are `scripts/craft/README.md`. Read both first.

## State in one paragraph

**Finished and live.** `src/app/home/craft/iss.svg` is a complete drawing: the station with a Crew Dragon docked, no accent color, and one finished motion (the Dragon backs off its port and docks again). `bun scripts/craft/iss.ts` regenerates that file byte for byte (checked with `cmp` at the pause). `bun run typecheck` passes. Nothing is half-applied. What remains is the owner's review of the revision and a few optional refinements listed under "Next steps".

## What was asked

1. **The first brief:** draw the ISS as it is today with a Crew Dragon docked at the forward end of Harmony, as a static ink SVG for the Home page: believable to someone who knows the station (truss, four pairs of solar wings with two blankets either side of a mast, accordion radiators, the module cluster, Zarya and Zvezda with a docked Progress, the robotic arm, the Dragon with its nose cone open, trunk half covered in cells, fins); a three-quarter or isometric view for a wide frame; the book's inked look (few line weights, flat tones, no gradients); only the classes `ink thin faint paper tone1 tone2 solid` (and at first `c1`/`f1`); every part a closed filled shape; under 300 KB; must work in both page treatments (paper and engraving) over black space and over white cloud.
2. **The owner's notes after seeing it** (their words): "the ISS looks pretty cool. It's not perfect… it's pretty close. Also, I think the Dragon capsule is highlighted orange. We don't want that. We don't need any highlights like that on it. It'd be cool though if we could have some animation, like maybe having something spinning… some GIF-like motion where it makes sense too… There are some things that look a little off." And: "make sure it's written very efficiently, as efficient as possible, so it runs very well."
3. **The coordinator's reading of that:** write the conventions README first (other illustrators use `ink.ts`, so treat it as shared: add, do not alter); remove the accent everywhere; tidy what looks off (the darker rectangle on each wing read as a patch stuck on; the paper-toned station lost its edge over bright cloud; re-check the module cluster and the Dragon); add one calm looping motion the real station performs, as CSS in the SVG's own `<style>`, `transform`/`opacity` on whole groups only, names prefixed `iss-`, inside `@media (prefers-reduced-motion: no-preference)`, 20 to 60 s, eased.

All of 2 and 3 is done (see "What changed in the revision").

## Files

| File | State |
|---|---|
| `src/app/home/craft/iss.svg` | Generated, live. 125,657 bytes (about 32 KB gzipped), 791 paths, viewBox `0 0 1031.8 700.3`. Classes used: `ink thin faint paper tone1 tone2 solid` and one group class `iss-dragon`. No ids, no inline colors, no text, no `c1`/`f1`. Do not edit by hand: change the model and regenerate. |
| `scripts/craft/iss.ts` | The station's model (metres) and generator. Finished. Its header says what is modelled, what is left out and why. |
| `scripts/craft/ink.ts` | The inking kit, **shared with the other craft**. Projection, flat-tone shading, automatic overlap order, hidden-line removal, optional outer contour, moving groups. Add to it; do not change what an export does. |
| `scripts/craft/README.md` | The conventions for the whole cast (view, light, tones, line weights, overlap, the file, motion, the kit by example). Finished and current. |
| `docs/handoff/craft-iss/` | The tools used to look at the drawing (below) and three small screenshots of the final state. |

Nothing else in the repository was touched. (One read-only `git status` was run by mistake against the "no git" rule; nothing was changed by it.)

## How to run and look

```bash
bun scripts/craft/iss.ts                      # writes src/app/home/craft/iss.svg and prints notes
bun scripts/craft/iss.ts --out /tmp/x.svg     # a trial somewhere else (every flag is listed at the top of iss.ts)
bun scripts/craft/iss.ts --out /tmp/x.svg --pose 1   # the Dragon drawn where the motion takes it
bun scripts/craft/iss.ts --out /tmp/x.svg --names    # each item wrapped in <g data-item="…">, to find parts
bun scripts/typecheck-scope.ts scripts/craft  # type-check only this folder (bun run typecheck for all)
```

The script prints one line per part it left out because it is hidden or only a sliver shows, and would print `interlocked:` or `loop broken` if two parts could not be ordered. It prints none of those two now; treat any as a modelling fault.

In place, with the dev server running (never start or stop it):

```bash
C=~/.claude/skills/anatomy/scripts/capture.mjs
U='http://localhost:5173/?scratch&craft=iss&treatment=paper#/'      # or treatment=engraving
node $C "$U" --width 1440 --height 900 --scale 1 --wait 8000 --reduced --select body --out still.png   # the still (reduced motion)
node $C "$U" --width 1440 --height 900 --scale 1 --wait 21000 --select body --out away.png             # the Dragon standing off
node $C "$U" --width 390 --height 844 --scale 2 --wait 8000 --reduced --select body --out phone.png
node $C "$U" --width 1440 --height 900 --wait 8000 --reduced --select body --zoom 700,470,400,290 --zoom-scale 3 --out close.png
```

Out of place, with the tools in `docs/handoff/craft-iss/` (they read the page's own `.home-craft` rules from `src/app/styles/home.css`, so they always show the page's real colors and line weights):

```bash
bun docs/handoff/craft-iss/harness.ts x.svg x.html 893      # both treatments over black, a cloud field and a limb; cells #paper-earth, #engraving-black, …
TREATMENT=engraving BG='#dfe5ec' bun docs/handoff/craft-iss/one.ts x.svg x.html 1100   # one treatment on one flat ground (#one)
CSS='.iss-dragon{animation-play-state:paused !important;animation-delay:-20s !important}' bun docs/handoff/craft-iss/one.ts x.svg x.html 1100   # freeze a moment of the motion
bun docs/handoff/craft-iss/sheet.ts sheet.html 640 a.svg b.svg c.svg   # variants side by side
bun docs/handoff/craft-iss/pngdiff.ts a.png b.png diff.png 60          # count and show pixels that differ between two captures
node $C "file://$PWD/x.html" --width 1200 --height 900 --wait 600 --select '#paper-earth' --zoom 300,300,330,230 --zoom-scale 5 --out close.png
```

Screenshots kept: `still-paper.png`, `still-engraving.png`, `motion-away-closeup.png` in that folder.

## What was decided, and why

**Generated, not hand-drawn.** A model in metres, projected and inked by a small kit written for this job (the existing isometric kit in `src/widgets/lib/iso/` builds floor-standing prisms with a soft shadow and its own classes; this drawing needs turned bodies on any axis, thin panels seen from both sides and only the book's figure classes). The gain: true proportions, overlap worked out by the machine, and five more craft in the same hand.

**View.** Orthographic isometric, azimuth 45°, elevation 35.264°, seen from forward, port and above. Model axes: x to starboard along the truss, y forward (direction of flight), z to the zenith. So the truss runs from upper left to lower right, the Dragon is nearest the reader, and the frame is about 3:2 (1032 × 700 units at 8 units per metre). Chosen from twelve trial views: lower elevations hid the modules behind the forward wings; other azimuths foreshortened the truss or pushed the Dragon behind Kibo.

**Pose.** The rotary joints are turned 12° (`--alpha -12`), so the forward wings dip and the aft wings rise: it opens the view of the modules and reads as arrays following the Sun. The big radiators are lifted 8° (`--rho 8`).

**Light and tones.** One light from the upper left. Flat faces: `paper` toward the light, `tone1` aside, `tone2` away. Turned bodies: paper with a `tone1` band and a narrow `tone2` band. Materials: solar cells `tone2`, the newer roll-out arrays `tone1`, radiator panels alternating `paper`/`tone1`, openings and windows `solid`.

**Lines.** `ink` for each part's outline, `thin` for creases and for the whole of a small part (under about 2 m), `faint` for what is drawn on a surface. The page draws them 1.5, 0.9 and 0.7 screen px at any size.

**Proportions and layout (references, read in November 2026).**

- Truss segments and overall length (about 109 m), solar wings 34–35 × 12 m: https://en.wikipedia.org/wiki/Integrated_Truss_Structure and https://en.wikipedia.org/wiki/Electrical_system_of_the_International_Space_Station (each wing is two blankets either side of a mast; a roll-out array now stands in front of all eight, the last pair installed 29 October and 5 November 2026).
- Roll-out arrays: half the width of a wing, canted 10°, 18.3 × 6 m: https://en.wikipedia.org/wiki/Roll_Out_Solar_Array and NASA's "60 feet by 20 feet" as quoted in news reports of the installations.
- Module sizes (Destiny 8.5 × 4.3 m, Harmony 7.2 × 4.4, Unity 5.5 × 4.3, Columbus 7 × 4.5, Kibo 11.2 × 4.4 with its 4.2 m logistics module on the zenith and the outside platform on the port end, Tranquility 6.7 × 4.5, Leonardo 6.6 × 4.6, Zarya 12.6 × 4.1, Zvezda 13.1 × 4.2, Poisk 4 × 2.6): https://en.wikipedia.org/wiki/Assembly_of_the_International_Space_Station and https://en.wikipedia.org/wiki/Kibo_(ISS_module).
- Ports and what was docked in November 2026 (Crew-13 at Harmony forward, Progress MS-34 at Zvezda aft, Progress MS-35 at Poisk zenith, Soyuz MS-29 at Prichal nadir, a Cargo Dragon at Harmony nadir due to leave that month): https://en.wikipedia.org/wiki/International_Space_Station.
- Crew Dragon (4 m across, 8.1 m with trunk, nose cone pivots open, trunk with solar cells, a radiator and fins): https://en.wikipedia.org/wiki/SpaceX_Dragon_2.
- Canadarm2, 17.6 m: the Canadian Space Agency's data sheet, https://asc-csa.gc.ca/eng/iss/canadarm2/data-sheet.asp.
- **Not confirmed from a page:** the big radiators (three per side, eight panels each, about 23 × 3.4 m) come from memory and from the earlier 3D model's notes in `src/app/home/earth/unused-3d/station.ts`. NASA's overview (https://www.nasa.gov/wp-content/uploads/2021/02/473486main_iss_atcs_overview.pdf) has the numbers if they need checking. Where the radial ports sit along Harmony and Tranquility (toward the forward and outer ends) is also from memory of photographs.

**Left out on purpose.** Handrails, cables, antennas except the one dish on Z1, most of the spares on the truss, the four small radiators of the solar array modules (`--pvr 1` draws them; from this side they are scraps behind the forward wings), a box on the forward side of Columbus (it read as a stray cube), and everything this view hides: Quest, the Cupola, Bishop and BEAM under the truss; Rassvet, Nauka, Prichal and the Soyuz under the Russian segment (`--nadir 1` models them; only a lump and two slivers would show). The Cargo Dragon at Harmony's nadir port is not modelled.

## What changed in the revision (all done)

1. **No accent.** The Dragon is drawn in the same ink as everything else; `c1`/`f1` appear nowhere. It is picked out by drawing alone: the only `solid` shapes (heat-shield rim, windows, the dark of its open trunk) and its place nearest the reader.
2. **Roll-out arrays redrawn.** They were a darker rectangle with a heavy grid and read as a patch on the wing. Now each is a small array in its own right: a canister bar at the root, a paper frame, a blanket with fold lines, a tip bar, standing off the old wing and canted 10°, in a lighter tone than the wing behind (cells `tone2`, roll-out `tone1`). Four tone schemes were compared; this one reads best over cloud and stays calm.
3. **The edge over bright cloud.** Solar blankets went from `tone1` to `tone2`, so the wings hold their shape on white. `scene.contour` (new in the kit) lays an `ink` outline under every part that is otherwise outlined in `thin`, so small parts (arm, dish, fins, the visiting craft's wings, wing tip bars) meet the background with a full-weight line and keep their thin line where they lie on the craft.
4. **Hidden lines removed.** `scene.cut` (new) takes covered lines out of the file. Before, in the engraving treatment (fills 94% opaque), lines of parts behind showed through as ghosts. Compared pixel by pixel with the uncut drawing in the paper treatment: only slivers along edges differ.
5. **The Dragon and its port.** Thruster pods and trunk fins are now in line a quarter turn apart; two windows face the reader; the nose cone hangs open under the docking ring like a lid (four hinge positions were tried); the docking adapter has a face (ring and dark opening) that shows when the Dragon stands off.
6. **The motion.** The Dragon eases 12 m off Harmony's forward port straight along the docking axis, waits, and comes back in to dock: a 44 s loop (6 s docked, 9 s out, 10.5 s waiting, 14 s in, 4.5 s docked). Under a parallel projection that is an exact `translate()` on the page (checked against the true 3D pose, `--pose 1`: they coincide). It is one `<g class="iss-dragon">` of 38 paths painted over the rest, one `@keyframes iss-berth`, `transform` only, all inside `@media (prefers-reduced-motion: no-preference)`. With reduced motion the Dragon is docked and the drawing is complete. It is true to life: Dragons back away and re-dock when they change ports, and hold at way points on approach.

**Why not the solar wings turning on their rotary joints** (the owner's "something spinning", and the first candidate). Eight frames were rendered to see it (`--alpha -12, 15, 35, 55, 80, 110, 135, 160`). It does not come out clean within the rules: each wing passes in front of and then behind its own piece of truss, and each roll-out array changes sides of its wing, so the paint order changes through the turn; the outer truss is boxy and turns with the wings, so it is not a flat figure and would have to be redrawn frame by frame (60 to 240 KB); and from this view the wings sweep about 130 units above and below the present frame, over the wordmark. If the owner still wants it, see "Next steps", 4.

## Next steps, in order

1. **Owner's review** of the revised drawing in both treatments (`?craft=iss&treatment=paper` and `…=engraving`), still and moving.
2. **The credit line** in `src/app/home/craft/index.ts` says "with a Crew Dragon docked". For a third of the loop the Dragon stands off. Whoever owns that file may want "with a Crew Dragon" or to leave it (it is docked at rest and with reduced motion). Not changed here: that file belongs to the page.
3. **Optional refinements**, smallest first:
   - On a phone (390 px) the wings' fold lines are close together (lines keep their pixel weight while the drawing shrinks). Either drop `--folds` from 11 to 7, or give fine lines a class and hide them under about 500 px with a rule in the SVG's `<style>`.
   - The Cargo Dragon at Harmony's nadir port, if the owner wants the station exactly as docked in November 2026. Copy the Dragon block in `iss.ts` with its axis along −z from `[0, HY, -2.2]`, without a group; check that it does not tangle with Kibo and the forward port wings on the page.
   - Cut arcs are written as short straight runs (about 1.6 units long). A longer run (2.4) in `chords()` in `ink.ts` would save a few KB; check small arcs at 8× afterwards.
4. **If "something spinning" is still wanted:** the honest full turn needs three layers (the starboard outer assembly behind, the fixed station, the port outer assembly in front: the plane x = ±26 m separates them for every angle), each wing and each roll-out array as its own group with an animated `matrix()` (exact for a flat panel; keyframes every 15° with linear timing), two paint slots per wing with stepped `opacity` to swap it from in front of to behind its truss at the edge-on moment, the outer truss simplified so that it looks the same at every angle or redrawn as frames, and room in the page's placement for a drawing about 900 units tall. A cheaper true motion of the same family: the wings feathering a few tens of degrees about their own masts and back (they do this for arriving craft and for drag), which keeps every wing inside its own cylinder, so the paint order never changes.
5. **A check on real devices** that the motion costs nothing noticeable (it should: one small group, `transform` only, long rests).

## Known problems and limits

- The engraving treatment's fills are slightly transparent, so where the Dragon's layer lies over the station's the tone builds up a little. Not visible at page size.
- `scene.cut` and `scene.contour` are new; they were checked on this drawing only (close-ups at 3× to 8× in both treatments, and a pixel comparison). Another craft that turns them on should look closely once.
- The kit orders convex pieces only. A waisted or stepped body must be built from several pieces (the README says how); `lathe` warns when a profile is not convex.
- The module cluster under the truss is mostly hidden from this side (Unity 4% visible, Tranquility 7%). That is the price of this view; the script lists what it hides each time it runs.
- The radiator sizes and the positions of the radial ports along Harmony and Tranquility are from memory (see the references).
