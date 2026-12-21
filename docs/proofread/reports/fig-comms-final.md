# fig-comms, final: the figures looked at in every state

All eleven figures of the group are finished; none was left out. 39 faults fixed.

Pictures were taken with `docs/proofread/tools/shots.ts` at 1280 px and at 390 px (a phone), and every one named below was opened. "By hand" means computed from the lesson's formula, apart from the figure's code.

**Checks.** `bun run typecheck` is clean. `tests/widgets.test.tsx`, `qa-widgets-b.test.tsx`, `comms-figures.test.tsx`, `laser-terminal.test.ts` and `network-model.test.ts`: 141 pass, 0 fail. No test was changed or added: no test pinned a value that proved wrong.

**In files that are not mine.** No lesson needs a change. One thing for whoever owns the toolkit to decide: a readout or a slider prints a space before every unit, so 21 figures' files say "100 %" and 31 say "8.4 °", while the lessons write 100% and 8.4°. If they should match, the edit is in `src/widgets/lib/controls.tsx`, lines 134 and 276, the same on both: old `{unit && <span className="w-unit"> {unit}</span>}`, new `{unit && <span className="w-unit">{unit === "%" || unit === "°" ? "" : " "}{unit}</span>}`. I haven't tried it.

## comms1-pulse-spectrum (signals-bandwidth)

**States looked at.** Before the edits: first state, τ at both ends, the carrier mode, τ = 3.35 µs, and on the carrier τ = 4.55 and 0.2 µs (wide); first state and carrier (phone). After: carrier at 1 µs (wide and phone), τ = 3.35 µs, and on the carrier τ = 4.55 and 0.2 µs (wide).

**Wrong, and changed**

| What was wrong | Old | New |
|---|---|---|
| The pulse's upright edges were drawn slanted | time signal sampled on 600 even points | points placed exactly at ±τ/2 |
| The spectrum did not reach zero at the dashed 1/τ line for many τ (it bottomed near 0.05 at 3.35 and 4.55 µs) | 500 even points | steps of a whole fraction of 1/τ, so every null falls on a sample |
| On the carrier, the dashed line at f_c + 1/τ ran through the word "carrier", in the first state too | null lines full height | drawn up to 0.7, under the label |
| The Bτ readout flickered between "1" and "1.0" at nine slider positions | (1/τ)·τ in floating point | written out as 1, or 2 on the carrier |
| The axis said the spectrum's height is its magnitude; the lesson's X(f) starts at τ, and the figure's always peaks at 1 | "Spectrum magnitude" | "Spectrum magnitude / τ" |
| On the carrier the two sides are visibly unequal at short τ, with nothing to explain it | (nothing) | caption: "(The two sides are not perfectly alike, because the tail of a second copy, at −10 MHz, reaches this far. The shorter the pulse, the more it shows.)" |

**Recomputed.** At τ = 0.2 µs on the carrier, near the side-lobe peaks: about 0.05 on the left and 0.136 on the right, by hand; the drawn curve is lopsided the same way.

## comms1-capacity (channel-capacity)

**States looked at.** Before: first state and both sliders at both ends (wide); first state and P/N₀ at its maximum (phone). After: P/N₀ = 60 and 90 dB-Hz (wide and phone); 62 with maximum bandwidth and 80 with 1.01 MHz (wide); 45 with 20 kHz and 33 with maximum bandwidth (phone).

**Wrong, and changed**

| What was wrong | Old | New |
|---|---|---|
| The marker's label was drawn on the curve, repeated the band labels, and pushed "1.443 P/N₀" into the curve on a phone | "the knee (SNR ≈ 1)" / "bandwidth-limited" / "power-limited" | removed |
| At 90 dB-Hz the dashed ceiling struck through "bandwidth-limited (SNR > 1)" | vertical axis to 3 × 10⁹ | to 10¹¹ |
| Near the boundary the SNR could read like "−0.0432 dB" (from the code) | significant figures | one decimal |
| The label did not match the lesson's table, and the unit read "dB min" | "E_b/N₀", "dB min", green when power-limited | "Minimum E_b/N₀", "dB", two decimals, no color |

