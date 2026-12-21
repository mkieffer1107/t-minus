# preflight+systems: the last look (21 December 2026)

All six lessons read to the end as finished pages (desktop, then phone), every drawing and figure looked at in its larger version, one variant of every problem worked before its solution was opened, all three glossaries read against the lessons. Numbers recomputed where a number is stated. 21 things fixed.

`bun run check --part preflight` and `--part systems`: 0 errors, 0 warnings after the last edit. No id, heading, answer, unit, level, tolerance or parameter range changed.

## how-this-works

Read to the end, nothing to change. Every statement about the app was checked against the code (`src/core/engine/`, `src/app/pages/`) and is true: 80%, half credit for a second try, the rest after a failed practice, the review intervals, the ten questions of Practice, the shortcuts.

For someone else: the title breaks badly on a phone (last section).

## anatomy-of-a-rocket

Changed:
- "It goes straight up only **at first, to get clear of the thick lower air, then tilts over** and spends most of the flight…" → "only for the first ten seconds or so, to clear the tower, then starts to tilt over, and it spends most of the flight…". The reason was wrong. A Falcon 9 starts to tilt within a few hundred meters of the ground, and ascent-trajectories says the vertical rise is there to clear the tower.
- Problem `narrate-flight`, solution: "climbing straight up to get out of the thick air" → "climbing straight up at first to clear the tower". Same error, in the answer the learner compares with.
- "Eleven parts is a lot to hold at once, but **they fall** into five groups" → "but leave out the grid fins and the legs, which are only there for the landing, and the rest fall into five groups". The five groups that follow hold nine of the eleven parts.
- "**These are public figures** for a vehicle that keeps being revised" → "The numbers here are the public ones for…". "These" had nothing to point at, and "figures" is what the next sentence calls the interactive figure.
- Problem `burn-time`, prompt: "with a specific impulse of" → "with a [[specific-impulse]] of". The term isn't explained until Propulsion; the link gives its definition.
- Recap table, second heading: "What it answers about this rocket" → "What it answers". On a phone the long heading held the column so wide that every row was cut off.

Checked and left: the thrust–weight drawing and the flight profile (labels changed today; both clean, arrow lengths to scale in each panel). $126.5 \times 9.8 = 1{,}240$ is ordinary rounding. MECO at "about 2 km/s" in one answer and 2.2 km/s in the drawing; SECO "around 8.5 minutes" and T+8:40. `arith.ts` on `burn-time` lists 24 of 15,000 variants off by one in the last figure, all rounding ties, which RULINGS says need no fix. The widest formula scrolls sideways on a phone, as intended.

## space-environment

Changed:
- "Geostationary orbit, at 35,786 km, lies in **the outer part of** the electron belt" → "lies farther out but still in the electron belt". The table just above puts that belt at 13,000–60,000 km, so 35,786 km is near its middle. The same words changed in the alt text and in the `<title>` of `space-environment-belts.svg`; the drawing itself was right.
- "Smaller ones, around a millimeter, can be **stopped** by a thin sacrificial plate" → "can be dealt with by". The next paragraph says the plate certainly can't stop a fragment, and that this is the point of it.
- "One entry **is new**. In geostationary orbit…" → "One entry needs explaining." Other entries of that table are new as well.

Checked and left: "16 cycles a day" in the table (low orbit in general) and "about fifteen" in a solution (500–600 km); both are right for their heights.

## space-power

Changed:
- "A photon with enough energy **lifts an electron across its junction**, and the junction's built-in field sweeps the electron out" → "frees an electron inside it, and the built-in field at the diode's junction sweeps the electron out". The photon lifts the electron across the bandgap, not across the junction; the sentences that follow and the glossary already say "frees".
- "So the designer picks the [[depth-of-discharge]], the fraction…" → "[[depth-of-discharge]] (DoD), the fraction…". The next formula uses DoD, which was never introduced.
- $\arcsin(6{,}371/6921)$ → $\arcsin(6{,}371/6{,}921)$.

Checked and left: 35.5 min in the lesson and 35.6 in the figure (35.55). "About 6%" for 5.5%. The Voyagers are "still transmitting": true by NASA's Voyager blog, whose last post is from 10 December 2026. Voyager 1 stopped sending data on 14 November and has been sending engineering data again since 8 December, so the sentence stands, but it is one that will go out of date.

## orbital-data-centers

