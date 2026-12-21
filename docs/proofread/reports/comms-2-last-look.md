# comms-2: last look

Read as finished pages (desktop pictures, then the phone ones), then one variant of every problem worked out before looking at its solution. Files: `content/12-comms/09-deep-space-network.md`, `10-laser-physics.md`, `11-optical-comms.md`, `12-gnss.md`, `13-lab-gps-solver.md`, `14-satellite-networks.md`, `glossary-comms-3.yaml`, `glossary-lab-gps.yaml` and the drawings of those lessons. Written as I go; a lesson with no section here is not finished.

## Where I stopped (21 December, 18:10, paused at the owner's request)

**Read to the end, corrected and checked:** `deep-space-network`, `laser-physics`, `optical-comms`, `gnss`. Each passes `bun run check --lesson <id>` with 0 errors and 0 warnings. No file is half made.

**Not started (nothing read, nothing changed):**
- `lab-gps-solver`: `content/12-comms/13-lab-gps-solver.md`, from line 1.
- `satellite-networks`: `content/12-comms/14-satellite-networks.md`, from line 1. This is the lesson the learner's question about Starlink is really about, so it still needs the most careful reading of the batch: is each step from "a satellite overhead" to "packets crossing the network" explained where it is first needed?
- `glossary-lab-gps.yaml`.

**Partly done:** `glossary-comms-3.yaml`. The entries of laser-physics, optical-comms and gnss are read and right. Of the satellite-networks entries only the numbers in "spot beam" and "propagation latency" are checked; the rest should be read with the lesson.

**What I was about to do next:** open `pages/lab-gps-solver/page-01.png` beside `13-lab-gps-solver.md`. Four things are already known, from measuring every display formula of the two lessons at phone width (358 px). They are not changed yet:
- `13-lab-gps-solver.md`, line 242: HDOP, VDOP, PDOP and GDOP stand in one formula 831 px wide, so on a phone three of the four are off the screen. Give each its own line (`\begin{aligned}`, with `$$` on lines of its own). Line 259, the example's three values, is the same case (540 px).
- `13-lab-gps-solver.md`, line 232: on a phone the last exponent of $WW^\mathsf{T} = \dots = (H^\mathsf{T}H)^{-1}$ is cut, and it reads as $H^\mathsf{T}H$. Two lines, as now in gnss.
- `14-satellite-networks.md`: line 396 ($v_a$ and $v_c$, 545 px in a 318 px box, $v_c$ is lost), line 279 ($C$ and $\eta$, 494 px, the second equation is cut), line 207 ($t_\text{fiber}$ and $t_\text{LEO}$, 400 px).
- `14-satellite-networks.md`, solutions of `pass-duration` (line 182) and `deorbit-propellant` (line 437): the result is off the screen; the answer is printed above it, so this matters less.

To pick it up cold: read `docs/proofread/briefs/9-last-look.md`, then go on from the first item under "Not started". The page pictures are in the scratch folder of the session that made them; if they are gone, `docs/proofread/tools/shots.ts` makes them.

## deep-space-network (read to the end)

**Changed (4).**
- `deep-space-network-doppler-ranging.svg`: the spacecraft's dish opened toward its own body, away from the Earth. It now faces the station. Nothing else in the drawing changed.
- $G/T$ at 20 K: "≈ 74.3 − 10 log₁₀ 20 = 74.3 − 13.0 ≈ 61 dB/K" → "= … = 61.3 dB/K". With 61 the next two sentences didn't check (61 − 49.7 is 11.3, not 11.6 dB; 61 − 14.6 is 46.4, not "about 47"), and the calculator figure under it shows 61.3.
- Table in "Rate falls as 1/r²": on a phone the last column, the data rate, which is the point of the table, was wholly off the screen. Headers "Distance (AU) | Example | One-way light time | Data rate for this transmitter" → "Distance | Example | Light time | Data rate", with "AU" in the cells; the sentence before it now says "The light time is for the trip one way, the distance times 8.3 minutes per AU, …". Drawn at phone width: 342 px, fits.
- "Every telemetry value is stamped with the *time it was sent*. The time the DSN receives it and the time the engineers react to it both differ from that by the light time" → "stamped on board with the *time it was measured*. The DSN receives it at least one light time after that, and the engineers react to it later still". A recorder may hold the data for hours, and the engineers do not react one light time after sending.

**Problems.** All seven worked and right.

**Left.** The heading "Rate falls as 1/r²" uses $r$ where the lesson writes $d$ (headings may not be changed).

## laser-physics (read to the end)

**Changed (5).**
- After the derivation box: "That last ratio deserves a number." The box is closed until the reader opens it, so "that last ratio" pointed at nothing. Now "So in thermal light, stimulated emission goes on at $1/(e^{h\nu/kT}-1)$ times the rate of spontaneous emission, and that ratio deserves a number."
- Same paragraph: "in ordinary thermal light, an excited atom is some $10^{13}$ times more likely…" → "at room temperature an excited atom…". The very next sentence gives a few percent for a lamp's filament, which is thermal light too.
- "Getting more atoms up than down": $N_1$, $N_2$, $g_1$, $g_2$, the two $B$s and "Einstein's first relation" were defined only inside the closed box. The paragraph now says what each is, and gives the relation, $g_1B_{12} = g_2B_{21}$.
- Same place: the equality with three parts takes two lines. On a phone it was cut at "= $B_{21}$", which reads as if it ended there.
- Four-level laser: "$E_1$ drains into $E_0$ about as fast as it fills" → "an atom that lands in $E_1$ drops on into $E_0$ almost at once". Every level drains as fast as it fills once the laser runs steadily, the full one as well; what keeps this one empty is that it drains quickly.

