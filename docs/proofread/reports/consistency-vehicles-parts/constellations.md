# Constellations slice: navigation and communication constellations and networks

Reader: constellations. Repository: `.`. Read-only: no file in the repository was changed. Done 19 Dec 2026.

AUTHORING §9 gives only one figure in this slice: "GEO radius 42,164 km" (plus R = 6,371 mean / 6,378 equatorial, with "the Orbits part uses 6,378 km for orbit geometry"). Everything else was compared lesson against lesson, then checked by arithmetic, then against primary sources.

How I searched: all of `content/` and `src/widgets/` (md, yaml, svg, ts, tsx) for GPS/GNSS/Galileo/GLONASS/BeiDou, C/A, L1/L2/L5, 1575.42, chip and bit rates, atomic clocks, relativistic offsets, DOP; Starlink/shell/Walker/1584/72 planes/550 km/53°; Iridium, OneWeb, Kuiper, Globalstar, TDRS (none found); DSN sites, dishes, G/T, Doppler, light time; Molniya/Tundra; GEO slots; band letters (L/X/Ku/Ka). I tried comma, `{,}` and space thousands separators. I also recomputed the GPS lab's default-sky DOPs, convergence and no-clock error from the constants in `src/widgets/labs/_gps-model.ts` (plain Python in the scratchpad), and sampled `gps-ebn0` with `bun scripts/content.ts sample`.

## Disagreements

### 1. GPS navigation-message rate: problem `gps-ebn0` tells the learner 100 bit/s; the lesson and the glossary say 50 bit/s

Severity: a graded prompt states a figure for GPS that contradicts the lesson it sits in.

- `content/12-comms/12-gnss.md` (near line 162): `Rd: {choice: [50, 100]}`. The prompt (near line 168) then says: "A GPS receiver sees a signal power of … The navigation message runs at ${{Rd}}\,\text{bit/s}$." In `bun scripts/content.ts sample gnss --problem gps-ebn0 --n 6`, **5 of the 6 variants** read "The navigation message runs at $100\,\text{bit/s}$".
- `content/12-comms/12-gnss.md` (near line 116): "Each satellite has only 50 bits per second of data to send"
- `content/12-comms/12-gnss.md` (near line 128): "subtracting $10\log_{10}50 = 17$ … for the 50 bit/s message"
- `content/12-comms/glossary-comms-3.yaml` (pseudorandom-noise-code, near line 206): "With 50 bit/s data the processing gain is"

Right value: **50 bit/s**. Confidence high. The L1 C/A (LNAV) message is 50 bit/s (ESA Navipedia, "GPS Navigation Message": "modulated on both L1 C/A and L2 P(Y) carriers at 50 bps"). No GPS signal carries 100 bit/s of *data*. L2C CNAV is 25 bit/s, sent as 50 symbols/s (Navipedia, "GPS Signal Plan"). L5 CNAV and L1C CNAV-2 are 50 bit/s, sent as 100 symbols/s after rate-½ coding (USPTO filings that summarise IS-GPS-705). So 100 is a symbol rate, and the lesson never mentions it.

Replacement, `content/12-comms/12-gnss.md` near line 162: change `  Rd: {choice: [50, 100]}` to `  Rd: 50`. P and T still vary. The constant-parameter form is already used elsewhere, for example `clight: 299792458` in `doppler-v`.

### 2. DSN problem `doppler-v` has the station *transmitting* at 8.4 GHz, which the course calls the downlink frequency

Severity: a graded prompt describes something that contradicts two lessons. The arithmetic is self-consistent.

- `content/12-comms/09-deep-space-network.md` (near line 275): `fg: {choice: [2.1, 7.2, 8.4, 34.5]}`. The prompt (near line 281) says: "A station transmits a carrier at ${{fg}}\,\text{GHz}$ and receives it back from a transponding spacecraft"
- `content/12-comms/01-em-waves.md` (near line 73): "Deep space (downlink near 8.4 GHz, uplink near 7.2 GHz)"
- `content/12-comms/09-deep-space-network.md` (near line 249): "An X-band uplink runs at $f = 7.2\,\text{GHz}$."

