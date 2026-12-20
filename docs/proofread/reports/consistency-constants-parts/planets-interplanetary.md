# planets-interplanetary

## Disagreements (most serious first)

### D1. Saturn's distance from the Sun: 9.537 AU in the orbits part, 9.58 AU in the power lesson
Right value: 9.54 AU. It is the semi-major axis in JPL's approximate mean elements, "9.53667594" au (https://ssd.jpl.nasa.gov/planets/approx_pos.html, Table 1). Venus 0.7233, Mars 1.5237 and Jupiter 5.2029, which both lessons use, come from the same table. It is also what Kepler III gives from the course's own Saturn period: (10,759/365.256)^(2/3) = 9.538. 9.58 (≈ 9.5826) and the NASA fact sheet's 1,432.041e6 km = 9.573 AU (https://nssdc.gsfc.nasa.gov/planetary/factsheet/saturnfact.html) are osculating values, which Jupiter pulls about 0.4% off the mean. All three are in circulation; what matters is to use one. Confidence: medium.
Places:
- `content/10-orbits/12-interplanetary.md` (≈L165): "- {planet: Saturn, a2: 9.537}" — OK
- `content/10-orbits/12-interplanetary.md` (≈L360): "- {planet: Saturn, T2: 10759}" — OK (Kepler III gives 9.538 AU)
- `content/12-comms/09-deep-space-network.md` (≈L193): "| 9.5 | Saturn | 79 min | ≈ 41 kbit/s |" — OK (rounded)
- `content/13-systems/02-space-power.md` (≈L104): "- {body: Saturn, d: 9.58}" — WRONG (the only one of its five rows not taken from the mean elements: Venus 0.723, Mars 1.524, Ceres 2.77, Jupiter 5.203)
- `content/13-systems/02-space-power.md` (≈L376): "at Saturn, 9.58 AU out, it's down to $1361/9.58^2 \approx 15\,\text{W/m}^2$" — WRONG
Replacements:
- `content/13-systems/02-space-power.md`: "- {body: Saturn, d: 9.58}" → "- {body: Saturn, d: 9.54}"
- `content/13-systems/02-space-power.md`: "at Saturn, 9.58 AU out, it's down to $1361/9.58^2 \approx 15\,\text{W/m}^2$" → "at Saturn, 9.54 AU out, it's down to $1361/9.54^2 \approx 15\,\text{W/m}^2$"
Notes: `power-at-distance`'s Saturn answer rises by 0.8%: the flux goes from 14.83 to 14.95 W/m², inside the default 2% tolerance, and "≈ 15" stays true. Nothing else depends on it. Going the other way instead (9.57 or 9.58 in 12-interplanetary) would break the agreement with the 10,759-day period the same lesson uses. Saturn's μ 3.793e7 and R 60,268 appear once each (14-gravity-assist) and match NASA's 37.931e6 and 60,268.

