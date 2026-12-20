# comms-gnss

Scope: content/12-comms (all 14 lessons, glossary-comms-1/2/3, glossary-lab-gps, figures), the GNSS and latency mentions in 10-orbits (11-orbit-zoo, glossary-orbits-3), 11-gnc (01, 02, glossary-gnc-1), 07-electronics/17-sensors, 13-systems (03, 04), 14-capstone (no comms figures found), and the widgets src/widgets/comms/*, src/widgets/labs/_gps-model.ts + gps-solver.tsx, src/widgets/orbits/constellation-viewer.tsx, src/widgets/gnc/ins-drift-growth.tsx. About 65 facts were compared. Line numbers are hints only. 08-link-budget was being edited while I read it (its problems moved).

## Disagreements (most serious first)

### D1. Band letters (X, Ku): the em-waves table and the glossary give the IEEE edges (X 8–12, Ku 12–18 GHz), yet the course, that table included, puts the X-band uplink at 7.2 GHz and Starlink/TV Ku at 10.7–12.7 GHz. Add one sentence saying that space allocations stretch the letters.
Right value: both conventions are real, and the text needs to say there are two.
- IEEE Std 521 letters: C 4–8, X 8–12, Ku 12–18, K 18–27, Ka 27–40 GHz (chart reproduced at https://www.eg.bucknell.edu/~dkelley/eceg390/RadarBandLetterDesignations.pdf).
- Space-service allocations keep the letter beyond those edges. ITU/DSN deep-space "X-band" is 7145–7190 MHz up and 8400–8450 MHz down (DSN 810-005 module 201, https://pds-geosciences.wustl.edu/radiosciencedocs/urn-nasa-pds-radiosci_documentation/DSN_810-005/dsn_810-005.2002-12-15.201.txt).
- Starlink user terminals receive in "Ku" at 10.7–12.7 GHz and transmit at 14.0–14.5 GHz (SpaceX filing, https://www.rsm.govt.nz/assets/Uploads/documents/consultations/2018-preparing-for-5g/c4c9f26604/300.3-spacex-submission-preparing-for-5g.pdf).

Confidence: high.
Places:
- `content/12-comms/01-em-waves.md` (≈L66): "The limits below are approximate, and you'll see slightly different ones quoted." — INCOMPLETE. "Approximate" can't stretch to cover a 7.2 GHz "X-band" or a 10.7 GHz "Ku-band": each is 10% or more outside its edge.
- `content/12-comms/01-em-waves.md` (≈L73): "| X | 8–12 GHz | 2.5–3.75 cm | Deep space (downlink near 8.4 GHz, uplink near 7.2 GHz), Earth observation |" — CONTRADICTS ITSELF. 7.2 GHz falls inside the table's own C row.
- `content/12-comms/01-em-waves.md` (≈L74): "| Ku | 12–18 GHz | 1.7–2.5 cm | Satellite TV and broadband; Starlink user terminals |" — CONTRADICTS 07 and 14. The services it names receive at 10.7–12.7 GHz, which is mostly the table's X row.
- `content/12-comms/glossary-comms-1.yaml` (≈L16): "X (8–12), Ku (12–18) or Ka (27–40 GHz), using the IEEE letter convention." — INCOMPLETE (same reason).
- `content/12-comms/09-deep-space-network.md` (≈L249): "An X-band uplink runs at $f = 7.2\,\text{GHz}$." — OK (service usage).
- `content/12-comms/07-antennas.md` (≈L358): "it receives in the Ku band, near 10.7 to 12.7 GHz." — OK (service usage).
- `content/12-comms/14-satellite-networks.md` (≈L39): "publicly filed designs put it in Ku-band, roughly 11 to 14 GHz." — OK (service usage: 10.7–12.7 down, 14.0–14.5 up).
- `content/12-comms/08-link-budget.md` (≈L351): "in Ku-band at 12 GHz." — OK (12 GHz is on the boundary in either convention).

Replacements:
- `content/12-comms/01-em-waves.md`: "The limits below are approximate, and you'll see slightly different ones quoted." → "The limits below are the IEEE ones, and you'll see slightly different ones quoted. Radio services also keep a band's letter for allocations that stray a little past its limits: the deep-space X-band uplink sits near 7.2 GHz, and satellite TV and Starlink terminals receive their Ku-band from 10.7 GHz."
- `content/12-comms/glossary-comms-1.yaml`: "or Ka (27–40 GHz), using the IEEE letter convention." → "or Ka (27–40 GHz), using the IEEE letter convention. Space allocations keep a letter a little beyond those limits: the deep-space X-band uplink is near 7.2 GHz, and satellite Ku-band downlinks start at 10.7 GHz."

Notes:
- No problem answer changes. The doppler-v problem's 7.2 GHz choice and all the 8.4/8.42/12 GHz budgets stay as they are.
- The C row has the same, unstated, problem: C-band satellite downlinks are at 3.7–4.2 GHz. The new sentence covers it.
- Already done by another editor while I worked: the Ka edge now reads 27–40 GHz in both the em-waves table and the glossary, which matches IEEE Std 521. The wavelength column "0.75–1.1 cm" still holds (1.11 cm at 27 GHz).

### D2. Starlink footprint half-angle at the 25° mask: the widget code comments (not shown) say 8.4°/8.42°/16.8°; the computed value is 8.46°/16.9°, and the lesson's 8.5°/16.9° is right. Fix the comments.
Right value (computation; confidence: high):
- With R = 6371 km, h = 550 km, ε = 25°: λc = arccos(6371·cos 25°/6921) − 25° = 33.4585° − 25° = 8.4585°, so 2λc = 16.917°.
- The code's serving-satellite window is (LAMBDA_C − 360°/22, LAMBDA_C] = (−7.905°, +8.4585°].
- The code computes LAMBDA_C itself, so every readout is right. Only the comments are off.

Places:
- `content/12-comms/14-satellite-networks.md` (≈L159): "so $\lambda_c = 33.5° - 25° = 8.5°$" — OK
- `content/12-comms/14-satellite-networks.md` (≈L161, L165, L167): "$2\lambda_c = 16.9°$" — OK
- `src/widgets/comms/_network-model-truth.ts` (≈L8): "= 8.4 deg and a 270 s overhead pass;" — WRONG (comment)
- `src/widgets/comms/_network-model-truth.ts` (≈L16): "than the 16.8 deg window a terminal sees" — WRONG (comment)
- `src/widgets/comms/_network-model-truth.ts` (≈L30): "in degrees (8.42). */" — WRONG (comment)
- `src/widgets/comms/_network-model-truth.ts` (≈L69): "(-8.0 to +8.4 deg)" — WRONG (comment)