Changed:
- "So a low dawn–dusk orbit still clips the shadow for a few months around that solstice, as in the β = 60° view of the drawing." Added: ", and with no battery the computers have to be turned down each time". The lesson, its recap and its problems all say this orbit does away with the battery, and then this sentence brings months of eclipses back without saying what happens in them (at 600 km, up to 21 minutes an orbit for about three months). Only one problem's solution said it.
- Problem `array-for-compute`, prompt: "and **lose a factor** $k = 0.8$ **to** packing and degradation" → "and have a loss factor of $k = 0.8$ for packing and degradation". 0.8 is what is kept, not what is lost.
- Problem `breakeven-launch-price`, solution: "Now try **the** other lifetimes" → "Now try other lifetimes". The learner sees only one.
- "laser downlinks are blocked by cloud **and so many ground stations are needed**" → "blocked by cloud, and it takes many ground stations to get around that". It read as "so many".
- "And they **undo** something I set aside earlier" → "And they reopen something I set aside earlier".
- Drawing `orbital-data-centers-dawn-dusk.svg`: the label "this end of the orbit is in the shadow" ran past the edge of the shadow it names. Moved left by 18 units, with its leader.

Checked and left: 6,050 kg called "about 6.1 t". The mass shares add to 101% by rounding. In the figure's chart the label "$9,149" touches its curve (placed by the shared plot code). A caption can break between "β =" and "60°".

## systems-engineering

The text needs nothing. Recomputed: 0.37, the MCO factor 4.45, the mass budget (275, 316.25, −16.25 kg), the root-sum-square, the reliability products, the vote, both gates of the fault tree, 3,000 flights for 0.999 at 95%, the Shuttle's 135 flights and two losses.

Changed:
- Drawing `systems-engineering-blocks.svg`: the five labels in the blocks printed as "R1", "R2", "R3", with old-style digits on the line, while the formulas beside them have true subscripts. They are subscripts now.

Checked and left: `units-needed` prints exact values of up to six figures.

## Glossaries

- `glossary-howto.yaml`, `retrieval-practice`: "It is **the most reliable method known for making** learning last" → "It is one of the most reliable ways known to make learning last". The superlative can't be shown.
- `glossary-systems.yaml`, `dawn-dusk-orbit`: "The satellite **sees sunlight on all or nearly all of every orbit**" → "The satellite is in sunlight all or nearly all of the time". Near the solstice a fifth of each low orbit is in shadow, as the entry itself goes on to say; over the year about 95% is sunlit.
- `glossary-anatomy.yaml`: nothing to change.

## For files that are not mine

1. **`src/app/styles/prose.css`, `.table-wrap td` (line 143).** `font-variant-numeric: tabular-nums` also widens Inter's hyphen, so hyphenated words in every table of the course read "off - the - shelf", "outer - belt", "15 - year". Photographed with and without: the setting is the cause. Take the line out of `.table-wrap td` and add
   ```css
   .table-wrap td[style*="right"], .table-wrap td[style*="center"] { font-variant-numeric: tabular-nums; }
   ```
   The cells carry their alignment as an inline style (`Blocks.tsx` line 207). Tried on a right-aligned column: the numbers still line up. A scan of the course finds seven left-aligned columns of plain numbers, two to four rows each, that would lose equal-width digits.
2. **`src/app/pages/Lesson.tsx`, line 233.** On a phone the title of the first lesson breaks as "How T-" / "Minus Works". `{meta.title}` → `{meta.title.replace(/(?<=\b\w)-|-(?=\w\b)/g, "\u2011")}` keeps a single letter with its word ("T-Minus", "Max-Q", "s-Plane") and leaves other titles alone. The site's title font has the non-breaking hyphen; tried on this title at phone width.
3. **Subscripts in other drawings.** The fault of the block labels above (a character such as ₁ inside `class="sym"`, which prints as a full-size digit on the line) is in 35 labels of ten drawings that are not mine: `complex-numbers-multiply`, `eigenvalues-directions`, `numerical-integration-euler-rk4-step`, `optimization-lagrange-tangent`, `state-space-state-point` (02-math), `estimation-filters-blend`, `lqr-gain-schedule` (09-control), `lamberts-porkchop-family`, `two-body-problem-barycenter` (10-orbits), `convex-landing-ring-cone` (11-gnc). Readable, so not urgent. The cure is the form other drawings use: `m₁` → `m<tspan dy="3" font-size="10">1</tspan>`, with `<tspan dy="-3">` around whatever follows on the same line.