### D2. Mars radius: the equatorial 3,396 km appears unlabelled in two problems, and one of the two areostationary altitudes is measured from the mean radius
Right value: mean radius 3,389.5 km (§9 rounds it to 3,390), equatorial 3,396.2 km (NASA Mars fact sheet, https://nssdc.gsfc.nasa.gov/planetary/factsheet/marsfact.html). Both are right. 3,396 should be called "equatorial" wherever it is shown, and an altitude above the equator (areostationary) should be measured from the equatorial radius. Confidence: high. Severity: low; no answer is affected.
Places:
- `AUTHORING.md` §9 (≈L683): "Mars: $\mu = 4.283\times10^{13}$, $R = 3390\,\text{km}$, surface $g = 3.71$." — OK
- `content/01-mechanics/07-gravitation.md` (≈L73): "| Mars | $4.283\times10^{13}$ | 3,390 | 3.7 |" — OK (3,390 is used 32 times in 13 files, plus `R_mars` 3.3895e6 in src/core/expr.ts and `R_MARS` in src/widgets/lib/math.ts)
- `content/10-orbits/12-interplanetary.md` (≈L235): "Mars has $\mu = 4.283\times10^4\,\text{km}^3/\text{s}^2$ and a radius of 3390 km" — OK
- `content/10-orbits/08-launch-windows.md` (≈L212, L220): "- {body: Mars, R: 3396, day: 88643}" with the prompt "which has an equatorial radius of ${{R}}\,\text{km}$" — OK (labelled)
- `content/10-orbits/10-perturbations.md` (≈L165, L285): "- {body: Mars, mu: 42828, R: 3396, J2: 0.001956}" under "Here $R$ is the equatorial radius" — OK (J2 needs the equatorial radius)
- `content/10-orbits/11-orbit-zoo.md` (≈L85, L92): "- {body: Mars, mu: 4.283e13, Tday: 88643, R: 3396, k: 1, what: one Martian sidereal day}", first prompt "an equatorial radius of ${{R}}\,\text{km}$" — OK
- `content/10-orbits/11-orbit-zoo.md` (≈L94), second prompt: "What altitude above {{body}} (radius ${{R}}\,\text{km}$, $\mu = {{mu}}\,\text{m}^3/\text{s}^2$)" — WRONG (shows "radius 3396 km" for Mars, unlabelled)
- `content/10-orbits/14-gravity-assist.md` (≈L139): "- {planet: Mars, mu: 42830, R: 3396, z: 300}", with prompts "radius ${{R}}\,\text{km}$) with $v_\infty" and "The planet has radius ${{R}}\,\text{km}$" — WRONG (unlabelled; all five rows are equatorial radii: Venus 6052, Earth 6378, Mars 3396, Jupiter 71492, Saturn 60268)
- `content/10-orbits/03-vis-viva.md` (≈L300, L320): "- {body: Mars, Body: Mars, mu: 42828, R: 3390, Tsid: 88642.7, name: areostationary}" → solution "That's an altitude of about ${{z:4}}\,\text{km}$" shows 17,040 km — WRONG (the altitude above the equator is taken from the mean radius, so `sync-orbit-altitude` in 11-orbit-zoo gets 17,032 km for the same orbit)
Replacements:
- `content/10-orbits/14-gravity-assist.md`: "radius ${{R}}\,\text{km}$) with $v_\infty" → "equatorial radius ${{R}}\,\text{km}$) with $v_\infty"
- `content/10-orbits/14-gravity-assist.md`: "The planet has radius ${{R}}\,\text{km}$" → "The planet has equatorial radius ${{R}}\,\text{km}$"
- `content/10-orbits/11-orbit-zoo.md`: "What altitude above {{body}} (radius ${{R}}\,\text{km}$," → "What altitude above {{body}} (equatorial radius ${{R}}\,\text{km}$,"
- `content/10-orbits/03-vis-viva.md`: "- {body: Mars, Body: Mars, mu: 42828, R: 3390, Tsid: 88642.7, name: areostationary}" → "- {body: Mars, Body: Mars, mu: 42828, R: 3396, Tsid: 88642.7, name: areostationary}"
Notes: No answer changes. The prompts already give R. `stationary-orbit`'s answer is the orbit radius a = 20,428 km, which R does not enter, and R is never shown in its prompts. Only its solution text moves, from 17,040 to 17,030 km, which matches 11-orbit-zoo (a − R = 20,427.6 − 3,396 = 17,031.6). Out of slice, the same fix applies: `required-periapsis` in 14-gravity-assist says "radius ${{R}}\,\text{km}$) that turns" for Earth 6378 and Jupiter 71492; `stationary-orbit`'s Earth row uses R 6371 and gives "about 35,790 km", the same at 4 significant figures as the 35,786 km in 11-orbit-zoo, so it can stay (earth-orbits checker).

## Checked and consistent
- Mars μ = 4.283e13 m³/s² / 42,828 / 42,830 / 4.283×10⁴ km³/s²: about 25 places (07-gravitation table and four cases, glossary-mechanics-b, 01-two-body, 03-vis-viva ×3, 04-orbital-elements, 05-keplers, 06-orbital-maneuvers, 07-oberth, 09-rendezvous, 10-perturbations ×2, 11-orbit-zoo, 12-interplanetary prose and `mars-capture`, 14-gravity-assist, 05-mars-mission; `mu_mars` 4.282837e13 in expr.ts, `MU_MARS` in math.ts). NASA: 0.042828e6 km³/s².
- Mars radius 3,390 km mean, 3,396 km equatorial: see D2. No Mars mass is stated anywhere.
- Mars surface g = 3.71 m/s² (02-vectors-kinematics, 06-circular-motion, 03-propulsion/04-delta-v-budgets case, 04-flight/01-atmosphere case, 05-mars-mission ×5 including `mars-terminal-velocity`, §9), and "3.7" in the 07-gravitation table: 10 places, consistent. Remark only: 3.71 is μ/R² with the equatorial radius (42,828/3,396.2² = 3.713); with §9's 3,390 it is 3.727. NASA's sheet now lists 3.73 (mean) and 3.69 (equator, with rotation). No place in the course shows 3.73, and the 0.5% gap is inside every tolerance, so change nothing.
- Mars escape speed 5.03 km/s (05-mars-mission) and "from Mars, $5.0\,\text{km/s}$" (glossary-mechanics-b): 2 places; √(2μ/R) = 5.027 (NASA 5.03).
- Mars sidereal rotation 88,642.7 / 88,643 s: 4 places (03-vis-viva, 04-orbital-elements `track-shift`, 08-launch-windows, 11-orbit-zoo; NASA 24.6229 h = 88,642 s). No sol (solar day) is stated anywhere.
- Mars year 687 / 687.0 / 686.98 d: 5 places (12-interplanetary prose and `synodic-period`, 16-lab, 10-perturbations `sso-inclination`, porkchop-plot.tsx `orbitPath(MARS, 687)`); NASA 686.980.
- Mars distance from the Sun 1.524 / 1.5237 / 1.52 / 1.523679 AU, 2.279e8 / 2.2795e8 km: about 12 places (12-interplanetary, 13-lamberts, 15-three-body case, 16-lab, 06-thermal/03-radiation-space table, 13-systems/02-space-power ×3, 05-mars-mission, _orbit-helio.ts, _orbitsb-lambert.ts 1.52371034, thermal widget); NASA 227.956e6 km = 1.5237 AU. Perihelion and aphelion are not stated.
- Mars orbit e = 0.093 and inclination 1.85°: 3 places plus the widget (0.0933941, 1.8497°); NASA 0.0935, 1.848°.
- Mars orbital speed 24.13 km/s (12-interplanetary; the circular speed at 1.524 AU) and "Mars covers about 2 million km a day" (16-lab; 24.13 × 86,400 = 2.08 Mkm): consistent (NASA mean 24.08).
- Sunlight at Mars "about 590 W/m²" (02-space-power L45, its recap, its author note (not shown); 05-mars-mission prose and problem `S = 1361/1.524²`): 1361/1.524² = 586 (NASA 586.2); daily mean 190 W/m² (05-mars-mission). Jupiter "about 50" (×4 in 02-space-power, matching Juno's 14 kW → ~500 W: 14,000/5.2² = 518); Saturn "≈ 15" (D1).
- Mars atmosphere (05-mars-mission, 04-flight/01-atmosphere case and glossary-flight, 06-thermal albedo case):
  - pressure "about 610 Pa", "under 1% of the Earth's" (0.60%); column 610/3.71 = 165 kg/m², "less than 2%" of Earth's (1.6%)
  - ρ ≈ 0.015 kg/m³ (×2; problem range 0.012–0.020); H ≈ 11 km (05-mars-mission; glossary-flight "For Mars it is about 11 km"; case 191 × 210/3.71 = 10.8 km)
  - T ≈ 210 K (case Tb 210; equilibrium-temperature case 209.8 K); "95% carbon dioxide" (×2 plus the propellant-plant SVG); speed of sound "about 240 m/s" (one place)
  - All self-consistent: 610/(191 × 210) = 0.0152; ρH = p/g = 165. NASA: 636 Pa at mean radius (400–870 Pa with season), 0.016 ± 0.006 kg/m³, 11.0 km, ~214 K, 95.1% CO₂.
  - The brief's "≈ 0.020 kg/m³" is NASA's old figure. Its own p and T give 0.016, so 0.015 should stay.
- Mars sphere of influence ≈ 577,000 km / 0.58 million km: 4 places (16-lab, glossary-orbits-3, _orbit-helio.ts, orbit-mission-planner.tsx); computed 577,200 km.
- Mars J2 0.001956 / 1.96×10⁻³: 3 places (10-perturbations ×2, glossary-orbits-2).
- Low-Mars-orbit speed and period appear only as problem data (from g and R, or μ and R). The 400 km circular speed 3.36 km/s (12-interplanetary) appears once.
- Phobos, Deimos, solar escape speed at 1 AU, and Jupiter or Saturn transfer times are not mentioned anywhere.
- Earth sphere of influence 925,000 km / 0.925 million km / "nearly two million kilometers across": 5 places (12-interplanetary ×2, glossary-orbits-3 ×2, `R_SOI = 9.25e8` in _orbit-sim.ts); computed 925,300 km. Jupiter ≈ 48 million km (glossary-orbits-3; computed 48.2).
- Venus a 0.7233 / 0.723 AU / 1.082e8 km, μ 324,860, R 6,052, scale height ≈ 16 km (glossary-flight; case 191 × 730/8.87 = 15.7 km), 0.72 AU → 328 K (06-thermal), Hohmann v∞ 2.50 km/s and 146 d (12-interplanetary): about 9 places, consistent.
- Jupiter (about 20 places, consistent):
  - a 5.2029 / 5.203 / 5.2 AU / 7.785e8 km; period 4,332.6 d; V_J 13.06 km/s
  - μ 1.267e8 km³/s², R 71,492 km (equatorial)
  - mass ratio 9.546e-4 / 0.000954 (lagrange widget); Sun–Jupiter barycenter ≈ 742,000 km (computed 742,200)
  - light time 35–52 min (09-deep-space-network, glossary-comms-2) and 43 min at 5.2 AU
- Uranus "about 19 AU" (14-gravity-assist; NASA 19.19); Neptune 30 AU; Voyager 2 launched 1977, at Neptune "twelve years later" (14-gravity-assist), at Uranus in 1986 (06-error-correction) and Neptune in 1989 (09-deep-space-network): consistent.
- Pluto (all consistent):
  - "| 33 | Pluto | 4.6 h |" (33 × 499 s = 4.57 h; Pluto was 32.9 AU out at the 2015 flyby)
  - Pluto–Charon masses 1.303e22 and 1.586e21 kg, separation 19,596 km, Pluto's radius 1,188 km (01-two-body, 15-three-body)
  - barycenter "about 2,100 km, outside Pluto" (glossary-orbits-1; computed 2,110 km); mass ratio "about 8"; μ 0.1085 (lagrange-points.tsx; 1.586/14.616 = 0.1085)
  - New Horizons "of the order of a kilobit per second", "more than a year" to return its data
- Titan: H ≈ 20 km (glossary-flight; case 290 × 92/1.35 = 19.8 km), "a seventh of Earth's gravity" (1.35/9.81 = 0.138), masses 5.683e26 / 1.345e23 (15-three-body): consistent. Ceres 2.766 (16-lab) / 2.77 AU (02-space-power): consistent.
- Earth→Mars Hohmann figures agree in every place and match §9:
  - Values: a_t = 1.888e8 km = 1.262 AU, v_p 32.73, v_a 21.48, v∞ 2.94 (2.945) at the Earth and 2.65 at Mars, 259 d.
  - Places: 12-interplanetary; 03-vis-viva (2.94, 10.85, 11.24, 3.57); 07-gravitation (11.24, 10.85, 2.9); glossary-orbits-1 and -3; 05-mars-mission; 13-lamberts; 16-lab; SVGs vis-viva-excess-triangle (10.85, 2.94, 11.24, 7.67, 0.39, 3.57), interplanetary-phase-angle (44°, "Mars moves 136° in 259 days") and mars-mission-dv-chain.
- C3 8.67 / "8.7"; "about 8 to 16 km²/s²" (glossary-orbits-3); `c3-to-burn` range [8, 16]; `departure-burn` range [8, 20]; "from about 8 km²/s² in the best years to well above 10 in the worst, on a cycle of about 15 to 17 years"; porkchop contours from 9 up: consistent.
- Trans-Mars injection 3.57 / 3.6 km/s (about 12 places, consistent):
  - Places: 04-delta-v-budgets table "| LEO → trans-Mars injection | 3.6 |" and its case (3600 m/s); delta-v-budgets-map.svg; glossary-prop-1; glossary.yaml; glossary-orbits-1 and -3; 04-orbital-refilling (13 = 9.4 + 3.6); 05-mars-mission; 13-lamberts; §9.
  - 03-vis-viva computes it from r = 6,771 km and glossary-orbits-3 from r = 6,778 km. Both give 3.57 (Earth-radius convention, earth slice).
- Capture into a 400 km circular orbit at Mars: 2.08 / 2.1 km/s (12-interplanetary, the 04-delta-v-budgets table "| Mars arrival → low Mars orbit (by engine) | 2.1 |" and its map SVG, glossary-orbits-3 "≈ 2.1 km/s"); "into a loose ellipse under 1 km/s" (computed 0.91 km/s into a one-sol orbit): consistent.
- 05-mars-mission, prose, table and SVG all agree:
  - entry 5.6 km/s (computed 5.60 at 125 km) and ½v² ≈ 16 MJ/kg
  - landing "≈ 0.7–1 (estimate)"
  - ascent ideal 5.7 (√(5.03² + 2.65²) = 5.69) and "≈ 6 (with losses)"
  - Earth entry "≈ 11.5 km/s" (computed 11.46)
  - corrections ≈ 0.1
  - fast transits verified by recomputation: 200 d 3.64 / 3.96 / 6.3; 180 d 3.71 / 4.96 / 7.0; 150 d 3.94 / 7.00 / 8.6
- Synodic period 780 d / 26 months (25.6): about 14 places, consistent (12-interplanetary, 16-lab, glossary-orbits-2, 08-launch-windows, 09-rendezvous, 09-deep-space-network solar conjunction, 04-orbital-refilling, 05-mars-mission ×5, _orbit-helio.ts, §9). Phase angle 44.3° / 44° and Mars's 135.7° / 136° sweep: 3 places; departure ~96 days before opposition (computed 96).
- Wait at Mars 454 d (12-interplanetary, 05-mars-mission ×3, dv-chain SVG, glossary-capstone-2) and "roughly 450 days"; round trip 972 d ≈ 2.7 years (×5): consistent.
- Porkchop windows: the oppositions in porkchop-plot.tsx (2027-02-19, 2029-03-25, 2031-05-04, 2033-06-27) are correct, and the labels 2026 / 2028–29 / 2031 / 2033 fit departures about 96 d earlier.
- Lambert 200-day example (13-lamberts): Δθ 149.1°, c 2.437, s 2.480, a_m 1.240, t_m 252 d, t_p 107 d, a 1.292 AU, e 0.226, C3 10.2, v∞ at Mars 3.94. All recomputed; it agrees with the 200 d row of 05-mars-mission.
- Perseverance, 30 July 2020 to 18 February 2021 = 203 d: 2 places. "Type I … roughly 140°" checks out (computed 143° from JPL mean elements).
- Gravity assists (14-gravity-assist and its SVG; all recomputed):
  - Jupiter example: V_J 13.06, probe 7.41, v∞ 5.64, r_p 714,900 km, e 1.180, δ 115.9°, 16.3 km/s, Δv 9.6, aphelion ≈ 19 AU
  - largest-turn table: 42 / 7.9 / 7.3 / 3.6 / 1.7 km/s
  - grand tour once in ~175 years; Parker: 7 Venus flybys, perihelion about 6 million km from the surface at about 190 km/s; Cassini VVEJGA
- Light time 499 s/AU (8.3 min) (all consistent):
  - Mars "3 to 22 min", from about 0.37 AU and about 2.7 AU: 09-deep-space-network table and recap, 06-error-correction ("between about 3 and 22 light-minutes", "6 to 44 minutes" round trip), 14-satellite-networks, glossary-comms-2, an author note (not shown)
  - Mars at closest 5.6e7 km in 10-laser-physics (= 0.37 AU); the link budget's Mars range of 80–380 million km
  - rate table: 1.5 AU 12.5 min, 5.2 AU 43 min, 9.5 AU 79 min, 33 AU 4.6 h, 160 AU 22 h
  - Curiosity's confirmation ~14 min; lander at 1.3 AU 10.8 min and at 2.0 AU 16.6 min
- Voyager 1 (comms lessons 01, 04, 06, 07, 08, 09, glossary-comms-2, `_comms2-link.ts` d = 160 AU): "more than 160 AU" / "160 times farther", ~3.6 AU a year, 23 W, 3.7 m dish, more than 22 h one way, "the better part of two days" there and back, ~160 bit/s. The Voyager RTGs gave 470 W in 1977, and 0.5^(49/87.7) = 0.68 (02-space-power). Consistent.
- Curiosity: landed August 2012; L/D about 0.24; 20 km × 7 km ellipse (11-gnc/09-entry-guidance); "seven minutes of terror"; hydrazine descent engines (03-specific-impulse ×2); generator 110 W of electricity from 2,000 W of heat, 45 kg (02-space-power, glossary-systems); dose on a conjunction-class trip "of order one sievert" (05-mars-mission). Consistent.
- Mars Climate Orbiter: September 1999, 4.45 (lbf·s → N·s), 57 km against 80 km (01-units-estimation and its SVG, 13-systems/04-systems-engineering): consistent.

## Could not settle
- none (Saturn's "true" mean distance depends on the definition at the 0.4% level; D1 explains the choice)
