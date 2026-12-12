# Handoff: the ink drawing of Starship releasing Starlink satellites, for Home

Written when the owner paused all work on 15 November 2026. Nothing of this drawing exists yet: the time went into reading the kit, looking up the vehicle, and working out the view and the layering. This note carries all of that, so the next illustrator can start at the modelling.

## State in one paragraph

Research and design are done; no drawing code is written. There is **no** `scripts/craft/starship.ts` and **no** `src/app/home/craft/starship.svg`, so `bun run typecheck` and the cast list are as I found them. I touched nothing of anyone else's (`ink.ts`, `iss.ts`, `apollo.ts`, `index.ts`, the page, the styles). The only files I added to the repository are this note and three small helper scripts beside it.

## What was asked

The common brief is `docs/home/CRAFT-BRIEF.md`; read it first, then `scripts/craft/README.md` (the kit's conventions, written by the station's illustrator) and `scripts/craft/iss.ts` beside it.

The Starship specifics, as given to me:

- Craft id `starship`: a Starship upper stage in orbit, releasing Starlink satellites. The owner's words: "sometimes it would be a Starship, the upper stage, deploying Starlink satellites. Look up that sort of stuff… the Starship, I think it'd be cool if it's releasing Starlink satellites."
- To get right, by looking it up: the proportions (about 50 m by 9 m), the nose and its two forward flaps, the two larger aft flaps, the band of dark heat-shield tiles on one side against bare steel on the other, the six engines at the aft end as far as the view shows them, and above all the real way it deploys: not through an opening nose but through a long, narrow slot door in the side of the payload bay, from which flat satellites are pushed out one at a time, edge first. Draw the satellites as they are at that moment (flat slabs, folded), with a few already out and drifting away in a line.
- Motion: the deployment. A satellite slides out of the slot (an exact 2D translation), clears the ship and drifts slowly away along the line of those before it; after a pause the next follows. A loop of a few satellites; the farthest may fade out at the end so the loop closes without a jump. The ship stays still.
- Deliver `scripts/craft/starship.ts` writing `src/app/home/craft/starship.svg`, and report the cast-list entry rather than editing `index.ts`.

## Files

| File | State |
|---|---|
| `docs/handoff/craft-starship.md` | this note |
| `docs/handoff/craft-starship/prose.py`, `images.py`, `sheet.sh` | small helpers for reading the hardware articles and looking at their pictures (see "References"). Syntax-checked; `sheet.sh` was used in an earlier form with a fixed output folder and has not been re-run since it was given an output-folder argument |
| `scripts/craft/starship.ts` | **does not exist** |
| `src/app/home/craft/starship.svg` | **does not exist** |

No screenshots are kept: I had none of my own drawing, and the reference pictures are other people's photographs, which the brief keeps out of the repository. My scratch folder (`<scratch>/shots/craft-starship/`) held only fetched reference pages, their text, and screenshots of reference pictures; all of it can be made again with the helpers.

