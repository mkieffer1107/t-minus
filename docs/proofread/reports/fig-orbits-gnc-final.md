# fig-orbits-gnc: looking at the figures

## Finished (21 December 2026, 23:15)

**All 17 figures of the group are done, in the light theme, wide and on a phone**: conic-explorer, equal-areas, orbit-3d, kepler-anomalies, hohmann-transfer, launch-window-globe, cw-relative-motion, sun-sync-designer, constellation-viewer, porkchop-plot, lagrange-points, ins-drift-growth, upper-stage-guidance, suicide-burn-lander, polynomial-divert, bang-bang-landing, recovery-timeline. Nothing is left open. What the first pause left was finished by a second reader; it is described in "What was left at the pause". Three more faults turned up while the dark theme was looked at; they are in the last section, "Found later". The dark theme has its own report, `dark-orbits.md`.

## conic-explorer (conic-orbits; vis-viva with `mode="speed"`)

**Looked at.** Both modes: first state, sweep, and 12 (shape) + 24 (speed) further states wide, 8 + 8 on a phone.

**Wrong, and fixed** (all in `conic-explorer.tsx`):
- The **empty focus was drawn in the wrong place**: at `rp − 2a`, which is the apoapsis, so it hid under the apoapsis dot and nobody saw it. Now at `2(rp − a)`, twice as far from the Earth as the center, with the name the static drawing uses, "empty focus".
- The label "p = 12,000 km" lay across the orbit in every state (it is right beside the curve it belongs to). Now left of its line, inside the orbit, wherever the curve leaves room for it; for a circle and small ellipses, outside, above the top of the line.
- The bar that marks *a* was drawn through the orbit, the *p* label and the *p* line when the ellipse reached the top of the drawing (r_p = 20,000 km). It now goes below the Earth in that case.
- Speed mode: the number on the velocity arrow sat on the arrowhead or on the orbit, and on the word "apoapsis" at exactly the moment the caption asks for (press Ellipse, slide to 180°). It is now written beside the tip, outside the orbit; "periapsis" and "apoapsis" step out of the arrow's way.
- Speed mode: the arrow was cut short well before it met the frame (at r_p = 20,000 km, ν = 60° it was drawn at 53 px instead of 58). It is now to scale, 12 px per km/s, unless its head would leave the drawing.
- "center" ran into the Earth's disk; on a phone the note "v∞ = … · dashed: asymptotes · …" ran into the hyperbola (now two lines); "periapsis" was crossed by a dashed asymptote (the lettering now interrupts the line).
- Caption, speed mode: "Slide the spacecraft round the orbit" → "around the orbit" (RULINGS, words).

**Recomputed.** e = 2, r_p = 8,000, ν = 60°: r 12,000 km, v 10.78, circular 5.76, escape 8.15 km/s, v∞ 7.06 km/s. e = 0.7, ν = 180°: r 45,333 km, v 1.62 km/s. All as shown. The energy changes sign between e = 0.99 (−0.25) and 1.01 (+0.25 MJ/kg), as the lesson says.

**Left.** At e = 0 the two dots keep the names periapsis and apoapsis, though a circle has neither: it is the end of a slider and the readouts show r_a = r_p.

## equal-areas (two-body-problem)

**Looked at.** First state, sweep, 12 further states wide, 5 on a phone.

**Wrong, and fixed** (`equal-areas.tsx`):
- The **velocity arrow left the figure**: at low eccentricity it ran up over the title (and down into the readouts), by up to 45 px.
- Its length was 34 px + 70 px · v/v_perigee, so at e = 0.74 the arrow at apogee was 43% as long as at perigee for 15% of the speed. It is now 10 px per km/s for every orbit and every moment, which also keeps it inside; the orbit is drawn 7% smaller.
- "perigee" was run over by the arrow just before perigee. Both names now stand on the line of apsides just beyond the arrow's reach.
- At e = 0 the note at the lower right lay on the circle. It is now two short lines clear of it.

**Recomputed.** e = 0.74, half a period: r 46,218 km, v 1.50 km/s, h 69,209 km²/s; perigee 6,906 km at 10.0 km/s. These are the lesson's Molniya numbers (6,900 km, 10.0 km/s, 46,200 km, 1.5 km/s). The areas of the drawn slices are equal to 0.1%.

## orbit-3d (orbital-elements)

