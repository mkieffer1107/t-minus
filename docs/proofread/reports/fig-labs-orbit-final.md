# fig-labs-orbit: the orbit, ascent and GPS simulators, by eye and in the dark

Briefs 8 and 10. Finished 21 December 2026, 23:25. All five figures are done, model and picture, in both themes: `orbit-mission-planner`, `orbit-sandbox` (three missions), `ascent-lab`, `gps-flatland`, `gps-solver` (three views). 39 faults fixed, numbered below. Nothing is half made.

My edits are in `src/widgets/labs/`: `orbit-mission-planner.tsx`, `orbit-sandbox.tsx`, `ascent-lab.tsx`, `gps-flatland.tsx`, `gps-solver.tsx`, `_gps-model.ts`, `_gps-jax.ts`; and in `tests/gps-lab.test.ts` (three new tests). No prop, file name or `auto:` report was changed.

**Checks after the last edit:** `bun run typecheck` clean. `bun test tests/gps-lab.test.ts`: 13 pass, 0 fail. With `widgets`, `orbit-lab`, `orbit-apsis-burn`, `ascent-lab`, `ascent-verdict` and `qa-labs`: 169 pass, 0 fail.

**Sweeps with `shots.ts`:** 0 suspected faults in every one.

| Figure | wide | phone | dark (wide) |
|---|---|---|---|
| orbit-mission-planner | 16 states | 16 | 16 |
| orbit-sandbox | 90 | 90 | 90 |
| ascent-lab | 54 | 54 | 54 |
| gps-flatland | 10 | 10 | 10 |
| gps-solver | 55 | 55 | 55 |

Two of them came before a last small edit: `ascent-lab` on a phone (then the color of one bar segment changed), and all three of `gps-flatland` (then the place of one label changed). What I looked at after that edit is in the figure's section.

"Walked" below means that I set the states with my own script, dragging with a real mouse, and compared the readouts. "By eye" means that I opened the picture.

A warning about walks: the page reloads when anyone saves a shared file, and a figure then goes back to its first state without a word. It happened in two of my dark walks. I found it by comparing the readouts with the light walk, and repeated both.

## orbit-mission-planner

**States looked at.** 16 states wide and on a phone: departure days 0, 280, 300, 330, 500, 1080 and 1200, v∞ from 0 to 6 km/s, before, during and after the flight, with the strip. Then Launch, Pause, Resume, the end of a 600-day flight, Fly again, Back to the pad.

**Wrong, and fixed**
1. **A launch said at once that it had missed Mars "on day 0"**, with "Time of flight 0 days". At 2.94 km/s that is 292 of the 1,201 departure days: the ship is nearest to Mars at launch and only falls behind. `atEdge` now covers both ends of the search, the flight runs its 600 days, and the message is the one for no pass.
2. The message ran past the frame (10 px wide, 66 px on a phone) and over the day counter. Old: "Missed: closest pass X from Mars on day N of the transfer. Adjust the day or v∞ and try again." New: "Missed by X on day N of the transfer. Adjust the day or v∞." The 600-day message lost "and try again" too.
3. "Mars at closest approach" was struck through by the orbit and cut off on a phone. Now "closest approach", outlined, and hidden while Mars itself is there.
4. "Earth" and "Mars" were struck through by their orbits or ran into the lines of text. They stand outside the orbit and clear of the text.
5. The φ label ran into its own arc when it stood beside the Sun. It stands farther out there.
6. The path crossed the status line and the lines at the bottom. Outlined.
7. Caption: "The strip below shows" → "The strip under the orbits shows" (the caption is below the strip).
8. The strip's "arrival" label lay on the curve. It is at the left end.

**Recomputed** (model and hand agree): Hohmann v∞ 2.9447 and 2.6489 km/s, 258.87 days, φ 44.34°; sphere of influence 577,227 km; synodic period 779.95 days. At 2.94 km/s day 300 passes 169,503 km from Mars after 260 days. At 4 km/s day 306: 398,552 km, 155 days. At 5 km/s day 311: 70,116 km, 129 days.

**Dark:** right. The Sun is the brightest thing, the planets keep their hues.

## orbit-sandbox

