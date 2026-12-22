# comms-2: last look

Read as finished pages (desktop pictures, then the phone ones), then one variant of every problem worked out before looking at its solution. Files: `content/12-comms/09-deep-space-network.md`, `10-laser-physics.md`, `11-optical-comms.md`, `12-gnss.md`, `13-lab-gps-solver.md`, `14-satellite-networks.md`, `glossary-comms-3.yaml`, `glossary-lab-gps.yaml` and the drawings of those lessons. Written as I go; a lesson with no section here is not finished.

**This batch is finished (21 December 2026):** all six lessons, their drawings and problems, and both glossaries are read and corrected, and `bun run check --part comms` gives 0 errors and 0 warnings.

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

## satellite-networks (read to the end, with the facts about Starlink checked against sources of December 2026)

**Changed (16 places in the lesson, one drawing, one glossary entry).** The ones that were wrong come first.

- *Capacity and the number of satellites* (end of the example "Capacity of a cell"). Old: "The capacity per area is set by the spectrum and the cell size, however many satellites there are. Adding satellites helps in only two ways". That is true only of a cell that has a beam on it all the time, and orbit-zoo says the opposite twice (a satellite "can carry only so much traffic", "a capacity that grows with the number of satellites"). With the example's own numbers: a footprint of 940 km radius is 2.77 million km², so 12,200 cells of 227 km²; at 1.5 Gbit/s each that is 18,000 Gbit/s, and a V2 Mini sends about 96 Gbit/s, enough for 64 cells. New: the formula takes for granted that the cell has its beam; those numbers; as long as cells wait for a beam, twice the satellites carry about twice the traffic; in a busy cell that already has its beam the formula is the ceiling, and the two ways (a) and (b) stand as before. The recap and one clause of "What limits it" ("so a satellite can light only so many cells at once") now agree with it.
- `sky-vs-fibre-self` (self-graded, no number): the question asks when "twice as many satellites, twice the speed" is roughly true *and* when it isn't, but the model answer and the rubric gave only the second half. The first half is added in front (true while cells wait for a beam); the old text is kept behind it. The rubric has four points.
- *Handover.* "a terminal has to change satellites every few minutes at most" said the opposite of what was meant → "at least every few minutes" (the glossary entry had the same slip). The drawn handover, new link before the old one breaks and "no packet is lost", is not what Starlink's standard terminal does. The text now calls it the ideal, and three sentences after the drawing say what has been measured: one satellite at a time, chosen afresh every 15 seconds, usually high in the sky, a few packets lost at a change.
- $\eta = \frac{C}{B} \le \log_2(1 + S/N)$, right after $C = B\log_2(1+S/N)$, contradicts itself, since $C/B$ *is* the logarithm → $\eta \le \frac{C}{B} = \log_2(1+S/N)$.
- Mars: "3 to 22 light-minutes away, one way", then "Waiting twenty minutes or more for every acknowledgment". The round trip is 6 to 44 minutes, and the text now says so (the error-correction lesson has the same 6 to 44).
- Friis equation for a phone: "The only factor left to work with is $G_r$", but the wavelength had not been accounted for. Now "the distance is fixed by the orbit, and the wavelength by the phone".
- Drawing `satellite-networks-capacity.svg`: "spot ≈ (70λ/D) h" had no degree sign, and as written it is off by a factor of 57 → "(70° λ/D) h". Checked in a picture.
- Recap: usable "for about 4.5 minutes" → "for at most about 4.5 minutes" (orbit-zoo's recap says "at most" too).
- "That station is a gateway station" → "That station is a gateway".

Facts that had aged or were loose:

- Cells "a few tens of kilometers" → "about 20 km across".
- Gateway links "publicly, Ka-band" → "Ka-band, to which Starlink's newer satellites add E-band, above 70 GHz".
- The bundle protocol "has been tested on the International Space Station and in deep space" → in use on the station, and since January 2026 a regular service of NASA's near-Earth and deep-space networks.
- Direct-to-cell: "in spectrum licensed to mobile operators" → "so far in …"; the rates are "modest" → "the rates in 2026 are modest".

**Facts checked, and what they rest on.**

| Statement | Source |
|---|---|
| V2 Mini satellites are most of Starlink: 7,804 of the 9,758 in their working orbits on 21 December 2026. None of the first-shell V1.0 satellites is left at work. Third generation (V3): 52 in orbit, none in its working orbit yet | J. McDowell, planet4589.org/space/con/star/stats.html |
| First shell 550 km, being lowered to about 480 km during 2026 | M. Nicolls (SpaceX), 1 January 2026; ISPreview, 13 March 2026: 652 lowered, 972 on the way. No report found that it is finished, so the lesson's "has been lowering" stands |
| V2 Mini about 96 Gbit/s down; V3 1 Tbit/s | ISPreview and Converge Digest, quoting SpaceX |
| Cells about 20 km across; one satellite per terminal; new choice every 15 s, four in five of them above 45° | arXiv 2501.05302, 2611.13655, 2307.00402; Dagstuhl OASIcs NINeS 2026, paper 7 |
| Mask of 25° for satellites above 500 km. In 2026 the FCC allowed 20° between 400 and 500 km and 10° below 400 km | FCC DA 26-36 |
| E-band gateway links | SpaceX, February 2023; FCC, March 2024 |
| Direct-to-cell: 3 to 5 Mbit/s per beam, 5 MHz of the mobile operator's spectrum | arXiv 2506.00283; Ookla, August 2026 |
| "So far" in the operators' spectrum: SpaceX has bought spectrum of its own from EchoStar (FCC approval May 2026), but the final transfer is expected only about 30 November 2027 | EchoStar 10-Q for 30 September 2026 |
| Disposal within five years of the end of the mission | FCC 26-47, July 2026 |
| Delay-tolerant networking a regular service since January 2026 | nasa.gov, "Delay/Disruption Tolerant Networking" |

**Recomputed and right:** every other number in the text, the captions and the drawings (7.6 km/s, 95.5 min, 8.46°, 940 km, 1,120 km, 270 s, 17 km, 3.7 and 239 ms, 1,300 km, 36 and 24 ms, 227 km², 6.6 Mbit/s per km², 144 m/s, 8 kg), and the readouts of both figures. In the hexagon drawing no two neighbors share a band and every repeat is two cells away (checked by script).

**Problems.** All eight worked and right, apart from the self-graded one above.

**On a phone** (all 27 pages and the seven drawings and figures; the pictures were taken before my changes, so they show the old wording). Nothing is lost: the site now sets the wide formulas on two lines or a little smaller by itself, among them the ones first noted here as cut ($t_\text{fiber}$ and $t_\text{LEO}$, $C$ and $\eta$, $v_a$ and $v_c$). The wide drawings carry the hint to swipe.

**Left.**
- The figure `network-model` hands over at the 25° mask. That is a model's simplification and the lesson says what it does; I left it.
- The lesson gives only the travel time of light (about 7 ms for a round trip). A Starlink user sees about 25 ms, most of it waiting for a slot, switching and the ground network (SpaceX's own figure for June 2025: a median of 25.7 ms in the US at the busy hour, starlink.com/updates/network-update). One sentence could say so, if the owner wants it.
- When the lowering to 480 km is finished, the clause in the opening ("During 2026 SpaceX has been lowering …") wants the past tense.

## lab-gps-solver (read to the end; every number in the steps run through the simulators' own model)

**Changed (2).**
- Step 7, "Check the prediction by Monte-Carlo": "Then drag one satellite toward another and watch the cloud of fixes stretch in the direction the geometry can't see." With the default sky this fails for most choices. I put each of the six satellites beside each of the others in the simulator's model (30 pairs): only G3 (1.8 to 2.3 times as long) and G4 (1.5 to 1.9) stretch the cloud plainly, the other four change it by a fifth at most, and G5 or G6 beside G3 makes it *shorter*. Now: "Then drag G3 across the sky until it sits beside G1, and watch the cloud of fixes stretch to about twice its length, in the direction the geometry can't see. (The scale in the corner of the plot grows to keep the cloud in view.)" Tried for ten places around G1: 1σ length 5.5 to 9.1 m against 3.9 m, width unchanged at 2.2 m; the plot goes from ±15 m to ±20 or ±30 m, and without the last sentence the cloud would look thinner instead of longer.
- Recap: "so the position error is ≈ σ × DOP" was typed as plain characters, and on a phone the line ended after "≈". Now a formula, $\approx \sigma \cdot \text{DOP}$, written as in the section it sums up.

**The steps against the simulators** (`src/widgets/labs/_gps-model.ts`, run read-only with the seeds the figures use):

| Step | The lesson says | The simulator gives |
|---|---|---|
| 1 | circles meet; ticks under a miss of 1 km without noise | 0 km at $c\,b$ = 23.4 km; ticks from 22.3 to 24.5 km |
| 1, harder | four noisy circles never quite meet | smallest miss 0.92 km at 23.7 km, fix 0.77 km off (σ = 2 km) |
| after 1 | with three there's always a guess that makes them meet, but at the wrong point | miss 0, fix 0.87 km off (σ = 2 km) |
| 3 | 6,400 km → about 1,300 km → a few tens of km → tens of m → a few m | 6,371 km, 1,299 km, 42.8 km, 56 m, 7.7 m; converged after five steps |
| 3 | factors of about 5, 30, 800 | 4.9, 30.4, 761 |
| 4 | the highest satellite has nearly −1 under "up" | G5 (70° up): −0.940 |
| 5 | all eight still leave GDOP above 2; spread out, it falls below 2 | 2.32; 1.58 with five low and one high; two drags are enough (1.70) |
| 6 | three drags at most to GDOP above 10, with four satellites | 92 after three, 12 after two |
| 7 | HDOP about 1.5, so 4.5 m; 4.1 to 4.9 m counts as agreement | 1.51, 4.53 m; the first three runs give 4.25, 4.45 and 4.61 m |
| 8 | about 90 km away, mostly downward, residuals stay | 89 km, 84 km of it down; residuals of 3 to 23 km |

The matrix in the worked example ($Q_{UU} = \tfrac43$, GDOP = √3) and the 213 µs are right too.

**Problems.** All six worked and right (`newton-step-1d` in all of its 450 variants). In `bunched-satellites`, "VDOP is typically above 10 while HDOP is around 3 to 5" is true but mild: 4,000 random skies within 25° of the zenith give a VDOP of 15 to 50, half of them above 24, and an HDOP of 3 to 5 in the middle. Left as it is.

**Left.**
- The line with HDOP, VDOP, PDOP and GDOP is wider than the column even on a desktop: in the desktop picture GDOP is off the page. The site's new setting of wide formulas (`src/app/content/Tex.tsx`) shrinks it to 0.85 of its size there, so I did not touch it.

**On a phone** (all 25 pages and the five simulator pictures; taken before my changes). Nothing is cut off. The four DOPs stand on four lines, the example's three values on three, and $WW^\mathsf{T} = \dots = (H^\mathsf{T}H)^{-1}$ fits whole. Three small things belong to other files and stand at the end: the labels over the measurement boxes break inside "σ = 2 km", half of the first dot in the plot of the position error is hidden, and the line under that plot breaks between a number and its unit.

## glossary-lab-gps (four entries, all read)

**Changed (1).** "Gauss–Newton method", long text: "Newton's method with the second-derivative terms of the cost dropped". What is dropped is the part with second derivatives of the *model*; $H^\mathsf{T}H$, which stays, is itself second derivatives of the cost. Now "Newton's method used to find where the gradient of the cost is zero, with the terms that contain second derivatives of the model dropped". The other three entries are right (`jacfwd`, `jacrev` and `grad` all exist in the version of jax-js the site uses).

## glossary-comms-3, the entries of satellite-networks (eight, all read)

**Changed (1).** "handover": "every few minutes" → "at least every few minutes" (see satellite-networks). The other seven are right: 17 km, 3.7 ms, 239 ms and $\eta B/(K A_\text{cell})$ recomputed.

## Changes wanted in files that are not mine

Open:

- `src/app/content/Blocks.tsx`, line 504. The label over a measurement box is the only text of a lesson's blocks that does not go through `typeset`, so on a phone it breaks between a number and its unit ("σ = 2 / km" in step 1 of the GPS lab, "σ / = 3 m" in step 7). 22 labels in the labs carry a number with a unit. Old: `<span className="measure-label">{b.label}</span>` New: `<span className="measure-label">{typeset(b.label)}</span>` (`typeset` is already imported there).
- Only for looks: `src/widgets/labs/gps-solver.tsx`, the plot "Position error" against "Iteration". At iteration 0, the state in which the reader first sees it, the only dot lies on the left edge and half of it is cut away. Old: `x={{ label: "Iteration", domain: [0, Math.max(6, list.length - 1)] }}` New: `x={{ label: "Iteration", domain: [-0.2, Math.max(6, list.length - 1)] }}`. The ticks stay where they are. In the line under that plot, "Next update Δx = …", a phone breaks between "-20.6" and "km": in `fmtLen` (lines 41 to 43 of the same file) the space before `km`, `m` and `mm` wants to be a no-break space, `\u00A0`. Both worked out from the code, not tried in the page.

Done since they were asked for: the label "lower level: drains at once" in `src/widgets/comms/laser-pump-threshold.tsx`, and in `docs/proofread/tools/arith.ts` the results followed by a full stop, which are now checked.