**Looked at.** First state, sweep, about 22 further states wide, 4 on a phone.

**The Earth's radius** (`_orbitsa-geom.ts`). `RE` was 6,378; now 6,371, the value of Orbits 01 to 05. Only orbit-3d uses it (conic-explorer and equal-areas carried 6,371 already; kepler-anomalies uses no radius). The first state's readout goes from 4,822 × 14,422 km to **4,829 × 14,429 km**; no lesson and no test quotes either.

**Wrong, and fixed** (`orbit-3d.tsx`):
- **At i = 180° the figure said "only Ω + ω means anything". It's Ω − ω there**: ω runs westward on a retrograde orbit. The picture showed it: with Ω = ω = 90° periapsis lay on the ♈ axis (0°), not at 180°. The note now has the right sign.
- At e = 0 the figure still named a periapsis, while the lesson says a circle has none. It now says "e = 0: no periapsis, so ω only sets where the spacecraft starts" (and both at once for i = 0, e = 0).
- "Each lap starts 144.1° east" for orbits above 12 h contradicted the caption ("each lap lands further west") and the lesson's formula, 360° × T/T_sid. The readout now follows the formula at every setting (215.9° west), whole turns dropped.
- On a long ellipse the ground track had visible corners near perigee (even steps of time). Now even steps of eccentric anomaly.
- 3-D: the arcs of Ω and ω, the node and periapsis were drawn in front of the globe when they are behind it, and the axes began at the globe's outline instead of its surface. The far half is now behind the globe or paler, like the far half of the orbit.
- The arc of *i* floated beside the orbit with nothing to show what it measures; it now has its two legs, along the equator and along the orbit's plane.
- Lettering: "periapsis" lay across the orbit and "ω" on its own arc in nearly every state, and "periapsis" and "ascending node" lay on each other near ω = 0 and 360°. All names now stand outside what they name.
- Caption: "round the equator" → "around the equator", "the node line" → "the line of nodes" (the lesson's word).

**Recomputed.** First state: T 5 h 35.7 min, shift 84.15°, the point below the spacecraft 41.6° N, 88.1° E, all as drawn. `perifocalToInertial` at i = 180° puts periapsis at longitude Ω − ω.

## kepler-anomalies (keplers-equation)

**Looked at.** First state, sweep, 15 further states wide, 4 on a phone.

**The step counter.** True at every setting: it starts from the lesson's E₀ = M + e sin M and counts until E is within 10⁻¹⁰. At most 4 steps are needed up to e = 0.76, 5 from 0.77, 6 at 0.90. The lesson now says this too (line 186: no more than four up to about 0.75), so nothing is left to change on either side.

**Wrong, and fixed** (`kepler-anomalies.tsx`):
- The letters M and E left the drawing when their points were at the bottom of the circle. The drawing now leaves them 22 px.
- "center", "focus" and "ν" were crossed by the arcs and lines once the angles passed 180°. The lettering now interrupts the lines.
- Caption: "going round the dashed circle", "creeps round apoapsis" → "around".

**Recomputed.** e = 0.6, a quarter of the period: M 90.0°, E 119.8°, ν 147.7°, 3 steps. e = 0.9, 5%: E 64.6°, ν 140.1°, 5 steps.

## hohmann-transfer (orbital-maneuvers)

**Looked at.** First state, sweep, all four presets, 12 further states wide, 4 on a phone, during the coast and after arrival.

**Wrong, and fixed** (`hohmann-transfer.tsx`):
- Going down to a low orbit the phase angle was unreadable: its arc and number were drawn on the Earth's disk under the target. The arc now runs just outside a target circle that is too small to hold it.
- "Δv₁" and "Δv₂" lay on the dashed ellipse, the circles and the target. They now stand on the outer side of their arrows.
- With equal altitudes the figure drew two burns and said "both burns prograde" beside Δv = 0. It now says "same orbit, no burns" and draws none.
- The line "transfer: a = …, e = …" ran into the outer circle (on a phone in every state); now two lines.
- The caption asks the reader to push the outer orbit past 15.6 times the inner radius, but the ratio was nowhere to be read. It's now printed at the upper right ("outer / inner radius: 6.22").
- Caption: the target "must start ahead of you by the phase angle" is false when the figure prints a negative angle; added "(behind you, when that's negative)".

**Recomputed.** 400 km → GEO 2.397 + 1.456 = 3.854 km/s, 5.29 h, 100.4°; GEO → 400 km 25.2°; 400 → 200 km 0.058 + 0.058 km/s, −4.1°; Moon distance 3.082 + 0.829 km/s, 114.7°. The total peaks at a ratio of 15.58 (4.112 km/s) and is 3.898 at the end of the slider.

## launch-window-globe (launch-windows)

**Looked at.** First state, sweep, 6 further states wide (both windows, i = latitude, i = 90°, i = 0 at the equator, i below the latitude), the sweep on a phone (taken before the caption was changed).

**Wrong, and fixed** (`launch-window-globe.tsx`, caption): "twice a day, once heading north-east and once south-east" is false for i ≥ 90° (the figure itself then says 0.0° N, or 191.4° S) and for i equal to the latitude (once a day, due east). Now: "twice a day, once northbound and once southbound, as long as the inclination is above the latitude. Then set it below, and the pin's path no longer meets the hoop." These are the words of the Heading readout.

**Recomputed.** 28.5° N, 51.64°: windows at 25.45° and 154.55° from the node, 8.58 h and 15.35 h apart, azimuths 44.9° and 135.1°. As shown, and as the lesson has them.

## cw-relative-motion (rendezvous)

**Looked at.** First state, sweep, all three starts, each burn, several burns in a row; after the edit 6 states wide and 4 on a phone.

**Wrong, and fixed** (`cw-relative-motion.tsx`):
- "V-bar · direction of flight" lay on the station in two of the three starts and on the path after most burns. It now takes the free place beside its axis that is nearest the middle.
- On a phone, "1 km lower": the scale bar's "10 km" and the note at the lower right ran into each other. Now one above the other.
- After four orbits the burn buttons did nothing without saying so, and the play button offered "Resume" for what starts over. They're now disabled, and it says "Replay".
- The scale bar prints thousands with a comma.

**Recomputed.** An independent integration of the equations of motion after a 0.5 m/s prograde burn gives x = +1.157 km, y = −11.148 km after 1.3 orbits, the same as the closed form; drift 8.3 km per orbit, as drawn; the fly-around's half-length 1.77 km.

## sun-sync-designer (perturbations)

**Looked at.** First state, sweep, 7 further states wide, 5 on a phone.

**Wrong, and fixed** (`sun-sync-designer.tsx`):
- Caption: "other inclinations make the plane drift, mostly the wrong way" (half of the slider drifts the right way) → "below 90° the plane drifts the wrong way, to the west"; "goes round" → "goes around"; "node line" → "line of nodes", the lesson's word.
- On a phone "Sun-synchronous +0.9856°/day" ran across the curve, with the marker's label on the same line. The label is now "Sun-synchronous"; the marker's label, which repeated the first readout, is gone.
- "z = 1500 km" → "1,500 km".

**Recomputed.** Sun-synchronous inclination 96.33° (200 km), 97.03° (400), 98.19° (700), 101.96° (1,500). 700 km at 60°: −3.460° a day; 200 km at 45°: −6.324; 1,500 km at 100°: +0.826.

**Left.** At exactly 0° and 180° the figure still draws a line of nodes, where there is none.

## constellation-viewer (orbit-zoo)

**Looked at.** First state, sweep, 9 further states wide, 5 on a phone.

**Wrong, and fixed** (`constellation-viewer.tsx`):
- The latitudes 30°, 0° and −30° were hidden under the satellites. They're now drawn last, on a rim of paper.
- The orange satellite, its dashed circle and its curve were explained nowhere. Caption: "One satellite is drawn in orange, with its footprint (dashed) and its ground track over the next orbit."
- "Mean satellites in view" is true only over the covered part → "In view where covered".
- Commas in the spoken description.

**Recomputed** with an independent count. Starlink: footprint 8.45°, 941 km, 87.6% covered (the figure's cells: 87.9%), 9.80 in view. GPS 66.3°, 100%, 7.18. GEO 71.4°, 91.1%, 1.12. The caption's promise holds: holes open below about 20 planes and above a mask of about 34°.

## porkchop-plot (lamberts-porkchop)

**Looked at.** First state, sweep, all windows, real orbits in 2026 and 2033, 3 states on a phone.

**Wrong, and fixed** (`porkchop-plot.tsx`):
- **A click or an arrow key in the blank corners chose dates with no transfer, down to a flight of −80 days.** Only cells that hold a solution can be chosen now, and the caption says why the corners are blank ("Flights under 60 or over 520 days are left blank.").
- The "dashed blue line" between Type I and II was solid and jagged with real orbits. It's now one smooth dashed line, where r₁ × r₂ changes sign.
- The colored cells ran out over the frame and overlapped into a mesh. Now clipped, on whole pixels. (On many screens the mesh was still there: see "Found later".)
- The names of the flight times were struck through by their own lines, and the names of the planets lay on the orbits. Both now stand clear, on a rim of paper.

**Recomputed.** Every best cell, flown with an independent integrator, arrives at Mars. Circular orbits: C3 8.68, v∞ 2.65. Real: 2026 9.15 / 2.71, 2028–29 8.93 / 3.30, 2031 8.24 / 5.53, 2033 7.81 / 4.38. The lesson's cell: C3 10.20, v∞ 3.93 (the lesson has 3.94, with 1.524 AU). The problem `pick-a-launch-period` is true.

## lagrange-points (three-body)

**Looked at.** First state, sweep, 7 further states wide while playing, 4 on a phone.

**Wrong, and fixed** (`lagrange-points.tsx`):
- The green contour through L3 broke into dashes at small μ, while the caption keeps "dashed" for the particle's level. It's now followed along rays. (That level was itself drawn solid: see "Found later".)
- The slider and the readout showed different values of μ (0.0121 and 0.0122 for 0.01215). Both now show four figures.
- "L1" and "L2" ran into each other at small μ, and all names lay on contours. L1 and L3 are now named on the left, L2 on the right, on a rim of paper.

**Recomputed.** Earth–Moon L1 0.1509 a = 58,000 km, L2 0.1678 a = 64,500 km, as in the lesson's table. Near L4, Earth–Moon and Sun–Jupiter stay, Pluto–Charon escapes after 3.1 revolutions. No particle rises above its starting level.

**Left.** Near L4 the faded region is too thin to see.

## ins-drift-growth (inertial-navigation)

**Looked at.** First state and sweep, wide and on a phone. Nothing wrong, nothing changed. **Recomputed:** tactical 1.765 + 1.711 = 3.48 km; consumer 17.7 + 171 = 189 km; navigation 88.3 + 17.1 = 105 m.

## upper-stage-guidance (ascent-guidance)

**Looked at.** First state and sweep, wide and on a phone; again after the edit, with 60% thrust.

**Wrong, and fixed** (`upper-stage-guidance.tsx`): on a phone the outcome "propellant ran out: 171 km × 200 km" broke in the middle of the orbit → "171 × 200 km".

**Recomputed** over both sliders: nominal 362.7 s with 3.26 t left; closed loop 431.9 s, 199.9 × 200.3 km, 2.43 t; open loop 423.8 s, perigee −654 km. Every sentence of the lesson about the figure is true.

## suicide-burn-lander (powered-descent)

**Looked at.** First state, sweep, about a dozen further states wide, 4 on a phone.

**Wrong, and fixed** (`suicide-burn-lander.tsx`, `_gnc1-lander.ts`):
- **The caption's instruction could not be carried out.** "Slide the ignition altitude until it stops exactly at the ground": a soft landing allows less than a meter, and one position of the slider is several, so for the Falcon 9 no position at any throttle gave one. The slider now stops on the ideal altitude when it comes within 1.6% of it, or steps across it with an arrow key.
- At 40 to 55% throttle the figure said "Too late" of the Falcon 9 beside "Ideal ignition altitude: none". Now "Too little thrust to stop: hits at …".
- Caption: "near empty" → "at its 25.6 t dry mass", as asked, and "(here 32 t at ignition)" added. The figure's own numbers: 32 t at ignition, 4.1 t burned, 27.9 t at touchdown, the lesson's "about 28 t".
- Lit high up, the falling curve left the plot at 312 m/s while the outcome said 448. The speed axis now follows.
- The fall began with a visible corner (even steps of height; now of speed). On a phone "ideal: 1.75 km" was crossed by its own curve; it's now "ideal", since the readout gives the number.

**Recomputed.** Ideal 1,751.8 m at full throttle and 4,136 kg; 2,508 m at 80%; 4,363 m at 60%; none below. T/W at ignition 2.69; 1.35 at 25.6 t.

**Left.** The test rocket may hover down to 1,200 kg, though below 1,223 kg its lowest thrust exceeds its weight. At 50 and 55% its ideal altitude (975 and 499 m) is beyond the slider's 400 m; the readout gives it.

## polynomial-divert (landing-guidance)

**Looked at.** First state, sweep, 7 further states wide, 5 on a phone.

**Wrong, and fixed** (`polynomial-divert.tsx`): "engine can do this" was struck through by the curve in nearly every state; it now stands in the lower corner the curve leaves free. On a phone "ground" lay under the pad; now at the left. Caption: "100 %", "40 %" → "100%", "40%".

**Recomputed** over both sliders. 15 s, 300 m: 93%, 81%, 19°. The end passes 100% at 13 s and less, the thrust points down at 10 s and less, the demand sags below 40% from 21 s and the plan dips below the pad from 24 s, all as the lesson says. Divert 0 → 300 m: 88 → 93%. No landing counted as good is more than 4 m off.

## bang-bang-landing (convex-landing)

**Looked at.** First state, sweep, 7 further states wide, 5 on a phone.

**Wrong, and fixed** (`bang-bang-landing.tsx`): on a phone the switch ran through "engine range"; the label now stands on the right, in the corner the curve leaves free. Caption: "100 %", "40 %" → "100%", "40%".

**Recomputed.** The optimum by the rocket equation: switch 6.73 s, 5.61 s at full thrust, 101.6 kg. Polynomial guidance: +16.7% at 15 s, the shortest time inside the band, and +47.5% at 20 s, as the lesson says.

**Left.** At 40 m/s and more with a long t_go the plan dips below the ground (15 m at 40 m/s, 53 m at 50 m/s, both at 40 s). This figure draws no altitude and doesn't say so.

## recovery-timeline (booster-recovery)

**Looked at.** All four states, wide and on a phone.

**Wrong, and fixed** (`recovery-timeline.tsx`): the caption asks "where does the propellant go?" and the lesson quotes 29 t against 10 t, but the figure showed only the total. Each burn's strip now says what it used ("boostback 29.2 t", "entry 3.2 t", "landing 6.4 t").

**Recomputed.** Droneship 14.4 + 6.0 = 20.4 t, 157 kPa, 664 km; without the entry burn 449 kPa (× 2.9), heating × 4.6, hits at 176 m/s. Return to launch site 29.2 + 3.2 + 6.4 = 38.8 t; Δv 1,656, 251 and 542 m/s. All as in the lesson.

**Left.** Return to launch site without the entry burn prints 29.0 + 8.8 beside a total of 37.9: rounding (29.04 + 8.83 = 37.87).

## For all figures

- **Commas from 1,000 up**: three places needed them (sun-sync-designer, constellation-viewer, cw-relative-motion). Everything else already goes through `formatNumber` or can't pass 1,000.
- **One test changed**: `tests/qa-fig-orbits-gnc.test.tsx` pinned the caption's "near empty"; it now pins "at its 25.6 t dry mass".
- **Molniya**: no interactive figure shows it. **The Moon's μ**: no figure of this group carries its own value; lagrange-points uses the mass ratio 0.01215, which is right.
- **Files that are not mine**: no change needed for the light theme. Two for the dark one are in `dark-orbits.md`; one in the picture tool is under "What was left at the pause".

## The last sweep (18:08 to 18:10, finished `shots.ts`, all edits in)

No faults, wide and phone: suicide-burn-lander, polynomial-divert, bang-bang-landing, recovery-timeline, upper-stage-guidance, ins-drift-growth, conic-explorer (vis-viva), hohmann-transfer, porkchop-plot, lagrange-points, cw-relative-motion. No faults wide, phone not run: equal-areas. orbit-3d: three overlaps wide, none on a phone (see the top). The rest were not swept again. I read the tool's fault lists of these runs, not their pictures.

## What was left at the pause (finished 21 December, 22:05 to 22:45)

**orbit-3d: labels on each other, and on the spacecraft.** The three overlaps were real: at the highest eccentricity ω was printed on i, and at i = 180° Ω on ω. They were not the only ones. Drawn at 12,150 settings of the five sliders, the figure had two labels on each other at 2,303 of them (19%), most often "ascending node" on "♈ x" whenever Ω is 0 or 360°, and a label on one of the dots (the node, periapsis, the spacecraft at its start) at 777. Labels are now placed one after another, and one that would land on an earlier label, on the node, on periapsis or on the arc of another angle takes its next choice: elsewhere along its arc, on the inner side, or a line lower or higher. Each letter stands square to its own arc. At the same settings 11 and 13 are left (24 in all; on a phone 16 and 13, from 2,733 and 874), 17 of the 24 with the plane of the orbit seen nearly edge-on (i = 90 or 98°, Ω = 160°). Turning the picture by 10° to one side clears all 24, to the other side 14. A spacecraft that is moving can still pass behind a letter. Nothing else in the figure changed.

**cw-relative-motion.** The dashed R-bar ran through the word "equilibrium" of the note at the lower right (`orbits-2-last-look.md`). The note now stands on a rim of paper, like the lettering of the other figures.

**sun-sync-designer.** Both labels named in `orbits-2-last-look.md` were already settled by the first reader's edit: the marker's label is gone, and "Sun-synchronous" is clear of the curve at both ends of the altitude slider, wide and on a phone.

**The last sweep** (every slider at both ends, every option, every button; I looked at the pictures as well as the list of faults): kepler-anomalies, constellation-viewer, sun-sync-designer, conic-explorer, launch-window-globe and orbit-3d, wide and on a phone, and equal-areas on a phone. Nothing is left on the tool's list. orbit-3d was swept twice: my first placement put ω on the spacecraft at Ω = 0 and 360°, which only the pictures showed; after the correction both widths were swept and looked at again.

**conic-explorer in speed mode on a phone.** At e = 0.7, 180° the number "1.62 km/s" stands below the word "apoapsis", clear of it. At e = 0.8 the apoapsis is off the drawing, the figure says so ("← apoapsis off-screen, 72,000 km"), and there is no arrow to run into.

**The tool, not a figure:** on a phone, `shots.ts` shows a playing figure at rest, after `--set "Play; wait 1500"` and under "pressed Play" in a sweep. Each picture leaves the page scrolled about 1,900 px away, and a figure's clock stops while it is off the screen. Tried in a copy of the tool, and the figures play: ``await run(`${el}.scrollIntoView({ block: "center" })`)`` before `ctl.byText`, and in the sweep before every `ctl.apply`. The bar at the top of a phone's screen then has to be made static first, as the `--slices` part already does, or it lies across the picture.

## Found later, while the dark theme was looked at (22:50 to 23:15)

Three faults, the same in both themes. Neither reader had seen them.

**constellation-viewer and porkchop-plot: a mesh over the maps.** The colored cells met on whole CSS pixels. That leaves no seams only where the canvas has a whole number of its own pixels to each of those, and `useCanvas` stops at 2.5. So a phone with a pixel ratio of 3, and a desktop at 125 or 150%, still showed fine lines between the cells: a ribbed cloth over the GPS state, false grid lines beside the real ones at the highest altitude, a mesh over the best cells of the porkchop plot. The cells now meet on the canvas's own pixels.

- Old: `Math.round(…)` for the edges of a cell
- New: `snap(…)`, with `const scale = ctx.getTransform().a; const snap = (v: number) => Math.round(v * scale) / scale;`

Old and new compared at ratios 1, 1.25, 1.5, 2 and 3: identical at 1; no seams before or after at 2, where a few cell edges move by one canvas pixel; the seams are gone at 1.25, 1.5 and 3.

**lagrange-points: the "dashed" level was solid.** The contour is made of hundreds of separate pieces, about as long as one dash (3.5 to 5 px), and each started the pattern anew, so no gap could be seen. Released near L1, as the lesson asks, the particle's level all but coincides with the orange contour through L1, and as a solid line it hid it. The pieces are now joined end to end (`joined`): the line is dashed, as the caption says, and the orange one shows in its gaps. On 1,512 levels, over nine values of μ, the joined lines hold exactly the pieces of the contour.

**porkchop-plot, caption:** "Planets are circular and coplanar unless you switch on real orbits" → "The planets' orbits are circular and coplanar unless you switch on the real ones".

The three figures were swept again after this, wide in both themes and on a phone: nothing on the tool's list, and the pictures I opened are right. The readouts have not changed.

**Checks** (23:11, after the last edit to a figure): typecheck clean; `bun test tests/widgets.test.tsx tests/qa-fig-orbits-gnc.test.tsx tests/qa-widgets-a.test.tsx tests/qa-widgets-b.test.tsx tests/launch-window.test.ts`: 142 pass, 0 fail.
