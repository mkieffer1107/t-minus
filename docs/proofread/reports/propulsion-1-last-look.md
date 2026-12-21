# Last look: batch propulsion-1

## Where I stopped

Paused on 21 December 2026, 18:10, on request. No file is half made: the four lessons below pass `bun run check --lesson <id>` with 0 errors and 0 warnings, and nothing else was touched.

**Read to the end** (pages, Markdown, drawings, one variant of every problem, phone pages): `thrust`, `rocket-equation`, `specific-impulse`, `delta-v-budgets`.

**Not read at all**, so start each from its first line: `staging`, `compressible-flow`, `glossary-prop-1.yaml`, `glossary-prop-2.yaml`.

**Next, in this order:**
1. `content/03-propulsion/05-staging.md` from line 1, with the pictures in `<pages>/staging/` (13 pages, 20 on the phone; if the scratchpad is gone, make them again with `docs/proofread/tools/shots.ts`). Look at `staging-mass-stack.svg` (changed on 21 December), `staging-serial-parallel.svg` and the interactive figure `staging-payload`. Compare the speed at which the first stage hands over with "roughly 2.3 km/s" in `rocket-equation`.
2. `content/03-propulsion/06-compressible-flow.md` from line 1. One fault there is already known and **not yet fixed**: line 239, the callout with the three isentropic relations, is 14 px wider than its box on the desktop page, so the end of the last formula is cut off. Change both `\qquad` on that line to `\quad` (saves about 47 px).
3. The two glossaries, every entry, then `bun run check --part propulsion`. The entry `drag-loss` in `glossary-prop-1.yaml` agrees with the lesson as it now stands.

Files: `content/03-propulsion/01-thrust.md` … `06-compressible-flow.md`, `glossary-prop-1.yaml`, `glossary-prop-2.yaml`, and the drawings of those six lessons. Written as I go, one section per lesson; a lesson with no section here has not been read. Every page was read as a picture, then the Markdown, then one variant of every problem, worked before looking at its solution, then the phone pages.

Beside `check` I ran a small script of my own that measures every display formula (text and problems) at the width of the desktop column. It found two in this batch that are cut off at the right edge: one in `thrust` (fixed) and one in `compressible-flow` (not yet, see above).

## thrust

Changed:
- § "Drawing a box around the rocket", the momentum balance: "net force on the box = momentum leaving per second − momentum entering per second" → "… = momentum out per second − momentum in per second". On the desktop page the formula was 23 px wider than the column and stopped at "momentum entering per seco". The new words fit, and they are the words on the drawing.
- "near 0.7 bar (70 kPa)": the parentheses are now inside the formula. The "(" stood alone at the end of a line, with "70 kPa)" on the next.

Looked at, nothing to change: `thrust-control-volume.svg` and `thrust-pressure-split.svg` (both changed today). Every label is clear of lines and arrows, and every arrow points the right way.

Left: the text's box goes around "the whole rocket, tanks and all" and the drawing has no tanks in it. Not wrong, and it needs no edit.

## rocket-equation

Changed:
- "What a bigger engine does is throw the propellant out faster, at the same speed." → "What a bigger engine does is throw out more kilograms each second, at the same speed." "Faster, at the same speed" has to be read twice.
- After the table of mass ratios: "Each step down the table multiplies the mass ratio by $e$" → "Each additional $v_e$ multiplies the mass ratio by $e$". The first step of the table is only half a $v_e$ (0.5 to 1), and there the ratio goes up by 1.65.
- On the payload of an upper stage: "A heavier payload lowers the mass ratio from both ends at once, and that's why …" → "A heavier payload adds the same amount to both. That's a small change to the big mass and a large one to the small mass, so the mass ratio falls, and that's why …". The old sentence was wrong: payload added to the full mass raises the ratio, and only the payload added to the empty mass lowers it. (One more ton is +0.8% on 126.5 t and +5.3% on 19 t.)

Looked at, nothing to change: `rocket-equation-before-after.svg`, `rocket-equation-two-throws.svg`, the interactive figure (its readouts agree with the text).

## specific-impulse