The other three choices are the DSN's uplink frequencies (S 2.1, X 7.2 and Ka 34.5 GHz). The 8.40–8.45 GHz band is the X-band downlink, which a station receives and does not transmit. Confidence high.

Replacement: `  fg: {choice: [2.1, 7.2, 34.5]}`.

### 3. Molniya perigee is "about 500 km" in two lessons and "600 km" in the orbit-zoo table, its figure and the glossary

Severity: lessons read in sequence contradict each other. These are passing mentions; no graded number depends on the perigee.

- `content/10-orbits/02-conic-orbits.md` (near line 32): "from about 500 km above the southern hemisphere to 40,000 km above Russia"
- `content/10-orbits/05-keplers-equation.md` (near line 29): "perigee about 500 km up over the southern hemisphere, and apogee near 40,000 km"
- `content/10-orbits/01-two-body-problem.md` (near line 380): "passes perigee about 6,900 km from the Earth's center at 10.0 km/s" (that is ≈ 520 km up)
- `content/10-orbits/11-orbit-zoo.md` (near line 46): "| [Molniya](term:molniya-orbit) | 600 → 39,800 km | 11 h 58 min |"
- `content/10-orbits/figures/orbit-zoo-to-scale.svg` (line 11): "Molniya: 600 to 39,800 km,"
- `content/10-orbits/glossary-orbits-3.yaml` (molniya-orbit, near line 44): "a perigee near 600 km altitude then puts the apogee near 39,800 km"

Arithmetic:
- The course's own a = 26,562 km and e = 0.74 give r_p = 26,562 × 0.26 = 6,906 km: a perigee of ≈ 528 km and an apogee of ≈ 39,840 km.
- A 600 km perigee with the same a gives e = 1 − 6,978/26,562 = 0.737, which is still "≈ 0.74", and an apogee of 39,770 km.

So both versions round to the course's e, but the stated perigees differ by 100 km (20 %).

Right value: the usual textbook "typical Molniya orbit" is perigee ≈ 600 km, apogee ≈ 39,700 km, a ≈ 26,600 km, e ≈ 0.737. Source: Kidder & Vonder Haar (1989), *J. Atmos. Oceanic Technol.*, which is the source the Wikipedia "Molniya orbit" article cites. Real satellites varied by a few hundred km either side. Confidence medium that 600 is the better single figure; high that the course should pick one.

Replacement (smallest edit; the table, figure and glossary stay as they are):
- `02-conic-orbits.md`: "from about 500 km above the southern hemisphere to 40,000 km above Russia" → "from about 600 km above the southern hemisphere to 40,000 km above Russia"
- `05-keplers-equation.md`: "perigee about 500 km up over the southern hemisphere" → "perigee about 600 km up over the southern hemisphere"
- `01-two-body-problem.md`: leave it. "About 6,900 km from the center" is within 1.1 % of 6,978 km, and its 10.0 km/s and 1.5 km/s still hold. Changing it to 7,000 km would make v_p = √(398,600 × (2/7,000 − 1/26,600)) = 9.9 km/s, and that would ripple into `05-keplers-equation.md` near line 329 ("For a Molniya orbit $r_a/r_p = 6.7$, and the ratio is 45" would become 6.6 and 44).

### 4. Starlink's first shell is "at 550 km" everywhere, but during 2026 SpaceX has been moving those satellites down to about 480 km

Severity: a real-world value that is now off by more than 5 %. Internally the course is consistent: every place says 550 km.

- `content/10-orbits/11-orbit-zoo.md` (near line 290): "Starlink's first [[orbital-shell]], as publicly described, is $53° : 1584/72/F$, which is 72 planes of 22 satellites at 550 km."
- `content/12-comms/14-satellite-networks.md` (near line 132): "A satellite at 550 km goes once round the Earth in 95.5 minutes"
- `content/12-comms/11-optical-comms.md` (near line 411): "72 orbital planes with 22 satellites in each, at 550 km"
- `content/10-orbits/glossary-orbits-3.yaml` (walker-constellation, near line 54): "An example is Starlink's first shell, $53° : 1584/72/F$ at 550 km."
- `src/widgets/orbits/constellation-viewer.tsx` (line 22): `starlink: { z: 550, inc: 53, P: 72, S: 22, eps: 25 }`
- `src/widgets/comms/_network-model-truth.ts` (line 6): "circular orbit at h = 550 km, R_E = 6371 km"
- `src/widgets/comms/_laser-terminal-model.ts` (line 27): "550 km, 22 satellites per plane"