**Problems.** All eight worked and right.

**Not my file.** `src/widgets/comms/laser-pump-threshold.tsx`, the desktop label of the lower level, has the same slip (exact change at the end).

## optical-comms (read to the end)

**Changed (10).**
- "Weather, diversity and where it flies": the lesson described Starlink without naming it ("the satellites of the largest low-orbit broadband constellation", "one shell of such a constellation"). Now "the satellites of Starlink, the largest low-orbit broadband constellation, carry…" and "Take its first [[orbital-shell|shell]], 72 orbital planes with 22 satellites in each, at 550 km". Starlink is named in four lessons before this one, orbit-zoo gives the same 72 × 22 for its first shell, and "shell" was not explained here.
- Recap: "Between satellites there is no atmosphere, which is why laser crosslinks in broadband constellations, together with deep-space demonstrations, are where optical links are used." The light from deep space does come down through the atmosphere, so the reason holds for one half only. Now "…which is why laser crosslinks are already routine in broadband constellations. From deep space, optical links are at the stage of demonstrations."
- Same section: "Turbulence makes trouble of a milder kind" → "some trouble". Milder than the clouds, which come three sentences later.
- Caption of the drawing with the two spots: "to scale at the Earth" and an orange dot on the Earth that would be 360 km wide at that scale (the spot is 7.6 km). Added "(the two dots only mark places; to scale they'd be too small to see)".
- `photons-per-bit`, solution: both lines were joined by "=" and were off by up to six units in the last figure printed. The areas and radii have four figures now, the results are joined by ≈, and the last one has two figures. The answer is untouched. (`arith.ts` passes this problem because it does not look at a result with a full stop after it inside the formula; see the end of this report.)
- Five formulas take two or three lines, because on a phone their result or their second equation was off the screen: the photon rate and $n_b$, the received power in the worked example, and the ones in the solutions of `photons-per-bit` and `pointing-loss`. Nothing in them changed.

**Problems.** All eight worked and right.

## gnss (read to the end)

**Changed (10).**
- `gnss-clock-circles.svg`, right half: the text, the caption's alt text and the argument all speak of the small triangle that the three circles leave around the receiver, but the arcs of beacons 1 and 3 stopped before they met, so there was no triangle. Both arcs go on to their crossing now (same circles, only longer). Checked in a picture: closed, and clear of the labels.
- Opening: GPS gives a position "to within a few meters", and two paragraphs later "to within the width of a car", which is under 2 m. → "the length of a car". The lesson's own budget comes to 4.3 m of ranging error.
- "Overhead there are about 30 satellites" → "Around the Earth". About ten are overhead at any one place.
- "Two circles […] would still cross somewhere however wrong the clock was" → "with the clock wrong". With a clock far enough off they don't meet.
- PDOP: the formula wrote $(G^\top G)^{-1}$ out three times and was 650 px wide; on a phone the second equation, $\sigma_\text{pos} \approx \text{PDOP}\times\sigma$, which the rest of the lesson uses, was off the screen. Now "Writing $Q$ for $(G^\top G)^{-1}$", $\text{PDOP} = \sqrt{Q_{11}+Q_{22}+Q_{33}}$, and the second equation under it. The lab uses the same $Q$.
- $WW^\top = \dots = (G^\top G)^{-1}$ on two lines: on a phone the last exponent was cut off, and the result read as $G^\top G$.
- Four more formulas whose result was off the screen on a phone take two lines: $C/N_0$, the sum of the two variances, UERE, and the 45.7 µs/day. Nothing in them changed.

Recomputed and right: every number in the text, the table, the drawings and the captions, and the two positions of the beacon figure quoted in the text (0.17 and 2.1 units, from the figure's own code).

**Problems.** All seven worked and right.

**Left.** In "Hearing a signal below the noise" the reader can try −17 dB + 43 dB = 26 dB against the 28.5 dB of the budget. The noise was counted over 2 MHz and the gain is for 1.023 MHz (3 dB), less half a decibel of rounding. Both numbers are right; one sentence could say so, if the owner wants it.

## Changes wanted in files that are not mine

- `src/widgets/comms/laser-pump-threshold.tsx`, line 80: `"lower level: drained as fast as it fills"` → `"lower level: drains at once"` (the phone label beside it already says this; the reason is under laser-physics).
- `docs/proofread/tools/arith.ts`, line 111: a result followed by a full stop inside the formula (`= {{x}}\,\text{W}.$$`) is silently not checked, so "ok" can be wrong. Old: `if (/\s/.test(ch)) { i++; continue; }` New: `if (/\s/.test(ch) || (ch === "." && !/^\.\d/.test(s.slice(i)))) { i++; continue; }`. With this change (tried in a copy; the tool itself is untouched) the six lessons of this batch show nothing real beyond the one problem corrected above; the other batches have not been run again with it.
