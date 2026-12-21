# comms-2: the finishing pass

Batch: deep-space-network, laser-physics, optical-comms, gnss, lab-gps-solver, satellite-networks, glossary-comms-3, glossary-lab-gps, and their 16 drawings.
"Variants false" counts the combinations of a problem's parameters in which `tools/arith.ts` finds a printed step that does not hold, before and after this pass.

## deep-space-network
Finished.

Consistency findings applied:
- vehicles 2 (constellations 2): `doppler-v` no longer draws 8.4 GHz as a frequency the station transmits: `fg: {choice: [2.1, 7.2, 34.5]}`.
- notation-within N9: "So the carrier power $C$ falls as $1/d^2$" → "So the received carrier power, $C = P_r$, falls as $1/d^2$".
- spacecraft 1 (optional half): light-time table, "Voyager 1 | more than 22 h" → "Voyager 1 (about 173 AU at the end of 2026) | 24 h". NASA put it one light-day (173.14 AU) from the Earth on 18 November 2026. The rate table's row at 160 AU now reads "Voyager 1, as budgeted", so that the two tables do not give two distances for one spacecraft without a word.

Edits of the last pass: all read in place; all kept.

Placement: every problem already sits in the section that teaches the last thing it needs. None moved. Several prompts (`lander-autonomy`) and signed values: fine.

Printed arithmetic:
| Problem | Printed before | Printed now | Variants false before → after |
|---|---|---|---|
| `doppler-v` | (2.998e8 × 250)/(2 × 2.1e9) = 17.84 (it is 17.845) | ≈ | 40 of 400 → 0 of 300 |
| `delta-dor-error` | a ratio in radians set equal to a number of nanoradians; 0.5 × 1.496e11 × 7.49e-9 = 561 (it is 560) | "≈ 7.495 × 10⁻⁹ rad, which is 7.49 nrad", and that four-figure angle in the product, ≈ | 48 of 48 → 0 |
| `light-time` | "0.4 × 1.496×10¹¹ / 2.998×10⁸ = 199.6 s", which as typeset divides by 2.998 and multiplies by 10⁸ | a fraction, ≈, and minutes to three figures | 8 of 8 → 0 |
| `lander-autonomy` | 1.3 AU "about 648 s" | 649 s (1.3 × 499 = 648.7) | – |
In the text: "$(70/34)^2 = 4.2$ … $10\log_{10}4.2 = 6.3$ dB" (it is 6.2) → 4.24 in both places; "499 s per AU = 8.3 min per AU" → ≈.

Also fixed: `delta-dor-error`'s last line said "nanoradians of angle become hundreds of meters", which sat under answers of up to 14 km; now "Each nanoradian of angle is only about 150 m for every AU of distance". "$v/c$ is $10^{-4}$ or less" → "about $10^{-4}$ or less" (Voyager 1 reaches 1.4 × 10⁻⁴ when the Earth moves away from it).

## laser-physics
Finished.

Consistency findings applied: notation-across N13, "A photon of frequency $\nu$ (the $f$ of the radio lessons; optics writes it $\nu$) …", put where the frequency is first named, one sentence after $h\nu$, because the sentence with $h\nu$ is already followed by a parenthesis.

Edits of the last pass: all read in place; all kept.

Placement (the editor had not looked): every problem is in the section that teaches the last thing it needs. `divergence` uses a formula derived one section earlier, but the worked example and the key block that a learner should be sent back to are in "The size-angle trade", so it stays. None moved. Several prompts (`photon-energy`, `divergence`) and signed values: fine.

Printed arithmetic:
| Problem | Printed before | Printed now | Variants false before → after |
|---|---|---|---|
| `thermal-stimulated-fraction` | 1/(e^3.289 − 1) = 3.88 % (it is 3.87); the exponent was given with no numbers behind it | the exponent worked out from the numbers, then ≈ | 4 of 63 → 0 |
| `radio-vs-laser-gain` | (0.136/1.55e-6)² = (87,920)² (it is 87,742) | (0.1363/1.55e-6)² ≈ (87,900)² | 1 of 3 → 0 |
`divergence` (rad to µrad) and `spot-at-range` (30 cm/2 = 0.150 m) are still flagged; both lines print their units and are true.
In the text: "$e^{-31} \approx 4\times10^{-14}$" (it is 3.4 × 10⁻¹⁴) → 3 × 10⁻¹⁴, here and where `thermal-stimulated-fraction` quotes it; the Rayleigh range printed a quotient in meters as "≈ 5.1 km" → "≈ 5,100 m = 5.1 km"; the spot radius the same → kilometers throughout.