Evidence:
- On 1–2 Jan 2026 Starlink announced that all ~4,400 satellites at ~550 km would be lowered to ~480 km during 2026 (The Register and Space.com, 2 Jan 2026).
- ISPreview, 13 Mar 2026: 652 satellites lowered and 972 on the way down.
- Starlink's own space-safety page, "Constellation Altitudes" (fetched today), says it is "lowering all of its satellites to below 500km". It lists the 53° broadband shell at 463 km mean semi-major-axis altitude and says the "current plan is to complete shell lowering by end-of-year 2026".

I could not confirm that the lowering had finished by 19 Dec 2026. Confidence high that "550 km" no longer describes the operating first shell; medium on today's exact altitude.

Recommendation: keep 550 km in every worked example, problem and widget. They are good exercises, and the course frames them "as publicly described". Add one dated clause at the first mention:
- `11-orbit-zoo.md` near line 290: "Starlink's first [[orbital-shell]], as publicly described, is $53° : 1584/72/F$, which is 72 planes of 22 satellites at 550 km." → "Starlink's first [[orbital-shell]], as originally filed, is $53° : 1584/72/F$, which is 72 planes of 22 satellites at 550 km (in 2026 SpaceX began moving these satellites down to about 480 km)."
- Optional, `14-satellite-networks.md` near line 132: "A satellite at 550 km goes once round the Earth in 95.5 minutes" → "A satellite at 550 km (the first shell's altitude as filed; SpaceX lowered it to about 480 km in 2026) goes once round the Earth in 95.5 minutes"

## Notation

1. **Band letters (naming, not numbers).** The em-waves table and glossary use the IEEE limits.
   - `content/12-comms/glossary-comms-1.yaml` near line 16: "X (8–12), Ku (12–18) or Ka (26.5–40 GHz), using the IEEE letter convention"
   - `01-em-waves.md` near line 74: "| Ku | 12–18 GHz | 1.7–2.5 cm | Satellite TV and broadband; Starlink user terminals |"

   The same em-waves table's X row puts the uplink at 7.2 GHz, below 8 GHz. Other lessons use the satellite-industry sense of the names:
   - `07-antennas.md` near line 358: "it receives in the Ku band, near 10.7 to 12.7 GHz"
   - `14-satellite-networks.md` near line 39: "publicly filed designs put it in Ku-band, roughly 11 to 14 GHz"
   - near line 41: "(publicly, Ka-band)". From memory, not re-checked: satellite Ka-band downlinks start near 17.7 GHz, below the table's 26.5 GHz.

   The em-waves lesson already says (near line 66) "The limits below are approximate, and you'll see slightly different ones quoted." Suggested replacement for that sentence: "The limits below are approximate, and you'll see slightly different ones quoted; satellite services stretch them further, so the deep-space X-band uplink sits at 7.2 GHz and Ku-band satellite downlinks start near 10.7 GHz."