Replacements (all in `src/widgets/comms/_network-model-truth.ts`):
- "= 8.4 deg and a 270 s overhead pass;" → "= 8.46 deg and a 270 s overhead pass;"
- "than the 16.8 deg window a terminal sees" → "than the 16.9 deg window a terminal sees"
- "in degrees (8.42). */" → "in degrees (8.46). */"
- "(-8.0 to +8.4 deg)" → "(-7.9 to +8.46 deg)"

Notes: comments only; nothing a learner sees changes. The comment's claim that 22 to a plane is "about 16.4 deg apart" and closer than the window still holds (16.36° < 16.92°).

### D3. Slant leg "≈ 2h" in the LEO latency model: the widget comment (not shown) says ≈30° elevation, but it is ≈25°, and the lesson's "1,120 km … at 25°" is right. Fix the comment.
Right value (computation; confidence: high):
- Slant range d = √((R+h)² − R²cos²ε) − R sin ε, with R = 6371 km and h = 550 km.
- That gives 1,123 km at 25° and 993 km at 30°. 2h = 1,100 km is the slant at about 26°, so the leg is the 25° one.

Places:
- `content/12-comms/14-satellite-networks.md` (≈L222): "each leg is about two altitudes long (that's the 1,120 km slant range we found at 25°)" — OK
- `src/widgets/comms/latency-by-route.tsx` (≈L8): "each ground leg taken as ≈ 2h (a slant at roughly 30° elevation)." — WRONG (comment, not shown)