**States looked at.** Wide: free flight 18 states, mission A 9 (targets 1,000, 5,000, 20,200 and 35,786 km, flown to the end), mission B 11 (the lab's rendezvous, 5° behind, 10° ahead, the push forward that opens the gap). Six states of each on a phone. By eye on a phone I did not reach the geostationary end, the finished rendezvous or the reentry.

**Wrong, and fixed**
9. With an apsis at the top or bottom its label lay on the marker and the orbit. It is written inside the orbit (26 units in, where 22 was suggested: 26 clears the Earth's edge).
10. "target" lay on "Ap 400 km" and on the "planned" line. It is inside the orbit.
11. Paths ran through the status lines, the apsis labels and the strip's lettering. Outlined, except on the Earth's disc, where an outline would show.
12. Free-flight caption, untrue with Euler: "(it changes only when you burn)" → "(with the exact Kepler propagator it changes only when you burn)".
13. Mission B caption: "The strip below shows you" → "The strip under the main view shows you".
14. Scale bar of the strip: "25.0 km" → "25 km".

**Recomputed.** 100 m/s prograde → 765 km; radial ±300 m/s → 145 × 676 km, −29.389 MJ/kg. Mission A ideals 319, 1,723, 3,419 and 3,857 m/s. Mission B: 21.5 m/s back, then forward one lap later, closes 354 km to 131 m. The strip's relative speeds (68.6, 238 and 471 m/s) are those of the Clohessy–Wiltshire equations.

**Dark:** right in all three missions.

## ascent-lab

**States looked at.** 22 states wide and on a phone: kicks 0, 0.5, 2, 3.5, 4 and 8°, payloads 5, 15 and 22 t, the three views, the five time histories, both colorings of the map. Change 1 of the first report (the tone of a crash) was already in the file.

**Wrong, and fixed**
15. Phone: "stage 1" ran into the swatch of "stage 2". Moved.
16. The dashed curve had no name. Old: "true scale · dotted line: 100 km". New: "true scale · dotted: 100 km · dashed: final orbit", the last part only when that orbit can be seen.
17. Curves ran through the names of the events. The plot has 22% of headroom.
18. Ledger: "course figure ≈ 9.4 km/s" touched the scale under it, and the scale stopped at 10 km/s although bars reach 15.6. More room, ticks to 14 km/s.
19. "final speed" did not fit a narrow segment. A name appears only where it fits.
20. Map legend: "fewer losses" → "smaller losses". With no orbit on the map it said "(0–1 m/s)"; now "orbits only: none of these designs reaches orbit". "ring: your design" was missing from the perigee coloring.
21. Numbers parted from their units at line ends in two notes. Kept together.
22. Back-pressure and final speed were two greens side by side, hardly told apart, worst in the dark. Back-pressure is gray (`C.s3` → `C.muted`). Looked at in both themes, wide.

**Recomputed.** Kick 2°: 352 × 448 km, losses 2,062 m/s, MECO at 89 km, 2.68 km/s and 35.3°. Kick 3°, θ₂ 28°, level-off 400 s: 157 × 643 km, losses 1,500 m/s. 65 of 399 designs reach orbit with 15 t, 81 with 5 t, none with 22 t. No fault in the lesson.

**Dark:** one fault, number 22. Otherwise right: both map colorings are strongest where they should be.

## gps-flatland

**States looked at.** 21 states wide, on a phone and in the dark: guesses 0 to 50 km, noise 0 to 5 km, three and four transmitters, transmitters dragged to the edges, onto the receiver, onto each other and all to one side. After the last edit (29) all 21 again wide in both themes, with nine more guesses wide and on a phone.

**Wrong, and fixed**
23. **Model: the best fit was often not the best point.** The search started from one place and could stop in a wrong dip. With all transmitters dragged to the left, the *right* guess showed a miss of 18 km, with the cross 282 km away. In 840 random layouts 172 fits were not the lowest. `flatFit` now starts from several places: 0 of 840 wrong, 0 of 8,000 miss the receiver. New test.
24. Readouts of "8.2 × 10⁻¹⁵ km". Rounded to 10 m, so a perfect fit says 0.
25. Circles ran through every label. Outlined in the color of the ground.
26. A transmitter's name left the frame at the top edge. There it goes below.
27. The revealed receiver hid the cross. The cross is on top, and "best fit" keeps clear of the receiver and the edge.
28. Caption, untrue: "Then switch on range noise, or use four transmitters, and watch the meeting point smear." Either alone smears nothing: three circles always meet somewhere. New: "Then switch on range noise with four transmitters, and watch the meeting point smear."
29. In the starting layout the cross was printed over "receiver" at guesses of 12 to 18 km. The name is now below the receiver, on the side away from the cross.

**Recomputed.** The circles meet at 23.4 km = 78.05 µs. The miss is 18.3 km at a guess of 0 and 25 km at 50.

**Dark:** right.

## gps-solver

**States looked at.** Solver 23 states, geometry 16, Monte Carlo 17, wide and on a phone: every iterate, noise 0 to 10 m, four to eight satellites, the clock left out, satellites spread, bunched, on top of each other and all at one elevation.

**Wrong, and fixed**
30. **Skies that cannot give a fix looked as if they did.** The Monte Carlo showed an RMS of "0 m" or a false 5 m cloud, and a "converged" fix was green. Now no fixes are run, the measured RMS is a dash, the fix is red, and the message "HᵀH is (almost) singular" shows in all three views (it was only in the geometry view).
31. Model: with all satellites at one elevation every DOP came out of rounding error. Height and clock are lost there, but the horizontal position is not: HDOP is 1.15. A term of 10⁻¹⁰ on the diagonal, in both engines, gives that. Two new tests.
32. **Releasing a satellite could leave the cloud of the sky one move earlier**, beside the new sky.
33. Rounding error was shown as a length ("3.64 × 10⁻⁶ mm") and drew full-length residual bars. Under a micrometer it is 0.
34. Error plot: four of the six ticks had no name. All have.
35. "60°" lay under satellite G1 in the first state. The ring labels are on the east axis.
36. A satellite near north covered the N with its name.
37. "up error −6,400 km" was larger than the total error, 6,370 km, and ran into the ring of ticks. Three figures, on two short lines.
38. In the heading "Residuals ρᵢ − ρ̂ᵢ" the hat stood over the subscript. Set as a formula.
39. "σ" wrapped to a line of its own in the slider's label.

**Recomputed** in Python from the definitions: GDOP 4.64, 3.91, 3.24, 3.14, 2.32 for four to eight satellites; iterates 6,371 km, 1,299 km, 42.8 km, 56.2 m, 7.7 m; without the clock 89.11 km; c·b 64.2 km = 214.15 µs; Monte Carlo 4.22 to 4.70 m against 4.53 m. No fault in the lesson.

**Dark:** right in all three views.

## For other files

**Done.** The rule is in, and twelve charts with a named line were looked at with it, among them `rocket-equation`.

1. `src/widgets/lib/widgets.css`, after line 435 (`.w-plot-note { font: 500 10.5px var(--font-ui); }`), add:
   ```css
   .w-line-note { paint-order: stroke; stroke: var(--bg); stroke-width: 3px; stroke-linejoin: round; }
   ```
   A reference line still runs through another line's name: Max-Q through "Stage 2 burnout" (ascent lab, kick 3.5°) and against "Impact" (4°). `.w-marker-label` has this outline already. I tried it in the page, not in the file, on `ascent-lab` in the light theme only, and it cures both. It reaches every plot with a named line, and the label in `propulsion/rocket-equation.tsx` line 64; I have not looked at those. Do not put it on `.w-plot-note`: names of shaded bands have that class too, and the outline would show on the tint.

No lesson needs a change.

## Left

- **Settled later the same day.** `orbit-sandbox.tsx` line 401: a Δv near 2,400 m/s, which mission A needs, was slow to set. One pixel of the slider is about 130 m/s, and "+" moved 1 m/s. "+" and "−" now repeat while they are held (`StepButton` in `src/widgets/lib/controls.tsx`), and the step of the lab says how to use them.
- `ascent-lab.tsx` line 544: thin loss segments have no name in the bar. The table under it names them.
- `ascent-lab.tsx` line 396: the dashed orbit starts up to 1° above the ground.
- `gps-solver.tsx` line 96: the dashed ring at 5°, where satellites stop, has no name.
- `gps-solver.tsx` line 363: `gps-converged` also ticks when a sky without a fix "converges". Auto reports must not change.
- `gps-solver.tsx` line 269: with no fix, the empty panel keeps its scale ("±0.3 m").
- `src/widgets/lib/Plot.tsx`: a tick of five characters at the right end ("1,200") reaches almost to the edge of the drawing. Not cut off.