2. **Thousands separators.** `content/10-orbits/16-lab-orbit-sandbox.md` near lines 137–138 has "the GPS altitude of 20 200 km" and "geostationary altitude (35 786 km)". Everywhere else the course writes "20,200 km" and "35,786 km" in text, and `20{,}200` in math. Replacements: "the GPS altitude of 20,200 km" and "geostationary altitude (35,786 km)".
3. **Relativity recap rounding (nit).** The gnss body gives "7.2 µs/day" and "45.7 µs/day" (near lines 348, 354), which net to 38.5. The recap (near line 403) has "Relativity: −7 µs/day (speed) + 45 µs/day (gravity) gives about +38 µs/day". `glossary-comms-3.yaml` near line 231 has "general relativity speeds them by about 45 µs/day". 45.7 is truncated to 45 so that 45 − 7 = 38; this is the popular triple and is internally consistent. Optional recap: "Relativity: −7.2 µs/day (speed) + 45.7 µs/day (gravity) gives about +38 µs/day, or 11 km/day of range if ignored."
4. **GPS radius in different spellings, all consistent.**
   - 26,560 km: `_gps-model.ts` `R_GPS_KM = 26_560`
   - 26,562 km: orbit-zoo near line 76 and the Molniya glossary
   - 26,571 km: gnss, "r = 20,200 + 6,371", using the mean R
   - ≈ 26,600 km: orbital-elements Molniya row
   - altitude z = 20,180 km with R = 6,378 km (26,558 km): constellation-viewer

   These are within rounding and the radius each place states. The gnss lesson uses 6,371, which is outside the Orbits part, so this agrees with §9.
5. **Starlink period.** 95.6 min in `11-orbit-zoo.md` (R = 6,378) and 95.5 min / 5,730 s in `14-satellite-networks.md` (R = 6,371). Each lesson states its R, so this is fine.

## Checked and consistent

**GPS orbit and constellation**
- GPS altitude 20,200 km: 14 places, all agree. They are: gnss ×3, orbit-zoo ×3, glossary-comms-3, glossary-orbits-3, perturbations table, space-environment, `orbit-zoo-to-scale.svg`, lab-orbit-sandbox, the hohmann-transfer and orbit-sandbox widgets, and the `_gps-model.ts` comment. The constellation-viewer uses 20,180.
- GPS period (half a sidereal day, ≈ 12 h, 11 h 58 min, repeating ground track): 6 places.
- GPS design of 24 satellites in 6 planes at 55°: 3 places (orbit-zoo ×2; constellation-viewer `P: 6, S: 4, inc: 55`).
- GPS satellites flying: "about 30" in gnss, "about 31" in orbit-zoo ×2, "30 satellites" in space-environment. Real figure 31–32: the NAVCEN status table lists 32 SVNs; gps.gov gave 31 in 2023.
- "Each satellite sees over a third of the Earth" (orbit-zoo): 38 % of the surface at 0° elevation and 34 % at a 5° mask.

**GPS signal**
- L1 at 1575.42 MHz / 1.575 GHz: 3 places. "L-band (about 1.2 to 1.6 GHz)" in the em-waves problem covers L5, L2 and L1.
- C/A code of 1,023 chips at 1.023 Mchip/s, repeating every 1 ms; a chip of 0.98 µs ≈ 293 m; newer signals at 10× the chip rate: 3 places.
- Navigation message 50 bit/s: 3 places, plus em-waves "a few tens of bit/s". The exception is Disagreement 1.
- Processing gain 20,460 ≈ 43 dB; −158.5 dBW; N = −141 dBW; C/N0 45.5 dB-Hz; Eb/N0 28.5 dB; "about 17 dB below the noise": 3 places, arithmetic rechecked.
- Gold-code cross-correlation ≈ 24 dB down: 2 places.

**Clocks, relativity and errors**
- Relativity: 5 places (gnss body, recap, frontmatter notes, problem solution, glossary). Recomputed at r = 26,571 km:
  - v = 3,873 m/s
  - special relativity 8.35×10⁻¹¹ → 7.21 µs/day
  - general relativity 5.29×10⁻¹⁰ → 45.7 µs/day
  - net 38.5 µs/day = 4.46×10⁻¹⁰ → 11.5 km/day ("11.4 km" from 38.0 µs)
- The `relativity-drift` altitude range of 15,000–36,000 km excludes 20,200, but the problem names no system and its solution quotes the GPS check. This is not a disagreement.
- UERE budget: iono 4, clock/orbit 1, multipath 1, troposphere 0.5, receiver 0.3 → √18.3 = 4.3 m. The `uere-budget` ranges contain every lesson value.
- Atomic clocks (cesium, rubidium, hydrogen maser) and quartz ≈ 1 part per million: 3 places.
- GPS fix rate 1 Hz / 1–10 Hz, with a few metres per fix (ins-drift widget `GPS_SIGMA = 5`): 4 places.