**Recomputed.** All four agree with the figure.

| P/N₀, B | Capacity | SNR | Share of ceiling | Minimum E_b/N₀ |
|---|---|---|---|---|
| 60 dB-Hz, 1 MHz | 1.00 Mbit/s | 0.0 dB | 69.3% | 0.00 dB |
| 62 dB-Hz, 10 GHz | 2.29 Mbit/s | −38.0 dB | 100% | −1.59 dB |
| 45 dB-Hz, 20 kHz | 27.4 kbit/s | 2.0 dB | 60.0% | 0.63 dB |
| 80 dB-Hz, 1.01 MHz | 6.71 Mbit/s | 20.0 dB | 4.65% | 11.73 dB |

The lesson's instruction (60 dB-Hz, slide the bandwidth to 1 MHz, read 69%) works.

## comms1-constellation (modulation)

**States looked at.** Before: first state, E_b/N₀ at both ends, all four constellations (wide); BPSK at 0 dB and 64-QAM at 18 dB (phone). After: BPSK at 0 dB (wide and phone).

**Wrong, and changed.** At low E_b/N₀ received symbols that fall outside the drawing were painted over the figure's title and its readouts (BPSK and QPSK at 0 dB). They are now cut off at the drawing's edge.

**Recomputed.** Bit error rates by hand from the lesson's formula: QPSK at 10 dB 3.87 × 10⁻⁶ (shown 3.9 × 10⁻⁶); 16-QAM at 10 dB 0.00176 (0.0018); 64-QAM at 10 dB 0.0265 (0.027); QPSK at 0 dB 0.0786 (0.079), where the 91 symbol errors drawn match the 91 expected in 600.

## hamming-syndrome (error-correction)

**States looked at.** Before: first state; position 5 flipped; 5 and 2; 5, 2 and 7; message 0000; message 0000 with position 1 flipped. After: position 2 flipped (wide), and 1, 2, 3 and 5 flipped (phone).

**Wrong, and changed**

| What was wrong | Old | New |
|---|---|---|
| With four or five flips the decoder can change a bit that really was flipped, and the figure called it "wrongly flipped" | label and color followed whether the whole message came out right | they follow whether that bit had been flipped; "Decoded message" still says wrong |
| On a phone the check labels sat on the dots below them | 14 units above the row | 17 |

**Recomputed.** All 16 messages with all 128 error patterns, by brute force: one flip is always repaired; two flips always point at a third, good bit and leave the message wrong, as the lesson and the caption say. Message 1011 gives the codeword 0110011, the lesson's example.

## array-factor (antennas)

**States looked at.** Before: first state and every slider at both ends (wide); 32 elements at 2λ steered to 30° and 0°; 45° at 1λ; 60° at 0.55λ; 80° at 2λ (wide or phone). After: first state (phone); 32 elements at 2λ (wide); 80° at 0.5λ (phone); 0° at 0.95λ and 30° at 1.05λ (wide).

**Wrong, and changed**

| What was wrong | Old | New |
|---|---|---|
| Steered to ±80° at λ/2, the curve climbs to −0.05 dB at the far edge while the readout said, in green, that there is no grating lobe | "none" | "just past −90°" (or 90°, ±90°), in the warning color, whenever a lobe whose peak is outside real space still shows within 3 dB of full strength |
| The beamwidth was read off a 0.05° grid and always came out wide; its printed digit was wrong at about half of all slider positions (92,235 of 179,676) | 14.9° at the start; 1.0° for 32 elements at 2λ and 30° | solved for: 14.8° and 0.9° |
| Nulls near the main beam stopped short of the floor (at −33 dB for 32 elements at 2λ) | 1,441 even angles | the same angles plus every null |
| Widening the spacing, as the caption asks, makes the phase step jump from 180° to −171° with nothing to explain it | "only the phase step changes." | "only the phase step changes (it's given between −180° and 180°, since a whole turn changes nothing)." |