Replacements:
- `src/widgets/comms/latency-by-route.tsx`: "(a slant at roughly 30° elevation)" → "(about the slant at the lesson's 25° mask for h = 550 km)"

Notes: comment only; the code uses 4·alt and is unaffected.

### D4. The 3 dB loss step in the link-budget ledger drawing: the SVG's `<title>` calls it "line losses", but only 1 dB of it is line loss, and the lesson's alt text ("losses") is right. Fix the title.
Right value: "3 dB of other losses (1 dB of line loss, and 2 dB for the atmosphere, pointing and implementation)" — 08-link-budget's own worked example; confidence: high.
Places:
- `content/12-comms/08-link-budget.md` (≈L321): "Take 3 dB of other losses (1 dB of line loss, and 2 dB for the atmosphere, pointing and implementation)." — OK
- `content/12-comms/08-link-budget.md` (≈L347, figure alt): "the antenna gain to +15, the losses bring it to +12" — OK
- `content/12-comms/figures/link-budget-ledger.svg` (≈L2, `<title>`): "the antenna gain to +15, the line losses bring it to +12" — WRONG (the drawing's visible label at ≈L36 already says just "losses")

Replacements:
- `content/12-comms/figures/link-budget-ledger.svg`: "the line losses bring it to +12" → "the losses bring it to +12"

Notes: text only. If the pipeline regenerates `<title>` from the markdown alt text, this fixes itself.

## Checked and consistent

Constants in decibels
- Boltzmann's constant in dB = −228.6 dBW/K/Hz (exact: −228.599). 28 places in md/yaml:
  - 04-channel-capacity ×9, including notes and a problem
  - 08-link-budget ×14, including three problems
  - 09-deep-space-network ×1, 12-gnss ×2, glossary-comms-1 ×1, glossary-comms-2 ×1
  - One unit spelling throughout ("dBW/K/Hz", 5 explicit). The widgets use the SI k (math.ts K_BOLTZMANN), not the dB form.
- Noise at 290 K. 6 places (04 L76, 12-gnss L114 and L124, glossary-comms-1 L130, 08 ledgers):
  - −204 dBW/Hz
  - 1 MHz → −144.0 dBW = −114 dBm
  - GPS 2 MHz → −141 dBW
  - T = 290(F − 1), with a 1 dB noise figure adding 75 K
- dBW ↔ dBm offset = 30 dB. 4 places (em-waves L181 and recap, 04 L76, glossary-comms-1 L33).
- Shannon limit = −1.59 dB = ln 2 (0.693); C∞ = 1.443 P/N0. 9 places (04 ×4, 05, 06 ×2, glossary-comms-1, comms1-capacity widget).
  - Minimum Eb/N0 by spectral efficiency, (2^η − 1)/η: −1.44 / 0 / 1.76 (shown 1.8) / 5.74 / 10.2 / 15.0 dB for η = 0.1, 1, 2, 4, 6, 8. Verified, and the 05 table and the 04 table agree.
- Free-space path-loss constant 92.45 dB (d in km, f in GHz); derivation 20log(4π·10¹²/c) = 92.448. 9 places (08 ×8 including problems and recap, glossary-comms-2 L209).
  - The widget computes the exact 20log(4πdf/c).
  - 32.45, 147.55 and 27.55 appear nowhere.
- BPSK/QPSK required Eb/N0 at BER 1e-5 = 9.6 dB (exact 9.59). 8 places (05 L185 and table, 06 L270, L279 and the coding-gain problem, plus 12-gnss "roughly 10 dB").
  - 1e-6 → 10.53 dB is not stated anywhere.
  - "about 1.6 dB from 1e-3 to 1e-4" (exact 1.61) and "under 0.8 dB from 1e-6 to 1e-7" (exact 0.78) are correct.
- QAM required Eb/N0 at 1e-5 (Gray, square QAM) = 13.4 / 17.8 / 22.5 dB for 16/64/256-QAM. Computed 13.43 / 17.79 / 22.50. 1 table (05), and its "gap to Shannon" column (9.6 / 7.8 / 7.7 / 7.6 / 7.5) checks.
- Coding gains at 1e-5 relative to 9.6 dB. 06 table and recap, glossary-comms-2 L38, L58, L104, L113, and 08 (Voyager "convolutional one needing ≈4.5 dB"):
  - convolutional r = ½, K = 7: ≈4.4 dB needed, ≈5 dB gain
  - with Reed–Solomon: ≈2.5 dB needed, ≈7 dB gain
  - turbo: ≈0.7 dB needed, ≈9 dB gain
  - LDPC: "within about 1 dB" (06 table) and "a fraction of a dB" (glossary, 06 L339) are compatible
- Link margin ≈ 3 dB as a common minimum, more for rain. 5 places (08 L222, glossary-comms-2 L246, 13-systems/04 L70 "several decibels", 08 rain note, 05 "a decibel or two" for adaptive-modulation switching, which is a different context).

Bands, wavelengths, atmosphere
- Band table (em-waves) and glossary-comms-1 frequency-band entry: same limits, and the wavelength column checks. Apart from D1, the band words in 01, 02, 05, 07, 08, 09, 10, 11 and 14 agree with it (about 45 mentions). K, V and W bands are not listed; V appears only in em-waves author notes.
- Atmospheric window 1–10 GHz; water vapor 22 GHz; rain from about 10 GHz; oxygen 60 GHz. 3 places (em-waves rule and recap, glossary-comms-1 L38).
- Deep-space frequencies: X down 8.4 / 8.42 GHz, X up 7.2 GHz, Ka near 32 GHz; the doppler-v choices are 2.1 / 7.2 / 8.4 / 34.5 GHz. About 25 places (01, 07, 08, 09, 10, 11, widget preset 8.42).
- Wavelengths: 3.6 cm at 8.4 GHz (exact 3.57), 3.66 cm at 8.2 GHz, 2.5 cm at 12 GHz. About 12 places (07, 08, 09, 10, 11, glossary-comms-3).
- Optical: 1550 nm = 193 THz = 1.55 µm. 22 places (01, 10, 11, glossary-comms-3, both laser-terminal widget files).
  - Photon 1.28e-19 J = 0.80 eV (01, 10, 11); an 8.4 GHz photon 5.6e-24 J; ratio 2×10⁴ (exact 2.3×10⁴).
  - 1064 nm (Nd, four-level) is stated once (10 L155) and is correct.

Antennas, noise, DSN
- DSN 70 m gain: 74.2 dBi at 8.4 GHz with η 0.7 (07; exact 74.25) and 74.3 dBi at 8.42 GHz (08, 09 ×3, glossary-comms-2, widget preset; exact 74.27). 8 places, all within rounding.
- DSN 34 m gain 68 dBi, and 6.3 dB below the 70 m ((70/34)² = 4.24). 6 places (08 full-budget problem, 09 ×3, dish-scale SVG title, 09 widget instruction).
- Aperture efficiency 0.5–0.75 (07, glossary). Budgets use 0.6 (LEO 3 m, Voyager 3.7 m) and 0.7 (70 m). Consistent.
- Beamwidth ≈ 70°·λ/D. 5 places state the rule (07 ×2, 09, 10, glossary-comms-3 L244). Values:
  - Voyager 0.7° (07, 09)
  - 70 m 0.036° (07) and "0.04 degrees" (09 ×2)
  - 34 m 0.07°
  - 1 m at 8.4 GHz 2.5° (10)
  - Starlink terminal 3.5° (07), 1 m at 12 GHz 1.75° (glossary-comms-3)
- Side lobes 13 dB (line) and 17.6 dB (circle), 07 and beam-pattern SVG; G ≈ 30,000/(θx·θy), 07.
- DSN sites Goldstone, Madrid, Canberra (09, glossary-comms-2). The longitude gaps in 09 check (112.6°, 153.2°, 94.2°).
- System noise temperature ≈ 20 K at X-band. 7 places (08, 09 ×3, glossary-comms-2 ×2, widget preset). The 34 m problem in 08 uses 25 K as a stated assumption.
  - DSN LNA physical temperature: "roughly 10 to 20 K" and "within about 15 kelvin" (09). These agree, but I did not check them against a source.
- G/T: 70 m ≈ 61 dB/K (09, glossary-comms-2; exact 61.3); "14.5 times better" than 290 K (290/20). Home TV dish 14.6 dB/K (08) and "about 15 dB/K" (glossary-comms-2).
- Arraying 70 m + 3 × 34 m = 1.71, or 2.3 dB (09).
- Doppler and ranging (09):
  - 20.8 ≈ 21 mm/s per Hz at 7.2 GHz
  - 1 ns round trip = 15 cm
  - delta-DOR 3 nrad ≈ 450 m at 1 AU

Named spacecraft
- Voyager 1. 16 places (01, 04, 05, 06, 07, 08, 09, glossaries, link-budget widget preset):
  - transmitter 23 W = 13.6 dBW
  - 3.7 m dish, 48.1 dBi (computed 48.06)
  - 160 bit/s; ≈3.6 AU/yr
  - distance taken as 160 AU = 2.39e13 m
  - received C = −186.5 dBW = 2.2e-19 W ("about 2e-19 W" in 09; "a few times 10^-19 W" in 06)
  - C/N0 29.1 dB-Hz ≈ 800 Hz
  - Rmax 290 bit/s, or 144 bit/s with 3 dB margin
  - the 08 comparison table: 143 dB worse, 83 dB won back, 60 dB paid in rate
- Voyager 1 distance freshness (not a disagreement). Every place states 160 AU or 22 h as a lower bound ("more than 160", "already farther than that", "more than 22 h", "over 22 hours"), so nothing is wrong.
  - In reality Voyager 1 passed one light-day from Earth (25.9 billion km ≈ 173 AU, 24 h) on 18 Nov 2026 (https://svs.gsfc.nasa.gov/15120, https://earthsky.org/space/voyager-1-1-light-day-from-earth-november-17-18-2026/).
  - Optional freshening: 09 light-time table (≈L356) "| Voyager 1 | more than 22 h |" → "| Voyager 1 | about 24 h (one light-day, passed in November 2026) |", and glossary-comms-2 (≈L303) "Voyager 1 over 22 hours" → "Voyager 1 about a day".
  - Neither change touches a budget.
- Voyager 2, July 2023: about 2° off, 3 beamwidths (09). Single place.
- LLCD (11 and its problem): 622 Mbit/s, 0.5 W, 10 cm, 40 cm ground telescope, 384,000 km. Example and glossary-comms-3 agree:
  - θ 9.9 µrad
  - Gt 109 dBi, Gr 118 dBi
  - spot 3.8 km radius / 7.6 km across
  - Rayleigh range 5.1 km
  - 8.7 photons per bit
- DSOC (11): "hundreds of Mbit/s", "roughly 20 cm" flight telescope, 5 m Palomar. The problem uses 22 cm and 4 W. Single prose place. MRO and New Horizons have no stated power, dish or rate ("of the order of a kilobit per second" only).
- Optical against radio, 10 cm aperture: 10 cm X-band dish ≈ 19 dBi (η = 1), about 90 dB difference, "nearly a billion"; wavelength ratio "about 20,000" (exact 23,000); 1 m X-band spot at the Moon 17,000 km; 2,200× in angle. 5 places (10, 11 ×3, spot-scale SVG title).
- Point-ahead 51 µrad; 3-site availability 93.6%; LCRD with California and Hawaii (11).
- Inter-satellite links: ~100 Gbit/s (11, 13-systems/03 L379).
  - In-plane neighbours "about 1,980 km apart" (11) and 1,977 km in the photons-per-bit problem and the laser-terminal widget. That is the arc, 1,976.6 km.
  - The network model uses the chord, 1,969.9 km. The 0.35% difference is within rounding.
  - "about 40 m" spot and "about 500 photons per bit" at 100 Gbit/s check (39 m, 509).

GNSS
- GPS altitude 20,200 km. About 12 places (12-gnss, glossary-comms-3, 10-orbits/11-orbit-zoo, glossary-orbits-3 L21, 13-systems/01 and SVGs). constellation-viewer uses 20,180 (the true value); within rounding.
- GPS orbit radius 26,571 km (12-gnss, glossary-comms-3: R_E + 20,200), 26,562 km (orbit-zoo: half a sidereal day), 26,560 km (lab model). All within 0.05%.
- GPS period 12 h / "near 12 hours" / half a sidereal day. 5 places.
- GPS constellation:
  - 24 satellites, 6 planes, 55°: orbit-zoo, glossary-orbits-3, constellation-viewer preset P 6 × S 4 at 55°.
  - About 31 flying (orbit-zoo) and "about 30" (12-gnss L31).
- L1 = 1575.42 MHz (12-gnss, glossary) and 1.575 GHz (em-waves table); "about 1.2 to 1.6 GHz" for GPS L-band (em-waves problem).
- C/A code: 1,023 chips, 1.023 Mchip/s, 1 ms, a chip 0.98 µs ≈ 293 m. Processing gain 43 dB (exact 43.1); data 50 bit/s, "a few tens of bit/s" in em-waves. 5 places (12-gnss, glossary-comms-3 L206, em-waves).
- Received power −158.5 dBW (12-gnss) and −158 dBW (prose). Noise −141 dBW in 2 MHz, so the signal is 17 dB below. C/N0 45.5 dB-Hz, typical 35–50; Eb/N0 28.5 dB; Gold-code cross-correlation about 24 dB down. 12-gnss and its gps-ebn0 problem.
- Relativity (12-gnss, recap, glossary-comms-3, relativity-drift problem):
  - −7.2 µs/day special, +45.7 µs/day general, net ≈ +38 µs/day = 4.5e-10 = 11.4 km/day
  - Earth's rotation ≈ 0.1 µs/day
- Range per time: 1 ns = 30 cm; 1 µs = 300 m. 5 places (12-gnss, 13-lab ×2, glossary).
- Error budget (12-gnss): UERE 4.3 m; PDOP 2 → 8.6 m; dual-frequency UERE 1.6 m → ≈3 m.
- Fix rate and accuracy, 6 places, all compatible:
  - "a few meters" (12-gnss, 13-lab, 07-electronics/17-sensors, 11-gnc/02, glossary-gnc-1)
  - 1–10 Hz (17-sensors, 11-gnc/01), "about once a second" (11-gnc/02)
  - ins-drift-growth widget: 5 m σ at 1 Hz
- DOP (13-lab, 12-gnss, gnss-dop-geometry SVG):
  - rating scale; "HDOP around 1, VDOP around 1.5" for a full open sky
  - default lab sky HDOP ≈ 1.5 (computed 1.51 with the default 6 satellites)
  - GDOP 3.2 for six and 2.3 for eight in the model comment (computed 3.24 and 2.32), and "even all eight … leave GDOP above 2" checks
  - one-overhead-three-on-horizon example: HDOP = VDOP = √(4/3) = 1.15, GDOP = √3 = 1.73 (checked)
  - SVG: HDOP √2/sin 90° = 1.4 and √2/sin 20° = 4.1
- Lab clock bias: 64 km / 213 µs in the text, 64.2 km / 214 µs in the notes and _gps-model TRUTH. Both right for their rounding.
- Galileo ≈ 23,200 km. 1 place (glossary-orbits-3 L21); correct (23,222 km). GLONASS and BeiDou are named only (glossary-comms-3 L158); no figures anywhere.

Constellations and latency
- Starlink first shell 53°, 1584/72/22, 550 km. 7 places (14, 11, orbit-zoo ×2, glossary-orbits-3 L54, constellation-viewer preset, network-model and laser-terminal widget constants).
- Footprint at a 25° mask (14 and the network-model widget's computed values; comments in D2):
  - λc 8.5° (8.46), 940 km either side of the track, 2λc 16.9°
  - period 95.5 min / 5,730 s; pass 270 s ≈ 4.5 min
- Starlink user link Ku (07: 10.7–12.7 GHz receive; 14: 11–14 GHz; em-waves table, D1); gateways Ka (14). Spot beam 1.75°, 17 km (glossary-comms-3). Deorbit 144 m/s, about 8 kg (14).
- GEO latency, 6 places (14 ×3, glossary-comms-3, orbit-zoo, glossary-orbits-3 L35, latency-by-route caption):
  - one way 239 ms (exact 238.7), "about 240 ms" in 14's notes and recap, "a quarter of a second"
  - round trip 477 ms / 0.48 s / "half a second"
- LEO latency 3.7 ms one way and 7.3 ms round trip (overhead); ~15 ms at the edge; "10–30 ms" in practice (14).
- Fiber at 0.67c (n ≈ 1.5). 4 places (14, latency-by-route widget, network-model FIBER_SPEED). Break-even ≈ 2,600 km (exact 2,576); transatlantic 36 ms against 28 ms; London–New York about 70 ms.
- 13-systems/03: 700 km in 2.3 ms (exact 2.33).
- OneWeb and Iridium are named once (glossary-orbits-3 L54). O3b, Kuiper and TDRS appear nowhere.

Light times
- 1 AU = 499 s = 8.3 min. 6 places (06 problem, 09 ×4, glossary-comms-2).
- Moon 1.3 s (09).
- Mars 3–22 min. 4 places (09, glossary-comms-2, 14 L290, 06 L345). Three one-way trips = 9–66 min (06); round trip 6–44 min (06 problem).
- Lander 10.8 min at 1.3 AU and 16.6 min at 2.0 AU (09); 1.5 AU = 12.5 min.
- Jupiter 35–52 min (glossary) and 43 min at 5.2 AU (09); Saturn 79 min; Pluto 4.6 h; Voyager 1 "more than 22 h" (see freshness note above).
- Voyager round trip "the better part of two days" (06 L35); "days" for three trips (06 L345).

Other arithmetic re-done and found right
- em-waves: GEO flux 6.2e-15 W/m² = −142.1 dBW/m²; hf/k = 0.4 K at 8.4 GHz.
- 04: 50 K, 1 MHz noise floor −151.6 dBW; P/N0 61.6 dB-Hz, 1.29 / 2.09 / 1.95 Mbit/s.
- 05: 16-QAM spacing costs 7 dB per symbol and 4 dB per bit.
- 08: all three ledgers; path losses 175.3 and 318.5 dB; 3×10¹⁷; 14 million; 2×10¹⁴; 360 / 180 Mbit/s; 9×10⁸ Hz; the margin-repair answer (3.0 / 3.5 / 3.0 / 3.0 dB).
- 09: rate scaling 144 × (160/1.5)² ≈ 1.6 Mbit/s.
- 10: kT = 0.026 eV, hν/kT ≈ 31, e⁻³¹ ≈ 4×10⁻¹⁴; at 3000 K hν ≈ 3kT.

## Could not settle
- DSN low-noise-amplifier physical temperature ("roughly 10 to 20 K" in the body of 09 and "within about 15 kelvin" in its summary). The two agree, but I found no DSN source for the actual cryogenic stage temperature (HEMT or maser). I'd need DSN 810-005 module 101/104 (70 m / 34 m subsystem pages) to confirm.
- Voyager 1's exact current X-band transmitter power and the soft "4 dB other losses / 4.5 dB required" inputs. The course flags these as approximate and they agree everywhere. A JPL Voyager telecom summary (DESCANSO series) would be needed to tighten them; no change is recommended.