**GPS lab (recomputed from `_gps-model.ts`: R_GPS 26,560 km, TRUTH, DEFAULT_SKY)**
- Default six-satellite sky: HDOP 1.51, VDOP 2.30, GDOP 3.24. With all eight: GDOP 2.32, HDOP 1.04. These match "With the default sky the HDOP is about 1.5", "GDOP ≈ 3.2 for six and still ≈ 2.3 for all eight" and "even all eight in this sky leave GDOP above 2". The test asserts default GDOP between 2 and 4.
- Noise-free Gauss–Newton from the Earth's center: position error 6,371 → 1,299 → 42.7 km → 49 m → converged. This matches "fall from 6,400 km to about 1,300 km, then to a few tens of kilometers, then to tens of meters".
- Fix with the clock left out: 89 km off (E 9.5, N 28.6, U −83.9 km). This matches "nearly 100 km away, mostly downward"; "about 90 km" would be closer.
- c·b = 64.2 km = 214.1 µs, matching "64 km … ≈ 213 µs" and the notes' "≈ 214 µs".

**GEO**
- 35,786 km / 42,164 km (§9), 239 ms one way / 477 ms round trip, "265,000 km round" (2π × 42,164 = 264,924): orbit-zoo, satellite-networks, link-budget, vis-viva, the viewer, the sandbox and the latency-by-route widget.

**Starlink**
- Shell 53°:1584/72/F, 72 × 22, 550 km, 25° mask: 10 places (orbit-zoo ×3, glossary ×2, optical, satellite-networks, constellation-viewer, network-model, laser-terminal-model). See Disagreement 4 for its 2026 status.
- Footprint λ = 8.45° (R 6,378) / 8.5° (R 6,371); radius 940–941 km; edge slant 1,120–1,123 km; pass ≈ 4.5 min; none beyond ≈ 61° (53 + 8.45); 1,584 ≈ 8.6 × the floor of 184: 6 places, including `satellite-networks-footprint.svg`.
- "About ten in view" at mid-latitudes: an estimate with the latitude-density factor gives ≈ 9–12.
- Latency 3.7 ms one way / ≈ 7 ms round trip (7.3 ms in orbit-zoo): 5 places, including the latency-by-route widget.
- Laser inter-satellite links ≈ 100 Gbit/s: 2 places.
- In-plane spacing 1,977 km (widget) and "about 1,980 km" (optical); 2π × 6,921/22 = 1,976.6 km.
- Speed 7.6 km/s: 3 places.
- "By 2025 roughly two-thirds of all the working satellites": Look Up gave 64 % in Oct 2025, and late-2026 counts are ≈ 66 %.
- "More than a hundred thousand" collision-avoidance manoeuvres per half-year: 144,404 (Dec 2024–May 2025), 148,696 (Jun–Nov 2025), 207,152 (Dec 2025–May 2026).
- Deorbit from 550 km: 144 m/s, with Isp 1,500 s inside the electric-propulsion Hall range "≈ 1,500–2,500 s". The V2 Mini thruster's 2,500 s is quoted separately, and the deorbit example names no satellite.

**Deep Space Network**
- Three sites "roughly a third of the way around". Real longitude gaps are 113°, 153° and 94°, matching "95° to 155°".
- 70 m dish 74.2–74.3 dBi; 34 m dish 68 dBi; (70/34)² = 6.3 dB.
- T_s ≈ 20 K; G/T ≈ 61 dB/K. The home TV dish at 14.6 dB/K matches the glossary's "about 15 dB/K".
- Arraying +2.3 dB / "+2 to +3 dB".
- 7.2 GHz → 20.8 mm/s per Hz.
- These DSN figures span 5+ places across the antennas, link-budget, DSN and glossary files.
- Light time 499 s/AU; Moon 1.3 s; Mars 3–22 min; Jupiter 35–52 min; Voyager 1 > 22 h; Curiosity ≈ 14 min: 4 places.
- Voyager 1 link as used with the DSN: 23 W (13.6 dBW), 3.7 m dish 48.1 dBi, 8.42 GHz, 160 AU, C = 2.2×10⁻¹⁹ W, 29.1 dB-Hz, 144–290 bit/s against the actual 160 bit/s: 6 places, including the `_comms2-link.ts` preset. The DSN rate table's "160 AU … 144 bit/s" matches link-budget.