**Recomputed.** Grating lobes from sin θ = sin θ₀ + mλ/d: −27° (30°, 1.05λ); −72° (60°, 0.55λ); −31°, −1° and 29° (80°, 2λ). Phase step of the lesson's example, 90°. Beamwidth against the lesson's 51°λ/(Nd cos θ₀): 14.8° against 14.7°, 7.0° against 7.0°. All agree. No change needed in the lesson.

## link-budget-calculator (link-budget and deep-space-network)

**States looked at.** All three presets and both ends of all nine sliders, starting from Voyager 1 (wide; the same on a phone for eight of them); after the edits: the three presets, GEO with no losses and nothing required, Voyager at 300 km and with a 68 dBi dish, and the reset by pressing the preset again (wide or phone).

**The decibel sum.** Recomputed from the lesson's formulas, 92.45 + 20 log d + 20 log f and −228.6 + 10 log T, for each preset with each slider at each end (54 settings): the largest difference in C/N₀ or margin is 0.001 dB. The three presets match the lesson's three tables line by line: margin 5.5, 6.5 and 2.5 dB; 356 Mbit/s, 179 Mbit/s and 286 bit/s at zero margin. "Path loss is always by far the largest loss" holds at every setting.

**Wrong, and changed**

| What was wrong | Old | New |
|---|---|---|
| The two verdicts disagreed in the first state: Voyager's 2.5 dB margin had a green bar and an amber readout | bar green at 0 dB or more | the bar takes the readout's color: green from 3 dB, amber from 0, red below |
| Nothing said what the margin's colors mean | "to the margin at the end." | "to the margin at the end, which is green at 3 dB or more, amber below that, and red when it's negative and the link fails." |
| A margin of −0.04 dB would print "0.0" in red, and 2.96 dB "3.0" in amber | judged before rounding | judged as printed |
| A loss or a requirement of 0 dB was drawn green, as a gain | green | gray |
| The zero line ran through "−80.0" and "−3.0" (LEO) and "−76.0" and "−3.0" (GEO) | | the numbers have a rim of paper |
| Voyager's transmitter at 300 km read "1.82 × 10⁹ Gbit/s" | Gbit/s is the largest unit | Tbit/s from 10¹², and "1.82 × 10¹⁸ bit/s" beyond 10¹⁵ |

**In the deep-space lesson.** "Set the receive gain to 68 dBi … a rate about a quarter as big": 286 falls to 67.2 bit/s, a factor of 0.235. Right.

## laser-pump-threshold (laser-physics)

**States looked at.** Before: first state and both ends (wide and phone). After: pump at 0, 0.5, 0.95, 1, 1.05 and 3 times threshold.

**Wrong, and changed**