Changed:
- "one working in newton-seconds per kilogram-weight both get 311 s" → "… per newton of weight …". Newton-seconds per kilogram-weight would give 3,050, not 311; it is the newtons that have to cancel.
- "A solid motor won't let us do any of that, because there's no flow to meter." → "… won't let us do that …". Two sentences later the load cell is used all the same.
- Hydrazine's hot gases "leave the nozzle at about 200 to 235 s in vacuum" → "…, and gives about 200 to 235 s in vacuum". A gas doesn't leave "at" a number of seconds.
- "That's why hydrazine points most satellites and deep-space probes" → "That's why hydrazine feeds the small thrusters of so many satellites and deep-space probes". By number, most satellites now are Starlinks, which carry none; and "hydrazine points" had to be read twice.
- "We're about to see that a lighter exhaust comes out faster, and that the gain is worth more than the energy given up." → "…, and the gain is worth more …". The lesson shows the first and not the second (Combustion does, as the next sentence says).
- "Launch vehicles burn the cryogenic kind" → "Launch vehicles mostly burn …". The next paragraph names the Proton, which doesn't.
- Drawing `specific-impulse-energy-ceiling.svg`, its title and its alt text: real hydrogen engines "450 to 465 s" → "420 to 465 s", band redrawn from 420. The caption calls the band "the spread between engines", and the lesson's own table gives 420–465. Looked at after the change.

Looked at, nothing to change: `specific-impulse-test-stand.svg`, `specific-impulse-tank-volumes.svg` (all volumes and lengths recomputed).

## delta-v-budgets

Changed:
- "why not fit enough engines for $\psi = 5$ and be done in a fifth of the time?" → "… and be done in under a minute?" A fifth is measured from $\psi = 1$, where the rocket doesn't leave the pad. From the 1.4 of the example just above, the burn goes from 154 s to 296 × 0.730/5 = 43 s.
- "every kilogram of engine comes straight out of the payload" → "every kilogram of engine takes something off the payload". These are first-stage engines, and the course itself puts a metric ton on the first stage at 0.08 to 0.16 t of payload (Falcon 9 and Starship lessons).
- "The launch pad is already moving, because the Earth turns under it" → "… because the Earth carries it around". If the Earth turned under the pad, the pad would be standing still.
- The drag estimate at Max-Q: "Even a whole minute at that deceleration would cost only about 25 m/s." → "Even two whole minutes at that deceleration would cost only about 50 m/s, the low end of the range I gave." And after the sentence on mass per square meter: "(A smaller rocket has less, and loses more.)" The lesson had just said the loss is typically 50 to 150 m/s, and 25 m/s for the worst minute didn't fit with that.
- "From [drag, lift and dynamic pressure], the drag force is …" → "The drag force is … ([drag, lift and dynamic pressure] explains why):". That lesson comes later, in the next part, and "from" sounded as if it had been read.
- The budget table, orbital speed in the "typical range" column: "n/a" → "≈ 7.7". The total in that column, 8.5–9.8, contains it, and with "n/a" the column couldn't be added up.
- Table in the worked example: it had an empty heading row, which showed as an empty strip between two rules. Now "Quantity | Value", as in two other lessons.
- Caption of the Δv map: "The cost of a trip is the length of its route along the lines." → "… is the horizontal length of its route." The vertical parts of the lines cost nothing (the drawing says so itself).

Looked at, nothing to change: `delta-v-budgets-map.svg` (changed today; also enlarged around LEO: all labels clear of lines, every length recomputed at 40 units per km/s, 7.67 + 1.6 + 0.4 − 0.28 = 9.39), `delta-v-budgets-gravity-component.svg`. The −0.28 is the same in table, text, notes, alt text and drawing.

Left: in the map, the small arrow that marks the rotation's −0.28 stands level with the label "drag and steering 0.4" and not with "Earth's rotation −0.28" under it. It can be read, so I left it.

## Files that are not mine

- `src/app/styles/prose.css` (about line 419): a drawing that is wider than a phone says "Swipe sideways to see the whole drawing", and a table that is wider says nothing. In `specific-impulse` the phone cuts the table of propellant families exactly at the edge of a column, so nothing shows that there is more, and the next sentence is "The column to watch is the density", which is one of the hidden columns. The same hint for `.table-wrap` when it overflows would settle it, here and in every other lesson. This needs a decision, not a proofreader.
- A number and its unit in plain text can part at the end of a line ("at 20 / K", "1.4 / GW", "310 to 330 / s"). A no-break space put in by the build between a number and a unit would fix it everywhere. Small.

## For whoever continues

The three scripts I used are in `<scratch>/last-look/propulsion-1/` and may be cleaned away: `widths.ts` (display formulas wider than the desktop column: `bun widths.ts --n 25 <lesson-id>…`, from the repository root), `sheet.ts` (phone pages side by side), `sub.py` (replaces a text only if it occurs exactly once).