For looking at the drawing in place, reuse what the other two illustrators left: `docs/handoff/craft-iss/harness.ts` (the SVG in both treatments over several backgrounds, with the page's own `.home-craft` rules), and `docs/handoff/craft-apollo/harness.ts`, `earthplate.mjs` and `shot.sh` (the SVG over a capture of the real Home page). I had not written a harness of my own.

## What I found out

Figures marked *(measured)* are my own estimates from photographs and are good to perhaps 10%; figures marked *(memory)* I did not find a source for. Everything else is from the source named.

### Which vehicle

The current hardware is **Starship V3 (Block 3)**, and it has been deploying real Starlink V3 satellites this year:

| Flight | Date | Ship | Payload |
|---|---|---|---|
| 12 | 22 May 2026 | 39 (first V3) | 20 simulators and 2 modified Starlinks, through the payload door |
| 13 | 24/25 July 2026 | 40 | 20 Starlink V3, on a suborbital path |
| 14 | 28 September 2026 | 41 | 26 Starlink V3 into orbit (about 262 by 275 km, 30.5°); released from about 34 to 65 minutes after liftoff, so roughly one every 70 s on average |
| 15 | listed for 13 November 2026 | 42 | 26 more (I did not check this flight further) |

Sources: Wikipedia, "Starship flight 14"; Gunter's Space Page, "Starlink Block v3"; the Ringwatchers vehicle histories. The first deployment of all was Flight 10 (26 August 2025, eight simulators, Block 2).

Outwardly the V3 ship is very like the Block 2 ship, and the good hardware analyses are of Block 2 (Ship 33). What I found said to differ on V3 and visible from outside is small at our scale: catch points in place of the lifting sockets, docking and propellant-transfer hardware, a split quick-disconnect plate, Raptor 3 engines without the engine shielding. I could not read the two NASASpaceflight articles that describe Ship 39's exterior (they refuse automated readers); they are listed below and worth ten minutes in a browser.

### The ship

- **Size.** 9 m across. Block 2 ship 52.1 m tall (Wikipedia); I found no separate figure for the V3 ship (the whole V3 stack is 124.4 m against 123.1 m). The cylinder is 21 rings of 1.83 m, about 38.4 m, and the nosecone about 14 m, an ogive whose shape has not changed since Block 1 (Ringwatchers). Span across the aft flaps 17 m (Wikipedia). A tangent ogive 13.7 m long on a 4.5 m base radius, slightly blunted at the tip, matched the photographs *(measured)*.
- **Sections, from the aft end** (Ringwatchers): engine skirt, nearly four rings, a little over 7 m, open at the bottom, no large ring at its lower edge on Block 2 and later, so the vacuum engines' bells hang free; the tanks; a four-ring forward dome section; a **three-ring payload barrel, about 5.5 m**, directly under the nosecone.
- **Engines.** Six: three sea-level engines in a tight triangle at the centre and three vacuum engines round them (Wikipedia, Blocks 1 to 3). Bell exits about 1.3 m and 2.3 to 2.4 m across *(memory)*. How the two triangles are clocked against the leeward side I did not establish.
- **Aft flaps.** Two, 180° apart, on the sides of the skirt and oxygen tank, unchanged since Block 1: thick at the hinge, thinner outboard (Ringwatchers). Planform *(measured)*: root about 13.5 m along the hull starting about 1 m above the skirt's lower edge; outer edge parallel to the hull, about 7.4 m long, 3.5 to 3.7 m out; the forward edge runs straight from the top of the root to the top of the outer edge; the aft edge is square to the hull.
- **Forward flaps** (Block 2 on; Ringwatchers, Wikipedia). About 140° apart, that is, each hinged about 70° round from the leeward centreline, not at the sides; thin, of one thickness; swept, with an angled aft edge and a short outer edge. When folded in they are almost hidden from the windward side and stand toward the leeward side like a pair of ears. Planform *(measured)*: root on the nosecone from about 2.7 m to about 10 m above the nose's base (41 to 48.5 m from the aft end); outer edge parallel to the ship's axis, about 2.2 m long, 7.2 to 8 m from the axis; forward edge swept about 40 to 45°; the outer aft corner about 0.7 m further aft than the root's aft end. Folded, the tip sits only about 0.7 m outside the hull's outline seen from leeward, so the fold from fully out is about 50° *(measured)*.
- **Heat shield.** About 18,000 black hexagonal tiles on the windward side (Wikipedia). On the cylinder the edge of the tiles runs along the midline, where the aft flaps hinge, so half the circumference is black. On the nosecone the tiles come further round, to the forward flap hinges, and the whole tip is black: seen from leeward the bare steel ends in a rounded tongue about 3 m below the tip, in a shallow arch between the tops of the two flap roots (Ringwatchers; photographs). The windward faces and the edges of all four flaps are tiled; their leeward faces are steel.
- **Leeward side.** Bare steel. Besides the door: an access hatch, raceways, vents, the lifting or catch points at the sides of the payload barrel, a ship number and an X on the nose (we draw no lettering).
- **Flaps in orbit: not settled.** Onboard pictures from Ships 39 and 40 during ascent show the aft flaps folded up. SpaceX's own picture of a deployment shows all four flaps out. A report of Flight 13 mentions a test of the flaps in space. I believe they stay folded through the coast, but that is memory, not a source. Either can be defended; I meant to try both and choose by eye, with a lean to folded because it also keeps the satellites' path clearer (see "The view").

### The door and the deployment

From the two Ringwatchers articles on the dispenser, which are careful but say plainly that much is inferred from photographs:

- The door is on the **leeward** side (the heat shield forbids the other), in the payload barrel. The opening is about **0.8 m tall and 7.3 m wide** seen straight on, which is about 108° of the circumference. Since Block 2 its ends are fully rounded and it sits low on the barrel, across the weld between two rings; the skin round it is doubled. I put its centre 34.7 m from the aft end (3.5 m below the nose's base), so it runs from 34.3 to 35.1 m *(measured)*.
- The door panel is not part of the structure. It tilts inward and slides up inside the bay, so an open door shows nothing outside but the hole.
- Inside, the satellites lie flat, one on another along the ship's axis, in two stacks, one behind the other as seen from the door. The lowest layer rests on rollers; chain drives push it out through the door; a lifting mechanism, like a pallet stacker, then sets the stack down a layer, and a frame on top presses the stack down, since nothing settles in orbit. The Block 2 dispenser holds about 54.
- **The satellite.** For the Starship-sized Starlink the published figures are about 6.4 m by 2.7 m (a filing) and "about 7 m" (Musk); the V3's own dimensions are not published. It is thin: the stack's pitch is about 0.3 m *(measured)*. With a 7.3 m door the long side must lie across the door. So it leaves **long edge first**, moving across its 2.7 m width, its flat face square to the ship's axis, straight out from the leeward side. After release it unfolds antennas and solar arrays, so at this moment it is a folded slab. I meant to draw a box 7 by 2.7 by 0.25 m with an inset panel and two or three fold lines on its broad face.
- **Cadence.** Reports of Flight 10 say the eight came out one at a time. The hardware analysis says the two satellites of a layer are driven by the same chains, which suggests pairs in quick succession and a longer wait while the stack comes down. I found nothing that settles it. One at a time at even intervals, as the brief asks, is safe.

### References

Read, with what each gave:

- https://ringwatchers.com/article/ship-pez-dispenser : the door's size and side, the dispenser, the satellite's size and hard points
- https://ringwatchers.com/article/s33-pez : the Block 2 payload bay, the rounded door and where it sits, the two stacks
- https://ringwatchers.com/article/s33-nose : the nosecone, the forward flaps and their 140°, stowed against deployed
- https://ringwatchers.com/article/s33-aft : the skirt, the aft flaps, the vents
- https://ringwatchers.com/article/s33-tps : where the tiles end
- https://ringwatchers.com/article/starship-paint : markings; onboard views of Ships 39 and 40
- https://ringwatchers.com/article/s39-b19-history and `/s41-b21-history` : dates and payloads only
- https://en.wikipedia.org/wiki/SpaceX_Starship_(spacecraft) and https://en.wikipedia.org/wiki/Starship_flight_test_14
- https://space.skyrocket.de/doc_sdat/starlink-v3.htm : the list of V3 launches
- Not readable by my tools, and the best account of the V3 ship's outside: https://www.nasaspaceflight.com/2026/02/ship-39-masseys-testing/ and https://www.nasaspaceflight.com/2026/03/ship-39-preflight-test-objectives/

Ringwatchers sends an article's words as data inside the page, so a plain "fetch and summarise" sees only the contents list. `prose.py` turns a fetched page into text and `images.py` lists its pictures; `sheet.sh` shows chosen pictures on one page and screenshots it, so nothing but a screenshot lands on disk. Usage is at the top of each. Keep all of it in scratch.

The pictures most worth a second look (ids for `sheet.sh`; the address is `https://api.ringwatchers.com/images/<id>-large.<ext>`):

| Id | Shows |
|---|---|
| `34fd9d73-c31f-4fec-8a61-c0201f55487a.jpg` | Ship 33's forward end from leeward: the rounded door and its place, the folded flaps as ears, the steel tongue on the nose. The best single picture |
| `6177beab-249c-4647-a24e-5cbfb44898d9.jpg` | SpaceX's picture of a deployment: flat slabs leaving the slot, flaps out |
| `e9dcb214-3909-4755-8a0b-4eeb93d9a28f.jpg` | a cutaway model: the stack in the bay, the forward flap's planform from leeward |
| `1f093605-ff8c-401e-8361-f5c1aa14404f.jpg` | a model seen nose-on with all four flaps out: 140° forward, 180° aft |
| `c2444435-ef10-4ad5-837a-b0d82a6f9f6c.jpg` | forward flaps out, from windward |
| `5e6ff640-0b57-42e7-849e-1c2b1dc65109.jpg`, `b2aae18c-b005-4811-8f1a-a26649e0fdd6.jpg` | forward flaps folded, old design beside new |
| `be8a0443-99cc-48f2-b641-732fb9bd9935.jpg` | aft flaps out, from windward: the planform |
| `e2f45851-02c2-4eb1-a947-73dc17be71fb.jpg` | aft flaps folded, from the side |
| `a2d349b0-5380-4343-86d6-201dd2dfae62.jpg` | a model of the six engines from behind |
| `383f7c1d-09c8-481b-a766-3c8d33a27cc8.jfif`, `af6e4a1e-a269-42e1-80c3-0bf5d08120bf.png` | onboard views of Ships 39 and 40 looking aft |

## What I decided, and why

None of this has been tried on the page. It is reasoning from the kit's camera; check it with a first rough model before building on it.

### The kit, as it stands now

`scripts/craft/ink.ts` grew while I worked (it is about 1,200 lines now): `scene.cut` (hidden lines removed), `scene.contour` (an ink edge against the background) and the `group` option of `scene.add` (items painted together on top in one `<g class="…">`, for motion) are new, and `scripts/craft/README.md` explains them. Read the current file, not an old memory of it.

Numbers worth having at hand. The viewer stands at (−x, +y, +z). One metre along +x is (−0.707, −0.408) × scale on the page, along +y (−0.707, +0.408), along +z (0, −0.816). The light, in model axes, is about (0.29, 0.45, 0.84). A turned surface is `tone1` where its normal's dot with the light falls below 0.3 and `tone2` below −0.22; a flat face below 0.6 and 0.12.

### The view

- **Nose to the upper left, tail to the lower right: the ship's axis along +x.** The viewer is then behind the ship, which shows the open skirt and all six bells as a broad ellipse, and the nose points into the page toward the name instead of out of it.
- **Roll: the leeward side 45° round from the line of sight.** Nearer than that and the satellites drift along the hull on the page and cover the nose; further and the slot disappears round the edge. At 45° the slot is seen from end to end, the satellites leave at about 60° to the hull, and the tiles show as a band about 1.3 m wide along one edge, between the flaps and on the nose.
- That leaves two rolls to try:
  1. *Leeward up (+z).* A white deck with the slot across it, tiles along the lower-left edge, satellites rising straight up the page as long low slats. The steel is all `paper`. The column of satellites runs toward the name, and the drawing is about as tall as it is wide.
  2. *Leeward toward the reader's left (+y).* Tiles along the top edge, then `paper`, then a `tone1` band below: the full range. The slot runs down the near face to the lower edge and the satellites march off to the lower left as tall cards, into the empty triangle under the nose, well clear of the name. The drawing is about 50 by 35 m, a wide shape like the station's. **This is the one I expected to keep.**
- Either way the satellites' path crosses, on the page, the forward flap on the side they lean toward, from about 6 to 13 m out, if the flaps are extended; folded flaps clear it almost entirely.
- Scale: the README asks for a drawing about 1,000 units wide, so about 16 to 18 units to the metre.

### The layering that makes the motion exact

With the viewer behind the ship, two points on one line of sight are always ordered by station: the one nearer the tail is nearer the reader. Every satellite sits at the slot's station. So everything forward of the slot is behind the satellites and everything aft of it is in front, wherever they overlap. That gives a file in three layers and no clipping:

1. the fixed layer: the hull from 0.5 m aft of the slot's aft edge forward, with the dark opening, the nosecone and the forward flaps;
2. the satellites, one group each;
3. one more group, never animated, holding everything aft of the slot's aft edge: the rest of the hull, the aft flaps, the skirt and engines. Give its items `after: ["sat*"]` so the group comes last.

A satellite then appears from behind the aft lip of the slot, as it does in fact, and passes in front of the forward hull and flap. The half metre by which the forward hull runs under the aft one keeps a pale hairline from showing where two fills of one tone would otherwise meet edge to edge (it would be plain across the black tiles).

### Things the kit will not do unaided

- **The open skirt.** A `lathe`'s fill is its whole outline, end ellipse included, so the hull cannot simply be painted over the engines. Paint in this order: the hull; the bay (a `lathe` a few centimetres long with a `cap` and a deep `bore`: wall `tone2`, floor `solid`); the six bells (`lathe`s with a `bore`, convex bell profiles, `after: ["bay"]`); then the near wall of the skirt for its first two rings as four to six narrow lengthwise strips, each nearly convex, overlapping by a degree or two, with the rim and the two edges inked last. With `scene.cut` on, one wide strip would remove engine lines inside the opening, because a part's cover is the convex hull of its points. A helper for an arc of a ring is needed (the kit's `Ring` is not exported): radii `scale·r` and `scale·r·|a·V|`, turned to the axis's direction on the page plus 90°.
- **The tiles on the nose.** `patches` takes one pair of angles per profile segment and would give a staircase. Build one filled outline instead: along the tile edge from the cylinder up to the tip, back down the silhouette. At each station the surface shows where `cos(t − t0) > −(a·V)·tan(slope) / |V⊥|`.
- **The slot.** An outline on the cylinder with rounded ends, `solid`, with a `thin` edge; perhaps the doubled skin round it as one `faint` outline.
- **The satellites.** Do not use `<use>`: the page colours the classes with selectors that start outside the drawing, and I do not trust those to reach inside a `<use>` in every browser.

### The motion, as designed

- Four satellites; one loop of 40 s; the same keyframes for all, with delays of 0, −10, −20 and −30 s so the loop is already under way when the page opens.
- One satellite's 40 s: it starts wholly inside, its leading edge 0.2 to 0.3 m behind the skin; gathers speed from rest over about 3 s (`cubic-bezier(.33,0,.67,.33)` is steady acceleration and hands over to a straight line without a jerk); then keeps one steady speed, about 0.6 m a second of drawing time, to the end. It must not slow down: nothing brakes it. That puts successive satellites 6 m apart, each out in about 5 s, then about 5 s in which nothing leaves. Opacity 1 until 85%, 0 at 100%, about 23 m out. The step back to the start is unseen because the start is behind the hull.
- The translation is `project(cam, …)` of the two ends of the path, as at the end of `iss.ts`.
- **The still.** With motion off the four should stand at the places they hold at one instant: one half out of the slot, three in a line beyond it, all fully opaque. The kit draws a group where it is modelled, so either model each satellite at its still place and give each its own keyframes with that offset taken off, or model all four at the start and add `transform="translate(x y)"` to each `<g>` in the finished text (an animation of `transform` in CSS overrides the attribute while it runs). I had not chosen.
- The viewBox must take in the far end of the drift, or the placement will centre on the ship alone. `scene.extent()` sees only where things are modelled.

## Done, half done, not started

- **Done:** the brief, the kit and the station's script read; the page looked at in place; the vehicle looked up; the view, layering and motion worked out on paper.
- **Half done:** the choice between the two rolls and between folded and extended flaps (both wait for a first look); the engine layout's clocking.
- **Not started:** the script, the drawing, the harness, the motion, every screenshot, the typecheck with the script in place.

## Next steps, in order

1. Read `docs/home/CRAFT-BRIEF.md`, `scripts/craft/README.md`, `scripts/craft/iss.ts`, and how `apollo.ts` and `iss.ts` use `group` and write their `<style>`.
2. Start `scripts/craft/starship.ts` on the pattern of `iss.ts` (header, `--out`, `--names`, two builds for the extent) with flags `--roll` (leeward's angle from +z toward +y) and `--fold` (flaps). First only the hull as one `lathe` (cylinder and ogive) and four flaps as `prism`s. Look at rolls 0 and 90 and folds 0 and about 55 over the Earth with one of the harnesses, at 1440 by 900 and 390 by 844, and choose.
3. Add the tiles, the slot, the black faces and edges of the flaps, and a few `faint` seams (section joints only; keep lines 12 units apart).
4. Build the skirt: bay, six bells, near wall.
5. Split the hull at the slot, add the four satellites as groups and the aft group; run until the script prints no `interlocked` and no `loop broken`.
6. Add the `<style>` and the still positions; check moments of the loop with `--times` and with `animation-play-state: paused; animation-delay: -Ns` (README, "Motion"), and the still with `--reduced`.
7. Look large and small in both treatments, and at 4× over dark sea and bright cloud. Keep the file near 100 KB. `bun run typecheck`.
8. Report as the brief asks, with the cast-list entry.

## How to run and look (once the script exists)

```bash
bun scripts/craft/starship.ts                                   # writes src/app/home/craft/starship.svg
bun scripts/craft/starship.ts --out <scratch>/x.svg --names     # a trial elsewhere, items named
bun docs/handoff/craft-iss/harness.ts <scratch>/x.svg <scratch>/x.html 893    # both treatments over several grounds
node ~/.claude/skills/anatomy/scripts/capture.mjs <scratch>/x.html --width 1440 --height 900 --scale 1 --wait 3000 --select body --out <scratch>/x.png
bun run typecheck
```

On the real page, only after the entry is in the cast list: `http://localhost:5173/?scratch&craft=starship&treatment=paper#/`. The dev server is running; never start or stop it.

How the page places a drawing (`src/app/home/EarthPlate.tsx`): width is the smaller of `w` × window width and `h` × window height × the viewBox's ratio; the centre goes to (`x`, `y`) as fractions of the window; the wide placement is used when the window is at least 1.15 times as wide as tall. At 1440 by 900 the name occupies about x 630 to 1020, y 95 to 175; the limb crosses the middle of the window at y 215 to 270; the buttons are in the bottom-left corner (x under 330, y over 795) and the credit in the top-right.

## The cast-list entry I would propose

A guess, since there is no drawing to place; tune both placements against the page.

```ts
{
  id: "starship",
  name: "Starship",
  caption: "A Starship upper stage, releasing Starlink satellites in orbit.",
  wide: { x: 0.64, y: 0.6, w: 0.56, h: 0.66, rot: 0 },
  tall: { x: 0.5, y: 0.6, w: 1.0, h: 0.5, rot: 0 },
},
```

## Known problems

- There is no drawing. Everything under "What I decided" is untested.
- Unsettled facts, in order of how much they show: the flaps' position in orbit; whether satellites leave singly or in pairs; the V3 ship's own length and its small outside differences from Block 2; the clocking of the engines; the bell diameters.
- The Ringwatchers figures are their authors' estimates from photographs, and mine are measured from their pictures on top of that.
- In the engraving treatment the fills are slightly transparent, so wherever one fill lies over another of the same tone (the aft group over the forward hull's half metre, the skirt's wall strips over one another) the overlap is a little darker. The paper treatment, the one in use, is opaque and unaffected.
- The brief says no git commands. I ran `git status` once, by mistake, while listing files. It reads and changes nothing; I ran no other git command.