| What was wrong | Old | New |
|---|---|---|
| The marker's words were drawn on the curve, and on a phone "below threshold" ran past the threshold line to the lasing side, in the first state | "below threshold" / "lasing" | removed; the Regime readout says it |
| Below threshold the E₂ → E₁ arrow said "laser light" while the readout said "spontaneous glow" | "laser light" always | "laser transition" (the lesson's term) below threshold, "laser light" above |
| At zero pump the output is 0, but the figure still showed a glow leaving the cavity and called the regime "spontaneous glow" | | no arrow, "no light", the pump arrow faded, no sliver of atoms in E₁ |
| Percent signs had a space, unlike the lessons | "R ≈ 100 %" | "R ≈ 100%" |

**Checked.** The curve is 0.04x up to threshold and 0.04 + (x − 1) after it, so at 1.05 the output is 0.090, as shown; N₂ stops at 100% exactly where the lesson says it does. The lesson's sentence "every extra bit of pumping goes into laser light instead" is already in place.

## laser-terminal (optical-comms)

**States looked at.** Before: first state, pointing error at its maximum, ground to LEO (wide); first state (phone). After, each left to settle: ground to LEO, crosslink and GEO; at the Moon, errors of 0 and 20 µrad, 20 µrad with tracking on, and 20 µrad with apertures of 5 and 22 cm (wide); first state, and 5 cm at 20 µrad (phone); the first state at 360, 510 and 768 px; first state, 20 µrad and tracking with the browser asking for reduced motion (wide).

**Wrong, and changed**

| What was wrong | Old | New |
|---|---|---|
| On a phone the top of the target card, and the bench on both sides and below, were cut off flat against blank paper inside the frame | the drawing cropped 4% at the top, 11% at the sides, 6% below | the card and the bench's near corner are whole, and the bench runs off the frame itself |
| The caption's formulas broke across lines at the slash ("λ/", "πw₀"), and ⊥ stood at full size beside v | plain characters | set as math, as in the lesson |

**Recomputed.** With a 10 cm aperture: θ = 9.87 µrad; spots of 19.7 m, 38.9 m, 789 m and 7.59 km; an error of 6 µrad costs 3.2 dB at every range (the lesson's point that the range cancels), 20 µrad 35.7 dB. At 5 cm 8.9 dB, at 22 cm 172.7 dB. Fraction caught at the Moon with no error, 5.6 × 10⁻⁹, the lesson's "about 6 × 10⁻⁹". Point-ahead 51, 14, 17 and 7 µrad. All agree.

**Left.** The aperture slider changes the spot but not the drawn telescope, which keeps one size; redrawing it is a new feature, and nothing in the caption or the lesson says that it changes.

**In the lesson.** Both changes the earlier editor asked for are in place (`R: 1970`; "then raise the pointing error").

## gnss-clock-bias (gnss)

**States looked at.** Before: both layouts at a trial bias of 0, spread at 18 and 40, clustered at 17, 18 and 40 (wide; the first state and clustered at 0 on a phone). After: spread at 0, 18 and 40, clustered at 0, 17 and 40 (wide), clustered at 18 (phone).

**Wrong, and changed**

| What was wrong | Old | New |
|---|---|---|
| The circles ran through "true position" and "best fit" in nearly every state; in the first state the first of them hid a corner of the small triangle the lesson points at | both names beside their marks | both named in a row under the circles, where nothing passes |
| Clustered: circles ran through "beacon 1" and "beacon 3", and the names stood in line between the triangles, so it wasn't clear which name was whose | names of 1 and 3 above, 2 below | 2 above, 1 and 3 below, each centered on its own triangle, with a paper edge where a circle passes |
| The "best fit" dot had the color of beacon 1 and its circle | first series color | purple, used by nothing else here |
| Clustered at 17: the misfit 0.0301 stood in green, "good", beside a position error of 1.04 in red | green below 0.05 | green only when it reads 0 |
| The slider was named *cb*, which the lesson uses for the true error, though it holds a trial value; the caption calls it "the trial bias" | *cb* | Trial bias *cb* |
| Following the caption brought the reader to the clustered layout with the bias right, where misfit and error are both 0 | "Then switch to the clustered geometry and see …" | "Then set the trial bias a unit or two off, switch to the clustered geometry, and see …" |

**Recomputed.** The best fit against a brute-force search for the least misfit, at all 81 positions of the slider in both layouts: no difference. The lesson's sentence ("2 units short": 0.17 units spread out, 2.1 clustered) gives 0.168 and 2.08. Misfit and error are 0 at 18 in both layouts and nowhere else.

## latency-by-route (satellite-networks)

**States looked at.** Before: first state and every slider at both ends (wide; the first state on a phone). After: distances of 1,300, 2,000, 6,000, 18,000 and 20,000 km; 9,000 km with the shell at 1,200 km and a route factor of 1.0; 3,000 km with 340 km and 1.6 (phone, and 20,000 km wide).

**Wrong, and changed**

| What was wrong | Old | New |
|---|---|---|
| "crossover" was written over both lines just past the crossing, in every state, and on a phone over the LEO dot as well | beside its dot | above both lines, on a short upright from the dot |
| At 20,000 km, almost halfway around the Earth, the figure gave GEO 239 ms, though one satellite sees at most 162.6° of arc, 18,080 km | the GEO line ran to 20,000 km; readout "239 ms" | the line stops at 18,000 km; beyond the reach the readout says "out of reach"; caption: "…, and a GEO satellite can't see two points more than about 18,000 km apart" |

**Recomputed** with the lesson's formulas, light in fiber at 0.67c = 200,900 km/s, R = 6,371 km and h = 550 km: at 6,000 km 38.83 and 25.41 ms; at the lesson's 5,600 km 36.24 and 23.96 ms ("about 36", "about 24"); at 500 km 3.24 and 5.48; at 20,000 km 129.4 and 76.1. Crossover 1,288 km (the lesson's "about 1,300"), 845 km at 1.6×, 2,708 km at 1.0×, 767 km for a 340 km shell, 3,192 km for 1,200 km. GEO 238.7 ms. All as shown. Sliding as the caption asks, the LEO readout turns green between 1,200 and 1,300 km.

**Consistency finding D3** (a comment naming a 30° slant) was already settled when the formula became 2h + d(R+h)/R: the comment now says each ground leg is h.

## network-model (satellite-networks)

**States looked at.** Before: running, at both gateway positions and both ends of the slider (wide; running on a phone); paused at 0°, −5°, −7.9° and 8.4° with the far gateway and at 0°, −2.4°, −2.6° and 8.4° with the near one, each left to settle (wide). After: far gateway at 0° and −7.9° (wide); far at −7.9° and near at 0° (phone); after a drag (phone); with the browser asking for reduced motion (wide). The figure's height was also measured while it ran, at each gateway position.

**Wrong, and changed**

| What was wrong | Old | New |
|---|---|---|
| Whenever the packet took a laser hop, "Next handover" dropped to a second row and the figure grew by about 50 px, so with the near gateway the page below jumped down and up again on every pass, about every four seconds, for as long as the figure was in view | "3.6 + 6.6 (1 hop) + 2.1 ms", "3.7 + 0 + 2.1 ms" | the hops moved into the label, "Up + across (1 hop) + down", "3.7 + 0.0 + 2.1 ms", and every value is filled out with blanks to a fixed length; measured while running, the height is now constant at page widths of 390, 412, 430, 600, 680, 720, 768 and 1,280 px |
| Paused, with the gateway moved to 2,224 km, the caption stayed at "14.2 ms" by fiber: the figure did not notice that only the fiber time (or the total) had changed | 14.2 ms | 14.4 ms |

**Recomputed.** Period 5,730 s, footprint half-angle 8.46°, pass 269 s, handover every 260.5 s, slant range at the 25° mask 1,123 km, laser link 1,970 km: the lesson's 95.5 min, 8.46°, about 270 s, about 1,120 km. The total delay against a separate sum over the whole slider, at both gateway positions: no difference. Fiber 4.32 and 14.39 ms at 0.67c with a factor of 1.3. The gateway stands exactly under the satellite whose angle matches its distance (6.0° and 20.0°). "Usually goes up and straight down": 67% of the time; "one or two laser links": one for 81% of the time, two for 19%.

**Caption followed.** Dragging, the arrow keys, the slider and Play all do what it says; the satellite serving the packet always stands between the two stops.

**Consistency finding D2** (comments giving 8.4° and 16.8°) was already corrected.

**Left.** The two gateway distances, 667 and 2,224 km, are 6° and 20° of arc. Round numbers would read better, but these are right.