Also fixed:
- An LED's coherence length was "a few micrometers", but the formula two lines above gives 30 to 6 µm for "tens of terahertz": now "ten micrometers or so" (glossary `coherence` the same).
- `radio-vs-laser-gain`: "the largest single number in this part of the course" (path losses reach 318 dB) → "the largest single improvement".
- "the laser doesn't have to be any brighter" → "any more powerful" (brightness, the power per area and per solid angle, is exactly what a laser has more of).
- `spot-at-range` prompt read "at Mars at closest approach, a distance of …"; now "when it reaches Mars at closest approach, … away". Its half-diameter prints "0.05 m", not "0.0500 m".
- The alt text and `<title>` of the beam drawing said "z_R" twice; now in words.
- British "round" twice.

## optical-comms
Finished.

Consistency findings: none touches this lesson except Starlink's altitude; its 550 km is said here of "one shell of such a constellation" and stays without a date (the ruling asks for one mention, in satellite-networks).

Edits of the last pass: all read in place and kept (`deep-space-rate` sits in the section that teaches it; no prose points to its old place).

Finished from the editor's list:
- `photons-per-bit`, last paragraph. Was: "A practical receiver needs 5 to 10 photons per bit. If your answer is much bigger than that, the link has margin …". Now: "How many does a receiver need? Somewhere between one and ten, depending on how it detects them and what code it uses. … If it's well below one, the link can't carry this bit rate." Sources: photon counting with PPM and a rate-1/2 code in the lunar demonstration's receiver, 1 to 2 photons per bit at 38 to 622 Mbit/s in the laboratory (ICSOS 2012 paper, nict.go.jp) and 3.8 at 622 Mbit/s over the link; the preamplified phase-shift receiver of LCRD, 7.3 photons per bit at 1.244 Gbit/s (both quoted in arXiv 2209.06161). The learner's own answer runs from 0.16 to 188 for the lunar case, so an answer below one does happen (4% of its variants).

Printed arithmetic: no problem was false. `point-ahead` (rad to µrad) and `ppm-rate` (bit/s to Mbit/s) are flagged for unit steps that print their units.
In the text, the lunar example: 9.9 µrad × 384,400 km printed as 3.79 km (it is 3.81), and 7.0 × 10⁻¹⁰/1.28 × 10⁻¹⁹ printed as 5.4 × 10⁹ (it is 5.5 × 10⁹). It now carries one or two more figures (9.868 µrad, 3.793 km, 0.1257 m², 6.95 × 10⁻¹⁰ W), and every line holds; the results (5.4 × 10⁹ photons/s, 8.7 photons per bit) are the same.

Also fixed:
- "partners that, in neighboring planes, move at kilometers per second relative to them" → "hundreds of meters per second". Worked out for the shell the paragraph describes (72 planes, 22 satellites each, 550 km, 53°): seen from one satellite, a neighbor in the next plane moves at 0.02 to 0.53 km/s; the nearest one's velocity differs by 0.4 to 1 km/s even in a non-turning frame.
- The list of what goes into η now begins with "the rim of the telescope cutting off the edge of the beam". A beam with its waist at half the telescope's diameter loses about 4 dB on the axis that way; without it the lesson's $8/\theta^2$ gives a 10 cm telescope 3 dB more gain than the perfect aperture of the next paragraph.
- British "Turn that round".
- Zeros that claimed precision: `site-diversity` "91.00 %" → "91 %", "0.50 of the time" → "0.5"; `photons-per-bit` "0.0500 m" → "0.05 m".

## gnss
Finished.

Consistency findings applied:
- comms-gnss 1: `gps-ebn0` had `Rd: {choice: [50, 100]}`; now `Rd: 50`. Half its variants gave GPS a 100 bit/s message.
- comms-gnss, relativity recap (optional): "−7 µs/day + 45 µs/day" → "−7.2 + 45.7", so that the recap shows the numbers of the text (45.7 had been cut to 45, not rounded). `relativistic-clock-correction` in glossary-comms-3 the same.

Edits of the last pass: none in this lesson. Placement: checked by the editor; I agree.

Printed arithmetic:
| Problem | Printed before | Printed now | Variants false before → after |
|---|---|---|---|
| `hdop-toy` | 5.46 × 4 = 21.9 (it is 21.84) | 5.464 × 4 ≈ 21.9 | 66 of 144 → 0 |
| `uere-budget` | 1.5 × 5.80 = 8.71 (it is 8.70) | 1.5 × 5.803 ≈ 8.71 | 1,526 of 15,000 sampled → 0 |
| `relativity-drift` | in words: −8.20 and 43.7, "add the two and the net rate is 35.6" (it is 35.5) | −8.20 and 43.75, "about 35.6" | 6 of 22 altitudes → 0 (the scanner cannot see this one) |
In the text: 5.3 × 10⁻¹⁰ "⇒ 45.7 µs/day" (5.3 gives 45.8) → 5.29 × 10⁻¹⁰, and 8.3 × 10⁻¹¹ → 8.35 × 10⁻¹¹ beside it.