**Optical**
- LLCD: 2013, 622 Mbit/s, ≈ 0.5 W, 384,000 km.
- DSOC: flight telescope "roughly 20 cm" in the text and 22 cm in the problem, with the 5 m Palomar telescope.
- LCRD: GEO relay with ground stations in California and Hawaii.
- Point-ahead 2v/c = 51 µrad at 7.6 km/s.
- Text, problems and the laser-terminal widget all agree.

**Molniya, Galileo and other figures**
- Molniya period 11 h 58 min, e ≈ 0.74, i = 63.4°, ω = 270°: 9 places.
- Molniya dwell, recomputed: 11.05 h north of the equator and 8.80 h beyond the minor axis. This matches keplers-equation, "more than 11 hours north of the equator, and 8.8 hours in the half of the ellipse farther from the Earth".
- Orbit-zoo's "roughly eight of its twelve hours high over Russia" and the glossary's "about eight hours" describe the usable window near apogee, a different region. They are consistent.
- Galileo ≈ 23,200 km: 1 place; the real value is 23,222 km.
- Perturbations table, point-mass gravity at 20,200 km: 0.56 m/s² (computed 0.565).

## Single-place errors noticed

None beyond Disagreements 1 and 2, which are each a single problem parameter that contradicts its own lesson.

## Could not settle

- **Starlink lowering.** I could not confirm whether the 550 → ≈ 480 km lowering was complete by 19 Dec 2026. The latest progress figure I found is from 13 Mar 2026; Starlink's page says the plan is to finish by the end of 2026. See Disagreement 4.
- **GPS operational count.** I could not confirm 31 versus 32 today. The NAVCEN table lists 32 SVNs, 3 of them marked unusable when I fetched it. Secondary sources say 32 after the April 2026 GPS III launch. The course's "about 30" and "about 31" are fine either way.
- **Topics the course does not cover, so there was nothing to compare:**
  - GPS dates (first launch, full operational capability, Selective Availability switched off)
  - GLONASS and BeiDou figures
  - Iridium, OneWeb, Kuiper and TDRS
  - DSN transmitter powers
  - Tundra beyond its name

## Sources (web, fetched or searched 19 Dec 2026)

- ESA Navipedia, GPS Navigation Message: https://gssc.esa.int/navipedia/index.php/GPS_Navigation_Message
- ESA Navipedia, GPS Signal Plan: https://gssc.esa.int/navipedia/index.php/GPS_Signal_Plan
- L5 symbol rate of 100 sps with rate-½ FEC (USPTO filing): https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/10564290
- Molniya orbit (citing Kidder & Vonder Haar 1989): https://en.wikipedia.org/wiki/Molniya_orbit
- Starlink, Constellation Altitudes: https://space-safety.starlink.com/docs/space-safety-articles/constellation_altitudes
- The Register, 2 Jan 2026: https://www.theregister.com/2026/01/02/starlink_lower_orbits/
- ISPreview, Mar 2026: https://ispreview.co.uk/index.php/2026/03/starlink-start-lowering-altitude-of-4400-leo-broadband-satellites-to-boost-safety.html
- NAVCEN GPS constellation status: https://www.navcen.uscg.gov/gps-constellation
- gps.gov: https://www.gps.gov/node/198
- Collision-avoidance counts: https://www.altagrove.com/grovewire-news/spacex-148696-starlink-collision-maneuvers-in-6-months-ending-nov-30-continued-issues-with-operators-slipshod-reporting
- Active-satellite share: https://www.tradeandindustrydev.com/industry/aerospace-defense/survey-says-orbital-traffic-surges-13026-active-35036.md