Also fixed:
- $A = (G^\top G)^{-1}G^\top$ is now $W$, because the lab after it needed another letter than $A$ for this matrix (see there) and the two lessons should agree.
- "a second, bunched arrangement of the beacons that we'll come back to under geometry": the lesson never came back to it. The geometry section now ends with one sentence that does. Its numbers (0.17 and 2.1 units, with the slider 2 units short) come from running the figure's own fit.
- British "go round again".
- Zeros that claimed precision: an HDOP of "2.000" and a UERE of "5.000 m" now print 2 and 5.
- Glossary `dilution-of-precision`: "$\text{PDOP} = \sqrt{\operatorname{tr}\text{ of the position block}}$", a formula with words in it that didn't say which matrix → a sentence that does.

## lab-gps-solver
Finished.

Edits of the last pass: read in place and kept ("the U (up) column" matches the figure's heading; "HDOP is around 3 to 5" holds: 20,000 random sets of six satellites within 25° of the zenith give a median HDOP of 4.5 and VDOP of 25; "about 90 km": 89.1).

Finished from the editor's list:
- The two matrices called $A$: the solution matrix $(H^\mathsf{T}H)^{-1}H^\mathsf{T}$ in "Dilution of precision" is now $W$ (its rows are the weights $w_i$ of the sentence that follows); $A$ stays the least-squares lesson's matrix, where the lab quotes that lesson. The same matrix in gnss is $W$ too.
- `pseudorange-partial` moved, whole and unchanged, from "Four unknowns and Gauss–Newton" to the end of "Reading the geometry matrix", the section its last line ("you have one row of the geometry matrix") belongs to. Nothing in the text points to it.

Printed arithmetic:
| Problem | Printed before | Printed now | Variants false before → after |
|---|---|---|---|
| `newton-step-1d` | 4000 + 832.0/0.2060 = 8038 (it is 8,039) | residual to 0.1 km, slope to five figures, ≈ | 97 of 450 → 0 |
| `dop-position-error` | 1.5 × 2.44 = 3.65 (it is 3.66) | 1.5 × 2.435 ≈ 3.65 | 1,115 of 5,742 → 0 |
| `error-budget-hdop` | 3.56 × 1.9 = 6.77 (it is 6.76) | 3.563 × 1.9 ≈ 6.77 | 4,304 of 15,000 sampled → 0 |
The text's one flagged line (64 km over 299,792 km/s ≈ 213 µs) is a unit step and true.

The numbers quoted from the simulation, run again on `src/widgets/labs/_gps-model.ts` (default sky, six satellites, σ = 3 m):
position error after each step 6,371 → 1,299 → 42.8 km → 56 m → 7.7 m, then no change (text: 6,400, about 1,300, a few tens of kilometers, tens of meters, a few meters); factors 4.9, 30, 761 (text: about five, 30, 800); converged after 5 steps (recap: about five); HDOP 1.51, GDOP 3.24, all eight satellites 2.32 (text: about 1.5, above 2); clock left out 89.1 km away, 83.9 km of it down (text: more than 64 km, mostly below, about 90 km); 300 fixes at a time, repeated 400 times: horizontal RMS 4.12 to 4.89 m (text: 4.1 to 4.9); best four-satellite sky HDOP = VDOP = 1.155, GDOP 1.732. All agree.

Also fixed:
- `newton-step-1d` gave its range to six figures ("21,213.2 km"), which the rulings don't want in a prompt. The range is now a whole number of kilometers and the solution starts from that number (`rho: round(sqrt(xt^2 + h^2))`), so prompt, residual and answer agree. The answer moves by at most 0.07%, against a tolerance of 2%.
- Zeros that claimed precision: "3.000" and "4.200" in `dop-position-error` and `error-budget-hdop` now print 3 and 4.2.
- "with four satellites selected first, it takes three drags" → "that's three drags at most": one satellite dropped beside another already gives GDOP 20 to 100.
- "The procedure you just ran (linearize, form $H$, weight by the noise, update) also runs inside the Kalman filter": nothing in the lab is weighted by its noise. Now "(linearize, form $H$, solve, update) … which weights each measurement by its noise and adds a model …".

## satellite-networks
Finished.

Consistency findings applied:
- engines 2: "With an ion or Hall thruster at $I_{sp} \approx 1{,}500$ s" → "With a Hall thruster at …".
- notation-within N6: after "I'll go through it again, because the numbers it gives run through the rest of the lesson" a sentence says which labels changed (U → $T$, $z$ → $h$, $\lambda$ → $\lambda_c$).
- constellations D4: the introduction now names "the 550 km altitude of its first shell. (During 2026 SpaceX has been lowering those satellites to about 480 km. I'll keep to 550.)" SpaceX announced the move on 1 January 2026; orbit-zoo has the same clause. The other places keep 550 without a date.

Edits of the last pass: all read in place; all kept. Placement and several prompts (`latency-leo-geo`): fine.

**A prompt that marked right answers wrong.** `fibre-vs-leo` draws the fiber's route factor in steps of 0.05 but printed it to two figures, so that 1.25, 1.35 and 1.45 appeared as 1.3, 1.4 and 1.5: 57 of its 133 variants. A learner who worked with the printed number was up to 12% out and was marked wrong. The factor is now printed whole. I then solved every numeric problem of the course (866, 120 random variants of each) with its numbers as printed: no other problem has this fault.

The latency numbers, recomputed and compared: text (3.7 and 239 ms; transatlantic 36 and 24 ms; break-even about 1,300 km), drawing ($0.67c$, $\beta$, 550 km, $h$ up and $h$ down), problems and `latency-by-route.tsx` use the same two formulas and constants. The figure opens at 6,000 km, 38.8 against 25.4 ms, break-even 1,288 km. All agree. The drawing's label "β times longer" is now "β times as long", as in the problem.

Printed arithmetic:
| Problem | Printed before | Printed now | Variants false before → after |
|---|---|---|---|
| `fibre-vs-leo` | 1.3 × 6000/(0.67 × 299,792) = 37.34 ms (it is 38.83; the factor was 1.25) | the factor whole, ≈; 1.0863 → 1.08633 in the satellite's path | 57 of 133 → 0 |
| `spot-size` | 0.0610 × 340 = 20.8 (it is 20.7) | 0.06104 × 340 ≈ 20.8; the wavelength to four figures | 17 of 42 → 0 |
| `pass-duration` | an arccosine less 20° set equal to 0.137 rad; the last line did not follow from it in 35 of 85 | "= 7.8492° ≈ 0.1370 rad" (display-only `lcd`), and ≈ in the last line | 85 of 85 → 0 |
| `capacity-density` | 333.3/706.9 = 0.472 (it is 0.471) | ≈; the cell's rate says "bit/s" before it becomes Mbit/s | 22 of 630 → 0 |
| `deorbit-propellant` | 350 (1 − e^(−116/14,710)) = 2.76 (it is 2.75); speeds to four figures whose difference was not the Δv in 2 of 16 altitudes | one more figure in the speeds, in Δv and in v_e, ≈ | 223 of 352 → 0 |
The scanner still lists `pass-duration` (it can't take degrees away from an arccosine) and the steps from s to ms and from bit/s to Mbit/s, which print their units.
In the text: 1.75° "is 0.030 rad" (it is 0.0305); "33.5° − 25° = 8.5°" followed by "$2\lambda_c = 16.9°$" → 33.46° and 8.46°; the capacity example now carries its units.

Also fixed: `fibre-vs-leo` "1.3 times longer than that" → "times as long as that"; "We met this triangle" had no triangle before it → "We met the triangle that answers this"; British "round" (3); "lambda_c" in the footprint drawing's alt text and `<title>`; "2 × h/299,792 km/s" now has its km.

## Glossaries (glossary-comms-3, glossary-lab-gps)
Finished. All entries read against the lessons.
- `coherence`: an LED's coherence length "about ten micrometers", as in laser-physics.
- `relativistic-clock-correction`: 7.2, 45.7 and about +38 µs a day, as in gnss.
- `dilution-of-precision`: PDOP in words, with the matrix it is taken from.
- glossary-lab-gps: no change needed.

## Wanted in files that aren't mine
- `content/12-comms/glossary-comms-2.yaml`, `light-time`: "Voyager 1 over 22 hours" → "Voyager 1 about a day". deep-space-network now gives 24 h at the end of 2026. (Not false as it stands.)
- `src/widgets/labs/gps-solver.tsx`, caption: "(with four satellites that takes only three drags)" → "(with four satellites that's three drags at most)", as in the lab. (Small.)

Lessons not finished: none.
